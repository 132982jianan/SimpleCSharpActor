using Google.Protobuf;
using Proto;

namespace Common.Proto;

/// <summary>客户端下行消息类型 -> 偶数 MsgId 自动推导注册表（消除手写 MsgId 样板代码）</summary>
public static class ClientMessageRegistry
{
    private static readonly Dictionary<Type, MsgId> OutboundMap = new()
    {
        [typeof(HeartBeatResp)] = MsgId.MsgHeartBeatResp,
        [typeof(AccountLoginResp)] = MsgId.MsgAccountLoginResp,
        [typeof(SectorListResp)] = MsgId.MsgSectorListResp,
        [typeof(PlayerLoginResp)] = MsgId.MsgPlayerLoginResp,
        [typeof(AccountFailPush)] = MsgId.MsgAccountFailPush,
        [typeof(AccountLogoutPush)] = MsgId.MsgAccountLogoutPush,
        [typeof(PlayerLoginFinishPush)] = MsgId.MsgPlayerLoginFinishPush,
        [typeof(PlayerInfoPush)] = MsgId.MsgPlayerInfoPush,
        [typeof(GameTimeSyncPush)] = MsgId.MsgGameTimeSyncPush,
        [typeof(PlayerDayChangedPush)] = MsgId.MsgPlayerDayChangedPush,

        [typeof(GomokuMatchStartResp)] = MsgId.MsgGomokuMatchStartResp,
        [typeof(GomokuMatchCancelResp)] = MsgId.MsgGomokuMatchCancelResp,
        [typeof(GomokuMatchSuccessPush)] = MsgId.MsgGomokuMatchSuccessPush,
        [typeof(GomokuMoveResp)] = MsgId.MsgGomokuMoveResp,
        [typeof(GomokuResignResp)] = MsgId.MsgGomokuResignResp,
        [typeof(GomokuDrawOfferResp)] = MsgId.MsgGomokuDrawOfferResp,
        [typeof(GomokuDrawRespondResp)] = MsgId.MsgGomokuDrawRespondResp,
        [typeof(GomokuRoomSnapshotPush)] = MsgId.MsgGomokuRoomSnapshotPush,
        [typeof(GomokuMovePush)] = MsgId.MsgGomokuMovePush,
        [typeof(GomokuDrawOfferPush)] = MsgId.MsgGomokuDrawOfferPush,
        [typeof(GomokuDrawResultPush)] = MsgId.MsgGomokuDrawResultPush,
        [typeof(GomokuGameOverPush)] = MsgId.MsgGomokuGameOverPush,
        [typeof(GomokuPlayerStatusPush)] = MsgId.MsgGomokuPlayerStatusPush,

        [typeof(ChatSendResp)] = MsgId.MsgChatSendResp,
        [typeof(ChatHistoryResp)] = MsgId.MsgChatHistoryResp,
        [typeof(ChatMessagePush)] = MsgId.MsgChatMessagePush,

        [typeof(RankListResp)] = MsgId.MsgRankListResp,

        [typeof(ShopListResp)] = MsgId.MsgShopListResp,
        [typeof(ShopBuyResp)] = MsgId.MsgShopBuyResp,
        [typeof(ShopShelfPush)] = MsgId.MsgShopShelfPush,

        [typeof(GomokuReplayListResp)] = MsgId.MsgGomokuReplayListResp,
        [typeof(GomokuReplayPlayResp)] = MsgId.MsgGomokuReplayPlayResp
    };

    public static MsgId ResolveMsgId(IMessage protoMessage)
    {
        if (OutboundMap.TryGetValue(protoMessage.GetType(), out var msgId))
        {
            return msgId;
        }
        throw new InvalidOperationException($"未在 ClientMessageRegistry 中登记下行消息类型: {protoMessage.GetType().Name}");
    }

    public static byte[] EncodeClientPacket(IMessage protoMessage)
    {
        var msgId = ResolveMsgId(protoMessage);
        return EncodeClientPacket(msgId, protoMessage.ToByteArray());
    }

    public static byte[] EncodeClientPacket(MsgId msgId, byte[] bodyBytes)
    {
        var clientPacket = new ClientMsg
        {
            MsgId = msgId,
            Body = ByteString.CopyFrom(bodyBytes)
        };
        return clientPacket.ToByteArray();
    }
}
