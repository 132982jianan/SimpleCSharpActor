using Common.Actor;
using Common.Di;
using Common.Service;
using Game.Modules.Account.Actor;
using Game.Modules.Account.Manager;
using Google.Protobuf;
using Proto;
using Rpc;

namespace Game.Modules.Account;

/// <summary>账号领域服务</summary>
public sealed class AccountService : IService
{
    [Inject] private ActorManager _actorManager = null!;
    [Inject] private AccountManager _accountManager = null!;

    public Task<AccountLoginAnswer?> LoginAsync(string accountId, string loginName, long sessionId)
    {
        return _actorManager.CallProtoAsync<AccountActorId, AccountActorState, AccountLoginAsk, AccountLoginAnswer>(
            new AccountActorId(accountId),
            new AccountLoginAsk { AccountId = accountId, LoginName = loginName, SessionId = sessionId });
    }

    public Task<AccountLogoutAnswer?> LogoutAsync(string accountId, long sessionId, LogoutReason logoutReason)
    {
        return _actorManager.CallProtoAsync<AccountActorId, AccountActorState, AccountLogoutAsk, AccountLogoutAnswer>(
            new AccountActorId(accountId),
            new AccountLogoutAsk { AccountId = accountId, SessionId = sessionId, Reason = logoutReason });
    }

    public async Task<GameKickAccountAnswer> RemoteKickAsync(GameKickAccountAsk gameKickAccountAsk)
    {
        return await _actorManager.CallProtoAsync<AccountActorId, AccountActorState, GameKickAccountAsk, GameKickAccountAnswer>(
            new AccountActorId(gameKickAccountAsk.AccountId), gameKickAccountAsk)
        ?? new GameKickAccountAnswer { Ok = false };
    }

    public Task<AccountClientMsgAnswer?> ForwardClientMsgAsync(string accountId, long sessionId, MsgId msgId, byte[] payloadBytes)
    {
        return _actorManager.CallProtoAsync<AccountActorId, AccountActorState, AccountClientMsgAsk, AccountClientMsgAnswer>(
            new AccountActorId(accountId),
            new AccountClientMsgAsk
            {
                AccountId = accountId,
                SessionId = sessionId,
                MsgId = msgId,
                Body = ByteString.CopyFrom(payloadBytes)
            });
    }

    public void PostHeartbeat(string accountId, long sessionId)
    {
        _actorManager.PostProto<AccountActorId, AccountActorState, AccountHeartbeatAsk>(
            new AccountActorId(accountId),
            new AccountHeartbeatAsk { SessionId = sessionId });
    }

    public Task HandleSectorListReqAsync(AccountActor accountActor, SectorListReq sectorListReq)
    {
        return _accountManager.HandleSectorListReqAsync(accountActor, sectorListReq);
    }

    public Task HandlePlayerLoginReqAsync(AccountActor accountActor, PlayerLoginReq playerLoginReq)
    {
        return _accountManager.HandlePlayerLoginReqAsync(accountActor, playerLoginReq);
    }

    public Task<AccountLoginAnswer> HandleLoginAsync(AccountActor accountActor, AccountLoginAsk accountLoginAsk, bool spawning)
    {
        return _accountManager.HandleLoginAsync(accountActor, accountLoginAsk, spawning);
    }

    public Task<AccountLogoutAnswer> HandleLogoutAsync(AccountActor accountActor, AccountLogoutAsk accountLogoutAsk)
    {
        return _accountManager.HandleLogoutAsync(accountActor, accountLogoutAsk);
    }

    public Task<GameKickAccountAnswer> HandleRemoteKickAsync(AccountActor accountActor, GameKickAccountAsk gameKickAccountAsk)
    {
        return _accountManager.HandleRemoteKickAsync(accountActor, gameKickAccountAsk);
    }

    public Task<AccountClientMsgAnswer> HandleClientMsgAsync(AccountActor accountActor, AccountClientMsgAsk accountClientMsgAsk)
    {
        return _accountManager.HandleClientMsgAsync(accountActor, accountClientMsgAsk);
    }

    public Task<ActorAnswer> HandleHeartbeatAsync(AccountActor accountActor, AccountHeartbeatAsk accountHeartbeatAsk)
    {
        return _accountManager.HandleHeartbeatAsync(accountActor, accountHeartbeatAsk);
    }
}
