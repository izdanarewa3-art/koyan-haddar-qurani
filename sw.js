const CACHE="koyan-v4";
const FILES=["./","./index.html","./manifest.json","./IMG-20261230-WA0259.webp","./IMG-20261230-WA0013.webp"];
self.addEventListener("install",e=>{
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=CACHE&&k!="koyan-cache").map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
 if(e.request.method!="GET")return;
 if(e.request.mode=="navigate"){
  e.respondWith(fetch(e.request).then(r=>{
   if(r.ok){let copy=r.clone();caches.open(CACHE).then(c=>c.put("./index.html",copy));}
   return r;
  }).catch(()=>caches.match("./index.html")));
  return;
 }
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
  if(hit)return hit;
  return fetch(e.request).then(r=>{
   if(r.ok){let copy=r.clone();caches.open("koyan-cache").then(c=>c.put(e.request,copy));}
   return r;
  });
 }));
});
