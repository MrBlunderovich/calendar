import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from GitHub Pages at /calendar/
export default defineConfig({
  base: '/calendar/',
  plugins: [react(), tailwindcss()],
})
