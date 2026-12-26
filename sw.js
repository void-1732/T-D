const id='grid-v3'
self.oninstall=e=>e.waitUntil(caches.open(id).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon.png','./large.png'])))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))}
