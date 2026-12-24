using Common.Actor;
using Common.Di;
using Common.Service;
using Game.Modules.Account;
using Game.Modules.Account.Actor;
using Rpc;

namespace Game.Modules.ActorHandler;

/*
 功能：AccountActor 的消息注册入口（对齐 SimpleKtActor / SimpleRustActor AccountActorHandler）。
 */
public sealed class AccountActorHandler : IActorHandler
{
    // 账号领域服务：统一承接账号 MongoDB 原子占位、跨服互踢、选服与消息路由逻辑
    [Inject] private AccountService _accountService = null!;

    public void RegisterHandlers(ActorManager actorManager)
    {
        var actorHandlerBinder = actorManager.Serve<AccountActor, AccountActorId, AccountActorState>();

        /*******************玩家请求*******************/

        //功能：（Game.SessionActor -> Game.AccountActor）校验账号并执行 MongoDB 原子占位，发现旧在线会话时触发同服/跨服互踢。
        actorHandlerBinder.ProtoRequestSpawn<AccountLoginAsk, AccountLoginAnswer>(_accountService.HandleLoginAsync);

        //功能：（Game.SessionActor -> Game.AccountActor）处理区服列表/选服登录或将角色阶段消息转发至 PlayerActor。
        actorHandlerBinder.ProtoRequest<AccountClientMsgAsk, AccountClientMsgAnswer>(_accountService.HandleClientMsgAsync);

        /*******************非玩家请求*******************/

        //功能：（Game.SessionActor -> Game.AccountActor）将已登录连接的心跳转发至在线 PlayerActor。
        actorHandlerBinder.ProtoRequest<AccountHeartbeatAsk, ActorAnswer>(_accountService.HandleHeartbeatAsync);

        //功能：（Game.SessionActor -> Game.AccountActor）执行玩家登出存盘并释放 MongoDB 账号占位。
        actorHandlerBinder.ProtoRequest<AccountLogoutAsk, AccountLogoutAnswer>(_accountService.HandleLogoutAsync);

        //功能：（Game.GameRpcImpl -> Game.AccountActor）响应其他 Game 节点的跨服顶号互踢指令。
        actorHandlerBinder.ProtoRequest<GameKickAccountAsk, GameKickAccountAnswer>(_accountService.HandleRemoteKickAsync);
    }
}
