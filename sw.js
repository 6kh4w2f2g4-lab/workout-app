const C='hiit-v6.0',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.origin!==location.origin||u.search)return;
 if(e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
  const net=fetch(new Request('./index.html',{cache:'no-store'})).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./index.html',k))}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match('./index.html').then(c=>c||net).catch(()=>caches.match(e.request)));return}
 e.respondWith(caches.match(e.request).then(r=>{const n=fetch(e.request).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(e.request,k))}return res}).catch(()=>r);return r||n}))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'Nivo',{body:d.body||'',icon:'./icon-192.png',badge:'./icon-192.png',tag:'nivo',renotify:true,data:{url:'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus'in c)return c.focus()}return clients.openWindow('./')}))});
