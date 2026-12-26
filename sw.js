const CACHE='tech42-atelier-v5-0';
const FILES=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tech42-atelier-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{
 const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 if(e.request.mode==='navigate'&&(u.pathname===new URL('./',self.location.href).pathname||u.pathname===new URL('./index.html',self.location.href).pathname)){
 e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return}
 if(FILES.some(f=>new URL(f,self.location.href).pathname===u.pathname))e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(x=>x||fetch(e.request)));
});
