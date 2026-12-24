interface GameAddressResponse {
  ip?: string
  port?: number
}

/** 向 Portal 入口服务查询可用 Game 节点并拼装 WebSocket 连接地址 */
export async function fetchGameWsUrl(portalBaseUrl = ''): Promise<string> {
  // 1. 清理 Portal 基础地址尾部斜杠并拼装 /game 查询路径
  const base = portalBaseUrl.trim().replace(/\/+$/, '')
  const url = base ? `${base}/game` : '/game'
  // 2. 发起无缓存 GET 请求并检查 HTTP 响应状态
  const response = await fetch(url, { method: 'GET', cache: 'no-store' })
  if (!response.ok) {
    throw new Error(`请求 Portal 失败: HTTP ${response.status}`)
  }
  // 3. 解析响应 JSON 并校验返回的 Game 节点 IP 与端口
  const { ip, port } = (await response.json()) as GameAddressResponse
  if (!ip || !port) {
    throw new Error('集群尚未就绪（Portal 未返回可用 Game 节点）')
  }
  // 4. 兼容 IPv6 地址方括号格式并拼装最终 ws:// 地址
  const host = ip.includes(':') && !ip.startsWith('[') ? `[${ip}]` : ip
  return `ws://${host}:${port}/ws`
}
