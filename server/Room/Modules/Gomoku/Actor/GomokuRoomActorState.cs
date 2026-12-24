using Common.Actor;
using Common.Db.Model;
using Proto;
using Room.Modules.Gomoku.Model;

namespace Room.Modules.Gomoku.Actor;

/// <summary>房间内单个棋手运行时状态</summary>
public sealed class GomokuSeatState
{
    public required PlayerBrief Brief { get; set; }
    public required int GameNodeId { get; set; }
    public required GomokuPieceColor Color { get; init; }
    public bool Online { get; set; } = true;

    public long PlayerId
    {
        get
        {
            return Brief.PlayerId;
        }
    }

    public string Nickname
    {
        get
        {
            return Brief.Nickname;
        }
    }
}

/// <summary>五子棋纯内存对局房间 Actor 独占状态</summary>
public sealed class GomokuRoomActorState : IActorState
{
    public required long RoomId { get; init; }
    public required long ReplayId { get; init; }
    public required GomokuBoard Board { get; init; }
    public required List<GomokuSeatState> Players { get; init; }
    public GomokuPieceColor CurrentTurn { get; set; } = GomokuPieceColor.GomokuPieceBlack;
    public GomokuMoveRecord? LastMove { get; set; }
    public bool Finished { get; set; }
    public long PendingDrawOfferBy { get; set; }
    public List<ChatMessage> RecentChats { get; } = new();
    public List<GomokuReplayActionDoc> ReplayActions { get; } = new();

    public GomokuSeatState? FindPlayer(long playerId)
    {
        return Players.FirstOrDefault(seatState => seatState.PlayerId == playerId);
    }

    public GomokuSeatState? FindOpponent(long playerId)
    {
        return Players.FirstOrDefault(seatState => seatState.PlayerId != playerId);
    }

    public GomokuSeatState? FindByColor(GomokuPieceColor pieceColor)
    {
        return Players.FirstOrDefault(seatState => seatState.Color == pieceColor);
    }
}
