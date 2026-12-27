/* Siksha Academy — Offline-First Service Worker (v5) */
const CACHE_NAME = 'siksha-academy-v5';
const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css?v=20261228b',
  './app.js?v=20261228b',
  './manifest.webmanifest',
  './assets/siksha-logo.webp',
  './assets/hero.webp',
  './assets/campus.webp',
  './assets/pillar-arts.webp',
  './assets/pillar-govt.webp',
  './assets/pillar-computer.webp',
  './assets/pillar-english.webp',
  './assets/instagram-qr.webp',
  './assets/icon-192.png',
  './assets/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isCodeOrDoc =
    request.mode === 'navigate' ||
    /\.(html|css|js|webmanifest)$/i.test(url.pathname);

  // Network-first for HTML/CSS/JS/manifest so students always get matched, latest UI & schedules
  if (isCodeOrDoc) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => caches.match(request).then((m) => m || (request.mode === 'navigate' ? caches.match('./index.html') : undefined)))
    );
    return;
  }

  // Stale-while-revalidate for static images & icons (fast instant load + background refresh)
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
