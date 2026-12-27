// Internet first, so updates arrive at once; the saved copy is used only when offline.
const C='bd-27',FILES=['./','index.html','app.css','app.js','tasks.js','tales.js','funbank.js','funmore.js','studio.js','month.js','month-more.js','thick.js','roadmap.js','enrich.js','enrichment.json','brainplay.js','brain.json','thinkplay.js','think.json','recall.js','offline.js','voice.js','emoji3d.css','emoji3d.woff2','blocks.js','roadmap-data.json','pixel.js','colorpages.js','book.js','art.js','curated.js','new.js','live.js','privacy.html','manifest.json','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
