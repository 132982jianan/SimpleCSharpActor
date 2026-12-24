using Common.Context;
using Common.Di;
using Insight.Modules.Cluster.Model;
using Rpc;

namespace Insight.Modules.Cluster.Manager;

/// <summary>集群节点健康巡检与全服 Luban 配置热重载管理器</summary>
public sealed class ClusterInspectManager
{
    [Inject] private Common.Rpc.Cluster _cluster = null!;

    public async Task<List<ClusterNodeStatusResponse>> InspectAllNodesAsync()
    {
        var daemonResults = await _cluster.CallAllDaemonAsync((daemonRpcClient, callOptions) =>
            daemonRpcClient.NodeStatusAsync(new DaemonNodeStatusAsk(), callOptions));

        var nodeStatusList = new List<ClusterNodeStatusResponse>(daemonResults.Count);
        foreach (var (nodeInfo, statusAnswer, errorMessage) in daemonResults)
        {
            if (statusAnswer is not null)
            {
                nodeStatusList.Add(new ClusterNodeStatusResponse
                {
                    NodeKind = nodeInfo.Kind.ToLowerName(),
                    NodeId = nodeInfo.NodeId.Id,
                    ProcessName = statusAnswer.ProcessName,
                    PrivateIp = nodeInfo.PrivateIp,
                    PrivateRpcPort = nodeInfo.PrivateRpcPort,
                    PublicIp = nodeInfo.PublicIp,
                    PublicPort = nodeInfo.ExposedPublicPort,
                    Reachable = true,
                    StartInstant = statusAnswer.StartInstant,
                    SystemTimeMillis = statusAnswer.SystemTimeMillis,
                    GameTimeMillis = statusAnswer.GameTimeMillis,
                    OffsetMillis = statusAnswer.OffsetMillis,
                    UsedMemoryMb = statusAnswer.UsedMemoryMb,
                    MaxMemoryMb = statusAnswer.MaxMemoryMb,
                    AvailableProcessors = statusAnswer.AvailableProcessors,
                    Error = ""
                });
            }
            else
            {
                nodeStatusList.Add(new ClusterNodeStatusResponse
                {
                    NodeKind = nodeInfo.Kind.ToLowerName(),
                    NodeId = nodeInfo.NodeId.Id,
                    ProcessName = nodeInfo.ProcessName,
                    PrivateIp = nodeInfo.PrivateIp,
                    PrivateRpcPort = nodeInfo.PrivateRpcPort,
                    PublicIp = nodeInfo.PublicIp,
                    PublicPort = nodeInfo.ExposedPublicPort,
                    Reachable = false,
                    StartInstant = nodeInfo.StartInstant,
                    Error = errorMessage ?? "不可达"
                });
            }
        }

        return nodeStatusList.OrderBy(nodeStatus => nodeStatus.NodeKind).ThenBy(nodeStatus => nodeStatus.NodeId).ToList();
    }

    public async Task<List<NodeConfigReloadResponse>> ReloadAllConfigsAsync()
    {
        var daemonResults = await _cluster.CallAllDaemonAsync((daemonRpcClient, callOptions) =>
            daemonRpcClient.ReloadConfigAsync(new DaemonReloadConfigAsk(), callOptions));

        return daemonResults.Select(daemonResult => new NodeConfigReloadResponse
        {
            NodeKind = daemonResult.Node.Kind.ToLowerName(),
            NodeId = daemonResult.Node.NodeId.Id,
            Ok = daemonResult.Response?.Ok ?? false,
            Message = daemonResult.Response?.Message ?? daemonResult.Error ?? "不可达"
        }).OrderBy(reloadResult => reloadResult.NodeKind).ThenBy(reloadResult => reloadResult.NodeId).ToList();
    }
}
