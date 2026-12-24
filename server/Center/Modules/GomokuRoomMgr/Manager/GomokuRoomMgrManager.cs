using Center.Modules.GomokuRoomMgr.Actor;
using Common.Actor;
using Common.Db;
using Common.Mongo;
using Common.Time;
using MongoDB.Driver;
using Rpc;
using Serilog;

namespace Center.Modules.GomokuRoomMgr.Manager;

/// <summary>活跃房间内存路由登记/查询/销毁与 72h 过期棋谱清理管理器</summary>
public sealed class GomokuRoomMgrManager
{
    public Task<GomokuRoomMgrRegisterAnswer> HandleRegisterAsync(
        GomokuRoomMgrActor gomokuRoomMgrActor,
        GomokuRoomMgrRegisterAsk gomokuRoomMgrRegisterAsk,
        bool spawning)
    {
        var gomokuRoomMgrActorState = gomokuRoomMgrActor.StateOrInsert(() => new GomokuRoomMgrActorState());
        var playerIds = gomokuRoomMgrRegisterAsk.PlayerIds.ToList();
        gomokuRoomMgrActorState.RoomPlayersMap[gomokuRoomMgrRegisterAsk.RoomId] = playerIds;
        foreach (var playerId in playerIds)
        {
            gomokuRoomMgrActorState.PlayerRoomMap[playerId] = (gomokuRoomMgrRegisterAsk.RoomId, gomokuRoomMgrRegisterAsk.RoomNodeId);
        }
        Serilog.Log.Information("Center 登记五子棋房间路由: roomId={RoomId}, roomNodeId={NodeId}, players={Players}",
            gomokuRoomMgrRegisterAsk.RoomId, gomokuRoomMgrRegisterAsk.RoomNodeId, string.Join(",", playerIds));
        return Task.FromResult(new GomokuRoomMgrRegisterAnswer { Ok = true });
    }

    public Task<GomokuRoomMgrQueryPlayerAnswer> HandleQueryPlayerAsync(
        GomokuRoomMgrActor gomokuRoomMgrActor,
        GomokuRoomMgrQueryPlayerAsk gomokuRoomMgrQueryPlayerAsk,
        bool spawning)
    {
        var gomokuRoomMgrActorState = gomokuRoomMgrActor.StateOrInsert(() => new GomokuRoomMgrActorState());
        if (gomokuRoomMgrActorState.PlayerRoomMap.TryGetValue(gomokuRoomMgrQueryPlayerAsk.PlayerId, out var roomRoute))
        {
            return Task.FromResult(new GomokuRoomMgrQueryPlayerAnswer
            {
                InRoom = true,
                RoomId = roomRoute.RoomId,
                RoomNodeId = roomRoute.RoomNodeId
            });
        }
        return Task.FromResult(new GomokuRoomMgrQueryPlayerAnswer { InRoom = false });
    }

    public Task<CenterGomokuRoomFinishedAnswer> HandleRoomFinishedAsync(
        GomokuRoomMgrActor gomokuRoomMgrActor,
        CenterGomokuRoomFinishedAsk centerGomokuRoomFinishedAsk,
        bool spawning)
    {
        var gomokuRoomMgrActorState = gomokuRoomMgrActor.StateOrInsert(() => new GomokuRoomMgrActorState());
        if (gomokuRoomMgrActorState.RoomPlayersMap.Remove(centerGomokuRoomFinishedAsk.RoomId, out var recordedPlayerIds))
        {
            foreach (var playerId in recordedPlayerIds)
            {
                if (gomokuRoomMgrActorState.PlayerRoomMap.TryGetValue(playerId, out var roomRoute) && roomRoute.RoomId == centerGomokuRoomFinishedAsk.RoomId)
                {
                    gomokuRoomMgrActorState.PlayerRoomMap.Remove(playerId);
                }
            }
        }
        foreach (var playerId in centerGomokuRoomFinishedAsk.PlayerIds)
        {
            if (gomokuRoomMgrActorState.PlayerRoomMap.TryGetValue(playerId, out var roomRoute) && roomRoute.RoomId == centerGomokuRoomFinishedAsk.RoomId)
            {
                gomokuRoomMgrActorState.PlayerRoomMap.Remove(playerId);
            }
        }
        Serilog.Log.Information("Center 清理五子棋房间路由: roomId={RoomId}", centerGomokuRoomFinishedAsk.RoomId);
        return Task.FromResult(new CenterGomokuRoomFinishedAnswer { Ok = true });
    }

    /// <summary>按逻辑截止时间戳删除已过期的五子棋棋谱回放文档</summary>
    public async Task<long> CleanExpiredReplaysAsync(long cutoffMillis)
    {
        var effectiveCutoffMillis = cutoffMillis > 0 ? cutoffMillis : GameClock.Global.NowMillis;
        var cutoffUtc = DateTimeOffset.FromUnixTimeMilliseconds(effectiveCutoffMillis).UtcDateTime;
        var expiredReplayFilter = Builders<DbGomokuReplay>.Filter.Lte(replayDocument => replayDocument.ExpireAt, cutoffUtc);
        var deleteResult = await GameDb.Global.DbGomokuReplay.Raw.DeleteManyAsync(expiredReplayFilter);
        if (deleteResult.DeletedCount > 0)
        {
            Serilog.Log.Information("Center 清理过期五子棋棋谱完成: cutoff={Cutoff:O}, deleted={Deleted}", cutoffUtc, deleteResult.DeletedCount);
        }
        return deleteResult.DeletedCount;
    }
}
