import { proto } from '../proto/game_proto'
import { globalConfig } from '../config/configTables'

const E = proto.ErrorCode

const TEXT_MAP: Record<number, string> = {
  [E.ErrOk]: '成功',
  [E.ErrUnknown]: '未知错误',
  [E.ErrInvalidParam]: '请求参数非法',
  [E.ErrNotLoggedIn]: '尚未登录',
  [E.ErrServerBusy]: '服务繁忙，请稍后再试',
  [E.LoginAlreadyLogin]: '账号已在其他设备登录，已触发互踢，请再次点击登录',
  [E.LoginInvalidAccount]: '登录账号名不合法',
  [E.LoginSectorNotFound]: '目标区服不存在',
  [E.BeanNotEnough]: '欢乐豆余额不足（可在商城免费领取或购买）',
  [E.MatchAlreadyInQueue]: '已在匹配队列中',
  [E.MatchNotInQueue]: '当前不在匹配队列中',
  [E.MatchAlreadyInRoom]: '当前正在对局中',
  [E.GomokuRoomNotFound]: '五子棋房间不存在或已结束',
  [E.GomokuNotYourTurn]: '尚未轮到你落子',
  [E.GomokuCellOccupied]: '该落点已有棋子',
  [E.GomokuOutOfBounds]: '落子坐标越界',
  [E.GomokuAlreadyFinished]: '对局已结束',
  [E.GomokuDrawAlreadyPending]: '已有待处理的求和请求',
  [E.GomokuDrawNoPending]: '当前没有待回应的求和请求',
  [E.ChatEmptyContent]: '聊天内容不能为空',
  [E.ChatTooLong]: `聊天内容超过 ${globalConfig.chatMaxContentLen} 字上限`,
  [E.ChatNotInRoom]: '未在房间内无法发言',
  [E.ShopDailyLimit]: '今日限购次数已用完',
  [E.ShopOfferChanged]: '商品或日期已刷新，请确认后重试',
  [E.GomokuReplayUnavailable]: '棋谱已过期或无权查看',
}

/** 将服务端协议错误码转换为面向用户的中文提示文案 */
export function errorText(code: number | null | undefined): string {
  // 1. 空错误码时直接返回兜底未知错误提示
  if (code == null) return '未知错误'
  // 2. 优先匹配预设错误码映射表，未命中时回退显示错误码编号
  return TEXT_MAP[code] ?? `错误码 ${code}`
}
