import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { proto } from '../proto/game_proto'
import { GameSocket } from '../net/gameSocket'
import { fetchGameWsUrl } from '../net/portalApi'
import { errorText } from '../net/errorText'
import { getRankConfig, getShopConfig, globalConfig } from '../config/configTables'

export type ScreenMode = 'login' | 'lobby' | 'room'

const M = proto.MsgId
const E = proto.ErrorCode

/** 将 Protobuf 数值或 Long 兼容对象安全转换为普通 number */
function toNum(v: number | { toString(): string } | null | undefined): number {
  // 1. 空值时直接回退为 0
  if (v == null) return 0
  // 2. 数字类型直接返回，其余对象经字符串转换为数值
  return typeof v === 'number' ? v : Number(v.toString())
}

export interface PlayerBriefView {
  playerId: number
  nickname: string
  score: number
  beans: number
  online: boolean
  wins: number
  losses: number
  draws: number
  sectorId: number
}

export interface RoomSeatView {
  playerId: number
  nickname: string
  score: number
  beans: number
  color: number
  online: boolean
}

export interface ChatMsgView {
  msgUid: number
  senderId: number
  senderName: string
  content: string
  timestamp: number
}

export interface ShopItemView {
  shopId: number
  name: string
  priceFen: number
  beans: number
  dailyLimit: number
  purchased: number
  iconKey: string
}

export interface RankEntryView {
  rank: number
  playerId: number
  nickname: string
  score: number
}

export interface ReplaySummaryView {
  replayId: number
  endedAt: number
  expiresAt: number
  players: { playerId: number; nickname: string; color: number }[]
  winner: number
  reason: number
  moveCount: number
  boardSize: number
}

export interface ReplayActionView {
  kind: number
  color: number
  x: number
  y: number
}

export interface GameOverView {
  roomId: number
  winnerColor: number
  winnerPlayerId: number
  reason: number
  details: {
    playerId: number
    nickname: string
    color: number
    beansDelta: number
    newBeans: number
    scoreDelta: number
    newScore: number
  }[]
}

/** 将服务端玩家摘要协议对象转换为前端视图模型 */
function parseBrief(b?: proto.IPlayerBrief | null): PlayerBriefView {
  // 1. 提取玩家基础信息、资产与五子棋战绩并补齐配置默认值
  return {
    playerId: toNum(b?.playerId),
    nickname: b?.nickname || '棋手',
    score: b?.score ?? globalConfig.initScore,
    beans: toNum(b?.beans),
    online: b?.online ?? true,
    wins: b?.gomokuStats?.wins ?? 0,
    losses: b?.gomokuStats?.losses ?? 0,
    draws: b?.gomokuStats?.draws ?? 0,
    sectorId: b?.sectorId ?? globalConfig.defaultSectorId,
  }
}

