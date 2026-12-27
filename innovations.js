// रोबो लैब, from innovations.json: teach the robot, colour hunt (camera), make your own level, sound theatre.
// Camera and microphone are used only here, on the phone, and nothing is saved or sent.
let IN=null,release=null;fetch('innovations.json').then(r=>r.json()).then(d=>IN=d).catch(()=>{});
const stopSensor=()=>{if(release){const f=release;release=null;f()}};
const screenBefore=screen;screen=back=>{stopSensor();screenBefore(back)};
addEventListener('visibilitychange',()=>{if(document.hidden)stopSensor()});
const IL=(o,k)=>o[k+(lang==='hi'?'Hi':'En')];
const choose=o=>lang==='hi'?o.hi:o.en;
function labTiles(list){const g=el('div','grid','');list.forEach(([c,icon,name,fn])=>btn('tile '+c,`<span>${icon}</span><small>${name}</small>`,()=>{say(name);go(fn)},g));return g}
function labHome(){screen(true);const T=IN.teachTheRobot,C=IN.phygitalToyScanner,D=IN.copilotDirector,V=IN.voiceTheatre;txt('h2','','🤖 '+L2('रोबो लैब','Robo Lab'));el('div','',robo(130));
 labTiles([['c0','🧑‍🏫',IL(T,'title'),teachHome],['c1','🌈',L2('रंग खोजो','Colour hunt'),colourHunt],['c3','🧩',IL(D,'title'),levelHome],['c4','🎭',IL(V,'title'),theatre]])}
/* teach the robot */
function teachHome(){screen(true);const T=IN.teachTheRobot,all=[...T.wrongBeliefs,...T.orderChallenges],done=get('bdtaught',[]);const left=all.filter(x=>!done.includes(x.id)),x=left.length?left[0]:shuffle(all.slice())[0];
 txt('h2','','🧑‍🏫 '+IL(T,'title'));el('div','',robo(140));const msg=txt('div','panel',x.options?IL(x,'robotClaim'):IL(x,'prompt'));say(IL(T,'intro')+' '+msg.textContent);
 let over=false;const win_=s=>{over=true;msg.textContent='🎉 '+s;say(s);party();if(!done.includes(x.id))put('bdtaught',[...done,x.id]);btn('go','▶ '+L2('और सिखाओ','Teach more'),()=>swap(teachHome))};
 const g=el('div',x.options?'grid':'grid three','');
 if(x.options)shuffle(x.options.slice()).forEach((o,i)=>{const b=btn('tile c'+i,`<span>${o.icon}</span><small>${choose(o)}</small>`,()=>{if(over)return;if(o.isCorrect){b.classList.add('picked');win_(IL(x,'robotThanks'))}else{beep([220]);say(L2('कोई बात नहीं, फिर सोचो','Think once more'))}},g)});
 else{let at_=0;x.cards.forEach((c,i)=>{const b=btn('tile c'+i,`<span>${c.icon}</span><small>${choose(c)}</small>`,()=>{if(over||b.classList.contains('picked'))return;if(x.correctSequence[at_]!==c.id){beep([220]);return say(L2('पहले क्या होगा? फिर सोचो','What comes first? Think again'))}b.classList.add('picked');b.querySelector('small').textContent=++at_ +'. '+choose(c);beep([500+at_*150]);say(choose(c));if(at_===x.correctSequence.length)win_(IL(x,'success'))},g)})}}
/* colour hunt */
const inRange=(c,[r,g,b])=>(c.rMin===undefined||r>=c.rMin)&&(c.rMax===undefined||r<=c.rMax)&&(c.gMin===undefined||g>=c.gMin)&&(c.gMax===undefined||g<=c.gMax)&&(c.bMin===undefined||b>=c.bMin)&&(c.bMax===undefined||b<=c.bMax);
function colourHunt(){screen(true);const C=IN.phygitalToyScanner;txt('h2','','🌈 '+IL(C,'title'));
 if(!get('bdcamera',false)){const s=L2('यह खेल कैमरे से खेलते हैं। मम्मी-पापा से 🔒 में चालू करवाओ।','This game uses the camera. Ask a grown-up to switch it on behind 🔒.');txt('div','panel',s);say(s);return}
 const n=get('bdhunt',0),m=C.missions[n%C.missions.length],msg=txt('div','panel',m.icon+' '+IL(m,'prompt'));say(IL(m,'prompt'));txt('div','warn',IL(C,'privacyNote'));
 const box=el('div','lens','<video playsinline muted></video><i></i>'),video=box.firstChild,cv=document.createElement('canvas');cv.width=cv.height=12;const x=cv.getContext('2d',{willReadFrequently:true});let stream=null,timer=null,gone=false,hits=0;
 release=()=>{gone=true;clearInterval(timer);stream&&stream.getTracks().forEach(t=>t.stop())};
 btn('soft','⏭️ '+L2('दूसरा रंग','Another colour'),()=>{put('bdhunt',n+1);swap(colourHunt)});
 (async()=>{try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});if(gone||!box.isConnected)return s.getTracks().forEach(t=>t.stop());stream=s;video.srcObject=s;await video.play();
  timer=setInterval(()=>{if(!video.videoWidth||talking)return;x.drawImage(video,video.videoWidth/2-20,video.videoHeight/2-20,40,40,0,0,12,12);const d=x.getImageData(0,0,12,12).data,sum=[0,0,0];for(let i=0;i<d.length;i+=4){sum[0]+=d[i];sum[1]+=d[i+1];sum[2]+=d[i+2]}
   hits=inRange(m.rgbRange,sum.map(v=>v/144))?hits+1:0;if(hits>=4){stopSensor();put('bdhunt',n+1);msg.textContent='🎉 '+IL(m,'found');say(IL(m,'found'));party();btn('go','▶ '+L2('अगला रंग','Next colour'),()=>swap(colourHunt))}},C.sampleIntervalMs||200)}
  catch(e){msg.textContent=L2('कैमरा नहीं खुला। बड़ों से कहो कि कैमरे की अनुमति दें।','The camera did not open. Ask a grown-up to allow it.')}})()}
