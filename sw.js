const C='hiit-v4.0',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='hiit-pics').map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('message',e=>{const m=e.data||{},p=e.ports&&e.ports[0];if(!p)return;
 if(m.t==='px1')e.waitUntil(px1(m.k,m.u).then(r=>p.postMessage(r),()=>p.postMessage({ok:0})));
 else if(m.t==='pxclear')e.waitUntil(caches.delete('hiit-pics').then(()=>p.postMessage({ok:1})))});
async function px1(k,u){const c=await caches.open('hiit-pics'),key=new Request(self.registration.scope+'px/'+encodeURIComponent(k));
 const go=mode=>{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),25000);return fetch(u,{mode,credentials:'omit',referrerPolicy:'no-referrer',signal:ac.signal}).finally(()=>clearTimeout(t))};
 let r;try{r=await go('cors');if(!r.ok)return{ok:0,s:r.status}}catch(x){try{r=await go('no-cors')}catch(y){return{ok:0,s:0}}}
 const op=r.type==='opaque';if(!op){const t=r.headers.get('content-type')||'image/jpeg';r=new Response(await r.blob(),{status:200,headers:{'Content-Type':t}})}
 await c.put(key,r);return{ok:1,o:op?1:0}}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.origin===location.origin&&u.pathname.indexOf('/px/')>=0){e.respondWith(caches.open('hiit-pics').then(c=>c.match(u.origin+u.pathname)).then(r=>r||new Response('',{status:404})));return}
 if(u.origin!==location.origin)return;
 if(e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
  e.respondWith(fetch(new Request(u.href,{cache:'no-store'})).then(r=>{if(r.ok&&!u.search){const k=r.clone();caches.open(C).then(c=>c.put(u.pathname.endsWith('index.html')?'./index.html':e.request,k))}return r}).catch(()=>caches.match('./index.html').then(r=>r||caches.match(e.request))));return}
 e.respondWith(caches.match(e.request).then(r=>{const n=fetch(e.request).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(e.request,k))}return res}).catch(()=>r);return r||n}))});
