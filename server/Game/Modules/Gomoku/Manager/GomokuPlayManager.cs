using Common.Di;
using Common.Rpc;
using Game.Modules.Player;
using Game.Modules.Player.Actor;
using Proto;
using Rpc;

namespace Game.Modules.Gomoku.Manager;

/// <summary>Game 侧五子棋对局操作（落子/认输/求和/回应求和）转发管理器</summary>
public sealed class GomokuPlayManager
{
    [Inject] private PlayerService _playerService = null!;
    [Inject] private Cluster _cluster = null!;

    public async Task HandleMoveAsync(PlayerActor playerActor, GomokuMoveReq gomokuMoveReq)
    {
        var playerActorState = playerActor.MustState();
        if (playerActorState.CurrentRoomId <= 0 || playerActorState.CurrentRoomNodeId <= 0)
        {
            _playerService.PostToClient(playerActorState, new GomokuMoveResp { Code = ErrorCode.GomokuRoomNotFound });
            return;
        }
        var moveAnswer = await _cluster.CallGomokuRoomAsync(playerActorState.CurrentRoomNodeId, (roomRpcClient, callOptions) =>
            roomRpcClient.GomokuMoveAsync(new GomokuRoomMoveAsk { PlayerId = playerActorState.PlayerId, RoomId = playerActorState.CurrentRoomId, Request = gomokuMoveReq }, callOptions));
        _playerService.PostToClient(playerActorState, moveAnswer?.Response ?? new GomokuMoveResp { Code = ErrorCode.ErrServerBusy });
    }

    public async Task HandleResignAsync(PlayerActor playerActor)
    {
        var playerActorState = playerActor.MustState();
        if (playerActorState.CurrentRoomId <= 0 || playerActorState.CurrentRoomNodeId <= 0)
        {
            _playerService.PostToClient(playerActorState, new GomokuResignResp { Code = ErrorCode.GomokuRoomNotFound });
            return;
        }
        var resignAnswer = await _cluster.CallGomokuRoomAsync(playerActorState.CurrentRoomNodeId, (roomRpcClient, callOptions) =>
            roomRpcClient.GomokuResignAsync(new GomokuRoomResignAsk { PlayerId = playerActorState.PlayerId, RoomId = playerActorState.CurrentRoomId }, callOptions));
        _playerService.PostToClient(playerActorState, resignAnswer?.Response ?? new GomokuResignResp { Code = ErrorCode.ErrServerBusy });
    }

    public async Task HandleDrawOfferAsync(PlayerActor playerActor)
    {
        var playerActorState = playerActor.MustState();
        if (playerActorState.CurrentRoomId <= 0 || playerActorState.CurrentRoomNodeId <= 0)
        {
            _playerService.PostToClient(playerActorState, new GomokuDrawOfferResp { Code = ErrorCode.GomokuRoomNotFound });
            return;
        }
        var drawOfferAnswer = await _cluster.CallGomokuRoomAsync(playerActorState.CurrentRoomNodeId, (roomRpcClient, callOptions) =>
            roomRpcClient.GomokuDrawOfferAsync(new GomokuRoomDrawOfferAsk { PlayerId = playerActorState.PlayerId, RoomId = playerActorState.CurrentRoomId }, callOptions));
        _playerService.PostToClient(playerActorState, drawOfferAnswer?.Response ?? new GomokuDrawOfferResp { Code = ErrorCode.ErrServerBusy });
    }

    public async Task HandleDrawRespondAsync(PlayerActor playerActor, GomokuDrawRespondReq gomokuDrawRespondReq)
    {
        var playerActorState = playerActor.MustState();
        if (playerActorState.CurrentRoomId <= 0 || playerActorState.CurrentRoomNodeId <= 0)
        {
            _playerService.PostToClient(playerActorState, new GomokuDrawRespondResp { Code = ErrorCode.GomokuRoomNotFound });
            return;
        }
        var drawRespondAnswer = await _cluster.CallGomokuRoomAsync(playerActorState.CurrentRoomNodeId, (roomRpcClient, callOptions) =>
            roomRpcClient.GomokuDrawRespondAsync(new GomokuRoomDrawRespondAsk { PlayerId = playerActorState.PlayerId, RoomId = playerActorState.CurrentRoomId, Request = gomokuDrawRespondReq }, callOptions));
        _playerService.PostToClient(playerActorState, drawRespondAnswer?.Response ?? new GomokuDrawRespondResp { Code = ErrorCode.ErrServerBusy });
    }
}
