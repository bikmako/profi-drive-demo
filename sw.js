const base = new URL('./', self.location);
const family = 'profi-drive:' + base.pathname + ':';
const cacheName = family + 'profi-drive-043b1a089778cd25';
const assets = ["assets/index-h3R5WB1c.js","assets/index-qW0zFVoC.css","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","icon-192.png","icon-512.png","icon.svg","index.html","licenses.txt","manifest.webmanifest"].map(path => new URL(path,base).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(family) && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== base.origin) return;
  const key = event.request.mode === 'navigate' ? new URL('index.html',base).href : event.request.url;
  if (!assets.includes(key)) return;
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(key)) || fetch(event.request)));
});