using Common;
using Common.Context;
using Common.Di;
using Common.Http;
using Common.Nacos;
using Common.Rpc;
using Insight.Modules.Cluster;
using Insight.Modules.Cluster.Controller;
using Insight.Modules.Cluster.Manager;
using Insight.Modules.GameTime;
using Insight.Modules.GameTime.Controller;
using Insight.Modules.GameTime.Manager;

namespace Insight;

/// <summary>Insight 分布式运维服唯一启动与优雅停机入口</summary>
public static class InsightStart
{
    public static void RegisterBeans(DiContainer diContainer)
    {
        diContainer.Provide(new ClusterInspectManager());        // 集群节点巡检与配置热重载管理器
        diContainer.ProvideService(new ClusterInspectService()); // 集群节点巡检与配置热重载服务
        diContainer.Provide(new InsightTimeManager());           // 分布式逻辑时钟调时与重置管理器
        diContainer.ProvideService(new InsightTimeService());    // 分布式逻辑时钟调时与重置服务
        diContainer.Provide(new ClusterNodesController());       // GET /api/cluster/nodes 控制器
        diContainer.Provide(new ReloadConfigController());       // POST /api/config/reload 控制器
        diContainer.Provide(new GetTimeController());            // GET /api/game-time 控制器
        diContainer.Provide(new UpdateTimeController());         // POST /api/game-time/update 控制器
        diContainer.Provide(new ResetTimeController());          // POST /api/game-time/reset 控制器
    }

    public static async Task RunAsync(NodeId nodeId, CancellationToken shutdownToken)
    {
        await CommonStart.BootCommonAsync(NodeKind.Insight, nodeId, RegisterBeans, initDbAndRedis: true);

        var rpcServer = new RpcServer();
        var httpServer = new HttpServer();
        try
        {
            await rpcServer.StartAsync();

            var diContainer = DiContainer.Global;
            IHttpController[] controllers =
            [
                diContainer.MustGet<ClusterNodesController>(),
                diContainer.MustGet<ReloadConfigController>(),
                diContainer.MustGet<GetTimeController>(),
                diContainer.MustGet<UpdateTimeController>(),
                diContainer.MustGet<ResetTimeController>()
            ];
            await httpServer.StartAsync(NodeContext.SelfNodeInfo.PublicHttpPort, controllers);

            rpcServer.MarkReady();
            await NacosClient.Global.RegisterCurrentNodeAsync();

            try { await Task.Delay(Timeout.Infinite, shutdownToken); }
            catch (OperationCanceledException) { }
        }
        finally
        {
            await CommonStart.ShutdownCommonAsync(rpcServer, async () =>
            {
                await httpServer.StopAsync();
                await httpServer.DisposeAsync();
            });
        }
    }
}
