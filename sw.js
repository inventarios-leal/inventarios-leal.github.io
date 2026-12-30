const C='inventarios-3',X='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',A=['./','manifest.webmanifest'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A).then(()=>c.add(X).catch(()=>{}))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('inventarios-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// La página se pide primero a la red. Si no hay señal, o tarda más de 4 segundos, se abre la última copia.
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||(u.origin!==location.origin&&u.href!==X))return;
 const nav=e.request.mode==='navigate',k=nav?'./':e.request;
 const red=fetch(e.request).then(r=>{if(r.ok&&(nav||u.origin!==location.origin||/webmanifest$/.test(u.pathname))){const z=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,z)))}return r});red.catch(()=>{});
 e.respondWith(caches.match(k).then(g=>!g?red:u.href===X?g:Promise.race([red,new Promise(z=>setTimeout(()=>z(g.clone()),4000))]).catch(()=>g.clone())))});
