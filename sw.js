// Masroufi Service Worker — Web Push Notifications (no offline HTML caching so updates stay instant!)
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  let payload = {
    title: 'مصروفي — ما قيدتي والو اليوم!',
    body: 'دوز نهار كامل وما سجلت حتى مصروف، واش نسيتي شي حاجة؟',
    url: 'https://ycz669hbtz-dev.github.io/masroufi/'
  };
  try {
    if (event.data) {
      const parsed = event.data.json();
      payload = { ...payload, ...parsed };
    }
  } catch (e) {
    try {
      const txt = event.data.text();
      if (txt) payload.body = txt;
    } catch (e2) {}
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      tag: 'masroufi-daily-reminder',
      renotify: true,
      data: { url: payload.url }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || 'https://ycz669hbtz-dev.github.io/masroufi/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if (client.url.startsWith('https://ycz669hbtz-dev.github.io/masroufi') && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});