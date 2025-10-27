// sw.js

const CACHE_NAME = 'reading-assessment-cache-v2';
// A comprehensive list of all assets needed for the app to work offline.
const CACHE_URLS = [
  '/',
  '/index.html',
  '/index.tsx',
  '/App.tsx',
  '/components/icons.tsx',
  '/constants.ts',
  '/types.ts',
  '/manifest.json',
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap',
  // React libraries from importmap
  'https://aistudiocdn.com/react@^19.2.0',
  'https://aistudiocdn.com/react-dom@^19.2.0',
  // Passage images
  'https://images.unsplash.com/photo-1527118732049-c88155f2107c?q=80&w=1974&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?q=80&w=1974&auto=format&fit=crop',
  // App icons
  'https://www.gstatic.com/images/branding/product/1x/aistudio_48dp.png',
  'https://www.gstatic.com/images/branding/product/1x/aistudio_192dp.png',
  'https://www.gstatic.com/images/branding/product/1x/aistudio_512dp.png'
];


// Install event: Cache the application shell and all required assets.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Caching all assets for offline use');
        // Use addAll to fetch and cache all URLs. If any request fails, the entire operation fails.
        // Using { mode: 'no-cors' } for requests that might not support CORS.
        const cachePromises = CACHE_URLS.map(url => {
            return cache.add(new Request(url, { mode: 'no-cors' }));
        });
        return Promise.all(cachePromises);
      })
  );
});

// Activate event: Clean up old caches.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // If the cache name is not our current cache, delete it.
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Clearing old cache', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch event: Serve from cache first, then fall back to network.
self.addEventListener('fetch', (event) => {
  // We only handle GET requests.
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    // Try to find a response in the cache.
    caches.match(event.request)
      .then((response) => {
        // If a response is found in the cache, return it.
        if (response) {
          return response;
        }

        // If the response is not in the cache, fetch it from the network.
        // This part is important for development and for caching assets that might not have been in the initial list.
        return fetch(event.request).then(
          (networkResponse) => {
             // We don't cache everything, only valid responses.
            if (!networkResponse || networkResponse.status !== 200) {
              return networkResponse;
            }

            // Clone the response to cache it.
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(event.request, responseToCache);
              });

            return networkResponse;
          }
        ).catch(error => {
          console.error(`Service Worker: Fetch failed for ${event.request.url}`, error);
          // Optionally, return a fallback offline page here.
        });
      })
  );
});
