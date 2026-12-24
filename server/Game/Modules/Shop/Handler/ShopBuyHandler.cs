using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Shop.Handler;

/*
 功能：免费每日领豆与模拟购豆限购结算请求处理器。
 */
public sealed class ShopBuyHandler : IPlayerRequestHandler<ShopBuyReq>
{
    [Inject] private ShopService _shopService = null!;

    public Task HandleAsync(PlayerActor playerActor, ShopBuyReq shopBuyReq)
    {
        return _shopService.HandleShopBuyAsync(playerActor, shopBuyReq);
    }
}
