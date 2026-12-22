// Offline-Betrieb: App-Dateien zwischenspeichern. Bei Netz immer die neueste Version holen.
const CACHE='boards-v11';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',
  'protokoll/index.html','protokoll/mobil.html','protokoll/core.js','terminplan/index.html','terminplan/mobil.html','terminplan/core.js',
  'ernaehrung/','ernaehrung/index.html','ernaehrung/app.js','ernaehrung/core.js','ernaehrung/daten.js','ernaehrung/restaurant.js','ernaehrung/schaetzer.js','ernaehrung/sport.js','ernaehrung/ziele.js','ernaehrung/manifest.webmanifest','ernaehrung/icon-180.png','ernaehrung/icon-192.png','ernaehrung/icon-512.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(new URL(r.url).hostname);
  if(new URL(r.url).origin!==location.origin&&!font) return;
  e.respondWith(fetch(r).then(res=>{ if(res&&(res.ok||res.type==='opaque')){ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(r,cp)); } return res; })
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):undefined))));
});
