using Common.Context;
using Common.Di;
using Common.Modules.GameTime;
using Common.Time;
using Insight.Modules.GameTime.Model;
using Rpc;

namespace Insight.Modules.GameTime.Manager;

/// <summary>分布式逻辑时钟推进与重置管理器（含重置前触发 Center 清理过期棋谱防复活）</summary>
public sealed class InsightTimeManager
{
    [Inject] private GameTimeOffsetManager _gameTimeOffsetManager = null!;
    [Inject] private Common.Rpc.Cluster _cluster = null!;

    public GameTimeResponse GetCurrentTime()
    {
        var gameClock = GameClock.Global;
        return new GameTimeResponse
        {
            SystemTimeMillis = gameClock.SystemTimeMillis,
            GameTimeMillis = gameClock.NowMillis,
            OffsetMillis = gameClock.OffsetMillis,
            DayKey = gameClock.CurrentDayKey(),
            Timezone = GameClock.TimezoneName
        };
    }

    public async Task<UpdateGameTimeResponse> UpdateGameTimeAsync(UpdateGameTimeRequest updateGameTimeRequest)
    {
        var gameClock = GameClock.Global;
        var operation = (updateGameTimeRequest.Operation ?? "").Trim().ToUpperInvariant();
        if (string.IsNullOrEmpty(operation))
        {
            return BuildErrorResponse("operation 不能为空");
        }

        var lockAcquired = await _gameTimeOffsetManager.TryAcquireUpdateLockAsync();
        if (!lockAcquired)
        {
            return BuildErrorResponse("其他运维调时操作正在进行中，请稍后重试");
        }

        try
        {
            var isReset = operation == "RESET";
            long targetOffsetMillis;
            long cleanedReplays = 0;

            if (isReset)
            {
                var beforeResetNowMillis = gameClock.NowMillis;
                var cleanReplaysAnswer = await _cluster.CallCenterAsync((centerRpcClient, callOptions) =>
                    centerRpcClient.CleanExpiredGomokuReplaysAsync(new CenterCleanExpiredGomokuReplaysAsk { CutoffMillis = beforeResetNowMillis }, callOptions));
                cleanedReplays = cleanReplaysAnswer?.DeletedCount ?? 0;
                targetOffsetMillis = 0;
                Serilog.Log.Information("时钟重置前已触发 Center 清理过期棋谱: cutoff={Cutoff}, deleted={Deleted}",
                    beforeResetNowMillis, cleanedReplays);
            }
            else if (operation == "ADD_HOURS")
            {
                var deltaHours = updateGameTimeRequest.DeltaHours ?? 0;
                if (deltaHours <= 0)
                {
                    return BuildErrorResponse("ADD_HOURS 必须提供正数 deltaHours");
                }
                targetOffsetMillis = gameClock.OffsetMillis + deltaHours * 3_600_000L;
            }
            else if (operation == "NEXT_DAY")
            {
                var nextDayStartMillis = gameClock.NextShanghaiDayStartMillis();
                targetOffsetMillis = Math.Max(gameClock.OffsetMillis, nextDayStartMillis - gameClock.SystemTimeMillis);
            }
            else if (operation == "NEXT_WEEK")
            {
                var nextWeekStartMillis = gameClock.NextShanghaiWeekStartMillis();
                targetOffsetMillis = Math.Max(gameClock.OffsetMillis, nextWeekStartMillis - gameClock.SystemTimeMillis);
            }
            else if (operation == "SET")
            {
                if (!updateGameTimeRequest.TargetTimeMillis.HasValue)
                {
                    return BuildErrorResponse("SET 必须提供 targetTimeMillis");
                }
                var candidateOffsetMillis = updateGameTimeRequest.TargetTimeMillis.Value - gameClock.SystemTimeMillis;
                if (candidateOffsetMillis < gameClock.OffsetMillis)
                {
                    return BuildErrorResponse("常规 SET 调时禁止回退，如需归零请使用 RESET");
                }
                targetOffsetMillis = candidateOffsetMillis;
            }
            else
            {
                return BuildErrorResponse($"不支持的调时操作: {operation}");
            }

            await _gameTimeOffsetManager.SaveOffsetToRedisAsync(targetOffsetMillis);

            var updateGameTimeAsk = new DaemonUpdateGameTimeAsk
            {
                OffsetMillis = targetOffsetMillis,
                ForceReset = isReset
            };
            var daemonResults = await _cluster.CallAllDaemonAsync((daemonRpcClient, callOptions) =>
                daemonRpcClient.UpdateGameTimeAsync(updateGameTimeAsk, callOptions));

            // 确保 Insight 本地也同步应用（以防自身尚未在 Nacos 快照中）
            gameClock.ApplyOffset(targetOffsetMillis, isReset);

            var nodeResults = daemonResults.Select(daemonResult => new NodeGameTimeSyncResult
            {
                NodeKind = daemonResult.Node.Kind.ToLowerName(),
                NodeId = daemonResult.Node.NodeId.Id,
                Applied = daemonResult.Response?.Applied ?? false,
                CurrentOffsetMillis = daemonResult.Response?.CurrentOffsetMillis ?? targetOffsetMillis,
                CurrentGameTimeMillis = daemonResult.Response?.CurrentGameTimeMillis ?? gameClock.NowMillis,
                Message = daemonResult.Response?.Message ?? daemonResult.Error ?? "不可达"
            }).OrderBy(nodeResult => nodeResult.NodeKind).ThenBy(nodeResult => nodeResult.NodeId).ToList();

            return new UpdateGameTimeResponse
            {
                Ok = true,
                Message = isReset ? "逻辑时钟已重置归零" : $"逻辑时钟已更新 ({operation})",
                SystemTimeMillis = gameClock.SystemTimeMillis,
                GameTimeMillis = gameClock.NowMillis,
                OffsetMillis = gameClock.OffsetMillis,
                DayKey = gameClock.CurrentDayKey(),
                Timezone = GameClock.TimezoneName,
                CleanedExpiredReplays = cleanedReplays,
                NodeResults = nodeResults
            };
        }
        finally
        {
            await _gameTimeOffsetManager.ReleaseUpdateLockAsync();
        }
    }

    private static UpdateGameTimeResponse BuildErrorResponse(string errorMessage)
    {
        var gameClock = GameClock.Global;
        return new UpdateGameTimeResponse
        {
            Ok = false,
            Message = errorMessage,
            SystemTimeMillis = gameClock.SystemTimeMillis,
            GameTimeMillis = gameClock.NowMillis,
            OffsetMillis = gameClock.OffsetMillis,
            DayKey = gameClock.CurrentDayKey(),
            Timezone = GameClock.TimezoneName
        };
    }
}
