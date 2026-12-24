using Common.Di;
using Common.Service;
using Game.Modules.Player.Actor;
using Game.Modules.Rank.Manager;
using Proto;

namespace Game.Modules.Rank;

/// <summary>排行榜领域服务</summary>
public sealed class RankService : IService
{
    [Inject] private RankManager _rankManager = null!;

    public Task HandleRankListAsync(PlayerActor playerActor, RankListReq rankListReq)
    {
        return _rankManager.HandleRankListAsync(playerActor, rankListReq);
    }
}
