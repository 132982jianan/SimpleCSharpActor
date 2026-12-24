using System.Security.Cryptography;
using System.Text;
using Common.Net;
using Xunit;

namespace Server.Tests;

/// <summary>RSA-1024 + AES-128-ECB/PKCS7 + varint32 混合加密编解码器双向及粘包/半包测试</summary>
public sealed class CryptSessionTests
{
    [Fact]
    public void Handshake_And_SplitStickyFrames_ShouldRoundTripCorrectly()
    {
        using var clientRsaProvider = RSA.Create(1024);
        var publicKeySpkiBytes = clientRsaProvider.ExportSubjectPublicKeyInfo();
        var handshakeFrame = Varint32Codec.PrependVarint32(publicKeySpkiBytes);

        var serverCryptSession = new CryptSession();
        var (handshakeReplyFrame, initialPayloads) = serverCryptSession.FeedChunk(handshakeFrame);

        Assert.NotNull(handshakeReplyFrame);
        Assert.Empty(initialPayloads);
        Assert.True(serverCryptSession.IsHandshakeDone);

        // 客户端解析服务端回写的加密 AES 密钥
        Assert.True(Varint32Codec.TryReadFrame(handshakeReplyFrame!, 1024 * 1024, out var encryptedAesKey, out _));
        var aesKey = clientRsaProvider.Decrypt(encryptedAesKey, RSAEncryptionPadding.Pkcs1);
        Assert.Equal(16, aesKey.Length);

        // 客户端发送两条粘包加密消息并按字节拆分（半包测试）
        byte[] EncryptClient(string plainText)
        {
            using var aesAlgorithm = Aes.Create();
            aesAlgorithm.Key = aesKey;
            var cipherBytes = aesAlgorithm.EncryptEcb(Encoding.UTF8.GetBytes(plainText), PaddingMode.PKCS7);
            return Varint32Codec.PrependVarint32(cipherBytes);
        }

        var stickyFramesBytes = EncryptClient("hello-gomoku-1").Concat(EncryptClient("hello-gomoku-2")).ToArray();
        var firstChunk = stickyFramesBytes[..10];
        var secondChunk = stickyFramesBytes[10..];

        var (_, firstChunkPayloads) = serverCryptSession.FeedChunk(firstChunk);
        Assert.Empty(firstChunkPayloads);
        var (_, secondChunkPayloads) = serverCryptSession.FeedChunk(secondChunk);
        Assert.Equal(2, secondChunkPayloads.Count);
        Assert.Equal("hello-gomoku-1", Encoding.UTF8.GetString(secondChunkPayloads[0]));
        Assert.Equal("hello-gomoku-2", Encoding.UTF8.GetString(secondChunkPayloads[1]));

        // 服务端下行加密 -> 客户端解密验证
        var serverDownstreamFrame = serverCryptSession.EncodeFrame(Encoding.UTF8.GetBytes("server-push-ok"));
        Assert.True(Varint32Codec.TryReadFrame(serverDownstreamFrame, 1024 * 1024, out var downstreamCipherBytes, out _));
        using var decryptAesAlgorithm = Aes.Create();
        decryptAesAlgorithm.Key = aesKey;
        var downstreamPlainBytes = decryptAesAlgorithm.DecryptEcb(downstreamCipherBytes, PaddingMode.PKCS7);
        Assert.Equal("server-push-ok", Encoding.UTF8.GetString(downstreamPlainBytes));
    }
}
