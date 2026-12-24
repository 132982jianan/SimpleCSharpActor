using Common.Redis;
using Common.Time;
using Serilog;

namespace Common.Modules.GameTime;

/// <summary>分布式逻辑时钟偏移持久化管理器（Redis SET NX EX 锁仅限此运维调时使用）</summary>
public sealed class GameTimeOffsetManager
{
    private const string TimeLockSuffix = "game_time_update";

    public async Task<long> LoadOffsetFromRedisAsync()
    {
        var rawOffset = await RedisManager.Global.GetStringAsync(RedisKeyDef.GameTimeOffset.Key());
        var offsetMillis = long.TryParse(rawOffset?.Trim(), out var parsedOffset) ? Math.Max(0L, parsedOffset) : 0L;
        GameClock.Global.ApplyOffset(offsetMillis, forceReset: true);
        Serilog.Log.Information("已从 Redis 加载分布式逻辑时钟偏移: {Offset}ms", offsetMillis);
        return offsetMillis;
    }

    public Task<bool> TryAcquireUpdateLockAsync()
    {
        var lockKey = RedisKeyDef.Lock.Key() + TimeLockSuffix;
        return RedisManager.Global.SetNxExAsync(lockKey, "1", 10);
    }

    public async Task ReleaseUpdateLockAsync()
    {
        var lockKey = RedisKeyDef.Lock.Key() + TimeLockSuffix;
        await RedisManager.Global.DelAsync(lockKey);
    }

    public async Task SaveOffsetToRedisAsync(long offsetMillis)
    {
        if (offsetMillis < 0)
        {
            throw new ArgumentOutOfRangeException(nameof(offsetMillis), "偏移量不能为负数");
        }
        await RedisManager.Global.SetStringAsync(RedisKeyDef.GameTimeOffset.Key(), offsetMillis.ToString());
    }
}
