// Offline cache for the WorkSpace prototype: everything is local, so cache-first is enough.
const CACHE = 'workspace-proto-v9';
const FILES = ['./', './index.html', './manifest.webmanifest', './ws-icon2-180.png', './ws-icon2-192.png', './ws-icon2-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
