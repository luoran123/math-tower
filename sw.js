importScripts('./cache-list.js');
self.addEventListener('install',event=>event.waitUntil(caches.open(TOWER_CACHE).then(cache=>cache.addAll(TOWER_ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('math-tower-')&&k!==TOWER_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
  event.respondWith(caches.open(TOWER_CACHE).then(async cache=>{
    const match=await cache.match(req.mode==='navigate'?'./index.html':req);
    return match||fetch(req);
  }));
});
