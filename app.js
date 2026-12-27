// Bal Duniya: watch a little, do something real, win. Everything is saved only on this phone.
const app=document.getElementById('app');
let calm=false;try{calm=localStorage.getItem('bdcalm')==='true'}catch(e){}document.body.classList.toggle('calm',calm);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let lang='hi',mins=240;try{lang=localStorage.getItem('bdlang')==='en'?'en':'hi';mins=+localStorage.getItem('bdmin')||240}catch(e){}
const today=new Date().toLocaleDateString('en-CA');
let data=get('bd2');if(!data||data.day!==today)data={day:today,ids:[],stars:0,sec:0};
let off=get('bdoff',[]),ok=get('bdok',[]),onlyOk=get('bdonly',false),wins=get('bdwins',[]),own=get('bdown',''),lastPic=null;
const left=()=>Math.max(0,1-(data.sec||0)/(mins*60)),timeUp=()=>left()<=0;
const S={hi:{watch:'देखो',do:'करो',wins:'मेरी जीत',live:'लाइव टीवी',hello:'नमस्ते! चलो, कुछ नया करें।',pick:'एक चुनो',more:'और दिखाओ',done:'हो गया!',ask:'पहले बड़ों से पूछो',show:'मम्मी-पापा को दिखाओ',alone:'मैं अकेला हूँ',quiz:'वीडियो में क्या था?',again:'फिर सोचो',yay:'शाबाश! तुमने कर दिखाया!',crown:'वाह! तुम विजेता हो!',sleep:'आज का सफ़र बहुत अच्छा रहा। अब आराम करो और बाहर खेलो। फिर मिलेंगे!',now:'अब ये करो',none:'अभी कोई लाइव नहीं है',empty:'पहली जीत का इंतज़ार है!',do1:'कोई एक काम चुनो',friend:'मेरा साथी',right:'हाँ! सही पहचाना',play:'एक पहेली खेलो',again2:'फिर से देखो',nothing:'पहले कुछ देखो, फिर वह यहाँ मिलेगा'},
 en:{watch:'Watch',do:'Do',wins:'My Wins',live:'Live TV',hello:'Hello! Let us do something new.',pick:'Pick one',more:'Show more',done:'Done!',ask:'Ask a grown-up first',show:'Show Mummy or Papa',alone:'I am on my own',quiz:'What was in the video?',again:'Try again',yay:'Well done! You did it!',crown:'Wow! You are a winner!',sleep:'That was a lovely adventure. Time to rest and play outside. See you next time!',now:'Now try this',none:'Nothing is live right now',empty:'Waiting for your first win!',do1:'Pick one thing to do',friend:'My friend',right:'Yes! You spotted it',play:'Play a picture puzzle',again2:'Watch again',nothing:'Watch something first, then it will be here'}};
const t=k=>S[lang][k];
/* the voice: one sentence at a time, and screens wait until it has finished */
let talkRun=0,talking=false,saidAt=0;
function bestVoice(tag){const v=speechSynthesis.getVoices().filter(v=>v.lang.replace('_','-')===tag);return v.find(v=>/natural|neural|enhanced|premium/i.test(v.name))||v.find(v=>/google/i.test(v.name))||null}
function say(x){try{speechSynthesis.cancel();const run=++talkRun,tag=lang==='hi'?'hi-IN':'en-IN',parts=String(x).match(/[^।.!?]+[।.!?]*/g)||[String(x)],voice=bestVoice(tag);
 const hush=()=>{if(run===talkRun){talking=false;document.body.classList.remove('talking')}};talking=true;saidAt=Date.now();
 parts.forEach((p,i)=>{const u=new SpeechSynthesisUtterance(p.trim());u.lang=tag;if(voice)u.voice=voice;u.rate=.92;u.pitch=1.05;if(!i)u.onstart=()=>{if(run===talkRun)document.body.classList.add('talking')};if(i===parts.length-1)u.onend=u.onerror=hush;speechSynthesis.speak(u)});
 setTimeout(hush,4000+String(x).length*200)}catch(e){talking=false}}
