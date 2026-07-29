import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// cacheDir is redirected outside the OneDrive-synced project folder for local
// dev only — running Vite's dev-server cache inside a live-synced folder is a
// known source of flaky dependency-optimizer crashes on Windows. Skipped on
// Vercel (and any other CI), where this absolute Windows path doesn't exist
// and isn't needed — Vite's default node_modules/.vite cache works fine in an
// ephemeral build container. optimizeDeps.include pins the full dependency
// set so the initial scan never needs a second, browser-only re-optimization
// pass.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  ...(process.env.VERCEL ? {} : { cacheDir: 'C:/Users/niths/.vite-cache/nk-art-gallery' }),
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-dom/client', 'motion/react', 'react-router-dom'],
  },
})
