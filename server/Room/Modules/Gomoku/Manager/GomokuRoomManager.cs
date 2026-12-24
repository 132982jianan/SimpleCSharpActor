using Common.Actor;
using Common.Db;
using Common.Db.Model;
using Common.Di;
using Common.Modules.Id;
using Common.Modules.Rank;
using Common.Modules.Room;
using Common.Mongo;
using Common.Proto;
using Common.Rpc;
using Common.Time;
using Google.Protobuf;
using MongoDB.Driver;
using Proto;
using Room.Modules.Gomoku.Actor;
using Room.Modules.Gomoku.Model;
using Rpc;
using Serilog;

namespace Room.Modules.Gomoku.Manager;

/// <summary>纯内存五子棋房间对局状态机、房聊缓存、跨服重连恢复、72h 棋谱归档与终局结算管理器</summary>
public sealed class GomokuRoomManager
{
    [Inject] private GomokuRoomProtoManager _protoManager = null!;
    [Inject] private RoomConfigModule _roomConfigModule = null!;
    [Inject] private RankConfigModule _rankConfigModule = null!;
    [Inject] private RankRedisManager _rankRedisManager = null!;
    [Inject] private IdService _idService = null!;
    [Inject] private Cluster _cluster = null!;

    public async Task<GomokuRoomCreateAnswer> HandleCreateRoomAsync(
        GomokuRoomActor gomokuRoomActor,
        GomokuRoomCreateAsk gomokuRoomCreateAsk)
    {
        if (gomokuRoomCreateAsk.Players.Count != 2)
        {
            gomokuRoomActor.Close();
            return new GomokuRoomCreateAnswer { Ok = false, Message = "五子棋房间必须包含 2 名玩家" };
        }

        var roomConfig = _roomConfigModule.Current;
        var replayId = await _idService.NextGomokuReplayIdAsync();
        var seatStates = gomokuRoomCreateAsk.Players.Select(playerInit => new GomokuSeatState
        {
            Brief = playerInit.Brief.Clone(),
            GameNodeId = playerInit.GameNodeId,
            Color = (GomokuPieceColor)playerInit.Color,
            Online = true
        }).OrderBy(seatState => (int)seatState.Color).ToList();

        var gomokuRoomActorState = new GomokuRoomActorState
        {
            RoomId = gomokuRoomCreateAsk.RoomId,
            ReplayId = replayId,
            Board = new GomokuBoard(roomConfig.BoardSize),
            Players = seatStates,
            CurrentTurn = GomokuPieceColor.GomokuPieceBlack
        };
        gomokuRoomActor.SetState(gomokuRoomActorState);

        // 建房后立即给双方推送全量初始棋盘快照
        var snapshotPush = _protoManager.BuildSnapshotPush(gomokuRoomActorState);
        foreach (var seatState in gomokuRoomActorState.Players)
        {
            PushToSeat(seatState, snapshotPush);
        }

        Serilog.Log.Information("五子棋房间创建成功: roomId={RoomId}, replayId={ReplayId}, black={Black}, white={White}",
            gomokuRoomActorState.RoomId, gomokuRoomActorState.ReplayId, seatStates[0].PlayerId, seatStates[1].PlayerId);
        return new GomokuRoomCreateAnswer { Ok = true, Message = "OK" };
    }

