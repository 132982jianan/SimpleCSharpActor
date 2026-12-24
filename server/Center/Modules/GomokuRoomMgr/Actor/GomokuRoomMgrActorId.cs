using Common.Actor;

namespace Center.Modules.GomokuRoomMgr.Actor;

/// <summary>五子棋活跃房间路由总控单例 Actor 标识</summary>
public readonly record struct GomokuRoomMgrActorId : IActorId
{
    public static GomokuRoomMgrActorId Instance { get; } = new();
    public static string ActorTypeName
    {
        get
        {
            return "GomokuRoomMgrActor";
        }
    }

    public override string ToString()
    {
        return "singleton";
    }
}
