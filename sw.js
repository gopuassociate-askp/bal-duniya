// Internet first, so updates arrive at once; the saved copy is used only when offline.
const C='bd-45',FILES=['./','index.html','app.css','theme.css','app.js','tasks.js','tales.js','funbank.js','funmore.js','studio.js','month.js','month-more.js','thick.js','stories-new.js','roadmap.js','enrich.js','enrichment.json','brainplay.js','brain.json','thinkplay.js','think.json','recall.js','offline.js','voice.js','layout.js','rive-mascot.js','toon.js','colorbook.js','english.js','cinema.js','cinema.css','innovations.js','nextgen.js','nextgen-games.json','innovations.json','emoji3d.css','emoji3d.woff2','blocks.js','roadmap-data.json','pixel.js','colorpages.js','book.js','art.js','curated.js','new.js','live.js','privacy.html','manifest.json','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
// the voice clips are kept separately, so an update downloads only the new ones
self.addEventListener('install',e=>e.waitUntil(caches.open('bd-voice').then(async c=>{const list=await(await fetch('voice/list.json',{cache:'no-store'})).json();for(const f of Object.values(list)){const u='voice/'+f+'.mp3';if(!await c.match(u))await c.add(u).catch(()=>{})}}).catch(()=>{})));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(/\/voice\/.+\.mp3$/.test(u.pathname)){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request)));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
