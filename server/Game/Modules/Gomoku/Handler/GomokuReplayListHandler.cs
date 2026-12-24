using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Gomoku.Handler;

/*
 功能：查询本人 72 逻辑小时有效历史棋谱列表请求处理器。
 */
public sealed class GomokuReplayListHandler : IPlayerRequestHandler<GomokuReplayListReq>
{
    [Inject] private GomokuService _gomokuService = null!;

    public Task HandleAsync(PlayerActor playerActor, GomokuReplayListReq gomokuReplayListReq)
    {
        return _gomokuService.HandleReplayListAsync(playerActor, gomokuReplayListReq);
    }
}
