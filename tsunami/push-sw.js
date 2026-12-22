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
