using Common;
using Common.Context;
using Common.Di;
using Common.Nacos;
using Common.Rpc;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Room.Modules.ActorHandler;
using Room.Modules.Gomoku;
using Room.Modules.Gomoku.Manager;
using Room.Rpc;

namespace Room;

/// <summary>Room 纯内存五子棋对局服唯一启动与优雅停机入口</summary>
public static class RoomStart
{
    public static void RegisterBeans(DiContainer diContainer)
    {
        diContainer.Provide(new GomokuRoomProtoManager());            // 五子棋房间下行协议组装器
        diContainer.Provide(new GomokuRoomManager());                 // 五子棋纯内存对局状态机与归档结算管理器
        diContainer.ProvideService(new GomokuRoomService());          // 五子棋房间领域服务
        diContainer.ProvideActorHandler(new GomokuRoomActorHandler()); // GomokuRoomActor 邮箱消息绑定器
        diContainer.Provide(new GomokuRoomRpcImpl());                 // Room 节点五子棋内部 gRPC 服务实现
    }

    public static async Task RunAsync(NodeId nodeId, CancellationToken shutdownToken)
    {
        await CommonStart.BootCommonAsync(NodeKind.Room, nodeId, RegisterBeans, initDbAndRedis: true);

        var rpcServer = new RpcServer();
        try
        {
            var gomokuRoomRpcImpl = DiContainer.Global.MustGet<GomokuRoomRpcImpl>();
            await rpcServer.StartAsync(
                serviceCollection => serviceCollection.AddSingleton(gomokuRoomRpcImpl),
                endpointRouteBuilder => endpointRouteBuilder.MapGrpcService<GomokuRoomRpcImpl>());

            rpcServer.MarkReady();
            await NacosClient.Global.RegisterCurrentNodeAsync();

            try { await Task.Delay(Timeout.Infinite, shutdownToken); }
            catch (OperationCanceledException) { }
        }
        finally
        {
            var gomokuRoomService = DiContainer.Global.MustGet<GomokuRoomService>();
            await CommonStart.ShutdownCommonAsync(rpcServer, () => gomokuRoomService.ShutdownAllRoomsAsync("Room 节点停服"));
        }
    }
}
