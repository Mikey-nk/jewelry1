import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    fs: {
      // Allow serving files from project root and the repository root with images
      allow: ['.', 'd:/jewelry']
    }
  }
})
