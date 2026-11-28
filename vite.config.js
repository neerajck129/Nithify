import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const proxy = { '/saavn': { target: env.MUSIC_API_PROXY_TARGET || 'https://saavn.sumit.co', changeOrigin: true, rewrite: (p) => p.replace(/^\/saavn/, '') } }
  return { plugins: [react()], server: { proxy }, preview: { proxy } }
})
