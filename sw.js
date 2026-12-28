const version='skarvik-5a77243df1e1',files=["index.html","game.js","island.json","app.webmanifest","icon.png","small.png"]
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(files.map(f=>new Request('./'+f,{cache:'reload'}))))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('skarvik-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return
 const target=event.request.mode==='navigate'?'./index.html':event.request
 event.respondWith(caches.open(version).then(async c=>await c.match(target,{ignoreSearch:true})||fetch(event.request)))
})