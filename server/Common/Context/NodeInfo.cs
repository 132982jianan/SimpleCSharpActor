namespace Common.Context;

/// <summary>集群节点元数据（完全对齐 Nacos 元数据字段）</summary>
public sealed record NodeInfo(
    NodeKind Kind,
    NodeId NodeId,
    string PrivateIp,
    int PrivateRpcPort,
    string PublicIp,
    int PublicWsPort,
    int PublicHttpPort,
    int PortOffset,
    long StartInstant,
    string ProcessName)
{
    private const string MetaKind = "kind";
    private const string MetaNodeId = "node_id";
    private const string MetaPrivateIp = "private_ip";
    private const string MetaPrivateRpcPort = "private_rpc_port";
    private const string MetaPublicIp = "public_ip";
    private const string MetaPublicWsPort = "public_ws_port";
    private const string MetaPublicHttpPort = "public_http_port";
    private const string MetaPortOffset = "port_offset";
    private const string MetaStartInstant = "start_instant";
    private const string MetaProcessName = "process_name";

    /// <summary>返回节点内部 gRPC 明文 HTTP/2 访问地址</summary>
    public string RpcAddr
    {
        get
        {
            return $"http://{PrivateIp}:{PrivateRpcPort}";
        }
    }

    /// <summary>返回节点对外暴露的公网端口（叠加端口偏移）</summary>
    public int ExposedPublicPort
    {
        get
        {
            var basePort = Kind switch
            {
                NodeKind.Game => PublicWsPort,
                NodeKind.Portal or NodeKind.Insight => PublicHttpPort,
                _ => 0
            };
            return basePort > 0 ? basePort + PortOffset : 0;
        }
    }

    public Dictionary<string, string> ToNacosMetadata()
    {
        return new()
        {
            [MetaKind] = Kind.ToLowerName(),
            [MetaNodeId] = NodeId.Id.ToString(),
            [MetaPrivateIp] = PrivateIp,
            [MetaPrivateRpcPort] = PrivateRpcPort.ToString(),
            [MetaPublicIp] = PublicIp,
            [MetaPublicWsPort] = PublicWsPort.ToString(),
            [MetaPublicHttpPort] = PublicHttpPort.ToString(),
            [MetaPortOffset] = PortOffset.ToString(),
            [MetaStartInstant] = StartInstant.ToString(),
            [MetaProcessName] = ProcessName
        };
    }

    public static NodeInfo? FromNacosMetadata(string instanceIp, int instancePort, IDictionary<string, string>? metadata)
    {
        if (metadata is null)
        {
            return null;
        }
        if (!metadata.TryGetValue(MetaKind, out var kindRaw) || !NodeKindExtensions.TryParseNodeKind(kindRaw, out var nodeKind))
        {
            return null;
        }
        if (!metadata.TryGetValue(MetaNodeId, out var nodeIdRaw) || !int.TryParse(nodeIdRaw, out var nodeIdValue))
        {
            return null;
        }

        var privateIp = metadata.TryGetValue(MetaPrivateIp, out var privateIpRaw) && !string.IsNullOrWhiteSpace(privateIpRaw)
            ? privateIpRaw
            : instanceIp;
        var privateRpcPort = metadata.TryGetValue(MetaPrivateRpcPort, out var privateRpcPortRaw) && int.TryParse(privateRpcPortRaw, out var parsedRpcPort)
            ? parsedRpcPort
            : instancePort;
        var publicIp = metadata.TryGetValue(MetaPublicIp, out var publicIpRaw) && !string.IsNullOrWhiteSpace(publicIpRaw)
            ? publicIpRaw
            : privateIp;
        var publicWsPort = metadata.TryGetValue(MetaPublicWsPort, out var publicWsPortRaw) && int.TryParse(publicWsPortRaw, out var parsedWsPort)
            ? parsedWsPort
            : 0;
        var publicHttpPort = metadata.TryGetValue(MetaPublicHttpPort, out var publicHttpPortRaw) && int.TryParse(publicHttpPortRaw, out var parsedHttpPort)
            ? parsedHttpPort
            : 0;
        var portOffset = metadata.TryGetValue(MetaPortOffset, out var portOffsetRaw) && int.TryParse(portOffsetRaw, out var parsedPortOffset)
            ? parsedPortOffset
            : 0;
        var startInstant = metadata.TryGetValue(MetaStartInstant, out var startInstantRaw) && long.TryParse(startInstantRaw, out var parsedStartInstant)
            ? parsedStartInstant
            : 0;
        var processName = metadata.TryGetValue(MetaProcessName, out var processNameRaw) && !string.IsNullOrWhiteSpace(processNameRaw)
            ? processNameRaw
            : $"{nodeKind.ToLowerName()}{nodeIdValue}";

        return new NodeInfo(nodeKind, new NodeId(nodeIdValue), privateIp, privateRpcPort, publicIp, publicWsPort, publicHttpPort, portOffset, startInstant, processName);
    }
}
