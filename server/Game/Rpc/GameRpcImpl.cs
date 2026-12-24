using Common.Di;
using Game.Modules.Account;
using Game.Modules.Gomoku;
using Game.Modules.Player;
using Grpc.Core;
using Rpc;

namespace Game.Rpc;

/*
 功能：Game 节点内部 gRPC 服务实现，统一路由至对应领域 Service。
 */
public sealed class GameRpcImpl : GameRpcService.GameRpcServiceBase
{
    // 账号领域服务：处理跨 Game 节点顶号互踢指令
    [Inject] private AccountService _accountService = null!;
    // 玩家领域服务：转发 Center/Room 下行客户端推送
    [Inject] private PlayerService _playerService = null!;
    // 五子棋领域服务：处理匹配成局通知与终局结算回调
    [Inject] private GomokuService _gomokuService = null!;

    //功能：（Other Game -> Game.AccountActor）跨 Game 顶号互踢旧在线账号占位。
    public override Task<GameKickAccountAnswer> KickAccount(
        GameKickAccountAsk gameKickAccountAsk,
        ServerCallContext serverCallContext)
    {
        return _accountService.RemoteKickAsync(gameKickAccountAsk);
    }

    //功能：（Center / Room -> Game.PlayerActor）向指定在线玩家转发客户端下行推送消息。
    public override Task<GamePushPlayerAnswer> PushToPlayer(
        GamePushPlayerAsk gamePushPlayerAsk,
        ServerCallContext serverCallContext)
    {
        return _playerService.PushToPlayerAsync(gamePushPlayerAsk);
    }

    //功能：（Center.GomokuMatchActor -> Game.PlayerActor）通知在线玩家五子棋匹配成功并绑定房间路由。
    public override Task<GameGomokuMatchSuccessAnswer> NotifyGomokuMatchSuccess(
        GameGomokuMatchSuccessAsk gameGomokuMatchSuccessAsk,
        ServerCallContext serverCallContext)
    {
        return _gomokuService.NotifyMatchSuccessAsync(gameGomokuMatchSuccessAsk);
    }

    //功能：（Room.GomokuRoomActor -> Game.PlayerActor）通知在线玩家五子棋终局结算并落盘刷新双榜。
    public override Task<GameGomokuSettleAnswer> NotifyGomokuGameSettle(
        GameGomokuSettleAsk gameGomokuSettleAsk,
        ServerCallContext serverCallContext)
    {
        return _gomokuService.NotifyGameSettleAsync(gameGomokuSettleAsk);
    }
}
