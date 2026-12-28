const CACHE='garabatos-v2';
const FILES=['./','index.html','dibujos.js','nombres.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Guardado primero; lo que falte se descarga y se guarda (incluye el reconocedor)
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})))});
