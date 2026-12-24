using Common.Actor;
using Common.Context;
using Common.Db;
using Common.Di;
using Common.Modules.Config;
using Common.Modules.Id;
using Common.Mongo;
using Common.Rpc;
using Common.Time;
using Game.ClientMessage;
using Game.Modules.Account.Actor;
using Game.Modules.Player;
using Game.Modules.Session;
using MongoDB.Bson;
using MongoDB.Driver;
using Proto;
using Rpc;
using Serilog;

namespace Game.Modules.Account.Manager;

/// <summary>AccountActor 生命周期、MongoDB 原子占位互踢与 1 服选服管理器</summary>
public sealed class AccountManager
{
    private const long StaleOccupancyMillis = 60_000L;

    [Inject] private AccountProtoManager _protoManager = null!;
    [Inject] private SessionService _sessionService = null!;
    [Inject] private PlayerService _playerService = null!;
    [Inject] private PlayerRequestRegistry _requestRegistry = null!;
    [Inject] private GlobalConfigModule _globalConfig = null!;
    [Inject] private IdService _idService = null!;
    [Inject] private Cluster _cluster = null!;

    public async Task<AccountLoginAnswer> HandleLoginAsync(
        AccountActor accountActor,
        AccountLoginAsk accountLoginAsk,
        bool spawning)
    {
        var accountId = accountActor.Id.AccountId;

        // 1. 同 Game 账号已在线 -> 踢旧连接并拒绝本次新登录（提示重登）
        if (!spawning)
        {
            Serilog.Log.Information("同 Game 账号重入互踢: accountId={AccountId}", accountId);
            await PerformAccountLogoutAsync(accountActor, LogoutReason.LogoutOtherLogin, "您的账号在其他设备登录，已被迫下线", kickSession: true);
            return new AccountLoginAnswer
            {
                Ok = false,
                ErrorCode = (int)ErrorCode.LoginAlreadyLogin,
                Message = "账号已在线，已将旧连接踢下线，请重新登录"
            };
        }

        // 2. MongoDB 原子条件占位（gameNodeId 为空时置为本节点）
        var selfNodeId = NodeContext.NodeId.Id;
        var physicalNowMillis = GameClock.Global.SystemTimeMillis;
        var loginUtc = DateTimeOffset.FromUnixTimeMilliseconds(physicalNowMillis).UtcDateTime;
        var accountCollection = GameDb.Global.DbAccount;

        var updateDefinition = Builders<DbAccount>.Update
            .Set(DbAccount.FieldGameNodeId, selfNodeId)
            .Set(DbAccount.FieldLoginAt, loginUtc)
            .Set(DbAccount.FieldLoginName, accountLoginAsk.LoginName);

        var dbAccount = await accountCollection.FindOneNullAndUpdateAsync(accountId, DbAccount.FieldGameNodeId, updateDefinition);
        if (dbAccount is null)
        {
            var newPlayerId = await _idService.NextPlayerIdAsync();
            var candidateAccount = new DbAccount
            {
                AccountId = accountId,
                LoginName = accountLoginAsk.LoginName,
                GameNodeId = selfNodeId,
                LoginAt = loginUtc,
                PlayerId = newPlayerId,
                CreatedAt = GameClock.Global.NowUtc
            };
            if (await accountCollection.InsertAsync(candidateAccount))
            {
                dbAccount = candidateAccount;
            }
        }

        // 3. 占位失败说明其他节点持有该账号 -> 触发跨服互踢或清理超时占位，拒绝本次登录
        if (dbAccount is null)
        {
            await KickRemoteOrClearStaleAsync(accountId, selfNodeId, physicalNowMillis);
            accountActor.Close();
            return new AccountLoginAnswer
            {
                Ok = false,
                ErrorCode = (int)ErrorCode.LoginAlreadyLogin,
                Message = "账号正在其他大厅在线，已触发踢出，请重新登录"
            };
        }

        if (dbAccount.PlayerId <= 0)
        {
            dbAccount.PlayerId = await _idService.NextPlayerIdAsync();
            await accountCollection.Raw.UpdateOneAsync(
                Builders<DbAccount>.Filter.Eq(account => account.AccountId, accountId),
                Builders<DbAccount>.Update.Set(DbAccount.FieldPlayerId, dbAccount.PlayerId));
        }

        var defaultSectorInfo = await BuildDefaultSectorInfoAsync(dbAccount);
        accountActor.SetState(new AccountActorState
        {
            DbAccount = dbAccount,
            SessionId = accountLoginAsk.SessionId,
            PlayerId = null
        });

        var accountLoginResp = _protoManager.BuildAccountLoginResponse(accountId, defaultSectorInfo);
        _sessionService.PostMessage(accountLoginAsk.SessionId, accountLoginResp, accountId, dbAccount.PlayerId);
        return new AccountLoginAnswer { Ok = true };
    }

