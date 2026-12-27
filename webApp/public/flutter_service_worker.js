// The site before this one left a service worker with this name in the browsers of its visitors, and it keeps
// showing them the old site. This one replaces it, deletes its files, removes itself and loads the new site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key);
      await self.registration.unregister();
      for (const page of await self.clients.matchAll({ type: 'window' })) page.navigate(page.url);
    })()
  );
});
