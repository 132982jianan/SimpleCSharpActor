using Common.Db;
using Common.Di;
using Common.Mongo;
using Common.Time;
using Game.Modules.Player;
using Game.Modules.Player.Actor;
using MongoDB.Driver;
using Proto;

namespace Game.Modules.Gomoku.Manager;

/// <summary>五子棋 72 逻辑小时历史棋谱查询与逐手播放管理器</summary>
public sealed class GomokuReplayManager
{
    [Inject] private PlayerService _playerService = null!;

    public async Task HandleReplayListAsync(PlayerActor playerActor)
    {
        var playerActorState = playerActor.MustState();
        var nowUtc = GameClock.Global.NowUtc;
        var playerId = playerActorState.PlayerId;

        var filterDefinition = Builders<DbGomokuReplay>.Filter.And(
            Builders<DbGomokuReplay>.Filter.Or(
                Builders<DbGomokuReplay>.Filter.Eq(replayDocument => replayDocument.BlackPlayerId, playerId),
                Builders<DbGomokuReplay>.Filter.Eq(replayDocument => replayDocument.WhitePlayerId, playerId)),
            Builders<DbGomokuReplay>.Filter.Gt(replayDocument => replayDocument.ExpireAt, nowUtc));

        var replayDocuments = await GameDb.Global.DbGomokuReplay.Raw
            .Find(filterDefinition)
            .SortByDescending(replayDocument => replayDocument.EndedAt)
            .Limit(50)
            .ToListAsync();

        var gomokuReplayListResp = new GomokuReplayListResp { Code = ErrorCode.ErrOk };
        foreach (var replayDocument in replayDocuments)
        {
            gomokuReplayListResp.Games.Add(replayDocument.ToSummary());
        }
        _playerService.PostToClient(playerActorState, gomokuReplayListResp);
    }

    public async Task HandleReplayPlayAsync(PlayerActor playerActor, GomokuReplayPlayReq gomokuReplayPlayReq)
    {
        var playerActorState = playerActor.MustState();
        var replayDocument = await GameDb.Global.DbGomokuReplay.FindByIdAsync(gomokuReplayPlayReq.ReplayId);
        var nowUtc = GameClock.Global.NowUtc;

        if (replayDocument is null || !replayDocument.InvolvesPlayer(playerActorState.PlayerId) || replayDocument.ExpireAt <= nowUtc)
        {
            _playerService.PostToClient(playerActorState, new GomokuReplayPlayResp
            {
                Code = ErrorCode.GomokuReplayUnavailable,
                ReplayId = gomokuReplayPlayReq.ReplayId
            });
            return;
        }

        var gomokuReplayPlayResp = new GomokuReplayPlayResp
        {
            Code = ErrorCode.ErrOk,
            ReplayId = replayDocument.ReplayId
        };
        foreach (var replayAction in replayDocument.Actions)
        {
            gomokuReplayPlayResp.Actions.Add(replayAction.ToProto());
        }
        _playerService.PostToClient(playerActorState, gomokuReplayPlayResp);
    }
}
