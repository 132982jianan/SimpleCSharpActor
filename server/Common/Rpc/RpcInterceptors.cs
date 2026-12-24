using System.Diagnostics;
using Common.Log;
using Grpc.Core;
using Grpc.Core.Interceptors;

namespace Common.Rpc;

/// <summary>gRPC 服务端统一拦截器：负责未就绪闸门拦截、x-source-origin 调用源透传与耗时日志</summary>
public sealed class RpcServerInterceptor : Interceptor
{
    public const string SourceOriginHeader = "x-source-origin";

    private readonly Func<bool> _isReady;

    public RpcServerInterceptor(Func<bool> isReadyPredicate)
    {
        _isReady = isReadyPredicate;
    }

    public override async Task<TResponse> UnaryServerHandler<TRequest, TResponse>(
        TRequest request,
        ServerCallContext serverCallContext,
        UnaryServerMethod<TRequest, TResponse> continuation)
    {
        var rpcMethod = serverCallContext.Method;
        var isInfrastructureMethod = rpcMethod.StartsWith("/grpc.health.", StringComparison.Ordinal)
                                     || rpcMethod.StartsWith("/grpc.reflection.", StringComparison.Ordinal);

        if (!isInfrastructureMethod && !_isReady())
        {
            throw new RpcException(new Status(StatusCode.Unavailable, "节点尚未完成启动就绪校验"));
        }

        var peerOrigin = serverCallContext.RequestHeaders.GetValue(SourceOriginHeader) ?? "unknown";
        var stopwatch = Stopwatch.StartNew();

        using var originScope = CallOrigin.Scope(peerOrigin);
        try
        {
            var response = await continuation(request, serverCallContext);
            stopwatch.Stop();
            if (!isInfrastructureMethod && stopwatch.ElapsedMilliseconds >= 30)
            {
                MsgLog.Rpc("IN", rpcMethod, peerOrigin, stopwatch.ElapsedMilliseconds, true);
            }
            return response;
        }
        catch (Exception exception)
        {
            stopwatch.Stop();
            MsgLog.Rpc("IN", rpcMethod, peerOrigin, stopwatch.ElapsedMilliseconds, false, exception.Message);
            throw;
        }
    }
}
