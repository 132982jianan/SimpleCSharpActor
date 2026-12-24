using MongoDB.Bson.Serialization.Attributes;
using Proto;

namespace Common.Db.Model;

/// <summary>五子棋单步回放动作内嵌文档</summary>
public sealed class GomokuReplayActionDoc
{
    [BsonElement("kind")] public int Kind { get; set; }
    [BsonElement("color")] public int Color { get; set; }
    [BsonElement("x")] public int X { get; set; }
    [BsonElement("y")] public int Y { get; set; }

    public GomokuReplayAction ToProto()
    {
        return new()
        {
            Kind = (GomokuReplayActionKind)Kind,
            Color = (GomokuPieceColor)Color,
            X = X,
            Y = Y
        };
    }
}
