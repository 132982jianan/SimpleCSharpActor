using Common.Actor;
using Common.Di;
using Common.Service;
using Game.Modules.Gomoku.Manager;
using Game.Modules.Player.Actor;
using Proto;
using Rpc;

namespace Game.Modules.Gomoku;

/// <summary>Game 侧经典五子棋领域总控服务</summary>
public sealed class GomokuService : IService
{
    [Inject] private ActorManager _actorManager = null!;
    [Inject] private GomokuMatchManager _matchManager = null!;
    [Inject] private GomokuPlayManager _playManager = null!;
    [Inject] private GomokuSettleManager _settleManager = null!;
    [Inject] private GomokuReplayManager _replayManager = null!;

    public Task<GameGomokuMatchSuccessAnswer> HandleMatchSuccessAsync(PlayerActor playerActor, GameGomokuMatchSuccessAsk gameGomokuMatchSuccessAsk)
    {
        return _matchManager.HandleMatchSuccessAsync(playerActor, gameGomokuMatchSuccessAsk);
    }

    public Task<GameGomokuSettleAnswer> HandleGameSettleAsync(PlayerActor playerActor, GameGomokuSettleAsk gameGomokuSettleAsk)
    {
        return _settleManager.HandleGameSettleAsync(playerActor, gameGomokuSettleAsk);
    }

    public Task HandleMatchStartAsync(PlayerActor playerActor, GomokuMatchStartReq gomokuMatchStartReq)
    {
        return _matchManager.HandleMatchStartAsync(playerActor);
    }

    public Task HandleMatchCancelAsync(PlayerActor playerActor, GomokuMatchCancelReq gomokuMatchCancelReq)
    {
        return _matchManager.HandleMatchCancelAsync(playerActor);
    }

    public Task HandleMoveAsync(PlayerActor playerActor, GomokuMoveReq gomokuMoveReq)
    {
        return _playManager.HandleMoveAsync(playerActor, gomokuMoveReq);
    }

    public Task HandleResignAsync(PlayerActor playerActor, GomokuResignReq gomokuResignReq)
    {
        return _playManager.HandleResignAsync(playerActor);
    }

    public Task HandleDrawOfferAsync(PlayerActor playerActor, GomokuDrawOfferReq gomokuDrawOfferReq)
    {
        return _playManager.HandleDrawOfferAsync(playerActor);
    }

    public Task HandleDrawRespondAsync(PlayerActor playerActor, GomokuDrawRespondReq gomokuDrawRespondReq)
    {
        return _playManager.HandleDrawRespondAsync(playerActor, gomokuDrawRespondReq);
    }

    public Task HandleReplayListAsync(PlayerActor playerActor, GomokuReplayListReq gomokuReplayListReq)
    {
        return _replayManager.HandleReplayListAsync(playerActor);
    }

    public Task HandleReplayPlayAsync(PlayerActor playerActor, GomokuReplayPlayReq gomokuReplayPlayReq)
    {
        return _replayManager.HandleReplayPlayAsync(playerActor, gomokuReplayPlayReq);
    }

    public async Task<GameGomokuMatchSuccessAnswer> NotifyMatchSuccessAsync(GameGomokuMatchSuccessAsk gameGomokuMatchSuccessAsk)
    {
        return await _actorManager.CallProtoAsync<PlayerActorId, PlayerActorState, GameGomokuMatchSuccessAsk, GameGomokuMatchSuccessAnswer>(
            new PlayerActorId(gameGomokuMatchSuccessAsk.PlayerId), gameGomokuMatchSuccessAsk)
        ?? new GameGomokuMatchSuccessAnswer { Ok = false };
    }

    public async Task<GameGomokuSettleAnswer> NotifyGameSettleAsync(GameGomokuSettleAsk gameGomokuSettleAsk)
    {
        return await _actorManager.CallProtoAsync<PlayerActorId, PlayerActorState, GameGomokuSettleAsk, GameGomokuSettleAnswer>(
            new PlayerActorId(gameGomokuSettleAsk.PlayerId), gameGomokuSettleAsk)
        ?? new GameGomokuSettleAnswer { Ok = false };
    }
}
