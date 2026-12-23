// Apertura dell'app: con la rete si prende sempre la pagina appena pubblicata,
// senza rete (o se non risponde entro 4 secondi) quella salvata sul telefono.
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate' || e.request.method !== 'GET') return
  e.respondWith((async () => {
    const rete = fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then((r) => {
      if (!r.ok || r.redirected) throw new Error('pagina non disponibile')
      return r
    })
    try {
      return await Promise.race([rete, new Promise((_, no) => setTimeout(() => no(new Error('lenta')), 4000))])
    } catch {
      const salvata = await caches.match(new URL('index.html', self.registration.scope).href, { ignoreSearch: true })
      return salvata ?? rete.catch(() => fetch(e.request))
    }
  })())
})

// Gestione delle notifiche push, importata nel service worker generato da Workbox.
self.addEventListener('push', (event) => {
  let dati = {}
  try {
    dati = event.data ? event.data.json() : {}
  } catch {
    dati = { titolo: event.data ? event.data.text() : 'Nuova notifica' }
  }
  const titolo = dati.titolo || 'Tsunami'
  event.waitUntil(
    self.registration.showNotification(titolo, {
      body: dati.testo || '',
      icon: 'icona-192.png',
      badge: 'icona-192.png',
      tag: dati.id ? `notifica-${dati.id}` : undefined,
      data: { link: dati.link || '/notifiche' },
    }),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  // I link salvati sono relativi all'app (es. /notifiche): li risolviamo sotto lo scope, che include il percorso base
  const link = (event.notification.data?.link || '/notifiche').replace(/^\//, self.registration.scope.includes('/okokok/') ? '#/' : '')
  const destinazione = new URL(link, self.registration.scope).href
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((finestre) => {
      for (const f of finestre) {
        if (f.url.startsWith(self.registration.scope) && 'focus' in f) {
          f.navigate(destinazione)
          return f.focus()
        }
      }
      return self.clients.openWindow(destinazione)
    }),
  )
})
