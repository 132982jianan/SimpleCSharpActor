import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './style.css'

/** 初始化并挂载前端 Vue 根应用实例 */
// 1. 创建根组件应用实例
const app = createApp(App)
// 2. 注册 Pinia 全局状态管理插件
app.use(createPinia())
// 3. 挂载应用至页面 #app 根节点
app.mount('#app')
