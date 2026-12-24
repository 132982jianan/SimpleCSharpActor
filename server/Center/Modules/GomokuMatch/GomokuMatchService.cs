using Center.Modules.GomokuMatch.Actor;
using Center.Modules.GomokuMatch.Manager;
using Common.Actor;
using Common.Di;
using Common.Service;
using Proto;
using Rpc;

namespace Center.Modules.GomokuMatch;

/// <summary>五子棋匹配领域服务</summary>
public sealed class GomokuMatchService : IService
{
    [Inject] private ActorManager _actorManager = null!;
    [Inject] private GomokuMatchManager _matchManager = null!;

    public Task<CenterJoinGomokuMatchAnswer> HandleJoinMatchAsync(GomokuMatchActor gomokuMatchActor, CenterJoinGomokuMatchAsk centerJoinGomokuMatchAsk, bool spawning)
    {
        return _matchManager.HandleJoinMatchAsync(gomokuMatchActor, centerJoinGomokuMatchAsk, spawning);
    }

    public Task<CenterCancelGomokuMatchAnswer> HandleCancelMatchAsync(GomokuMatchActor gomokuMatchActor, CenterCancelGomokuMatchAsk centerCancelGomokuMatchAsk, bool spawning)
    {
        return _matchManager.HandleCancelMatchAsync(gomokuMatchActor, centerCancelGomokuMatchAsk, spawning);
    }

    public Task<CenterPlayerOfflineAnswer> HandlePlayerOfflineAsync(GomokuMatchActor gomokuMatchActor, CenterPlayerOfflineAsk centerPlayerOfflineAsk, bool spawning)
    {
        return _matchManager.HandlePlayerOfflineAsync(gomokuMatchActor, centerPlayerOfflineAsk, spawning);
    }

    public Task<CenterUpdateBriefAnswer> HandleUpdateBriefAsync(GomokuMatchActor gomokuMatchActor, CenterUpdateBriefAsk centerUpdateBriefAsk, bool spawning)
    {
        return _matchManager.HandleUpdateBriefAsync(gomokuMatchActor, centerUpdateBriefAsk, spawning);
    }

    public async Task<CenterJoinGomokuMatchAnswer> JoinMatchAsync(CenterJoinGomokuMatchAsk centerJoinGomokuMatchAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuMatchActorId, GomokuMatchActorState, CenterJoinGomokuMatchAsk, CenterJoinGomokuMatchAnswer>(
            GomokuMatchActorId.Instance, centerJoinGomokuMatchAsk)
            ?? new CenterJoinGomokuMatchAnswer { Code = ErrorCode.ErrServerBusy };
    }

    public async Task<CenterCancelGomokuMatchAnswer> CancelMatchAsync(CenterCancelGomokuMatchAsk centerCancelGomokuMatchAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuMatchActorId, GomokuMatchActorState, CenterCancelGomokuMatchAsk, CenterCancelGomokuMatchAnswer>(
            GomokuMatchActorId.Instance, centerCancelGomokuMatchAsk)
            ?? new CenterCancelGomokuMatchAnswer { Code = ErrorCode.ErrServerBusy, Removed = false };
    }

    public async Task<CenterPlayerOfflineAnswer> PlayerOfflineAsync(CenterPlayerOfflineAsk centerPlayerOfflineAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuMatchActorId, GomokuMatchActorState, CenterPlayerOfflineAsk, CenterPlayerOfflineAnswer>(
            GomokuMatchActorId.Instance, centerPlayerOfflineAsk)
            ?? new CenterPlayerOfflineAnswer { Ok = false };
    }

    public async Task<CenterUpdateBriefAnswer> UpdateBriefAsync(CenterUpdateBriefAsk centerUpdateBriefAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuMatchActorId, GomokuMatchActorState, CenterUpdateBriefAsk, CenterUpdateBriefAnswer>(
            GomokuMatchActorId.Instance, centerUpdateBriefAsk)
            ?? new CenterUpdateBriefAnswer { Ok = false };
    }
}
