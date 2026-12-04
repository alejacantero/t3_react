// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// En desarrollo y en "preview", /api se redirige al backend Express (puerto 4000)
const apiProxy = { '/api': { target: 'http://localhost:4000', changeOrigin: true } }

export default defineConfig({
  server: { proxy: apiProxy },
  preview: { proxy: apiProxy },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // El service worker nunca debe responder /api, robots.txt ni sitemap.xml con el index.html
      workbox: { navigateFallbackDenylist: [/^\/api\//, /^\/robots\.txt$/, /^\/sitemap\.xml$/] },
      manifest: {
        name: 'Navaja Azul',
        short_name: 'Navaja Azul',
        description: 'Barbería clásica: reserva tu cita y administra la agenda.',
        lang: 'es',
        theme_color: '#1f4a8a',
        background_color: '#f6f8fb',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      devOptions: { enabled: false },
    }),
  ],
})