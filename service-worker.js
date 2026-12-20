const CACHE="mi-entreno-familia-v1.7";
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(e.request.mode==="navigate"){
    e.respondWith(fetch(new Request(e.request,{cache:"no-store"}))
      .then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put("./index.html",c));return r})
      .catch(()=>caches.match("./index.html")));
    return;
  }
  const u=new URL(e.request.url);
  if(u.origin===self.location.origin){
    e.respondWith(fetch(new Request(e.request,{cache:"no-cache"}))
      .then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r})
      .catch(()=>caches.match(e.request)));
  }
});