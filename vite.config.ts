import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// cacheDir is redirected outside the OneDrive-synced project folder — running
// Vite's dev-server cache inside a live-synced folder is a known source of
// flaky dependency-optimizer crashes on Windows. optimizeDeps.include pins the
// full dependency set so the initial scan never needs a second, browser-only
// re-optimization pass.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  cacheDir: 'C:/Users/niths/.vite-cache/nk-art-gallery',
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-dom/client', 'react-router-dom', 'motion/react'],
  },
})
