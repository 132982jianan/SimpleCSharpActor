using Common.Di;
using Common.Modules.GameTime;
using Common.Service;
using Insight.Modules.GameTime.Manager;
using Insight.Modules.GameTime.Model;

namespace Insight.Modules.GameTime;

/*
 功能：分布式逻辑时钟查询、推进与重置对外唯一服务入口。
 */
public sealed class InsightTimeService : IService
{
    [Inject] private InsightTimeManager _insightTimeManager = null!;

    public GameTimeResponse GetCurrentTime(GameTimeRequest gameTimeRequest)
    {
        return _insightTimeManager.GetCurrentTime();
    }

    public Task<UpdateGameTimeResponse> UpdateGameTimeAsync(UpdateGameTimeRequest updateGameTimeRequest)
    {
        return _insightTimeManager.UpdateGameTimeAsync(updateGameTimeRequest);
    }

    public async Task<ResetGameTimeResponse> ResetGameTimeAsync(ResetGameTimeRequest resetGameTimeRequest)
    {
        var updateGameTimeResponse = await _insightTimeManager.UpdateGameTimeAsync(new UpdateGameTimeRequest
        {
            Operation = "RESET"
        });
        return ResetGameTimeResponse.From(updateGameTimeResponse);
    }
}
