import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base is set for GitHub Pages project site: https://<user>.github.io/loreforge/
export default defineConfig({
  base: '/loreforge/',
  plugins: [react()],
})
