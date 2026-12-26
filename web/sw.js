self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(location.origin)||r.url.endsWith('.apk'))return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open('ss').then(k=>k.put(r,c))}return x}).catch(()=>caches.match(r)))});
