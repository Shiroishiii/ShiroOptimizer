// Frontend/shiro-optimizer/vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',          // ESSENCIAL para o Electron carregar assets no build
  server: {
    port: 5173,
    strictPort: true,  // garante a mesma porta que main.js espera
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
