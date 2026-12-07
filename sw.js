const CACHE_NAME = 'gyalsang-homestay-v16';
const CORE_ASSETS = [
  './',
  './index.html',
  './owner-login.html',
  './css/styles.css',
  './css/owner.css',
  './js/store.js',
  './js/script.js',
  './js/owner.js',
  './images/valley-cottage.jpg',
  './images/hilltop-stay.jpg',
  './images/pine-lodge.jpg',
  './images/wooden-loft.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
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
  const req = event.request;
  if (req.method !== 'GET') return;

  // Network-first for live Render API, fallback to cache if offline
  if (req.url.includes('/api/')) {
    event.respondWith(
      fetch(req).then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  // Stale-While-Revalidate for HTML/CSS/JS/Images (instant open on 2G/3G/offline!)
  event.respondWith(
    caches.match(req).then((cached) => {
      const netFetch = fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || netFetch;
    })
  );
});
