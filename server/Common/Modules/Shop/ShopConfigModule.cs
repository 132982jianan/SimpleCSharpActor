using cfg;
using Common.Modules.Config;
using Common.Service;

namespace Common.Modules.Shop;

/// <summary>棋亭商城商品配置快照模块</summary>
public sealed class ShopConfigModule : IConfigModule, IService
{
    private IReadOnlyList<ShopConfig> _orderedItems = Array.Empty<ShopConfig>();
    private IReadOnlyDictionary<int, ShopConfig> _itemMap = new Dictionary<int, ShopConfig>();

    public ServiceOrder Order
    {
        get
        {
            return ServiceOrder.Config;
        }
    }

    public IReadOnlyList<ShopConfig> OrderedItems
    {
        get
        {
            return Volatile.Read(ref _orderedItems);
        }
    }

    public ShopConfig? GetById(int shopId)
    {
        return Volatile.Read(ref _itemMap).TryGetValue(shopId, out var shopConfig) ? shopConfig : null;
    }

    public void OnConfigReloaded(Tables tables)
    {
        var orderedShopConfigs = tables.TbShopConfig.DataList
            .OrderBy(shopConfig => shopConfig.SortOrder)
            .ThenBy(shopConfig => shopConfig.ShopId)
            .ToList();
        var shopConfigMap = orderedShopConfigs.ToDictionary(shopConfig => shopConfig.ShopId);
        Volatile.Write(ref _orderedItems, orderedShopConfigs);
        Volatile.Write(ref _itemMap, shopConfigMap);
    }
}
