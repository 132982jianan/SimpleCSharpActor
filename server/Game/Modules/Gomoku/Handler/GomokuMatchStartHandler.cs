using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Gomoku.Handler;

/*
 功能：预扣入场豆并加入五子棋快速匹配队列请求处理器。
 */
public sealed class GomokuMatchStartHandler : IPlayerRequestHandler<GomokuMatchStartReq>
{
    [Inject] private GomokuService _gomokuService = null!;

    public Task HandleAsync(PlayerActor playerActor, GomokuMatchStartReq gomokuMatchStartReq)
    {
        return _gomokuService.HandleMatchStartAsync(playerActor, gomokuMatchStartReq);
    }
}
