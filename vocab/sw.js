// 單字本：有網路用最新的，沒網路（或 3 秒連不上）用手機裡存的。查線上字典和存資料庫的連線不經過這裡。
const C = 'vocab-2', HOME = new URL('./', self.registration.scope).href;
const FILES = ['./', 'parts.js?v=20261222', 'words.json?v=20261215', 'icon.svg?v=1', 'icon-192.png?v=1', 'apple-touch-icon.png?v=1'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))))); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('vocab-') && k !== C) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(HOME) || u.searchParams.has('fresh')) return;
  const page = e.request.mode === 'navigate', key = page ? HOME : e.request;
  if (page && u.origin + u.pathname !== HOME) return;
  e.respondWith((async () => {
    const c = await caches.open(C), old = await c.match(key);
    if (old && !page) return old;   // 檔名後面有版本號，改版就是新的網址
    const net = fetch(page ? HOME : e.request, { cache: 'no-cache' }).then(r => { if (r.ok && !r.redirected) e.waitUntil(c.put(key, r.clone())); return r; });
    if (!old) return net;
    net.catch(() => {});
    return Promise.race([net.catch(() => old), new Promise(r => setTimeout(() => r(old), 3000))]);
  })());
});
