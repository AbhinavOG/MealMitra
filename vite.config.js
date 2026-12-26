import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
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