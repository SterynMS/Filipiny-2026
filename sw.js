const SHELL='shell-7';
const SHELL_FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(SHELL_FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!=='fil26-data').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  if(/data-[mj]\.enc$/.test(u.pathname))return; // dane obsługuje strona (sieć → zapis do cache)
  // powłoka: najpierw sieć (żeby łapać poprawki), awaryjnie cache
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&e.request.method==='GET'){const cl=r.clone();caches.open(SHELL).then(c=>c.put(e.request,cl));}return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
