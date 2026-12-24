using Common.Actor;
using Common.Di;
using Common.Proto;
using Common.Time;
using Game.ClientMessage;
using Game.Modules.Account;
using Game.Modules.Session.Actor;
using Google.Protobuf;
using Proto;
using Rpc;
using Serilog;

namespace Game.Modules.Session.Manager;

/// <summary>SessionActor 生命周期、消息分流、心跳与下发管理</summary>
public sealed class SessionManager
{
    [Inject] private PlayerRequestRegistry _requestRegistry = null!;
    [Inject] private AccountService _accountService = null!;

    public Task<ActorAnswer> HandleConnectedAsync(
        SessionActor sessionActor,
        SessionConnectedAsk sessionConnectedAsk)
    {
        Serilog.Log.Debug("SessionActor 建立连接: sid={Sid}", sessionActor.Id.SessionId);
        return Task.FromResult(new ActorAnswer { Ok = true });
    }

    public async Task<ActorAnswer> HandleClientMsgAsync(
        SessionActor sessionActor,
        SessionClientMsgAsk sessionClientMsgAsk)
    {
        var sessionActorState = sessionActor.State;
        if (sessionActorState is null) return new ActorAnswer { Ok = false };

        var requestStage = _requestRegistry.GetStage(sessionClientMsgAsk.MsgId);
        if (requestStage is null)
        {
            Serilog.Log.Warning("收到未注册客户端消息: sid={Sid}, msgId={MsgId}", sessionActorState.SessionId, sessionClientMsgAsk.MsgId);
            return new ActorAnswer { Ok = false };
        }

        var payloadBytes = sessionClientMsgAsk.Body.ToByteArray();
        if (requestStage == RequestStage.Session)
        {
            await _requestRegistry.DispatchAsync(RequestStage.Session, sessionClientMsgAsk.MsgId, sessionActor, payloadBytes);
            return new ActorAnswer { Ok = true };
        }

        if (string.IsNullOrEmpty(sessionActorState.AccountId))
        {
            Serilog.Log.Warning("未登录账号发送 {Stage} 阶段消息 {MsgId}: sid={Sid}", requestStage, sessionClientMsgAsk.MsgId, sessionActorState.SessionId);
            return new ActorAnswer { Ok = false };
        }

        await _accountService.ForwardClientMsgAsync(sessionActorState.AccountId, sessionActorState.SessionId, sessionClientMsgAsk.MsgId, payloadBytes);
        return new ActorAnswer { Ok = true };
    }

    public Task<ActorAnswer> HandleHeartBeatAsync(SessionActor sessionActor, HeartBeatReq heartBeatReq)
    {
        var sessionActorState = sessionActor.MustState();
        var heartBeatResp = new HeartBeatResp { ServerTime = GameClock.Global.NowMillis };
        SendToSessionState(sessionActorState, heartBeatResp);

        if (!string.IsNullOrEmpty(sessionActorState.AccountId))
        {
            _accountService.PostHeartbeat(sessionActorState.AccountId, sessionActorState.SessionId);
        }
        return Task.FromResult(new ActorAnswer { Ok = true });
    }

    public async Task HandleAccountLoginReqAsync(SessionActor sessionActor, AccountLoginReq accountLoginReq)
    {
        var sessionActorState = sessionActor.MustState();
        var loginName = (accountLoginReq.LoginName ?? "").Trim();
        if (string.IsNullOrEmpty(loginName) || loginName.Length > 64)
        {
            SendToSessionState(sessionActorState, new AccountFailPush
            {
                Code = ErrorCode.LoginInvalidAccount,
                Message = "登录账号名不合法"
            });
            return;
        }

        var loginType = accountLoginReq.LoginType == LoginType.LoginUnknown ? LoginType.LoginDebug : accountLoginReq.LoginType;
        var accountId = $"{(int)loginType}_{loginName}";
        var accountLoginAnswer = await _accountService.LoginAsync(accountId, loginName, sessionActorState.SessionId);

        if (accountLoginAnswer is { Ok: true })
        {
            sessionActorState.AccountId = accountId;
        }
        else
        {
            var errorCode = accountLoginAnswer is not null ? (ErrorCode)accountLoginAnswer.ErrorCode : ErrorCode.ErrServerBusy;
            SendToSessionState(sessionActorState, new AccountFailPush
            {
                Code = errorCode,
                Message = accountLoginAnswer?.Message ?? "登录失败，请稍后重试"
            });
        }
    }

