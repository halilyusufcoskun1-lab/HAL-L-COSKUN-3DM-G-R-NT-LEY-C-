/* HC 3DM – çevrimdışı çalışma (service worker). Bu dosya HTML ile AYNI klasörde, adı sw.js olmalı. */
const C = 'hc3dm-cache', PAGE = './HC3DM-Tam-Kod.html';
const keyOf = u => { const x = new URL(u, self.location); return x.origin + x.pathname; };
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    try { const r = await fetch(PAGE, { cache: 'no-store' }); if (r.ok) await (await caches.open(C)).put(keyOf(PAGE), r); } catch (_) {}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== self.location.origin) return;          // harita/yönlendirme istekleri dokunulmaz
  const isPage = q.mode === 'navigate' || /\.html?$/i.test(u.pathname) || u.pathname.endsWith('/');
  if (!isPage) return;
  e.respondWith((async () => {
    const cache = await caches.open(C);
    try {
      const ac = new AbortController(), t = setTimeout(() => ac.abort(), 7000);
      const r = await fetch(q.url, { cache: 'no-store', signal: ac.signal }); clearTimeout(t);
      if (r.ok) { cache.put(keyOf(q.url), r.clone()); return r; }
      throw new Error('http ' + r.status);
    } catch (_) {
      return (await cache.match(keyOf(q.url))) || (await cache.match(keyOf(PAGE))) || new Response('Çevrimdışı ve henüz kaydedilmemiş. Bir kez internetle açın.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
