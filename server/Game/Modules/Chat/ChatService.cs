using Common.Di;
using Common.Service;
using Game.Modules.Chat.Manager;
using Game.Modules.Player.Actor;
using Proto;

namespace Game.Modules.Chat;

/// <summary>房间聊天领域服务</summary>
public sealed class ChatService : IService
{
    [Inject] private ChatManager _chatManager = null!;

    public Task HandleChatHistoryAsync(PlayerActor playerActor, ChatHistoryReq chatHistoryReq)
    {
        return _chatManager.HandleChatHistoryAsync(playerActor, chatHistoryReq);
    }

    public Task HandleChatSendAsync(PlayerActor playerActor, ChatSendReq chatSendReq)
    {
        return _chatManager.HandleChatSendAsync(playerActor, chatSendReq);
    }
}
