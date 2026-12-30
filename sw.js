const CACHE = "haddar-qurani-v2";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c =>
    c.addAll(["./","./index.html","./manifest.json","./IMG-20261230-WA0013.webp","./IMG-20261230-WA0259.webp"]).catch(()=>{})
  ));
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())
));
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
