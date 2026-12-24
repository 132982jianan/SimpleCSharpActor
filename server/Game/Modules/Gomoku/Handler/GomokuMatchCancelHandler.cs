using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Gomoku.Handler;

/*
 功能：取消五子棋快速匹配并确认退还入场豆请求处理器。
 */
public sealed class GomokuMatchCancelHandler : IPlayerRequestHandler<GomokuMatchCancelReq>
{
    [Inject] private GomokuService _gomokuService = null!;

    public Task HandleAsync(PlayerActor playerActor, GomokuMatchCancelReq gomokuMatchCancelReq)
    {
        return _gomokuService.HandleMatchCancelAsync(playerActor, gomokuMatchCancelReq);
    }
}
