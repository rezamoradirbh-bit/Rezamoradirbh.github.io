const CACHE_NAME = 'navid-crm-v2'; // با هر آپدیت عدد نسخه را تغییر دهید
const ASSETS = ['./index.html', './manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache); // پاک کردن کش‌های قدیمی
          }
        })
      );
    }).then(() => self.clients.claim()) // فعال‌سازی فوری نسخه جدید
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).then((response) => {
      const responseClone = response.clone();
      caches.open(CACHE_NAME).then((cache) => {
        cache.put(e.request, responseClone);
      });
      return response;
    }).catch(() => caches.match(e.request)) // اگر اینترنت نبود، از کش بخوان
  );
});
