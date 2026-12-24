using System.Collections.Concurrent;
using Google.Protobuf;

namespace Common.Actor;

/// <summary>针对单个 ActorGroup 的消息注册构建器（支持强类型领域 Actor 子类，如 AccountActor / PlayerActor）</summary>
public sealed class ActorBinder<TActor, TId, TState>
    where TActor : ActorContext<TId, TState>
    where TId : notnull, IActorId
    where TState : class, IActorState
{
    private readonly ActorGroup<TId, TState> _group;

    internal ActorBinder(ActorGroup<TId, TState> actorGroup)
    {
        _group = actorGroup;
    }

    /// <summary>注册仅创建新 Actor 的消息处理器（已存在返回 null；允许携带初始状态）</summary>
    public ActorBinder<TActor, TId, TState> ProtoSpawn<TAsk, TAnswer>(Func<TActor, TAsk, Task<TAnswer>> messageHandler)
        where TAsk : class, IMessage
        where TAnswer : class, IMessage
    {
        _group.RegisterHandler<TAsk, TAnswer>(true, false, (actorContext, askMessage, _) =>
        {
            return messageHandler((TActor)actorContext, askMessage);
        });
        return this;
    }

    /// <summary>注册仅发往已存在 Actor 的消息处理器（不存在返回 null）</summary>
    public ActorBinder<TActor, TId, TState> ProtoRequest<TAsk, TAnswer>(Func<TActor, TAsk, Task<TAnswer>> messageHandler)
        where TAsk : class, IMessage
        where TAnswer : class, IMessage
    {
        _group.RegisterHandler<TAsk, TAnswer>(false, true, (actorContext, askMessage, _) =>
        {
            return messageHandler((TActor)actorContext, askMessage);
        });
        return this;
    }

    /// <summary>注册不存在自动拉起、已存在直接复用的消息处理器（spawning 表示本次是否为新建）</summary>
    public ActorBinder<TActor, TId, TState> ProtoRequestSpawn<TAsk, TAnswer>(Func<TActor, TAsk, bool, Task<TAnswer>> messageHandler)
        where TAsk : class, IMessage
        where TAnswer : class, IMessage
    {
        _group.RegisterHandler<TAsk, TAnswer>(true, true, (actorContext, askMessage, spawning) =>
        {
            return messageHandler((TActor)actorContext, askMessage, spawning);
        });
        return this;
    }
}

/// <summary>全局组合式 Protobuf Actor 管理器（管理全进程所有 ActorGroup 与消息原语）</summary>
public sealed class ActorManager
{
    private readonly ConcurrentDictionary<Type, object> _groups = new();

    private ActorGroup<TId, TState> GetGroup<TId, TState>()
        where TId : notnull, IActorId
        where TState : class, IActorState
    {
        var groupObject = _groups.GetOrAdd(typeof(TId), static _ => new ActorGroup<TId, TState>());
        if (groupObject is ActorGroup<TId, TState> typedActorGroup)
        {
            return typedActorGroup;
        }
        throw new InvalidOperationException($"ActorGroup State 类型不匹配: Id={typeof(TId).Name}, State={typeof(TState).Name}");
    }

    /// <summary>返回绑定了具体领域 Actor 子类的消息注册器（显式建立 XxxActor ↔ XxxActorId ↔ XxxActorState 关系）</summary>
    public ActorBinder<TActor, TId, TState> Serve<TActor, TId, TState>()
        where TActor : ActorContext<TId, TState>
        where TId : notnull, IActorId
        where TState : class, IActorState
    {
        var constructorInfo = typeof(TActor).GetConstructor([typeof(TId), typeof(TState)])
            ?? throw new InvalidOperationException($"Actor 类型 {typeof(TActor).Name} 缺少标准构造函数 ({typeof(TId).Name}, {typeof(TState).Name}?)");
        var actorGroup = GetGroup<TId, TState>();
        actorGroup.SetContextFactory((actorId, initialState) =>
        {
            return (TActor)constructorInfo.Invoke([actorId, initialState]);
        });
        return new ActorBinder<TActor, TId, TState>(actorGroup);
    }

    /// <summary>返回直接使用基类 ActorContext 的消息注册器</summary>
    public ActorBinder<ActorContext<TId, TState>, TId, TState> Serve<TId, TState>()
        where TId : notnull, IActorId
        where TState : class, IActorState
    {
        return new ActorBinder<ActorContext<TId, TState>, TId, TState>(GetGroup<TId, TState>());
    }

    /// <summary>同步等待式调用（内部通过 TaskCompletionSource 回传；不存在或已关闭返回 null）</summary>
    public Task<TAnswer?> CallProtoAsync<TId, TState, TAsk, TAnswer>(TId actorId, TAsk askMessage)
        where TId : notnull, IActorId
        where TState : class, IActorState
        where TAsk : class, IMessage
        where TAnswer : class, IMessage
    {
        return GetGroup<TId, TState>().CallProtoAsync<TAsk, TAnswer>(actorId, askMessage);
    }

    /// <summary>携带初始状态创建并等待应答（仅限 ProtoSpawn）</summary>
    public Task<TAnswer?> CallProtoWithInitialStateAsync<TId, TState, TAsk, TAnswer>(TId actorId, TAsk askMessage, TState initialState)
        where TId : notnull, IActorId
        where TState : class, IActorState
        where TAsk : class, IMessage
        where TAnswer : class, IMessage
    {
        return GetGroup<TId, TState>().CallProtoAsync<TAsk, TAnswer>(actorId, askMessage, initialState);
    }

    /// <summary>单向异步投递（不等待回包）</summary>
    public void PostProto<TId, TState, TAsk>(TId actorId, TAsk askMessage)
        where TId : notnull, IActorId
        where TState : class, IActorState
        where TAsk : class, IMessage
    {
        GetGroup<TId, TState>().PostProto(actorId, askMessage);
    }

    /// <summary>携带初始状态单向异步创建（仅限 ProtoSpawn）</summary>
    public void PostProtoWithInitialState<TId, TState, TAsk>(TId actorId, TAsk askMessage, TState initialState)
        where TId : notnull, IActorId
        where TState : class, IActorState
        where TAsk : class, IMessage
    {
        GetGroup<TId, TState>().PostProto(actorId, askMessage, initialState);
    }

    /// <summary>向同组全部活跃 Actor 广播消息</summary>
    public void BroadcastProto<TId, TState, TAsk>(TAsk askMessage)
        where TId : notnull, IActorId
        where TState : class, IActorState
        where TAsk : class, IMessage<TAsk>
    {
        GetGroup<TId, TState>().BroadcastProto(askMessage);
    }

    /// <summary>优雅关闭整个 Actor 组：置拒建标志 -> 广播停服消息 -> 等待全部 Actor 排空退出</summary>
    public Task FinalizeProtoAsync<TId, TState, TAsk>(TAsk shutdownAsk)
        where TId : notnull, IActorId
        where TState : class, IActorState
        where TAsk : class, IMessage<TAsk>
    {
        return GetGroup<TId, TState>().FinalizeProtoAsync(shutdownAsk);
    }

    public int ActiveCount<TId, TState>()
        where TId : notnull, IActorId
        where TState : class, IActorState
    {
        return GetGroup<TId, TState>().ActiveCount;
    }
}
