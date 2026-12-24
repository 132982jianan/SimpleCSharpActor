using Center.Modules.GomokuMatch;
using Center.Modules.GomokuRoomMgr;
using Common.Di;
using Grpc.Core;
using Rpc;

namespace Center.Rpc;

/*
 功能：Center 节点内部 gRPC 服务实现，统一路由至匹配与房间总控领域 Service。
 */
public sealed class CenterRpcImpl : CenterRpcService.CenterRpcServiceBase
{
    // 五子棋匹配领域服务：处理入队、取消与断线移出队列
    [Inject] private GomokuMatchService _matchService = null!;
    // 五子棋房间路由总控服务：处理未结束房间查询、终局路由清理与过期棋谱清理
    [Inject] private GomokuRoomMgrService _roomMgrService = null!;

    //功能：（Game.PlayerActor -> Center.GomokuRoomMgrActor）玩家上线时查询是否存在未结束五子棋房间。
    public override async Task<CenterPlayerOnlineAnswer> PlayerOnline(CenterPlayerOnlineAsk centerPlayerOnlineAsk, ServerCallContext serverCallContext)
    {
        var playerId = centerPlayerOnlineAsk.Brief?.PlayerId ?? 0;
        var playerRoomRoute = await _roomMgrService.QueryPlayerRoomAsync(playerId);
        return new CenterPlayerOnlineAnswer
        {
            InRoom = playerRoomRoute?.InRoom ?? false,
            RoomId = playerRoomRoute?.RoomId ?? 0,
            RoomNodeId = playerRoomRoute?.RoomNodeId ?? 0
        };
    }

    //功能：（Game.PlayerActor -> Center.GomokuMatchActor）玩家下线时自动移出五子棋匹配队列并返回退豆标识。
    public override Task<CenterPlayerOfflineAnswer> PlayerOffline(CenterPlayerOfflineAsk centerPlayerOfflineAsk, ServerCallContext serverCallContext)
    {
        return _matchService.PlayerOfflineAsync(centerPlayerOfflineAsk);
    }

    //功能：（Game.PlayerActor -> Center.GomokuMatchActor）同步玩家最新档案摘要。
    public override Task<CenterUpdateBriefAnswer> UpdatePlayerBrief(CenterUpdateBriefAsk centerUpdateBriefAsk, ServerCallContext serverCallContext)
    {
        return _matchService.UpdateBriefAsync(centerUpdateBriefAsk);
    }

    //功能：（Game.PlayerActor -> Center.GomokuMatchActor）玩家预扣豆后加入五子棋快速匹配队列。
    public override Task<CenterJoinGomokuMatchAnswer> JoinGomokuMatch(CenterJoinGomokuMatchAsk centerJoinGomokuMatchAsk, ServerCallContext serverCallContext)
    {
        return _matchService.JoinMatchAsync(centerJoinGomokuMatchAsk);
    }

    //功能：（Game.PlayerActor -> Center.GomokuMatchActor）玩家主动取消五子棋匹配并确认移出队列。
    public override Task<CenterCancelGomokuMatchAnswer> CancelGomokuMatch(CenterCancelGomokuMatchAsk centerCancelGomokuMatchAsk, ServerCallContext serverCallContext)
    {
        return _matchService.CancelMatchAsync(centerCancelGomokuMatchAsk);
    }

    //功能：（Room.GomokuRoomActor -> Center.GomokuRoomMgrActor）五子棋终局后移除纯内存房间路由索引。
    public override async Task<CenterGomokuRoomFinishedAnswer> GomokuRoomFinished(CenterGomokuRoomFinishedAsk centerGomokuRoomFinishedAsk, ServerCallContext serverCallContext)
    {
        return await _roomMgrService.RoomFinishedAsync(centerGomokuRoomFinishedAsk) ?? new CenterGomokuRoomFinishedAnswer { Ok = true };
    }

    //功能：（Insight.InsightTimeService -> Center.GomokuRoomMgrService）按指定逻辑时间清理过期五子棋棋谱。
    public override async Task<CenterCleanExpiredGomokuReplaysAnswer> CleanExpiredGomokuReplays(
        CenterCleanExpiredGomokuReplaysAsk centerCleanExpiredGomokuReplaysAsk,
        ServerCallContext serverCallContext)
    {
        var deletedCount = await _roomMgrService.CleanExpiredReplaysAsync(centerCleanExpiredGomokuReplaysAsk.CutoffMillis);
        return new CenterCleanExpiredGomokuReplaysAnswer
        {
            Ok = true,
            DeletedCount = deletedCount
        };
    }
}
