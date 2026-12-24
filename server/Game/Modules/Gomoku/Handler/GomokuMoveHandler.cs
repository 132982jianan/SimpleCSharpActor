using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Gomoku.Handler;

/*
 功能：五子棋落子、五连判胜与广播请求处理器。
 */
public sealed class GomokuMoveHandler : IPlayerRequestHandler<GomokuMoveReq>
{
    [Inject] private GomokuService _gomokuService = null!;

    public Task HandleAsync(PlayerActor playerActor, GomokuMoveReq gomokuMoveReq)
    {
        return _gomokuService.HandleMoveAsync(playerActor, gomokuMoveReq);
    }
}
