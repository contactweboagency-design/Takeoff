// Rappels quotidiens : affichage des notifications envoyées par le serveur (Web Push).
// Chargé par le service worker généré (workbox importScripts).
function timeLeft(ms) {
  const min = Math.max(1, Math.round(ms / 60000));
  return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`;
}

self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { body: event.data ? event.data.text() : '' };
  }
  const title = data.title || 'Takeoff';
  // Le temps qui reste est calculé à l'affichage : juste même si le téléphone était éteint.
  const live = data.template && data.deadline > Date.now() ? data.template.replace('{reste}', timeLeft(data.deadline - Date.now())) : data.body;
  // Pastille sur l'icône de l'app, retirée à l'ouverture (src/engine/reminders.ts).
  if (self.navigator.setAppBadge) event.waitUntil(self.navigator.setAppBadge(1).catch(() => {}));
  event.waitUntil(
    self.registration.showNotification(title, {
      body: live || 'Une petite séance d’anglais aujourd’hui ?',
      icon: data.icon || '/icon-192.png',
      renotify: true,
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
