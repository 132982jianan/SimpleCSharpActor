using Common.Di;
using Common.Service;
using Insight.Modules.Cluster.Manager;
using Insight.Modules.Cluster.Model;

namespace Insight.Modules.Cluster;

/*
 功能：集群节点巡检与全服 Luban 配置热重载对外唯一服务入口。
 */
public sealed class ClusterInspectService : IService
{
    [Inject] private ClusterInspectManager _clusterInspectManager = null!;

    public Task<List<ClusterNodeStatusResponse>> InspectAllNodesAsync(ClusterNodesRequest clusterNodesRequest)
    {
        return _clusterInspectManager.InspectAllNodesAsync();
    }

    public Task<List<NodeConfigReloadResponse>> ReloadAllConfigsAsync(ReloadConfigRequest reloadConfigRequest)
    {
        return _clusterInspectManager.ReloadAllConfigsAsync();
    }
}
