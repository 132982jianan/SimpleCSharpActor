using Common.Actor;
using Common.Context;
using Common.Db;
using Common.Di;
using Common.Modules.Config;
using Common.Modules.Event;
using Common.Modules.Rank;
using Common.Mongo;
using Common.Redis;
using Common.Rpc;
using Common.Time;
using Game.ClientMessage;
using Game.Modules.Event;
using Game.Modules.Player.Actor;
using Game.Modules.Session;
using Proto;
using Rpc;
using Serilog;

namespace Game.Modules.Player.Manager;

/// <summary>PlayerActor 生命周期、5 分钟脏存盘、跨逻辑日刷新、重连恢复与路由转发管理器</summary>
public sealed class PlayerManager
{
    [Inject] private SessionService _sessionService = null!;
    [Inject] private PlayerRequestRegistry _requestRegistry = null!;
    [Inject] private GlobalConfigModule _globalConfig = null!;
    [Inject] private RankConfigModule _rankConfig = null!;
    [Inject] private RankRedisManager _rankRedisManager = null!;
    [Inject] private EventService _eventService = null!;
    [Inject] private Cluster _cluster = null!;

    public async Task<ActorAnswer> HandleLoginAsync(
        PlayerActor playerActor,
        PlayerLoginAsk playerLoginAsk,
        bool spawning)
    {
        var playerId = playerActor.Id.PlayerId;
        var globalConfig = _globalConfig.Current;
        var nowUtc = GameClock.Global.NowUtc;
        var nowMillis = GameClock.Global.NowMillis;
        var dayKey = GameClock.Global.CurrentDayKey();

        var playerActorState = playerActor.State;
        var isNewPlayer = false;

        if (playerActorState is null)
        {
            var dbPlayer = await GameDb.Global.DbPlayer.FindByIdAsync(playerId);
            if (dbPlayer is null)
            {
                isNewPlayer = true;
                dbPlayer = new DbPlayer
                {
                    PlayerId = playerId,
                    AccountId = playerLoginAsk.AccountId,
                    SectorId = playerLoginAsk.SectorId,
                    Nickname = string.IsNullOrWhiteSpace(playerLoginAsk.LoginName) ? $"棋客{playerId % 10000}" : playerLoginAsk.LoginName,
                    AvatarId = 1,
                    FrameId = 1,
                    Beans = globalConfig.InitBeans,
                    Score = globalConfig.InitScore,
                    LastModuleSyncDay = dayKey,
                    CreatedAt = nowUtc,
                    UpdatedAt = nowUtc
                };
                await GameDb.Global.DbPlayer.ReplaceAsync(dbPlayer);
            }

            playerActorState = new PlayerActorState
            {
                PlayerId = playerId,
                AccountId = playerLoginAsk.AccountId,
                SessionId = playerLoginAsk.SessionId,
                Profile = dbPlayer,
                Dirty = false,
                LastSavedAtMillis = nowMillis
            };
            playerActor.SetState(playerActorState);
        }
        else
        {
            playerActorState.SessionId = playerLoginAsk.SessionId;
        }

        // 记录在线 Game 节点映射并刷新排行榜快照
        await RedisManager.Global.HSetAsync(RedisKeyDef.OnlinePlayerHash.Key(), playerId.ToString(), NodeContext.NodeId.Id.ToString());
        await SyncRankSnapshotAsync(playerActorState.Profile);

        // 下发 PlayerLoginResp
        _sessionService.PostMessage(playerActorState.SessionId, new PlayerLoginResp
        {
            Code = ErrorCode.ErrOk,
            Player = playerActorState.Profile.ToBrief(online: true),
            SectorId = playerActorState.Profile.SectorId,
            ServerTime = nowMillis
        }, playerActorState.AccountId, playerId);

        // 依次发布三个登录事件（在 PlayerActor 邮箱内严格顺序执行）
        var isDayChanged = !string.Equals(playerActorState.Profile.LastModuleSyncDay, dayKey, StringComparison.Ordinal);
        if (isDayChanged)
        {
            playerActorState.Profile.LastModuleSyncDay = dayKey;
            playerActorState.MarkDirty();
        }

        await _eventService.PublishAsync(new PlayerLoginEvent(playerActorState, isNewPlayer),
            (listenerKey, exception) => Serilog.Log.Error(exception, "PlayerLoginEvent 监听器 {Key} 异常", listenerKey));
        await _eventService.PublishAsync(new PlayerSyncModuleDataEvent(playerActorState, dayKey, isDayChanged),
            (listenerKey, exception) => Serilog.Log.Error(exception, "PlayerSyncModuleDataEvent 监听器 {Key} 异常", listenerKey));
        await _eventService.PublishAsync(new PlayerLoginAfterSyncEvent(playerActorState),
            (listenerKey, exception) => Serilog.Log.Error(exception, "PlayerLoginAfterSyncEvent 监听器 {Key} 异常", listenerKey));

        // 向 Center 查询是否有未结束五子棋房间（跨 Game 无感重连）
        var centerPlayerOnlineAnswer = await _cluster.CallCenterAsync((centerRpcClient, callOptions) =>
            centerRpcClient.PlayerOnlineAsync(new CenterPlayerOnlineAsk
            {
                Brief = playerActorState.Profile.ToBrief(online: true),
                GameNodeId = NodeContext.NodeId.Id
            }, callOptions));

        var inRoom = false;
        long roomId = 0;
        if (centerPlayerOnlineAnswer is { InRoom: true, RoomId: > 0, RoomNodeId: > 0 })
        {
            var roomReconnectAnswer = await _cluster.CallGomokuRoomAsync(centerPlayerOnlineAnswer.RoomNodeId, (roomRpcClient, callOptions) =>
                roomRpcClient.PlayerReconnectAsync(new GomokuRoomPlayerReconnectAsk
                {
                    RoomId = centerPlayerOnlineAnswer.RoomId,
                    PlayerId = playerId,
                    NewGameNodeId = NodeContext.NodeId.Id,
                    LatestBrief = playerActorState.Profile.ToBrief(online: true)
                }, callOptions));
            if (roomReconnectAnswer is { Ok: true })
            {
                inRoom = true;
                roomId = centerPlayerOnlineAnswer.RoomId;
                playerActorState.CurrentRoomId = centerPlayerOnlineAnswer.RoomId;
                playerActorState.CurrentRoomNodeId = centerPlayerOnlineAnswer.RoomNodeId;
                playerActorState.IsMatching = false;
            }
        }

        _sessionService.PostMessage(playerActorState.SessionId, new PlayerLoginFinishPush
        {
            PlayerId = playerId,
            InRoom = inRoom,
            RoomId = roomId
        }, playerActorState.AccountId, playerId);

        Serilog.Log.Information("玩家登录完成: pid={Pid}, nickname={Nick}, beans={Beans}, score={Score}, inRoom={InRoom}",
            playerId, playerActorState.Profile.Nickname, playerActorState.Profile.Beans, playerActorState.Profile.Score, inRoom);
        return new ActorAnswer { Ok = true };
    }

