import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          let filename = 'assets/[name][extname]'
          if (assetInfo.name === 'entry') {
            filename = 'index.[extname]'
          }
          return filename
        }
      }
    }
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})