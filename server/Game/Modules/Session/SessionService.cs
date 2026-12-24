using Common.Actor;
using Common.Di;
using Common.Proto;
using Common.Service;
using Common.Time;
using Game.Modules.Session.Actor;
using Game.Modules.Session.Manager;
using Game.Net;
using Google.Protobuf;
using Proto;
using Rpc;

namespace Game.Modules.Session;

/// <summary>会话领域服务（负责连接接入、下行发包、踢人、时钟同步广播与停服排空）</summary>
public sealed class SessionService : IService, IGameTimeListener
{
    [Inject] private ActorManager _actorManager = null!;
    [Inject] private SessionManager _sessionManager = null!;

    public Task OnInitAsync()
    {
        GameClock.Global.RegisterListener(this);
        return Task.CompletedTask;
    }

    public void OnSessionConnected(GameClientConnection gameClientConnection)
    {
        var initialState = new SessionActorState
        {
            SessionId = gameClientConnection.SessionId,
            Connection = gameClientConnection
        };
        _actorManager.PostProtoWithInitialState(
            new SessionActorId(gameClientConnection.SessionId),
            new SessionConnectedAsk(),
            initialState);
    }

    public void OnClientMessage(long sessionId, MsgId msgId, byte[] payloadBytes)
    {
        _actorManager.PostProto<SessionActorId, SessionActorState, SessionClientMsgAsk>(
            new SessionActorId(sessionId),
            new SessionClientMsgAsk { MsgId = msgId, Body = ByteString.CopyFrom(payloadBytes) });
    }

    public void OnSessionDisconnected(long sessionId, string disconnectReason)
    {
        _actorManager.PostProto<SessionActorId, SessionActorState, SessionDisconnectedAsk>(
            new SessionActorId(sessionId),
            new SessionDisconnectedAsk { Reason = disconnectReason });
    }

    public Task HandleHeartBeatAsync(SessionActor sessionActor, HeartBeatReq heartBeatReq)
    {
        return _sessionManager.HandleHeartBeatAsync(sessionActor, heartBeatReq);
    }

    public Task HandleAccountLoginAsync(SessionActor sessionActor, AccountLoginReq accountLoginReq)
    {
        return _sessionManager.HandleAccountLoginReqAsync(sessionActor, accountLoginReq);
    }

    public Task<ActorAnswer> HandleConnectedAsync(SessionActor sessionActor, SessionConnectedAsk sessionConnectedAsk)
    {
        return _sessionManager.HandleConnectedAsync(sessionActor, sessionConnectedAsk);
    }

    public Task<ActorAnswer> HandleClientMsgAsync(SessionActor sessionActor, SessionClientMsgAsk sessionClientMsgAsk)
    {
        return _sessionManager.HandleClientMsgAsync(sessionActor, sessionClientMsgAsk);
    }

    public Task<SessionPushAnswer> HandlePushAsync(SessionActor sessionActor, SessionPushAsk sessionPushAsk)
    {
        return _sessionManager.HandlePushAsync(sessionActor, sessionPushAsk);
    }

    public Task<ActorAnswer> HandleSyncGameTimeAsync(SessionActor sessionActor, SessionSyncGameTimeAsk sessionSyncGameTimeAsk)
    {
        return _sessionManager.HandleSyncGameTimeAsync(sessionActor, sessionSyncGameTimeAsk);
    }

    public Task<SessionKickAnswer> HandleKickAsync(SessionActor sessionActor, SessionKickAsk sessionKickAsk)
    {
        return _sessionManager.HandleKickAsync(sessionActor, sessionKickAsk);
    }

    public Task<ActorAnswer> HandleDisconnectedAsync(SessionActor sessionActor, SessionDisconnectedAsk sessionDisconnectedAsk)
    {
        return _sessionManager.HandleDisconnectedAsync(sessionActor, sessionDisconnectedAsk);
    }

    public Task<ActorAnswer> HandleShutdownAsync(SessionActor sessionActor, SessionShutdownAsk sessionShutdownAsk)
    {
        return _sessionManager.HandleShutdownAsync(sessionActor, sessionShutdownAsk);
    }

    public void PostMessage(long sessionId, IMessage message, string accountId = "", long playerId = 0)
    {
        var msgId = ClientMessageRegistry.ResolveMsgId(message);
        PostRaw(sessionId, msgId, message.ToByteArray(), accountId, playerId);
    }

    public void PostRaw(long sessionId, MsgId msgId, byte[] payloadBytes, string accountId = "", long playerId = 0)
    {
        _actorManager.PostProto<SessionActorId, SessionActorState, SessionPushAsk>(
            new SessionActorId(sessionId),
            new SessionPushAsk
            {
                SessionId = sessionId,
                MsgId = msgId,
                Body = ByteString.CopyFrom(payloadBytes),
                AccountId = accountId,
                PlayerId = playerId
            });
    }

    public Task<SessionKickAnswer?> KickSessionAsync(long sessionId, LogoutReason logoutReason, string kickMessage)
    {
        return _actorManager.CallProtoAsync<SessionActorId, SessionActorState, SessionKickAsk, SessionKickAnswer>(
            new SessionActorId(sessionId),
            new SessionKickAsk { SessionId = sessionId, Reason = logoutReason, Message = kickMessage });
    }

    public Task OnGameTimeChangedAsync(long newOffsetMillis, long newGameTimeMillis, bool isReset)
    {
        _actorManager.BroadcastProto<SessionActorId, SessionActorState, SessionSyncGameTimeAsk>(new SessionSyncGameTimeAsk());
        return Task.CompletedTask;
    }

    public Task ShutdownAllSessionsAsync(string shutdownReason)
    {
        return _actorManager.FinalizeProtoAsync<SessionActorId, SessionActorState, SessionShutdownAsk>(
            new SessionShutdownAsk { Reason = shutdownReason });
    }
}
