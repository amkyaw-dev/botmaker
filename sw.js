/* AmkyawDev Bot Documentary — Offline Service Worker */
const CACHE_VERSION = 'amkyawdev-v3.6';
const CORE_ASSETS = [
  './',
  './index.html',
  './404.html',
  './manifest.json',
  './css/style.css',
  './css/pixel-nav.css',
  './css/responsive.css',
  './css/animations.css',
  './css/code-block.css',
  './css/search.css',
  './js/main.js',
  './js/router.js',
  './js/theme.js',
  './js/drawer.js',
  './js/progress.js',
  './js/search.js',
  './js/copy-code.js',
  './js/pwa.js',
  './js/pages.js',
  './js/icons.js',
  './js/data/lessons.js',
  './js/data/categories.js',
  './js/data/bots.js',
  './js/data/docs.js',
  './assets/icons/Nav-Button.svg',
  './assets/icons/logo.svg',
  './assets/favicon/favicon-32x32.png?v=2',
  './assets/favicon/apple-touch-icon.png?v=2',
  './assets/favicon/android-chrome-192x192.png?v=2',
  './assets/favicon/android-chrome-512x512.png?v=2',
  './assets/fonts/NotoSansMyanmar-var.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_VERSION)
      .then((c) => c.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // Network-first: always try fresh, fall back to cache when offline
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok && e.request.url.startsWith(self.location.origin)) {
        const clone = res.clone();
        caches.open(CACHE_VERSION).then((c) => c.put(e.request, clone));
      }
      return res;
    }).catch(() => caches.match(e.request).then((cached) => cached || caches.match('./index.html')))
  );
});
