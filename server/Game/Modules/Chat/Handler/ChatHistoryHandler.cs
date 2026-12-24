using Common.Di;
using Game.ClientMessage;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Chat.Handler;

/*
 功能：拉取五子棋房间近 50 条聊天历史请求处理器。
 */
public sealed class ChatHistoryHandler : IPlayerRequestHandler<ChatHistoryReq>
{
    [Inject] private ChatService _chatService = null!;

    public Task HandleAsync(PlayerActor playerActor, ChatHistoryReq chatHistoryReq)
    {
        return _chatService.HandleChatHistoryAsync(playerActor, chatHistoryReq);
    }
}
