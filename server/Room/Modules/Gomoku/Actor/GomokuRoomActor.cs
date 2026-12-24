using Common.Actor;

namespace Room.Modules.Gomoku.Actor;

/*
 功能：五子棋纯内存 15x15 对局房间 Actor，明确绑定 GomokuRoomActorId 与 GomokuRoomActorState。
 */
public sealed class GomokuRoomActor : ActorContext<GomokuRoomActorId, GomokuRoomActorState>
{
    public GomokuRoomActor(GomokuRoomActorId gomokuRoomActorId, GomokuRoomActorState? initialState) : base(gomokuRoomActorId, initialState)
    {
    }
}