/** 全局游戏业务状态仓库，负责管理连接、登录、匹配、对局、聊天、商城、榜单与回放 */
export const useGameStore = defineStore('game', () => {
  // 1. 初始化通信套接字、界面状态、对局与弹窗等全部响应式状态
  const socket = new GameSocket()
  const screen = ref<ScreenMode>('login')
  const loading = ref(false)
  const toast = ref('')
  const toastKind = ref<'info' | 'error' | 'ok'>('info')
  let toastTimer: number | null = null

  const portalUrl = ref('')
  const loginName = ref('')
  const player = ref<PlayerBriefView | null>(null)
  const serverTimeOffset = ref(0)
  const clockNow = ref(Date.now())

  // 匹配状态
  const matching = ref(false)
  const queueSize = ref(0)

  // 五子棋房间状态
  const roomId = ref(0)
  const boardSize = ref(globalConfig.boardSize)
  const board = ref<number[]>(Array(globalConfig.boardSize * globalConfig.boardSize).fill(0))
  const seats = ref<RoomSeatView[]>([])
  const currentTurn = ref<number>(proto.GomokuPieceColor.GomokuPieceBlack)
  const lastMove = ref<{ step: number; x: number; y: number; color: number } | null>(null)
  const totalSteps = ref(0)
  const roomFinished = ref(false)
  const pendingDrawOfferBy = ref(0)
  const incomingDrawFrom = ref<{ playerId: number; nickname: string } | null>(null)
  const roomChats = ref<ChatMsgView[]>([])
  const gameOver = ref<GameOverView | null>(null)

  // 弹窗与业务数据
  const activeModal = ref<'none' | 'shop' | 'rank' | 'replay'>('none')
  const shopDay = ref('')
  const shopItems = ref<ShopItemView[]>([])
  const rankType = ref<number>(proto.RankType.RankScore)
  const rankEntries = ref<RankEntryView[]>([])
  const myRank = ref(0)
  const myRankScore = ref(0)
  const replayList = ref<ReplaySummaryView[]>([])
  const currentReplaySummary = ref<ReplaySummaryView | null>(null)
  const currentReplayActions = ref<ReplayActionView[]>([])

  // 2. 启动每秒定时任务，驱动界面逻辑时钟持续刷新
  /** 定时推进本地逻辑时钟展示时间 */
  window.setInterval(() => {
    // 1. 以本地时间叠加服务端时钟偏移量计算当前逻辑时间戳
    clockNow.value = Date.now() + serverTimeOffset.value
  }, 1000)

  /** 将当前逻辑时钟格式化为北京时间字符串 */
  const logicalTimeText = computed(() => {
    // 1. 由当前逻辑毫秒时间戳构造 Date 对象
    const dt = new Date(clockNow.value)
    // 2. 按 Asia/Shanghai 时区 24 小时制格式化输出
    return new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(dt)
  })

  /** 计算当前登录玩家在房间中的执子颜色（0 表示未落座） */
  const myColor = computed(() => {
    // 1. 未登录时返回 0
    if (!player.value) return 0
    // 2. 从房间座位列表中查找本人的执子颜色
    return seats.value.find((s) => s.playerId === player.value!.playerId)?.color ?? 0
  })

  /** 判断当前是否轮到本方落子 */
  const isMyTurn = computed(() =>
    // 1. 校验对局尚未结束、已获分配棋色且当前回合与本方棋色一致
    !roomFinished.value && myColor.value !== 0 && currentTurn.value === myColor.value,
  )

  /** 弹出短暂的全局顶部 Toast 提示 */
  function showToast(msg: string, kind: 'info' | 'error' | 'ok' = 'info') {
    // 1. 更新提示文案与样式级别
    toast.value = msg
    toastKind.value = kind
    // 2. 重置自动关闭定时器，3.6 秒后清空提示
    if (toastTimer !== null) clearTimeout(toastTimer)
    toastTimer = window.setTimeout(() => {
      // 1. 到时清空当前 Toast 文案
      toast.value = ''
    }, 3600)
  }

  /** 根据服务端下发的逻辑时间戳同步本地时钟偏移量 */
  function syncServerTime(serverMs: number) {
    // 1. 仅在服务端时间戳有效时重算偏移并立即更新当前时钟
    if (serverMs > 0) {
      serverTimeOffset.value = serverMs - Date.now()
      clockNow.value = serverMs
    }
  }

  /** 合并服务端商城货架推送与本地配置表，刷新有序商品列表 */
  function applyShelf(shelf?: proto.IShopShelf | null) {
    // 1. 忽略空货架并同步当前商城逻辑业务日
    if (!shelf) return
    shopDay.value = shelf.day || ''
    // 2. 结合本地商城配置补齐展示字段，并按 sortOrder 升序排列
    shopItems.value = (shelf.items || [])
      .map((i) => {
        const cfg = getShopConfig(i.shopId ?? 0)
        return {
          shopId: i.shopId ?? 0,
          name: i.name || cfg?.name || '',
          priceFen: i.priceFen ?? cfg?.priceFen ?? 0,
          beans: toNum(i.beans ?? cfg?.beans),
          dailyLimit: i.dailyLimit ?? cfg?.dailyLimit ?? 1,
          purchased: i.purchased ?? 0,
          iconKey: i.iconKey || cfg?.iconKey || 'bowl',
        }
      })
      .sort((a, b) => (getShopConfig(a.shopId)?.sortOrder ?? 0) - (getShopConfig(b.shopId)?.sortOrder ?? 0))
  }

  // 3. 注册长连接断开与下行协议分发处理器
  /** 处理 WebSocket 断开事件并复位登录及匹配状态 */
  socket.onClose((reason) => {
    // 1. 重置登录加载态与匹配队列状态
    loading.value = false
    matching.value = false
    // 2. 若当前处于大厅或房间，则退回登录页并提示断线原因
    if (screen.value !== 'login') {
      screen.value = 'login'
      showToast(`连接已断开：${reason}`, 'error')
    }
  })

  /** 统一分发处理服务端推送与响应的各类协议消息 */
  socket.onMessage((msgId, body) => {
    // 1. 按协议号路由解码 Protobuf 载荷，驱动登录、对局、商城、榜单与回放状态流转
    switch (msgId) {
      case M.MsgHeartBeatResp: {
        // 1. 解码心跳回包并校准服务端逻辑时钟
        const resp = proto.HeartBeatResp.decode(body)
        syncServerTime(toNum(resp.serverTime))
        break
      }
      case M.MsgAccountFailPush: {
        // 1. 解码账号失败推送，结束加载态并提示原因后断开连接
        const push = proto.AccountFailPush.decode(body)
        loading.value = false
        showToast(push.message || errorText(push.code), 'error')
        socket.disconnect()
        break
      }
      case M.MsgAccountLogoutPush: {
        // 1. 解码强制登出推送，退回登录页并清理连接
        const push = proto.AccountLogoutPush.decode(body)
        screen.value = 'login'
        matching.value = false
        showToast(push.message || '账号已登出', 'error')
        socket.disconnect()
        break
      }
      case M.MsgAccountLoginResp: {
        // 1. 账号鉴权通过后请求可用区服列表
        const req = proto.SectorListReq.encode(proto.SectorListReq.create({})).finish()
        socket.send(M.MsgSectorListReq, req)
        break
      }
      case M.MsgSectorListResp: {
        // 1. 选取首个区服（缺省使用默认区服）并发起角色登录请求
        const resp = proto.SectorListResp.decode(body)
        const sectorId = resp.sectors?.[0]?.sectorId ?? globalConfig.defaultSectorId
        const req = proto.PlayerLoginReq.encode(proto.PlayerLoginReq.create({ sectorId })).finish()
        socket.send(M.MsgPlayerLoginReq, req)
        break
      }
      case M.MsgPlayerLoginResp: {
        // 1. 校验角色登录错误码，失败则结束加载并提示
        const resp = proto.PlayerLoginResp.decode(body)
        if (resp.code !== E.ErrOk) {
          loading.value = false
          showToast(errorText(resp.code), 'error')
          return
        }
        // 2. 保存玩家摘要并同步服务端时间
        player.value = parseBrief(resp.player)
        syncServerTime(toNum(resp.serverTime))
        break
      }
      case M.MsgPlayerLoginFinishPush: {
        // 1. 解码登录完成推送并关闭加载态
        const push = proto.PlayerLoginFinishPush.decode(body)
        loading.value = false
        // 2. 若玩家存在未结束对局则直连房间恢复，否则进入大厅
        if (push.inRoom && toNum(push.roomId) > 0) {
          roomId.value = toNum(push.roomId)
          screen.value = 'room'
          showToast('检测到未结束五子棋对局，已自动重连恢复棋盘', 'ok')
        } else {
          screen.value = 'lobby'
          showToast('欢迎来到清风棋亭！', 'ok')
        }
        break
      }
      case M.MsgPlayerInfoPush: {
        // 1. 增量刷新最新玩家资料与资产数据
        const push = proto.PlayerInfoPush.decode(body)
        if (push.player) player.value = parseBrief(push.player)
        break
      }
      case M.MsgGameTimeSyncPush: {
        // 1. 同步服务端主动下发的逻辑时钟变更并提示用户
        const push = proto.GameTimeSyncPush.decode(body)
        syncServerTime(toNum(push.serverTime))
        showToast('服务端逻辑时钟已同步更新', 'info')
        break
      }
      case M.MsgPlayerDayChangedPush: {
        // 1. 跨逻辑日时同步时间与玩家快照，并提示商城额度刷新
        const push = proto.PlayerDayChangedPush.decode(body)
        syncServerTime(toNum(push.serverTime))
        if (push.player) player.value = parseBrief(push.player)
        showToast('已跨入新的逻辑业务日，每日商城额度已刷新', 'info')
        break
      }
      case M.MsgShopShelfPush: {
        // 1. 应用服务端主动推送的最新商城货架
        const push = proto.ShopShelfPush.decode(body)
        applyShelf(push.shelf)
        break
      }
      case M.MsgShopListResp: {
        // 1. 处理商城列表查询响应，成功时刷新货架，否则提示错误
        const resp = proto.ShopListResp.decode(body)
        if (resp.code === E.ErrOk) applyShelf(resp.shelf)
        else showToast(errorText(resp.code), 'error')
        break
      }
      case M.MsgShopBuyResp: {
        // 1. 刷新服务端返回的最新货架状态
        const resp = proto.ShopBuyResp.decode(body)
        applyShelf(resp.shelf)
        // 2. 根据购买结果提示到账豆数或错误原因
        if (resp.code === E.ErrOk) {
          showToast(`领取/购买成功！到账 +${toNum(resp.addedBeans)} 欢乐豆`, 'ok')
        } else {
          showToast(errorText(resp.code), 'error')
        }
        break
      }
      case M.MsgRankListResp: {
        // 1. 校验排行榜拉取响应状态码
        const resp = proto.RankListResp.decode(body)
        if (resp.code !== E.ErrOk) {
          showToast(errorText(resp.code), 'error')
          return
        }
        // 2. 更新榜单类型、条目列表与本人排名数据
        rankType.value = resp.rankType ?? proto.RankType.RankScore
        rankEntries.value = (resp.entries || []).map((e) => ({
          rank: e.rank ?? 0,
          playerId: toNum(e.playerId),
          nickname: e.nickname || '',
          score: toNum(e.score),
        }))
        myRank.value = resp.myRank ?? 0
        myRankScore.value = toNum(resp.myScore)
        break
      }
      case M.MsgGomokuMatchStartResp: {
        // 1. 根据开始匹配结果更新队列状态、人数与扣除后的豆子余额
        const resp = proto.GomokuMatchStartResp.decode(body)
        if (resp.code === E.ErrOk) {
          matching.value = true
          queueSize.value = resp.queueSize ?? 1
          if (player.value) player.value.beans = toNum(resp.remainBeans)
          showToast('已加入五子棋匹配队列，等待对手...', 'info')
        } else {
          matching.value = false
          showToast(errorText(resp.code), 'error')
        }
        break
      }
      case M.MsgGomokuMatchCancelResp: {
        // 1. 退出匹配态并在取消成功时更新退豆后的余额
        const resp = proto.GomokuMatchCancelResp.decode(body)
        matching.value = false
        if (resp.code === E.ErrOk) {
          if (player.value) player.value.beans = toNum(resp.remainBeans)
          showToast('已取消匹配，入场豆已全额退还', 'ok')
        } else {
          showToast(errorText(resp.code), 'error')
        }
        break
      }
      case M.MsgGomokuMatchSuccessPush: {
        // 1. 清理匹配与旧弹窗状态，切换至五子棋房间视图
        const push = proto.GomokuMatchSuccessPush.decode(body)
        matching.value = false
        roomId.value = toNum(push.roomId)
        gameOver.value = null
        incomingDrawFrom.value = null
        activeModal.value = 'none'
        screen.value = 'room'
        showToast(`匹配成功！对手：${push.opponentName}`, 'ok')
        break
      }
      case M.MsgGomokuRoomSnapshotPush: {
        // 1. 还原房间 ID、棋盘数组、棋盘尺寸与双方座位信息
        const snap = proto.GomokuRoomSnapshotPush.decode(body)
        roomId.value = toNum(snap.roomId)
        board.value = Array.from(snap.board || [])
        boardSize.value = Math.round(Math.sqrt(board.value.length)) || globalConfig.boardSize
        seats.value = (snap.players || []).map((p) => ({
          playerId: toNum(p.brief?.playerId),
          nickname: p.brief?.nickname || '棋手',
          score: p.brief?.score ?? globalConfig.initScore,
          beans: toNum(p.brief?.beans),
          color: p.color ?? 0,
          online: p.online ?? true,
        }))
        // 2. 恢复回合方、最近一手、步数、终局标记与待处理求和弹窗
        currentTurn.value = snap.currentTurn ?? proto.GomokuPieceColor.GomokuPieceBlack
        lastMove.value = snap.lastMove
          ? {
              step: snap.lastMove.step ?? 0,
              x: snap.lastMove.x ?? 0,
              y: snap.lastMove.y ?? 0,
              color: snap.lastMove.color ?? 0,
            }
          : null
        totalSteps.value = snap.totalSteps ?? 0
        roomFinished.value = snap.finished ?? false
        pendingDrawOfferBy.value = toNum(snap.pendingDrawOfferBy)
        if (pendingDrawOfferBy.value && player.value && pendingDrawOfferBy.value !== player.value.playerId) {
          const opp = seats.value.find((s) => s.playerId === pendingDrawOfferBy.value)
          incomingDrawFrom.value = {
            playerId: pendingDrawOfferBy.value,
            nickname: opp?.nickname || '对手',
          }
        } else {
          incomingDrawFrom.value = null
        }
        // 3. 恢复近期房间聊天记录并确保处于房间界面
        roomChats.value = (snap.recentChats || []).map((c) => ({
          msgUid: toNum(c.msgUid),
          senderId: toNum(c.senderId),
          senderName: c.senderName || '',
          content: c.content || '',
          timestamp: toNum(c.timestamp),
        }))
        screen.value = 'room'
        break
      }
      case M.MsgGomokuMoveResp: {
        // 1. 落子被服务端拒绝时展示错误提示
        const resp = proto.GomokuMoveResp.decode(body)
        if (resp.code !== E.ErrOk) showToast(errorText(resp.code), 'error')
        break
      }
      case M.MsgGomokuMovePush: {
        // 1. 将新落子写入棋盘副本并更新最近一手与总手数
        const push = proto.GomokuMovePush.decode(body)
        if (push.move) {
          const x = push.move.x ?? 0
          const y = push.move.y ?? 0
          const color = push.move.color ?? 0
          const idx = y * boardSize.value + x
          const nextBoard = board.value.slice()
          nextBoard[idx] = color
          board.value = nextBoard
          lastMove.value = { step: push.move.step ?? 0, x, y, color }
          totalSteps.value = push.move.step ?? totalSteps.value + 1
        }
        // 2. 切换下一手回合方并清除待处理的求和状态
        currentTurn.value = push.nextTurn ?? 0
        pendingDrawOfferBy.value = 0
        incomingDrawFrom.value = null
        break
      }
      case M.MsgGomokuResignResp: {
        // 1. 认输请求失败时提示错误
        const resp = proto.GomokuResignResp.decode(body)
        if (resp.code !== E.ErrOk) showToast(errorText(resp.code), 'error')
        break
      }
      case M.MsgGomokuDrawOfferResp: {
        // 1. 求和请求受理后标记本方为发起方，否则提示错误
        const resp = proto.GomokuDrawOfferResp.decode(body)
        if (resp.code === E.ErrOk) {
          pendingDrawOfferBy.value = player.value?.playerId ?? 0
          showToast('求和请求已发出，等待对手回应...', 'info')
        } else {
          showToast(errorText(resp.code), 'error')
        }
        break
      }
      case M.MsgGomokuDrawOfferPush: {
        // 1. 记录对手发起的求和信息并触发确认弹窗
        const push = proto.GomokuDrawOfferPush.decode(body)
        pendingDrawOfferBy.value = toNum(push.fromPlayerId)
        incomingDrawFrom.value = {
          playerId: toNum(push.fromPlayerId),
          nickname: push.fromNickname || '对手',
        }
        break
      }
      case M.MsgGomokuDrawRespondResp: {
        // 1. 回应求和失败时提示错误
        const resp = proto.GomokuDrawRespondResp.decode(body)
        if (resp.code !== E.ErrOk) showToast(errorText(resp.code), 'error')
        break
      }
      case M.MsgGomokuDrawResultPush: {
        // 1. 清空待处理求和状态并提示双方协商结果
        const push = proto.GomokuDrawResultPush.decode(body)
        pendingDrawOfferBy.value = 0
        incomingDrawFrom.value = null
        showToast(push.accepted ? '双方协议和棋！' : '对手拒绝了求和请求，对局继续', push.accepted ? 'ok' : 'info')
        break
      }
      case M.MsgGomokuPlayerStatusPush: {
        // 1. 更新房间座位中对应玩家的在线状态并弹出提示
        const push = proto.GomokuPlayerStatusPush.decode(body)
        const pid = toNum(push.playerId)
        seats.value = seats.value.map((s) => (s.playerId === pid ? { ...s, online: !!push.online } : s))
        showToast(push.online ? '对手已重连回到棋局' : '对手暂时离线（对局保留，等待重连）', 'info')
        break
      }
      case M.MsgGomokuGameOverPush: {
        // 1. 标记对局结束并清理未完成的求和提示
        const push = proto.GomokuGameOverPush.decode(body)
        roomFinished.value = true
        pendingDrawOfferBy.value = 0
        incomingDrawFrom.value = null
        // 2. 组装结算详情供终局弹窗展示
        gameOver.value = {
          roomId: toNum(push.roomId),
          winnerColor: push.winnerColor ?? 0,
          winnerPlayerId: toNum(push.winnerPlayerId),
          reason: push.reason ?? 0,
          details: (push.details || []).map((d) => ({
            playerId: toNum(d.playerId),
            nickname: d.nickname || '',
            color: d.color ?? 0,
            beansDelta: toNum(d.beansDelta),
            newBeans: toNum(d.newBeans),
            scoreDelta: d.scoreDelta ?? 0,
            newScore: d.newScore ?? globalConfig.initScore,
          })),
        }
        break
      }
      case M.MsgChatSendResp: {
        // 1. 聊天发送被拒时提示错误
        const resp = proto.ChatSendResp.decode(body)
        if (resp.code !== E.ErrOk) showToast(errorText(resp.code), 'error')
        break
      }
      case M.MsgChatMessagePush: {
        // 1. 按房间历史条数上限截断旧消息并追加新收到的聊天记录
        const push = proto.ChatMessagePush.decode(body)
        if (push.message) {
          const keepCount = Math.max(1, globalConfig.chatHistoryLimit) - 1
          roomChats.value = [
            ...roomChats.value.slice(-keepCount),
            {
              msgUid: toNum(push.message.msgUid),
              senderId: toNum(push.message.senderId),
              senderName: push.message.senderName || '',
              content: push.message.content || '',
              timestamp: toNum(push.message.timestamp),
            },
          ]
        }
        break
      }
      case M.MsgGomokuReplayListResp: {
        // 1. 校验棋谱列表查询错误码
        const resp = proto.GomokuReplayListResp.decode(body)
        if (resp.code !== E.ErrOk) {
          showToast(errorText(resp.code), 'error')
          return
        }
        // 2. 将棋谱摘要列表映射为前端视图数据结构
        replayList.value = (resp.games || []).map((g) => ({
          replayId: toNum(g.replayId),
          endedAt: toNum(g.endedAt),
          expiresAt: toNum(g.expiresAt),
          players: (g.players || []).map((p) => ({
            playerId: toNum(p.playerId),
            nickname: p.nickname || '',
            color: p.color ?? 0,
          })),
          winner: g.winner ?? 0,
          reason: g.reason ?? 0,
          moveCount: g.moveCount ?? 0,
          boardSize: g.boardSize ?? globalConfig.boardSize,
        }))
        break
      }
      case M.MsgGomokuReplayPlayResp: {
        // 1. 校验单局棋谱详情拉取错误码
        const resp = proto.GomokuReplayPlayResp.decode(body)
        if (resp.code !== E.ErrOk) {
          showToast(errorText(resp.code), 'error')
          return
        }
        // 2. 绑定当前选中的棋谱摘要与完整回放动作序列
        const rid = toNum(resp.replayId)
        currentReplaySummary.value = replayList.value.find((r) => r.replayId === rid) ?? null
        currentReplayActions.value = (resp.actions || []).map((a) => ({
          kind: a.kind ?? 0,
          color: a.color ?? 0,
          x: a.x ?? 0,
          y: a.y ?? 0,
        }))
        break
      }
    }
  })

  // 4. 定义供页面与弹窗组件调用的业务动作方法
  /** 执行账号登录：获取 Game 节点地址、完成加密建连并发送登录协议 */
  async function login(name: string, customPortal = '') {
    // 1. 裁剪并校验账号名非空，记录登录参数并进入加载态
    const trimmed = name.trim()
    if (!trimmed) {
      showToast('请输入账号名', 'error')
      return
    }
    loginName.value = trimmed
    portalUrl.value = customPortal
    loading.value = true
    try {
      // 2. 向 Portal 查询 Game WebSocket 地址并建立加密连接
      const wsUrl = await fetchGameWsUrl(customPortal)
      await socket.connect(wsUrl)
      // 3. 编码调试模式账号登录请求并发送至服务端
      const req = proto.AccountLoginReq.encode(
        proto.AccountLoginReq.create({
          loginType: proto.LoginType.LoginDebug,
          loginName: trimmed,
          token: '',
        }),
      ).finish()
      socket.send(M.MsgAccountLoginReq, req)
    } catch (err) {
      // 4. 捕获查询或握手阶段异常，恢复按钮状态并提示错误信息
      loading.value = false
      showToast(err instanceof Error ? err.message : String(err), 'error')
    }
  }

  /** 主动登出当前账号并重置本地界面与会话数据 */
  function logout() {
    // 1. 断开底层 WebSocket 长连接
    socket.disconnect()
    // 2. 返回登录页并清空玩家、匹配、房间及弹窗状态
    screen.value = 'login'
    player.value = null
    matching.value = false
    roomId.value = 0
    activeModal.value = 'none'
  }

  /** 发起五子棋双人快速匹配请求 */
  function startMatch() {
    // 1. 编码空请求体并发送开始匹配协议
    socket.send(M.MsgGomokuMatchStartReq, proto.GomokuMatchStartReq.encode({}).finish())
  }

  /** 取消五子棋快速匹配队列等待 */
  function cancelMatch() {
    // 1. 编码空请求体并发送取消匹配协议
    socket.send(M.MsgGomokuMatchCancelReq, proto.GomokuMatchCancelReq.encode({}).finish())
  }

  /** 向服务端提交指定棋盘坐标的落子请求 */
  function placeStone(x: number, y: number) {
    // 1. 若非本方落子回合则直接忽略操作
    if (!isMyTurn.value) return
    // 2. 编码目标坐标并发送落子协议
    const body = proto.GomokuMoveReq.encode(proto.GomokuMoveReq.create({ x, y })).finish()
    socket.send(M.MsgGomokuMoveReq, body)
  }

  /** 向服务端提交本方主动认输请求 */
  function resign() {
    // 1. 编码空请求体并发送认输协议
    socket.send(M.MsgGomokuResignReq, proto.GomokuResignReq.encode({}).finish())
  }

  /** 向对手发起协议和棋请求 */
  function offerDraw() {
    // 1. 编码空请求体并发送求和协议
    socket.send(M.MsgGomokuDrawOfferReq, proto.GomokuDrawOfferReq.encode({}).finish())
  }

  /** 回应对手发起的协议和棋请求 */
  function respondDraw(accept: boolean) {
    // 1. 编码是否同意标记并发送求和回应协议
    const body = proto.GomokuDrawRespondReq.encode(proto.GomokuDrawRespondReq.create({ accept })).finish()
    socket.send(M.MsgGomokuDrawRespondReq, body)
  }

  /** 向当前五子棋房间发送聊天消息 */
  function sendRoomChat(content: string) {
    // 1. 去除首尾空白并忽略空内容
    const trimmed = content.trim()
    if (!trimmed) return
    // 2. 编码房间频道聊天协议并发送
    const body = proto.ChatSendReq.encode(
      proto.ChatSendReq.create({ channel: proto.ChatChannel.ChatRoom, content: trimmed }),
    ).finish()
    socket.send(M.MsgChatSendReq, body)
  }

  /** 结束当前对局浏览并返回大厅页面 */
  function returnLobby() {
    // 1. 清理终局结算状态与房间号并切回大厅视图
    gameOver.value = null
    roomId.value = 0
    screen.value = 'lobby'
  }

  /** 打开棋亭商城弹窗并拉取当日商品货架 */
  function openShop() {
    // 1. 切换活动弹窗为商城并发送商城列表请求
    activeModal.value = 'shop'
    socket.send(M.MsgShopListReq, proto.ShopListReq.encode({}).finish())
  }

  /** 提交指定商城商品的免费领取或模拟购买请求 */
  function buyShopItem(item: ShopItemView) {
    // 1. 携带当前商品快照参数编码购买请求，供服务端校验防刷新冲突
    const body = proto.ShopBuyReq.encode(
      proto.ShopBuyReq.create({
        shopId: item.shopId,
        day: shopDay.value,
        purchased: item.purchased,
        priceFen: item.priceFen,
        beans: item.beans,
      }),
    ).finish()
    // 2. 发送商城购买协议
    socket.send(M.MsgShopBuyReq, body)
  }

  /** 打开排行榜弹窗并按指定榜单类型拉取排行数据 */
  function openRank(type: number = proto.RankType.RankScore) {
    // 1. 切换活动弹窗为排行榜并记录当前榜单类型
    activeModal.value = 'rank'
    rankType.value = type
    // 2. 按排行榜配置读取默认展示条数并发送拉取请求
    const topN = getRankConfig(type)?.defaultLimit ?? 50
    const body = proto.RankListReq.encode(proto.RankListReq.create({ topN, rankType: type })).finish()
    socket.send(M.MsgRankListReq, body)
  }

  /** 打开棋谱回放弹窗并查询近期终局棋谱列表 */
  function openReplayList() {
    // 1. 切换活动弹窗为回放并清空上次选中的回放内容
    activeModal.value = 'replay'
    currentReplaySummary.value = null
    currentReplayActions.value = []
    // 2. 发送近期棋谱列表查询请求
    socket.send(M.MsgGomokuReplayListReq, proto.GomokuReplayListReq.encode({}).finish())
  }

  /** 根据棋谱 ID 请求对应对局的完整回放动作序列 */
  function loadReplay(replayId: number) {
    // 1. 编码目标棋谱 ID 并发送棋谱回放拉取请求
    const body = proto.GomokuReplayPlayReq.encode(proto.GomokuReplayPlayReq.create({ replayId })).finish()
    socket.send(M.MsgGomokuReplayPlayReq, body)
  }

  // 5. 暴露全部响应式状态与业务方法给 Vue 组件使用
  return {
    screen,
    loading,
    toast,
    toastKind,
    player,
    logicalTimeText,
    matching,
    queueSize,
    roomId,
    boardSize,
    board,
    seats,
    currentTurn,
    lastMove,
    totalSteps,
    roomFinished,
    pendingDrawOfferBy,
    incomingDrawFrom,
    roomChats,
    gameOver,
    myColor,
    isMyTurn,
    activeModal,
    shopDay,
    shopItems,
    rankType,
    rankEntries,
    myRank,
    myRankScore,
    replayList,
    currentReplaySummary,
    currentReplayActions,
    login,
    logout,
    startMatch,
    cancelMatch,
    placeStone,
    resign,
    offerDraw,
    respondDraw,
    sendRoomChat,
    returnLobby,
    openShop,
    buyShopItem,
    openRank,
    openReplayList,
    loadReplay,
  }
})
