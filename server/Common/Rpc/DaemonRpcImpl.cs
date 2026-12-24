using System.Diagnostics;
using Common.Context;
using Common.Di;
using Common.Modules.Config;
using Common.Modules.GameTime;
using Common.Time;
using Grpc.Core;
using Rpc;

namespace Common.Rpc;

/// <summary>全集群通用节点运维 gRPC 服务实现（调时 / 节点巡检 / Luban 配置热重载）</summary>
public sealed class DaemonRpcImpl : DaemonRpcService.DaemonRpcServiceBase
{
    [Inject] private GameTimeService _gameTimeService = null!;
    [Inject] private ConfigService _configService = null!;

    public override Task<DaemonUpdateGameTimeAnswer> UpdateGameTime(DaemonUpdateGameTimeAsk daemonUpdateGameTimeAsk, ServerCallContext serverCallContext)
    {
        var (applied, currentOffset, message) = _gameTimeService.ApplyLocalOffset(daemonUpdateGameTimeAsk.OffsetMillis, daemonUpdateGameTimeAsk.ForceReset);
        var daemonUpdateGameTimeAnswer = new DaemonUpdateGameTimeAnswer
        {
            NodeKind = NodeContext.Kind.ToLowerName(),
            NodeId = NodeContext.NodeId.Id,
            Applied = applied,
            CurrentOffsetMillis = currentOffset,
            CurrentGameTimeMillis = GameClock.Global.NowMillis,
            Message = message
        };
        return Task.FromResult(daemonUpdateGameTimeAnswer);
    }

    public override Task<DaemonNodeStatusAnswer> NodeStatus(DaemonNodeStatusAsk daemonNodeStatusAsk, ServerCallContext serverCallContext)
    {
        var gameClock = GameClock.Global;
        var usedMemoryMb = Process.GetCurrentProcess().WorkingSet64 / (1024L * 1024L);
        var maxMemoryMb = GC.GetGCMemoryInfo().TotalAvailableMemoryBytes / (1024L * 1024L);

        var daemonNodeStatusAnswer = new DaemonNodeStatusAnswer
        {
            NodeKind = NodeContext.Kind.ToLowerName(),
            NodeId = NodeContext.NodeId.Id,
            ProcessName = NodeContext.ProcessName,
            StartInstant = NodeContext.StartInstant,
            SystemTimeMillis = gameClock.SystemTimeMillis,
            GameTimeMillis = gameClock.NowMillis,
            OffsetMillis = gameClock.OffsetMillis,
            UsedMemoryMb = usedMemoryMb,
            MaxMemoryMb = maxMemoryMb,
            AvailableProcessors = Environment.ProcessorCount
        };
        return Task.FromResult(daemonNodeStatusAnswer);
    }

    public override async Task<DaemonReloadConfigAnswer> ReloadConfig(DaemonReloadConfigAsk daemonReloadConfigAsk, ServerCallContext serverCallContext)
    {
        try
        {
            var reloadMessage = await _configService.LoadOrReloadAsync();
            return new DaemonReloadConfigAnswer
            {
                NodeKind = NodeContext.Kind.ToLowerName(),
                NodeId = NodeContext.NodeId.Id,
                Ok = true,
                Message = reloadMessage
            };
        }
        catch (Exception exception)
        {
            return new DaemonReloadConfigAnswer
            {
                NodeKind = NodeContext.Kind.ToLowerName(),
                NodeId = NodeContext.NodeId.Id,
                Ok = false,
                Message = exception.Message
            };
        }
    }
}
