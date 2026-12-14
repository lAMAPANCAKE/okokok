import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages pubblica l'app sotto /okokok/ (nome del repository): `vite build --mode pages`
export default defineConfig(({ mode }) => {
  const base = mode === 'pages' ? '/okokok/' : '/'
  // Il sito pubblicato senza Supabase mostra solo "Configurazione mancante": meglio fermare la build
  if (mode === 'pages') {
    const env = loadEnv(mode, process.cwd(), 'VITE_')
    if (!env.VITE_SUPABASE_URL || !env.VITE_SUPABASE_ANON_KEY) {
      throw new Error('Build per GitHub Pages senza VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY: crea .env.pages.local (vedi .env.example)')
    }
  }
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
        background_color: '#f5f5f7',
        theme_color: '#f5f5f7',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
      },
      workbox: {
        // Le chiamate a Supabase non vanno mai in cache: dati personali e sempre aggiornati.
        // /okokok/tsunami/ è un'altra app ospitata nella stessa pagina GitHub: non va servita da qui
        navigateFallbackDenylist: [/^\/auth/, /^\/okokok\/tsunami\//],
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
