const CACHE='stroop-mic-v0.2.1';
const HOME=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll([new Request(HOME,{cache:'reload'}),new Request(new URL('manifest.json',self.registration.scope),{cache:'reload'})]);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
 const root=new URL(self.registration.scope);
 if(event.request.mode==='navigate'&&(url.pathname===root.pathname||url.pathname===new URL(HOME).pathname)){
 event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(HOME))||fetch(event.request);})());
 }else if(url.href===new URL('manifest.json',root).href){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(url.href))||fetch(event.request);})());}
});