    public Task<GomokuRoomPlayerReconnectAnswer> HandlePlayerReconnectAsync(
        GomokuRoomActor gomokuRoomActor,
        GomokuRoomPlayerReconnectAsk gomokuRoomPlayerReconnectAsk)
    {
        var gomokuRoomActorState = gomokuRoomActor.State;
        if (gomokuRoomActorState is null || gomokuRoomActorState.Finished)
        {
            return Task.FromResult(new GomokuRoomPlayerReconnectAnswer { Ok = false, Code = ErrorCode.GomokuRoomNotFound });
        }

        var seatState = gomokuRoomActorState.FindPlayer(gomokuRoomPlayerReconnectAsk.PlayerId);
        if (seatState is null)
        {
            return Task.FromResult(new GomokuRoomPlayerReconnectAnswer { Ok = false, Code = ErrorCode.GomokuRoomNotFound });
        }

        seatState.GameNodeId = gomokuRoomPlayerReconnectAsk.NewGameNodeId;
        if (gomokuRoomPlayerReconnectAsk.LatestBrief is not null)
        {
            seatState.Brief = gomokuRoomPlayerReconnectAsk.LatestBrief.Clone();
        }
        seatState.Online = true;

        // 重连者接收全量快照（棋盘 + 待回应求和 + 近 50 条房聊），对手接收在线状态变更
        PushToSeat(seatState, _protoManager.BuildSnapshotPush(gomokuRoomActorState));
        if (gomokuRoomActorState.FindOpponent(gomokuRoomPlayerReconnectAsk.PlayerId) is { Online: true } opponentSeatState)
        {
            PushToSeat(opponentSeatState, _protoManager.BuildPlayerStatusPush(gomokuRoomActorState.RoomId, seatState.PlayerId, true));
        }

        Serilog.Log.Information("玩家重连五子棋房间: roomId={RoomId}, pid={Pid}, newGameNode={Game}",
            gomokuRoomActorState.RoomId, gomokuRoomPlayerReconnectAsk.PlayerId, gomokuRoomPlayerReconnectAsk.NewGameNodeId);
        return Task.FromResult(new GomokuRoomPlayerReconnectAnswer { Ok = true, Code = ErrorCode.ErrOk });
    }

    public Task<GomokuRoomPlayerOfflineAnswer> HandlePlayerOfflineAsync(
        GomokuRoomActor gomokuRoomActor,
        GomokuRoomPlayerOfflineAsk gomokuRoomPlayerOfflineAsk)
    {
        var gomokuRoomActorState = gomokuRoomActor.State;
        if (gomokuRoomActorState is null || gomokuRoomActorState.Finished)
        {
            return Task.FromResult(new GomokuRoomPlayerOfflineAnswer { Ok = false, Code = ErrorCode.GomokuRoomNotFound });
        }

        var seatState = gomokuRoomActorState.FindPlayer(gomokuRoomPlayerOfflineAsk.PlayerId);
        if (seatState is null)
        {
            return Task.FromResult(new GomokuRoomPlayerOfflineAnswer { Ok = false, Code = ErrorCode.GomokuRoomNotFound });
        }

        // 断线不判负、不毁房，仅标记离线并通知对手
        seatState.Online = false;
        if (gomokuRoomActorState.FindOpponent(gomokuRoomPlayerOfflineAsk.PlayerId) is { Online: true } opponentSeatState)
        {
            PushToSeat(opponentSeatState, _protoManager.BuildPlayerStatusPush(gomokuRoomActorState.RoomId, seatState.PlayerId, false));
        }
        return Task.FromResult(new GomokuRoomPlayerOfflineAnswer { Ok = true, Code = ErrorCode.ErrOk });
    }

