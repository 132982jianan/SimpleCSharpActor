namespace Common.Redis;

/// <summary>全服固定 Redis Key 枚举（启动期自动校验键前缀零重复）</summary>
public enum RedisKeyDef
{
    RankPlayerMetaHash,
    OnlinePlayerHash,
    GameTimeOffset,
    Lock
}

public static class RedisKeyExtensions
{
    public static string Key(this RedisKeyDef redisKeyDef)
    {
        return redisKeyDef switch
        {
            RedisKeyDef.RankPlayerMetaHash => "game:rank:meta",
            RedisKeyDef.OnlinePlayerHash => "game:online:players",
            RedisKeyDef.GameTimeOffset => "game:time_offset",
            RedisKeyDef.Lock => "game:lock:",
            _ => throw new ArgumentOutOfRangeException(nameof(redisKeyDef), redisKeyDef, null)
        };
    }

    public static void ValidateUniqueKeys()
    {
        var seenKeys = new HashSet<string>(StringComparer.Ordinal);
        foreach (var redisKeyDef in Enum.GetValues<RedisKeyDef>())
        {
            var redisKey = redisKeyDef.Key();
            if (!seenKeys.Add(redisKey))
            {
                throw new InvalidOperationException($"RedisKey 存在重复定义: {redisKey}");
            }
        }
    }
}
