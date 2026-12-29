// Internet first, so updates arrive at once; the saved copy is used only when offline.
const C='bd-54',FILES=['./','voice/list.json','index.html','app.css','theme.css','app.js','tasks.js','tales.js','funbank.js','funmore.js','studio.js','month.js','month-more.js','thick.js','stories-new.js','roadmap.js','enrich.js','enrichment.json','brainplay.js','brain.json','thinkplay.js','think.json','recall.js','offline.js','voice.js','layout.js','rive-mascot.js','toon.js','colorbook.js','english.js','cinema.js','friend.js','detective.js','spot.js','offgames.js','cinema.css','assets/scene/lively.mp4','assets/scene/lively.webp','assets/scene/meadow.webp','assets/scene/boat.webp','assets/scene/sunflower.webp','assets/scene/mushroom.webp','assets/scene/tulip.webp','assets/scene/rabbit.webp','assets/scene/peacock.webp','assets/scene/hibiscus.webp','assets/scene/star.webp','innovations.js','nextgen.js','nextgen-games.json','innovations.json','emoji3d.css','emoji3d.woff2','blocks.js','roadmap-data.json','pixel.js','colorpages.js','book.js','art.js','curated.js','new.js','live.js','privacy.html','manifest.json','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
// the voice clips are kept separately, so an update downloads only the new ones
self.addEventListener('install',e=>e.waitUntil(caches.open('bd-voice').then(async c=>{const list=await(await fetch('voice/list.json',{cache:'no-store'})).json();for(const f of Object.values(list)){const u='voice/'+f+'.mp3';if(!await c.match(u))await c.add(u).catch(()=>{})}}).catch(()=>{})));
// old saved copies are removed, so that offline never brings back an old version
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n!=='bd-voice').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const saved=req=>caches.open(C).then(c=>c.match(req,{ignoreSearch:true}));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(/\/voice\/.+\.mp3$/.test(u.pathname)){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request)));return}
 if(u.pathname.endsWith('.mp4')){e.respondWith(film(e.request));return}
 const net=fetch(e.request).then(async r=>{if(r.ok)await(await caches.open(C)).put(e.request,r.clone()).catch(()=>{});return r});
 e.waitUntil(net.catch(()=>{}));
 // internet first; on a weak signal the saved copy opens after 3 seconds
 const slow=new Promise(done=>setTimeout(()=>saved(e.request).then(hit=>hit&&done(hit)),3000));
 e.respondWith(Promise.race([net.catch(async()=>(await saved(e.request))||Response.error()),slow]))});
// the scene video: kept on the phone, and served in the pieces the player asks for
async function film(req){let hit=await saved(req.url);if(!hit){hit=await fetch(req.url);if(hit.status===200)(await caches.open(C)).put(req.url,hit.clone())}
 const m=/bytes=(\d+)-(\d*)/.exec(req.headers.get('range')||'');if(!m||hit.status!==200)return hit;const b=await hit.arrayBuffer(),a=+m[1],z=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
 return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':'video/mp4','Content-Range':`bytes ${a}-${z}/${b.byteLength}`,'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'}})}
