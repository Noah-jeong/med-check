// 오프라인에서도 열리게 화면 파일만 저장해 둔다.
const C = 'med-v10', F = ['./index.html', './manifest.webmanifest', './supabase.js', './config.js', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(x => x.put(e.request, c)).catch(() => {}); } return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
