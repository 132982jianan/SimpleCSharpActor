using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Chat.Handler;

/*
 功能：发送五子棋房间聊天消息并广播给对手请求处理器。
 */
public sealed class ChatSendHandler : IPlayerRequestHandler<ChatSendReq>
{
    [Inject] private ChatService _chatService = null!;

    public Task HandleAsync(PlayerActor playerActor, ChatSendReq chatSendReq)
    {
        return _chatService.HandleChatSendAsync(playerActor, chatSendReq);
    }
}
