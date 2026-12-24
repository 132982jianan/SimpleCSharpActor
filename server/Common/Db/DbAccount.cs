using Common.Mongo;
using MongoDB.Bson.Serialization.Attributes;

namespace Common.Db;

/// <summary>跨服原子登录占位账号集合文档</summary>
public sealed class DbAccount : IDbDocument<string>
{
    public static string CollectionName
    {
        get
        {
            return "Account";
        }
    }

    public const string FieldId = "_id";
    public const string FieldLoginName = "loginName";
    public const string FieldGameNodeId = "gameNodeId";
    public const string FieldLoginAt = "loginAt";
    public const string FieldPlayerId = "playerId";

    [BsonId] public string AccountId { get; set; } = "";
    [BsonElement("loginName")] public string LoginName { get; set; } = "";
    [BsonElement("gameNodeId")] public int? GameNodeId { get; set; }
    [BsonElement("loginAt")] public DateTime? LoginAt { get; set; }
    [BsonElement("playerId")] public long PlayerId { get; set; }
    [BsonElement("createdAt")] public DateTime? CreatedAt { get; set; }

    public string GetId()
    {
        return AccountId;
    }
}
