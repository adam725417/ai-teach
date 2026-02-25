import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // GitHub Pages 部署必要設定：設定為你的 repo 名稱
  base: '/ai-teach/',
})