// run fn after at least `min` ms, and not while a sentence is still being spoken
function whenQuiet(fn,min,alive,max=min+30000){const began=Date.now(),look=()=>{if(alive&&!alive())return;const ago=Date.now()-began;let idle=false;try{idle=ago>2000&&speechSynthesis.speaking===false&&!speechSynthesis.pending}catch(e){}if(ago>=min&&(!talking||idle||ago>=max))return fn();setTimeout(look,250)};setTimeout(look,Math.min(min,250))}
let ac;function beep(n){try{ac=ac||new AudioContext();n.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+i*.11;o.frequency.value=f;g.gain.setValueAtTime(.16,s);g.gain.exponentialRampToValueAtTime(.001,s+.25);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+.26)})}catch(e){}}
function party(){beep([523,659,784,1047]);for(let i=0;i<34;i++){const b=document.createElement('div');b.className='bit';b.textContent=['🎉','⭐','🎈','🌸','💛'][i%5];b.style.left=Math.random()*96+'vw';b.style.animationDelay=Math.random()*.5+'s';document.body.append(b);setTimeout(()=>b.remove(),2500)}}
const el=(tag,cls,html,p=app)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;p.append(e);return e};
const txt=(tag,cls,s,p=app)=>{const e=el(tag,cls,null,p);e.textContent=s;return e};
const btn=(cls,html,f,p=app)=>{const b=el('button',cls,html,p);b.onclick=f;return b};
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const thumb=id=>`https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const robo=(size,mood)=>mascot(size,mood);
const PACKS={make:['✂️','बनाओ','Make'],draw:['🎨','चित्र','Draw'],move:['💃','नाचो','Move'],song:['🎵','गाने','Songs'],story:['📖','कहानी','Stories'],know:['🔬','जानो','Discover']};
// [picture, Hindi, English, needs a grown-up]
const TASKS={make:[['⛵','कागज़ की एक नाव बनाओ','Fold a paper boat',0],['🐢','आटे या मिट्टी से कछुआ बनाओ','Make a turtle from dough or clay',1],['✉️','घर में किसी के लिए एक कार्ड बनाओ','Make a card for someone at home',0],['🍃','गिरे हुए पत्तों से एक चेहरा बनाओ','Make a face from fallen leaves',1]],
 draw:[['🏠','अपने घर का चित्र बनाओ','Draw your home',0],['🐘','अपना पसंदीदा जानवर बनाओ','Draw your favourite animal',0],['👪','अपने परिवार का चित्र बनाओ','Draw your family',0]],
 move:[['💃','अपना नया डांस बनाकर करो','Make up your own dance',0],['🐸','मेंढक की तरह पाँच बार कूदो','Jump like a frog five times',0],['🦩','एक पैर पर दस तक खड़े रहो','Stand on one foot and count to ten',0]],
 song:[['🎤','घर वालों को एक गाना सुनाओ','Sing a song to your family',0],['🥁','हाथों से एक नई ताल बजाओ','Clap a new rhythm',0]],
 story:[['🗣️','कहानी अपने शब्दों में सुनाओ','Tell the story in your own words',0],['🎭','कहानी का एक किरदार बनकर दिखाओ','Act like someone in the story',0]],
 know:[['🔎','घर में पाँच लाल चीज़ें ढूँढो','Find five red things at home',0],['🪴','एक पौधे को पानी दो और ध्यान से देखो','Water a plant and look closely',1],['🧦','मोज़ों की जोड़ियाँ बनाओ और गिनो','Pair the socks and count them',0],['🍃','तीन अलग-अलग पत्ते ढूँढो और बताओ क्या अलग है','Find three different leaves and tell what differs',1],['⚪','कमरे में पाँच गोल चीज़ें ढूँढो','Find five round things in the room',0],['🐦','खिड़की से देखो और बताओ कौन-सी चिड़िया या जानवर दिखा','Look from a window and tell which bird or animal you see',1],['👂','आँखें बंद करो, तीन आवाज़ें सुनो और बताओ','Close your eyes, listen for three sounds and name them',0],['🌤️','आसमान देखो और बताओ बादल कैसा दिखता है','Look at the sky and say what a cloud looks like',1],['🪨','एक चिकनी और एक खुरदरी चीज़ ढूँढो','Find one smooth thing and one rough thing',1]]};
const tl=x=>lang==='hi'?x[1]:x[2];
// newer uploads from channels made for young children (nobody has watched these; parents can switch them off)
const CH={song:'kidschannelindia kidstvindiahindirhymes funforkidstvhindirhymes KiddiestvHindi channel/UCK9F8nycURBsR0YlrBsu1Ag user/PebblesHindi ScratchGarden ChuChuTVHindi infobellshindirhymes HooplakidzHindi ChuChuTV CoComelon SuperSimpleSongs Pinkfong Bebefinn LittleAngel LooLooKids DaveAndAva HooplaKidz SuperSimplePlay',
 story:'ShemarooKids OggyHindi wowkidz user/magicboxhinsto KathaKidsChannel channel/UC760cHmgkk00FRT1dw2DMdA disneychannel DisneyIndia MotuPatluTV KooKooTVHindi GreenGoldTV MashaBearHindi BabyBusHindi PeppaPigHindiOfficial PeppaPigOfficial BlueyOfficialChannel MashaBearEN netflixjr DisneyKids OmNomStories Booba StorylineOnline',
 know:'BlippiHindi SonalikaeGurukul SesameWorkshopIndia MarkRober TEDEd crashcoursekids natgeokids SciShowKids NumberBlocks msrachel SesameStreet Blippi Peekabookidz',draw:'ChikiArtHindi artforkidshub',make:'redtedart',move:'DannyGo CosmicKidsYoga GoNoodle'};
const PACK={};Object.entries(CH).forEach(([p,l])=>l.split(' ').forEach(h=>PACK[h]=p));
const BAD=/kill|blood|horror|\bgun|prank|kiss|fight|\bdie\b|\bdead\b|unboxing|world tv premiere|sony ?liv|chudail|चुड़ैल|sasura+l|rom-?com|india vs pak|starts tonight/i;
const SPOOKY=/scary|spooky|ghost|bhoot|भूत|zombie|monster|vampir|skeleton|witch|haunted/i;
let spooky=get('bdspooky',true),loved=get('bdlove',[]);
const have=new Set(CURATED.map(v=>v[0]));
const EXTRA=(typeof NEWVIDEOS==='undefined'?[]:NEWVIDEOS).filter(r=>PACK[r[6]]&&(r[3]==='hi'||r[3]==='en')&&!have.has(r[0])&&!BAD.test(r[5])&&(!r[6].startsWith('channel/UC760')||/honey|bunny|guru aur bhole|kicko|obocchama|paap|shin ?chan|magoo|हनी|शिनचैन/i.test(r[5]))).map(r=>[r[0],PACK[r[6]],r[3],'',r[5],r[2]]);
let extraOn=get('bdnew',true),seen=get('bdseen',[]);
const saw=id=>{tick('v:'+id);seen=[...seen.filter(x=>x!==id),id].slice(-1500);put('bdseen',seen)};
// never watched first (full-width before tall), then the longest ago
const XMAS=/christmas|xmas|santa|snowman|gingerbread|reindeer|jingle|snowflake|\belf\b|\bgnome|क्रिसमस|सांता/i;
const fresh=a=>{const k=v=>{const i=seen.indexOf(v[0]);return (used('v:'+v[0])?20000:0)+(XMAS.test(v[4])?5000:0)+(i<0?(v[5]==='v'?1:0):10+i)};return shuffle(a).sort((x,y)=>k(x)-k(y))};
const fits=v=>(v[2]==='x'||v[2]===lang)&&!off.includes(v[0])&&(!onlyOk||ok.includes(v[0]));
const all=()=>extraOn&&!onlyOk?[...CURATED,...EXTRA]:CURATED;
const DANCE=/danc|नाच|डांस|action song|exercise|yoga|योग|workout|freeze|zumba|कसरत/i;
const lib=p=>all().filter(v=>spooky||!SPOOKY.test(v[4])).filter(v=>{const moving=p==='move'&&(v[1]==='move'||DANCE.test(v[4]));return (moving?!off.includes(v[0])&&(!onlyOk||ok.includes(v[0])):fits(v))&&(!p||v[1]===p||moving)});
/* the choosing screen: videos not offered before come first */
let offered=get('bdoffer',{});
function offer(k,n=12){const score=v=>(used('v:'+v[0])?1e6:0)+(offered[v[0]]||0)*10+(seen.includes(v[0])?5:0)+(XMAS.test(v[4])?3:0)+(v[5]==='v'?1:0);const got=shuffle(lib(k)).sort((a,b)=>score(a)-score(b)).slice(0,n);got.slice(0,3).forEach(v=>offered[v[0]]=(offered[v[0]]||0)+1);got.slice(3).forEach(v=>offered[v[0]]=(offered[v[0]]||0)+.5);put('bdoffer',offered);return got}
// one sitting: the chosen video, then its pack, then other packs; full-width (usually longer) videos first
const RUN=12;
function runFrom(v,pack){const q=[...fresh(lib(pack).filter(x=>x!==v)),...fresh(lib().filter(x=>x[1]!==pack))],out=[v];
 while(out.length<RUN&&q.length){const full=lang==='hi'&&pack!=='move'&&out.slice(Math.floor(out.length/6)*6).filter(x=>x[2]!=='hi').length>=2;const i=full?q.findIndex(x=>x[2]==='hi'):0;out.push(...q.splice(Math.max(0,i),1))}
 return out}
const trail=[];
const go=f=>{trail.push(f);history.pushState(trail.length,'');f()};
const swap=f=>{if(!trail.length)return go(f);trail[trail.length-1]=f;f()};
const goHome=()=>trail.length?history.go(-trail.length):home();
addEventListener('popstate',e=>{trail.length=Math.min(e.state||0,trail.length);(trail[trail.length-1]||home)()});
function screen(back){stopPlayer();if(Date.now()-saidAt>300){talkRun++;talking=false;document.body.classList.remove('talking');try{speechSynthesis.cancel()}catch(e){}}app.innerHTML='';scrollTo(0,0);const bar=el('div','bar','');if(back){const n=el('div','nav','',bar);btn('chip','⬅️',()=>history.back(),n).setAttribute('aria-label','back');btn('chip','🏠',goHome,n)}else btn('chip',lang==='hi'?'EN':'हिं',()=>{lang=lang==='hi'?'en':'hi';try{localStorage.setItem('bdlang',lang)}catch(e){}home()},bar);
 el('div','chip lantern',`🏮<span class="tube"><i style="width:${left()*100}%"></i></span>`,bar);const lk=el('button','chip','🔒',bar);let h;const stop=()=>clearTimeout(h);lk.onpointerdown=()=>{h=setTimeout(()=>go(()=>gate(parents)),2000)};lk.onpointerup=lk.onpointerleave=stop;lk.oncontextmenu=e=>e.preventDefault();lk.setAttribute('aria-label','Parents: press and hold');
 const nav=el('nav','dock','');[['🏠','home',goHome],['📺','watch',()=>go(watch)],['✋','do',()=>go(doList)],['⭐','wins',()=>go(myWins)]].forEach(([e,k,fn])=>{const name=k==='home'?(lang==='hi'?'घर':'Home'):t(k);btn('d-'+k,`<span>${e}</span>${name}`,()=>{say(name);fn()},nav)});return bar}
const HELLO={hi:['नमस्ते! आज क्या खेलें?','चलो, कुछ बनाएँ!','मुझे तुम्हारा चित्र देखना है!','थोड़ा कूदें?'],en:['Hello! What shall we play?','Let us make something!','I want to see your drawing!','Shall we jump?']};
function home(){trail.length=0;screen(false);txt('h1','','बाल दुनिया');if(timeUp())return asleep(true);
 let n=0;const buddy=el('div','buddy',''),pet=btn('pet',robo(96),()=>{n=(n+1)%4;talk.textContent=HELLO[lang][n];say(HELLO[lang][n]);beep([700,1050]);pet.classList.remove('hop');void pet.offsetWidth;pet.classList.add('hop')},buddy),talk=btn('bubble','',()=>say(talk.textContent),buddy);talk.textContent=HELLO[lang][0];
 const list=lib(),v=fresh(list)[0];
 if(v){const hero=btn('hero',`<img alt="" src="${thumb(v[0])}"><b>▶</b>`,()=>{const l=runFrom(v,v[1]);go(()=>play(l,v[1]))});hero.setAttribute('aria-label',t('watch'))}
 const g=el('div','grid menu','');[['c0','watch',t('watch'),watch],['c1','do',t('do'),doList],['c2','wins',t('wins'),myWins],['c3','live',t('live'),liveTv]].forEach(([c,e,n,f])=>btn('tile '+c,`${art(e)}${n}`,()=>{say(n);go(f)},g));btn('tile c5',`${art('again')}${t('again2')}`,()=>{say(t('again2'));go(again)},g);btn('tile c1',`${art('know')}${L2('पहेली','Puzzles')}`,()=>go(puzzle),g);btn('tile c3',`${art('story')}${L2('कहानी सुनो','Stories')}`,()=>go(tales),g);btn('tile c0',`${art('wins')}${L2('उपलब्धि','Achievements')}`,()=>go(book),g);[['c2','🌻',L2('मेरा बगीचा','My garden'),()=>garden()],['c3','🎵',L2('संगीत बनाओ','Make music'),()=>music()],['c5','🗺️',L2('रोमांच','Adventures'),()=>quests()]].forEach(([c,e,n,f])=>btn('tile '+c,`<span>${e}</span>${n}`,()=>{say(n);go(f)},g));btn('tile c4',`${mascot(74)}${t('friend')}`,()=>{say(t('friend'));go(friends)},g);balloons();if(typeof homeExtras==='function')homeExtras()}
function asleep(inHome){if(!inHome)screen(true);el('div','',robo(210,'sleep'));txt('div','panel',t('sleep'));const g=el('div','grid','');btn('tile c1',`${art('do')}${t('do')}`,()=>go(doList),g);btn('tile c2',`${art('wins')}${t('wins')}`,()=>go(myWins),g);if(typeof playRow==='function')playRow();say(t('sleep'))}
function friends(){screen(true);say(t('friend'));txt('h2','',t('friend'));const g=el('div','grid','');FRIENDS.forEach((f,i)=>btn('tile pick'+(f[0]===friend?' chosen':''),`<b>${i+1}</b>${mascot(108,'happy',f[0])}<small>${lang==='hi'?f[1]:f[2]}</small>`,()=>{friend=f[0];try{localStorage.setItem('bdfriend',friend)}catch(e){}say(lang==='hi'?f[1]:f[2]);party();swap(friends)},g))}
function watch(){if(timeUp())return asleep();screen(true);say(t('watch'));const g=el('div','grid','');Object.entries(PACKS).forEach(([k,p],i)=>{if(lib(k).length)btn('tile c'+i,`${art(k)}${tl(p)}`,()=>{say(tl(p));const set=offer(k);go(()=>pickOne(k,set))},g)})}
function pickOne(k,set){screen(true);say(t('pick'));txt('h2','',`${PACKS[k][0]} ${t('pick')}`);const cards=set.map(v=>{const c=btn('card',`<img loading="lazy" alt="" src="${thumb(v[0])}">${v[3]?`<i>${v[3]}</i>`:''}`,()=>{const l=runFrom(v,k);go(()=>play(l,k))});c.setAttribute('aria-label',v[4]);return c});
 const next=()=>swap(()=>pickOne(k,offer(k)));btn('soft','🔁 '+t('more'),next);
 if(!cards.length)return;const first=cards[0];
 /* the pictures glide up by themselves so she sees there are more; a touch stops it */
 if(!calm&&!matchMedia('(prefers-reduced-motion:reduce)').matches){let y=0,dir=1,still=0;const stop=()=>clearInterval(glide),glide=setInterval(()=>{if(!first.isConnected)return stop();if(++still<60)return;const max=document.documentElement.scrollHeight-innerHeight;y=Math.max(0,Math.min(max,y+dir*1.2));scrollTo(0,y);if(y>=max||y<=0){dir=-dir;still=20}},40);['pointerdown','touchstart','wheel'].forEach(e=>addEventListener(e,stop,{once:true,passive:true}))}
 setTimeout(()=>{if(first.isConnected)next()},300000)}
function again(){screen(true);txt('h2','','🔁 '+t('again2'));const pool=all().filter(v=>!off.includes(v[0])&&(!onlyOk||ok.includes(v[0]))),ids=[...new Set([...loved.slice().reverse(),...seen.slice().reverse()])],list=ids.map(i=>pool.find(v=>v[0]===i)).filter(Boolean).slice(0,30);
 say(t(list.length?'again2':'nothing'));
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
function liveTv(){if(timeUp())return asleep();screen(true);txt('h2','','📺 '+t('live'));say(t('live'));const list=(typeof LIVE==='undefined'?[]:LIVE).slice().sort((a,b)=>(b[2]===lang)-(a[2]===lang));if(!list.length)return txt('div','panel',t('none'));
 const g=el('div','grid','');list.forEach((v,i)=>btn('tile c'+i%6,`<span>📡</span><small></small>`,()=>go(()=>play([...list.slice(i),...list.slice(0,i)],null,true)),g).querySelector('small').textContent=v[1].split(' - ')[0])}
/* do, then win */
function doList(){screen(true);const open=(k,x)=>{lastPic=null;const c=[...x];go(()=>task(k,c))};txt('h2','',t('do1'));say(t('do1'));const g=el('div','grid','');if(own)btn('tile c5','<span>⭐</span><small></small>',()=>open(null,['⭐',own,own,0]),g).querySelector('small').textContent=own;
 freshTasks(Object.entries(TASKS).flatMap(([k,l])=>l.map(x=>[k,x])),own?3:4).forEach(([k,x],i)=>btn('tile c'+i,`<span>${x[0]}</span><small>${tl(x)}</small>`,()=>open(k,x),g));btn('soft','🔁 '+t('more'),doList);txt('h2','',L2('और खेलो','Play more'));playRow()}
/* no repeats: finished tasks go to the back of the line, then ones already shown */
let tried=get('bdtasks',{});
const countTask=(x,n)=>{if(n>1)tick('t:'+x[2]);tried[x[2]]=(tried[x[2]]||0)+n;put('bdtasks',tried)};
function freshTasks(list,n){const got=shuffle(list).sort((a,b)=>(used('t:'+a[1][2])-used('t:'+b[1][2]))||(tried[a[1][2]]||0)-(tried[b[1][2]]||0)).slice(0,n);got.forEach(([,x])=>countTask(x,1));return got}
const pickTask=pack=>{const l=TASKS[pack]||TASKS.draw;return [...(own?['⭐',own,own,0]:freshTasks(l.map(x=>[pack,x]),1)[0][1])]};
function task(pack,x){if(x.won)return history.back();screen(true);txt('h2','',t('now'));el('div','big',x[0]);txt('div','panel',tl(x));const need=x[4]?{p:['✏️📄','कागज़ चाहिए','Needs paper'],t:['🧺','घर की चीज़ें','Things at home'],n:['✋','कुछ नहीं चाहिए','Nothing needed']}[x[4]]:/paper|draw|card/i.test(x[2])?['✏️📄','कागज़ चाहिए','Needs paper']:/dough|leaves|socks|plant|smooth|bowl|spoon/i.test(x[2])?['🧺','घर की चीज़ें','Things at home']:['✋','कुछ नहीं चाहिए','Nothing needed'];if(x[1]!==own)btn('soft',need[0]+' '+need[lang==='hi'?1:2],()=>say(need[lang==='hi'?1:2]));if(x[3])txt('div','warn','🧑 '+t('ask'));btn('soft','🔊',()=>say(tl(x)));doneButton(x);say((x[3]?t('ask')+'। ':'')+tl(x))}
function doneButton(x){const need=x[4]==='p'||x[4]==='t'||/paper|draw|card|dough|leaves/i.test(x[2])?90:40;let left=need;
 const b=btn('go wait',`<span></span>`,()=>{if(left>0){say(L2('पहले काम करो, फिर यह बटन खुलेगा','Do the task first, then this button opens'));return}go(()=>finished(x))});
 const show=()=>{b.firstChild.textContent=left>0?`⏳ ${left}`:'✅ '+t('done');b.classList.toggle('wait',left>0);b.style.setProperty('--p',100-left/need*100+'%')};show();
 const tick=setInterval(()=>{if(!b.isConnected)return clearInterval(tick);if(document.hidden)return;left--;show();if(!left){clearInterval(tick);beep([660,990])}},1000)}
function finished(x){if(x.won)return history.back();screen(true);say(t('show'));el('div','',robo(150));const g=el('div','grid','');btn('tile c3',`<span>👨‍👩‍👧</span>${t('show')}`,()=>go(()=>gate(()=>win(x,true))),g);btn('tile c4',`<span>⏳</span>${L2('बाद में दिखाऊँगी','Show later')}`,()=>later(x),g)}
/* a real star needs a grown-up; until then the task waits */
let waiting=get('bdwait',[]),opened=get('bdbox',0),prize=get('bdprize',''),trophies=get('bdtrophy',[]);
function later(x){x.won=1;countTask(x,1000);waiting.push({e:x[0],n:tl(x),d:today});put('bdwait',waiting);if(x[1]===own){own='';put('bdown','')}swap(()=>{screen(true);el('div','',robo(170));const m=L2('अच्छा! मम्मी-पापा को दिखाओ, तब सितारा मिलेगा।','Nice! Show Mummy or Papa to get your star.');txt('div','panel',m);el('div','big','⏳');say(m)})}
const stars=()=>wins.filter(w=>w.c).length,boxReady=()=>Math.floor(stars()/5)>opened;
function road(){const n=boxReady()?5:stars()%5;txt('div','road','⭐'.repeat(n)+'☆'.repeat(5-n)+' 🎁');if(boxReady())btn('chest','🎁',()=>go(treasure))}
const TROPHY=['🚀','🏰','🦄','🐬','🎠','🚁','🌋','🦕','👑','💎','🏎️','🛸','🐉','⛵','🎡'];
function treasure(){if(!boxReady())return history.back();screen(true);const m=L2('खज़ाना! डिब्बे को दबाओ','Treasure! Tap the box');txt('h2','',m);say(m);const b=btn('chest big','🎁',()=>{if(!boxReady())return;const got=TROPHY[opened%TROPHY.length];opened++;trophies.push(got);awards[trophies.length-1]={d:today,p:prize};put('bdawards',awards);put('bdbox',opened);put('bdtrophy',trophies);b.textContent=got;b.classList.add('open');party();fireworks();setTimeout(fireworks,2200);const w=L2('वाह! बड़ा इनाम तुम्हारा!','Wow! The big prize is yours!');txt('h2','',w);if(prize)txt('div','panel','🎉 '+prize);say(w+' '+prize)})}
function approve(){screen(true);txt('h2','','👨‍👩‍👧 '+L2('क्या यह काम सच में हुआ?','Was this task really done?'));if(!waiting.length){txt('div','panel','✅');return}waiting.forEach((w,i)=>{const r=el('div','row ask','');txt('div','panel',`${w.e} ${w.n}`,r);const act=yes=>{waiting.splice(i,1);put('bdwait',waiting);if(yes){wins.push({e:w.e,c:true,d:w.d,n:w.n});put('bdwins',wins);party()}swap(approve)};btn('go','✅ '+L2('हाँ','Yes'),()=>act(true),r);btn('soft','✖ '+L2('नहीं','No'),()=>act(false),r)})}
function quiz(pic){screen(true);txt('h2','',t('quiz'));say(t('quiz'));const other=shuffle(CURATED.map(v=>v[3]).filter(e=>e!==pic))[0],g=el('div','grid',''),msg=txt('h2','','');shuffle([pic,other]).forEach((e,i)=>btn('tile c'+(i*2+2),`<span>${e}</span>`,()=>{msg.textContent=t(e===pic?'right':'again');say(msg.textContent);beep(e===pic?[660,990]:[300,220])},g))}
function win(x,crown){if(crown&&typeof praise==='function')praise();const pic=lastPic;x.won=1;countTask(x,1000);wins.push({e:x[0],c:crown,d:today,n:tl(x)});if(x[1]===own){own='';put('bdown','')}put('bdwins',wins);lastPic=null;swap(()=>{screen(true);el('div','',robo(200,crown?'win':'happy'));road();txt('div','panel',t(crown?'crown':'yay'));el('div','big',x[0]);btn('go','⭐ '+t('wins'),()=>go(myWins));if(pic)btn('soft','🧩 '+t('play'),()=>go(()=>quiz(pic)))});party();fireworks();say(t(crown?'crown':'yay'))}
function myWins(){screen(true);txt('h2','','⭐ '+t('wins'));say(t(wins.length?'wins':'empty'));road();if(waiting.length)btn('soft',`⏳ ${waiting.length} · ${L2('मम्मी-पापा को दिखाओ','Show Mummy or Papa')}`,()=>go(()=>gate(approve)));if(trophies.length)txt('div','trophies',trophies.join(' '));btn('go','🏆 '+L2('मेरी उपलब्धि','My Achievements'),()=>go(book));dressUp();const j=el('div','jar','');wins.slice(-30).forEach(w=>txt('span','',w.c?'👑'+w.e:w.e,j));if(!wins.length)txt('div','panel',t('empty'));
 const r=el('div','row','');btn('soft','🖨️ '+(lang==='hi'?'10 सितारों का चार्ट':'10-star chart'),()=>go(()=>gate(chartPage)),r);if(wins.length)btn('soft','📜 '+(lang==='hi'?'प्रमाणपत्र':'Certificate'),()=>go(()=>gate(certPage)),r)}
/* fun: balloons to pop, fireworks for a win */
function burst(x,y,n=18){for(let i=0;i<n;i++){const s=el('i','spark','',document.body),a=i/n*6.28,d=60+Math.random()*60;s.style.cssText=`left:${x}px;top:${y}px;background:hsl(${Math.random()*360} 100% 60%);--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px`;setTimeout(()=>s.remove(),900)}}
function fireworks(){for(let i=0;i<6;i++)setTimeout(()=>{burst(40+Math.random()*(innerWidth-80),80+Math.random()*innerHeight*.5,22);beep([200+Math.random()*200,900])},i*350)}
function balloons(){const r=el('div','balloons','');[0,70,140,210,290].forEach((h,i)=>{const b=btn('balloon','🎈',()=>{const q=b.getBoundingClientRect();burst(q.x+q.width/2,q.y+q.height/3);beep([880,1320]);b.style.visibility='hidden';setTimeout(()=>b.style.visibility='',2500)},r);b.style.filter=`hue-rotate(${h}deg) saturate(1.5)`;b.style.animationDelay=-i*.7+'s';b.setAttribute('aria-label','balloon')})}
/* dress up the friend: every real task done opens more */
const DRESS=[['hat','party','🥳',1],['bow','yes','🎀',2],['glasses','yes','👓',3],['cape','yes','🦸',5],['hat','crown','👑',8]];
function dressUp(){const me=el('div','',robo(130)),g=el('div','dress','');DRESS.forEach(([k,v,e,need])=>{const open=wins.length>=need,b=btn((wear[k]===v?'on':'')+(open?'':' locked'),`<span>${open?e:'🔒'}</span><small>${open?'':'⭐'+need}</small>`,()=>{if(!open){say(lang==='hi'?'एक और काम करो, तब खुलेगा':'Do one more task to open this');return}wear[k]===v?delete wear[k]:wear[k]=v;put('bdwear',wear);beep([660,990]);me.innerHTML=robo(130);[...g.children].forEach((c,i)=>c.classList.toggle('on',wear[DRESS[i][0]]===DRESS[i][1]))},g);b.setAttribute('aria-label',v==='yes'?k:v)})}
/* printable 10-star chart and winner certificate (for grown-ups) */
const L2=(hi,en)=>lang==='hi'?hi:en;
function paper(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';return [c,x]}
function star5(x,cx,cy,R){x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*.45:R;x[i?'lineTo':'moveTo'](cx+r*Math.cos(a),cy+r*Math.sin(a))}x.closePath()}
function say2(x,s,y,size,color='#2b1d63',bold=800){x.fillStyle=color;x.font=`${bold} ${size}px BD3D,system-ui,"Noto Sans Devanagari",sans-serif`;x.fillText(s,500,y,860)}
function drawChart(){const [c,x]=paper(1000,1414);x.fillStyle='#fff';x.fillRect(0,0,1000,1414);x.strokeStyle='#5b3fd6';x.lineWidth=14;x.strokeRect(30,30,940,1354);
 say2(x,L2('बाल दुनिया','Bal Duniya'),130,52,'#d81b60');say2(x,L2('10 सितारों का क्लब','The 10 Stars Club'),225,68);say2(x,L2('नाम: ______________','Name: ______________'),340,42,'#2b1d63',600);
 x.lineWidth=7;x.strokeStyle='#2b1d63';for(let i=0;i<10;i++){const cx=290+(i%2)*420,cy=490+Math.floor(i/2)*160;star5(x,cx,cy,78);x.stroke();x.fillStyle='#2b1d63';x.font='800 30px BD3D,system-ui';x.fillText(i+1,cx,cy+6)}
 say2(x,L2('हर पूरे काम पर एक सितारा रंगो।','Colour one star for each task you finish.'),1265,36,'#2b1d63',600);say2(x,L2('दस सितारे = घर से इनाम!','Ten stars = a reward from home!'),1325,40,'#d81b60');return c}
function drawCert(name){const w=wins[wins.length-1],[c,x]=paper(1414,1000);x.translate(207,0);x.fillStyle='#fff8dc';x.fillRect(-207,0,1414,1000);x.strokeStyle='#c98f00';x.lineWidth=18;x.strokeRect(-167,40,1334,920);
 say2(x,'🏆',170,130);say2(x,L2('शाबाश! विजेता','Well done! Winner'),320,70,'#d81b60');say2(x,name||'______________',460,88);
 say2(x,L2('ने यह काम पूरा किया:','finished this task:'),575,38,'#2b1d63',600);say2(x,`${w.e} ${w.n||''}`,665,48);say2(x,`⭐ ${L2('बाल दुनिया','Bal Duniya')} ⭐`,820,44,'#5b3fd6');say2(x,new Date().toLocaleDateString(L2('hi-IN','en-IN'),{day:'numeric',month:'long',year:'numeric'}),890,32,'#555',600);return c}
function sheetButtons(get,file){const r=el('div','row','');
 btn('go','🖨️ '+L2('छापें','Print'),async()=>{let s=document.getElementById('sheet');s&&s.remove();s=el('div',null,null,document.body);s.id='sheet';const i=el('img',null,null,s);i.src=get().toDataURL('image/png');try{await i.decode()}catch(e){}window.print()},r);
 btn('soft','📤 '+L2('भेजें / सहेजें','Share / Save'),()=>get().toBlob(b=>{const f=new File([b],file,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=file;a.click()}}),r)}
function chartPage(){screen(true);const c=drawChart();c.className='sheetview';app.append(c);sheetButtons(()=>c,'bal-duniya-10-stars.png')}
function certPage(){screen(true);const i=el('input','certname','');i.placeholder=L2('बच्चे का नाम (चाहें तो)','Child\'s name (optional)');let c=drawCert('');c.className='sheetview';app.append(c);i.oninput=()=>{const n=drawCert(i.value.trim());n.className='sheetview';c.replaceWith(n);c=n};sheetButtons(()=>c,'bal-duniya-winner.png')}

/* parents */
function gate(then){screen(true);const a=6+Math.floor(Math.random()*4),b=6+Math.floor(Math.random()*4);txt('div','panel',`Grown-ups only: ${a} × ${b} = ?`);const out=txt('div','panel','_ _');let v='';const g=el('div','pad','');[1,2,3,4,5,6,7,8,9,'⌫',0,'✅'].forEach(k=>btn('soft',k,()=>{if(k==='✅')return +v===a*b?swap(then):history.back();v=k==='⌫'?v.slice(0,-1):(v+k).slice(0,3);out.textContent=v||'_ _'},g))}
function parents(){screen(true);txt('h2','','👨‍👩‍👧 Parents');txt('div','panel',`Video time today: ${Math.round((data.sec||0)/60)} of ${mins} minutes`);
 const r=el('div','row','');[15,30,45,60,90,120,150,180,210,240].forEach(n=>btn(n===mins?'go':'soft',n<60?`${n} min`:n===60?'1 hour':`${n/60} hours`,()=>{mins=n;try{localStorage.setItem('bdmin',n)}catch(e){}parents()},r));
 txt('h2','','Give your own task');const i=el('textarea','');i.rows=2;i.value=own;i.placeholder='Type, or speak with your keyboard mic';btn('soft','Save task',e=>{own=i.value.trim();put('bdown',own);e.target.textContent=own?'✅ Saved: it is first in "Do"':'Task cleared'});
 txt('h2','','Big prize for every 5 stars');const pz=el('input','certname','');pz.value=prize;pz.placeholder='जैसे: आइसक्रीम, पार्क की सैर';btn('soft','Save prize',e=>{prize=pz.value.trim().slice(0,60);put('bdprize',prize);e.target.textContent='✅ Saved'});

 if(typeof EN!=='undefined'&&EN){const f=EN.familyAudioPostcard;txt('h2','',f.titleEn);const pn=el('textarea','');pn.rows=2;pn.maxLength=f.maxLength;pn.value=get('bd_family_note','');pn.placeholder=eL(f,'placeholder');btn('soft','Save note',e=>{put('bd_family_note',pn.value.trim().slice(0,f.maxLength));e.target.textContent='✅ Saved'})}
 txt('h2','',`Check the videos (${ok.filter(x=>CURATED.some(v=>v[0]===x)).length} of ${CURATED.length})`);txt('div','warn','Chosen by title only. Please watch, then tap ✅ to approve or 🚫 to remove. New videos she watched recently are listed first.');
 btn(onlyOk?'go':'soft',onlyOk?'✓ Child sees approved videos only':'Show only approved videos to the child',()=>{onlyOk=!onlyOk;put('bdonly',onlyOk);parents()});
 btn(extraOn?'go':'soft',extraOn?`✓ New videos are ON (${EXTRA.length}, not checked)`:'New videos are OFF',()=>{extraOn=!extraOn;put('bdnew',extraOn);parents()});
 btn(spooky?'go':'soft',spooky?'👻 Spooky cartoons are ON':'👻 Spooky cartoons are OFF',()=>{spooky=!spooky;put('bdspooky',spooky);parents()});
 btn(calm?'go':'soft',calm?'🌙 Calm screen is ON':'🌙 Calm screen is OFF',()=>{calm=!calm;put('bdcalm',calm);document.body.classList.toggle('calm',calm);parents()});
 btn('soft','📄 Privacy / गोपनीयता',()=>location.href='privacy.html');
 const holder=el('div','row','');btn('soft','📋 Open the video list',e=>{e.target.remove();[...seen.slice(-20).reverse().map(i=>EXTRA.find(v=>v[0]===i)).filter(Boolean),...CURATED].forEach(v=>{const row=el('div','item',`<img loading="lazy" alt="" src="${thumb(v[0])}"><span></span>`,holder);row.querySelector('span').textContent=`${v[3]} ${v[4]}`;const a=el('a','','▶️',row);a.href='https://www.youtube.com/watch?v='+v[0];a.target='_blank';a.rel='noopener';a.style.fontSize='24px';
  const y=btn(ok.includes(v[0])?'on':'','✅',()=>{ok=ok.includes(v[0])?ok.filter(q=>q!==v[0]):[...ok,v[0]];off=off.filter(q=>q!==v[0]);put('bdok',ok);put('bdoff',off);y.className=ok.includes(v[0])?'on':'';n.className=''},row),n=btn(off.includes(v[0])?'on':'','🚫',()=>{off=off.includes(v[0])?off.filter(q=>q!==v[0]):[...off,v[0]];ok=ok.filter(q=>q!==v[0]);put('bdok',ok);put('bdoff',off);n.className=off.includes(v[0])?'on':'';y.className=''},row)})});
 txt('div','panel','Privacy: no sign-up, no names, no comments. Wins and settings stay on this phone. Videos and live TV play through YouTube, which processes data and may show ads. Live streams cannot be checked in advance, so sit nearby.').style.fontSize='16px';
 const more=btn('soft','🎲 Extra games',()=>location.href='classic.html#games');btn('soft','🗑️ Erase everything on this phone',()=>{if(more.dataset.sure){try{localStorage.clear()}catch(e){}location.reload()}else{more.dataset.sure=1;txt('div','warn','Tap Erase once more to confirm.')}})}
home();
