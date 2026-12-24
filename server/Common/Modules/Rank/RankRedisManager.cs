using System.Text.Json;
using System.Text.Json.Serialization;
using Common.Redis;
using Common.Service;

namespace Common.Modules.Rank;

/// <summary>排行榜玩家展示元数据快照（存于 Redis Hash game:rank:meta）</summary>
public sealed class RankPlayerMeta
{
    [JsonPropertyName("playerId")] public long PlayerId { get; set; }
    [JsonPropertyName("nickname")] public string Nickname { get; set; } = "";
    [JsonPropertyName("avatarId")] public int AvatarId { get; set; } = 1;
    [JsonPropertyName("frameId")] public int FrameId { get; set; } = 1;
}

public sealed record RankStanding(long PlayerId, long Value);

/// <summary>排行榜 Redis ZSet 存储管理器（整数部分为业务分值，小数部分保留同分先达次序）</summary>
public sealed class RankRedisManager : IService
{
    private const long RankTimeUpperBoundMillis = 4_102_444_800_000L;

    public ServiceOrder Order
    {
        get
        {
            return ServiceOrder.Core;
        }
    }

    /// <summary>将业务分值与时间戳编码为 ZSet 浮点分值，确保同分先达优先排序</summary>
    public static double EncodeRankScore(long scoreValue, long epochMillis)
    {
        var clampedEpochMillis = Math.Max(1L, epochMillis);
        var remainingMillis = Math.Max(1L, RankTimeUpperBoundMillis - clampedEpochMillis);
        var timeFraction = (double)remainingMillis / RankTimeUpperBoundMillis;
        return scoreValue + timeFraction;
    }

    /// <summary>更新指定榜单 ZSet；整数分未变化则跳过以保留首次达成次序</summary>
    public async Task UpdateRankScoreAsync(string rankRedisKey, long playerId, long scoreValue)
    {
        var redisManager = RedisManager.Global;
        var memberKey = playerId.ToString();
        var existingScore = await redisManager.ZScoreAsync(rankRedisKey, memberKey);
        if (existingScore.HasValue && (long)Math.Floor(existingScore.Value) == scoreValue)
        {
            return;
        }
        var redisNowMillis = await redisManager.CurrentRedisTimeMillisAsync();
        var encodedScore = EncodeRankScore(scoreValue, redisNowMillis);
        await redisManager.ZAddAsync(rankRedisKey, memberKey, encodedScore);
    }

    public async Task UpdatePlayerMetaAsync(RankPlayerMeta rankPlayerMeta)
    {
        var metaJson = JsonSerializer.Serialize(rankPlayerMeta);
        await RedisManager.Global.HSetAsync(RedisKeyDef.RankPlayerMetaHash.Key(), rankPlayerMeta.PlayerId.ToString(), metaJson);
    }

    public async Task<List<RankStanding>> GetTopRankAsync(string rankRedisKey, int limit)
    {
        var safeLimit = Math.Max(1, limit);
        var rawEntries = await RedisManager.Global.ZRevRangeWithScoresAsync(rankRedisKey, 0, safeLimit - 1);
        var standings = new List<RankStanding>(rawEntries.Count);
        foreach (var (memberKey, encodedScore) in rawEntries)
        {
            if (long.TryParse(memberKey, out var playerId))
            {
                standings.Add(new RankStanding(playerId, (long)Math.Floor(encodedScore)));
            }
        }
        return standings;
    }

    public async Task<int> GetPlayerRankAsync(string rankRedisKey, long playerId)
    {
        var rankIndex = await RedisManager.Global.ZRevRankAsync(rankRedisKey, playerId.ToString());
        return rankIndex.HasValue ? (int)(rankIndex.Value + 1) : 0;
    }

    public async Task<Dictionary<long, RankPlayerMeta>> GetRankMetasAsync(IReadOnlyList<long> playerIds)
    {
        var metaMap = new Dictionary<long, RankPlayerMeta>();
        if (playerIds.Count == 0)
        {
            return metaMap;
        }

        var memberFields = playerIds.Select(playerId => playerId.ToString()).ToList();
        var rawValues = await RedisManager.Global.HMGetAsync(RedisKeyDef.RankPlayerMetaHash.Key(), memberFields);
        for (var playerIndex = 0; playerIndex < playerIds.Count; playerIndex++)
        {
            var metaJson = rawValues[playerIndex];
            if (string.IsNullOrWhiteSpace(metaJson))
            {
                continue;
            }
            try
            {
                var rankPlayerMeta = JsonSerializer.Deserialize<RankPlayerMeta>(metaJson);
                if (rankPlayerMeta is not null)
                {
                    metaMap[playerIds[playerIndex]] = rankPlayerMeta;
                }
            }
            catch
            {
                // ignore malformed meta entry
            }
        }
        return metaMap;
    }
}
