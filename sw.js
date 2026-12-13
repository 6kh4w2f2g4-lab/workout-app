const C='hiit-v1.10',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./splash-1206x2622.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.origin!==location.origin)return;
 if(e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
  e.respondWith(fetch(new Request(u.href,{cache:'no-store'})).then(r=>{if(r.ok&&!u.search){const k=r.clone();caches.open(C).then(c=>c.put(u.pathname.endsWith('index.html')?'./index.html':e.request,k))}return r}).catch(()=>caches.match('./index.html').then(r=>r||caches.match(e.request))));return}
 e.respondWith(caches.match(e.request).then(r=>{const n=fetch(e.request).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(e.request,k))}return res}).catch(()=>r);return r||n}))});
