using Common.Di;
using Common.Service;
using Common.Time;

namespace Common.Modules.GameTime;

/// <summary>分布式逻辑时间服务（启动恢复与运行时偏移应用）</summary>
public sealed class GameTimeService : IService
{
    [Inject] private GameTimeOffsetManager _offsetManager = null!;

    public ServiceOrder Order
    {
        get
        {
            return ServiceOrder.Core;
        }
    }

    public Task<long> LoadOffsetAsync()
    {
        return _offsetManager.LoadOffsetFromRedisAsync();
    }

    public (bool Applied, long CurrentOffset, string Message) ApplyLocalOffset(long offsetMillis, bool forceReset)
    {
        return GameClock.Global.ApplyOffset(offsetMillis, forceReset);
    }
}
