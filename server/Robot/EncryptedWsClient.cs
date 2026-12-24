using System.Net.WebSockets;
using System.Security.Cryptography;
using System.Threading.Channels;
using Common.Net;
using Google.Protobuf;
using Proto;

namespace Robot;

/// <summary>独立加密 WebSocket 测试客户端（RSA-1024 密钥交换 + AES-128-ECB/PKCS7 + varint32 + Protobuf）</summary>
public sealed class EncryptedWsClient : IAsyncDisposable
{
    private readonly ClientWebSocket _clientWebSocket = new();
    private readonly List<byte> _receiveBuffer = new();
    private readonly Channel<(MsgId MsgId, byte[] Body)> _incomingMessages = Channel.CreateUnbounded<(MsgId, byte[])>();
    private readonly List<(MsgId MsgId, byte[] Body)> _pendingMessages = new();
    private readonly CancellationTokenSource _cancellationTokenSource = new();
    private byte[]? _aesKey;
    private Task? _receiveLoopTask;
    private bool _disposed;

    public async Task ConnectAsync(string webSocketUrl)
    {
        await _clientWebSocket.ConnectAsync(new Uri(webSocketUrl), _cancellationTokenSource.Token);

        // 1. 生成 RSA-1024 密钥对并发送 X.509 SPKI DER 公钥
        using var rsaProvider = RSA.Create(1024);
        var publicKeySpkiBytes = rsaProvider.ExportSubjectPublicKeyInfo();
        var publicKeyFrame = Varint32Codec.PrependVarint32(publicKeySpkiBytes);
        await _clientWebSocket.SendAsync(publicKeyFrame, WebSocketMessageType.Binary, true, _cancellationTokenSource.Token);

        // 2. 等待服务端回写 RSA 加密的 16 字节 AES-128 密钥
        var receiveBuffer = new byte[16 * 1024];
        while (_aesKey is null)
        {
            var receivedChunk = await ReceiveBinaryMessageAsync(receiveBuffer, _cancellationTokenSource.Token);
            if (receivedChunk is null)
            {
                throw new IOException("握手期间连接关闭");
            }
            _receiveBuffer.AddRange(receivedChunk);
            if (TryPopFrame(out var encryptedKeyFrame))
            {
                _aesKey = rsaProvider.Decrypt(encryptedKeyFrame, RSAEncryptionPadding.Pkcs1);
            }
        }

        // 3. 启动后台收包解码循环
        _receiveLoopTask = Task.Run(() => ReceiveLoopAsync(_cancellationTokenSource.Token));
    }

    public async Task SendAsync(MsgId msgId, IMessage payload)
    {
        if (_aesKey is null)
        {
            throw new InvalidOperationException("尚未完成加密握手");
        }
        var clientMessage = new ClientMsg
        {
            MsgId = msgId,
            Body = ByteString.CopyFrom(payload.ToByteArray())
        };
        var plainBytes = clientMessage.ToByteArray();
        using var aesAlgorithm = Aes.Create();
        aesAlgorithm.Key = _aesKey;
        var cipherBytes = aesAlgorithm.EncryptEcb(plainBytes, PaddingMode.PKCS7);
        var encodedFrame = Varint32Codec.PrependVarint32(cipherBytes);
        await _clientWebSocket.SendAsync(encodedFrame, WebSocketMessageType.Binary, true, _cancellationTokenSource.Token);
    }

    /// <summary>等待指定 MsgId 的响应或推送（默认 10s 超时），其它乱序到达的推送会暂存不丢弃</summary>
    public async Task<T> ExpectAsync<T>(MsgId expectedMsgId, MessageParser<T> messageParser, int timeoutSeconds = 10)
        where T : IMessage<T>
    {
        for (var pendingIndex = 0; pendingIndex < _pendingMessages.Count; pendingIndex++)
        {
            if (_pendingMessages[pendingIndex].MsgId == expectedMsgId)
            {
                var matchedMessage = _pendingMessages[pendingIndex];
                _pendingMessages.RemoveAt(pendingIndex);
                return messageParser.ParseFrom(matchedMessage.Body);
            }
        }

        using var timeoutCancellationTokenSource = new CancellationTokenSource(TimeSpan.FromSeconds(timeoutSeconds));
        while (await _incomingMessages.Reader.WaitToReadAsync(timeoutCancellationTokenSource.Token))
        {
            while (_incomingMessages.Reader.TryRead(out var incomingMessage))
            {
                if (incomingMessage.MsgId == expectedMsgId)
                {
                    return messageParser.ParseFrom(incomingMessage.Body);
                }
                _pendingMessages.Add(incomingMessage);
            }
        }
        throw new TimeoutException($"等待消息 {expectedMsgId} 超时");
    }

