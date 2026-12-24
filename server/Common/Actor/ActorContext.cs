namespace Common.Actor;

/// <summary>单个 Actor 运行上下文基类（在独立常驻 async Task 循环内独占 TState，实现零锁串行隔离）</summary>
public class ActorContext<TId, TState>
    where TId : notnull, IActorId
    where TState : class, IActorState
{
    private readonly List<Func<Task>> _closeHooks = new();

    public TId Id { get; }
    public TState? State { get; private set; }
    public bool IsClosing { get; private set; }

    public ActorContext(TId actorId, TState? initialState)
    {
        Id = actorId;
        State = initialState;
    }

    public TState MustState()
    {
        return State ?? throw new InvalidOperationException($"Actor {TId.ActorTypeName}({Id}) 状态尚未初始化");
    }

    public void SetState(TState actorState)
    {
        State = actorState;
    }

    public TState? TakeState()
    {
        var currentState = State;
        State = null;
        return currentState;
    }

    public TState StateOrInsert(Func<TState> stateFactory)
    {
        State ??= stateFactory();
        return State;
    }

    /// <summary>标记当前 Actor 在本条消息处理完毕后关闭，退出循环、排空残留邮箱并触发 OnClose 钩子</summary>
    public void Close()
    {
        IsClosing = true;
    }

    /// <summary>注册 Actor 退出循环并移出注册表后执行的异步清理钩子</summary>
    public void OnClose(Func<Task> closeHook)
    {
        _closeHooks.Add(closeHook);
    }

    internal List<Func<Task>> DrainCloseHooks()
    {
        var drainedHooks = new List<Func<Task>>(_closeHooks);
        _closeHooks.Clear();
        return drainedHooks;
    }
}
