using Proto;
using Room.Modules.Gomoku.Actor;

namespace Room.Modules.Gomoku.Manager;

/// <summary>五子棋房间下行协议统一组装器</summary>
public sealed class GomokuRoomProtoManager
{
    public GomokuRoomSnapshotPush BuildSnapshotPush(GomokuRoomActorState gomokuRoomActorState)
    {
        var snapshotPush = new GomokuRoomSnapshotPush
        {
            RoomId = gomokuRoomActorState.RoomId,
            CurrentTurn = gomokuRoomActorState.CurrentTurn,
            TotalSteps = gomokuRoomActorState.Board.MoveCount,
            Finished = gomokuRoomActorState.Finished,
            PendingDrawOfferBy = gomokuRoomActorState.PendingDrawOfferBy
        };
        if (gomokuRoomActorState.LastMove is not null)
        {
            snapshotPush.LastMove = gomokuRoomActorState.LastMove.Clone();
        }
        snapshotPush.Board.AddRange(gomokuRoomActorState.Board.Cells);
        foreach (var seatState in gomokuRoomActorState.Players)
        {
            snapshotPush.Players.Add(new GomokuRoomPlayerInfo
            {
                Brief = seatState.Brief.Clone(),
                Color = seatState.Color,
                Online = seatState.Online
            });
        }
        foreach (var chatMessage in gomokuRoomActorState.RecentChats)
        {
            snapshotPush.RecentChats.Add(chatMessage.Clone());
        }
        return snapshotPush;
    }

    public GomokuMovePush BuildMovePush(long roomId, GomokuMoveRecord moveRecord, GomokuPieceColor nextTurn)
    {
        return new()
        {
            RoomId = roomId,
            Move = moveRecord.Clone(),
            NextTurn = nextTurn
        };
    }

    public GomokuDrawOfferPush BuildDrawOfferPush(long roomId, GomokuSeatState fromSeatState)
    {
        return new()
        {
            RoomId = roomId,
            FromPlayerId = fromSeatState.PlayerId,
            FromNickname = fromSeatState.Nickname
        };
    }

    public GomokuDrawResultPush BuildDrawResultPush(long roomId, bool accepted, long responderId)
    {
        return new()
        {
            RoomId = roomId,
            Accepted = accepted,
            ResponderId = responderId
        };
    }

    public GomokuPlayerStatusPush BuildPlayerStatusPush(long roomId, long playerId, bool online)
    {
        return new()
        {
            RoomId = roomId,
            PlayerId = playerId,
            Online = online
        };
    }

    public GomokuGameOverPush BuildGameOverPush(
        long roomId,
        GomokuPieceColor winnerColor,
        long winnerPlayerId,
        GomokuGameOverReason gameOverReason,
        IEnumerable<GomokuSettleDetail> settleDetails)
    {
        var gameOverPush = new GomokuGameOverPush
        {
            RoomId = roomId,
            WinnerColor = winnerColor,
            WinnerPlayerId = winnerPlayerId,
            Reason = gameOverReason
        };
        gameOverPush.Details.AddRange(settleDetails);
        return gameOverPush;
    }
}
