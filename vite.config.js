import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// build 时使用 GitHub Pages 仓库子路径，dev 时保持根路径，确保本地开发正常。
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/wenshan-nightlife-prototype/' : '/',
  plugins: [react()],
}))
