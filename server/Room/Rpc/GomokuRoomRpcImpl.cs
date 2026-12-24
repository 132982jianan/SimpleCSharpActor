using Common.Di;
using Grpc.Core;
using Room.Modules.Gomoku;
using Rpc;

namespace Room.Rpc;

/*
 功能：Room 节点五子棋内部 gRPC 服务实现，统一路由至 GomokuRoomService。
 */
public sealed class GomokuRoomRpcImpl : GomokuRoomRpcService.GomokuRoomRpcServiceBase
{
    // 五子棋房间领域服务：投递全部房间生命周期、对局操作与房间聊天消息至 GomokuRoomActor
    [Inject] private GomokuRoomService _roomService = null!;

    //功能：（Center.GomokuMatchActor -> Room.GomokuRoomActor）创建纯内存五子棋对局房间。
    public override Task<GomokuRoomCreateAnswer> CreateGomokuRoom(GomokuRoomCreateAsk gomokuRoomCreateAsk, ServerCallContext serverCallContext)
    {
        return _roomService.CreateRoomAsync(gomokuRoomCreateAsk);
    }

    //功能：（Game.PlayerActor -> Room.GomokuRoomActor）玩家跨 Game 重连恢复五子棋房间与快照。
    public override Task<GomokuRoomPlayerReconnectAnswer> PlayerReconnect(GomokuRoomPlayerReconnectAsk gomokuRoomPlayerReconnectAsk, ServerCallContext serverCallContext)
    {
        return _roomService.PlayerReconnectAsync(gomokuRoomPlayerReconnectAsk);
    }

    //功能：（Game.PlayerActor -> Room.GomokuRoomActor）标记玩家断线离线（不判负不毁房）。
    public override Task<GomokuRoomPlayerOfflineAnswer> PlayerOffline(GomokuRoomPlayerOfflineAsk gomokuRoomPlayerOfflineAsk, ServerCallContext serverCallContext)
    {
        return _roomService.PlayerOfflineAsync(gomokuRoomPlayerOfflineAsk);
    }

    //功能：（Game.GomokuService -> Room.GomokuRoomActor）处理玩家落子与五连判胜。
    public override Task<GomokuRoomMoveAnswer> GomokuMove(GomokuRoomMoveAsk gomokuRoomMoveAsk, ServerCallContext serverCallContext)
    {
        return _roomService.MoveAsync(gomokuRoomMoveAsk);
    }

    //功能：（Game.GomokuService -> Room.GomokuRoomActor）处理玩家主动认输。
    public override Task<GomokuRoomResignAnswer> GomokuResign(GomokuRoomResignAsk gomokuRoomResignAsk, ServerCallContext serverCallContext)
    {
        return _roomService.ResignAsync(gomokuRoomResignAsk);
    }

    //功能：（Game.GomokuService -> Room.GomokuRoomActor）处理玩家发起求和请求。
    public override Task<GomokuRoomDrawOfferAnswer> GomokuDrawOffer(GomokuRoomDrawOfferAsk gomokuRoomDrawOfferAsk, ServerCallContext serverCallContext)
    {
        return _roomService.DrawOfferAsync(gomokuRoomDrawOfferAsk);
    }

    //功能：（Game.GomokuService -> Room.GomokuRoomActor）处理对手回应求和（同意或拒绝）。
    public override Task<GomokuRoomDrawRespondAnswer> GomokuDrawRespond(GomokuRoomDrawRespondAsk gomokuRoomDrawRespondAsk, ServerCallContext serverCallContext)
    {
        return _roomService.DrawRespondAsync(gomokuRoomDrawRespondAsk);
    }

    //功能：（Game.ChatService -> Room.GomokuRoomActor）拉取房间内存近 50 条聊天历史。
    public override Task<GomokuRoomChatHistoryAnswer> GomokuRoomChatHistory(GomokuRoomChatHistoryAsk gomokuRoomChatHistoryAsk, ServerCallContext serverCallContext)
    {
        return _roomService.ChatHistoryAsync(gomokuRoomChatHistoryAsk);
    }

    //功能：（Game.ChatService -> Room.GomokuRoomActor）发送房间聊天消息并广播双方。
    public override Task<GomokuRoomChatSendAnswer> GomokuRoomChatSend(GomokuRoomChatSendAsk gomokuRoomChatSendAsk, ServerCallContext serverCallContext)
    {
        return _roomService.ChatSendAsync(gomokuRoomChatSendAsk);
    }
}
