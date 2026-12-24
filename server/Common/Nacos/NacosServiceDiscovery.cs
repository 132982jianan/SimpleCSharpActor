using System.Collections.Concurrent;
using Common.Context;
using Nacos.V2;
using Nacos.V2.Naming.Dtos;
using Nacos.V2.Naming.Event;
using Serilog;

namespace Common.Nacos;

/// <summary>集群节点实时发现与轮询负载均衡视图（基于 Nacos 订阅 + 周期兜底刷新）</summary>
public sealed class NacosServiceDiscovery
{
    private readonly ConcurrentDictionary<NodeKind, IReadOnlyList<NodeInfo>> _cache = new();
    private readonly ConcurrentDictionary<NodeKind, long> _rrCounters = new();
    private readonly List<Action<NodeKind, IReadOnlyList<NodeInfo>>> _subscribers = new();
    private readonly object _subLock = new();
    private CancellationTokenSource? _pollCts;

    public static NacosServiceDiscovery Global { get; } = new();

    private NacosServiceDiscovery()
    {
        foreach (var nodeKind in NodeKindExtensions.AllKinds)
        {
            _cache[nodeKind] = Array.Empty<NodeInfo>();
        }
    }

    public async Task StartAsync()
    {
        var nacosClient = NacosClient.Global;
        foreach (var nodeKind in NodeKindExtensions.AllKinds)
        {
            await RefreshKindAsync(nodeKind);
            var capturedNodeKind = nodeKind;
            await nacosClient.Naming.Subscribe(nodeKind.ServiceName(), nacosClient.Group, new KindEventListener(capturedNodeKind, this));
        }

        // 兜底每 3 秒静默校验一次，防止极端网络抖动丢推送
        _pollCts = new CancellationTokenSource();
        var cancellationToken = _pollCts.Token;
        _ = Task.Run(async () =>
        {
            while (!cancellationToken.IsCancellationRequested)
            {
                try
                {
                    await Task.Delay(TimeSpan.FromSeconds(3), cancellationToken);
                    foreach (var nodeKind in NodeKindExtensions.AllKinds)
                    {
                        await RefreshKindAsync(nodeKind);
                    }
                }
                catch (OperationCanceledException)
                {
                    break;
                }
                catch (Exception exception)
                {
                    Serilog.Log.Debug(exception, "NacosServiceDiscovery 周期刷新异常");
                }
            }
        }, cancellationToken);

        Serilog.Log.Information("NacosServiceDiscovery 启动并订阅全部 5 类节点完成");
    }

    public void Stop()
    {
        _pollCts?.Cancel();
    }

    public void Subscribe(Action<NodeKind, IReadOnlyList<NodeInfo>> onNodesChanged)
    {
        lock (_subLock)
        {
            _subscribers.Add(onNodesChanged);
        }
    }

    private async Task RefreshKindAsync(NodeKind nodeKind)
    {
        try
        {
            var serviceInstances = await NacosClient.Global.GetInstancesAsync(nodeKind);
            UpdateInstances(nodeKind, serviceInstances);
        }
        catch (Exception exception)
        {
            Serilog.Log.Debug(exception, "拉取节点 {Kind} 列表失败", nodeKind);
        }
    }

    internal void UpdateInstances(NodeKind nodeKind, IEnumerable<Instance>? serviceInstances)
    {
        var nodeInfos = new List<NodeInfo>();
        if (serviceInstances is not null)
        {
            foreach (var serviceInstance in serviceInstances)
            {
                if (!serviceInstance.Healthy || !serviceInstance.Enabled)
                {
                    continue;
                }
                var nodeInfo = NodeInfo.FromNacosMetadata(serviceInstance.Ip, serviceInstance.Port, serviceInstance.Metadata);
                if (nodeInfo is not null)
                {
                    nodeInfos.Add(nodeInfo);
                }
            }
        }
        nodeInfos.Sort((leftNode, rightNode) => leftNode.NodeId.Id.CompareTo(rightNode.NodeId.Id));

        _cache[nodeKind] = nodeInfos;

        List<Action<NodeKind, IReadOnlyList<NodeInfo>>> subscriberCallbacks;
        lock (_subLock)
        {
            subscriberCallbacks = _subscribers.ToList();
        }
        foreach (var callback in subscriberCallbacks)
        {
            try
            {
                callback(nodeKind, nodeInfos);
            }
            catch (Exception exception)
            {
                Serilog.Log.Warning(exception, "NacosServiceDiscovery 变更回调异常");
            }
        }
    }

    public IReadOnlyList<NodeInfo> GetNodes(NodeKind nodeKind)
    {
        return _cache.TryGetValue(nodeKind, out var cachedNodes) ? cachedNodes : Array.Empty<NodeInfo>();
    }

    public NodeInfo? GetNode(NodeKind nodeKind, int nodeId)
    {
        return GetNodes(nodeKind).FirstOrDefault(nodeInfo => nodeInfo.NodeId.Id == nodeId);
    }

    public NodeInfo? ChooseSingle(NodeKind nodeKind)
    {
        return GetNodes(nodeKind).FirstOrDefault();
    }

    public NodeInfo? ChooseRoundRobin(NodeKind nodeKind)
    {
        var nodeInfos = GetNodes(nodeKind);
        if (nodeInfos.Count == 0)
        {
            return null;
        }
        var nextCounter = _rrCounters.AddOrUpdate(nodeKind, 1, (_, previousCounter) => previousCounter + 1);
        var selectedIndex = (int)((nextCounter - 1) % nodeInfos.Count);
        return nodeInfos[selectedIndex];
    }

    public List<NodeInfo> GetAllNodes()
    {
        var allNodeInfos = new List<NodeInfo>();
        foreach (var nodeKind in NodeKindExtensions.AllKinds)
        {
            allNodeInfos.AddRange(GetNodes(nodeKind));
        }
        return allNodeInfos;
    }

    private sealed class KindEventListener : IEventListener
    {
        private readonly NodeKind _nodeKind;
        private readonly NacosServiceDiscovery _serviceDiscovery;

        public KindEventListener(NodeKind nodeKind, NacosServiceDiscovery serviceDiscovery)
        {
            _nodeKind = nodeKind;
            _serviceDiscovery = serviceDiscovery;
        }

        public Task OnEvent(IEvent nacosEvent)
        {
            if (nacosEvent is InstancesChangeEvent instancesChangeEvent)
            {
                _serviceDiscovery.UpdateInstances(_nodeKind, instancesChangeEvent.Hosts);
            }
            return Task.CompletedTask;
        }
    }
}
