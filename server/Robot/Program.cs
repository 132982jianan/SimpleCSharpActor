using System.Net.Http.Json;
using System.Text.Json;
using Proto;
using Robot;

// 独立加密 WebSocket 8 大场景端到端验收机器人 CLI
string portalUrl = "http://127.0.0.1:20000";
string insightUrl = "http://127.0.0.1:20900";
string game1WebSocketUrl = "ws://127.0.0.1:20100/ws";
string game2WebSocketUrl = "ws://127.0.0.1:20101/ws";

for (var argumentIndex = 0; argumentIndex < args.Length; argumentIndex++)
{
    if (args[argumentIndex] == "--portal" && argumentIndex + 1 < args.Length)
    {
        portalUrl = args[++argumentIndex].TrimEnd('/');
    }
    else if (args[argumentIndex] == "--insight" && argumentIndex + 1 < args.Length)
    {
        insightUrl = args[++argumentIndex].TrimEnd('/');
    }
    else if (args[argumentIndex] == "--game1-ws" && argumentIndex + 1 < args.Length)
    {
        game1WebSocketUrl = args[++argumentIndex];
    }
    else if (args[argumentIndex] == "--game2-ws" && argumentIndex + 1 < args.Length)
    {
        game2WebSocketUrl = args[++argumentIndex];
    }
}

using var httpClient = new HttpClient { Timeout = TimeSpan.FromSeconds(15) };
var runTimestampTag = DateTimeOffset.UtcNow.ToUnixTimeSeconds();

void AssertTrue(bool condition, string failureMessage)
{
    if (!condition)
    {
        throw new Exception($"[ASSERT FAILED] {failureMessage}");
    }
}

Console.WriteLine("============================================================");
Console.WriteLine("  SimpleCSharpActor 8 大核心场景全链路加密验收 Robot");
Console.WriteLine($"  portal={portalUrl} | insight={insightUrl}");
Console.WriteLine($"  game1={game1WebSocketUrl} | game2={game2WebSocketUrl}");
Console.WriteLine("============================================================");

// ==================== 场景 1: Portal /health 与双 Game 轮询寻址 ====================
Console.WriteLine("\n[1/8] 验收 Portal /health 就绪检查与双 Game 轮询寻址...");
var healthElement = await httpClient.GetFromJsonAsync<JsonElement>($"{portalUrl}/health");
AssertTrue(healthElement.GetProperty("status").GetString() == "UP", "Portal /health status 必须为 UP");
AssertTrue(healthElement.GetProperty("centerCount").GetInt32() >= 1, "centerCount >= 1");
AssertTrue(healthElement.GetProperty("roomCount").GetInt32() >= 2, "roomCount >= 2");
AssertTrue(healthElement.GetProperty("gameCount").GetInt32() >= 2, "gameCount >= 2");

var discoveredPorts = new HashSet<int>();
for (var probeIndex = 0; probeIndex < 4; probeIndex++)
{
    var gameAddressElement = await httpClient.GetFromJsonAsync<JsonElement>($"{portalUrl}/game");
    discoveredPorts.Add(gameAddressElement.GetProperty("port").GetInt32());
}
AssertTrue(discoveredPorts.Count >= 2, $"Portal 轮询应覆盖 2 台 Game 节点，实际 ports={string.Join(",", discoveredPorts)}");
Console.WriteLine($"  [PASS] Portal 就绪，轮询端口集合: {string.Join(", ", discoveredPorts)}");

