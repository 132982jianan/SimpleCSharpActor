using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Gomoku.Handler;

/*
 功能：播放指定五子棋历史棋谱完整操作序列请求处理器。
 */
public sealed class GomokuReplayPlayHandler : IPlayerRequestHandler<GomokuReplayPlayReq>
{
    [Inject] private GomokuService _gomokuService = null!;

    public Task HandleAsync(PlayerActor playerActor, GomokuReplayPlayReq gomokuReplayPlayReq)
    {
        return _gomokuService.HandleReplayPlayAsync(playerActor, gomokuReplayPlayReq);
    }
}
