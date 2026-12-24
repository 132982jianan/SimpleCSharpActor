using Common.Actor;

namespace Center.Modules.GomokuMatch.Actor;

/*
 功能：五子棋全局 FIFO 匹配队列单例 Actor，明确绑定 GomokuMatchActorId 与 GomokuMatchActorState。
 */
public sealed class GomokuMatchActor : ActorContext<GomokuMatchActorId, GomokuMatchActorState>
{
    public GomokuMatchActor(GomokuMatchActorId gomokuMatchActorId, GomokuMatchActorState? initialState) : base(gomokuMatchActorId, initialState)
    {
    }
}
