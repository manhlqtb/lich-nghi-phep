const path=new URL(self.registration.scope).pathname
const cacheName='lhsm:'+path+'v5.1'
const files=['./','./index.html','./manifest.webmanifest','./180.png','./192.png','./512.png','./mask.png']
const urls=files.map(x=>new URL(x,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(k=>k.startsWith('lhsm:'+path)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!urls.includes(r.url))return
 e.respondWith((async()=>{
 const c=await caches.open(cacheName)
 try{const response=await fetch(r,{cache:'no-cache'});if(response.ok)await c.put(r,response.clone());return response}
 catch{return await c.match(r)||Response.error()}
 })())
})
