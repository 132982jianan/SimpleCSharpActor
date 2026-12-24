using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Gomoku.Handler;

/*
 功能：向对手发起五子棋和棋请求处理器。
 */
public sealed class GomokuDrawOfferHandler : IPlayerRequestHandler<GomokuDrawOfferReq>
{
    [Inject] private GomokuService _gomokuService = null!;

    public Task HandleAsync(PlayerActor playerActor, GomokuDrawOfferReq gomokuDrawOfferReq)
    {
        return _gomokuService.HandleDrawOfferAsync(playerActor, gomokuDrawOfferReq);
    }
}
