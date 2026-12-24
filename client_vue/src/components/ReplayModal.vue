<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { useGameStore } from '../stores/gameStore'
import { globalConfig } from '../config/configTables'

const store = useGameStore()
const cursor = ref(0)
const playing = ref(false)
let timer: number | null = null

/** 获取当前回放棋谱使用的棋盘尺寸 */
const boardSize = computed(() =>
  // 1. 优先读取当前棋谱摘要中的棋盘边长，缺省时回退全局配置
  store.currentReplaySummary?.boardSize || globalConfig.boardSize,
)

/** 生成回放棋盘行列网格坐标索引序列 */
const gridCoords = computed(() =>
  // 1. 按回放棋盘边长生成从 0 到 boardSize - 1 的坐标数组
  Array.from({ length: boardSize.value }, (_, i) => i),
)

/** 根据当前回放步数游标重建棋盘落子状态 */
const replayBoard = computed(() => {
  // 1. 初始化全空一维棋盘数组
  const arr = Array(boardSize.value * boardSize.value).fill(0)
  // 2. 按序重放游标之前的全部落子动作并写入对应棋子颜色
  for (let i = 0; i < cursor.value && i < store.currentReplayActions.length; i++) {
    const a = store.currentReplayActions[i]
    if (a.kind === 1) {
      arr[a.y * boardSize.value + a.x] = a.color
    }
  }
  // 3. 返回当前游标位置对应的棋盘快照
  return arr
})

/** 生成当前回放步数对应的中文解说文案 */
const currentActionText = computed(() => {
  // 1. 游标在起点时返回开局提示，动作不存在时返回空字符串
  if (cursor.value === 0) return '开局初始棋盘'
  const a = store.currentReplayActions[cursor.value - 1]
  if (!a) return ''
  // 2. 识别执子方并按动作枚举拼接对应步骤说明
  const side = a.color === 1 ? '黑棋' : '白棋'
  switch (a.kind) {
    case 1:
      return `第 ${cursor.value} 步：${side} 落子 (${a.x}, ${a.y})`
    case 2:
      return `第 ${cursor.value} 步：${side} 认输`
    case 3:
      return `第 ${cursor.value} 步：${side} 发起求和`
    case 4:
      return `第 ${cursor.value} 步：${side} 拒绝求和`
    case 5:
      return `第 ${cursor.value} 步：${side} 同意和棋`
    default:
      return ''
  }
})

/** 停止棋谱自动播放并清理播放定时器 */
function stopPlay() {
  // 1. 更新播放状态标记为暂停
  playing.value = false
  // 2. 若存在运行中的播放定时器则清除并置空
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

/** 切换棋谱自动播放与暂停状态 */
function togglePlay() {
  // 1. 若当前正在播放则立即停止并返回
  if (playing.value) {
    stopPlay()
    return
  }
  // 2. 若游标已在终局位置则归零从头播放
  if (cursor.value >= store.currentReplayActions.length) cursor.value = 0
  // 3. 标记播放中并启动每 600 毫秒步进一手的定时器
  playing.value = true
  timer = window.setInterval(() => {
    // 1. 未到终局时推进游标，到达末尾后自动停止播放
    if (cursor.value < store.currentReplayActions.length) {
      cursor.value++
    } else {
      stopPlay()
    }
  }, 600)
}

/** 将终局毫秒时间戳格式化为北京时间月日时分字符串 */
function formatTs(ms: number): string {
  // 1. 按 Asia/Shanghai 时区 24 小时制格式化时间戳
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(ms))
}

/** 监听当前回放动作列表变化，切换棋谱时自动停播并定位至终局画面 */
watch(
  () =>
    // 1. 追踪当前加载的回放动作序列引用变化
    store.currentReplayActions,
  () => {
    // 1. 停止旧棋谱的自动播放定时器
    stopPlay()
    // 2. 将播放游标移至最后一步以默认预览终局棋面
    cursor.value = store.currentReplayActions.length
  },
)

/** 组件卸载时清理自动播放定时器 */
onUnmounted(stopPlay)
</script>

<template>
  <div class="modal-backdrop" @click.self="store.activeModal = 'none'">
    <div class="modal-box xwide">
      <div class="modal-header">
        <h3>{{ globalConfig.replayRetentionHours }} 逻辑小时五子棋棋谱回放</h3>
        <button class="btn-ghost" @click="store.activeModal = 'none'">关闭</button>
      </div>

      <div class="replay-layout">
        <div class="replay-list">
          <div
            v-for="g in store.replayList"
            :key="g.replayId"
            class="replay-item"
            :class="{ selected: store.currentReplaySummary?.replayId === g.replayId }"
            @click="store.loadReplay(g.replayId)"
          >
            <div class="replay-title">
              棋谱 #{{ g.replayId }} · {{ g.players.map((p) => (p.color === 1 ? '⚫' : '⚪') + p.nickname).join(' vs ') }}
            </div>
            <div class="replay-meta">
              {{ g.moveCount }} 手 · 终局 {{ formatTs(g.endedAt) }}
            </div>
          </div>
          <div v-if="store.replayList.length === 0" class="chat-empty">近 {{ globalConfig.replayRetentionHours }} 逻辑小时暂无终局棋谱</div>
        </div>

        <div class="replay-viewer">
          <template v-if="store.currentReplaySummary">
            <svg class="goban-svg small" viewBox="0 0 600 600">
              <rect x="0" y="0" width="600" height="600" rx="10" fill="#e5b974" />
              <g stroke="#5b3b14" stroke-width="1.2">
                <line v-for="i in gridCoords" :key="'rh-' + i" :x1="30" :y1="30 + i * 38.571" :x2="570" :y2="30 + i * 38.571" />
                <line v-for="i in gridCoords" :key="'rv-' + i" :x1="30 + i * 38.571" :y1="30" :x2="30 + i * 38.571" :y2="570" />
              </g>
              <g v-for="y in gridCoords" :key="'rr-' + y">
                <g v-for="x in gridCoords" :key="'rc-' + x + '-' + y">
                  <circle
                    v-if="replayBoard[y * boardSize + x] !== 0"
                    :cx="30 + x * 38.571"
                    :cy="30 + y * 38.571"
                    r="15.5"
                    :fill="replayBoard[y * boardSize + x] === 1 ? '#18181b' : '#f8fafc'"
                    :stroke="replayBoard[y * boardSize + x] === 1 ? '#000' : '#94a3b8'"
                  />
                </g>
              </g>
            </svg>
            <div class="replay-status">{{ currentActionText }}</div>
            <div class="replay-controls">
              <button class="btn-ghost" @click="stopPlay(); cursor = 0">起点</button>
              <button class="btn-ghost" @click="stopPlay(); cursor = Math.max(0, cursor - 1)">上一步</button>
              <button class="btn-primary" @click="togglePlay()">{{ playing ? '暂停' : '自动播放' }}</button>
              <button class="btn-ghost" @click="stopPlay(); cursor = Math.min(store.currentReplayActions.length, cursor + 1)">下一步</button>
              <button class="btn-ghost" @click="stopPlay(); cursor = store.currentReplayActions.length">终局</button>
            </div>
          </template>
          <div v-else class="chat-empty">点击左侧棋谱即可开始复盘</div>
        </div>
      </div>
    </div>
  </div>
</template>
