using Common.Di;
using Common.Service;
using Portal.Modules.Game.Manager;
using Portal.Modules.Game.Model;

namespace Portal.Modules.Game;

/*
 功能：Portal 入口服 Game 路由与集群就绪汇总对外唯一服务入口。
 */
public sealed class GameRouteService : IService
{
    [Inject] private GameRouteManager _gameRouteManager = null!;

    public GameAddressResponse SelectGameAddress(GameAddressRequest gameAddressRequest)
    {
        return _gameRouteManager.SelectGameAddress();
    }

    public HealthResponse GetHealthStatus(HealthRequest healthRequest)
    {
        return _gameRouteManager.GetHealthStatus();
    }
}
