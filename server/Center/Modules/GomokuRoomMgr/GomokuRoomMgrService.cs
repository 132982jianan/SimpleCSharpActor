using Center.Modules.GomokuRoomMgr.Actor;
using Center.Modules.GomokuRoomMgr.Manager;
using Common.Actor;
using Common.Di;
using Common.Service;
using Rpc;
using Serilog;

namespace Center.Modules.GomokuRoomMgr;

/// <summary>五子棋活跃房间路由总控与过期棋谱定时清理服务</summary>
public sealed class GomokuRoomMgrService : IService
{
    [Inject] private ActorManager _actorManager = null!;
    [Inject] private GomokuRoomMgrManager _manager = null!;

    private CancellationTokenSource? _cleanupCts;

    public Task OnAfterInitAsync()
    {
        _cleanupCts = new CancellationTokenSource();
        var cancellationToken = _cleanupCts.Token;
        _ = Task.Run(async () =>
        {
            while (!cancellationToken.IsCancellationRequested)
            {
                try
                {
                    await Task.Delay(TimeSpan.FromMinutes(5), cancellationToken);
                    await _manager.CleanExpiredReplaysAsync(0);
                }
                catch (OperationCanceledException)
                {
                    break;
                }
                catch (Exception exception)
                {
                    Serilog.Log.Warning(exception, "Center 定时清理过期棋谱异常");
                }
            }
        }, cancellationToken);
        return Task.CompletedTask;
    }

    public Task OnShutdownAsync()
    {
        _cleanupCts?.Cancel();
        return Task.CompletedTask;
    }

    public Task<GomokuRoomMgrRegisterAnswer?> RegisterRoomAsync(long roomId, int roomNodeId, IEnumerable<long> playerIds)
    {
        var gomokuRoomMgrRegisterAsk = new GomokuRoomMgrRegisterAsk { RoomId = roomId, RoomNodeId = roomNodeId };
        gomokuRoomMgrRegisterAsk.PlayerIds.AddRange(playerIds);
        return _actorManager.CallProtoAsync<GomokuRoomMgrActorId, GomokuRoomMgrActorState, GomokuRoomMgrRegisterAsk, GomokuRoomMgrRegisterAnswer>(
            GomokuRoomMgrActorId.Instance, gomokuRoomMgrRegisterAsk);
    }

    public Task<GomokuRoomMgrQueryPlayerAnswer?> QueryPlayerRoomAsync(long playerId)
    {
        return _actorManager.CallProtoAsync<GomokuRoomMgrActorId, GomokuRoomMgrActorState, GomokuRoomMgrQueryPlayerAsk, GomokuRoomMgrQueryPlayerAnswer>(
            GomokuRoomMgrActorId.Instance,
            new GomokuRoomMgrQueryPlayerAsk { PlayerId = playerId });
    }

    public Task<CenterGomokuRoomFinishedAnswer?> RoomFinishedAsync(CenterGomokuRoomFinishedAsk centerGomokuRoomFinishedAsk)
    {
        return _actorManager.CallProtoAsync<GomokuRoomMgrActorId, GomokuRoomMgrActorState, CenterGomokuRoomFinishedAsk, CenterGomokuRoomFinishedAnswer>(
            GomokuRoomMgrActorId.Instance, centerGomokuRoomFinishedAsk);
    }

    public Task<long> CleanExpiredReplaysAsync(long cutoffMillis)
    {
        return _manager.CleanExpiredReplaysAsync(cutoffMillis);
    }

    public Task<GomokuRoomMgrRegisterAnswer> HandleRegisterAsync(GomokuRoomMgrActor gomokuRoomMgrActor, GomokuRoomMgrRegisterAsk gomokuRoomMgrRegisterAsk, bool spawning)
    {
        return _manager.HandleRegisterAsync(gomokuRoomMgrActor, gomokuRoomMgrRegisterAsk, spawning);
    }

    public Task<GomokuRoomMgrQueryPlayerAnswer> HandleQueryPlayerAsync(GomokuRoomMgrActor gomokuRoomMgrActor, GomokuRoomMgrQueryPlayerAsk gomokuRoomMgrQueryPlayerAsk, bool spawning)
    {
        return _manager.HandleQueryPlayerAsync(gomokuRoomMgrActor, gomokuRoomMgrQueryPlayerAsk, spawning);
    }

    public Task<CenterGomokuRoomFinishedAnswer> HandleRoomFinishedAsync(GomokuRoomMgrActor gomokuRoomMgrActor, CenterGomokuRoomFinishedAsk centerGomokuRoomFinishedAsk, bool spawning)
    {
        return _manager.HandleRoomFinishedAsync(gomokuRoomMgrActor, centerGomokuRoomFinishedAsk, spawning);
    }
}
