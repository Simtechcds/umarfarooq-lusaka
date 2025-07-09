
const CACHE_NAME = 'masjid-e-umar-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/data/masjid-prayer-times.json',
  '/data/taqweem-times.json',
  '/PDF/Lusaka Times.pdf',
  '/PDF/MASJID-E-UMAR.pdf',
  '/lovable-uploads/287be8ef-ecb1-45b3-99a6-fd753a4702c8.png',
  '/lovable-uploads/1336ee2b-08da-42ba-92f6-7345c96aaea0.png'
];

// Install event - cache resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
