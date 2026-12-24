using System.Collections.Concurrent;
using System.Diagnostics;
using System.Threading.Channels;
using Common.Context;
using Common.Log;
using Google.Protobuf;
using Serilog;

namespace Common.Actor;

/// <summary>
/// 同类 Actor 实例注册表与消息分发器（C# 等价一 Actor 一虚拟线程实现）：
/// - 每个活跃 Actor 独占 1 个常驻 async Task 消费循环 + Unbounded Channel（SingleReader = true）；
/// - 协作式调度在 .NET ThreadPool 上多路复用，零 OS 线程绑定、单 Actor 内部零锁串行；
/// - 内置同 ID 自调用死锁防呆、停服邮箱排空与引用精确移除防竞态。
/// </summary>
public sealed class ActorGroup<TId, TState>
    where TId : notnull, IActorId
    where TState : class, IActorState
{
    private delegate Task<IMessage> ErasedHandler(ActorContext<TId, TState> actorContext, IMessage askMessage, bool spawning);

    private sealed record RegisteredHandler(bool AllowSpawn, bool AllowRequest, string AskName, ErasedHandler Handler);

    private sealed class Envelope
    {
        public required Type AskType { get; init; }
        public required string AskName { get; init; }
        public required IMessage Payload { get; init; }
        public required bool Spawning { get; init; }
        public TaskCompletionSource<IMessage>? ReplyTcs { get; init; }
    }

    private sealed class ActorHandle
    {
        public required Channel<Envelope> Mailbox { get; init; }
        public Task LoopTask { get; set; } = Task.CompletedTask;
    }

    private readonly ConcurrentDictionary<TId, ActorHandle> _actors = new();
    private readonly ConcurrentDictionary<Type, RegisteredHandler> _handlers = new();
    private readonly object _spawnGate = new();
    private Func<TId, TState?, ActorContext<TId, TState>> _contextFactory = (actorId, initialState) => new ActorContext<TId, TState>(actorId, initialState);
    private int _shuttingDown;

    public void SetContextFactory(Func<TId, TState?, ActorContext<TId, TState>> contextFactory)
    {
        _contextFactory = contextFactory;
    }

    public int ActiveCount
    {
        get
        {
            return _actors.Count;
        }
    }

    private static string AssertProtoNaming<TAsk, TAnswer>()
    {
        var askName = typeof(TAsk).Name;
        var answerName = typeof(TAnswer).Name;
        if (!askName.EndsWith("Ask", StringComparison.Ordinal))
        {
            throw new InvalidOperationException($"Actor 请求消息类型必须以 Ask 结尾，实际: {askName}");
        }
        if (!answerName.EndsWith("Answer", StringComparison.Ordinal))
        {
            throw new InvalidOperationException($"Actor 响应消息类型必须以 Answer 结尾，实际: {answerName}");
        }
        return askName;
    }

    public void RegisterHandler<TAsk, TAnswer>(
        bool allowSpawn,
        bool allowRequest,
        Func<ActorContext<TId, TState>, TAsk, bool, Task<TAnswer>> messageHandler)
        where TAsk : class, IMessage
        where TAnswer : class, IMessage
    {
        var askName = AssertProtoNaming<TAsk, TAnswer>();
        var askType = typeof(TAsk);
        var registeredHandler = new RegisteredHandler(
            allowSpawn,
            allowRequest,
            askName,
            async (actorContext, rawAskMessage, spawning) => await messageHandler(actorContext, (TAsk)rawAskMessage, spawning));

        if (!_handlers.TryAdd(askType, registeredHandler))
        {
            throw new InvalidOperationException($"Actor {TId.ActorTypeName} 重复注册消息处理器: {askName}");
        }
    }

    private static string ActorOrigin(TId actorId)
    {
        return $"{NodeContext.ProcessName}.{TId.ActorTypeName}({actorId})";
    }

    private ActorErrorKind? DispatchEnvelope(
        TId actorId,
        Type askType,
        IMessage payload,
        TState? initialState,
        TaskCompletionSource<IMessage>? replyCompletionSource)
    {
        if (!_handlers.TryGetValue(askType, out var registeredHandler))
        {
            return ActorErrorKind.HandlerNotFound;
        }

        if (initialState is not null && !(registeredHandler.AllowSpawn && !registeredHandler.AllowRequest))
        {
            return ActorErrorKind.InitialStateNotAllowed;
        }

        // 快路径：Actor 已存在直接入箱
        if (_actors.TryGetValue(actorId, out var existingHandle))
        {
            if (!registeredHandler.AllowRequest)
            {
                return ActorErrorKind.AlreadyExists;
            }
            var envelope = new Envelope
            {
                AskType = askType,
                AskName = registeredHandler.AskName,
                Payload = payload,
                Spawning = false,
                ReplyTcs = replyCompletionSource
            };
            if (existingHandle.Mailbox.Writer.TryWrite(envelope))
            {
                return null;
            }
            if (!registeredHandler.AllowSpawn)
            {
                return ActorErrorKind.NotFound;
            }
        }
        else if (!registeredHandler.AllowSpawn)
        {
            return ActorErrorKind.NotFound;
        }

        if (Volatile.Read(ref _shuttingDown) != 0)
        {
            return ActorErrorKind.ShuttingDown;
        }

        // 慢路径：受控创建新 Actor（防同一 ActorId 并发双建）
        lock (_spawnGate)
        {
            if (Volatile.Read(ref _shuttingDown) != 0)
            {
                return ActorErrorKind.ShuttingDown;
            }

            if (_actors.TryGetValue(actorId, out var currentHandle))
            {
                if (!registeredHandler.AllowRequest)
                {
                    return ActorErrorKind.AlreadyExists;
                }
                var reuseEnvelope = new Envelope
                {
                    AskType = askType,
                    AskName = registeredHandler.AskName,
                    Payload = payload,
                    Spawning = false,
                    ReplyTcs = replyCompletionSource
                };
                if (currentHandle.Mailbox.Writer.TryWrite(reuseEnvelope))
                {
                    return null;
                }
                // 旧 handle 正在关闭且尚未从字典移除，强制覆盖为新实例
            }

            var mailbox = Channel.CreateUnbounded<Envelope>(new UnboundedChannelOptions
            {
                SingleReader = true,
                SingleWriter = false,
                AllowSynchronousContinuations = false
            });
            var actorHandle = new ActorHandle { Mailbox = mailbox };

            var firstEnvelope = new Envelope
            {
                AskType = askType,
                AskName = registeredHandler.AskName,
                Payload = payload,
                Spawning = true,
                ReplyTcs = replyCompletionSource
            };
            mailbox.Writer.TryWrite(firstEnvelope);

            _actors[actorId] = actorHandle;
            actorHandle.LoopTask = Task.Run(() => RunActorLoopAsync(actorId, actorHandle, initialState));
            return null;
        }
    }

    private async Task RunActorLoopAsync(TId actorId, ActorHandle actorHandle, TState? initialState)
    {
        var actorOrigin = ActorOrigin(actorId);
        var actorContext = _contextFactory(actorId, initialState);
        var mailboxReader = actorHandle.Mailbox.Reader;

        using var originScope = CallOrigin.ScopeActor(actorOrigin, typeof(ActorGroup<TId, TState>), actorId);
        try
        {
            await foreach (var envelope in mailboxReader.ReadAllAsync())
            {
                var stopwatch = Stopwatch.StartNew();
                if (!_handlers.TryGetValue(envelope.AskType, out var registeredHandler))
                {
                    envelope.ReplyTcs?.TrySetException(new ActorException(ActorErrorKind.HandlerNotFound, $"未找到处理器: {envelope.AskName}"));
                    continue;
                }

                try
                {
                    var answerMessage = await registeredHandler.Handler(actorContext, envelope.Payload, envelope.Spawning);
                    stopwatch.Stop();
                    if (stopwatch.ElapsedMilliseconds >= 50)
                    {
                        MsgLog.Actor(actorOrigin, envelope.AskName, stopwatch.ElapsedMilliseconds, true);
                    }
                    envelope.ReplyTcs?.TrySetResult(answerMessage);
                }
                catch (Exception exception)
                {
                    stopwatch.Stop();
                    MsgLog.Actor(actorOrigin, envelope.AskName, stopwatch.ElapsedMilliseconds, false);
                    if (envelope.ReplyTcs is not null)
                    {
                        envelope.ReplyTcs.TrySetException(new ActorException(ActorErrorKind.HandlerFailed, exception.Message, exception));
                    }
                    else
                    {
                        Serilog.Log.Error(exception, "Actor {Origin} 处理 post {Ask} 失败", actorOrigin, envelope.AskName);
                    }
                }

                if (actorContext.IsClosing)
                {
                    break;
                }
            }
        }
        finally
        {
            // 按引用精确移除，避免误删同 ID 新生 Actor
            _actors.TryRemove(KeyValuePair.Create(actorId, actorHandle));
            actorHandle.Mailbox.Writer.TryComplete();

            // 排空残留邮箱并通知等待方 NotFound，杜绝调用方永久挂起
            while (mailboxReader.TryRead(out var pendingEnvelope))
            {
                pendingEnvelope.ReplyTcs?.TrySetException(new ActorException(ActorErrorKind.NotFound, $"Actor 已关闭: {actorOrigin}"));
            }

            foreach (var closeHook in actorContext.DrainCloseHooks())
            {
                try
                {
                    await closeHook();
                }
                catch (Exception exception)
                {
                    Serilog.Log.Error(exception, "Actor {Origin} 执行 OnClose 钩子失败", actorOrigin);
                }
            }
        }
    }

    public async Task<TAnswer?> CallProtoAsync<TAsk, TAnswer>(TId actorId, TAsk askMessage, TState? initialState = null)
        where TAsk : class, IMessage
        where TAnswer : class, IMessage
    {
        // 同 Actor 自调用死锁防呆检测
        if (CallOrigin.CurrentActor is var (currentGroupType, currentActorId)
            && currentGroupType == typeof(ActorGroup<TId, TState>)
            && EqualityComparer<TId>.Default.Equals((TId)currentActorId, actorId))
        {
            throw new ActorException(
                ActorErrorKind.SelfCallDeadlock,
                $"禁止在 Actor 内部 CallProtoAsync 自身（避免邮箱自死锁）: {ActorOrigin(actorId)} -> {typeof(TAsk).Name}");
        }

        var replyCompletionSource = new TaskCompletionSource<IMessage>(TaskCreationOptions.RunContinuationsAsynchronously);
        var dispatchError = DispatchEnvelope(actorId, typeof(TAsk), askMessage, initialState, replyCompletionSource);
        if (dispatchError is not null)
        {
            if (dispatchError is ActorErrorKind.NotFound or ActorErrorKind.AlreadyExists or ActorErrorKind.ShuttingDown)
            {
                return null;
            }
            Serilog.Log.Warning("Actor CallProto 分发失败: target={Target}, ask={Ask}, err={Err}",
                ActorOrigin(actorId), typeof(TAsk).Name, dispatchError);
            return null;
        }

        try
        {
            var resultMessage = await replyCompletionSource.Task;
            return (TAnswer)resultMessage;
        }
        catch (ActorException actorException) when (actorException.Kind is ActorErrorKind.NotFound or ActorErrorKind.ShuttingDown)
        {
            return null;
        }
        catch (Exception exception)
        {
            Serilog.Log.Error(exception, "Actor CallProto 执行失败: target={Target}, ask={Ask}",
                ActorOrigin(actorId), typeof(TAsk).Name);
            return null;
        }
    }

    public void PostProto<TAsk>(TId actorId, TAsk askMessage, TState? initialState = null)
        where TAsk : class, IMessage
    {
        var dispatchError = DispatchEnvelope(actorId, typeof(TAsk), askMessage, initialState, null);
        if (dispatchError is not null && dispatchError is not ActorErrorKind.NotFound and not ActorErrorKind.ShuttingDown)
        {
            Serilog.Log.Warning("Actor PostProto 投递失败: target={Target}, ask={Ask}, err={Err}",
                ActorOrigin(actorId), typeof(TAsk).Name, dispatchError);
        }
    }

    public void BroadcastProto<TAsk>(TAsk askMessage)
        where TAsk : class, IMessage<TAsk>
    {
        if (!_handlers.TryGetValue(typeof(TAsk), out var registeredHandler))
        {
            Serilog.Log.Warning("Actor {Type} BroadcastProto 未找到处理器: {Ask}", TId.ActorTypeName, typeof(TAsk).Name);
            return;
        }

        foreach (var actorEntry in _actors)
        {
            var envelope = new Envelope
            {
                AskType = typeof(TAsk),
                AskName = registeredHandler.AskName,
                Payload = askMessage.Clone(),
                Spawning = false,
                ReplyTcs = null
            };
            actorEntry.Value.Mailbox.Writer.TryWrite(envelope);
        }
    }

    public async Task FinalizeProtoAsync<TAsk>(TAsk shutdownAsk)
        where TAsk : class, IMessage<TAsk>
    {
        Interlocked.Exchange(ref _shuttingDown, 1);
        var actorHandles = _actors.Values.ToList();
        if (_handlers.TryGetValue(typeof(TAsk), out var registeredHandler))
        {
            foreach (var actorHandle in actorHandles)
            {
                actorHandle.Mailbox.Writer.TryWrite(new Envelope
                {
                    AskType = typeof(TAsk),
                    AskName = registeredHandler.AskName,
                    Payload = shutdownAsk.Clone(),
                    Spawning = false,
                    ReplyTcs = null
                });
            }
        }
        else
        {
            foreach (var actorHandle in actorHandles)
            {
                actorHandle.Mailbox.Writer.TryComplete();
            }
        }

        if (actorHandles.Count > 0)
        {
            await Task.WhenAll(actorHandles.Select(actorHandle => actorHandle.LoopTask));
        }
    }
}