// ==================== 场景 2: 跨 Game MongoDB 原子账号占位与顶号互踢 ====================
Console.WriteLine("\n[2/8] 验收跨 Game 原子账号占位与顶号互踢...");
var kickAccount = $"robot_kick_{runTimestampTag}";
await using (var firstClient = new EncryptedWsClient())
{
    await firstClient.ConnectAsync(game1WebSocketUrl);
    var (firstLoginResp, _) = await firstClient.LoginFullAsync(kickAccount);
    AssertTrue(firstLoginResp.Code == ErrorCode.ErrOk, "首个客户端首次登录应成功");

    await using (var secondClient = new EncryptedWsClient())
    {
        await secondClient.ConnectAsync(game2WebSocketUrl);
        await secondClient.SendAsync(MsgId.MsgAccountLoginReq, new AccountLoginReq
        {
            LoginType = LoginType.LoginDebug,
            LoginName = kickAccount
        });
        var accountFailPush = await secondClient.ExpectAsync(MsgId.MsgAccountFailPush, AccountFailPush.Parser);
        AssertTrue(accountFailPush.Code == ErrorCode.LoginAlreadyLogin, $"跨服登录应返回 LoginAlreadyLogin，实际={accountFailPush.Code}");
        var accountLogoutPush = await firstClient.ExpectAsync(MsgId.MsgAccountLogoutPush, AccountLogoutPush.Parser);
        AssertTrue(accountLogoutPush.Reason == LogoutReason.LogoutOtherLogin, $"旧连接应收到 LogoutOtherLogin，实际={accountLogoutPush.Reason}");
    }

    // 踢出完成后再次登录 game2 应成功
    await using var thirdClient = new EncryptedWsClient();
    await thirdClient.ConnectAsync(game2WebSocketUrl);
    var (thirdLoginResp, _) = await thirdClient.LoginFullAsync(kickAccount);
    AssertTrue(thirdLoginResp.Code == ErrorCode.ErrOk && thirdLoginResp.Player.PlayerId == firstLoginResp.Player.PlayerId, "被踢后新设备重登应成功且角色 ID 一致");
}
Console.WriteLine("  [PASS] 跨 Game 原子占位与互踢链路通过");

// ==================== 场景 3: 商城每日免费领豆、限购校验与模拟购豆 ====================
Console.WriteLine("\n[3/8] 验收商城每日免费领豆、上海逻辑日限购校验与模拟购豆...");
var shopAccount = $"robot_shop_{runTimestampTag}";
await using (var shopClient = new EncryptedWsClient())
{
    await shopClient.ConnectAsync(game1WebSocketUrl);
    var (shopLoginResp, _) = await shopClient.LoginFullAsync(shopAccount);
    var initialBeans = shopLoginResp.Player.Beans;

    await shopClient.SendAsync(MsgId.MsgShopListReq, new ShopListReq());
    var shopListResp = await shopClient.ExpectAsync(MsgId.MsgShopListResp, ShopListResp.Parser);
    AssertTrue(shopListResp.Code == ErrorCode.ErrOk && shopListResp.Shelf.Items.Count >= 2, "商城货架应至少有 2 个商品");

    var freeShopItem = shopListResp.Shelf.Items.First(shopItem => shopItem.PriceFen == 0);
    await shopClient.SendAsync(MsgId.MsgShopBuyReq, new ShopBuyReq
    {
        ShopId = freeShopItem.ShopId,
        Day = shopListResp.Shelf.Day,
        Purchased = freeShopItem.Purchased,
        PriceFen = freeShopItem.PriceFen,
        Beans = freeShopItem.Beans
    });
    var buyFreeResp = await shopClient.ExpectAsync(MsgId.MsgShopBuyResp, ShopBuyResp.Parser);
    AssertTrue(buyFreeResp.Code == ErrorCode.ErrOk && buyFreeResp.AddedBeans == freeShopItem.Beans, "免费领豆应成功到账");

    // 再次免费领取应命中每日限购 ShopDailyLimit
    var updatedFreeItem = buyFreeResp.Shelf.Items.First(shopItem => shopItem.ShopId == freeShopItem.ShopId);
    await shopClient.SendAsync(MsgId.MsgShopBuyReq, new ShopBuyReq
    {
        ShopId = updatedFreeItem.ShopId,
        Day = buyFreeResp.Shelf.Day,
        Purchased = updatedFreeItem.Purchased,
        PriceFen = updatedFreeItem.PriceFen,
        Beans = updatedFreeItem.Beans
    });
    var buyLimitResp = await shopClient.ExpectAsync(MsgId.MsgShopBuyResp, ShopBuyResp.Parser);
    AssertTrue(buyLimitResp.Code == ErrorCode.ShopDailyLimit, $"重复免费领豆应返回 ShopDailyLimit，实际={buyLimitResp.Code}");

    // 模拟购豆
    var paidShopItem = buyLimitResp.Shelf.Items.First(shopItem => shopItem.PriceFen > 0);
    await shopClient.SendAsync(MsgId.MsgShopBuyReq, new ShopBuyReq
    {
        ShopId = paidShopItem.ShopId,
        Day = buyLimitResp.Shelf.Day,
        Purchased = paidShopItem.Purchased,
        PriceFen = paidShopItem.PriceFen,
        Beans = paidShopItem.Beans
    });
    var buyPaidResp = await shopClient.ExpectAsync(MsgId.MsgShopBuyResp, ShopBuyResp.Parser);
    AssertTrue(buyPaidResp.Code == ErrorCode.ErrOk && buyPaidResp.AddedBeans == paidShopItem.Beans, "模拟购豆应成功");
    Console.WriteLine($"  [PASS] 商城验证通过 (init={initialBeans}, free=+{freeShopItem.Beans}, paid=+{paidShopItem.Beans})");
}

