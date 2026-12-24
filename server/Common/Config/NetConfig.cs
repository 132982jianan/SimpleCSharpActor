using Common.Context;
using YamlDotNet.Serialization;

namespace Common.Config;

/// <summary>网络监听与端口自增基准配置</summary>
public sealed class NetConfig
{
    [YamlMember(Alias = "privateIpEnv")] public string PrivateIpEnv { get; set; } = "RPC_CONFIG_PRIVATE_IP";
    [YamlMember(Alias = "publicIpEnv")] public string PublicIpEnv { get; set; } = "RPC_CONFIG_PUBLIC_IP";
    [YamlMember(Alias = "portOffsetEnv")] public string PortOffsetEnv { get; set; } = "RPC_CONFIG_PORT_OFFSET";
    [YamlMember(Alias = "portalHttpBasePort")] public int PortalHttpBasePort { get; set; } = 20000;
    [YamlMember(Alias = "portalRpcBasePort")] public int PortalRpcBasePort { get; set; } = 21000;
    [YamlMember(Alias = "gameWsBasePort")] public int GameWsBasePort { get; set; } = 20100;
    [YamlMember(Alias = "gameRpcBasePort")] public int GameRpcBasePort { get; set; } = 21200;
    [YamlMember(Alias = "centerRpcBasePort")] public int CenterRpcBasePort { get; set; } = 21300;
    [YamlMember(Alias = "roomRpcBasePort")] public int RoomRpcBasePort { get; set; } = 21400;
    [YamlMember(Alias = "insightHttpBasePort")] public int InsightHttpBasePort { get; set; } = 20900;
    [YamlMember(Alias = "insightRpcBasePort")] public int InsightRpcBasePort { get; set; } = 21500;

    public NodeInfo BuildNodeInfo(NodeKind nodeKind, NodeId nodeId, long startInstant, string processName)
    {
        var portDelta = Math.Max(0, nodeId.Id - 1);
        var privateIp = Environment.GetEnvironmentVariable(PrivateIpEnv);
        if (string.IsNullOrWhiteSpace(privateIp))
        {
            privateIp = "127.0.0.1";
        }

        var publicIp = Environment.GetEnvironmentVariable(PublicIpEnv);
        if (string.IsNullOrWhiteSpace(publicIp))
        {
            publicIp = privateIp;
        }

        var portOffset = int.TryParse(Environment.GetEnvironmentVariable(PortOffsetEnv), out var parsedPortOffset)
            ? parsedPortOffset
            : 0;

        var (privateRpcPort, publicWsPort, publicHttpPort) = nodeKind switch
        {
            NodeKind.Portal => (PortalRpcBasePort + portDelta, 0, PortalHttpBasePort + portDelta),
            NodeKind.Game => (GameRpcBasePort + portDelta, GameWsBasePort + portDelta, 0),
            NodeKind.Center => (CenterRpcBasePort + portDelta, 0, 0),
            NodeKind.Room => (RoomRpcBasePort + portDelta, 0, 0),
            NodeKind.Insight => (InsightRpcBasePort + portDelta, 0, InsightHttpBasePort + portDelta),
            _ => throw new ArgumentOutOfRangeException(nameof(nodeKind), nodeKind, null)
        };

        return new NodeInfo(nodeKind, nodeId, privateIp, privateRpcPort, publicIp, publicWsPort, publicHttpPort, portOffset, startInstant, processName);
    }
}