    /// <summary>完成账号登录 + 1服选服登录，返回 PlayerLoginResp 与 PlayerLoginFinishPush</summary>
    public async Task<(PlayerLoginResp LoginResp, PlayerLoginFinishPush FinishPush)> LoginFullAsync(string loginName)
    {
        await SendAsync(MsgId.MsgAccountLoginReq, new AccountLoginReq
        {
            LoginType = LoginType.LoginDebug,
            LoginName = loginName
        });
        _ = await ExpectAsync(MsgId.MsgAccountLoginResp, AccountLoginResp.Parser);

        await SendAsync(MsgId.MsgSectorListReq, new SectorListReq());
        var sectorListResp = await ExpectAsync(MsgId.MsgSectorListResp, SectorListResp.Parser);
        var sectorId = sectorListResp.Sectors.FirstOrDefault()?.SectorId ?? 1;

        await SendAsync(MsgId.MsgPlayerLoginReq, new PlayerLoginReq { SectorId = sectorId });
        var playerLoginResp = await ExpectAsync(MsgId.MsgPlayerLoginResp, PlayerLoginResp.Parser);
        var playerLoginFinishPush = await ExpectAsync(MsgId.MsgPlayerLoginFinishPush, PlayerLoginFinishPush.Parser);
        return (playerLoginResp, playerLoginFinishPush);
    }

    private async Task ReceiveLoopAsync(CancellationToken cancellationToken)
    {
        var receiveBuffer = new byte[16 * 1024];
        try
        {
            while (!cancellationToken.IsCancellationRequested && _clientWebSocket.State == WebSocketState.Open)
            {
                var receivedChunk = await ReceiveBinaryMessageAsync(receiveBuffer, cancellationToken);
                if (receivedChunk is null)
                {
                    break;
                }
                _receiveBuffer.AddRange(receivedChunk);
                while (TryPopFrame(out var cipherFrame))
                {
                    using var aesAlgorithm = Aes.Create();
                    aesAlgorithm.Key = _aesKey!;
                    var plainBytes = aesAlgorithm.DecryptEcb(cipherFrame, PaddingMode.PKCS7);
                    var clientMessage = ClientMsg.Parser.ParseFrom(plainBytes);
                    _incomingMessages.Writer.TryWrite((clientMessage.MsgId, clientMessage.Body.ToByteArray()));
                }
            }
        }
        catch
        {
            // ignore disconnect
        }
        finally
        {
            _incomingMessages.Writer.TryComplete();
        }
    }

    private bool TryPopFrame(out byte[] frameBytes)
    {
        var bufferSpan = System.Runtime.InteropServices.CollectionsMarshal.AsSpan(_receiveBuffer);
        if (Varint32Codec.TryReadFrame(bufferSpan, 1024 * 1024, out frameBytes, out var consumedBytes))
        {
            _receiveBuffer.RemoveRange(0, consumedBytes);
            return true;
        }
        return false;
    }

    private async Task<byte[]?> ReceiveBinaryMessageAsync(byte[] receiveBuffer, CancellationToken cancellationToken)
    {
        using var memoryStream = new MemoryStream();
        while (true)
        {
            var receiveResult = await _clientWebSocket.ReceiveAsync(receiveBuffer, cancellationToken);
            if (receiveResult.MessageType == WebSocketMessageType.Close)
            {
                return null;
            }
            if (receiveResult.Count > 0)
            {
                memoryStream.Write(receiveBuffer, 0, receiveResult.Count);
            }
            if (receiveResult.EndOfMessage)
            {
                return memoryStream.ToArray();
            }
        }
    }

    public async ValueTask DisposeAsync()
    {
        if (_disposed)
        {
            return;
        }
        _disposed = true;
        _cancellationTokenSource.Cancel();
        if (_clientWebSocket.State == WebSocketState.Open)
        {
            try
            {
                using var closeCancellationTokenSource = new CancellationTokenSource(TimeSpan.FromSeconds(2));
                await _clientWebSocket.CloseAsync(WebSocketCloseStatus.NormalClosure, "robot done", closeCancellationTokenSource.Token);
            }
            catch { }
        }
        if (_receiveLoopTask is not null)
        {
            try { await _receiveLoopTask; } catch { }
        }
        _clientWebSocket.Dispose();
        _cancellationTokenSource.Dispose();
    }
}
