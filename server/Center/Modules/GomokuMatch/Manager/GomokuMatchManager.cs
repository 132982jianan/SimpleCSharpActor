using Center.Modules.GomokuMatch.Actor;
using Center.Modules.GomokuRoomMgr;
using Common.Actor;
using Common.Context;
using Common.Di;
using Common.Modules.Id;
using Common.Nacos;
using Common.Rpc;
using Common.Time;
using Proto;
using Rpc;
using Serilog;

namespace Center.Modules.GomokuMatch.Manager;

/// <summary>五子棋 FIFO 匹配队列与自动选 Room 建房管理器</summary>
public sealed class GomokuMatchManager
{
    [Inject] private GomokuRoomMgrService _roomMgrService = null!;
    [Inject] private IdService _idService = null!;
    [Inject] private Cluster _cluster = null!;

    public async Task<CenterJoinGomokuMatchAnswer> HandleJoinMatchAsync(
        GomokuMatchActor gomokuMatchActor,
        CenterJoinGomokuMatchAsk centerJoinGomokuMatchAsk,
        bool spawning)
    {
        var gomokuMatchActorState = gomokuMatchActor.StateOrInsert(() => new GomokuMatchActorState());
        var playerId = centerJoinGomokuMatchAsk.Brief?.PlayerId ?? 0;
        if (playerId <= 0 || centerJoinGomokuMatchAsk.Brief is null)
        {
            return new CenterJoinGomokuMatchAnswer { Code = ErrorCode.ErrInvalidParam, QueueSize = gomokuMatchActorState.Queue.Count };
        }

        if (gomokuMatchActorState.QueuedPlayerIds.Contains(playerId))
        {
            return new CenterJoinGomokuMatchAnswer { Code = ErrorCode.MatchAlreadyInQueue, QueueSize = gomokuMatchActorState.Queue.Count };
        }

        var playerRoomRoute = await _roomMgrService.QueryPlayerRoomAsync(playerId);
        if (playerRoomRoute is { InRoom: true })
        {
            return new CenterJoinGomokuMatchAnswer { Code = ErrorCode.MatchAlreadyInRoom, QueueSize = gomokuMatchActorState.Queue.Count };
        }

        gomokuMatchActorState.Queue.Add(new MatchQueueEntry
        {
            Brief = centerJoinGomokuMatchAsk.Brief.Clone(),
            GameNodeId = centerJoinGomokuMatchAsk.GameNodeId,
            JoinedAtMillis = GameClock.Global.NowMillis
        });
        gomokuMatchActorState.QueuedPlayerIds.Add(playerId);

        Serilog.Log.Information("玩家加入五子棋匹配队列: pid={Pid}, gameNode={Game}, queueSize={Size}",
            playerId, centerJoinGomokuMatchAsk.GameNodeId, gomokuMatchActorState.Queue.Count);

        await TryPairPlayersAsync(gomokuMatchActorState);

        return new CenterJoinGomokuMatchAnswer
        {
            Code = ErrorCode.ErrOk,
            QueueSize = gomokuMatchActorState.Queue.Count
        };
    }

    public Task<CenterCancelGomokuMatchAnswer> HandleCancelMatchAsync(
        GomokuMatchActor gomokuMatchActor,
        CenterCancelGomokuMatchAsk centerCancelGomokuMatchAsk,
        bool spawning)
    {
        var gomokuMatchActorState = gomokuMatchActor.StateOrInsert(() => new GomokuMatchActorState());
        var removed = RemoveFromQueue(gomokuMatchActorState, centerCancelGomokuMatchAsk.PlayerId);
        return Task.FromResult(new CenterCancelGomokuMatchAnswer
        {
            Code = removed ? ErrorCode.ErrOk : ErrorCode.MatchNotInQueue,
            Removed = removed
        });
    }

    public Task<CenterPlayerOfflineAnswer> HandlePlayerOfflineAsync(
        GomokuMatchActor gomokuMatchActor,
        CenterPlayerOfflineAsk centerPlayerOfflineAsk,
        bool spawning)
    {
        var gomokuMatchActorState = gomokuMatchActor.StateOrInsert(() => new GomokuMatchActorState());
        var removed = RemoveFromQueue(gomokuMatchActorState, centerPlayerOfflineAsk.PlayerId);
        return Task.FromResult(new CenterPlayerOfflineAnswer
        {
            Ok = true,
            RemovedFromGomokuMatch = removed
        });
    }

    public Task<CenterUpdateBriefAnswer> HandleUpdateBriefAsync(
        GomokuMatchActor gomokuMatchActor,
        CenterUpdateBriefAsk centerUpdateBriefAsk,
        bool spawning)
    {
        var gomokuMatchActorState = gomokuMatchActor.StateOrInsert(() => new GomokuMatchActorState());
        if (centerUpdateBriefAsk.Brief is not null)
        {
            var queueEntry = gomokuMatchActorState.Queue.FirstOrDefault(matchQueueEntry => matchQueueEntry.Brief.PlayerId == centerUpdateBriefAsk.Brief.PlayerId);
            if (queueEntry is not null)
            {
                queueEntry.Brief = centerUpdateBriefAsk.Brief.Clone();
            }
        }
        return Task.FromResult(new CenterUpdateBriefAnswer { Ok = true });
    }