    public async Task<GomokuRoomMoveAnswer> HandleMoveAsync(
        GomokuRoomActor gomokuRoomActor,
        GomokuRoomMoveAsk gomokuRoomMoveAsk)
    {
        var gomokuRoomActorState = gomokuRoomActor.State;
        if (gomokuRoomActorState is null)
        {
            return new GomokuRoomMoveAnswer { Response = new GomokuMoveResp { Code = ErrorCode.GomokuRoomNotFound } };
        }
        if (gomokuRoomActorState.Finished)
        {
            return new GomokuRoomMoveAnswer { Response = new GomokuMoveResp { Code = ErrorCode.GomokuAlreadyFinished } };
        }

        var seatState = gomokuRoomActorState.FindPlayer(gomokuRoomMoveAsk.PlayerId);
        if (seatState is null)
        {
            return new GomokuRoomMoveAnswer { Response = new GomokuMoveResp { Code = ErrorCode.GomokuRoomNotFound } };
        }
        if (seatState.Color != gomokuRoomActorState.CurrentTurn)
        {
            return new GomokuRoomMoveAnswer { Response = new GomokuMoveResp { Code = ErrorCode.GomokuNotYourTurn } };
        }

        var x = gomokuRoomMoveAsk.Request?.X ?? -1;
        var y = gomokuRoomMoveAsk.Request?.Y ?? -1;
        if (!gomokuRoomActorState.Board.IsInBounds(x, y))
        {
            return new GomokuRoomMoveAnswer { Response = new GomokuMoveResp { Code = ErrorCode.GomokuOutOfBounds } };
        }
        if (!gomokuRoomActorState.Board.IsEmpty(x, y))
        {
            return new GomokuRoomMoveAnswer { Response = new GomokuMoveResp { Code = ErrorCode.GomokuCellOccupied } };
        }

        var isWin = gomokuRoomActorState.Board.PlaceAndCheckWin(x, y, seatState.Color);
        gomokuRoomActorState.PendingDrawOfferBy = 0;

        var moveRecord = new GomokuMoveRecord
        {
            Step = gomokuRoomActorState.Board.MoveCount,
            X = x,
            Y = y,
            Color = seatState.Color,
            PlayerId = seatState.PlayerId,
            Timestamp = GameClock.Global.NowMillis
        };
        gomokuRoomActorState.LastMove = moveRecord;
        gomokuRoomActorState.ReplayActions.Add(new GomokuReplayActionDoc
        {
            Kind = (int)GomokuReplayActionKind.GomokuReplayMove,
            Color = (int)seatState.Color,
            X = x,
            Y = y
        });

        var nextTurn = seatState.Color == GomokuPieceColor.GomokuPieceBlack
            ? GomokuPieceColor.GomokuPieceWhite
            : GomokuPieceColor.GomokuPieceBlack;
        gomokuRoomActorState.CurrentTurn = nextTurn;

        var movePush = _protoManager.BuildMovePush(gomokuRoomActorState.RoomId, moveRecord, nextTurn);
        BroadcastOnlineSeats(gomokuRoomActorState, movePush);

        if (isWin)
        {
            await FinishGameAsync(gomokuRoomActor, gomokuRoomActorState, seatState.Color, seatState.PlayerId, GomokuGameOverReason.GomokuGameOverFiveInRow);
        }
        else if (gomokuRoomActorState.Board.IsFull)
        {
            await FinishGameAsync(gomokuRoomActor, gomokuRoomActorState, GomokuPieceColor.GomokuPieceNone, 0, GomokuGameOverReason.GomokuGameOverBoardFull);
        }

        return new GomokuRoomMoveAnswer { Response = new GomokuMoveResp { Code = ErrorCode.ErrOk } };
    }

    public async Task<GomokuRoomResignAnswer> HandleResignAsync(
        GomokuRoomActor gomokuRoomActor,
        GomokuRoomResignAsk gomokuRoomResignAsk)
    {
        var gomokuRoomActorState = gomokuRoomActor.State;
        if (gomokuRoomActorState is null)
            return new GomokuRoomResignAnswer { Response = new GomokuResignResp { Code = ErrorCode.GomokuRoomNotFound } };
        if (gomokuRoomActorState.Finished)
            return new GomokuRoomResignAnswer { Response = new GomokuResignResp { Code = ErrorCode.GomokuAlreadyFinished } };

        var seatState = gomokuRoomActorState.FindPlayer(gomokuRoomResignAsk.PlayerId);
        var opponentSeatState = gomokuRoomActorState.FindOpponent(gomokuRoomResignAsk.PlayerId);
        if (seatState is null || opponentSeatState is null)
            return new GomokuRoomResignAnswer { Response = new GomokuResignResp { Code = ErrorCode.GomokuRoomNotFound } };

        gomokuRoomActorState.ReplayActions.Add(new GomokuReplayActionDoc
        {
            Kind = (int)GomokuReplayActionKind.GomokuReplayResign,
            Color = (int)seatState.Color
        });

        await FinishGameAsync(gomokuRoomActor, gomokuRoomActorState, opponentSeatState.Color, opponentSeatState.PlayerId, GomokuGameOverReason.GomokuGameOverResign);
        return new GomokuRoomResignAnswer { Response = new GomokuResignResp { Code = ErrorCode.ErrOk } };
    }

