/* HC 3DM – çevrimdışı çalışma (service worker). Bu dosya HTML ile AYNI klasörde, adı sw.js olmalı.
   Sayfa önce kayıtlı kopyadan HEMEN açılır; arka planda sadece değişiklik var mı diye bakılır (değişmediyse
   bir şey indirilmez). Yeni sürüm varsa sessizce kaydedilir ve sayfaya "yeni sürüm hazır" denir. */
const C = 'hc3dm-cache', PAGE = './HC3DM-Tam-Kod.html';
const keyOf = u => { const x = new URL(u, self.location); return x.origin + x.pathname; };
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    try { const r = await fetch(PAGE, { cache: 'no-cache' }); if (r.ok) await (await caches.open(C)).put(keyOf(PAGE), r); } catch (_) {}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
async function revalidate(url, cache, old) {
  try {
    const h = {}; const et = old && old.headers.get('etag'), lm = old && old.headers.get('last-modified');
    if (et) h['If-None-Match'] = et; else if (lm) h['If-Modified-Since'] = lm;
    const r = await fetch(url, { cache: 'no-store', headers: h });          // değişmediyse sunucu 304 döner, 7 MB inmez
    if (r.status === 304 || !r.ok) return;
    const nt = r.headers.get('etag');
    if (old && et && nt && et === nt) return;
    await cache.put(keyOf(url), r.clone());
    if (old) (await self.clients.matchAll()).forEach(c => c.postMessage('hc-update'));
  } catch (_) {}
}
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method === 'POST' && u.origin === self.location.origin && u.searchParams.get('paylas') === '1') {   // WhatsApp / Dosyalar "Birlikte aç"
    e.respondWith((async () => {
      try {
        const fd = await q.formData(), f = fd.get('dosya');
        if (f && f.size !== undefined) {
          const sc = await caches.open('hc3dm-share');
          await sc.put(new Request(self.location.origin + '/__paylasilan__'), new Response(f, { headers: { 'x-ad': encodeURIComponent(f.name || 'paylasilan.3dm') } }));
        }
      } catch (_) {}
      return Response.redirect(new URL(PAGE + '?paylas=1', self.location).href, 303);
    })());
    return;
  }
  if (q.method !== 'GET' || u.origin !== self.location.origin) return;          // harita/yönlendirme istekleri dokunulmaz
  const isPage = /\.html?$/i.test(u.pathname) || u.pathname.endsWith('/');   // yalnız sayfa adresleri (resim/manifest adresi elle açılınca uygulama dönmesin)
  if (!isPage) return;
  e.respondWith((async () => {
    const cache = await caches.open(C);
    const hit = (await cache.match(keyOf(q.url))) || (await cache.match(keyOf(PAGE)));
    if (hit) { e.waitUntil(revalidate(u.pathname.endsWith('/') ? new URL(PAGE, self.location).href : keyOf(q.url), cache, hit.clone())); return hit; }   // anında aç, arkada kontrol et
    try {
      const r = await fetch(q.url);
      if (r.ok) cache.put(keyOf(q.url), r.clone());
      return r;
    } catch (_) {
      return new Response('Çevrimdışı ve henüz kaydedilmemiş. Bir kez internetle açın.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
