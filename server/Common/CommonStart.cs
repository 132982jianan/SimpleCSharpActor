using Common.Actor;
using Common.Config;
using Common.Context;
using Common.Di;
using Common.Lifecycle;
using Common.Log;
using Common.Modules.Config;
using Common.Modules.Event;
using Common.Modules.GameTime;
using Common.Modules.Id;
using Common.Modules.Rank;
using Common.Modules.Room;
using Common.Modules.Shop;
using Common.Mongo;
using Common.Nacos;
using Common.Redis;
using Common.Rpc;
using Serilog;

namespace Common;

/// <summary>公共基座统一启动与优雅停机引导器（所有 5 类节点共享 10 步启动协议）</summary>
public static class CommonStart
{
    private static ServiceLifecycle? _lifecycle;

    /// <summary>注册 Common 层全部基础设施 Bean 与 Service（可供各节点启动与 DI 装配单元测试复用）</summary>
    public static void RegisterCommonBeans(DiContainer diContainer)
    {
        diContainer.Provide(new ActorManager());             // 全局组合式 Protobuf Actor 管理器
        diContainer.Provide(Cluster.Global);                 // 跨节点显式 gRPC 调用门面
        diContainer.Provide(new ConfigManager());            // Luban JSON 原子加载与热重载管理器
        diContainer.ProvideService(new GlobalConfigModule()); // 全局常量策划配置无锁快照
        diContainer.ProvideService(new ShopConfigModule());   // 商城商品策划配置无锁快照
        diContainer.ProvideService(new RankConfigModule());   // 排行榜策划配置无锁快照
        diContainer.ProvideService(new RoomConfigModule());   // 五子棋房间参数配置无锁快照
        diContainer.ProvideService(new ConfigService());      // 策划配置加载与热重载服务
        diContainer.ProvideService(new EventService());       // 进程内顺序异步事件总线
        diContainer.Provide(new GameTimeOffsetManager());    // 分布式逻辑时钟 Redis 偏移管理器
        diContainer.ProvideService(new GameTimeService());    // 分布式逻辑时钟服务
        diContainer.ProvideService(new IdService());          // 分布式发号服务（DB 序列 + 内存 IdGroup）
        diContainer.ProvideService(new RankRedisManager());   // 排行榜 Redis ZSet 存取管理器
        diContainer.Provide(new DaemonRpcImpl());            // 全集群通用节点运维 gRPC 服务实现
    }

    /// <summary>执行前 9 步统一初始化（第 10 步由具体节点启动接入层后调用 MarkReady 与 RegisterCurrentNode）</summary>
    public static async Task BootCommonAsync(
        NodeKind nodeKind,
        NodeId nodeId,
        Action<DiContainer> registerNodeBeans,
        bool initDbAndRedis = true)
    {
        // Step 1: 身份与日志初始化
        NodeContext.InitIdentity(nodeKind, nodeId);
        LogInit.Init(NodeContext.ProcessName);
        Serilog.Log.Information("========== 正在启动节点 {Process} (kind={Kind}, id={Id}) ==========",
            NodeContext.ProcessName, nodeKind.ToLowerName(), nodeId.Id);

        // Step 2: 注册公共与节点 Bean、一次性反射注入与强校验 + ServiceLifecycle 阶段一
        var diContainer = DiContainer.Global;
        RegisterCommonBeans(diContainer);
        registerNodeBeans(diContainer);
        diContainer.InjectAllAndValidate();

        _lifecycle = new ServiceLifecycle(diContainer);
        await _lifecycle.InitAsync();

        // Step 3: 初始化 NacosClient 并等待 rnacos 就绪
        await NacosClient.InitAsync();

        // Step 4: 加载 Luban 策划表与 net.yml 并构建 NodeInfo
        await diContainer.MustGet<ConfigService>().LoadOrReloadAsync();
        var netConfig = await ConfigLoader.LoadNetConfigAsync();
        var nodeInfo = netConfig.BuildNodeInfo(nodeKind, nodeId, NodeContext.StartInstant, NodeContext.ProcessName);
        NodeContext.InitNodeInfo(nodeInfo);
        Serilog.Log.Information("NodeInfo 初始化完成: private={Private}:{Rpc}, public={Public}:{PubPort}",
            nodeInfo.PrivateIp, nodeInfo.PrivateRpcPort, nodeInfo.PublicIp, nodeInfo.ExposedPublicPort);

        if (initDbAndRedis)
        {
            // Step 5: MongoDB 连接与索引初始化
            await MongoClientWrapper.InitAsync();
            await GameDb.StartAsync();

            // Step 6: Redis 连接与分布式逻辑时钟偏移恢复
            await RedisManager.InitAsync();
            await diContainer.MustGet<GameTimeService>().LoadOffsetAsync();

            // Step 7: 加载全服 GlobalDb 分区码与首次开服时间
            await GlobalDb.LoadAsync();
        }

        // Step 8: 启动 Nacos 服务发现视图并订阅全集群 5 类节点
        await NacosServiceDiscovery.Global.StartAsync();

        // Step 9: ServiceLifecycle 阶段二（注册全部 ActorHandler 与业务定时任务）
        await _lifecycle.StartAsync();
    }

    /// <summary>逆序优雅停机</summary>
    public static async Task ShutdownCommonAsync(RpcServer? rpcServer, Func<Task>? stopNodeIngressAsync = null)
    {
        Serilog.Log.Information("========== 开始优雅关闭节点 {Process} ==========", NodeContext.ProcessName);

        // 1. 先摘除 Nacos 注册，切断新流量路由
        if (NacosClient.TryGlobal is { } activeNacosClient)
        {
            await activeNacosClient.DeregisterCurrentNodeAsync();
        }
        NacosServiceDiscovery.Global.Stop();

        // 2. 停止节点对外接入层并排空业务 Actor（如在线玩家存盘）
        if (stopNodeIngressAsync is not null)
        {
            try
            {
                await stopNodeIngressAsync();
            }
            catch (Exception exception)
            {
                Serilog.Log.Error(exception, "停止节点接入层异常");
            }
        }

        // 3. 排空并停止内部 RpcServer
        if (rpcServer is not null)
        {
            await rpcServer.StopAsync();
            await rpcServer.DisposeAsync();
        }

        // 4. 逆序关闭全部 IService
        if (_lifecycle is not null)
        {
            await _lifecycle.ShutdownAsync();
        }

        // 5. 排空跨节点异步 Post 通道并释放出站连接池与基础设施客户端
        await Cluster.Global.ShutdownAsync();
        NodeSubscriber.Global.Dispose();
        if (RedisManager.TryGlobal is { } redisManager)
        {
            await redisManager.DisposeAsync();
        }
        if (NacosClient.TryGlobal is { } nacosClient)
        {
            await nacosClient.DisposeAsync();
        }

        Serilog.Log.Information("========== 节点 {Process} 优雅关闭完成 ==========", NodeContext.ProcessName);
        await Serilog.Log.CloseAndFlushAsync();
    }
}
