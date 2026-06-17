import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // Production is served as a GitHub project page at
  // patricksenter.github.io/creative-portfolio/ ; dev stays at root.
  base: command === 'build' ? '/creative-portfolio/' : '/',
  plugins: [react()],
  server: {
    port: 5175,
    strictPort: true,
  },
}))
