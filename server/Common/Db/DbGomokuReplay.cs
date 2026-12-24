using Common.Db.Model;
using Common.Mongo;
using MongoDB.Bson.Serialization.Attributes;
using Proto;

namespace Common.Db;

/// <summary>72 逻辑小时五子棋终局棋谱回放集合文档（黑白双方共用一份）</summary>
public sealed class DbGomokuReplay : IDbDocument<long>
{
    public static string CollectionName
    {
        get
        {
            return "GomokuReplay";
        }
    }

    public const string FieldBlackPlayerId = "blackPlayerId";
    public const string FieldWhitePlayerId = "whitePlayerId";
    public const string FieldEndedAt = "endedAt";
    public const string FieldExpireAt = "expireAt";

    [BsonId] public long ReplayId { get; set; }
    [BsonElement("boardSize")] public int BoardSize { get; set; }
    [BsonElement("blackPlayerId")] public long BlackPlayerId { get; set; }
    [BsonElement("blackNickname")] public string BlackNickname { get; set; } = "";
    [BsonElement("whitePlayerId")] public long WhitePlayerId { get; set; }
    [BsonElement("whiteNickname")] public string WhiteNickname { get; set; } = "";
    [BsonElement("winnerColor")] public int WinnerColor { get; set; }
    [BsonElement("reason")] public int Reason { get; set; }
    [BsonElement("moveCount")] public int MoveCount { get; set; }
    [BsonElement("endedAt")] public DateTime EndedAt { get; set; }
    [BsonElement("expireAt")] public DateTime ExpireAt { get; set; }
    [BsonElement("actions")] public List<GomokuReplayActionDoc> Actions { get; set; } = new();

    public long GetId()
    {
        return ReplayId;
    }

    public bool InvolvesPlayer(long playerId)
    {
        return BlackPlayerId == playerId || WhitePlayerId == playerId;
    }

    public GomokuReplaySummary ToSummary()
    {
        var replaySummary = new GomokuReplaySummary
        {
            ReplayId = ReplayId,
            EndedAt = new DateTimeOffset(DateTime.SpecifyKind(EndedAt, DateTimeKind.Utc)).ToUnixTimeMilliseconds(),
            ExpiresAt = new DateTimeOffset(DateTime.SpecifyKind(ExpireAt, DateTimeKind.Utc)).ToUnixTimeMilliseconds(),
            Winner = (GomokuPieceColor)WinnerColor,
            Reason = (GomokuGameOverReason)Reason,
            MoveCount = MoveCount,
            BoardSize = BoardSize
        };
        replaySummary.Players.Add(new GomokuReplaySeat
        {
            PlayerId = BlackPlayerId,
            Nickname = BlackNickname,
            Color = GomokuPieceColor.GomokuPieceBlack
        });
        replaySummary.Players.Add(new GomokuReplaySeat
        {
            PlayerId = WhitePlayerId,
            Nickname = WhiteNickname,
            Color = GomokuPieceColor.GomokuPieceWhite
        });
        return replaySummary;
    }
}
