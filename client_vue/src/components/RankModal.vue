<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '../stores/gameStore'
import { getRankConfig, getRankConfigList } from '../config/configTables'

const store = useGameStore()
const rankConfigs = getRankConfigList()

/** 获取当前选中排行榜类型对应的配置元数据 */
const activeRankConfig = computed(() =>
  // 1. 按当前选中的榜单类型从配置表检索描述信息
  getRankConfig(store.rankType),
)
</script>

<template>
  <div class="modal-backdrop" @click.self="store.activeModal = 'none'">
    <div class="modal-box wide">
      <div class="modal-header">
        <h3>全服排行榜</h3>
        <div class="tab-bar">
          <button
            v-for="rc in rankConfigs"
            :key="rc.rankId"
            class="btn-ghost"
            :class="{ 'btn-primary': store.rankType === rc.rankId }"
            @click="store.openRank(rc.rankId)"
          >
            {{ rc.name }}
          </button>
        </div>
        <button class="btn-ghost" @click="store.activeModal = 'none'">关闭</button>
      </div>

      <div class="rank-self">
        我的排名：<strong>{{ store.myRank > 0 ? '第 ' + store.myRank + ' 名' : '暂未上榜' }}</strong>
        · 当前数值：<strong>{{ store.myRankScore }}</strong>
        <span v-if="activeRankConfig?.desc"> · {{ activeRankConfig.desc }}</span>
      </div>

      <table class="data-table">
        <thead>
          <tr>
            <th>名次</th>
            <th>棋手</th>
            <th>{{ store.rankType === 2 ? '欢乐豆' : '竞技积分' }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="e in store.rankEntries" :key="e.playerId">
            <td>#{{ e.rank }}</td>
            <td>{{ e.nickname }}</td>
            <td>{{ e.score }}</td>
          </tr>
          <tr v-if="store.rankEntries.length === 0">
            <td colspan="3" style="text-align: center">暂无榜单数据</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
