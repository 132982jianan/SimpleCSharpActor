using Common.Context;
using Common.Log;
using Common.Nacos;
using Grpc.Core;
using Rpc;
using Serilog;

namespace Common.Rpc;

/// <summary>跨进程 gRPC 显式调用门面（自动透传 CallOrigin、默认 10s 超时、Call 返回可空 / Post 异步发射）</summary>
public sealed class Cluster
{
    private static readonly TimeSpan DefaultTimeout = TimeSpan.FromSeconds(10);

    public static Cluster Global { get; } = new();

    private static CallOptions BuildCallOptions(string? originOverride = null)
    {
        var sourceOrigin = !string.IsNullOrWhiteSpace(originOverride) ? originOverride : CallOrigin.Current;
        if (sourceOrigin == "-")
        {
            sourceOrigin = NodeContext.ProcessName;
        }
        var metadataHeaders = new Metadata { { RpcServerInterceptor.SourceOriginHeader, sourceOrigin } };
        return new CallOptions(metadataHeaders, deadline: DateTime.UtcNow.Add(DefaultTimeout));
    }

    // ==================== Center RPC ====================

    public async Task<TResp?> CallCenterAsync<TResp>(Func<CenterRpcService.CenterRpcServiceClient, CallOptions, AsyncUnaryCall<TResp>> rpcInvoker)
        where TResp : class
    {
        var centerNodeInfo = NacosServiceDiscovery.Global.ChooseSingle(NodeKind.Center);
        if (centerNodeInfo is null)
        {
            Serilog.Log.Warning("Cluster.CallCenterAsync 未发现可用 Center 节点");
            return null;
        }
        try
        {
            var centerRpcClient = new CenterRpcService.CenterRpcServiceClient(NodeSubscriber.Global.GetChannel(centerNodeInfo));
            return await rpcInvoker(centerRpcClient, BuildCallOptions());
        }
        catch (Exception exception)
        {
            Serilog.Log.Warning(exception, "Cluster.CallCenterAsync 调用 Center({Addr}) 失败", centerNodeInfo.RpcAddr);
            return null;
        }
    }

    public void PostCenter<TResp>(Func<CenterRpcService.CenterRpcServiceClient, CallOptions, AsyncUnaryCall<TResp>> rpcInvoker)
        where TResp : class
    {
        var sourceOrigin = CallOrigin.Current;
        _ = Task.Run(async () =>
        {
            using var originScope = CallOrigin.Scope(sourceOrigin);
            await CallCenterAsync(rpcInvoker);
        });
    }

    // ==================== Game RPC ====================

    public async Task<TResp?> CallGameAsync<TResp>(int gameNodeId, Func<GameRpcService.GameRpcServiceClient, CallOptions, AsyncUnaryCall<TResp>> rpcInvoker)
        where TResp : class
    {
        var gameNodeInfo = NacosServiceDiscovery.Global.GetNode(NodeKind.Game, gameNodeId);
        if (gameNodeInfo is null)
        {
            Serilog.Log.Warning("Cluster.CallGameAsync 未找到目标 Game 节点: gameNodeId={Id}", gameNodeId);
            return null;
        }
        try
        {
            var gameRpcClient = new GameRpcService.GameRpcServiceClient(NodeSubscriber.Global.GetChannel(gameNodeInfo));
            return await rpcInvoker(gameRpcClient, BuildCallOptions());
        }
        catch (Exception exception)
        {
            Serilog.Log.Warning(exception, "Cluster.CallGameAsync 调用 game{Id}({Addr}) 失败", gameNodeId, gameNodeInfo.RpcAddr);
            return null;
        }
    }

    public void PostGame<TResp>(int gameNodeId, Func<GameRpcService.GameRpcServiceClient, CallOptions, AsyncUnaryCall<TResp>> rpcInvoker)
        where TResp : class
    {
        var sourceOrigin = CallOrigin.Current;
        _ = Task.Run(async () =>
        {
            using var originScope = CallOrigin.Scope(sourceOrigin);
            await CallGameAsync(gameNodeId, rpcInvoker);
        });
    }

    public void PostAllGame<TResp>(Func<GameRpcService.GameRpcServiceClient, CallOptions, AsyncUnaryCall<TResp>> rpcInvoker)
        where TResp : class
    {
        var sourceOrigin = CallOrigin.Current;
        var gameNodeInfos = NacosServiceDiscovery.Global.GetNodes(NodeKind.Game);
        foreach (var gameNodeInfo in gameNodeInfos)
        {
            var targetGameNodeId = gameNodeInfo.NodeId.Id;
            _ = Task.Run(async () =>
            {
                using var originScope = CallOrigin.Scope(sourceOrigin);
                await CallGameAsync(targetGameNodeId, rpcInvoker);
            });
        }
    }

    // ==================== Gomoku Room RPC ====================

    public async Task<TResp?> CallGomokuRoomAsync<TResp>(int roomNodeId, Func<GomokuRoomRpcService.GomokuRoomRpcServiceClient, CallOptions, AsyncUnaryCall<TResp>> rpcInvoker)
        where TResp : class
    {
        var roomNodeInfo = NacosServiceDiscovery.Global.GetNode(NodeKind.Room, roomNodeId);
        if (roomNodeInfo is null)
        {
            Serilog.Log.Warning("Cluster.CallGomokuRoomAsync 未找到目标 Room 节点: roomNodeId={Id}", roomNodeId);
            return null;
        }
        try
        {
            var gomokuRoomRpcClient = new GomokuRoomRpcService.GomokuRoomRpcServiceClient(NodeSubscriber.Global.GetChannel(roomNodeInfo));
            return await rpcInvoker(gomokuRoomRpcClient, BuildCallOptions());
        }
        catch (Exception exception)
        {
            Serilog.Log.Warning(exception, "Cluster.CallGomokuRoomAsync 调用 room{Id}({Addr}) 失败", roomNodeId, roomNodeInfo.RpcAddr);
            return null;
        }
    }

    public void PostGomokuRoom<TResp>(int roomNodeId, Func<GomokuRoomRpcService.GomokuRoomRpcServiceClient, CallOptions, AsyncUnaryCall<TResp>> rpcInvoker)
        where TResp : class
    {
        var sourceOrigin = CallOrigin.Current;
        _ = Task.Run(async () =>
        {
            using var originScope = CallOrigin.Scope(sourceOrigin);
            await CallGomokuRoomAsync(roomNodeId, rpcInvoker);
        });
    }

    // ==================== Daemon RPC (All Nodes) ====================

    public async Task<List<(NodeInfo Node, TResp? Response, string? Error)>> CallAllDaemonAsync<TResp>(
        Func<DaemonRpcService.DaemonRpcServiceClient, CallOptions, AsyncUnaryCall<TResp>> rpcInvoker)
        where TResp : class
    {
        var allNodeInfos = NacosServiceDiscovery.Global.GetAllNodes();
        var sourceOrigin = CallOrigin.Current;

        var daemonTasks = allNodeInfos.Select(async nodeInfo =>
        {
            try
            {
                var daemonRpcClient = new DaemonRpcService.DaemonRpcServiceClient(NodeSubscriber.Global.GetChannel(nodeInfo));
                var response = await rpcInvoker(daemonRpcClient, BuildCallOptions(sourceOrigin));
                return (nodeInfo, (TResp?)response, (string?)null);
            }
            catch (Exception exception)
            {
                return (nodeInfo, (TResp?)null, (string?)exception.Message);
            }
        });

        return (await Task.WhenAll(daemonTasks)).ToList();
    }
}
