import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves this project from the repository name, not the domain root.
export default defineConfig({
  base: '/github-music-player/',
  plugins: [react(), tailwindcss()],
})

