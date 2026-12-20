const C='hiit-v5.7',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.origin!==location.origin||u.search)return;
 if(e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
  const net=fetch(new Request('./index.html',{cache:'no-store'})).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./index.html',k))}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match('./index.html').then(c=>c||net).catch(()=>caches.match(e.request)));return}
 e.respondWith(caches.match(e.request).then(r=>{const n=fetch(e.request).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(e.request,k))}return res}).catch(()=>r);return r||n}))});
