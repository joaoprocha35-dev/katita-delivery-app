import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        // Habilita a API moderna do Sass
        api: 'modern',
        // Silencia avisos de pacotes dentro de node_modules (como o Bootstrap)
        quietDeps: true
      }
    }
  }
})