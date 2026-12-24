using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Shop.Handler;

/*
 功能：查询当日商城货架与今日已购额度请求处理器。
 */
public sealed class ShopListHandler : IPlayerRequestHandler<ShopListReq>
{
    [Inject] private ShopService _shopService = null!;

    public Task HandleAsync(PlayerActor playerActor, ShopListReq shopListReq)
    {
        return _shopService.HandleShopListAsync(playerActor, shopListReq);
    }
}
