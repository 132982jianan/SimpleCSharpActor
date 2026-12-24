<script setup lang="ts">
import { useGameStore } from './stores/gameStore'
import LoginView from './components/LoginView.vue'
import LobbyView from './components/LobbyView.vue'
import GomokuBoardView from './components/GomokuBoardView.vue'
import ShopModal from './components/ShopModal.vue'
import RankModal from './components/RankModal.vue'
import ReplayModal from './components/ReplayModal.vue'

/** 注入全局游戏状态仓库以驱动顶层页面切换、业务弹窗与全局提示 */
// 1. 获取全局 Pinia 游戏状态仓库实例
const store = useGameStore()
</script>

<template>
  <div class="app-root">
    <LoginView v-if="store.screen === 'login'" />
    <LobbyView v-else-if="store.screen === 'lobby'" />
    <GomokuBoardView v-else />

    <ShopModal v-if="store.activeModal === 'shop'" />
    <RankModal v-if="store.activeModal === 'rank'" />
    <ReplayModal v-if="store.activeModal === 'replay'" />

    <div v-if="store.toast" class="toast" :class="store.toastKind">{{ store.toast }}</div>
  </div>
</template>
