import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png', 'push-sw.js'],
      manifest: {
        name: 'Takeoff — English',
        short_name: 'Takeoff',
        description: "Apprends la grammaire anglaise avec des explications en français.",
        lang: 'fr',
        theme_color: '#f4efe6',
        background_color: '#141210',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        // Tout ce qu'il faut pour marcher sans réseau, polices comprises (woff : vieux navigateurs, inutile).
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        globIgnores: ['**/*vietnamese*'],
        maximumFileSizeToCacheInBytes: 5_000_000,
        navigateFallbackDenylist: [/^\/api\//],
        // Notifications des rappels quotidiens
        importScripts: ['push-sw.js'],
        runtimeCaching: [
          {
            // Phrases enregistrées : gardées dès la première écoute. Safari les demande par morceaux (rangeRequests).
            urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith('/voice/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'voice',
              rangeRequests: true,
              cacheableResponse: { statuses: [200] },
              expiration: { maxEntries: 3000, purgeOnQuotaError: true }
            }
          }
        ]
      }
    })
  ]
});
