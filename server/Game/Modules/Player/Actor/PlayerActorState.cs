using Common.Actor;
using Common.Db;

namespace Game.Modules.Player.Actor;

/// <summary>PlayerActor 独占内存状态（零锁串行操作主档、脏标记、匹配与活跃房间路由）</summary>
public sealed class PlayerActorState : IActorState
{
    public required long PlayerId { get; init; }
    public required string AccountId { get; init; }
    public required long SessionId { get; set; }
    public required DbPlayer Profile { get; set; }
    public bool Dirty { get; set; }
    public bool IsMatching { get; set; }
    public long CurrentRoomId { get; set; }
    public int CurrentRoomNodeId { get; set; }
    public long LastSavedAtMillis { get; set; }

    public void MarkDirty()
    {
        Dirty = true;
    }
}
