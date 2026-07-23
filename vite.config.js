import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/kaifeng-family-travel-2026/',
  server: {
    host: '0.0.0.0',
    port: 5173
  }
})
