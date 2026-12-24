using Common.Actor;

namespace Center.Modules.GomokuRoomMgr.Actor;

/// <summary>五子棋纯内存活跃房间路由总控状态（playerId -> (roomId, roomNodeId)）</summary>
public sealed class GomokuRoomMgrActorState : IActorState
{
    public Dictionary<long, (long RoomId, int RoomNodeId)> PlayerRoomMap { get; } = new();
    public Dictionary<long, List<long>> RoomPlayersMap { get; } = new();
}