    public Task<GomokuRoomDrawOfferAnswer> HandleDrawOfferAsync(
        GomokuRoomActor gomokuRoomActor,
        GomokuRoomDrawOfferAsk gomokuRoomDrawOfferAsk)
    {
        var gomokuRoomActorState = gomokuRoomActor.State;
        if (gomokuRoomActorState is null)
            return Task.FromResult(new GomokuRoomDrawOfferAnswer { Response = new GomokuDrawOfferResp { Code = ErrorCode.GomokuRoomNotFound } });
        if (gomokuRoomActorState.Finished)
            return Task.FromResult(new GomokuRoomDrawOfferAnswer { Response = new GomokuDrawOfferResp { Code = ErrorCode.GomokuAlreadyFinished } });

        var seatState = gomokuRoomActorState.FindPlayer(gomokuRoomDrawOfferAsk.PlayerId);
        var opponentSeatState = gomokuRoomActorState.FindOpponent(gomokuRoomDrawOfferAsk.PlayerId);
        if (seatState is null || opponentSeatState is null)
            return Task.FromResult(new GomokuRoomDrawOfferAnswer { Response = new GomokuDrawOfferResp { Code = ErrorCode.GomokuRoomNotFound } });
        if (gomokuRoomActorState.PendingDrawOfferBy != 0)
            return Task.FromResult(new GomokuRoomDrawOfferAnswer { Response = new GomokuDrawOfferResp { Code = ErrorCode.GomokuDrawAlreadyPending } });

        gomokuRoomActorState.PendingDrawOfferBy = seatState.PlayerId;
        gomokuRoomActorState.ReplayActions.Add(new GomokuReplayActionDoc
        {
            Kind = (int)GomokuReplayActionKind.GomokuReplayOfferDraw,
            Color = (int)seatState.Color
        });

        if (opponentSeatState.Online)
        {
            PushToSeat(opponentSeatState, _protoManager.BuildDrawOfferPush(gomokuRoomActorState.RoomId, seatState));
        }

        return Task.FromResult(new GomokuRoomDrawOfferAnswer { Response = new GomokuDrawOfferResp { Code = ErrorCode.ErrOk } });
    }

    public async Task<GomokuRoomDrawRespondAnswer> HandleDrawRespondAsync(
        GomokuRoomActor gomokuRoomActor,
        GomokuRoomDrawRespondAsk gomokuRoomDrawRespondAsk)
    {
        var gomokuRoomActorState = gomokuRoomActor.State;
        if (gomokuRoomActorState is null)
            return new GomokuRoomDrawRespondAnswer { Response = new GomokuDrawRespondResp { Code = ErrorCode.GomokuRoomNotFound } };
        if (gomokuRoomActorState.Finished)
            return new GomokuRoomDrawRespondAnswer { Response = new GomokuDrawRespondResp { Code = ErrorCode.GomokuAlreadyFinished } };

        var seatState = gomokuRoomActorState.FindPlayer(gomokuRoomDrawRespondAsk.PlayerId);
        if (seatState is null)
            return new GomokuRoomDrawRespondAnswer { Response = new GomokuDrawRespondResp { Code = ErrorCode.GomokuRoomNotFound } };
        if (gomokuRoomActorState.PendingDrawOfferBy == 0 || gomokuRoomActorState.PendingDrawOfferBy == seatState.PlayerId)
            return new GomokuRoomDrawRespondAnswer { Response = new GomokuDrawRespondResp { Code = ErrorCode.GomokuDrawNoPending } };

        var accept = gomokuRoomDrawRespondAsk.Request?.Accept ?? false;
        gomokuRoomActorState.PendingDrawOfferBy = 0;

        BroadcastOnlineSeats(gomokuRoomActorState, _protoManager.BuildDrawResultPush(gomokuRoomActorState.RoomId, accept, seatState.PlayerId));

        if (accept)
        {
            gomokuRoomActorState.ReplayActions.Add(new GomokuReplayActionDoc
            {
                Kind = (int)GomokuReplayActionKind.GomokuReplayAcceptDraw,
                Color = (int)seatState.Color
            });
            await FinishGameAsync(gomokuRoomActor, gomokuRoomActorState, GomokuPieceColor.GomokuPieceNone, 0, GomokuGameOverReason.GomokuGameOverDrawAgree);
        }
        else
        {
            gomokuRoomActorState.ReplayActions.Add(new GomokuReplayActionDoc
            {
                Kind = (int)GomokuReplayActionKind.GomokuReplayRejectDraw,
                Color = (int)seatState.Color
            });
        }

        return new GomokuRoomDrawRespondAnswer { Response = new GomokuDrawRespondResp { Code = ErrorCode.ErrOk } };
    }

