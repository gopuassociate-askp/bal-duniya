// Without internet the games, stories and drawing carry on; only videos wait.
if(document.fonts)document.fonts.load('40px BD3D','🐘').catch(()=>{});
const offline=()=>navigator.onLine===false;
function noNet(){screen(true);el('div','',robo(170));const m=L2('अभी इंटरनेट नहीं है, वीडियो बाद में। चलो खेलें!','No internet now, videos later. Let us play!');txt('div','panel',m);say(m);playRow();if(typeof brainHome==='function'&&BR)btn('go','🧠 '+L2('दिमागी खेल','Brain games'),()=>go(brainHome));if(typeof blockHome==='function')btn('go','🎯 '+L2('ब्लॉक और निशाना','Blocks and aim'),()=>go(blockHome))}
for(const name of ['watch','liveTv','again']){const online=window[name];window[name]=(...a)=>offline()?noNet():online(...a)}
const homeOnline=home;home=()=>{homeOnline();if(!offline()||timeUp())return;app.querySelector('.hero')?.remove();
 app.querySelectorAll('.grid.menu .tile').forEach(b=>{const s=b.querySelector('.art3d')?.textContent;if(['📺','📡','🔁'].includes(s))b.remove()});
 app.querySelector('h1')?.after(Object.assign(document.createElement('div'),{className:'warn',textContent:L2('📴 इंटरनेट नहीं है। सारे खेल चलेंगे!','📴 No internet. All games still work!')}))};
addEventListener('online',()=>{if(!trail.length)home()});addEventListener('offline',()=>{if(!trail.length)home()});
if(offline()&&!trail.length)home();

// behind 🔒: a grown-up can see whether everything is saved for use without internet
const parentsOff=parents;parents=()=>{parentsOff();if(!('caches' in window))return;txt('h2','','📴 '+L2('बिना इंटरनेट','Without internet'));const line=txt('div','panel','Checking…');
 const b=btn('soft','⬇️ Save what is missing',async()=>{b.disabled=true;line.textContent='Saving… keep this screen open';await saveAll(line);b.disabled=false;check()});b.hidden=true;
 async function missing(){const list=await(await fetch('voice/list.json')).json(),v=await caches.open('bd-voice'),have=new Set((await v.keys()).map(r=>new URL(r.url).pathname.split('/').pop()));
  return{total:new Set(Object.values(list)).size,need:[...new Set(Object.values(list))].filter(f=>!have.has(f+'.mp3'))}}
 async function saveAll(){const v=await caches.open('bd-voice');for(const f of(await missing()).need)await v.add('voice/'+f+'.mp3').catch(()=>{})}
 async function check(){try{const names=await caches.keys(),app_=names.find(n=>/^bd-\d+$/.test(n)),m=await missing(),ok=app_&&await(await caches.open(app_)).match('app.js');
   if(ok&&!m.need.length){line.textContent='✅ Offline ready. Games, stories and voices are saved on this phone.';b.hidden=true;navigator.storage?.persist?.()}
   else{line.textContent=ok?`Not ready yet: ${m.total-m.need.length} of ${m.total} voice lines saved.`:'Not ready yet. Keep the internet on, close the app and open it again.';b.hidden=!ok}}
  catch(e){line.textContent='Could not check just now.'}}
 check()};
