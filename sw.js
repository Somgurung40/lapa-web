// Веб-версия открывается без интернета
const PREFIX='lapa:'+self.registration.scope+':';
const C = PREFIX+'0.34.0-mxnsgbnd';
const FILES = ['./', 'index.html', 'found.html', 'found.js', 'firebase-config.js', 'style.css', 'leaflet.css', 'app.js', 'pdf.js', 'scan.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(PREFIX) && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !e.request.url.startsWith(self.registration.scope)) return;
  // настройки Firebase — сначала из сети
  if (u.pathname.endsWith('firebase-config.js')) return e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); if (r.ok) caches.open(C).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.open(C).then(c=>c.match(e.request))));
  e.respondWith(caches.open(C).then(c=>c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
