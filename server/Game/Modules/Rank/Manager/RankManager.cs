using Common.Di;
using Common.Modules.Rank;
using Game.Modules.Player;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Rank.Manager;

/// <summary>全服双维度 Redis ZSet 排行榜查询管理器</summary>
public sealed class RankManager
{
    [Inject] private RankConfigModule _rankConfig = null!;
    [Inject] private RankRedisManager _rankRedisManager = null!;
    [Inject] private RankProtoManager _protoManager = null!;
    [Inject] private PlayerService _playerService = null!;

    public async Task HandleRankListAsync(PlayerActor playerActor, RankListReq rankListReq)
    {
        var playerActorState = playerActor.MustState();
        var effectiveRankType = rankListReq.RankType == RankType.RankBeans ? RankType.RankBeans : RankType.RankScore;
        var rankConfig = _rankConfig.GetByRankType(effectiveRankType);
        if (rankConfig is null)
        {
            _playerService.PostToClient(playerActorState, new RankListResp { Code = ErrorCode.ErrInvalidParam, RankType = effectiveRankType });
            return;
        }

        var topN = rankListReq.TopN <= 0 ? rankConfig.DefaultLimit : Math.Min(rankListReq.TopN, rankConfig.MaxLimit);
        var rankStandings = await _rankRedisManager.GetTopRankAsync(rankConfig.RedisKey, topN);
        var playerMetas = await _rankRedisManager.GetRankMetasAsync(rankStandings.Select(standing => standing.PlayerId).ToList());
        var myRank = await _rankRedisManager.GetPlayerRankAsync(rankConfig.RedisKey, playerActorState.PlayerId);
        var myScore = effectiveRankType == RankType.RankBeans ? playerActorState.Profile.Beans : playerActorState.Profile.Score;

        var rankListResp = _protoManager.BuildRankListResp(effectiveRankType, rankStandings, playerMetas, myRank, myScore);
        _playerService.PostToClient(playerActorState, rankListResp);
    }
}
