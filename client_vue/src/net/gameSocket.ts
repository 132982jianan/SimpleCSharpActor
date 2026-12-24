import { proto } from '../proto/game_proto'
import { CryptClientCodec } from './cryptClientCodec'

export type MsgListener = (msgId: number, body: Uint8Array) => void

/**
 * 加密 WebSocket 长连接客户端（自动 RSA/AES 握手 + 10 秒心跳保活 + 静态 ClientMsg 编解码）
 */
export class GameSocket {
  private ws: WebSocket | null = null
  private codec: CryptClientCodec | null = null
  private heartbeatTimer: number | null = null
  private listeners: Set<MsgListener> = new Set()
  private closeListeners: Set<(reason: string) => void> = new Set()

  /** 注册下行协议消息监听器，并返回对应的取消订阅函数 */
  public onMessage(listener: MsgListener): () => void {
    // 1. 将监听器添加到消息回调集合
    this.listeners.add(listener)
    // 2. 返回用于移除该监听器的注销闭包
    return () => this.listeners.delete(listener)
  }

  /** 注册连接关闭事件监听器，并返回对应的取消订阅函数 */
  public onClose(listener: (reason: string) => void): () => void {
    // 1. 将回调添加到断线监听器集合
    this.closeListeners.add(listener)
    // 2. 返回用于移除该监听器的注销闭包
    return () => this.closeListeners.delete(listener)
  }

  /** 建立 WebSocket 长连接并完成 RSA/AES 握手后 resolve */
  public connect(wsUrl: string): Promise<void> {
    // 1. 清理可能残留的旧连接状态
    this.disconnect()
    // 2. 构造连接 Promise，初始化加密编解码器与二进制 WebSocket 实例
    return new Promise((resolve, reject) => {
      let settled = false
      const codec = new CryptClientCodec()
      this.codec = codec
      const ws = new WebSocket(wsUrl)
      ws.binaryType = 'arraybuffer'
      this.ws = ws

      /** 处理建连成功事件：发送客户端 RSA 公钥握手帧 */
      ws.onopen = () => {
        try {
          // 1. 生成并发送首包公钥握手帧
          ws.send(codec.createHandshakeFrame())
        } catch (err) {
          // 2. 生成或发送异常时中止握手并关闭连接
          if (!settled) {
            settled = true
            reject(err)
          }
          ws.close()
        }
      }

      /** 处理下行二进制数据帧：完成握手解密或分发业务 ClientMsg */
      ws.onmessage = (event: MessageEvent) => {
        // 1. 仅处理二进制 ArrayBuffer 帧，忽略非预期数据
        if (!(event.data instanceof ArrayBuffer)) return
        try {
          // 2. 喂入编解码器执行粘包拆包与加解密处理
          const { handshakeJustFinished, payloads } = codec.feedChunk(new Uint8Array(event.data))
          // 3. 首次完成握手时启动保活心跳并兑现 connect Promise
          if (handshakeJustFinished && !settled) {
            settled = true
            this.startHeartbeat()
            resolve()
          }
          // 4. 逐条解码外层 ClientMsg 信封并广播给已注册监听器
          for (const raw of payloads) {
            const clientMsg = proto.ClientMsg.decode(raw)
            const msgId = clientMsg.msgId ?? 0
            const body = clientMsg.body ?? new Uint8Array(0)
            for (const fn of this.listeners) fn(msgId, body)
          }
        } catch (err) {
          // 5. 解密或解码失败时中止握手并主动关闭异常连接
          if (!settled) {
            settled = true
            reject(err)
          }
          ws.close()
        }
      }

      /** 处理连接错误事件：在握手未完成阶段上报连接失败 */
      ws.onerror = () => {
        // 1. 若连接 Promise 尚未敲定，则以连接失败拒绝
        if (!settled) {
          settled = true
          reject(new Error(`WebSocket 连接失败: ${wsUrl}`))
        }
      }

      /** 处理连接关闭事件：停心跳、拒绝未完成握手并通知断线监听器 */
      ws.onclose = (ev) => {
        // 1. 立即停止周期心跳发送任务
        this.stopHeartbeat()
        // 2. 若在握手完成前断开，则拒绝 connect Promise
        if (!settled) {
          settled = true
          reject(new Error(`WebSocket 在握手完成前关闭 (code=${ev.code})`))
        }
        // 3. 向所有断线监听器广播断开原因
        for (const fn of this.closeListeners) {
          fn(ev.reason || `连接已断开 (code=${ev.code})`)
        }
      }
    })
  }

  /** 将业务消息封装为 ClientMsg 并经加密通道发送至服务端 */
  public send(msgId: number, bodyBytes: Uint8Array = new Uint8Array(0)): void {
    // 1. 校验 WebSocket 处于打开状态且加密握手已完成
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN || !this.codec?.isHandshakeDone()) {
      throw new Error('网络连接尚未就绪')
    }
    // 2. 序列化 ClientMsg 协议信封
    const packet = proto.ClientMsg.encode(
      proto.ClientMsg.create({ msgId, body: bodyBytes }),
    ).finish()
    // 3. 加密封帧并通过 WebSocket 发送
    this.ws.send(this.codec.encodeFrame(packet))
  }

  /** 主动断开当前 WebSocket 连接并释放心跳与事件绑定 */
  public disconnect(): void {
    // 1. 停止心跳定时器
    this.stopHeartbeat()
    // 2. 解绑事件句柄并关闭尚未关闭的底层连接
    if (this.ws) {
      const old = this.ws
      this.ws = null
      old.onopen = null
      old.onmessage = null
      old.onerror = null
      old.onclose = null
      if (old.readyState === WebSocket.OPEN || old.readyState === WebSocket.CONNECTING) {
        old.close()
      }
    }
    // 3. 清空会话编解码器引用
    this.codec = null
  }

  /** 启动 10 秒周期的心跳保活发送定时器 */
  private startHeartbeat(): void {
    // 1. 先清理旧定时器避免重复并发发送心跳
    this.stopHeartbeat()
    // 2. 定时检测连接就绪状态并发送携带本地时间戳的心跳包
    this.heartbeatTimer = window.setInterval(() => {
      // 1. 仅在通道已打开且加密握手完成时发送心跳请求
      if (this.ws && this.ws.readyState === WebSocket.OPEN && this.codec?.isHandshakeDone()) {
        const body = proto.HeartBeatReq.encode(
          proto.HeartBeatReq.create({ clientTime: Date.now() }),
        ).finish()
        this.send(proto.MsgId.MsgHeartBeatReq, body)
      }
    }, 10_000)
  }

  /** 停止并清除当前运行中的心跳定时器 */
  private stopHeartbeat(): void {
    // 1. 若存在有效心跳定时器句柄则销毁并置空
    if (this.heartbeatTimer !== null) {
      clearInterval(this.heartbeatTimer)
      this.heartbeatTimer = null
    }
  }
}
