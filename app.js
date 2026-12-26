// Bal Duniya: watch a little, do something real, win. Everything is saved only on this phone.
const app=document.getElementById('app');
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let lang='hi',mins=30;try{lang=localStorage.getItem('bdlang')==='en'?'en':'hi';mins=+localStorage.getItem('bdmin')||30}catch(e){}
const today=new Date().toLocaleDateString('en-CA');
let data=get('bd2');if(!data||data.day!==today)data={day:today,ids:[],stars:0,sec:0};
let off=get('bdoff',[]),ok=get('bdok',[]),onlyOk=get('bdonly',false),wins=get('bdwins',[]),own=get('bdown',''),lastPic=null;
const left=()=>Math.max(0,1-(data.sec||0)/(mins*60)),timeUp=()=>left()<=0;
const S={hi:{watch:'देखो',do:'करो',wins:'मेरी जीत',live:'लाइव टीवी',hello:'नमस्ते! चलो, कुछ नया करें।',pick:'एक चुनो',more:'और दिखाओ',done:'हो गया!',ask:'पहले बड़ों से पूछो',show:'मम्मी-पापा को दिखाओ',alone:'मैं अकेला हूँ',quiz:'वीडियो में क्या था?',again:'फिर सोचो',yay:'शाबाश! तुमने कर दिखाया!',crown:'वाह! तुम विजेता हो!',sleep:'आज का सफ़र बहुत अच्छा रहा। अब आराम करो और बाहर खेलो। फिर मिलेंगे!',now:'अब ये करो',none:'अभी कोई लाइव नहीं है',empty:'पहली जीत का इंतज़ार है!',do1:'कोई एक काम चुनो',again2:'फिर से देखो',nothing:'पहले कुछ देखो, फिर वह यहाँ मिलेगा'},
 en:{watch:'Watch',do:'Do',wins:'My Wins',live:'Live TV',hello:'Hello! Let us do something new.',pick:'Pick one',more:'Show more',done:'Done!',ask:'Ask a grown-up first',show:'Show Mummy or Papa',alone:'I am on my own',quiz:'What was in the video?',again:'Try again',yay:'Well done! You did it!',crown:'Wow! You are a winner!',sleep:'That was a lovely adventure. Time to rest and play outside. See you next time!',now:'Now try this',none:'Nothing is live right now',empty:'Waiting for your first win!',do1:'Pick one thing to do',again2:'Watch again',nothing:'Watch something first, then it will be here'}};
