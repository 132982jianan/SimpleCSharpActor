using Common.Actor;
using Common.Di;
using Common.Service;
using Proto;
using Room.Modules.Gomoku.Actor;
using Room.Modules.Gomoku.Manager;
using Rpc;

namespace Room.Modules.Gomoku;

/// <summary>Room 节点五子棋房间领域服务</summary>
public sealed class GomokuRoomService : IService
{
    [Inject] private ActorManager _actorManager = null!;
    [Inject] private GomokuRoomManager _roomManager = null!;

    public Task<GomokuRoomCreateAnswer> HandleCreateRoomAsync(GomokuRoomActor gomokuRoomActor, GomokuRoomCreateAsk gomokuRoomCreateAsk)
    {
        return _roomManager.HandleCreateRoomAsync(gomokuRoomActor, gomokuRoomCreateAsk);
    }

    public Task<GomokuRoomPlayerReconnectAnswer> HandlePlayerReconnectAsync(GomokuRoomActor gomokuRoomActor, GomokuRoomPlayerReconnectAsk gomokuRoomPlayerReconnectAsk)
    {
        return _roomManager.HandlePlayerReconnectAsync(gomokuRoomActor, gomokuRoomPlayerReconnectAsk);
    }

    public Task<GomokuRoomPlayerOfflineAnswer> HandlePlayerOfflineAsync(GomokuRoomActor gomokuRoomActor, GomokuRoomPlayerOfflineAsk gomokuRoomPlayerOfflineAsk)
    {
        return _roomManager.HandlePlayerOfflineAsync(gomokuRoomActor, gomokuRoomPlayerOfflineAsk);
    }

    public Task<GomokuRoomMoveAnswer> HandleMoveAsync(GomokuRoomActor gomokuRoomActor, GomokuRoomMoveAsk gomokuRoomMoveAsk)
    {
        return _roomManager.HandleMoveAsync(gomokuRoomActor, gomokuRoomMoveAsk);
    }

    public Task<GomokuRoomResignAnswer> HandleResignAsync(GomokuRoomActor gomokuRoomActor, GomokuRoomResignAsk gomokuRoomResignAsk)
    {
        return _roomManager.HandleResignAsync(gomokuRoomActor, gomokuRoomResignAsk);
    }

    public Task<GomokuRoomDrawOfferAnswer> HandleDrawOfferAsync(GomokuRoomActor gomokuRoomActor, GomokuRoomDrawOfferAsk gomokuRoomDrawOfferAsk)
    {
        return _roomManager.HandleDrawOfferAsync(gomokuRoomActor, gomokuRoomDrawOfferAsk);
    }

    public Task<GomokuRoomDrawRespondAnswer> HandleDrawRespondAsync(GomokuRoomActor gomokuRoomActor, GomokuRoomDrawRespondAsk gomokuRoomDrawRespondAsk)
    {
        return _roomManager.HandleDrawRespondAsync(gomokuRoomActor, gomokuRoomDrawRespondAsk);
    }

    public Task<GomokuRoomChatHistoryAnswer> HandleChatHistoryAsync(GomokuRoomActor gomokuRoomActor, GomokuRoomChatHistoryAsk gomokuRoomChatHistoryAsk)
    {
        return _roomManager.HandleChatHistoryAsync(gomokuRoomActor, gomokuRoomChatHistoryAsk);
    }

    public Task<GomokuRoomChatSendAnswer> HandleChatSendAsync(GomokuRoomActor gomokuRoomActor, GomokuRoomChatSendAsk gomokuRoomChatSendAsk)
    {
        return _roomManager.HandleChatSendAsync(gomokuRoomActor, gomokuRoomChatSendAsk);
    }

    public Task<ActorAnswer> HandleShutdownAsync(GomokuRoomActor gomokuRoomActor, GomokuRoomShutdownAsk gomokuRoomShutdownAsk)
    {
        return _roomManager.HandleShutdownAsync(gomokuRoomActor, gomokuRoomShutdownAsk);
    }

    public async Task<GomokuRoomCreateAnswer> CreateRoomAsync(GomokuRoomCreateAsk gomokuRoomCreateAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuRoomActorId, GomokuRoomActorState, GomokuRoomCreateAsk, GomokuRoomCreateAnswer>(
            new GomokuRoomActorId(gomokuRoomCreateAsk.RoomId), gomokuRoomCreateAsk)
        ?? new GomokuRoomCreateAnswer { Ok = false, Message = "房间已存在或正在关闭" };
    }

