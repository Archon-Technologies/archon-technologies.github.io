import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
    open: true,
    strictPort: true,
    hmr: {
      overlay: false
    }
  },
  optimizeDeps: {
    force: true
  },
  build: {
    commonjsOptions: {
      include: []
    }
  },
  logLevel: 'info',
})
