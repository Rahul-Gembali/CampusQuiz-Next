// Cache only static app assets. Student profiles, submissions and API traffic must bypass this cache.
const CACHE_NAME = 'campusquiz-next-ai-v6';
const shell = ['./', './index.html', './portal.css?v=5', './assets/campus-real.webp', './assets/college-logo.png', './assets/dm-sans.ttf'];
const libraries = ['./assets/utilities.css?v=6','./assets/icons.js?v=6','./journal.js?v=6'];
const assets = new Set([...shell,...libraries].map(path => new URL(path,self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([...shell,...libraries]);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('campusquiz-next-ai-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(() => caches.match('./index.html')));
  } else if (assets.has(req.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req);
      if (cached) return cached;
      const res = await fetch(req);
      if (res.ok) await cache.put(req,res.clone());
      return res;
    })());
  }
});
