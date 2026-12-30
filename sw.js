/* VERSION change à chaque envoi (outils/version.sh) */
const VERSION='8aa2476c0e',CACHE='nplus1-'+VERSION;
const F=['./','index.html','manifest.webmanifest','noms.js','actifs.js','batis.js','icones.js','carte.js','moteur.js','nego.js','gens.js','recits.js','idees.js','decisions.js','situations.js','ecrans.js','pwa.js','lib/three.min.js','lib/manrope.woff2','lib/manrope-ext.woff2','icones/192.png','icones/512.png','icones/180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith('nplus1-')&&k!=CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data=='activer')self.skipWaiting()});
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