    public async Task<AccountLogoutAnswer> HandleLogoutAsync(
        AccountActor accountActor,
        AccountLogoutAsk accountLogoutAsk)
    {
        var accountActorState = accountActor.State;
        if (accountActorState is null) return new AccountLogoutAnswer { Ok = true };
        if (accountLogoutAsk.SessionId > 0 && accountActorState.SessionId != accountLogoutAsk.SessionId)
        {
            return new AccountLogoutAnswer { Ok = true };
        }
        await PerformAccountLogoutAsync(accountActor, accountLogoutAsk.Reason, "账号下线", kickSession: false);
        return new AccountLogoutAnswer { Ok = true };
    }

    public async Task<GameKickAccountAnswer> HandleRemoteKickAsync(
        AccountActor accountActor,
        GameKickAccountAsk gameKickAccountAsk)
    {
        if (accountActor.State is null)
        {
            return new GameKickAccountAnswer { Ok = false };
        }
        await PerformAccountLogoutAsync(accountActor, gameKickAccountAsk.Reason, gameKickAccountAsk.Message, kickSession: true);
        return new GameKickAccountAnswer { Ok = true };
    }

    public async Task<AccountClientMsgAnswer> HandleClientMsgAsync(
        AccountActor accountActor,
        AccountClientMsgAsk accountClientMsgAsk)
    {
        var accountActorState = accountActor.State;
        if (accountActorState is null || accountActorState.SessionId != accountClientMsgAsk.SessionId)
        {
            return new AccountClientMsgAnswer { Ok = false };
        }

        var requestStage = _requestRegistry.GetStage(accountClientMsgAsk.MsgId);
        var payloadBytes = accountClientMsgAsk.Body.ToByteArray();

        if (requestStage == RequestStage.Account)
        {
            await _requestRegistry.DispatchAsync(RequestStage.Account, accountClientMsgAsk.MsgId, accountActor, payloadBytes);
            return new AccountClientMsgAnswer { Ok = true };
        }

        if (requestStage == RequestStage.Player && accountActorState.PlayerId.HasValue)
        {
            _playerService.PostClientMsg(accountActorState.PlayerId.Value, accountActorState.SessionId, accountClientMsgAsk.MsgId, payloadBytes);
            return new AccountClientMsgAnswer { Ok = true };
        }

        Serilog.Log.Warning("AccountActor 无法路由消息 {MsgId}: accountId={Acc}, playerId={Pid}",
            accountClientMsgAsk.MsgId, accountActorState.AccountId, accountActorState.PlayerId);
        return new AccountClientMsgAnswer { Ok = false };
    }

    public Task<ActorAnswer> HandleHeartbeatAsync(
        AccountActor accountActor,
        AccountHeartbeatAsk accountHeartbeatAsk)
    {
        var accountActorState = accountActor.State;
        if (accountActorState is { PlayerId: > 0 } && accountActorState.SessionId == accountHeartbeatAsk.SessionId)
        {
            _playerService.PostHeartbeat(accountActorState.PlayerId.Value);
        }
        return Task.FromResult(new ActorAnswer { Ok = true });
    }

    public async Task HandleSectorListReqAsync(AccountActor accountActor, SectorListReq sectorListReq)
    {
        var accountActorState = accountActor.MustState();
        var defaultSectorInfo = await BuildDefaultSectorInfoAsync(accountActorState.DbAccount);
        _sessionService.PostMessage(accountActorState.SessionId, _protoManager.BuildSectorListResponse(defaultSectorInfo), accountActorState.AccountId);
    }

