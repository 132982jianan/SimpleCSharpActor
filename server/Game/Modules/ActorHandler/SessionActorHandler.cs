using Common.Actor;
using Common.Di;
using Common.Service;
using Game.Modules.Session;
using Game.Modules.Session.Actor;
using Rpc;

namespace Game.Modules.ActorHandler;

/*
 功能：SessionActor 的消息注册入口（对齐 SimpleKtActor / SimpleRustActor SessionActorHandler）。
 */
public sealed class SessionActorHandler : IActorHandler
{
    // 会话领域服务：统一承接 SessionActor 邮箱内的连接、路由、下行写入与踢出逻辑
    [Inject] private SessionService _sessionService = null!;

    public void RegisterHandlers(ActorManager actorManager)
    {
        var actorHandlerBinder = actorManager.Serve<SessionActor, SessionActorId, SessionActorState>();

        /*******************玩家请求*******************/

        //功能：（Game.GameWsServer -> Game.SessionActor）按消息号分流：心跳和账号登录在 Session 处理，其余已登录消息投递本机 AccountActor。
        actorHandlerBinder.ProtoRequest<SessionClientMsgAsk, ActorAnswer>(_sessionService.HandleClientMsgAsync);

        /*******************非玩家请求*******************/

        //功能：（Game.GameWsServer -> Game.SessionActor）WS RSA/AES 握手完成后创建本地会话 Actor 并持有发送句柄。
        actorHandlerBinder.ProtoSpawn<SessionConnectedAsk, ActorAnswer>(_sessionService.HandleConnectedAsync);

        //功能：（Game.AccountActor / Game.PlayerActor -> Game.SessionActor）向客户端加密 WebSocket 连接写入下行 Protobuf 消息并同步会话标识。
        actorHandlerBinder.ProtoRequest<SessionPushAsk, SessionPushAnswer>(_sessionService.HandlePushAsync);

        //功能：（Game.SessionService.GameTimeListener -> Game.SessionActor）GM 调时后向客户端推送最新逻辑时间戳。
        actorHandlerBinder.ProtoRequest<SessionSyncGameTimeAsk, ActorAnswer>(_sessionService.HandleSyncGameTimeAsync);

        //功能：（Game.AccountActor -> Game.SessionActor）向客户端推送登出原因、关闭旧连接并结束会话 Actor。
        actorHandlerBinder.ProtoRequest<SessionKickAsk, SessionKickAnswer>(_sessionService.HandleKickAsync);

        //功能：（Game.GameWsServer -> Game.SessionActor）底层 WS 断开或超时后通知本机 AccountActor 释放账号占位。
        actorHandlerBinder.ProtoRequest<SessionDisconnectedAsk, ActorAnswer>(_sessionService.HandleDisconnectedAsync);

        //功能：（Game.GameStart -> Game.SessionActor）优雅停服时向客户端推送停服原因并关闭会话 Actor。
        actorHandlerBinder.ProtoRequest<SessionShutdownAsk, ActorAnswer>(_sessionService.HandleShutdownAsync);
    }
}
