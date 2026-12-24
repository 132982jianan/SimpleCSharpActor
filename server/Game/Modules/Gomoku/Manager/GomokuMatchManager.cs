using Common.Actor;
using Common.Context;
using Common.Di;
using Common.Modules.Config;
using Common.Rpc;
using Game.Modules.Player;
using Game.Modules.Player.Actor;
using Proto;
using Rpc;
using Serilog;

namespace Game.Modules.Gomoku.Manager;

/// <summary>Game 侧五子棋无锁预扣豆匹配、确认退豆取消与匹配成功绑定管理器</summary>
public sealed class GomokuMatchManager
{
    [Inject] private GomokuProtoManager _protoManager = null!;
    [Inject] private GlobalConfigModule _globalConfig = null!;
    [Inject] private PlayerService _playerService = null!;
    [Inject] private Cluster _cluster = null!;

    public async Task HandleMatchStartAsync(PlayerActor playerActor)
    {
        var playerActorState = playerActor.MustState();
        if (playerActorState.CurrentRoomId > 0)
        {
            _playerService.PostToClient(playerActorState, _protoManager.BuildMatchStartResp(ErrorCode.MatchAlreadyInRoom, playerActorState.Profile.Beans, 0));
            return;
        }
        if (playerActorState.IsMatching)
        {
            _playerService.PostToClient(playerActorState, _protoManager.BuildMatchStartResp(ErrorCode.MatchAlreadyInQueue, playerActorState.Profile.Beans, 0));
            return;
        }

        var entryFee = _globalConfig.Current.MatchEntryFee;
        if (playerActorState.Profile.Beans < entryFee)
        {
            _playerService.PostToClient(playerActorState, _protoManager.BuildMatchStartResp(ErrorCode.BeanNotEnough, playerActorState.Profile.Beans, 0));
            return;
        }

        // PlayerActor 邮箱内串行预扣入场豆后再调用 Center 入队，失败原地全额回滚
        playerActorState.Profile.Beans -= entryFee;
        playerActorState.IsMatching = true;
        playerActorState.MarkDirty();

        var joinMatchAnswer = await _cluster.CallCenterAsync((centerRpcClient, callOptions) =>
            centerRpcClient.JoinGomokuMatchAsync(new CenterJoinGomokuMatchAsk
            {
                Brief = playerActorState.Profile.ToBrief(online: true),
                GameNodeId = NodeContext.NodeId.Id
            }, callOptions));

        if (joinMatchAnswer is null || joinMatchAnswer.Code != ErrorCode.ErrOk)
        {
            playerActorState.Profile.Beans += entryFee;
            playerActorState.IsMatching = false;
            var errorCode = joinMatchAnswer?.Code ?? ErrorCode.ErrServerBusy;
            _playerService.PostToClient(playerActorState, _protoManager.BuildMatchStartResp(errorCode, playerActorState.Profile.Beans, 0));
            return;
        }

        await _playerService.SyncRankSnapshotAsync(playerActorState.Profile);
        _playerService.PushPlayerInfo(playerActorState);
        _playerService.PostToClient(playerActorState, _protoManager.BuildMatchStartResp(ErrorCode.ErrOk, playerActorState.Profile.Beans, joinMatchAnswer.QueueSize));
    }

    public async Task HandleMatchCancelAsync(PlayerActor playerActor)
    {
        var playerActorState = playerActor.MustState();
        if (!playerActorState.IsMatching)
        {
            _playerService.PostToClient(playerActorState, _protoManager.BuildMatchCancelResp(ErrorCode.MatchNotInQueue, playerActorState.Profile.Beans));
            return;
        }

        var cancelMatchAnswer = await _cluster.CallCenterAsync((centerRpcClient, callOptions) =>
            centerRpcClient.CancelGomokuMatchAsync(new CenterCancelGomokuMatchAsk { PlayerId = playerActorState.PlayerId }, callOptions));

        if (cancelMatchAnswer is { Removed: true })
        {
            playerActorState.IsMatching = false;
            playerActorState.Profile.Beans += _globalConfig.Current.MatchEntryFee;
            playerActorState.MarkDirty();
            await _playerService.SyncRankSnapshotAsync(playerActorState.Profile);
            _playerService.PushPlayerInfo(playerActorState);
            _playerService.PostToClient(playerActorState, _protoManager.BuildMatchCancelResp(ErrorCode.ErrOk, playerActorState.Profile.Beans));
            return;
        }

        var errorCode = cancelMatchAnswer?.Code ?? ErrorCode.ErrServerBusy;
        _playerService.PostToClient(playerActorState, _protoManager.BuildMatchCancelResp(errorCode, playerActorState.Profile.Beans));
    }

    public Task<GameGomokuMatchSuccessAnswer> HandleMatchSuccessAsync(
        PlayerActor playerActor,
        GameGomokuMatchSuccessAsk gameGomokuMatchSuccessAsk)
    {
        var playerActorState = playerActor.State;
        if (playerActorState is null)
        {
            return Task.FromResult(new GameGomokuMatchSuccessAnswer { Ok = false });
        }

        playerActorState.IsMatching = false;
        playerActorState.CurrentRoomId = gameGomokuMatchSuccessAsk.RoomId;
        playerActorState.CurrentRoomNodeId = gameGomokuMatchSuccessAsk.RoomNodeId;

        _playerService.PostToClient(playerActorState, _protoManager.BuildMatchSuccessPush(gameGomokuMatchSuccessAsk));
        Serilog.Log.Information("玩家绑定五子棋房间成功: pid={Pid}, roomId={RoomId}, roomNode={Node}",
            playerActorState.PlayerId, gameGomokuMatchSuccessAsk.RoomId, gameGomokuMatchSuccessAsk.RoomNodeId);
        return Task.FromResult(new GameGomokuMatchSuccessAnswer { Ok = true });
    }
}
