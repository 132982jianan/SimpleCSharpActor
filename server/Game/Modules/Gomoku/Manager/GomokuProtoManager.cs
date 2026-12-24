using Proto;
using Rpc;

namespace Game.Modules.Gomoku.Manager;

/// <summary>Game 侧五子棋协议统一组装器</summary>
public sealed class GomokuProtoManager
{
    public GomokuMatchStartResp BuildMatchStartResp(ErrorCode errorCode, long remainBeans, int queueSize)
    {
        return new()
        {
            Code = errorCode,
            RemainBeans = remainBeans,
            QueueSize = queueSize
        };
    }

    public GomokuMatchCancelResp BuildMatchCancelResp(ErrorCode errorCode, long remainBeans)
    {
        return new()
        {
            Code = errorCode,
            RemainBeans = remainBeans
        };
    }

    public GomokuMatchSuccessPush BuildMatchSuccessPush(GameGomokuMatchSuccessAsk gameGomokuMatchSuccessAsk)
    {
        return new()
        {
            RoomId = gameGomokuMatchSuccessAsk.RoomId,
            OpponentId = gameGomokuMatchSuccessAsk.OpponentId,
            OpponentName = gameGomokuMatchSuccessAsk.OpponentName,
            MyColor = gameGomokuMatchSuccessAsk.MyColor
        };
    }
}