    public async Task<GomokuRoomPlayerReconnectAnswer> PlayerReconnectAsync(GomokuRoomPlayerReconnectAsk gomokuRoomPlayerReconnectAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuRoomActorId, GomokuRoomActorState, GomokuRoomPlayerReconnectAsk, GomokuRoomPlayerReconnectAnswer>(
            new GomokuRoomActorId(gomokuRoomPlayerReconnectAsk.RoomId), gomokuRoomPlayerReconnectAsk)
        ?? new GomokuRoomPlayerReconnectAnswer { Ok = false, Code = ErrorCode.GomokuRoomNotFound };
    }

    public async Task<GomokuRoomPlayerOfflineAnswer> PlayerOfflineAsync(GomokuRoomPlayerOfflineAsk gomokuRoomPlayerOfflineAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuRoomActorId, GomokuRoomActorState, GomokuRoomPlayerOfflineAsk, GomokuRoomPlayerOfflineAnswer>(
            new GomokuRoomActorId(gomokuRoomPlayerOfflineAsk.RoomId), gomokuRoomPlayerOfflineAsk)
        ?? new GomokuRoomPlayerOfflineAnswer { Ok = false, Code = ErrorCode.GomokuRoomNotFound };
    }

    public async Task<GomokuRoomMoveAnswer> MoveAsync(GomokuRoomMoveAsk gomokuRoomMoveAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuRoomActorId, GomokuRoomActorState, GomokuRoomMoveAsk, GomokuRoomMoveAnswer>(
            new GomokuRoomActorId(gomokuRoomMoveAsk.RoomId), gomokuRoomMoveAsk)
        ?? new GomokuRoomMoveAnswer { Response = new GomokuMoveResp { Code = ErrorCode.GomokuRoomNotFound } };
    }

    public async Task<GomokuRoomResignAnswer> ResignAsync(GomokuRoomResignAsk gomokuRoomResignAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuRoomActorId, GomokuRoomActorState, GomokuRoomResignAsk, GomokuRoomResignAnswer>(
            new GomokuRoomActorId(gomokuRoomResignAsk.RoomId), gomokuRoomResignAsk)
        ?? new GomokuRoomResignAnswer { Response = new GomokuResignResp { Code = ErrorCode.GomokuRoomNotFound } };
    }

    public async Task<GomokuRoomDrawOfferAnswer> DrawOfferAsync(GomokuRoomDrawOfferAsk gomokuRoomDrawOfferAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuRoomActorId, GomokuRoomActorState, GomokuRoomDrawOfferAsk, GomokuRoomDrawOfferAnswer>(
            new GomokuRoomActorId(gomokuRoomDrawOfferAsk.RoomId), gomokuRoomDrawOfferAsk)
        ?? new GomokuRoomDrawOfferAnswer { Response = new GomokuDrawOfferResp { Code = ErrorCode.GomokuRoomNotFound } };
    }

    public async Task<GomokuRoomDrawRespondAnswer> DrawRespondAsync(GomokuRoomDrawRespondAsk gomokuRoomDrawRespondAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuRoomActorId, GomokuRoomActorState, GomokuRoomDrawRespondAsk, GomokuRoomDrawRespondAnswer>(
            new GomokuRoomActorId(gomokuRoomDrawRespondAsk.RoomId), gomokuRoomDrawRespondAsk)
        ?? new GomokuRoomDrawRespondAnswer { Response = new GomokuDrawRespondResp { Code = ErrorCode.GomokuRoomNotFound } };
    }

    public async Task<GomokuRoomChatHistoryAnswer> ChatHistoryAsync(GomokuRoomChatHistoryAsk gomokuRoomChatHistoryAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuRoomActorId, GomokuRoomActorState, GomokuRoomChatHistoryAsk, GomokuRoomChatHistoryAnswer>(
            new GomokuRoomActorId(gomokuRoomChatHistoryAsk.RoomId), gomokuRoomChatHistoryAsk)
        ?? new GomokuRoomChatHistoryAnswer { Response = new ChatHistoryResp { Code = ErrorCode.ChatNotInRoom, Channel = ChatChannel.ChatRoom } };
    }

    public async Task<GomokuRoomChatSendAnswer> ChatSendAsync(GomokuRoomChatSendAsk gomokuRoomChatSendAsk)
    {
        return await _actorManager.CallProtoAsync<GomokuRoomActorId, GomokuRoomActorState, GomokuRoomChatSendAsk, GomokuRoomChatSendAnswer>(
            new GomokuRoomActorId(gomokuRoomChatSendAsk.RoomId), gomokuRoomChatSendAsk)
        ?? new GomokuRoomChatSendAnswer { Response = new ChatSendResp { Code = ErrorCode.ChatNotInRoom } };
    }

    public Task ShutdownAllRoomsAsync(string reason)
    {
        return _actorManager.FinalizeProtoAsync<GomokuRoomActorId, GomokuRoomActorState, GomokuRoomShutdownAsk>(
            new GomokuRoomShutdownAsk { Reason = reason });
    }
}