    public async Task<ActorAnswer> HandleLogoutAsync(
        PlayerActor playerActor,
        PlayerLogoutAsk playerLogoutAsk)
    {
        var playerActorState = playerActor.State;
        if (playerActorState is null)
        {
            playerActor.Close();
            return new ActorAnswer { Ok = true };
        }
        if (playerLogoutAsk.SessionId > 0 && playerActorState.SessionId != playerLogoutAsk.SessionId)
        {
            return new ActorAnswer { Ok = true };
        }

        // 1. 通知 Center 下线；若排队期断线被 Center 确认移出队列则全额退豆
        var centerPlayerOfflineAnswer = await _cluster.CallCenterAsync((centerRpcClient, callOptions) =>
            centerRpcClient.PlayerOfflineAsync(new CenterPlayerOfflineAsk
            {
                PlayerId = playerActorState.PlayerId,
                GameNodeId = NodeContext.NodeId.Id
            }, callOptions));

        if (playerActorState.IsMatching && centerPlayerOfflineAnswer is { RemovedFromGomokuMatch: true })
        {
            playerActorState.Profile.Beans += _globalConfig.Current.MatchEntryFee;
            playerActorState.IsMatching = false;
            playerActorState.MarkDirty();
            await SyncRankSnapshotAsync(playerActorState.Profile);
            Serilog.Log.Information("玩家排队断线已全额退还入场豆: pid={Pid}, beans={Beans}", playerActorState.PlayerId, playerActorState.Profile.Beans);
        }

        // 2. 若正在五子棋房间内，通知 Room 标记离线（不判负、不毁房）
        if (playerActorState.CurrentRoomId > 0 && playerActorState.CurrentRoomNodeId > 0)
        {
            _cluster.PostGomokuRoom(playerActorState.CurrentRoomNodeId, (roomRpcClient, callOptions) =>
                roomRpcClient.PlayerOfflineAsync(new GomokuRoomPlayerOfflineAsk
                {
                    RoomId = playerActorState.CurrentRoomId,
                    PlayerId = playerActorState.PlayerId
                }, callOptions));
        }

        // 3. 强制落盘主档并清理在线映射
        await SaveProfileAsync(playerActorState, force: true);
        await RedisManager.Global.HDelAsync(RedisKeyDef.OnlinePlayerHash.Key(), playerActorState.PlayerId.ToString());

        Serilog.Log.Information("玩家下线存盘完成: pid={Pid}, reason={Reason}", playerActorState.PlayerId, playerLogoutAsk.Reason);
        playerActor.Close();
        return new ActorAnswer { Ok = true };
    }

