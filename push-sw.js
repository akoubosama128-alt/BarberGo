self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('push', (e) => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.title || 'Barber Go',
    { body: d.body || '', icon: 'icons/Icon-192.png', tag: d.tag, dir: 'rtl' }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.openWindow(new URL('./', self.location).href));
});
