/* ==========================================================================
   SW.JS — Service Worker do Portfólio PWA (Estratégia Network-First)
   Busca sempre a versão mais recente do GitHub Pages quando online
   e utiliza o cache como fallback offline.
   ========================================================================== */

const CACHE_NAME = 'ga-portfolio-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
