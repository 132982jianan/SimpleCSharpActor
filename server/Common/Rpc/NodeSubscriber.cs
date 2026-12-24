using System.Collections.Concurrent;
using Common.Context;
using Grpc.Net.Client;

namespace Common.Rpc;

/// <summary>跨节点 gRPC GrpcChannel 连接池（当目标节点地址或 StartInstant 变化时自动懒重建）</summary>
public sealed class NodeSubscriber : IDisposable
{
    private sealed record CachedChannel(string Addr, long StartInstant, GrpcChannel Channel);

    private readonly ConcurrentDictionary<(NodeKind Kind, int NodeId), CachedChannel> _channels = new();
    private readonly SocketsHttpHandler _httpHandler = new()
    {
        PooledConnectionIdleTimeout = Timeout.InfiniteTimeSpan,
        KeepAlivePingDelay = TimeSpan.FromSeconds(30),
        KeepAlivePingTimeout = TimeSpan.FromSeconds(10),
        EnableMultipleHttp2Connections = true
    };

    public static NodeSubscriber Global { get; } = new();

    private NodeSubscriber()
    {
    }

    public GrpcChannel GetChannel(NodeInfo nodeInfo)
    {
        var channelKey = (nodeInfo.Kind, nodeInfo.NodeId.Id);
        var rpcAddress = nodeInfo.RpcAddr;

        if (_channels.TryGetValue(channelKey, out var existingChannel)
            && existingChannel.Addr == rpcAddress
            && existingChannel.StartInstant == nodeInfo.StartInstant)
        {
            return existingChannel.Channel;
        }

        var grpcChannel = GrpcChannel.ForAddress(rpcAddress, new GrpcChannelOptions
        {
            HttpHandler = _httpHandler,
            MaxReceiveMessageSize = 16 * 1024 * 1024,
            MaxSendMessageSize = 16 * 1024 * 1024
        });

        var cachedChannel = new CachedChannel(rpcAddress, nodeInfo.StartInstant, grpcChannel);
        if (_channels.TryGetValue(channelKey, out var previousChannel))
        {
            _channels[channelKey] = cachedChannel;
            try
            {
                previousChannel.Channel.Dispose();
            }
            catch
            {
            }
        }
        else
        {
            _channels[channelKey] = cachedChannel;
        }
        return grpcChannel;
    }

    public void Dispose()
    {
        foreach (var channelEntry in _channels)
        {
            try
            {
                channelEntry.Value.Channel.Dispose();
            }
            catch
            {
            }
        }
        _channels.Clear();
        _httpHandler.Dispose();
    }
}
