import forge from 'node-forge'

/**
 * 与 C# (.NET 8) 服务端 CryptSession 字节级对齐的客户端混合加密与 varint32 编解码器：
 * 1. 生成 1024-bit RSA 密钥对，导出 X.509 SPKI DER 公钥附加 varint32 包头发送至 Game；
 * 2. 收到服务端首包后以 RSAES-PKCS1-V1_5 解密获得 16 字节 AES-128 密钥；
 * 3. 握手完成后全帧采用 AES-128-ECB-PKCS5Padding 加解密并附加 varint32 长度前缀。
 */
export class CryptClientCodec {
  private rsaKeyPair: forge.pki.rsa.KeyPair | null = null
  private aesKeyBinary: string | null = null
  private recvBuffer: Uint8Array = new Uint8Array(0)

  /** 判断 RSA/AES 混合加密握手是否已完成 */
  public isHandshakeDone(): boolean {
    // 1. 以是否已解密拿到会话 AES 密钥作为握手完成依据
    return this.aesKeyBinary !== null
  }

  /** 生成客户端 RSA 公钥握手帧并附加 varint32 长度前缀 */
  public createHandshakeFrame(): Uint8Array {
    // 1. 生成 1024-bit RSA 密钥对并暂存私钥供后续解密 AES 密钥
    this.rsaKeyPair = forge.pki.rsa.generateKeyPair({ bits: 1024, e: 0x10001 })
    // 2. 将公钥转换为 X.509 SPKI DER 二进制格式
    const asn1Pub = forge.pki.publicKeyToAsn1(this.rsaKeyPair.publicKey)
    const derBinary = forge.asn1.toDer(asn1Pub).getBytes()
    // 3. 为公钥 DER 字节流添加 varint32 长度头并返回完整握手帧
    return prependVarint32(binaryStringToBytes(derBinary))
  }

  /** 使用已协商的 AES-128-ECB 密钥加密业务明文并封帧 */
  public encodeFrame(plainBytes: Uint8Array): Uint8Array {
    // 1. 校验 AES 会话密钥已完成握手，未就绪则拒绝发包
    if (!this.aesKeyBinary) {
      throw new Error('AES 密钥尚未完成握手，无法发送加密帧')
    }
    // 2. 使用 AES-ECB（PKCS5Padding）加密明文载荷
    const cipher = forge.cipher.createCipher('AES-ECB', this.aesKeyBinary)
    cipher.start()
    cipher.update(forge.util.createBuffer(bytesToBinaryString(plainBytes), 'raw'))
    cipher.finish()
    // 3. 将密文转为字节数组并拼接 varint32 长度前缀
    return prependVarint32(binaryStringToBytes(cipher.output.getBytes()))
  }

  /** 写入网络二进制分片，完成粘包拆包、握手解密或业务消息解密 */
  public feedChunk(chunk: Uint8Array): { handshakeJustFinished: boolean; payloads: Uint8Array[] } {
    // 1. 将新到达的数据分片追加到接收缓冲区并初始化结果容器
    this.recvBuffer = concatBytes(this.recvBuffer, chunk)
    const payloads: Uint8Array[] = []
    let handshakeJustFinished = false

    // 2. 循环尝试从缓冲区头部拆出完整的 varint32 长度前缀帧
    while (true) {
      const frame = tryReadVarint32Frame(this.recvBuffer)
      if (!frame) break
      this.recvBuffer = frame.remaining

      // 3. 握手未完成时，用 RSA 私钥解密首帧并校验 16 字节 AES-128 会话密钥
      if (!this.aesKeyBinary) {
        if (!this.rsaKeyPair) throw new Error('缺少 RSA 密钥对')
        const rawAesKeyBin = this.rsaKeyPair.privateKey.decrypt(
          bytesToBinaryString(frame.body),
          'RSAES-PKCS1-V1_5',
        )
        if (rawAesKeyBin.length !== 16) {
          throw new Error(`非法 AES 密钥长度: ${rawAesKeyBin.length}`)
        }
        this.aesKeyBinary = rawAesKeyBin
        handshakeJustFinished = true
        continue
      }

      // 4. 握手完成后，使用 AES-ECB 解密业务密文帧并收集明文载荷
      const decipher = forge.cipher.createDecipher('AES-ECB', this.aesKeyBinary)
      decipher.start()
      decipher.update(forge.util.createBuffer(bytesToBinaryString(frame.body), 'raw'))
      if (!decipher.finish()) {
        throw new Error('AES 解密失败')
      }
      payloads.push(binaryStringToBytes(decipher.output.getBytes()))
    }

    // 5. 返回本次调用的握手状态变化与解出的业务明文列表
    return { handshakeJustFinished, payloads }
  }
}

/** 为字节数组头部编码并拼接 varint32 变长长度前缀 */
function prependVarint32(body: Uint8Array): Uint8Array {
  // 1. 按 7 位分组将消息体长度编码为 varint32 字节序列
  const header: number[] = []
  let value = body.length >>> 0
  while (true) {
    if ((value & ~0x7f) === 0) {
      header.push(value)
      break
    }
    header.push((value & 0x7f) | 0x80)
    value >>>= 7
  }
  // 2. 分配目标数组并依次写入长度头与消息体
  const out = new Uint8Array(header.length + body.length)
  out.set(header, 0)
  out.set(body, header.length)
  return out
}

/** 尝试从缓冲区起始位置读取一个完整的 varint32 长度前缀帧 */
function tryReadVarint32Frame(buf: Uint8Array): { body: Uint8Array; remaining: Uint8Array } | null {
  // 1. 逐字节解析最多 5 字节的 varint32 长度前缀
  let length = 0
  let shift = 0
  let headerBytes = 0
  for (let i = 0; i < Math.min(buf.length, 5); i++) {
    const b = buf[i]
    length |= (b & 0x7f) << shift
    headerBytes++
    // 2. 读到终止位后校验缓冲区剩余长度是否已包含完整帧体
    if ((b & 0x80) === 0) {
      if (buf.length < headerBytes + length) return null
      // 3. 切片返回当前帧体与剩余待处理字节
      return {
        body: buf.subarray(headerBytes, headerBytes + length),
        remaining: buf.subarray(headerBytes + length),
      }
    }
    shift += 7
  }
  return null
}

/** 合并两段 Uint8Array 字节数组 */
function concatBytes(a: Uint8Array, b: Uint8Array): Uint8Array {
  // 1. 任一段为空时直接返回另一段，避免冗余拷贝
  if (a.length === 0) return b
  if (b.length === 0) return a
  // 2. 分配新缓冲区并依次拷贝前后两段字节
  const merged = new Uint8Array(a.length + b.length)
  merged.set(a, 0)
  merged.set(b, a.length)
  return merged
}

/** 将 node-forge 二进制字符串转换为 Uint8Array 字节数组 */
function binaryStringToBytes(bin: string): Uint8Array {
  // 1. 逐字符提取低 8 位字节并填充至新数组
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i) & 0xff
  return bytes
}

/** 将 Uint8Array 字节数组转换为 node-forge 二进制字符串 */
function bytesToBinaryString(bytes: Uint8Array): string {
  // 1. 逐字节映射为单字节字符并拼接返回
  let str = ''
  for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i])
  return str
}
