using Center.Modules.GomokuRoomMgr;
using Center.Modules.GomokuRoomMgr.Actor;
using Common.Actor;
using Common.Di;
using Common.Service;
using Rpc;

namespace Center.Modules.ActorHandler;

/*
 功能：GomokuRoomMgrActor 的消息注册入口（对齐 SimpleKtActor / SimpleRustActor GomokuRoomMgrActorHandler）。
 */
public sealed class GomokuRoomMgrActorHandler : IActorHandler
{
    // 五子棋房间路由总控服务：承接纯内存活跃房间登记、断线重连路由查询与终局路由销毁
    [Inject] private GomokuRoomMgrService _roomMgrService = null!;

    public void RegisterHandlers(ActorManager actorManager)
    {
        var actorBinder = actorManager.Serve<GomokuRoomMgrActor, GomokuRoomMgrActorId, GomokuRoomMgrActorState>();

        /*******************非玩家请求*******************/

        //功能：（Center.GomokuMatchActor -> Center.GomokuRoomMgrActor）登记新建五子棋房间与双方玩家路由映射。
        actorBinder.ProtoRequestSpawn<GomokuRoomMgrRegisterAsk, GomokuRoomMgrRegisterAnswer>(_roomMgrService.HandleRegisterAsync);

        //功能：（Game.PlayerService / Center.GomokuMatchActor -> Center.GomokuRoomMgrActor）查询玩家当前是否存在未结束五子棋房间。
        actorBinder.ProtoRequestSpawn<GomokuRoomMgrQueryPlayerAsk, GomokuRoomMgrQueryPlayerAnswer>(_roomMgrService.HandleQueryPlayerAsync);

        //功能：（Room.GomokuRoomActor -> Center.GomokuRoomMgrActor）五子棋终局后移除纯内存房间路由索引。
        actorBinder.ProtoRequestSpawn<CenterGomokuRoomFinishedAsk, CenterGomokuRoomFinishedAnswer>(_roomMgrService.HandleRoomFinishedAsync);
    }
}
