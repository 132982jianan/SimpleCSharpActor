using MongoDB.Bson.Serialization.Attributes;
using Proto;

namespace Common.Db.Model;

/// <summary>五子棋个人累计战绩内嵌文档</summary>
public sealed class GomokuStats
{
    [BsonElement("wins")] public int Wins { get; set; }
    [BsonElement("losses")] public int Losses { get; set; }
    [BsonElement("draws")] public int Draws { get; set; }

    public GomokuStatsBrief ToProto()
    {
        return new()
        {
            Wins = Wins,
            Losses = Losses,
            Draws = Draws
        };
    }
}
