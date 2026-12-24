using cfg;
using Common.Modules.Config;
using Common.Service;

namespace Common.Modules.Room;

/// <summary>五子棋房间与对局经济参数配置快照模块</summary>
public sealed class RoomConfigModule : IConfigModule, IService
{
    private GlobalConfig? _snapshot;

    public ServiceOrder Order
    {
        get
        {
            return ServiceOrder.Config;
        }
    }

    public GlobalConfig Current
    {
        get
        {
            return Volatile.Read(ref _snapshot) ?? throw new InvalidOperationException("RoomConfig 尚未加载");
        }
    }

    public void OnConfigReloaded(Tables tables)
    {
        Volatile.Write(ref _snapshot, tables.TbGlobalConfig.Data);
    }
}
