using Common.Actor;
using Common.Di;
using Game.Modules.Player;
using Game.Modules.Player.Actor;
using Rpc;
using Serilog;

namespace Game.Modules.Gomoku.Manager;

/// <summary>Game 侧五子棋终局结算回调管理器（在 PlayerActor 邮箱内串行入账、立即存盘并刷新双榜）</summary>
public sealed class GomokuSettleManager
{
    [Inject] private PlayerService _playerService = null!;

    public async Task<GameGomokuSettleAnswer> HandleGameSettleAsync(
        PlayerActor playerActor,
        GameGomokuSettleAsk gameGomokuSettleAsk)
    {
        var playerActorState = playerActor.State;
        if (playerActorState is null)
        {
            return new GameGomokuSettleAnswer { Ok = false };
        }

        if (playerActorState.CurrentRoomId == gameGomokuSettleAsk.RoomId)
        {
            playerActorState.CurrentRoomId = 0;
            playerActorState.CurrentRoomNodeId = 0;
        }
        playerActorState.IsMatching = false;

        playerActorState.Profile.Beans = Math.Max(0, playerActorState.Profile.Beans + gameGomokuSettleAsk.BeansDelta);
        playerActorState.Profile.Score = Math.Max(0, playerActorState.Profile.Score + gameGomokuSettleAsk.ScoreDelta);

        if (gameGomokuSettleAsk.Outcome == 1) playerActorState.Profile.GomokuStats.Wins++;
        else if (gameGomokuSettleAsk.Outcome == 2) playerActorState.Profile.GomokuStats.Losses++;
        else playerActorState.Profile.GomokuStats.Draws++;

        playerActorState.MarkDirty();
        await _playerService.SaveProfileAsync(playerActorState, force: true);
        await _playerService.SyncRankSnapshotAsync(playerActorState.Profile);
        _playerService.PushPlayerInfo(playerActorState);

        Serilog.Log.Information("在线玩家五子棋终局结算完成: pid={Pid}, roomId={RoomId}, outcome={Outcome}, beans={Beans}, score={Score}",
            playerActorState.PlayerId, gameGomokuSettleAsk.RoomId, gameGomokuSettleAsk.Outcome, playerActorState.Profile.Beans, playerActorState.Profile.Score);

        return new GameGomokuSettleAnswer
        {
            Ok = true,
            NewBeans = playerActorState.Profile.Beans,
            NewScore = playerActorState.Profile.Score
        };
    }
}
