<script setup lang="ts">
import { ref } from 'vue'
import { useGameStore } from '../stores/gameStore'
import { globalConfig } from '../config/configTables'

/** 初始化登录视图状态与默认随机测试账号 */
// 1. 注入全局仓库并读取默认区服名与棋盘规格展示文案
const store = useGameStore()
const sectorName = globalConfig.defaultSectorName
const boardLabel = `${globalConfig.boardSize}×${globalConfig.boardSize}`
// 2. 初始化随机调试账号名与可选自定义 Portal 地址输入状态
const name = ref('棋客_' + Math.floor(1000 + Math.random() * 9000))
const portal = ref('')

/** 提交登录表单并触发完整登录与建连流程 */
function onSubmit() {
  // 1. 调用全局状态仓库登录方法传入账号名与可选 Portal 地址
  store.login(name.value, portal.value)
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="brand-badge">SimpleCSharpActor · .NET 8 Actor 集群</div>
      <h1 class="brand-title">清风棋亭 · 经典五子棋</h1>
      <p class="brand-sub">RSA/AES 加密长连接 · {{ boardLabel }} 无禁手 · 跨服无感重连</p>

      <form class="login-form" @submit.prevent="onSubmit">
        <label class="field">
          <span>棋手账号名（调试登录）</span>
          <input v-model="name" type="text" maxlength="32" placeholder="输入任意账号名即可建档" required />
        </label>
        <label class="field">
          <span>Portal 地址（留空默认走代理 /game）</span>
          <input v-model="portal" type="text" placeholder="例如 http://127.0.0.1:20000" />
        </label>
        <button class="btn-primary btn-lg" type="submit" :disabled="store.loading">
          {{ store.loading ? `正在握手并进入 ${sectorName}...` : `进入 ${sectorName} 棋亭` }}
        </button>
      </form>
    </div>
  </div>
</template>
