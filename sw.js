const cacheName = 'meu-pwa-cache-v1';
const assets = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName)
      .then(cache => cache.addAll(assets))
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
