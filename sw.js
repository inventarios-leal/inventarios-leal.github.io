const C='inventarios-1',X='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',A=['./','manifest.webmanifest',X];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('inventarios-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// La página se pide primero a la red; si no hay señal, se abre la última copia. Los datos nunca se guardan aquí.
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||(u.origin!==location.origin&&u.href!==X))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request.mode==='navigate'?'./':e.request,k)))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request).then(r=>r||Response.error())))});
