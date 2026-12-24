using Common.Actor;

namespace Center.Modules.GomokuRoomMgr.Actor;

/*
 功能：五子棋纯内存活跃房间路由总控单例 Actor，明确绑定 GomokuRoomMgrActorId 与 GomokuRoomMgrActorState。
 */
public sealed class GomokuRoomMgrActor : ActorContext<GomokuRoomMgrActorId, GomokuRoomMgrActorState>
{
    public GomokuRoomMgrActor(GomokuRoomMgrActorId gomokuRoomMgrActorId, GomokuRoomMgrActorState? initialState) : base(gomokuRoomMgrActorId, initialState)
    {
    }
}
