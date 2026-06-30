/**
 * Apogee Edu-World Service Worker
 * Enables offline capability for educational programs, catalogs, and the student cockpit.
 */

const CACHE_NAME = 'apogee-eduworld-v1';
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/robots.txt',
  '/src/assets/images/app_launcher_icon_1781799126009.jpg'
];

// Install event - cache core shell resources
self.addEventListener('install', (event) => {
  if (typeof caches === 'undefined') {
    console.warn('[Service Worker] caches is undefined, skipping install cache');
    return;
  }
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[Service Worker] Precaching core application shell');
        return cache.addAll(PRECACHE_ASSETS);
      })
      .then(() => self.skipWaiting())
      .catch((err) => {
        console.warn('[Service Worker] Pre-cache failed (likely offline/blocked):', err);
        return self.skipWaiting();
      })
  );
});

// Activate event - clean up old caches and claim clients
self.addEventListener('activate', (event) => {
  if (typeof caches === 'undefined') {
    return;
  }
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            console.log('[Service Worker] Removing deprecated cache:', name);
            return caches.delete(name).catch(() => {});
          }
        })
      );
    }).then(() => self.clients.claim())
      .catch((err) => console.warn('[Service Worker] Activation failed:', err))
  );
});

// Fetch event - cache-first with network fallback for static resources,
// and stale-while-revalidate for dynamic UI bundles & icons.
self.addEventListener('fetch', (event) => {
  if (typeof caches === 'undefined') {
    return;
  }
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Ignore WebSockets, dev tools, external non-HTTP schemes
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // SPA navigation fallback: if page navigation, serve /index.html if offline
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          // If response is valid, put a copy into cache
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put('/index.html', responseClone);
          });
          return response;
        })
        .catch(() => {
          console.log('[Service Worker] Server unreachable. Serving cached SPA Shell /index.html');
          return caches.match('/index.html');
        })
    );
    return;
  }

  // Caching Strategy: Stale-While-Revalidate for application scripts, styles, images and pages
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const networkFetch = fetch(event.request)
        .then((networkResponse) => {
          // Verify valid response before putting in cache
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              // Cache static assets and code bundles (local origin or images)
              if (url.origin === self.location.origin || url.pathname.includes('/images/') || url.pathname.includes('/assets/')) {
                cache.put(event.request, responseToCache);
              }
            });
          }
          return networkResponse;
        })
        .catch((err) => {
          console.log('[Service Worker] Network request failed for:', url.pathname);
          // If absolutely offline and fetching an image, we can return a cached placeholder
          return null;
        });

      // Return cached asset immediately if found, otherwise wait for network
      return cachedResponse || networkFetch;
    })
  );
});