const t=k=>S[lang][k];
function say(x){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x);u.lang=lang==='hi'?'hi-IN':'en-IN';u.rate=.9;speechSynthesis.speak(u)}catch(e){}}
let ac;function beep(n){try{ac=ac||new AudioContext();n.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+i*.11;o.frequency.value=f;g.gain.setValueAtTime(.16,s);g.gain.exponentialRampToValueAtTime(.001,s+.25);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+.26)})}catch(e){}}
function party(){beep([523,659,784,1047]);for(let i=0;i<34;i++){const b=document.createElement('div');b.className='bit';b.textContent=['🎉','⭐','🎈','🌸','💛'][i%5];b.style.left=Math.random()*96+'vw';b.style.animationDelay=Math.random()*.5+'s';document.body.append(b);setTimeout(()=>b.remove(),2500)}}
const el=(tag,cls,html,p=app)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;p.append(e);return e};
const txt=(tag,cls,s,p=app)=>{const e=el(tag,cls,null,p);e.textContent=s;return e};
const btn=(cls,html,f,p=app)=>{const b=el('button',cls,html,p);b.onclick=f;return b};
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const thumb=id=>`https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
function robo(size=150,mood='happy'){const z=mood==='sleep',eye=x=>z?`<path d="M${x-11} 86q11 10 22 0" stroke="#7ff6ff" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<ellipse cx="${x}" cy="86" rx="11" ry="${mood==='win'?8:13}" fill="#7ff6ff"/><circle cx="${x+3}" cy="81" r="3.5" fill="#fff"/>`;
 return `<svg class="robo" viewBox="0 0 200 220" width="${size}" height="${size*1.1}" role="img" aria-label="Robo"><path d="M100 40V18" stroke="#8a93c9" stroke-width="6"/><circle cx="100" cy="15" r="10" fill="${z?'#999':'#ff4f81'}"/><rect x="22" y="70" width="18" height="34" rx="9" fill="#3a7bd5"/><rect x="160" y="70" width="18" height="34" rx="9" fill="#3a7bd5"/><rect x="34" y="38" width="132" height="102" rx="46" fill="#4cc9f5"/><rect x="50" y="60" width="100" height="60" rx="28" fill="#14163a"/>${eye(78)}${eye(122)}<path d="M88 105q12 ${z?3:11} 24 0" stroke="#7ff6ff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="62" y="145" width="76" height="52" rx="24" fill="#4cc9f5"/><circle cx="100" cy="170" r="11" fill="#fff"/><text x="100" y="175" font-size="14" text-anchor="middle">⭐</text><path d="M62 156q-28 6-24 ${mood==='win'?-18:30}M138 156q28 6 24 ${mood==='win'?-18:30}" stroke="#3a7bd5" stroke-width="13" fill="none" stroke-linecap="round"/><rect x="72" y="195" width="20" height="16" rx="7" fill="#3a7bd5"/><rect x="108" y="195" width="20" height="16" rx="7" fill="#3a7bd5"/>${mood==='win'?'<path d="M66 44l6-30 16 18 12-24 12 24 16-18 6 30z" fill="#ffd60a" stroke="#c98f00" stroke-width="3"/>':''}${z?'<path d="M60 44q40-60 92-4z" fill="#8d6bff"/><circle cx="154" cy="42" r="10" fill="#fff"/>':''}</svg>`}
const PACKS={make:['✂️','बनाओ','Make'],draw:['🎨','चित्र','Draw'],move:['💃','नाचो','Move'],song:['🎵','गाने','Songs'],story:['📖','कहानी','Stories'],know:['🔬','जानो','Discover']};
// [picture, Hindi, English, needs a grown-up]
const TASKS={make:[['⛵','कागज़ की एक नाव बनाओ','Fold a paper boat',0],['🐢','आटे या मिट्टी से कछुआ बनाओ','Make a turtle from dough or clay',1],['✉️','घर में किसी के लिए एक कार्ड बनाओ','Make a card for someone at home',0],['🍃','गिरे हुए पत्तों से एक चेहरा बनाओ','Make a face from fallen leaves',1]],
 draw:[['🏠','अपने घर का चित्र बनाओ','Draw your home',0],['🐘','अपना पसंदीदा जानवर बनाओ','Draw your favourite animal',0],['👪','अपने परिवार का चित्र बनाओ','Draw your family',0]],
 move:[['💃','अपना नया डांस बनाकर करो','Make up your own dance',0],['🐸','मेंढक की तरह पाँच बार कूदो','Jump like a frog five times',0],['🦩','एक पैर पर दस तक खड़े रहो','Stand on one foot and count to ten',0]],
 song:[['🎤','घर वालों को एक गाना सुनाओ','Sing a song to your family',0],['🥁','हाथों से एक नई ताल बजाओ','Clap a new rhythm',0]],
 story:[['🗣️','कहानी अपने शब्दों में सुनाओ','Tell the story in your own words',0],['🎭','कहानी का एक किरदार बनकर दिखाओ','Act like someone in the story',0]],
 know:[['🔎','घर में पाँच लाल चीज़ें ढूँढो','Find five red things at home',0],['🪴','एक पौधे को पानी दो और ध्यान से देखो','Water a plant and look closely',1],['🧦','मोज़ों की जोड़ियाँ बनाओ और गिनो','Pair the socks and count them',0]]};
