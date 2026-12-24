using Common.Db.Model;
using Common.Mongo;
using MongoDB.Bson.Serialization.Attributes;
using Proto;

namespace Common.Db;

/// <summary>玩家主档集合文档（无通用背包抽象层，直接持有 Beans 与 Score）</summary>
public sealed class DbPlayer : IDbDocument<long>
{
    public static string CollectionName
    {
        get
        {
            return "Player";
        }
    }

    [BsonId] public long PlayerId { get; set; }
    [BsonElement("accountId")] public string AccountId { get; set; } = "";
    [BsonElement("sectorId")] public int SectorId { get; set; }
    [BsonElement("nickname")] public string Nickname { get; set; } = "";
    [BsonElement("avatarId")] public int AvatarId { get; set; } = 1;
    [BsonElement("frameId")] public int FrameId { get; set; } = 1;
    [BsonElement("beans")] public long Beans { get; set; }
    [BsonElement("score")] public int Score { get; set; }
    [BsonElement("gomokuStats")] public GomokuStats GomokuStats { get; set; } = new();

    /// <summary>按上海逻辑日期记录商城已购次数：dayKey -> (shopId字符串 -> purchasedCount)</summary>
    [BsonElement("shopDailyPurchased")] public Dictionary<string, Dictionary<string, int>> ShopDailyPurchased { get; set; } = new();
    [BsonElement("lastModuleSyncDay")] public string LastModuleSyncDay { get; set; } = "";
    [BsonElement("createdAt")] public DateTime CreatedAt { get; set; }
    [BsonElement("updatedAt")] public DateTime UpdatedAt { get; set; }

    public long GetId()
    {
        return PlayerId;
    }

    public PlayerBrief ToBrief(bool online)
    {
        return new()
        {
            PlayerId = PlayerId,
            Nickname = Nickname,
            Score = Score,
            Beans = Beans,
            Online = online,
            Head = new HeadProfile { AvatarId = AvatarId, FrameId = FrameId },
            GomokuStats = GomokuStats.ToProto(),
            SectorId = SectorId
        };
    }

    public int GetShopPurchasedCount(string dayKey, int shopId)
    {
        if (ShopDailyPurchased.TryGetValue(dayKey, out var dailyPurchasedMap)
            && dailyPurchasedMap.TryGetValue(shopId.ToString(), out var purchasedCount))
        {
            return purchasedCount;
        }
        return 0;
    }

    public int IncShopPurchased(string dayKey, int shopId)
    {
        if (!ShopDailyPurchased.TryGetValue(dayKey, out var dailyPurchasedMap))
        {
            dailyPurchasedMap = new Dictionary<string, int>();
            ShopDailyPurchased[dayKey] = dailyPurchasedMap;
        }
        var shopIdKey = shopId.ToString();
        dailyPurchasedMap.TryGetValue(shopIdKey, out var purchasedCount);
        purchasedCount++;
        dailyPurchasedMap[shopIdKey] = purchasedCount;
        return purchasedCount;
    }
}
