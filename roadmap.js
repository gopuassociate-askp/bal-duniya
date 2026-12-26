// Garden, sticker week, music maker and weekly adventures (from the owner's roadmap file).
const GARDEN=[[1,'🌸','पहला फूल','First Flower',12,80],[2,'🌿','हरी झाड़ी','Green Bush',88,80],[3,'🌳','आम का पेड़','Mango Tree',24,60],[4,'🦋','तितली','Butterfly',20,28],[5,'🦆','बत्तख वाला तालाब','Duck Pond',50,90],[7,'🌈','इंद्रधनुष','Rainbow',50,12],[8,'🪁','रंगीन पतंग','Bright Kite',82,24],[10,'🏡','ट्रीहाउस','Treehouse',78,58],[15,'🦚','नाचता मोर','Dancing Peacock',50,72],[20,'🏰','सपनों का महल','Dream Castle',50,45]];
const DAYS=[['सोम','Mon','⭐'],['मंगल','Tue','🌟'],['बुध','Wed','✨'],['गुरु','Thu','💫'],['शुक्र','Fri','🌈'],['शनि','Sat','🎈'],['रवि','Sun','👑']];
const day0=d=>d.toLocaleDateString('en-CA');
// Monday to Sunday of this week; a day gets its sticker if a task was confirmed that day. Missed days take nothing away.
function weekDays(){const now=new Date(),mon=new Date(now);mon.setDate(now.getDate()-(now.getDay()+6)%7);return DAYS.map((v,i)=>{const d=new Date(mon);d.setDate(mon.getDate()+i);const key=day0(d);return {v,key,got:wins.some(w=>w.c&&w.k!=='sky'&&w.d===key),today:key===day0(now)}})}
function garden(){screen(true);const h=L2('मेरा बगीचा','My garden');txt('h2','','🌻 '+h);say(h);const n=stars(),sc=el('div','garden','');
 GARDEN.forEach(([need,e,hi,en,x,y],i)=>{const got=n>=need,b=btn('plant'+(got?' on':''),got?e:'·',()=>say(got?L2(hi,en):L2(`${need-n} सितारे और`,`${need-n} more stars`)),sc);b.style.left=x+'%';b.style.top=y+'%';b.style.zIndex=Math.round(y);b.setAttribute('aria-label',L2(hi,en))});
 const next=GARDEN.find(g=>n<g[0]);txt('div','warn',next?`⭐ ${n} · ${next[0]-n} ${L2('और, फिर','more, then')} ${next[1]} ${L2(next[2],next[3])}`:`⭐ ${n} · 🏰`);
 txt('h2','',L2('इस हफ़्ते के स्टिकर','This week’s stickers'));const w=el('div','week','');const days=weekDays();days.forEach(d=>el('div',(d.got?'got':'')+(d.today?' today':''),`<span>${d.got?d.v[2]:'○'}</span><small>${L2(d.v[0],d.v[1])}</small>`,w));
 if(days[6].today&&days[6].got){txt('h2','','🎆 '+L2('रविवार का जादुई इनाम!','Sunday Magic Reward!'));party();fireworks()}}

/* music maker */
const NOTES=[['Sa',261.63,'#FF6B6B'],['Re',293.66,'#FF9F1C'],['Ga',329.63,'#FFD60A'],['Ma',349.23,'#4ADE80'],['Pa',392,'#2EC4B6'],['Dha',440,'#3B82F6'],['Ni',493.88,'#8B5CF6'],['Sa+',523.25,'#EC4899']];
const TABLA=[['धा',140,.35,'#D97706'],['तिन',320,.18,'#F59E0B'],['गे',95,.45,'#92400E']];
const SONGS=[['ट्विंकल ट्विंकल','Twinkle Twinkle','Sa Sa Pa Pa Dha Dha Pa'],['सा रे गा मा','Sa Re Ga Ma','Sa Re Ga Ma Pa Dha Ni Sa+']];
function tone(f,dur,type){try{ac=ac||new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.3,s);g.gain.exponentialRampToValueAtTime(.001,s+dur);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+dur+.02)}catch(e){}}
function music(){screen(true);const h=L2('संगीत बनाओ','Make music');txt('h2','','🎵 '+h);say(h);let song=null,at=0;const msg=txt('div','panel',L2('कोई भी पट्टी दबाओ','Tap any bar'));
 const xy=el('div','xylo',''),bars=NOTES.map(([n,f,c],i)=>{const b=btn('',n,()=>{},xy);b.onclick=null;b.onpointerdown=()=>{tone(f,.9,'triangle');if(!song)return;const list=song[2].split(' ');if(n!==list[at])return;at++;if(at===list.length){const done=song;song=null;mark();msg.textContent=L2('🎉 पूरा गाना बज गया!','🎉 You played the whole song!');party();if(done[1]==='Sa Re Ga Ma')questHit('music')}else mark()};b.style.background=c;b.style.height=(150-i*9)+'px';return b});
 const mark=()=>{const want=song&&song[2].split(' ')[at];bars.forEach((b,i)=>b.classList.toggle('next',NOTES[i][0]===want))};
 const t=el('div','tabla','');TABLA.forEach(([n,f,d,c])=>{const b=btn('',n,()=>{},t);b.onclick=null;b.onpointerdown=()=>tone(f,d,'sine');b.style.background=c});
 txt('h2','',L2('गाना सीखो','Learn a tune'));const r=el('div','row','');SONGS.forEach(s=>btn('soft','🎼 '+L2(s[0],s[1]),()=>{song=s;at=0;mark();msg.textContent=L2('चमकती पट्टी दबाते जाओ','Keep tapping the glowing bar');scrollTo(0,0)},r))}

