using Center.Modules.GomokuMatch;
using Center.Modules.GomokuMatch.Actor;
using Common.Actor;
using Common.Di;
using Common.Service;
using Rpc;

namespace Center.Modules.ActorHandler;

/*
 功能：GomokuMatchActor 的消息注册入口（对齐 SimpleKtActor / SimpleRustActor GomokuMatchActorHandler）。
 */
public sealed class GomokuMatchActorHandler : IActorHandler
{
    // 五子棋匹配领域服务：承接全局 FIFO 排队、取消移出与双人配对选房逻辑
    [Inject] private GomokuMatchService _matchService = null!;

    public void RegisterHandlers(ActorManager actorManager)
    {
        var actorBinder = actorManager.Serve<GomokuMatchActor, GomokuMatchActorId, GomokuMatchActorState>();

        /*******************玩家请求*******************/

        //功能：（Game.GomokuService -> Center.GomokuMatchActor）将玩家加入五子棋快速匹配队列，凑满 2 人自动轮询选 Room 建房。
        actorBinder.ProtoRequestSpawn<CenterJoinGomokuMatchAsk, CenterJoinGomokuMatchAnswer>(_matchService.HandleJoinMatchAsync);

        //功能：（Game.GomokuService -> Center.GomokuMatchActor）从匹配队列移出玩家并返回确认移出标识供 Game 全额退豆。
        actorBinder.ProtoRequestSpawn<CenterCancelGomokuMatchAsk, CenterCancelGomokuMatchAnswer>(_matchService.HandleCancelMatchAsync);

        /*******************非玩家请求*******************/

        //功能：（Game.PlayerService -> Center.GomokuMatchActor）玩家断线时自动移出五子棋匹配队列并通知是否需要退豆。
        actorBinder.ProtoRequestSpawn<CenterPlayerOfflineAsk, CenterPlayerOfflineAnswer>(_matchService.HandlePlayerOfflineAsync);

        //功能：（Game.PlayerService -> Center.GomokuMatchActor）刷新排队中玩家的最新基础档案摘要。
        actorBinder.ProtoRequestSpawn<CenterUpdateBriefAsk, CenterUpdateBriefAnswer>(_matchService.HandleUpdateBriefAsync);
    }
}