const tl=x=>lang==='hi'?x[1]:x[2];
// newer uploads from channels made for young children (nobody has watched these; parents can switch them off)
const CH={song:'ScratchGarden ChuChuTVHindi infobellshindirhymes HooplakidzHindi ChuChuTV CoComelon SuperSimpleSongs Pinkfong Bebefinn LittleAngel LooLooKids DaveAndAva HooplaKidz SuperSimplePlay',
 story:'channel/UC760cHmgkk00FRT1dw2DMdA disneychannel DisneyIndia MotuPatluTV KooKooTVHindi GreenGoldTV MashaBearHindi BabyBusHindi PeppaPigHindiOfficial PeppaPigOfficial BlueyOfficialChannel MashaBearEN netflixjr DisneyKids OmNomStories Booba StorylineOnline',
 know:'MarkRober TEDEd crashcoursekids natgeokids SciShowKids NumberBlocks msrachel SesameStreet Blippi Peekabookidz',draw:'artforkidshub',make:'redtedart',move:'DannyGo CosmicKidsYoga GoNoodle'};
const PACK={};Object.entries(CH).forEach(([p,l])=>l.split(' ').forEach(h=>PACK[h]=p));
const BAD=/kill|blood|horror|\bgun|prank|kiss|fight|\bdie\b|\bdead\b|unboxing|world tv premiere|sony ?liv|chudail|चुड़ैल|sasura+l|rom-?com|india vs pak|starts tonight/i;
const SPOOKY=/scary|spooky|ghost|bhoot|भूत|zombie|monster|vampir|skeleton|witch|haunted/i;
let spooky=get('bdspooky',false),loved=get('bdlove',[]);
const have=new Set(CURATED.map(v=>v[0]));
const EXTRA=(typeof NEWVIDEOS==='undefined'?[]:NEWVIDEOS).filter(r=>PACK[r[6]]&&(r[3]==='hi'||r[3]==='en')&&!have.has(r[0])&&!BAD.test(r[5])&&(!r[6].startsWith('channel/UC760')||/honey|bunny|guru aur bhole|kicko|obocchama|paap|shin ?chan|magoo|हनी|शिनचैन/i.test(r[5]))).map(r=>[r[0],PACK[r[6]],r[3],'',r[5],r[2]]);
let extraOn=get('bdnew',true),seen=get('bdseen',[]);
const saw=id=>{seen=[...seen.filter(x=>x!==id),id].slice(-1500);put('bdseen',seen)};
// never watched first (full-width before tall), then the longest ago
const fresh=a=>{const k=v=>{const i=seen.indexOf(v[0]);return i<0?(v[5]==='v'?1:0):10+i};return shuffle(a).sort((x,y)=>k(x)-k(y))};
const fits=v=>(v[2]==='x'||v[2]===lang)&&!off.includes(v[0])&&(!onlyOk||ok.includes(v[0]));
const all=()=>extraOn&&!onlyOk?[...CURATED,...EXTRA]:CURATED;
const lib=p=>all().filter(v=>spooky||!SPOOKY.test(v[4])).filter(v=>fits(v)&&(!p||v[1]===p));
// one sitting: the chosen video, then its pack, then other packs; full-width (usually longer) videos first
const RUN=12;
function runFrom(v,pack){return [v,...fresh(lib(pack).filter(x=>x!==v)),...fresh(lib().filter(x=>x[1]!==pack))].slice(0,RUN)}
const trail=[];
const go=f=>{trail.push(f);history.pushState(trail.length,'');f()};
const swap=f=>{if(!trail.length)return go(f);trail[trail.length-1]=f;f()};
const goHome=()=>trail.length?history.go(-trail.length):home();
addEventListener('popstate',e=>{trail.length=Math.min(e.state||0,trail.length);(trail[trail.length-1]||home)()});
function screen(back){stopPlayer();try{speechSynthesis.cancel()}catch(e){}app.innerHTML='';scrollTo(0,0);const bar=el('div','bar','');if(back){const n=el('div','nav','',bar);btn('chip','⬅️',()=>history.back(),n).setAttribute('aria-label','back');btn('chip','🏠',goHome,n)}else btn('chip',lang==='hi'?'EN':'हिं',()=>{lang=lang==='hi'?'en':'hi';try{localStorage.setItem('bdlang',lang)}catch(e){}home()},bar);
 el('div','chip lantern',`🏮<span class="tube"><i style="width:${left()*100}%"></i></span>`,bar);const lk=el('button','chip','🔒',bar);let h;const stop=()=>clearTimeout(h);lk.onpointerdown=()=>{h=setTimeout(()=>go(()=>gate(parents)),2000)};lk.onpointerup=lk.onpointerleave=stop;lk.oncontextmenu=e=>e.preventDefault();lk.setAttribute('aria-label','Parents: press and hold');return bar}
