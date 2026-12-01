import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Lets the site be opened through a Cloudflare quick tunnel
    // (`cloudflared tunnel --url http://localhost:5173`) for temporary
    // internet access — Vite otherwise rejects requests whose Host header
    // it doesn't recognize, and a quick tunnel's hostname is random per run.
    allowedHosts: ['.trycloudflare.com'],
    proxy: {
      // Local dev: the PHP API runs separately (`npm run api`, PHP's built-in
      // server on :8080). Proxying keeps requests same-origin from the
      // browser's perspective — no CORS headers or credentialed-fetch
      // wrangling needed, and it matches production, where Apache serves
      // both the built SPA and /api/*.php from one domain.
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        // The PHP dev server's docroot is the api/ folder itself (matching
        // its role in production: Apache serves it at /api on the same
        // docroot as the built SPA), so the /api prefix needs stripping here.
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});
