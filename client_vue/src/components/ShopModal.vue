<script setup lang="ts">
import { useGameStore } from '../stores/gameStore'
const store = useGameStore()

/** 将商品价格（单位：分）格式化为免费或模拟人民币展示文案 */
function formatPrice(fen: number): string {
  // 1. 0 分显示免费，非 0 时换算为保留两位小数的人民币金额并标注模拟
  return fen === 0 ? '免费' : `¥${(fen / 100).toFixed(2)}（模拟）`
}
</script>

<template>
  <div class="modal-backdrop" @click.self="store.activeModal = 'none'">
    <div class="modal-box wide">
      <div class="modal-header">
        <h3>棋亭商城 · 逻辑日 {{ store.shopDay }}</h3>
        <button class="btn-ghost" @click="store.activeModal = 'none'">关闭</button>
      </div>
      <div class="shop-grid">
        <div v-for="item in store.shopItems" :key="item.shopId" class="shop-card">
          <div class="shop-name">{{ item.name }}</div>
          <div class="shop-beans">+{{ item.beans }} 欢乐豆</div>
          <div class="shop-meta">
            <span>{{ formatPrice(item.priceFen) }}</span>
            <span>今日 {{ item.purchased }}/{{ item.dailyLimit }}</span>
          </div>
          <button
            class="btn-primary"
            :disabled="item.purchased >= item.dailyLimit"
            @click="store.buyShopItem(item)"
          >
            {{
              item.purchased >= item.dailyLimit
                ? '今日已领完'
                : item.priceFen === 0
                  ? '免费领取'
                  : '模拟购买'
            }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
