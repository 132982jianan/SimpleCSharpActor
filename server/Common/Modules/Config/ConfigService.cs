using Common.Di;
using Common.Modules.Rank;
using Common.Modules.Room;
using Common.Modules.Shop;
using Common.Service;

namespace Common.Modules.Config;

/// <summary>策划配置统一管理与热重载服务</summary>
public sealed class ConfigService : IService
{
    [Inject] private ConfigManager _configManager = null!;
    [Inject] private GlobalConfigModule _globalConfigModule = null!;
    [Inject] private ShopConfigModule _shopConfigModule = null!;
    [Inject] private RankConfigModule _rankConfigModule = null!;
    [Inject] private RoomConfigModule _roomConfigModule = null!;

    public ServiceOrder Order
    {
        get
        {
            return ServiceOrder.Config;
        }
    }

    public Task OnInitAsync()
    {
        _configManager.RegisterModule(_globalConfigModule);
        _configManager.RegisterModule(_shopConfigModule);
        _configManager.RegisterModule(_rankConfigModule);
        _configManager.RegisterModule(_roomConfigModule);
        return Task.CompletedTask;
    }

    public Task<string> LoadOrReloadAsync()
    {
        return _configManager.ReloadAsync();
    }
}
