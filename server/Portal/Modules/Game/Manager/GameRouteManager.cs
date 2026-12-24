using Common.Context;
using Common.Nacos;
using Portal.Modules.Game.Model;

namespace Portal.Modules.Game.Manager;

/// <summary>Portal 入口服 Game 地址轮询路由与集群就绪汇总管理器</summary>
public sealed class GameRouteManager
{
    public GameAddressResponse SelectGameAddress()
    {
        var serviceDiscovery = NacosServiceDiscovery.Global;
        var centerCount = serviceDiscovery.GetNodes(NodeKind.Center).Count;
        var roomCount = serviceDiscovery.GetNodes(NodeKind.Room).Count;
        if (centerCount < 1 || roomCount < 1)
        {
            return new GameAddressResponse();
        }

        var gameNode = serviceDiscovery.ChooseRoundRobin(NodeKind.Game);
        if (gameNode is null)
        {
            return new GameAddressResponse();
        }

        return new GameAddressResponse
        {
            Ip = gameNode.PublicIp,
            Port = gameNode.ExposedPublicPort
        };
    }

    public HealthResponse GetHealthStatus()
    {
        var serviceDiscovery = NacosServiceDiscovery.Global;
        var gameCount = serviceDiscovery.GetNodes(NodeKind.Game).Count;
        var centerCount = serviceDiscovery.GetNodes(NodeKind.Center).Count;
        var roomCount = serviceDiscovery.GetNodes(NodeKind.Room).Count;
        var isReady = gameCount >= 1 && centerCount >= 1 && roomCount >= 1;
        return new HealthResponse
        {
            Status = isReady ? "UP" : "STARTING",
            GameCount = gameCount,
            CenterCount = centerCount,
            RoomCount = roomCount
        };
    }
}
