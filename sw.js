// AI SEO Master Service Worker
const CACHE_NAME = 'ai-seo-master-v1.0.0';
const urlsToCache = [
  '/ai-seo-master-app.html',
  '/manifest.json',
  // Add other assets as needed
];

// Install event - cache resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('AI SEO Master cache opened');
        return cache.addAll(urlsToCache);
      })
  );
  // Skip waiting to activate immediately
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  // Claim all clients immediately
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') return;
  
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version or fetch from network
        return response || fetch(event.request).then(fetchResponse => {
          // Check if valid response
          if (!fetchResponse || fetchResponse.status !== 200 || fetchResponse.type !== 'basic') {
            return fetchResponse;
          }

          // Clone the response for caching
          const responseToCache = fetchResponse.clone();
          
          caches.open(CACHE_NAME)
            .then(cache => {
              // Only cache same-origin requests
              if (event.request.url.startsWith(self.location.origin)) {
                cache.put(event.request, responseToCache);
              }
            });

          return fetchResponse;
        });
      })
      .catch(() => {
        // Offline fallback
        if (event.request.destination === 'document') {
          return caches.match('/ai-seo-master-app.html');
        }
      })
  );
});

// Background sync for analytics
self.addEventListener('sync', event => {
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync());
  }
});

async function doBackgroundSync() {
  // Sync any pending analytics or user data
  console.log('Background sync completed');
}

// Push notifications
self.addEventListener('push', event => {
  if (!event.data) return;

  const data = event.data.json();
  const options = {
    body: data.body || 'New SEO insights available!',
    icon: '/icon-192.png',
    badge: '/badge-72.png',
    data: {
      url: data.url || '/ai-seo-master-app.html'
    },
    actions: [
      {
        action: 'view',
        title: 'View Now',
        icon: '/icon-view.png'
      },
      {
        action: 'dismiss',
        title: 'Dismiss',
        icon: '/icon-dismiss.png'
      }
    ],
    vibrate: [200, 100, 200],
    tag: 'seo-update',
    renotify: true
  };

  event.waitUntil(
    self.registration.showNotification(data.title || 'AI SEO Master', options)
  );
});

// Handle notification clicks
self.addEventListener('notificationclick', event => {
  event.notification.close();

  if (event.action === 'view') {
    event.waitUntil(
      clients.openWindow(event.notification.data.url)
    );
  }
});

// Handle app shortcuts
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Periodic background sync (for Pro users)
self.addEventListener('periodicsync', event => {
  if (event.tag === 'seo-rankings-sync') {
    event.waitUntil(syncSEORankings());
  }
});

async function syncSEORankings() {
  try {
    // Fetch latest ranking data
    const response = await fetch('/api/rankings/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      
      // Show notification if rankings improved
      if (data.improvements > 0) {
        self.registration.showNotification('🚀 Rankings Improved!', {
          body: `${data.improvements} keywords moved up in rankings!`,
          icon: '/icon-192.png',
          tag: 'ranking-improvement'
        });
      }
    }
  } catch (error) {
    console.log('Background sync failed:', error);
  }
}

// Share target handler
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  
  if (url.pathname === '/share-target' && event.request.method === 'POST') {
    event.respondWith(handleShareTarget(event.request));
  }
});

async function handleShareTarget(request) {
  const formData = await request.formData();
  const title = formData.get('title') || '';
  const text = formData.get('text') || '';
  const url = formData.get('url') || '';
  
  // Process shared content for SEO analysis
  const analysisUrl = `/ai-seo-master-app.html?shared=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
  
  return Response.redirect(analysisUrl, 302);
}

console.log('🎯 AI SEO Master Service Worker loaded successfully!');