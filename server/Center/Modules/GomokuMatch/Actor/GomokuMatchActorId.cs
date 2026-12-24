using Common.Actor;

namespace Center.Modules.GomokuMatch.Actor;

/// <summary>五子棋全局匹配队列单例 Actor 标识</summary>
public readonly record struct GomokuMatchActorId : IActorId
{
    public static GomokuMatchActorId Instance { get; } = new();
    public static string ActorTypeName
    {
        get
        {
            return "GomokuMatchActor";
        }
    }

    public override string ToString()
    {
        return "singleton";
    }
}
