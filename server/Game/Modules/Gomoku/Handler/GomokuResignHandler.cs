using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Gomoku.Handler;

/*
 功能：五子棋主动认输并触发终局结算请求处理器。
 */
public sealed class GomokuResignHandler : IPlayerRequestHandler<GomokuResignReq>
{
    [Inject] private GomokuService _gomokuService = null!;

    public Task HandleAsync(PlayerActor playerActor, GomokuResignReq gomokuResignReq)
    {
        return _gomokuService.HandleResignAsync(playerActor, gomokuResignReq);
    }
}
