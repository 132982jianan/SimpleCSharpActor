using Common;
using Common.Context;
using Common.Di;
using Common.Nacos;
using Common.Rpc;
using Game.ClientMessage;
using Game.Modules.Account;
using Game.Modules.Account.Handler;
using Game.Modules.Account.Manager;
using Game.Modules.ActorHandler;
using Game.Modules.Chat;
using Game.Modules.Chat.Handler;
using Game.Modules.Chat.Manager;
using Game.Modules.Gomoku;
using Game.Modules.Gomoku.Handler;
using Game.Modules.Gomoku.Manager;
using Game.Modules.Player;
using Game.Modules.Player.Manager;
using Game.Modules.Rank;
using Game.Modules.Rank.Handler;
using Game.Modules.Rank.Manager;
using Game.Modules.Session;
using Game.Modules.Session.Handler;
using Game.Modules.Session.Manager;
using Game.Modules.Shop;
using Game.Modules.Shop.Handler;
using Game.Modules.Shop.Manager;
using Game.Net;
using Game.Rpc;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;

namespace Game;

/// <summary>Game 逻辑与接入服唯一启动与优雅停机入口</summary>
public static class GameStart
{
    /// <summary>一屏注册 Game 节点全部领域 Bean、ActorHandler、gRPC 实现与 17 个客户端协议处理器</summary>
    public static void RegisterBeans(DiContainer diContainer)
    {
        var playerRequestRegistry = new PlayerRequestRegistry();

        ////////// 1. 客户端协议分发注册表（1）//////////
        diContainer.ProvideService(playerRequestRegistry);

        ////////// 2. 会话、账号与玩家主档领域（7）//////////
        diContainer.Provide(new SessionManager());
        diContainer.ProvideService(new SessionService());
        diContainer.Provide(new AccountProtoManager());
        diContainer.Provide(new AccountManager());
        diContainer.ProvideService(new AccountService());
        diContainer.Provide(new PlayerManager());
        diContainer.ProvideService(new PlayerService());

        ////////// 3. 商城、排行榜与房间聊天领域（9）//////////
        diContainer.Provide(new ShopProtoManager());
        diContainer.Provide(new ShopManager());
        diContainer.ProvideService(new ShopService());
        diContainer.Provide(new RankProtoManager());
        diContainer.Provide(new RankManager());
        diContainer.ProvideService(new RankService());
        diContainer.Provide(new ChatProtoManager());
        diContainer.Provide(new ChatManager());
        diContainer.ProvideService(new ChatService());

        ////////// 4. 经典五子棋领域（6）//////////
        diContainer.Provide(new GomokuProtoManager());
        diContainer.Provide(new GomokuMatchManager());
        diContainer.Provide(new GomokuPlayManager());
        diContainer.Provide(new GomokuSettleManager());
        diContainer.Provide(new GomokuReplayManager());
        diContainer.ProvideService(new GomokuService());

        ////////// 5. ActorHandler 与 gRPC 实现（4）//////////
        diContainer.ProvideActorHandler(new SessionActorHandler());
        diContainer.ProvideActorHandler(new AccountActorHandler());
        diContainer.ProvideActorHandler(new PlayerActorHandler());
        diContainer.Provide(new GameRpcImpl());

        // 统一绑定全部 17 个客户端上行协议处理器（启动期强校验奇数 MsgId 零重复、零遗漏）
        RegisterClientHandlers(diContainer, playerRequestRegistry);
    }

    private static void RegisterClientHandlers(DiContainer diContainer, PlayerRequestRegistry playerRequestRegistry)
    {
        ////////// 会话阶段协议（2）//////////
        playerRequestRegistry.BindSession(diContainer, new HeartBeatHandler());    // 客户端心跳保活与服务器逻辑时钟校时
        playerRequestRegistry.BindSession(diContainer, new AccountLoginHandler()); // 账号登录校验与跨服原子占位绑定

        ////////// 账号选服阶段协议（2）//////////
        playerRequestRegistry.BindAccount(diContainer, new SectorListHandler());  // 拉取默认 1 服区服列表与角色摘要
        playerRequestRegistry.BindAccount(diContainer, new PlayerLoginHandler()); // 选服进入游戏并拉起 PlayerActor

        ////////// 商城协议（2）//////////
        playerRequestRegistry.BindPlayer(diContainer, new ShopListHandler()); // 查询当日商城货架与今日已购额度
        playerRequestRegistry.BindPlayer(diContainer, new ShopBuyHandler());  // 免费每日领豆与模拟购豆限购结算

        ////////// 排行榜协议（1）//////////
        playerRequestRegistry.BindPlayer(diContainer, new RankListHandler()); // 查询积分榜或豆子榜实时 TopN 与个人排名

        ////////// 房间聊天协议（2）//////////
        playerRequestRegistry.BindPlayer(diContainer, new ChatHistoryHandler()); // 拉取五子棋房间近 50 条聊天历史
        playerRequestRegistry.BindPlayer(diContainer, new ChatSendHandler());    // 发送五子棋房间聊天消息并广播给对手

        ////////// 经典五子棋协议（8）//////////
        playerRequestRegistry.BindPlayer(diContainer, new GomokuMatchStartHandler());  // 预扣入场豆并加入五子棋快速匹配队列
        playerRequestRegistry.BindPlayer(diContainer, new GomokuMatchCancelHandler()); // 取消五子棋匹配队列并退还入场豆
        playerRequestRegistry.BindPlayer(diContainer, new GomokuMoveHandler());        // 落子、五连判胜并广播棋局进度
        playerRequestRegistry.BindPlayer(diContainer, new GomokuResignHandler());      // 主动认输并触发终局结算
        playerRequestRegistry.BindPlayer(diContainer, new GomokuDrawOfferHandler());   // 向对手发起和棋请求
        playerRequestRegistry.BindPlayer(diContainer, new GomokuDrawRespondHandler()); // 同意或拒绝对手的和棋请求
        playerRequestRegistry.BindPlayer(diContainer, new GomokuReplayListHandler());  // 查询本人 72 逻辑小时有效历史棋谱列表
        playerRequestRegistry.BindPlayer(diContainer, new GomokuReplayPlayHandler());  // 播放指定历史棋谱完整操作序列
    }

    public static async Task RunAsync(NodeId nodeId, CancellationToken shutdownToken)
    {
        await CommonStart.BootCommonAsync(NodeKind.Game, nodeId, RegisterBeans, initDbAndRedis: true);

        var rpcServer = new RpcServer();
        var gameWsServer = new GameWsServer();
        try
        {
            var gameRpcImpl = DiContainer.Global.MustGet<GameRpcImpl>();
            await rpcServer.StartAsync(
                serviceCollection => serviceCollection.AddSingleton(gameRpcImpl),
                endpointRouteBuilder => endpointRouteBuilder.MapGrpcService<GameRpcImpl>());

            await gameWsServer.StartAsync();

            rpcServer.MarkReady();
            await NacosClient.Global.RegisterCurrentNodeAsync();

            try { await Task.Delay(Timeout.Infinite, shutdownToken); }
            catch (OperationCanceledException) { }
        }
        finally
        {
            var sessionService = DiContainer.Global.MustGet<SessionService>();
            await CommonStart.ShutdownCommonAsync(rpcServer, async () =>
            {
                await gameWsServer.StopAsync();
                await sessionService.ShutdownAllSessionsAsync("服务器正在停服维护，请稍后重新登录");
                await gameWsServer.DisposeAsync();
            });
        }
    }
}
