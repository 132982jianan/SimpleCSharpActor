import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/game': 'http://127.0.0.1:20000',
      '/health': 'http://127.0.0.1:20000',
    },
  },
})
