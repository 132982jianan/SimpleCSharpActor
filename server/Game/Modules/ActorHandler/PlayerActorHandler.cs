using Common.Actor;
using Common.Di;
using Common.Service;
using Game.Modules.Gomoku;
using Game.Modules.Player;
using Game.Modules.Player.Actor;
using Rpc;

namespace Game.Modules.ActorHandler;

/*
 功能：PlayerActor 的消息注册入口（对齐 SimpleKtActor / SimpleRustActor PlayerActorHandler）。
 */
public sealed class PlayerActorHandler : IActorHandler
{
    // 玩家领域服务：承接角色登录、协议分发、下行推送、跨天刷新、定时存盘与下线清理
    [Inject] private PlayerService _playerService = null!;
    // 五子棋领域服务：承接匹配成功绑定与在线终局结算回调
    [Inject] private GomokuService _gomokuService = null!;

    public void RegisterHandlers(ActorManager actorManager)
    {
        var actorHandlerBinder = actorManager.Serve<PlayerActor, PlayerActorId, PlayerActorState>();

        /*******************玩家请求*******************/

        //功能：（Game.AccountActor -> Game.PlayerActor）执行角色建档/加载、事件同步与未结束五子棋房间自动重连。
        actorHandlerBinder.ProtoRequestSpawn<PlayerLoginAsk, ActorAnswer>(_playerService.HandleLoginAsync);

        //功能：（Game.AccountActor -> Game.PlayerActor）分发角色阶段全部客户端业务请求（商城/排行榜/房聊/五子棋）。
        actorHandlerBinder.ProtoRequest<PlayerClientMsgAsk, ActorAnswer>(_playerService.HandleClientMsgAsync);

        /*******************非玩家请求*******************/

        //功能：（Game.PlayerService.GameTimeListener -> Game.PlayerActor）逻辑时钟变化后检查业务日期并推送货架刷新。
        actorHandlerBinder.ProtoRequest<PlayerCheckDayAsk, ActorAnswer>(_playerService.HandleCheckDayAsync);

        //功能：（Game.AccountActor -> Game.PlayerActor）处理客户端心跳转发并触发业务日跨天检查。
        actorHandlerBinder.ProtoRequest<PlayerHeartbeatAsk, ActorAnswer>(_playerService.HandleHeartbeatAsync);

        //功能：（Game.PlayerService 5分钟定时任务 -> Game.PlayerActor）检查脏标记并持久化玩家主档（不拉起离线 Actor）。
        actorHandlerBinder.ProtoRequest<PlayerSaveProfileAsk, ActorAnswer>(_playerService.HandleSaveProfileAsync);

        //功能：（Game.AccountActor -> Game.PlayerActor）执行玩家登出、排队断线退豆与强制落盘。
        actorHandlerBinder.ProtoRequest<PlayerLogoutAsk, ActorAnswer>(_playerService.HandleLogoutAsync);

        //功能：（Game.GameRpcImpl -> Game.PlayerActor）转发 Center/Room 下行客户端推送消息至关联 SessionActor。
        actorHandlerBinder.ProtoRequest<GamePushPlayerAsk, GamePushPlayerAnswer>(_playerService.HandleForwardPushAsync);

        //功能：（Center.GomokuMatchActor -> Game.PlayerActor）绑定匹配成功的五子棋房间路由并下发匹配成功推送。
        actorHandlerBinder.ProtoRequest<GameGomokuMatchSuccessAsk, GameGomokuMatchSuccessAnswer>(_gomokuService.HandleMatchSuccessAsync);

        //功能：（Room.GomokuRoomActor -> Game.PlayerActor）执行在线玩家五子棋终局积分/战绩结算、存盘并刷新双榜。
        actorHandlerBinder.ProtoRequest<GameGomokuSettleAsk, GameGomokuSettleAnswer>(_gomokuService.HandleGameSettleAsync);
    }
}
