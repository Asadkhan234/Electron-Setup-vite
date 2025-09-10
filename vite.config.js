import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  root: '.',
  plugins: [react()],
  base: './',
  publicDir: 'public',
  build: {
    outDir: 'Electron/dist',
    emptyOutDir: true
  }
})
