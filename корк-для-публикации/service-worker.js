const CACHE = 'kork-static-v1';
const APP_FILES = [
  './', './index.html', './styles.css', './app.js', './manifest.webmanifest',
  './icons/icon.svg', './icons/kork-mark.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './product_photos/cerave.jpg', './product_photos/larocheposay.png',
  './product_photos/cosrx.png', './product_photos/hadalabo.jpg',
  './product_photos/nivea.jpg', './product_photos/maybelline.jpg',
  './product_photos/dove.jpg'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match('./index.html'))));
});