    private static bool RemoveFromQueue(GomokuMatchActorState gomokuMatchActorState, long playerId)
    {
        if (!gomokuMatchActorState.QueuedPlayerIds.Remove(playerId)) return false;
        var queueIndex = gomokuMatchActorState.Queue.FindIndex(matchQueueEntry => matchQueueEntry.Brief.PlayerId == playerId);
        if (queueIndex >= 0) gomokuMatchActorState.Queue.RemoveAt(queueIndex);
        Serilog.Log.Information("玩家移出五子棋匹配队列: pid={Pid}, remain={Count}", playerId, gomokuMatchActorState.Queue.Count);
        return true;
    }

    private async Task TryPairPlayersAsync(GomokuMatchActorState gomokuMatchActorState)
    {
        while (gomokuMatchActorState.Queue.Count >= 2)
        {
            var roomNode = NacosServiceDiscovery.Global.ChooseRoundRobin(NodeKind.Room);
            if (roomNode is null)
            {
                Serilog.Log.Warning("匹配配对暂缓：当前无可用 Room 节点");
                return;
            }

            var firstEntry = gomokuMatchActorState.Queue[0];
            var secondEntry = gomokuMatchActorState.Queue[1];
            gomokuMatchActorState.Queue.RemoveRange(0, 2);
            gomokuMatchActorState.QueuedPlayerIds.Remove(firstEntry.Brief.PlayerId);
            gomokuMatchActorState.QueuedPlayerIds.Remove(secondEntry.Brief.PlayerId);

            var roomId = await _idService.NextGomokuRoomIdAsync();
            var isFirstEntryBlack = Random.Shared.Next(2) == 0;
            var blackEntry = isFirstEntryBlack ? firstEntry : secondEntry;
            var whiteEntry = isFirstEntryBlack ? secondEntry : firstEntry;

            var createRoomAsk = new GomokuRoomCreateAsk { RoomId = roomId };
            createRoomAsk.Players.Add(new GomokuRoomPlayerInit
            {
                Brief = blackEntry.Brief.Clone(),
                GameNodeId = blackEntry.GameNodeId,
                Color = (int)GomokuPieceColor.GomokuPieceBlack
            });
            createRoomAsk.Players.Add(new GomokuRoomPlayerInit
            {
                Brief = whiteEntry.Brief.Clone(),
                GameNodeId = whiteEntry.GameNodeId,
                Color = (int)GomokuPieceColor.GomokuPieceWhite
            });

            var createRoomAnswer = await _cluster.CallGomokuRoomAsync(roomNode.NodeId.Id, (roomRpcClient, callOptions) =>
                roomRpcClient.CreateGomokuRoomAsync(createRoomAsk, callOptions));

            if (createRoomAnswer is null || !createRoomAnswer.Ok)
            {
                Serilog.Log.Warning("向 room{RoomNode} 创建五子棋房间 {RoomId} 失败，已将双方放回队首重试: {Msg}",
                    roomNode.NodeId.Id, roomId, createRoomAnswer?.Message ?? "RPC 失败");
                gomokuMatchActorState.Queue.Insert(0, secondEntry);
                gomokuMatchActorState.Queue.Insert(0, firstEntry);
                gomokuMatchActorState.QueuedPlayerIds.Add(firstEntry.Brief.PlayerId);
                gomokuMatchActorState.QueuedPlayerIds.Add(secondEntry.Brief.PlayerId);
                return;
            }

            await _roomMgrService.RegisterRoomAsync(roomId, roomNode.NodeId.Id, [blackEntry.Brief.PlayerId, whiteEntry.Brief.PlayerId]);

            // 异步通知双方 Game 节点绑定房间并推送 GomokuMatchSuccessPush
            _cluster.PostGame(blackEntry.GameNodeId, (gameRpcClient, callOptions) =>
                gameRpcClient.NotifyGomokuMatchSuccessAsync(new GameGomokuMatchSuccessAsk
                {
                    PlayerId = blackEntry.Brief.PlayerId,
                    RoomId = roomId,
                    RoomNodeId = roomNode.NodeId.Id,
                    OpponentId = whiteEntry.Brief.PlayerId,
                    OpponentName = whiteEntry.Brief.Nickname,
                    MyColor = (int)GomokuPieceColor.GomokuPieceBlack
                }, callOptions));

            _cluster.PostGame(whiteEntry.GameNodeId, (gameRpcClient, callOptions) =>
                gameRpcClient.NotifyGomokuMatchSuccessAsync(new GameGomokuMatchSuccessAsk
                {
                    PlayerId = whiteEntry.Brief.PlayerId,
                    RoomId = roomId,
                    RoomNodeId = roomNode.NodeId.Id,
                    OpponentId = blackEntry.Brief.PlayerId,
                    OpponentName = blackEntry.Brief.Nickname,
                    MyColor = (int)GomokuPieceColor.GomokuPieceWhite
                }, callOptions));

            Serilog.Log.Information("五子棋配对成功: roomId={RoomId}, roomNode={Node}, black={Black}, white={White}",
                roomId, roomNode.NodeId.Id, blackEntry.Brief.PlayerId, whiteEntry.Brief.PlayerId);
        }
    }
}