/* weekly adventures: each can be finished once a week; two stars after a grown-up agrees */
const QUESTS=[['space','🚀','अंतरिक्ष की सैर','Space Adventure',[['watch','know','1 छोटा वीडियो देखो','Watch 1 short video'],['riddle',2,'2 पहेलियाँ बूझो','Solve 2 riddles'],['draw',0,'एक रॉकेट बनाओ (कागज़ या पैड पर)','Draw a rocket (paper or pad)']]],
 ['animals','🦁','जंगल के दोस्त','Jungle Friends',[['watch','story','1 कहानी वीडियो देखो','Watch 1 story video'],['do',0,'मेंढक की तरह 5 बार कूदो','Jump like a frog 5 times'],['story',0,'1 जादुई कहानी सुनाओ','Tell 1 Story Builder story']]],
 ['music','🎵','संगीत का जादू','Music Magic',[['watch','song','1 गाना सुनो','Watch 1 song video'],['music',0,'ज़ाइलोफ़ोन पर सा रे गा मा बजाओ','Play Sa Re Ga Ma on Xylophone'],['do',0,'घर वालों को एक गाना सुनाओ','Sing a song for your family']]]];
const weekKey=()=>weekDays()[0].key;
let quest=get('bdquest',{});if(quest.week!==weekKey())quest={week:weekKey(),hits:{},won:{}};
const need=s=>s[0]==='riddle'?s[1]:1, hits=(q,i)=>quest.hits[q+i]||0;
// videos are never required: rewarding a child for watching is against YouTube's rules
const complete=q=>q[4].every((s,i)=>s[0]==='watch'||hits(q[0],i)>=need(s));
function questHit(type){QUESTS.forEach(q=>q[4].forEach((s,i)=>{if(s[0]===type&&!quest.won[q[0]]&&hits(q[0],i)<need(s))quest.hits[q[0]+i]=hits(q[0],i)+1}));put('bdquest',quest)}
function quests(){screen(true);const h=L2('इस हफ़्ते के रोमांच','This week’s adventures');txt('h2','','🗺️ '+h);say(h);const g=el('div','grid','');QUESTS.forEach((q,i)=>btn('tile c'+i,`<span>${q[1]}</span><small>${L2(q[2],q[3])}${quest.won[q[0]]?' ✔':''}</small>`,()=>go(()=>questOne(q)),g))}
function questOne(q){screen(true);txt('h2','',q[1]+' '+L2(q[2],q[3]));const open={riddle:riddleRoom,draw:drawPad,story:storyMix,music};
 q[4].forEach((s,i)=>{const bonus=s[0]==='watch',ok=!bonus&&hits(q[0],i)>=need(s),r=el('div','step'+(ok?' ok':''),'');txt('div','',`${ok?'✅':bonus?'🎁':'⬜'} ${L2(s[2],s[3])}${bonus?L2(' (मन हो तो)',' (only if you like)'):need(s)>1?` · ${hits(q[0],i)}/${need(s)}`:''}`,r);if(ok||quest.won[q[0]])return;
  const row=el('div','row','',r);if(bonus)btn('soft','📺',()=>go(watch),row);else{if(open[s[0]])btn('go','▶',()=>go(open[s[0]]),row);if(s[0]==='do'||s[0]==='draw')btn('soft',L2('हो गया','I did it'),()=>{quest.hits[q[0]+i]=1;put('bdquest',quest);swap(()=>questOne(q))},row)}});
 if(quest.won[q[0]])return txt('h2','',L2('यह रोमांच पूरा हो गया! अगले हफ़्ते फिर।','Adventure done! Again next week.'));
 if(complete(q))btn('go','👨‍👩‍👧 '+t('show'),()=>go(()=>gate(()=>{if(quest.won[q[0]])return swap(garden);quest.won[q[0]]=1;put('bdquest',quest);for(let k=0;k<2;k++)wins.push({e:q[1],c:true,k:'quest',d:today,n:L2(q[2],q[3])});put('bdwins',wins);swap(garden);party()})))}

/* roadmap-data.json is the owner's file: what it says replaces the built-in values above (the built-in ones are the fallback) */
let BD_ROADMAP=null;
function useRoadmap(d){BD_ROADMAP=d;const swapAll=(to,from)=>from&&from.length&&to.splice(0,to.length,...from);
 const spot=Object.fromEntries(GARDEN.map(g=>[g[1],[g[4],g[5]]]));
 swapAll(GARDEN,(d.gardenMilestones||[]).map((m,i)=>[m.winsRequired,m.icon,m.hi,m.en,...(spot[m.icon]||[15+i*23%75,35+i*17%55])]));
 swapAll(DAYS,d.stickerCalendar&&d.stickerCalendar.days.map(x=>[x.hi,x.en,x.sticker]));
 const mm=d.musicMaker||{};swapAll(NOTES,mm.xylophone&&mm.xylophone.map(n=>[n.note,n.freq,n.color]));
 swapAll(TABLA,mm.tablaPads&&mm.tablaPads.map(p=>[p.label,p.freq,p.decay,p.color]));
 swapAll(SONGS,mm.simpleSongs&&mm.simpleSongs.map(s=>[s.hi,s.en,s.notes.join(' ')]));
 swapAll(QUESTS,(d.weeklyQuests||[]).map(q=>[q.id.replace('quest_',''),q.icon,q.hi,q.en,q.steps.map(s=>[s.type,s.pack||s.count||0,s.hi,s.en])]))}
fetch('roadmap-data.json').then(r=>r.json()).then(useRoadmap).catch(()=>{});
// all files are now loaded: if time was already over at opening, draw that screen again with its play buttons
if(timeUp()&&!trail.length)home();
