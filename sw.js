// Service Worker minimo per abilitare l'installazione PWA su Android e iOS
const CACHE_NAME = 'quant-nba-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Strategia network-first: così daily_picks.json è sempre aggiornato in tempo reale
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});