using Common.Di;
using Common.Rpc;
using Game.Modules.Player;
using Game.Modules.Player.Actor;
using Proto;
using Rpc;

namespace Game.Modules.Chat.Manager;

/// <summary>房间聊天转发管理器（仅支持 ChatRoom 频道，转发至所在 Room 节点）</summary>
public sealed class ChatManager
{
    [Inject] private ChatProtoManager _protoManager = null!;
    [Inject] private PlayerService _playerService = null!;
    [Inject] private Cluster _cluster = null!;

    public async Task HandleChatHistoryAsync(PlayerActor playerActor, ChatHistoryReq chatHistoryReq)
    {
        var playerActorState = playerActor.MustState();
        if (playerActorState.CurrentRoomId <= 0 || playerActorState.CurrentRoomNodeId <= 0)
        {
            _playerService.PostToClient(playerActorState, _protoManager.BuildHistoryError(ErrorCode.ChatNotInRoom));
            return;
        }

        var chatHistoryAnswer = await _cluster.CallGomokuRoomAsync(playerActorState.CurrentRoomNodeId, (roomRpcClient, callOptions) =>
            roomRpcClient.GomokuRoomChatHistoryAsync(new GomokuRoomChatHistoryAsk
            {
                PlayerId = playerActorState.PlayerId,
                RoomId = playerActorState.CurrentRoomId
            }, callOptions));

        _playerService.PostToClient(playerActorState, chatHistoryAnswer?.Response ?? _protoManager.BuildHistoryError(ErrorCode.ErrServerBusy));
    }

    public async Task HandleChatSendAsync(PlayerActor playerActor, ChatSendReq chatSendReq)
    {
        var playerActorState = playerActor.MustState();
        if (playerActorState.CurrentRoomId <= 0 || playerActorState.CurrentRoomNodeId <= 0)
        {
            _playerService.PostToClient(playerActorState, _protoManager.BuildSendError(ErrorCode.ChatNotInRoom));
            return;
        }

        var chatSendAnswer = await _cluster.CallGomokuRoomAsync(playerActorState.CurrentRoomNodeId, (roomRpcClient, callOptions) =>
            roomRpcClient.GomokuRoomChatSendAsync(new GomokuRoomChatSendAsk
            {
                PlayerId = playerActorState.PlayerId,
                RoomId = playerActorState.CurrentRoomId,
                Request = chatSendReq
            }, callOptions));

        _playerService.PostToClient(playerActorState, chatSendAnswer?.Response ?? _protoManager.BuildSendError(ErrorCode.ErrServerBusy));
    }
}
