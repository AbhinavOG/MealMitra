import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  // Local dev serves at '/', production build is hosted at /MealMitra/ on GitHub Pages
  base: command === 'serve' ? '/' : '/MealMitra/',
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
}))