    public Task<SessionPushAnswer> HandlePushAsync(
        SessionActor sessionActor,
        SessionPushAsk sessionPushAsk)
    {
        var sessionActorState = sessionActor.State;
        if (sessionActorState is null) return Task.FromResult(new SessionPushAnswer { Ok = false });
        if (!string.IsNullOrEmpty(sessionPushAsk.AccountId)) sessionActorState.AccountId = sessionPushAsk.AccountId;
        if (sessionPushAsk.PlayerId > 0) sessionActorState.PlayerId = sessionPushAsk.PlayerId;

        var enqueued = sessionActorState.Connection.EnqueueSend(sessionPushAsk.MsgId, sessionPushAsk.Body.ToByteArray());
        return Task.FromResult(new SessionPushAnswer { Ok = enqueued });
    }

    public Task<ActorAnswer> HandleSyncGameTimeAsync(
        SessionActor sessionActor,
        SessionSyncGameTimeAsk sessionSyncGameTimeAsk)
    {
        var sessionActorState = sessionActor.State;
        if (sessionActorState is not null)
        {
            SendToSessionState(sessionActorState, new GameTimeSyncPush { ServerTime = GameClock.Global.NowMillis });
        }
        return Task.FromResult(new ActorAnswer { Ok = true });
    }

    public Task<SessionKickAnswer> HandleKickAsync(
        SessionActor sessionActor,
        SessionKickAsk sessionKickAsk)
    {
        var sessionActorState = sessionActor.State;
        if (sessionActorState is null) return Task.FromResult(new SessionKickAnswer { Ok = false });

        SendToSessionState(sessionActorState, new AccountLogoutPush
        {
            Reason = sessionKickAsk.Reason,
            Message = sessionKickAsk.Message
        });
        sessionActorState.AccountId = null;
        sessionActorState.Connection.RequestClose();
        sessionActor.Close();
        return Task.FromResult(new SessionKickAnswer { Ok = true });
    }

    public async Task<ActorAnswer> HandleDisconnectedAsync(
        SessionActor sessionActor,
        SessionDisconnectedAsk sessionDisconnectedAsk)
    {
        var sessionActorState = sessionActor.State;
        if (sessionActorState is not null && !string.IsNullOrEmpty(sessionActorState.AccountId))
        {
            var accountId = sessionActorState.AccountId;
            sessionActorState.AccountId = null;
            await _accountService.LogoutAsync(accountId, sessionActorState.SessionId, LogoutReason.LogoutNormal);
        }
        sessionActor.Close();
        return new ActorAnswer { Ok = true };
    }

    public async Task<ActorAnswer> HandleShutdownAsync(
        SessionActor sessionActor,
        SessionShutdownAsk sessionShutdownAsk)
    {
        var sessionActorState = sessionActor.State;
        if (sessionActorState is not null)
        {
            SendToSessionState(sessionActorState, new AccountLogoutPush
            {
                Reason = LogoutReason.LogoutServerShutdown,
                Message = sessionShutdownAsk.Reason
            });
            if (!string.IsNullOrEmpty(sessionActorState.AccountId))
            {
                var accountId = sessionActorState.AccountId;
                sessionActorState.AccountId = null;
                await _accountService.LogoutAsync(accountId, sessionActorState.SessionId, LogoutReason.LogoutServerShutdown);
            }
            sessionActorState.Connection.RequestClose();
        }
        sessionActor.Close();
        return new ActorAnswer { Ok = true };
    }

    public static void SendToSessionState(SessionActorState sessionActorState, IMessage message)
    {
        var msgId = ClientMessageRegistry.ResolveMsgId(message);
        sessionActorState.Connection.EnqueueSend(msgId, message.ToByteArray());
    }
}
