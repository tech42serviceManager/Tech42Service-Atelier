// Cache for modern browsers; iOS 9 uses the legacy application cache.
var CACHE='tech42-atelier-v3-0';
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(['./','./index.html']);}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k.indexOf('tech42-atelier-')===0&&k!==CACHE;}).map(function(k){return caches.delete(k);}));}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin||e.request.mode!=='navigate')return;e.respondWith(fetch(e.request).catch(function(){return caches.open(CACHE).then(function(c){return c.match('./index.html');});}));});
