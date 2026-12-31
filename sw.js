// Newest version when online, last saved version when offline.
const C='good-as-done-111';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-mint-192.png','fonts/figtree-latin-wght-normal.woff2','lib/exceljs.min.js'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Remove only this app's own older copies: other apps share this address.
// Versions 1 to 7 could not refresh themselves, so reload a page that still shows one.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(n=>/^(good-as-done|maeilhae)-/.test(n)&&n!==C);
  await Promise.all(old.map(n=>caches.delete(n)));await self.clients.claim();
  if(old.some(n=>/^(maeilhae-|good-as-done-[1-7]$)/.test(n)))for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{});
})()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  // Ask the server each time for our own files, so an old copy is not shown.
  const own=new URL(q.url).origin===location.origin;
  e.respondWith((own?fetch(q.url,{cache:'no-cache'}):fetch(q)).then(r=>{const k=r.clone();if(r.ok)caches.open(C).then(c=>c.put(q,k));return r}).catch(()=>caches.open(C).then(c=>c.match(q,{ignoreSearch:own}))))});
