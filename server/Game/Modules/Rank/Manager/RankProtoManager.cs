using Common.Modules.Rank;
using Proto;

namespace Game.Modules.Rank.Manager;

/// <summary>双维度排行榜协议组装器</summary>
public sealed class RankProtoManager
{
    public RankListResp BuildRankListResp(
        RankType rankType,
        IReadOnlyList<RankStanding> rankStandings,
        IReadOnlyDictionary<long, RankPlayerMeta> playerMetas,
        int myRank,
        long myScore)
    {
        var rankListResp = new RankListResp
        {
            Code = ErrorCode.ErrOk,
            RankType = rankType,
            MyRank = myRank,
            MyScore = myScore
        };

        for (var index = 0; index < rankStandings.Count; index++)
        {
            var rankStanding = rankStandings[index];
            var nickname = playerMetas.TryGetValue(rankStanding.PlayerId, out var playerMeta) ? playerMeta.Nickname : $"棋客{rankStanding.PlayerId % 10000}";
            rankListResp.Entries.Add(new RankEntry
            {
                Rank = index + 1,
                PlayerId = rankStanding.PlayerId,
                Nickname = nickname,
                Score = rankStanding.Value
            });
        }
        return rankListResp;
    }
}