// ==================== 场景 4: 匹配预扣 50 豆与取消匹配全额退豆 ====================
Console.WriteLine("\n[4/8] 验收匹配预扣 50 豆与取消匹配全额退豆...");
var cancelAccount = $"robot_cancel_{runTimestampTag}";
await using (var cancelClient = new EncryptedWsClient())
{
    await cancelClient.ConnectAsync(game1WebSocketUrl);
    var (cancelLoginResp, _) = await cancelClient.LoginFullAsync(cancelAccount);
    var beansBeforeMatch = cancelLoginResp.Player.Beans;

    await cancelClient.SendAsync(MsgId.MsgGomokuMatchStartReq, new GomokuMatchStartReq());
    var matchStartResp = await cancelClient.ExpectAsync(MsgId.MsgGomokuMatchStartResp, GomokuMatchStartResp.Parser);
    AssertTrue(matchStartResp.Code == ErrorCode.ErrOk && matchStartResp.RemainBeans == beansBeforeMatch - 50,
        $"匹配入队应预扣 50 豆，before={beansBeforeMatch}, after={matchStartResp.RemainBeans}");

    await cancelClient.SendAsync(MsgId.MsgGomokuMatchCancelReq, new GomokuMatchCancelReq());
    var matchCancelResp = await cancelClient.ExpectAsync(MsgId.MsgGomokuMatchCancelResp, GomokuMatchCancelResp.Parser);
    AssertTrue(matchCancelResp.Code == ErrorCode.ErrOk && matchCancelResp.RemainBeans == beansBeforeMatch,
        $"取消匹配应全额退豆，before={beansBeforeMatch}, after={matchCancelResp.RemainBeans}");
}
Console.WriteLine("  [PASS] 匹配预扣与取消全额退豆守恒验证通过");

// ==================== 场景 5: 跨 Game 匹配、房聊、跨 Game 重连、求和拒绝、五子连珠终局 ====================
Console.WriteLine("\n[5/8] 验收跨 Game 双人匹配、房聊、跨 Game 重连恢复、求和拒绝与五子连珠终局...");
var playerAAccount = $"robot_p1_{runTimestampTag}";
var playerBAccount = $"robot_p2_{runTimestampTag}";
long replayIdToVerify = 0;