    public Task<GomokuRoomChatHistoryAnswer> HandleChatHistoryAsync(
        GomokuRoomActor gomokuRoomActor,
        GomokuRoomChatHistoryAsk gomokuRoomChatHistoryAsk)
    {
        var gomokuRoomActorState = gomokuRoomActor.State;
        if (gomokuRoomActorState is null || gomokuRoomActorState.FindPlayer(gomokuRoomChatHistoryAsk.PlayerId) is null)
        {
            return Task.FromResult(new GomokuRoomChatHistoryAnswer
            {
                Response = new ChatHistoryResp { Code = ErrorCode.ChatNotInRoom, Channel = ChatChannel.ChatRoom }
            });
        }

        var chatHistoryResponse = new ChatHistoryResp
        {
            Code = ErrorCode.ErrOk,
            Channel = ChatChannel.ChatRoom,
            TargetId = gomokuRoomActorState.RoomId
        };
        foreach (var chatMessage in gomokuRoomActorState.RecentChats)
        {
            chatHistoryResponse.Messages.Add(chatMessage.Clone());
        }
        return Task.FromResult(new GomokuRoomChatHistoryAnswer { Response = chatHistoryResponse });
    }

    public Task<GomokuRoomChatSendAnswer> HandleChatSendAsync(
        GomokuRoomActor gomokuRoomActor,
        GomokuRoomChatSendAsk gomokuRoomChatSendAsk)
    {
        var gomokuRoomActorState = gomokuRoomActor.State;
        var seatState = gomokuRoomActorState?.FindPlayer(gomokuRoomChatSendAsk.PlayerId);
        if (gomokuRoomActorState is null || seatState is null)
        {
            return Task.FromResult(new GomokuRoomChatSendAnswer { Response = new ChatSendResp { Code = ErrorCode.ChatNotInRoom } });
        }

        var roomConfig = _roomConfigModule.Current;
        var content = (gomokuRoomChatSendAsk.Request?.Content ?? "").Trim();
        if (string.IsNullOrEmpty(content))
        {
            return Task.FromResult(new GomokuRoomChatSendAnswer { Response = new ChatSendResp { Code = ErrorCode.ChatEmptyContent } });
        }
        if (content.Length > roomConfig.ChatMaxContentLen)
        {
            return Task.FromResult(new GomokuRoomChatSendAnswer { Response = new ChatSendResp { Code = ErrorCode.ChatTooLong } });
        }

        var chatMessage = new ChatMessage
        {
            MsgUid = _idService.NextChatMsgUid(),
            Channel = ChatChannel.ChatRoom,
            SenderId = seatState.PlayerId,
            SenderName = seatState.Nickname,
            TargetId = gomokuRoomActorState.RoomId,
            Content = content,
            Timestamp = GameClock.Global.NowMillis
        };

        gomokuRoomActorState.RecentChats.Add(chatMessage);
        var chatHistoryLimit = Math.Max(1, roomConfig.ChatHistoryLimit);
        while (gomokuRoomActorState.RecentChats.Count > chatHistoryLimit)
        {
            gomokuRoomActorState.RecentChats.RemoveAt(0);
        }

        BroadcastOnlineSeats(gomokuRoomActorState, new ChatMessagePush { Message = chatMessage });
        return Task.FromResult(new GomokuRoomChatSendAnswer { Response = new ChatSendResp { Code = ErrorCode.ErrOk } });
    }

    public Task<ActorAnswer> HandleShutdownAsync(
        GomokuRoomActor gomokuRoomActor,
        GomokuRoomShutdownAsk gomokuRoomShutdownAsk)
    {
        gomokuRoomActor.Close();
        return Task.FromResult(new ActorAnswer { Ok = true });
    }