    public async Task HandlePlayerLoginReqAsync(AccountActor accountActor, PlayerLoginReq playerLoginReq)
    {
        var accountActorState = accountActor.MustState();
        var globalConfig = _globalConfig.Current;
        var targetSectorId = playerLoginReq.SectorId <= 0 ? globalConfig.DefaultSectorId : playerLoginReq.SectorId;
        if (targetSectorId != globalConfig.DefaultSectorId)
        {
            _sessionService.PostMessage(
                accountActorState.SessionId,
                _protoManager.BuildPlayerLoginError(ErrorCode.LoginSectorNotFound, targetSectorId, GameClock.Global.NowMillis),
                accountActorState.AccountId);
            return;
        }

        var playerId = accountActorState.DbAccount.PlayerId;
        accountActorState.PlayerId = playerId;

        await _playerService.LoginPlayerAsync(new PlayerLoginAsk
        {
            AccountId = accountActorState.AccountId,
            LoginName = accountActorState.LoginName,
            SessionId = accountActorState.SessionId,
            SectorId = targetSectorId
        }, playerId);
    }

    private async Task PerformAccountLogoutAsync(
        AccountActor accountActor,
        LogoutReason logoutReason,
        string logoutMessage,
        bool kickSession)
    {
        var accountActorState = accountActor.State;
        if (accountActorState is null)
        {
            accountActor.Close();
            return;
        }

        if (accountActorState.PlayerId is { } playerId)
        {
            accountActorState.PlayerId = null;
            await _playerService.LogoutPlayerAsync(playerId, accountActorState.SessionId, logoutReason);
        }

        if (kickSession)
        {
            await _sessionService.KickSessionAsync(accountActorState.SessionId, logoutReason, logoutMessage);
        }

        await ReleaseAccountOccupancyAsync(accountActorState.AccountId, NodeContext.NodeId.Id);
        accountActor.Close();
    }

    private static async Task ReleaseAccountOccupancyAsync(string accountId, int selfNodeId)
    {
        try
        {
            var filterDefinition = Builders<DbAccount>.Filter.And(
                Builders<DbAccount>.Filter.Eq(account => account.AccountId, accountId),
                Builders<DbAccount>.Filter.Eq(account => account.GameNodeId, selfNodeId));
            var updateDefinition = Builders<DbAccount>.Update
                .Set(DbAccount.FieldGameNodeId, BsonNull.Value)
                .Set(DbAccount.FieldLoginAt, BsonNull.Value);
            await GameDb.Global.DbAccount.Raw.UpdateOneAsync(filterDefinition, updateDefinition);
        }
        catch (Exception exception)
        {
            Serilog.Log.Warning(exception, "释放账号占位失败: accountId={AccountId}", accountId);
        }
    }

    private async Task KickRemoteOrClearStaleAsync(string accountId, int selfNodeId, long physicalNowMillis)
    {
        var existingAccount = await GameDb.Global.DbAccount.FindByIdAsync(accountId);
        if (existingAccount?.GameNodeId is not { } oldNodeId) return;

        var kicked = false;
        if (oldNodeId != selfNodeId)
        {
            var gameKickAccountAnswer = await _cluster.CallGameAsync(oldNodeId, (gameRpcClient, callOptions) =>
                gameRpcClient.KickAccountAsync(new GameKickAccountAsk
                {
                    AccountId = accountId,
                    Reason = LogoutReason.LogoutOtherLogin,
                    Message = "您的账号在其他设备登录，已被迫下线"
                }, callOptions));
            kicked = gameKickAccountAnswer is { Ok: true };
        }

        if (!kicked)
        {
            // 若旧节点已下线或无本地会话，判断本节点残余占位或物理时间超 1 分钟则原子清理过期占位
            var loginMillis = existingAccount.LoginAt.HasValue
                ? new DateTimeOffset(DateTime.SpecifyKind(existingAccount.LoginAt.Value, DateTimeKind.Utc)).ToUnixTimeMilliseconds()
                : 0L;
            var isStale = oldNodeId == selfNodeId || (physicalNowMillis - loginMillis >= StaleOccupancyMillis);
            if (isStale)
            {
                await ReleaseAccountOccupancyAsync(accountId, oldNodeId);
                Serilog.Log.Information("已自动清理过期/残留账号占位: accountId={Acc}, oldGameNode={Old}", accountId, oldNodeId);
            }
        }
    }

    private async Task<SectorInfo> BuildDefaultSectorInfoAsync(DbAccount dbAccount)
    {
        var globalConfig = _globalConfig.Current;
        var existingPlayer = dbAccount.PlayerId > 0
            ? await GameDb.Global.DbPlayer.FindByIdAsync(dbAccount.PlayerId)
            : null;
        return new SectorInfo
        {
            SectorId = globalConfig.DefaultSectorId,
            SectorName = globalConfig.DefaultSectorName,
            Status = 1,
            HasRole = existingPlayer is not null,
            RoleNickname = existingPlayer?.Nickname ?? ""
        };
    }
}