    public async Task<ActorAnswer> HandleClientMsgAsync(
        PlayerActor playerActor,
        PlayerClientMsgAsk playerClientMsgAsk)
    {
        var playerActorState = playerActor.State;
        if (playerActorState is null || playerActorState.SessionId != playerClientMsgAsk.SessionId)
        {
            return new ActorAnswer { Ok = false };
        }
        await _requestRegistry.DispatchAsync(RequestStage.Player, playerClientMsgAsk.MsgId, playerActor, playerClientMsgAsk.Body.ToByteArray());
        return new ActorAnswer { Ok = true };
    }

    public Task<ActorAnswer> HandleHeartbeatAsync(
        PlayerActor playerActor,
        PlayerHeartbeatAsk playerHeartbeatAsk)
    {
        var playerActorState = playerActor.State;
        if (playerActorState is not null)
        {
            return CheckDayInternalAsync(playerActorState);
        }
        return Task.FromResult(new ActorAnswer { Ok = true });
    }

    public Task<ActorAnswer> HandleCheckDayAsync(
        PlayerActor playerActor,
        PlayerCheckDayAsk playerCheckDayAsk)
    {
        var playerActorState = playerActor.State;
        if (playerActorState is null) return Task.FromResult(new ActorAnswer { Ok = true });
        return CheckDayInternalAsync(playerActorState);
    }

    private async Task<ActorAnswer> CheckDayInternalAsync(PlayerActorState playerActorState)
    {
        var currentDayKey = GameClock.Global.CurrentDayKey();
        if (!string.Equals(playerActorState.Profile.LastModuleSyncDay, currentDayKey, StringComparison.Ordinal))
        {
            playerActorState.Profile.LastModuleSyncDay = currentDayKey;
            playerActorState.MarkDirty();
            await _eventService.PublishAsync(new PlayerSyncModuleDataEvent(playerActorState, currentDayKey, IsDayChanged: true),
                (listenerKey, exception) => Serilog.Log.Error(exception, "跨天 PlayerSyncModuleDataEvent 监听器 {Key} 异常", listenerKey));

            _sessionService.PostMessage(playerActorState.SessionId, new PlayerDayChangedPush
            {
                ServerTime = GameClock.Global.NowMillis,
                Player = playerActorState.Profile.ToBrief(online: true)
            }, playerActorState.AccountId, playerActorState.PlayerId);
        }
        return new ActorAnswer { Ok = true };
    }

    public async Task<ActorAnswer> HandleSaveProfileAsync(
        PlayerActor playerActor,
        PlayerSaveProfileAsk playerSaveProfileAsk)
    {
        if (playerActor.State is { } playerActorState)
        {
            await SaveProfileAsync(playerActorState, force: false);
        }
        return new ActorAnswer { Ok = true };
    }

    public Task<GamePushPlayerAnswer> HandleForwardPushAsync(
        PlayerActor playerActor,
        GamePushPlayerAsk gamePushPlayerAsk)
    {
        var playerActorState = playerActor.State;
        if (playerActorState is null) return Task.FromResult(new GamePushPlayerAnswer { Ok = false });
        _sessionService.PostRaw(playerActorState.SessionId, gamePushPlayerAsk.MsgId, gamePushPlayerAsk.Body.ToByteArray(), playerActorState.AccountId, playerActorState.PlayerId);
        return Task.FromResult(new GamePushPlayerAnswer { Ok = true });
    }

    public async Task SaveProfileAsync(PlayerActorState playerActorState, bool force)
    {
        if (!force && !playerActorState.Dirty) return;
        playerActorState.Profile.UpdatedAt = GameClock.Global.NowUtc;
        await GameDb.Global.DbPlayer.ReplaceAsync(playerActorState.Profile);
        playerActorState.Dirty = false;
        playerActorState.LastSavedAtMillis = GameClock.Global.NowMillis;
    }

    public async Task SyncRankSnapshotAsync(DbPlayer dbPlayer)
    {
        try
        {
            await _rankRedisManager.UpdatePlayerMetaAsync(new RankPlayerMeta
            {
                PlayerId = dbPlayer.PlayerId,
                Nickname = dbPlayer.Nickname,
                AvatarId = dbPlayer.AvatarId,
                FrameId = dbPlayer.FrameId
            });
            if (_rankConfig.GetByRankType(RankType.RankScore) is { } scoreRankConfig)
                await _rankRedisManager.UpdateRankScoreAsync(scoreRankConfig.RedisKey, dbPlayer.PlayerId, dbPlayer.Score);
            if (_rankConfig.GetByRankType(RankType.RankBeans) is { } beansRankConfig)
                await _rankRedisManager.UpdateRankScoreAsync(beansRankConfig.RedisKey, dbPlayer.PlayerId, dbPlayer.Beans);
        }
        catch (Exception exception)
        {
            Serilog.Log.Warning(exception, "刷新排行榜快照失败: pid={Pid}", dbPlayer.PlayerId);
        }
    }
}