    private Task FinishGameAsync(
        GomokuRoomActor gomokuRoomActor,
        GomokuRoomActorState gomokuRoomActorState,
        GomokuPieceColor winnerColor,
        long winnerPlayerId,
        GomokuGameOverReason gameOverReason)
    {
        if (gomokuRoomActorState.Finished)
        {
            return Task.CompletedTask;
        }
        gomokuRoomActorState.Finished = true;

        var roomConfig = _roomConfigModule.Current;
        var nowMillis = GameClock.Global.NowMillis;
        var endedAtUtc = DateTimeOffset.FromUnixTimeMilliseconds(nowMillis).UtcDateTime;
        var expireAtUtc = endedAtUtc.AddHours(Math.Max(1, roomConfig.ReplayRetentionHours));

        // 捕获终局不可变快照后立即关闭房间 Actor，释放 HandleMove/Resign/DrawRespond 回包给 Game.PlayerActor，
        // 彻底避免 Game.PlayerActor -> Room.GomokuRoomActor -> Game.PlayerActor 跨节点环路同步调用死锁
        var blackSeatState = gomokuRoomActorState.FindByColor(GomokuPieceColor.GomokuPieceBlack) ?? gomokuRoomActorState.Players[0];
        var whiteSeatState = gomokuRoomActorState.FindByColor(GomokuPieceColor.GomokuPieceWhite) ?? gomokuRoomActorState.Players[1];
        var replayDocument = new DbGomokuReplay
        {
            ReplayId = gomokuRoomActorState.ReplayId,
            BoardSize = gomokuRoomActorState.Board.Size,
            BlackPlayerId = blackSeatState.PlayerId,
            BlackNickname = blackSeatState.Nickname,
            WhitePlayerId = whiteSeatState.PlayerId,
            WhiteNickname = whiteSeatState.Nickname,
            WinnerColor = (int)winnerColor,
            Reason = (int)gameOverReason,
            MoveCount = gomokuRoomActorState.Board.MoveCount,
            EndedAt = endedAtUtc,
            ExpireAt = expireAtUtc,
            Actions = gomokuRoomActorState.ReplayActions.ToList()
        };

        var roomId = gomokuRoomActorState.RoomId;
        var replayId = gomokuRoomActorState.ReplayId;
        var moveCount = gomokuRoomActorState.Board.MoveCount;
        var seatsSnapshot = gomokuRoomActorState.Players.Select(seatState => new GomokuSeatState
        {
            Brief = seatState.Brief.Clone(),
            GameNodeId = seatState.GameNodeId,
            Color = seatState.Color,
            Online = seatState.Online
        }).ToList();

        var callOrigin = Common.Log.CallOrigin.Current;
        gomokuRoomActor.OnClose(async () =>
        {
            using var callOriginScope = Common.Log.CallOrigin.Scope(callOrigin);
            await ArchiveAndSettleAsync(roomId, replayId, moveCount, nowMillis, roomConfig, replayDocument, seatsSnapshot, winnerColor, winnerPlayerId, gameOverReason);
        });
        gomokuRoomActor.Close();
        return Task.CompletedTask;
    }

    private async Task ArchiveAndSettleAsync(
        long roomId,
        long replayId,
        int moveCount,
        long nowMillis,
        cfg.GlobalConfig roomConfig,
        DbGomokuReplay replayDocument,
        List<GomokuSeatState> seatsSnapshot,
        GomokuPieceColor winnerColor,
        long winnerPlayerId,
        GomokuGameOverReason gameOverReason)
    {
        // 1. 归档 72 逻辑小时棋谱（双方共用一份）
        try
        {
            await GameDb.Global.DbGomokuReplay.ReplaceAsync(replayDocument);
        }
        catch (Exception exception)
        {
            Serilog.Log.Error(exception, "归档五子棋棋谱失败: roomId={RoomId}, replayId={ReplayId}", roomId, replayId);
        }

        // 2. 回调双方 Game 结算（离线玩家直写 MongoDB + Redis 兜底）
        var settleDetails = new List<GomokuSettleDetail>(2);
        foreach (var seatState in seatsSnapshot)
        {
            var isDraw = winnerColor == GomokuPieceColor.GomokuPieceNone;
            var isWin = !isDraw && seatState.Color == winnerColor;
            var outcome = isDraw ? 3 : (isWin ? 1 : 2);
            var beansDelta = isDraw ? roomConfig.DrawRefundBeans : (isWin ? roomConfig.WinRewardBeans : 0L);
            var scoreDelta = isDraw ? roomConfig.ScoreDrawDelta : (isWin ? roomConfig.ScoreWinDelta : roomConfig.ScoreLoseDelta);

            var settleAsk = new GameGomokuSettleAsk
            {
                PlayerId = seatState.PlayerId,
                RoomId = roomId,
                Outcome = outcome,
                BeansDelta = beansDelta,
                ScoreDelta = scoreDelta,
                WinnerColor = winnerColor,
                WinnerPlayerId = winnerPlayerId,
                Reason = gameOverReason,
                ReplayId = replayId,
                EndedAtMillis = nowMillis,
                MoveCount = moveCount
            };

            var newBeans = seatState.Brief.Beans;
            var newScore = seatState.Brief.Score;

            var settleAnswer = await _cluster.CallGameAsync(seatState.GameNodeId, (gameRpcClient, callOptions) =>
            {
                return gameRpcClient.NotifyGomokuGameSettleAsync(settleAsk, callOptions);
            });

            if (settleAnswer is { Ok: true })
            {
                newBeans = settleAnswer.NewBeans;
                newScore = settleAnswer.NewScore;
            }
            else
            {
                (newBeans, newScore) = await SettleOfflineFallbackAsync(seatState.PlayerId, outcome, beansDelta, scoreDelta);
            }

            settleDetails.Add(new GomokuSettleDetail
            {
                PlayerId = seatState.PlayerId,
                Nickname = seatState.Nickname,
                Color = seatState.Color,
                BeansDelta = beansDelta,
                NewBeans = newBeans,
                ScoreDelta = scoreDelta,
                NewScore = newScore
            });
        }

        // 3. 向在线双方广播终局结算推送
        var gameOverPush = _protoManager.BuildGameOverPush(roomId, winnerColor, winnerPlayerId, gameOverReason, settleDetails);
        foreach (var seatState in seatsSnapshot)
        {
            if (seatState.Online)
            {
                PushToSeat(seatState, gameOverPush);
            }
        }

        // 4. 通知 Center 清理内存房间路由
        var roomFinishedAsk = new CenterGomokuRoomFinishedAsk { RoomId = roomId };
        roomFinishedAsk.PlayerIds.AddRange(seatsSnapshot.Select(seatState => seatState.PlayerId));
        _cluster.PostCenter((centerRpcClient, callOptions) =>
        {
            return centerRpcClient.GomokuRoomFinishedAsync(roomFinishedAsk, callOptions);
        });

        Serilog.Log.Information("五子棋对局终局: roomId={RoomId}, replayId={ReplayId}, winner={Winner}, reason={Reason}, moves={Moves}",
            roomId, replayId, winnerPlayerId, gameOverReason, moveCount);
    }

