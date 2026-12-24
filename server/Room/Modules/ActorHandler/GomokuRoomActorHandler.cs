using Common.Actor;
using Common.Di;
using Common.Service;
using Room.Modules.Gomoku;
using Room.Modules.Gomoku.Actor;
using Rpc;

namespace Room.Modules.ActorHandler;

/*
 功能：GomokuRoomActor 的消息注册入口（对齐 SimpleKtActor / SimpleRustActor GomokuRoomActorHandler）。
 */
public sealed class GomokuRoomActorHandler : IActorHandler
{
    // 五子棋房间领域服务：统一承接纯内存 15x15 对局裁判、房聊、跨服重连与终局归档结算
    [Inject] private GomokuRoomService _roomService = null!;

    public void RegisterHandlers(ActorManager actorManager)
    {
        var actorBinder = actorManager.Serve<GomokuRoomActor, GomokuRoomActorId, GomokuRoomActorState>();

        /*******************玩家请求*******************/

        //功能：（Game.GomokuService -> Room.GomokuRoomActor）校验轮次与棋格合法性，执行落子、五连判胜与广播。
        actorBinder.ProtoRequest<GomokuRoomMoveAsk, GomokuRoomMoveAnswer>(_roomService.HandleMoveAsync);

        //功能：（Game.GomokuService -> Room.GomokuRoomActor）处理玩家主动认输并立即触发终局棋谱归档与结算。
        actorBinder.ProtoRequest<GomokuRoomResignAsk, GomokuRoomResignAnswer>(_roomService.HandleResignAsync);

        //功能：（Game.GomokuService -> Room.GomokuRoomActor）记录求和申请并推送给对手等待回应。
        actorBinder.ProtoRequest<GomokuRoomDrawOfferAsk, GomokuRoomDrawOfferAnswer>(_roomService.HandleDrawOfferAsync);

        //功能：（Game.GomokuService -> Room.GomokuRoomActor）处理对手同意或拒绝求和，同意时直接和棋终局。
        actorBinder.ProtoRequest<GomokuRoomDrawRespondAsk, GomokuRoomDrawRespondAnswer>(_roomService.HandleDrawRespondAsync);

        //功能：（Game.ChatService -> Room.GomokuRoomActor）读取五子棋房间内存近 50 条聊天历史记录。
        actorBinder.ProtoRequest<GomokuRoomChatHistoryAsk, GomokuRoomChatHistoryAnswer>(_roomService.HandleChatHistoryAsync);

        //功能：（Game.ChatService -> Room.GomokuRoomActor）发送房间聊天消息、写入近 50 条缓存并广播双方。
        actorBinder.ProtoRequest<GomokuRoomChatSendAsk, GomokuRoomChatSendAnswer>(_roomService.HandleChatSendAsync);

        /*******************非玩家请求*******************/

        //功能：（Center.GomokuMatchActor -> Room.GomokuRoomActor）创建纯内存五子棋房间、分配棋谱 ID 并向双方推送初始快照。
        actorBinder.ProtoSpawn<GomokuRoomCreateAsk, GomokuRoomCreateAnswer>(_roomService.HandleCreateRoomAsync);

        //功能：（Game.PlayerService -> Room.GomokuRoomActor）玩家跨 Game 重连更新最新 Game 节点并下发全量棋盘与房聊快照。
        actorBinder.ProtoRequest<GomokuRoomPlayerReconnectAsk, GomokuRoomPlayerReconnectAnswer>(_roomService.HandlePlayerReconnectAsync);

        //功能：（Game.PlayerService -> Room.GomokuRoomActor）玩家断线仅标记离线并通知对手，不判负不毁房。
        actorBinder.ProtoRequest<GomokuRoomPlayerOfflineAsk, GomokuRoomPlayerOfflineAnswer>(_roomService.HandlePlayerOfflineAsync);

        //功能：（Room.RoomStart -> Room.GomokuRoomActor）Room 节点优雅停服时关闭全部活跃对局房间 Actor。
        actorBinder.ProtoRequest<GomokuRoomShutdownAsk, ActorAnswer>(_roomService.HandleShutdownAsync);
    }
}
