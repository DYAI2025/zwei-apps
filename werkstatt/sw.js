// Zuerst aus dem Netz, ohne Netz aus dem Speicher. Merkt sich nur die eigenen Dateien dieser App.
const C='app-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon-180.png','icon-512.png','app.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(x){const h=await c.match(e.request,{ignoreSearch:true});if(h)return h;throw x}})())});