    private async Task<(long Beans, int Score)> SettleOfflineFallbackAsync(long playerId, int outcome, long beansDelta, int scoreDelta)
    {
        try
        {
            var playerDocument = await GameDb.Global.DbPlayer.FindByIdAsync(playerId);
            if (playerDocument is null) return (0, 0);

            playerDocument.Beans = Math.Max(0, playerDocument.Beans + beansDelta);
            playerDocument.Score = Math.Max(0, playerDocument.Score + scoreDelta);
            if (outcome == 1) playerDocument.GomokuStats.Wins++;
            else if (outcome == 2) playerDocument.GomokuStats.Losses++;
            else playerDocument.GomokuStats.Draws++;
            playerDocument.UpdatedAt = GameClock.Global.NowUtc;

            await GameDb.Global.DbPlayer.ReplaceAsync(playerDocument);

            if (_rankConfigModule.GetByRankType(RankType.RankScore) is { } scoreRankConfig)
                await _rankRedisManager.UpdateRankScoreAsync(scoreRankConfig.RedisKey, playerDocument.PlayerId, playerDocument.Score);
            if (_rankConfigModule.GetByRankType(RankType.RankBeans) is { } beansRankConfig)
                await _rankRedisManager.UpdateRankScoreAsync(beansRankConfig.RedisKey, playerDocument.PlayerId, playerDocument.Beans);

            Serilog.Log.Information("离线玩家五子棋终局结算兜底入库完成: pid={Pid}, beans={Beans}, score={Score}",
                playerId, playerDocument.Beans, playerDocument.Score);
            return (playerDocument.Beans, playerDocument.Score);
        }
        catch (Exception exception)
        {
            Serilog.Log.Error(exception, "离线玩家五子棋终局结算兜底失败: pid={Pid}", playerId);
            return (0, 0);
        }
    }

    private void BroadcastOnlineSeats(GomokuRoomActorState gomokuRoomActorState, IMessage pushMessage)
    {
        foreach (var seatState in gomokuRoomActorState.Players)
        {
            if (seatState.Online)
            {
                PushToSeat(seatState, pushMessage);
            }
        }
    }

    private void PushToSeat(GomokuSeatState seatState, IMessage pushMessage)
    {
        var msgId = ClientMessageRegistry.ResolveMsgId(pushMessage);
        var pushPlayerAsk = new GamePushPlayerAsk
        {
            PlayerId = seatState.PlayerId,
            MsgId = msgId,
            Body = ByteString.CopyFrom(pushMessage.ToByteArray())
        };
        _cluster.PostGame(seatState.GameNodeId, (gameRpcClient, callOptions) => gameRpcClient.PushToPlayerAsync(pushPlayerAsk, callOptions));
    }
}