function home(){trail.length=0;screen(false);txt('h1','','बाल दुनिया');if(timeUp())return asleep(true);
 const list=lib(),v=fresh(list)[0];
 if(v){const hero=btn('hero',`<img alt="" src="${thumb(v[0])}">${robo(104)}<b>▶</b>`,()=>{const l=runFrom(v,v[1]);go(()=>play(l,v[1]))});hero.setAttribute('aria-label',t('watch'))}
 const g=el('div','grid','');[['c0','▶️',t('watch'),watch],['c1','✋',t('do'),doList],['c2','⭐',t('wins'),myWins],['c3','📺',t('live'),liveTv]].forEach(([c,e,n,f])=>btn('tile '+c,`<span>${e}</span>${n}`,()=>{say(n);go(f)},g));btn('tile c5 wide',`<span>❤️</span>${t('again2')}`,()=>{say(t('again2'));go(again)},g);balloons()}
function asleep(inHome){if(!inHome)screen(true);el('div','',robo(210,'sleep'));txt('div','panel',t('sleep'));const g=el('div','grid','');btn('tile c1',`<span>✋</span>${t('do')}`,()=>go(doList),g);btn('tile c2',`<span>⭐</span>${t('wins')}`,()=>go(myWins),g);say(t('sleep'))}
function watch(){if(timeUp())return asleep();screen(true);const g=el('div','grid','');Object.entries(PACKS).forEach(([k,p],i)=>{if(lib(k).length)btn('tile c'+i,`<span>${p[0]}</span>${tl(p)}`,()=>{say(tl(p));const three=fresh(lib(k)).slice(0,3);go(()=>pickOne(k,three))},g)})}
function pickOne(k,three){screen(true);txt('h2','',`${PACKS[k][0]} ${t('pick')}`);three.forEach(v=>{const c=btn('card',`<img alt="" src="${thumb(v[0])}">${v[3]?`<i>${v[3]}</i>`:''}`,()=>{const l=runFrom(v,k);go(()=>play(l,k))});c.setAttribute('aria-label',v[4])});btn('soft','🔁 '+t('more'),()=>{const rest=lib(k).filter(v=>!three.includes(v)),next=fresh(rest.length>2?rest:lib(k)).slice(0,3);swap(()=>pickOne(k,next))})}
function again(){screen(true);txt('h2','','🔁 '+t('again2'));const pool=all().filter(v=>!off.includes(v[0])&&(!onlyOk||ok.includes(v[0]))),ids=[...new Set([...loved.slice().reverse(),...seen.slice().reverse()])],list=ids.map(i=>pool.find(v=>v[0]===i)).filter(Boolean).slice(0,30);
 if(!list.length)return txt('div','panel',t('nothing'));
 list.forEach(v=>{const c=btn('card',`<img loading="lazy" alt="" src="${thumb(v[0])}">${loved.includes(v[0])?'<i>❤️</i>':''}`,()=>{const l=runFrom(v,v[1]);go(()=>play(l,v[1]))});c.setAttribute('aria-label',v[4])})}
