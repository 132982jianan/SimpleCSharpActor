using Proto;

namespace Game.Modules.Chat.Manager;

/// <summary>房间聊天错误响应协议组装器</summary>
public sealed class ChatProtoManager
{
    public ChatSendResp BuildSendError(ErrorCode errorCode)
    {
        return new() { Code = errorCode };
    }

    public ChatHistoryResp BuildHistoryError(ErrorCode errorCode)
    {
        return new()
        {
            Code = errorCode,
            Channel = ChatChannel.ChatRoom
        };
    }
}
