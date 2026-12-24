using Common.Actor;

namespace Room.Modules.Gomoku.Actor;

/// <summary>纯内存五子棋对局房间 Actor 唯一标识</summary>
public readonly record struct GomokuRoomActorId(long RoomId) : IActorId
{
    public static string ActorTypeName
    {
        get
        {
            return "GomokuRoomActor";
        }
    }

    public override string ToString()
    {
        return RoomId.ToString();
    }
}
