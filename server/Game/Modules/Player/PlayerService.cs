using Common.Actor;
using Common.Db;
using Common.Di;
using Common.Service;
using Common.Time;
using Game.Modules.Player.Actor;
using Game.Modules.Player.Manager;
using Game.Modules.Session;
using Google.Protobuf;
using Proto;
using Rpc;
using Serilog;

namespace Game.Modules.Player;

/// <summary>玩家主档与在线交互领域服务（5 分钟定时脏存盘、逻辑日监听、下行自动 MsgId 发包）</summary>
public sealed class PlayerService : IService, IGameTimeListener
{
    [Inject] private ActorManager _actorManager = null!;
    [Inject] private SessionService _sessionService = null!;
    [Inject] private PlayerManager _playerManager = null!;

    private CancellationTokenSource? _saveCts;

    public Task OnInitAsync()
    {
        GameClock.Global.RegisterListener(this);
        return Task.CompletedTask;
    }

    public Task OnAfterInitAsync()
    {
        _saveCts = new CancellationTokenSource();
        var cancellationToken = _saveCts.Token;
        _ = Task.Run(async () =>
        {
            while (!cancellationToken.IsCancellationRequested)
            {
                try
                {
                    await Task.Delay(TimeSpan.FromMinutes(5), cancellationToken);
                    _actorManager.BroadcastProto<PlayerActorId, PlayerActorState, PlayerSaveProfileAsk>(new PlayerSaveProfileAsk());
                }
                catch (OperationCanceledException)
                {
                    break;
                }
                catch (Exception exception)
                {
                    Serilog.Log.Warning(exception, "PlayerActor 5 分钟定时存盘广播异常");
                }
            }
        }, cancellationToken);
        return Task.CompletedTask;
    }

    public Task OnShutdownAsync()
    {
        _saveCts?.Cancel();
        return Task.CompletedTask;
    }

    public Task OnGameTimeChangedAsync(long newOffsetMillis, long newGameTimeMillis, bool isReset)
    {
        _actorManager.BroadcastProto<PlayerActorId, PlayerActorState, PlayerCheckDayAsk>(new PlayerCheckDayAsk());
        return Task.CompletedTask;
    }

    public Task<ActorAnswer?> LoginPlayerAsync(PlayerLoginAsk playerLoginAsk, long playerId)
    {
        return _actorManager.CallProtoAsync<PlayerActorId, PlayerActorState, PlayerLoginAsk, ActorAnswer>(
            new PlayerActorId(playerId), playerLoginAsk);
    }

    public Task<ActorAnswer?> LogoutPlayerAsync(long playerId, long sessionId, LogoutReason logoutReason)
    {
        return _actorManager.CallProtoAsync<PlayerActorId, PlayerActorState, PlayerLogoutAsk, ActorAnswer>(
            new PlayerActorId(playerId),
            new PlayerLogoutAsk { SessionId = sessionId, Reason = logoutReason });
    }

    public void PostClientMsg(long playerId, long sessionId, MsgId msgId, byte[] payloadBytes)
    {
        _actorManager.PostProto<PlayerActorId, PlayerActorState, PlayerClientMsgAsk>(
            new PlayerActorId(playerId),
            new PlayerClientMsgAsk { SessionId = sessionId, MsgId = msgId, Body = ByteString.CopyFrom(payloadBytes) });
    }

    public void PostHeartbeat(long playerId)
    {
        _actorManager.PostProto<PlayerActorId, PlayerActorState, PlayerHeartbeatAsk>(
            new PlayerActorId(playerId), new PlayerHeartbeatAsk());
    }

    public async Task<GamePushPlayerAnswer> PushToPlayerAsync(GamePushPlayerAsk gamePushPlayerAsk)
    {
        return await _actorManager.CallProtoAsync<PlayerActorId, PlayerActorState, GamePushPlayerAsk, GamePushPlayerAnswer>(
            new PlayerActorId(gamePushPlayerAsk.PlayerId), gamePushPlayerAsk)
        ?? new GamePushPlayerAnswer { Ok = false };
    }

    public void PostToClient(PlayerActorState playerActorState, IMessage message)
    {
        _sessionService.PostMessage(playerActorState.SessionId, message, playerActorState.AccountId, playerActorState.PlayerId);
    }

    public void PushPlayerInfo(PlayerActorState playerActorState)
    {
        PostToClient(playerActorState, new PlayerInfoPush { Player = playerActorState.Profile.ToBrief(online: true) });
    }

    public Task SyncRankSnapshotAsync(DbPlayer dbPlayer)
    {
        return _playerManager.SyncRankSnapshotAsync(dbPlayer);
    }

    public Task SaveProfileAsync(PlayerActorState playerActorState, bool force)
    {
        return _playerManager.SaveProfileAsync(playerActorState, force);
    }

    public Task<ActorAnswer> HandleLoginAsync(PlayerActor playerActor, PlayerLoginAsk playerLoginAsk, bool spawning)
    {
        return _playerManager.HandleLoginAsync(playerActor, playerLoginAsk, spawning);
    }

    public Task<ActorAnswer> HandleLogoutAsync(PlayerActor playerActor, PlayerLogoutAsk playerLogoutAsk)
    {
        return _playerManager.HandleLogoutAsync(playerActor, playerLogoutAsk);
    }

    public Task<ActorAnswer> HandleClientMsgAsync(PlayerActor playerActor, PlayerClientMsgAsk playerClientMsgAsk)
    {
        return _playerManager.HandleClientMsgAsync(playerActor, playerClientMsgAsk);
    }

    public Task<ActorAnswer> HandleHeartbeatAsync(PlayerActor playerActor, PlayerHeartbeatAsk playerHeartbeatAsk)
    {
        return _playerManager.HandleHeartbeatAsync(playerActor, playerHeartbeatAsk);
    }

    public Task<ActorAnswer> HandleCheckDayAsync(PlayerActor playerActor, PlayerCheckDayAsk playerCheckDayAsk)
    {
        return _playerManager.HandleCheckDayAsync(playerActor, playerCheckDayAsk);
    }

    public Task<ActorAnswer> HandleSaveProfileAsync(PlayerActor playerActor, PlayerSaveProfileAsk playerSaveProfileAsk)
    {
        return _playerManager.HandleSaveProfileAsync(playerActor, playerSaveProfileAsk);
    }

    public Task<GamePushPlayerAnswer> HandleForwardPushAsync(PlayerActor playerActor, GamePushPlayerAsk gamePushPlayerAsk)
    {
        return _playerManager.HandleForwardPushAsync(playerActor, gamePushPlayerAsk);
    }
}
