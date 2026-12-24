using cfg;
using Common.Modules.Config;
using Common.Service;
using Proto;

namespace Common.Modules.Rank;

/// <summary>全服排行榜配置快照模块</summary>
public sealed class RankConfigModule : IConfigModule, IService
{
    private IReadOnlyDictionary<int, RankConfig> _rankMap = new Dictionary<int, RankConfig>();

    public ServiceOrder Order
    {
        get
        {
            return ServiceOrder.Config;
        }
    }

    public RankConfig? GetByRankType(RankType rankType)
    {
        var rankId = rankType == RankType.RankBeans ? 2 : 1;
        return Volatile.Read(ref _rankMap).TryGetValue(rankId, out var rankConfig) ? rankConfig : null;
    }

    public IReadOnlyCollection<RankConfig> AllRanks
    {
        get
        {
            return Volatile.Read(ref _rankMap).Values.ToList();
        }
    }

    public void OnConfigReloaded(Tables tables)
    {
        var rankConfigMap = tables.TbRankConfig.DataList.ToDictionary(rankConfig => rankConfig.RankId);
        Volatile.Write(ref _rankMap, rankConfigMap);
    }
}
