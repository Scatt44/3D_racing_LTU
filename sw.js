self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 e.respondWith((async()=>{
  const c=await caches.open('v1');
  if(r.url.includes('/interpreter')){const hit=await c.match(r);if(hit)return hit}
  try{const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}
  catch(err){return (await c.match(r))||Response.error()}
 })());
});
