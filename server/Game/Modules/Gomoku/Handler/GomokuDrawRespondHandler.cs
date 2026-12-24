using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Gomoku.Handler;

/*
 功能：同意或拒绝对手五子棋和棋请求处理器。
 */
public sealed class GomokuDrawRespondHandler : IPlayerRequestHandler<GomokuDrawRespondReq>
{
    [Inject] private GomokuService _gomokuService = null!;

    public Task HandleAsync(PlayerActor playerActor, GomokuDrawRespondReq gomokuDrawRespondReq)
    {
        return _gomokuService.HandleDrawRespondAsync(playerActor, gomokuDrawRespondReq);
    }
}
