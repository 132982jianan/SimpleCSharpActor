using Center.Modules.ActorHandler;
using Center.Modules.GomokuMatch;
using Center.Modules.GomokuMatch.Manager;
using Center.Modules.GomokuRoomMgr;
using Center.Modules.GomokuRoomMgr.Manager;
using Center.Rpc;
using Common;
using Common.Context;
using Common.Di;
using Common.Nacos;
using Common.Rpc;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;

namespace Center;

/// <summary>Center 中心匹配与路由服唯一启动与优雅停机入口</summary>
public static class CenterStart
{
    public static void RegisterBeans(DiContainer diContainer)
    {
        diContainer.Provide(new GomokuRoomMgrManager());                // 活跃房间内存路由与 72h 过期棋谱清理管理器
        diContainer.ProvideService(new GomokuRoomMgrService());         // 五子棋活跃房间路由总控服务
        diContainer.Provide(new GomokuMatchManager());                  // 五子棋 FIFO 匹配队列与自动选 Room 建房管理器
        diContainer.ProvideService(new GomokuMatchService());           // 五子棋匹配领域服务
        diContainer.ProvideActorHandler(new GomokuRoomMgrActorHandler()); // GomokuRoomMgrActor 邮箱消息绑定器
        diContainer.ProvideActorHandler(new GomokuMatchActorHandler());   // GomokuMatchActor 邮箱消息绑定器
        diContainer.Provide(new CenterRpcImpl());                       // Center 节点内部 gRPC 服务实现
    }

    public static async Task RunAsync(NodeId nodeId, CancellationToken shutdownToken)
    {
        await CommonStart.BootCommonAsync(NodeKind.Center, nodeId, RegisterBeans, initDbAndRedis: true);

        var rpcServer = new RpcServer();
        try
        {
            var centerRpcImpl = DiContainer.Global.MustGet<CenterRpcImpl>();
            await rpcServer.StartAsync(
                serviceCollection => serviceCollection.AddSingleton(centerRpcImpl),
                endpointRouteBuilder => endpointRouteBuilder.MapGrpcService<CenterRpcImpl>());

            rpcServer.MarkReady();
            await NacosClient.Global.RegisterCurrentNodeAsync();

            try { await Task.Delay(Timeout.Infinite, shutdownToken); }
            catch (OperationCanceledException) { }
        }
        finally
        {
            await CommonStart.ShutdownCommonAsync(rpcServer);
        }
    }
}
