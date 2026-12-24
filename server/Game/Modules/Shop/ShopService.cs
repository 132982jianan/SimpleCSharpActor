using Common.Di;
using Common.Modules.Event;
using Common.Service;
using Game.Modules.Event;
using Game.Modules.Player.Actor;
using Game.Modules.Shop.Manager;
using Proto;

namespace Game.Modules.Shop;

/// <summary>商城领域服务（订阅登录/跨天模块同步事件自动推送当日货架）</summary>
public sealed class ShopService : IService
{
    [Inject] private ShopManager _shopManager = null!;
    [Inject] private EventService _eventService = null!;

    public Task OnInitAsync()
    {
        _eventService.Subscribe<PlayerSyncModuleDataEvent>("shop_sync_shelf", syncModuleDataEvent =>
            _shopManager.PushShopShelfAsync(syncModuleDataEvent.PlayerState, syncModuleDataEvent.DayKey));
        return Task.CompletedTask;
    }

    public Task HandleShopListAsync(PlayerActor playerActor, ShopListReq shopListReq)
    {
        return _shopManager.HandleShopListAsync(playerActor);
    }

    public Task HandleShopBuyAsync(PlayerActor playerActor, ShopBuyReq shopBuyReq)
    {
        return _shopManager.HandleShopBuyAsync(playerActor, shopBuyReq);
    }
}