/* player: up to RUN in a row by itself, then something to do */
let pl=null,clock=null,run=0,pv=null;
function stopPlayer(){run++;clearInterval(clock);try{pl&&pl.destroy&&pl.destroy()}catch(e){}pl=null;const p=document.getElementById('player');if(p)p.remove();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
function play(list,pack,live){if(timeUp())return asleep();screen(true);const mine=run;let at=0;const id=()=>list[at][0];
 const p=el('div','','',document.body);p.id='player';const inner=el('div','','',p);inner.id='in';const box=el('div','','',inner);box.id='box';const host=el('div','','',box);const ctl=el('div','','',inner);ctl.id='ctl';
 const finish=()=>{if(live)return history.back();const x=pickTask(pack);swap(()=>task(pack,x))};
 const shape=()=>p.classList.toggle('tall',!live&&list[at][5]==='v'),lock=()=>{const o=window.screen.orientation;o&&o.lock&&o.lock(p.classList.contains('tall')?'portrait':'landscape').catch(()=>{})};shape();
 const move=d=>{const n=at+d;if(n<0)return;if(n>=list.length){if(!live)return finish();at=0}else at=n;if(!live){lastPic=list[at][3]||null;saw(id())}shape();heart();if(document.fullscreenElement)lock();pl&&pl.loadVideoById&&pl.loadVideoById(id())};
 const full=on=>{p.classList.toggle('full',on);if(on){const f=p.requestFullscreen;f&&Promise.resolve(f.call(p)).then(lock).catch(()=>{})}else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
 [['⬅️','back',()=>history.back()],['⏮️','previous',()=>move(-1)],['⏭️','next',()=>move(1)],['🤍','love',()=>{const i=id();loved=loved.includes(i)?loved.filter(x=>x!==i):[...loved,i].slice(-200);put('bdlove',loved);heart();beep([660,990])}],['⛶','full screen',()=>full(!p.classList.contains('full'))],['✋','do',finish]].forEach(([e,l,f])=>btn('',e,f,ctl).setAttribute('aria-label',l));
 const heart=()=>{const b=ctl.querySelector('[aria-label="love"]');b.textContent=loved.includes(id())?'❤️':'🤍';b.style.display=live?'none':''};heart();
 const turned=matchMedia('(orientation:landscape) and (max-height:600px)');if(turned.matches)p.classList.add('full');turned.onchange=e=>{if(e.matches&&mine===run)p.classList.add('full')};
 if(!live){lastPic=list[0][3]||null;saw(list[0][0])}
 const make=()=>{if(mine!==run)return;if(!window.YT||!YT.Player)return setTimeout(make,300);pl=new YT.Player(host,{host:'https://www.youtube-nocookie.com',videoId:id(),playerVars:{autoplay:1,playsinline:1,rel:0,fs:0,origin:location.origin},events:{onStateChange:e=>{if(e.data===0)move(1)},onError:()=>move(1)}})};make();
 clock=setInterval(()=>{if(document.hidden)return;data.sec=(data.sec||0)+1;put('bd2',data);if(timeUp())swap(()=>asleep())},1000)}
function liveTv(){if(timeUp())return asleep();screen(true);txt('h2','','📺 '+t('live'));const list=(typeof LIVE==='undefined'?[]:LIVE).slice().sort((a,b)=>(b[2]===lang)-(a[2]===lang));if(!list.length)return txt('div','panel',t('none'));
 const g=el('div','grid','');list.forEach((v,i)=>btn('tile c'+i%6,`<span>📡</span><small></small>`,()=>go(()=>play([...list.slice(i),...list.slice(0,i)],null,true)),g).querySelector('small').textContent=v[1].split(' - ')[0])}
/* do, then win */
function doList(){screen(true);const open=(k,x)=>{lastPic=null;const c=[...x];go(()=>task(k,c))};txt('h2','',t('do1'));const g=el('div','grid','');if(own)btn('tile c5','<span>⭐</span><small></small>',()=>open(null,['⭐',own,own,0]),g).querySelector('small').textContent=own;
 shuffle(Object.entries(TASKS).flatMap(([k,l])=>l.map(x=>[k,x]))).slice(0,own?3:4).forEach(([k,x],i)=>btn('tile c'+i,`<span>${x[0]}</span><small>${tl(x)}</small>`,()=>open(k,x),g));btn('soft','🔁 '+t('more'),doList)}
const pickTask=pack=>{const l=TASKS[pack]||TASKS.draw;return [...(own?['⭐',own,own,0]:l[Math.floor(Math.random()*l.length)])]};
function task(pack,x){if(x.won)return history.back();screen(true);txt('h2','',t('now'));el('div','big',x[0]);txt('div','panel',tl(x));if(x[3])txt('div','warn','🧑 '+t('ask'));btn('soft','🔊',()=>say(tl(x)));btn('go','✅ '+t('done'),()=>go(()=>finished(x)));say((x[3]?t('ask')+'। ':'')+tl(x))}
function finished(x){if(x.won)return history.back();screen(true);el('div','',robo(150));const g=el('div','grid','');btn('tile c3',`<span>👨‍👩‍👧</span>${t('show')}`,()=>go(()=>gate(()=>win(x,true))),g);btn('tile c4',`<span>🤖</span>${t('alone')}`,()=>lastPic?swap(()=>quiz(x)):win(x,false),g)}
function quiz(x){if(x.won)return history.back();screen(true);txt('h2','',t('quiz'));say(t('quiz'));const other=shuffle(CURATED.map(v=>v[3]).filter(e=>e!==lastPic))[0],g=el('div','grid',''),msg=txt('h2','','');shuffle([lastPic,other]).forEach((e,i)=>btn('tile c'+(i*2+2),`<span>${e}</span>`,()=>{if(e===lastPic)win(x,false);else{msg.textContent=t('again');say(t('again'));beep([300,220])}},g))}
function win(x,crown){x.won=1;wins.push({e:x[0],c:crown,d:today});if(x[1]===own){own='';put('bdown','')}put('bdwins',wins);lastPic=null;swap(()=>{screen(true);el('div','',robo(200,crown?'win':'happy'));txt('div','panel',t(crown?'crown':'yay'));el('div','big',x[0]);btn('go','⭐ '+t('wins'),()=>go(myWins))});party();fireworks();say(t(crown?'crown':'yay'))}
function myWins(){screen(true);txt('h2','','⭐ '+t('wins'));const j=el('div','jar','');wins.slice(-30).forEach(w=>txt('span','',w.c?'👑'+w.e:w.e,j));if(!wins.length)txt('div','panel',t('empty'))}
/* fun: balloons to pop, fireworks for a win */
function burst(x,y,n=18){for(let i=0;i<n;i++){const s=el('i','spark','',document.body),a=i/n*6.28,d=60+Math.random()*60;s.style.cssText=`left:${x}px;top:${y}px;background:hsl(${Math.random()*360} 100% 60%);--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px`;setTimeout(()=>s.remove(),900)}}
function fireworks(){for(let i=0;i<6;i++)setTimeout(()=>{burst(40+Math.random()*(innerWidth-80),80+Math.random()*innerHeight*.5,22);beep([200+Math.random()*200,900])},i*350)}
function balloons(){const r=el('div','balloons','');[0,70,140,210,290].forEach((h,i)=>{const b=btn('balloon','🎈',()=>{const q=b.getBoundingClientRect();burst(q.x+q.width/2,q.y+q.height/3);beep([880,1320]);b.style.visibility='hidden';setTimeout(()=>b.style.visibility='',2500)},r);b.style.filter=`hue-rotate(${h}deg) saturate(1.5)`;b.style.animationDelay=-i*.7+'s';b.setAttribute('aria-label','balloon')})}
/* parents */
function gate(then){screen(true);const a=6+Math.floor(Math.random()*4),b=6+Math.floor(Math.random()*4);txt('div','panel',`Grown-ups only: ${a} × ${b} = ?`);const g=el('div','row','');shuffle([a*b,a*b+a,a*b-b]).forEach(v=>btn('soft',v,()=>v===a*b?swap(then):history.back(),g))}
function parents(){screen(true);txt('h2','','👨‍👩‍👧 Parents');txt('div','panel',`Video time today: ${Math.round((data.sec||0)/60)} of ${mins} minutes`);
 const r=el('div','row','');[15,30,45,60].forEach(n=>btn(n===mins?'go':'soft',`${n} min`,()=>{mins=n;try{localStorage.setItem('bdmin',n)}catch(e){}parents()},r));
 txt('h2','','Give your own task');const i=el('textarea','');i.rows=2;i.value=own;i.placeholder='Type, or speak with your keyboard mic';btn('soft','Save task',e=>{own=i.value.trim();put('bdown',own);e.target.textContent=own?'✅ Saved: it is first in "Do"':'Task cleared'});
 txt('h2','',`Check the videos (${ok.filter(x=>CURATED.some(v=>v[0]===x)).length} of ${CURATED.length})`);txt('div','warn','Chosen by title only. Please watch, then tap ✅ to approve or 🚫 to remove. New videos she watched recently are listed first.');
 btn(onlyOk?'go':'soft',onlyOk?'✓ Child sees approved videos only':'Show only approved videos to the child',()=>{onlyOk=!onlyOk;put('bdonly',onlyOk);parents()});
 btn(extraOn?'go':'soft',extraOn?`✓ New videos are ON (${EXTRA.length}, not checked)`:'New videos are OFF',()=>{extraOn=!extraOn;put('bdnew',extraOn);parents()});
 btn(spooky?'go':'soft',spooky?'👻 Spooky cartoons are ON':'👻 Spooky cartoons are OFF',()=>{spooky=!spooky;put('bdspooky',spooky);parents()});
 const holder=el('div','row','');btn('soft','📋 Open the video list',e=>{e.target.remove();[...seen.slice(-20).reverse().map(i=>EXTRA.find(v=>v[0]===i)).filter(Boolean),...CURATED].forEach(v=>{const row=el('div','item',`<img loading="lazy" alt="" src="${thumb(v[0])}"><span></span>`,holder);row.querySelector('span').textContent=`${v[3]} ${v[4]}`;const a=el('a','','▶️',row);a.href='https://www.youtube.com/watch?v='+v[0];a.target='_blank';a.rel='noopener';a.style.fontSize='24px';
  const y=btn(ok.includes(v[0])?'on':'','✅',()=>{ok=ok.includes(v[0])?ok.filter(q=>q!==v[0]):[...ok,v[0]];off=off.filter(q=>q!==v[0]);put('bdok',ok);put('bdoff',off);y.className=ok.includes(v[0])?'on':'';n.className=''},row),n=btn(off.includes(v[0])?'on':'','🚫',()=>{off=off.includes(v[0])?off.filter(q=>q!==v[0]):[...off,v[0]];ok=ok.filter(q=>q!==v[0]);put('bdok',ok);put('bdoff',off);n.className=off.includes(v[0])?'on':'';y.className=''},row)})});
 txt('div','panel','Privacy: no sign-up, no names, no comments. Wins and settings stay on this phone. Videos and live TV play through YouTube, which processes data and may show ads. Live streams cannot be checked in advance, so sit nearby.').style.fontSize='16px';
 const more=btn('soft','🎲 Extra games',()=>location.href='classic.html#games');btn('soft','🗑️ Erase everything on this phone',()=>{if(more.dataset.sure){try{localStorage.clear()}catch(e){}location.reload()}else{more.dataset.sure=1;txt('div','warn','Tap Erase once more to confirm.')}})}
home();
