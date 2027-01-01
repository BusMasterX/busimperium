/* Immer zuerst das Netz (damit Updates sofort ankommen), ohne Netz die letzte Fassung */
const C='busimperium';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!(u.origin===location.origin||/(^|\.)(cdnjs\.cloudflare\.com|unpkg\.com)$/.test(u.hostname)))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request).then(m=>m||Response.error())));
});
