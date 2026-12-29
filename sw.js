// وعي - Service Worker: يخزن صفحات التطبيق للتصفح دون اتصال فقط، دون مزامنة بيانات.
const CACHE_NAME = 'waei-cache-v2';
const STATIC_ASSETS = [
  './', 'index.html', 'LP.html', 'Dashboard.html', 'Login.html', 'Library.html',
  'Register.html', 'forgot-password.html', 'reset-password.html', 'Splash.html',
  'offline.html', 'manifest.json', 'assets/js/config.js', 'assets/sounds/sounds.js',
  'icons/icon-48x48.png', 'icons/icon-72x72.png', 'icons/icon-96x96.png',
  'icons/icon-144x144.png', 'icons/icon-192x192.png', 'icons/icon-512x512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.allSettled(STATIC_ASSETS.map(url => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.pathname.includes('/api/')) return; // بيانات API من الشبكة دائما
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response && response.ok && url.origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === 'navigate') return caches.match('offline.html');
        return Response.error();
      })
  );
});

self.addEventListener('push', event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = {}; }
  const title = data.title || 'وعي';
  event.waitUntil(self.registration.showNotification(title, {
    body: data.body || 'لديك تذكير جديد',
    icon: 'icons/icon-192x192.png'
  }));
});
