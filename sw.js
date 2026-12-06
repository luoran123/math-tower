importScripts('./cache-list.js');
const known=new Set([...TOWER_ASSETS,...TOWER_PICTURES].map(p=>new URL(p,self.location.href).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(TOWER_CACHE).then(c=>c.addAll(TOWER_ASSETS.map(p=>new Request(p,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('math-tower-')&&k!==TOWER_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function getAsset(req){
  const c=await caches.open(TOWER_CACHE), hit=await c.match(req);
  if(hit)return hit;
  const response=await fetch(req);
  if(response.ok)await c.put(req,response.clone());
  return response;
}
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate'){e.respondWith(caches.open(TOWER_CACHE).then(async c=>(await c.match('./index.html'))||fetch(e.request)));return}
  if(e.request.method==='GET'&&known.has(e.request.url))e.respondWith(getAsset(e.request));
});
self.addEventListener('message',e=>{
  if(e.data!=='cache-pictures'||!e.ports[0])return;
  e.waitUntil((async()=>{
    try{for(let i=0;i<TOWER_PICTURES.length;i+=4){
      const batch=await Promise.all(TOWER_PICTURES.slice(i,i+4).map(getAsset));
      if(batch.some(r=>!r.ok))throw Error();
    }e.ports[0].postMessage(true)}catch{e.ports[0].postMessage(false)}
  })());
});