/* make your own level */
const reach=(n,rocks,star)=>{const start=n*(n-1),seen=new Set([start]),q=[start];while(q.length){const p=q.shift();if(p===star)return true;const r=Math.floor(p/n),c=p%n;[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(([a,b])=>{const k=a*n+b;if(a>=0&&a<n&&b>=0&&b<n&&!seen.has(k)&&!rocks.includes(k)){seen.add(k);q.push(k)}})}return false};
function mazeBoard(n){const b=el('div','maze','');b.style.gridTemplateColumns=`repeat(${n},1fr)`;return b}
function levelHome(){screen(true);const D=IN.copilotDirector,n=D.gridSize;txt('h2','','🧩 '+IL(D,'title'));
 const help=txt('div','panel',L2('पहले तारा रखो, फिर चार तक पत्थर','First place the star, then up to four rocks'));say(help.textContent);
 let star=null,speed=D.speeds[0],sound=D.victorySounds[0];const rocks=[],board=mazeBoard(n),cells=[];
 const paint=()=>cells.forEach((c,i)=>c.textContent=i===n*(n-1)?'🤖':i===star?'⭐':rocks.includes(i)?'🪨':'');
 for(let i=0;i<n*n;i++)cells.push(btn('cell','',()=>{if(i===n*(n-1))return;if(star===null)star=i;else if(i===star){star=null}else if(rocks.includes(i))rocks.splice(rocks.indexOf(i),1);else if(rocks.length<D.maxRocks){rocks.push(i);if(!reach(n,rocks,star)){rocks.pop();say(L2('रास्ता बंद हो जाएगा। कहीं और रखो।','That blocks the way. Put it somewhere else.'))}}beep([500]);paint()},board));paint();
 const pick=(list,set)=>{const row=el('div','row','');list.forEach((o,i)=>{const b=btn(i?'soft':'soft on',o.icon+' '+choose(o),()=>{set(o);[...row.children].forEach(c=>c.classList.toggle('on',c===b));o.freqs?beep(o.freqs):beep([600])},row)})};
 pick(D.speeds,o=>speed=o);pick(D.victorySounds,o=>sound=o);
 btn('go','✅ '+L2('लेवल तैयार','Level ready'),()=>{if(star===null)return say(L2('पहले तारा रखो','Place the star first'));const lv={star,rocks:rocks.slice(),speed:speed.id,sound:sound.id};put(D.storageKey,[lv,...get(D.storageKey,[])].slice(0,6));go(()=>levelPlay(lv,true))});
 const old=get(D.storageKey,[]);if(old.length){txt('h2','',L2('मेरे लेवल','My levels'));const g=el('div','grid three','');old.forEach((lv,i)=>btn('tile c'+i%5,`<span>🗺️</span><small>${i+1}</small>`,()=>go(()=>levelPlay(lv,false)),g))}}
function levelPlay(lv,fresh){screen(true);const D=IN.copilotDirector,n=D.gridSize,speed=D.speeds.find(s=>s.id===lv.speed)||D.speeds[0],sound=D.victorySounds.find(s=>s.id===lv.sound)||D.victorySounds[0];
 const msg=txt('div','panel',fresh?IL(D,'sharePrompt'):L2('तीर लगाओ और रोबो को तारे तक ले जाओ','Add arrows and take Robo to the star'));say(msg.textContent);
 const board=mazeBoard(n),cells=[...Array(n*n)].map(()=>el('i','',null,board)),plan=[];let running=false,timer=null;release=()=>clearInterval(timer);
 const draw=p=>cells.forEach((c,i)=>c.textContent=i===p?'🤖':i===lv.star?'⭐':lv.rocks.includes(i)?'🪨':'');draw(n*(n-1));
 const line=txt('div','panel seq',' '),show=()=>line.textContent=plan.map(m=>m[0]).join(' ')||' ',row=el('div','row','');
 [['⬆️',-1,0],['⬇️',1,0],['⬅️',0,-1],['➡️',0,1]].forEach(m=>btn('soft arrow',m[0],()=>{if(!running&&plan.length<12){plan.push(m);show();beep([500])}},row));
 btn('soft arrow','⌫',()=>{if(!running){plan.pop();show()}},row);
 btn('go','▶ '+L2('चलो','Go'),()=>{if(running||!plan.length)return;running=true;let p=n*(n-1),i=0;const end=(ok)=>{clearInterval(timer);if(ok){const s=L2('वाह! तारा मिल गया!','Wow! You found the star!');msg.textContent='🎉 '+s;say(s);party();whenQuiet(()=>beep(sound.freqs),600,()=>msg.isConnected)}else{const s=L2('कोई बात नहीं, फिर कोशिश करो','Never mind, try again');msg.textContent=s;say(s);plan.length=0;show();draw(n*(n-1));running=false}};
  timer=setInterval(()=>{const m=plan[i++];if(!m)return end(false);const r=Math.floor(p/n)+m[1],c=p%n+m[2],k=r*n+c;if(r<0||r>=n||c<0||c>=n||lv.rocks.includes(k))return end(false);p=k;draw(p);beep([400+i*40]);if(p===lv.star)end(true)},speed.stepMs)})}
/* sound theatre */
function theatre(){screen(true);const V=IN.voiceTheatre,n=get('bdscene',0),s=V.scenes[n%V.scenes.length],story=IL(s,'story');txt('h2','','🎭 '+IL(V,'title'));const msg=txt('div','panel',story);say(story);
 let over=false;const end=kind=>{if(over)return;over=true;stopSensor();mic.remove();put('bdscene',n+1);const b=s[kind+'Branch'];msg.textContent=b.reward+' '+choose(b);say(choose(b));party();btn('go','▶ '+L2('अगली कहानी','Next story'),()=>swap(theatre))};
 const g=el('div','grid','');btn('tile c4',`<span>👏</span><small>${L2('धीरे से','Softly')}</small>`,()=>end('quiet'),g);btn('tile c0',`<span>🦁</span><small>${L2('ज़ोर से','Loudly')}</small>`,()=>end('loud'),g);
 const mic=btn('soft','🎙️ '+L2('आवाज़ से खेलो','Play with your voice'),async()=>{if(over||mic.disabled)return;mic.disabled=true;try{speechSynthesis.cancel()}catch(e){}if(typeof hushMine==='function')hushMine();talking=false;talkRun++;document.body.classList.remove('talking');
  let stream,ac_,timer,gone=false;release=()=>{gone=true;clearInterval(timer);stream&&stream.getTracks().forEach(t=>t.stop());ac_&&ac_.close()};
  try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,autoGainControl:false}});if(gone||!mic.isConnected)return stream.getTracks().forEach(t=>t.stop());ac_=new AudioContext();await ac_.resume();const an=ac_.createAnalyser();an.fftSize=1024;ac_.createMediaStreamSource(stream).connect(an);const d=new Float32Array(1024);let top=0,ticks=0;mic.textContent='👂 '+L2('सुन रहा हूँ…','Listening…');
   timer=setInterval(()=>{an.getFloatTimeDomainData(d);top=Math.max(top,Math.sqrt(d.reduce((a,v)=>a+v*v,0)/d.length));if(++ticks<80)return;stopSensor();if(top>=V.thresholds.loudRoarMin)end('loud');else if(top>=V.thresholds.quietClapMin)end('quiet');else{mic.disabled=false;mic.textContent='🎙️ '+L2('फिर से कोशिश','Try again');say(L2('सुनाई नहीं दिया। फिर से करो।','I could not hear you. Try again.'))}},50)}
  catch(e){mic.textContent=L2('माइक नहीं खुला, ऊपर दबाकर खेलो','Mic not open: tap the pictures instead')}});
 txt('div','warn',IL(V,'privacyNote'))}
/* home tile and the grown-up switch for the camera */
const extrasBefore=homeExtras;homeExtras=()=>{extrasBefore();const g=app.querySelector('.grid.menu');if(g&&IN){const name=L2('रोबो लैब','Robo Lab');btn('tile c3',`<span>🤖</span><small>${name}</small>`,()=>{say(name);go(labHome)},g)}};
const parentsBefore=parents;parents=()=>{parentsBefore();txt('h2','','📷 Camera game');txt('div','warn','Colour hunt looks at the colour in the middle of the camera. It takes no photo and sends nothing.');const on=get('bdcamera',false);btn(on?'soft':'go',on?'Camera game is ON · tap to switch off':'Camera game is OFF · tap to switch on',()=>{put('bdcamera',!on);parents()})};
