using Common.Actor;
using Game.Net;

namespace Game.Modules.Session.Actor;

/// <summary>SessionActor 独占状态（持有加密连接句柄与已绑定账号 ID）</summary>
public sealed class SessionActorState : IActorState
{
    public required long SessionId { get; init; }
    public required GameClientConnection Connection { get; init; }
    public string? AccountId { get; set; }
    public long PlayerId { get; set; }
}
