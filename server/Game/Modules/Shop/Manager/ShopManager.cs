using Common.Di;
using Common.Modules.Shop;
using Common.Time;
using Game.Modules.Player;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Shop.Manager;

/// <summary>商城每日限购（上海逻辑日）与购豆结算管理器</summary>
public sealed class ShopManager
{
    [Inject] private ShopConfigModule _shopConfig = null!;
    [Inject] private ShopProtoManager _protoManager = null!;
    [Inject] private PlayerService _playerService = null!;

    public Task HandleShopListAsync(PlayerActor playerActor)
    {
        var playerActorState = playerActor.MustState();
        var dayKey = GameClock.Global.CurrentDayKey();
        _playerService.PostToClient(playerActorState, _protoManager.BuildShopListResp(playerActorState.Profile, dayKey));
        return Task.CompletedTask;
    }

    public Task PushShopShelfAsync(PlayerActorState playerActorState, string dayKey)
    {
        _playerService.PostToClient(playerActorState, _protoManager.BuildShopShelfPush(playerActorState.Profile, dayKey));
        return Task.CompletedTask;
    }

    public async Task HandleShopBuyAsync(PlayerActor playerActor, ShopBuyReq shopBuyReq)
    {
        var playerActorState = playerActor.MustState();
        var dayKey = GameClock.Global.CurrentDayKey();
        var shopItemConfig = _shopConfig.GetById(shopBuyReq.ShopId);
        if (shopItemConfig is null)
        {
            _playerService.PostToClient(playerActorState, _protoManager.BuildShopBuyResp(ErrorCode.ShopOfferChanged, playerActorState.Profile, dayKey, 0));
            return;
        }

        var purchasedCount = playerActorState.Profile.GetShopPurchasedCount(dayKey, shopItemConfig.ShopId);
        if (shopBuyReq.Day != dayKey || shopBuyReq.Purchased != purchasedCount || shopBuyReq.PriceFen != shopItemConfig.PriceFen || shopBuyReq.Beans != shopItemConfig.Beans)
        {
            _playerService.PostToClient(playerActorState, _protoManager.BuildShopBuyResp(ErrorCode.ShopOfferChanged, playerActorState.Profile, dayKey, 0));
            return;
        }

        if (purchasedCount >= shopItemConfig.DailyLimit)
        {
            _playerService.PostToClient(playerActorState, _protoManager.BuildShopBuyResp(ErrorCode.ShopDailyLimit, playerActorState.Profile, dayKey, 0));
            return;
        }

        playerActorState.Profile.IncShopPurchased(dayKey, shopItemConfig.ShopId);
        playerActorState.Profile.Beans += shopItemConfig.Beans;
        playerActorState.MarkDirty();

        await _playerService.SyncRankSnapshotAsync(playerActorState.Profile);
        _playerService.PushPlayerInfo(playerActorState);
        _playerService.PostToClient(playerActorState, _protoManager.BuildShopBuyResp(ErrorCode.ErrOk, playerActorState.Profile, dayKey, shopItemConfig.Beans));
    }
}
