using Common.Db;
using Common.Di;
using Common.Modules.Shop;
using Proto;

namespace Game.Modules.Shop.Manager;

/// <summary>商城货架与购买协议组装器</summary>
public sealed class ShopProtoManager
{
    [Inject] private ShopConfigModule _shopConfig = null!;

    public ShopShelf BuildShelf(DbPlayer dbPlayer, string dayKey)
    {
        var shopShelf = new ShopShelf { Day = dayKey };
        foreach (var shopItemConfig in _shopConfig.OrderedItems)
        {
            shopShelf.Items.Add(new ShopItem
            {
                ShopId = shopItemConfig.ShopId,
                Name = shopItemConfig.Name,
                PriceFen = shopItemConfig.PriceFen,
                Beans = shopItemConfig.Beans,
                DailyLimit = shopItemConfig.DailyLimit,
                Purchased = dbPlayer.GetShopPurchasedCount(dayKey, shopItemConfig.ShopId),
                IconKey = shopItemConfig.IconKey
            });
        }
        return shopShelf;
    }

    public ShopListResp BuildShopListResp(DbPlayer dbPlayer, string dayKey)
    {
        return new()
        {
            Code = ErrorCode.ErrOk,
            Shelf = BuildShelf(dbPlayer, dayKey)
        };
    }

    public ShopBuyResp BuildShopBuyResp(ErrorCode errorCode, DbPlayer dbPlayer, string dayKey, long addedBeans)
    {
        return new()
        {
            Code = errorCode,
            Shelf = BuildShelf(dbPlayer, dayKey),
            AddedBeans = addedBeans
        };
    }

    public ShopShelfPush BuildShopShelfPush(DbPlayer dbPlayer, string dayKey)
    {
        return new()
        {
            Shelf = BuildShelf(dbPlayer, dayKey)
        };
    }
}
