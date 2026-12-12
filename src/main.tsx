import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import './index.css'
import App from './App'

registerSW({ immediate: true })

// Dopo una nuova pubblicazione i chunk con gli hash vecchi non esistono più:
// ricarica una volta per prendere l'index aggiornato (al massimo ogni 10 s, niente loop).
window.addEventListener('vite:preloadError', (evento) => {
  const ultimo = Number(sessionStorage.getItem('ricarica-chunk') ?? 0)
  if (Date.now() - ultimo < 10_000) return
  evento.preventDefault()
  sessionStorage.setItem('ricarica-chunk', String(Date.now()))
  window.location.reload()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