var playerAClient = new EncryptedWsClient();
var playerBClient = new EncryptedWsClient();
try
{
    await playerAClient.ConnectAsync(game1WebSocketUrl);
    await playerBClient.ConnectAsync(game2WebSocketUrl);

    _ = await playerAClient.LoginFullAsync(playerAAccount);
    _ = await playerBClient.LoginFullAsync(playerBAccount);

    await playerAClient.SendAsync(MsgId.MsgGomokuMatchStartReq, new GomokuMatchStartReq());
    AssertTrue((await playerAClient.ExpectAsync(MsgId.MsgGomokuMatchStartResp, GomokuMatchStartResp.Parser)).Code == ErrorCode.ErrOk, "A 入队失败");

    await playerBClient.SendAsync(MsgId.MsgGomokuMatchStartReq, new GomokuMatchStartReq());
    AssertTrue((await playerBClient.ExpectAsync(MsgId.MsgGomokuMatchStartResp, GomokuMatchStartResp.Parser)).Code == ErrorCode.ErrOk, "B 入队失败");

    var playerAMatchSuccessPush = await playerAClient.ExpectAsync(MsgId.MsgGomokuMatchSuccessPush, GomokuMatchSuccessPush.Parser);
    var playerBMatchSuccessPush = await playerBClient.ExpectAsync(MsgId.MsgGomokuMatchSuccessPush, GomokuMatchSuccessPush.Parser);
    AssertTrue(playerAMatchSuccessPush.RoomId == playerBMatchSuccessPush.RoomId && playerAMatchSuccessPush.RoomId > 0, "双方应进入同一五子棋房间");

    _ = await playerAClient.ExpectAsync(MsgId.MsgGomokuRoomSnapshotPush, GomokuRoomSnapshotPush.Parser);
    _ = await playerBClient.ExpectAsync(MsgId.MsgGomokuRoomSnapshotPush, GomokuRoomSnapshotPush.Parser);

    var blackClient = playerAMatchSuccessPush.MyColor == (int)GomokuPieceColor.GomokuPieceBlack ? playerAClient : playerBClient;
    var whiteClient = playerAMatchSuccessPush.MyColor == (int)GomokuPieceColor.GomokuPieceBlack ? playerBClient : playerAClient;
    var blackAccount = playerAMatchSuccessPush.MyColor == (int)GomokuPieceColor.GomokuPieceBlack ? playerAAccount : playerBAccount;
    var blackReconnectWebSocketUrl = playerAMatchSuccessPush.MyColor == (int)GomokuPieceColor.GomokuPieceBlack ? game2WebSocketUrl : game1WebSocketUrl; // 刻意切到另一台 Game 重连!

    // 房间聊天
    await blackClient.SendAsync(MsgId.MsgChatSendReq, new ChatSendReq { Channel = ChatChannel.ChatRoom, Content = "请多指教！" });
    AssertTrue((await blackClient.ExpectAsync(MsgId.MsgChatSendResp, ChatSendResp.Parser)).Code == ErrorCode.ErrOk, "房聊发送失败");
    var whiteChatMessagePush = await whiteClient.ExpectAsync(MsgId.MsgChatMessagePush, ChatMessagePush.Parser);
    AssertTrue(whiteChatMessagePush.Message.Content == "请多指教！", "对手应收到房间聊天广播");

    // 落前两手
    await blackClient.SendAsync(MsgId.MsgGomokuMoveReq, new GomokuMoveReq { X = 7, Y = 7 });
    AssertTrue((await blackClient.ExpectAsync(MsgId.MsgGomokuMoveResp, GomokuMoveResp.Parser)).Code == ErrorCode.ErrOk, "黑1失败");
    _ = await whiteClient.ExpectAsync(MsgId.MsgGomokuMovePush, GomokuMovePush.Parser);

    await whiteClient.SendAsync(MsgId.MsgGomokuMoveReq, new GomokuMoveReq { X = 7, Y = 8 });
    AssertTrue((await whiteClient.ExpectAsync(MsgId.MsgGomokuMoveResp, GomokuMoveResp.Parser)).Code == ErrorCode.ErrOk, "白1失败");
    _ = await blackClient.ExpectAsync(MsgId.MsgGomokuMovePush, GomokuMovePush.Parser);

    // 黑方断线 -> 白方收到离线状态推送（不判负）-> 黑方切到另一台 Game 无感重连恢复棋盘与房聊
    await blackClient.DisposeAsync();
    var offlinePlayerStatusPush = await whiteClient.ExpectAsync(MsgId.MsgGomokuPlayerStatusPush, GomokuPlayerStatusPush.Parser);
    AssertTrue(!offlinePlayerStatusPush.Online, "对手断线应收到 online=false 状态推送");

    blackClient = new EncryptedWsClient();
    await blackClient.ConnectAsync(blackReconnectWebSocketUrl);
    var (_, reconnectFinishPush) = await blackClient.LoginFullAsync(blackAccount);
    AssertTrue(reconnectFinishPush.InRoom && reconnectFinishPush.RoomId == playerAMatchSuccessPush.RoomId, "跨 Game 重连应自动识别未结束房间");

    var reconnectRoomSnapshotPush = await blackClient.ExpectAsync(MsgId.MsgGomokuRoomSnapshotPush, GomokuRoomSnapshotPush.Parser);
    AssertTrue(reconnectRoomSnapshotPush.TotalSteps == 2 && reconnectRoomSnapshotPush.RecentChats.Count == 1, $"重连快照应还原 2 步棋与 1 条房聊，实际 steps={reconnectRoomSnapshotPush.TotalSteps}, chats={reconnectRoomSnapshotPush.RecentChats.Count}");
    var onlinePlayerStatusPush = await whiteClient.ExpectAsync(MsgId.MsgGomokuPlayerStatusPush, GomokuPlayerStatusPush.Parser);
    AssertTrue(onlinePlayerStatusPush.Online, "重连后对手应收到 online=true 状态推送");

    // 求和并拒绝
    await blackClient.SendAsync(MsgId.MsgGomokuDrawOfferReq, new GomokuDrawOfferReq());
    AssertTrue((await blackClient.ExpectAsync(MsgId.MsgGomokuDrawOfferResp, GomokuDrawOfferResp.Parser)).Code == ErrorCode.ErrOk, "发起求和失败");
    _ = await whiteClient.ExpectAsync(MsgId.MsgGomokuDrawOfferPush, GomokuDrawOfferPush.Parser);

    await whiteClient.SendAsync(MsgId.MsgGomokuDrawRespondReq, new GomokuDrawRespondReq { Accept = false });
    AssertTrue((await whiteClient.ExpectAsync(MsgId.MsgGomokuDrawRespondResp, GomokuDrawRespondResp.Parser)).Code == ErrorCode.ErrOk, "拒绝求和失败");
    var drawResultPush = await blackClient.ExpectAsync(MsgId.MsgGomokuDrawResultPush, GomokuDrawResultPush.Parser);
    AssertTrue(!drawResultPush.Accepted, "求和结果应为拒绝");

    // 黑方横向连下 (8,7) (9,7) (10,7) (11,7) 五子连珠获胜
    for (var moveStepIndex = 0; moveStepIndex < 4; moveStepIndex++)
    {
        var blackMoveX = 8 + moveStepIndex;
        await blackClient.SendAsync(MsgId.MsgGomokuMoveReq, new GomokuMoveReq { X = blackMoveX, Y = 7 });
        AssertTrue((await blackClient.ExpectAsync(MsgId.MsgGomokuMoveResp, GomokuMoveResp.Parser)).Code == ErrorCode.ErrOk, $"黑落子 ({blackMoveX},7) 失败");
        _ = await whiteClient.ExpectAsync(MsgId.MsgGomokuMovePush, GomokuMovePush.Parser);

        if (moveStepIndex < 3)
        {
            var whiteMoveX = 8 + moveStepIndex;
            await whiteClient.SendAsync(MsgId.MsgGomokuMoveReq, new GomokuMoveReq { X = whiteMoveX, Y = 8 });
            AssertTrue((await whiteClient.ExpectAsync(MsgId.MsgGomokuMoveResp, GomokuMoveResp.Parser)).Code == ErrorCode.ErrOk, $"白落子 ({whiteMoveX},8) 失败");
            _ = await blackClient.ExpectAsync(MsgId.MsgGomokuMovePush, GomokuMovePush.Parser);
        }
    }

    var blackGameOverPush = await blackClient.ExpectAsync(MsgId.MsgGomokuGameOverPush, GomokuGameOverPush.Parser);
    var whiteGameOverPush = await whiteClient.ExpectAsync(MsgId.MsgGomokuGameOverPush, GomokuGameOverPush.Parser);
    AssertTrue(blackGameOverPush.Reason == GomokuGameOverReason.GomokuGameOverFiveInRow && blackGameOverPush.WinnerColor == GomokuPieceColor.GomokuPieceBlack, "黑方应五子连珠胜出");
    AssertTrue(whiteGameOverPush.WinnerColor == GomokuPieceColor.GomokuPieceBlack, "白方也应收到终局结算推送");
    Console.WriteLine($"  [PASS] 跨 Game 对局、房聊、跨服重连、求和拒绝与五子连珠终局结算全部通过 (roomId={playerAMatchSuccessPush.RoomId})");

    // ==================== 场景 6: 双维度排行榜校验 ====================
    Console.WriteLine("\n[6/8] 验收 Redis ZSet 竞技积分榜与欢乐豆榜...");
    await blackClient.SendAsync(MsgId.MsgRankListReq, new RankListReq { RankType = RankType.RankScore, TopN = 20 });
    var scoreRankListResp = await blackClient.ExpectAsync(MsgId.MsgRankListResp, RankListResp.Parser);
    AssertTrue(scoreRankListResp.Code == ErrorCode.ErrOk && scoreRankListResp.MyScore == 1010 && scoreRankListResp.MyRank > 0,
        $"胜者积分榜应为 1010 且已上榜，实际 score={scoreRankListResp.MyScore}, rank={scoreRankListResp.MyRank}");

    await blackClient.SendAsync(MsgId.MsgRankListReq, new RankListReq { RankType = RankType.RankBeans, TopN = 20 });
    var beansRankListResp = await blackClient.ExpectAsync(MsgId.MsgRankListResp, RankListResp.Parser);
    AssertTrue(beansRankListResp.Code == ErrorCode.ErrOk && beansRankListResp.MyRank > 0, "豆子榜应正常返回并包含自身排名");
    Console.WriteLine($"  [PASS] 积分榜 (myScore={scoreRankListResp.MyScore}, myRank={scoreRankListResp.MyRank}) & 豆子榜 (myBeans={beansRankListResp.MyScore}, myRank={beansRankListResp.MyRank}) 校验通过");

    // ==================== 场景 7: 72 逻辑小时棋谱列表与逐手回放 ====================
    Console.WriteLine("\n[7/8] 验收 72 逻辑小时历史棋谱列表与完整逐手回放...");
    await blackClient.SendAsync(MsgId.MsgGomokuReplayListReq, new GomokuReplayListReq());
    var replayListResp = await blackClient.ExpectAsync(MsgId.MsgGomokuReplayListResp, GomokuReplayListResp.Parser);
    AssertTrue(replayListResp.Code == ErrorCode.ErrOk && replayListResp.Games.Count >= 1, "历史棋谱列表应至少包含刚结束的对局");
    replayIdToVerify = replayListResp.Games[0].ReplayId;

    await blackClient.SendAsync(MsgId.MsgGomokuReplayPlayReq, new GomokuReplayPlayReq { ReplayId = replayIdToVerify });
    var replayPlayResp = await blackClient.ExpectAsync(MsgId.MsgGomokuReplayPlayResp, GomokuReplayPlayResp.Parser);
    AssertTrue(replayPlayResp.Code == ErrorCode.ErrOk && replayPlayResp.Actions.Count == 11,
        $"棋谱应包含 9 手落子 + 2 步求和/拒绝共 11 步动作，实际={replayPlayResp.Actions.Count}");
    Console.WriteLine($"  [PASS] 72h 棋谱回放验证通过 (replayId={replayIdToVerify}, actions={replayPlayResp.Actions.Count})");

    // ==================== 场景 8: Insight 7 节点巡检、Luban 热重载、时钟快进 73h 过期与重置防复活 ====================
    Console.WriteLine("\n[8/8] 验收 Insight 7 节点巡检、Luban 热重载、逻辑时钟快进 73h 过期与重置清零防复活...");
    var clusterNodesElement = await httpClient.GetFromJsonAsync<JsonElement>($"{insightUrl}/api/cluster/nodes");
    AssertTrue(clusterNodesElement.GetArrayLength() >= 7, $"全集群节点应至少 7 个，实际={clusterNodesElement.GetArrayLength()}");
    foreach (var nodeElement in clusterNodesElement.EnumerateArray())
    {
        AssertTrue(nodeElement.GetProperty("reachable").GetBoolean(), $"节点 {nodeElement.GetProperty("processName").GetString()} 必须可达");
    }

    var reloadHttpResponse = await httpClient.PostAsync($"{insightUrl}/api/config/reload", null);
    reloadHttpResponse.EnsureSuccessStatusCode();
    var reloadResultsElement = await reloadHttpResponse.Content.ReadFromJsonAsync<JsonElement>();
    AssertTrue(reloadResultsElement.GetArrayLength() >= 7, "热重载结果应覆盖全部 7 节点");
    foreach (var reloadElement in reloadResultsElement.EnumerateArray())
    {
        AssertTrue(reloadElement.GetProperty("ok").GetBoolean(), $"节点 {reloadElement.GetProperty("nodeKind").GetString()}{reloadElement.GetProperty("nodeId").GetInt32()} 热重载必须成功");
    }

    // 快进 73 小时 -> 校验棋谱已逻辑过期
    var advanceTimeHttpResponse = await httpClient.PostAsJsonAsync($"{insightUrl}/api/game-time/update", new { operation = "ADD_HOURS", deltaHours = 73 });
    advanceTimeHttpResponse.EnsureSuccessStatusCode();
    var advanceTimeElement = await advanceTimeHttpResponse.Content.ReadFromJsonAsync<JsonElement>();
    AssertTrue(advanceTimeElement.GetProperty("ok").GetBoolean(), "逻辑时钟快进 73h 应成功");

    await blackClient.SendAsync(MsgId.MsgGomokuReplayPlayReq, new GomokuReplayPlayReq { ReplayId = replayIdToVerify });
    var expiredReplayPlayResp = await blackClient.ExpectAsync(MsgId.MsgGomokuReplayPlayResp, GomokuReplayPlayResp.Parser);
    AssertTrue(expiredReplayPlayResp.Code == ErrorCode.GomokuReplayUnavailable, $"快进 73h 后棋谱应过期不可用，实际={expiredReplayPlayResp.Code}");

    // 重置归零 -> 应先物理删除过期棋谱，归零后棋谱不得复活
    var resetTimeHttpResponse = await httpClient.PostAsync($"{insightUrl}/api/game-time/reset", null);
    resetTimeHttpResponse.EnsureSuccessStatusCode();
    var resetTimeElement = await resetTimeHttpResponse.Content.ReadFromJsonAsync<JsonElement>();
    AssertTrue(resetTimeElement.GetProperty("ok").GetBoolean() && resetTimeElement.GetProperty("cleanedExpiredReplays").GetInt64() >= 1,
        "重置时钟归零前必须触发 Center 清理至少 1 条过期棋谱");

    await blackClient.SendAsync(MsgId.MsgGomokuReplayPlayReq, new GomokuReplayPlayReq { ReplayId = replayIdToVerify });
    var afterResetReplayPlayResp = await blackClient.ExpectAsync(MsgId.MsgGomokuReplayPlayResp, GomokuReplayPlayResp.Parser);
    AssertTrue(afterResetReplayPlayResp.Code == ErrorCode.GomokuReplayUnavailable, $"时钟重置后过期棋谱严禁复活，实际={afterResetReplayPlayResp.Code}");

    Console.WriteLine("  [PASS] Insight 7 节点巡检、Luban 热重载、73h 过期与重置防复活全部通过");

    await blackClient.DisposeAsync();
    await whiteClient.DisposeAsync();
}
finally
{
    await playerAClient.DisposeAsync();
    await playerBClient.DisposeAsync();
}

Console.WriteLine("\n============================================================");
Console.WriteLine("  ALL 8 E2E SCENARIOS PASSED!");
Console.WriteLine("============================================================");
