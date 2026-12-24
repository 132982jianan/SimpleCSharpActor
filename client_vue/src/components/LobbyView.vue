<script setup lang="ts">
import { useGameStore } from '../stores/gameStore'
import { getFreeShopBeans, globalConfig } from '../config/configTables'

/** 初始化大厅展示所需的全局状态与规则配置文案 */
// 1. 注入全局游戏状态仓库
const store = useGameStore()
// 2. 从静态配置表读取免费豆子数及胜负积分增减展示文案
const freeShopBeans = getFreeShopBeans()
const winDeltaText = globalConfig.scoreWinDelta >= 0 ? `+${globalConfig.scoreWinDelta}` : `${globalConfig.scoreWinDelta}`
const loseDeltaText = globalConfig.scoreLoseDelta >= 0 ? `+${globalConfig.scoreLoseDelta}` : `${globalConfig.scoreLoseDelta}`
</script>

<template>
  <div class="lobby-page">
    <header class="topbar">
      <div class="topbar-left">
        <span class="logo">清风棋亭</span>
        <span class="sector-pill">{{ globalConfig.defaultSectorName }}</span>
        <span class="clock-pill">逻辑时钟 {{ store.logicalTimeText }}</span>
      </div>
      <div class="topbar-right" v-if="store.player">
        <div class="stat-chip">
          <span class="label">棋手</span>
          <strong>{{ store.player.nickname }}</strong>
        </div>
        <div class="stat-chip gold">
          <span class="label">欢乐豆</span>
          <strong>{{ store.player.beans }}</strong>
        </div>
        <div class="stat-chip jade">
          <span class="label">竞技积分</span>
          <strong>{{ store.player.score }}</strong>
        </div>
        <div class="stat-chip">
          <span class="label">战绩</span>
          <strong>{{ store.player.wins }}胜 {{ store.player.losses }}负 {{ store.player.draws }}和</strong>
        </div>
        <button class="btn-ghost" @click="store.logout()">退出</button>
      </div>
    </header>

    <main class="lobby-main">
      <section class="hero-card">
        <div class="hero-ornament">五子连珠</div>
        <h2>经典五子棋 · 双人快速匹配</h2>
        <p class="hero-desc">
          {{ globalConfig.boardSize }}×{{ globalConfig.boardSize }} 标准棋盘 · 随机黑白 · 黑棋先手无禁手 · 入场 {{ globalConfig.matchEntryFee }} 豆 · 胜 {{ winDeltaText }} / 负 {{ loseDeltaText }} 积分 · {{ globalConfig.replayRetentionHours }} 小时棋谱回放
        </p>

        <div class="match-actions">
          <button v-if="!store.matching" class="btn-primary btn-lg" @click="store.startMatch()">
            开始快速匹配（入场 {{ globalConfig.matchEntryFee }} 豆）
          </button>
          <div v-else class="matching-box">
            <span class="spinner"></span>
            <span>正在匹配棋友（队列人数：{{ store.queueSize }}）...</span>
            <button class="btn-danger" @click="store.cancelMatch()">取消匹配并退豆</button>
          </div>
        </div>
      </section>

      <section class="quick-grid">
        <button class="feature-card" @click="store.openShop()">
          <div class="feature-icon">🎁</div>
          <div class="feature-title">棋亭商城</div>
          <div class="feature-sub">每日免费领 {{ freeShopBeans }} 豆 · 模拟购豆</div>
        </button>
        <button class="feature-card" @click="store.openRank(1)">
          <div class="feature-icon">🏆</div>
          <div class="feature-title">双维度排行榜</div>
          <div class="feature-sub">Redis ZSet 积分榜 / 豆子榜</div>
        </button>
        <button class="feature-card" @click="store.openReplayList()">
          <div class="feature-icon">📜</div>
          <div class="feature-title">{{ globalConfig.replayRetentionHours }} 小时棋谱回放</div>
          <div class="feature-sub">复盘近 {{ globalConfig.replayRetentionHours }} 逻辑小时终局对弈</div>
        </button>
      </section>
    </main>
  </div>
</template>
