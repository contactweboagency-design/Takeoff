// Rappels quotidiens : affichage des notifications envoyées par le serveur (Web Push).
// Chargé par le service worker généré (workbox importScripts).
self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { body: event.data ? event.data.text() : '' };
  }
  const title = data.title || 'Takeoff';
  event.waitUntil(
    self.registration.showNotification(title, {
      body: data.body || 'Une petite séance d’anglais aujourd’hui ?',
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      tag: data.tag || 'takeoff',
      data: { url: data.url || '/' }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) {
          c.navigate(url).catch(() => {});
          return c.focus();
        }
      }
      return self.clients.openWindow(url);
    })
  );
});
