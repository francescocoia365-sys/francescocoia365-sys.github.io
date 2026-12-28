// Tiene l'app disponibile senza rete. Cambiare il numero a ogni nuova versione
const V = 'lea-27', FILES = ['./', 'index.html', 'comic.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'press-start.woff2', 'pixelify-500.woff2', 'pixelify-600.woff2', 'pixelify-700.woff2', 'gochi-hand.woff2', 'patrick-hand.woff2'];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('lea-') && n !== V).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(q => q.put(e.request, c)); return r; }).catch(() => caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })))); });
