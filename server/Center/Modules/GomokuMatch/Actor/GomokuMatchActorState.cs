using Common.Actor;
using Proto;

namespace Center.Modules.GomokuMatch.Actor;

/// <summary>排队中的玩家条目</summary>
public sealed class MatchQueueEntry
{
    public required PlayerBrief Brief { get; set; }
    public required int GameNodeId { get; set; }
    public required long JoinedAtMillis { get; set; }
}

/// <summary>五子棋匹配队列单例 Actor 独占内存状态</summary>
public sealed class GomokuMatchActorState : IActorState
{
    public List<MatchQueueEntry> Queue { get; } = new();
    public HashSet<long> QueuedPlayerIds { get; } = new();
}
