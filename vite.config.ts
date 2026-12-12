import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages pubblica l'app sotto /okokok/ (nome del repository): `vite build --mode pages`
export default defineConfig(({ mode }) => {
  const base = mode === 'pages' ? '/okokok/' : '/'
  return {
  base,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'push-sw.js'],
      manifest: {
        name: 'Gestionale Eventi',
        short_name: 'Gestionale',
        description: 'Gestione operativa interna: turni, ore e compensi',
        lang: 'it',
        start_url: base,
        scope: base,
        display: 'standalone',
        background_color: '#faf8f5',
        theme_color: '#7a1f33',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
      },
      workbox: {
        // Le chiamate a Supabase non vanno mai in cache: dati personali e sempre aggiornati.
        navigateFallbackDenylist: [/^\/auth/],
        runtimeCaching: [],
        // ExcelJS (~940 kB) serve solo nella schermata Importa, che richiede rete:
        // fuori dal precache, si scarica al primo uso.
        globIgnores: ['**/exceljs.min-*.js'],
        // Gestori di push e clic sulle notifiche
        importScripts: ['push-sw.js'],
      },
    }),
  ],
  }
})
