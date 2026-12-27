// Hidden star, sound safari, feelings, little scientist, parent note and print sheets. Content comes from enrichment.json.
let EN=null,enr=get('bd_enrichment_v1',{});
const eL=(o,k)=>L2(o[k+'Hi'],o[k+'En']),nm=o=>L2(o.hi,o.en),keep=()=>put('bd_enrichment_v1',enr);
/* parent note, spoken after a confirmed win */
const parentNote=()=>get('bd_family_note','')||(EN?eL(EN.familyAudioPostcard,'default'):'');
function praise(){if(EN&&EN.familyAudioPostcard.speakViaTTS)whenQuiet(()=>say(parentNote()),2600)}
/* one hidden star a day */
function skyStar(){const h=EN.hiddenSkyStar;if(!h.enabled||enr.sky===today||trail.length||timeUp())return;const n=+today.replace(/-/g,''),it=h.items[n%h.items.length],z=h.safeZones[n%h.safeZones.length];
 const b=btn('skystar',it.icon,()=>{if(enr.sky===today)return;enr.sky=today;keep();for(let k=0;k<h.rewardCrowns;k++)wins.push({e:it.icon,c:true,k:'sky',d:today,n:nm(it)});put('bdwins',wins);b.remove();app.querySelector('.clue')?.remove();party();say(eL(h,'found'))});b.style.left=z.xPct+'vw';b.style.top=z.yPct+'vh';b.setAttribute('aria-label',nm(it))}
function homeExtras(){if(!EN)return;const g=app.querySelector('.grid');if(!g||app.querySelector('.feel'))return;
 const f=btn('soft feel','😊 '+eL(EN.emotionCheckIn,'prompt'),()=>go(feelings));g.before(f);
 if(EN.hiddenSkyStar.enabled&&enr.sky!==today&&!timeUp()){const c=document.createElement('div');c.className='warn clue';c.textContent=eL(EN.hiddenSkyStar,'clue');g.before(c);skyStar()}
 [...(typeof brainHome==='function'&&BR?[['c3','🧠',L2('दिमागी खेल','Brain games'),brainHome]]:[]),['c4','🦜',L2('सुर सफ़ारी','Sound safari'),safari],['c1','🔬',eL(EN.littleScientist,'section'),lab],['c2','🖨️',L2('छापो','Print sheets'),prints]].forEach(([c,e,n,fn])=>btn('tile '+c,`<span>${e}</span>${n}`,()=>{say(n);go(fn)},g))}
/* feelings: nothing is saved */
function feelings(){screen(true);const q=eL(EN.emotionCheckIn,'prompt');txt('h2','',q);say(q);el('div','',robo(130));const g=el('div','grid','');
 EN.emotionCheckIn.feelings.forEach((f,i)=>btn('tile c'+i,`<span>${f.icon}</span><small>${nm(f)}</small>`,()=>go(()=>feelReply(f)),g))}
function feelReply(f){screen(true);el('div','big',f.icon);const r=eL(f,'reply');txt('div','panel',r);say(r);
 const to={watch,asleep:tales,balloonBreathing:breathe,riddleRoom}[f.route]||tales;btn('go','▶ '+L2('चलो','Let us go'),()=>go(to))}
function breathe(){screen(true);const b=EN.emotionCheckIn.balloonBreathing,msg=txt('h2','',''),ball=el('div','breath','🎈');let cycle=0;
 const step=(key,sec,size,next)=>{if(!ball.isConnected)return;msg.textContent=eL(b,key);say(msg.textContent);ball.style.transitionDuration=sec+'s';if(size)ball.style.transform=`scale(${size})`;whenQuiet(next,sec*1000)};
 const run=()=>{if(!ball.isConnected)return;if(cycle++>=b.cycles){msg.textContent=eL(b,'done');say(msg.textContent);party();return}step('inhale',b.inhaleSec,2.2,()=>step('hold',b.holdSec,0,()=>step('exhale',b.exhaleSec,1,run)))};setTimeout(run,300)}
/* sound safari */
function playNotes(freqs,ms,el_){let at=0;freqs.forEach((f,i)=>{setTimeout(()=>{if(!el_||el_.isConnected)tone(f,ms[i]/1000+.1,'triangle')},at);at+=ms[i]+60});return at}
function safari(){screen(true);txt('h2','','🦜 '+L2('सुर सफ़ारी','Sound safari'));const g=el('div','grid','');
 btn('tile c1',`<span>👂</span>${L2('कौन सी धुन?','Which tune?')}`,()=>go(match),g);btn('tile c3',`<span>🔴</span>${L2('सुनो और दोहराओ','Listen and repeat')}`,()=>go(()=>echo(EN.soundSafari.modes.memoryEcho.startLength)),g)}
let lastTune='';
function match(){screen(true);const all=EN.soundSafari.modes.patternMatch,list=all.filter(p=>p.id!==lastTune),p=list[rnd(list.length)];lastTune=p.id;txt('h2','',L2('सुनो, यह कौन है?','Listen, who is this?'));
 const hear=btn('go','🔊 '+L2('धुन सुनो','Play the tune'),()=>playNotes(p.freqs,p.durationsMs,hear)),msg=txt('h2','',''),g=el('div','grid','');
 shuffle([p,...p.wrongIds.map(id=>all.find(x=>x.id===id)).filter(Boolean)]).forEach((o,i)=>{const b=btn('tile c'+i,`<span>${o.icon}</span><small>${nm(o)}</small>`,()=>{if(g.dataset.won)return;if(o!==p){msg.textContent=t('again');b.style.opacity=.4;return}g.dataset.won=1;msg.textContent='🎉 '+nm(p);party();setTimeout(()=>{if(b.isConnected)swap(match)},2000)},g)});setTimeout(()=>{if(g.isConnected)playNotes(p.freqs,p.durationsMs,g)},500)}
function echo(len){screen(true);const m=EN.soundSafari.modes.memoryEcho;txt('h2','',nm(m));const msg=txt('div','panel',`${len} ${L2('सुर','notes')}`),g=el('div','echo',''),seq=Array.from({length:len},()=>rnd(m.pads.length));let at=0,ready=false;
 const flash=i=>{const b=g.children[i];tone(m.pads[i].freq,.45,'sine');b.classList.add('lit');setTimeout(()=>b.classList.remove('lit'),380)};
 const show=()=>{ready=false;at=0;seq.forEach((i,k)=>setTimeout(()=>{if(g.isConnected)flash(i)},600+k*650));setTimeout(()=>{ready=true},600+len*650)};
 m.pads.forEach((p,i)=>{const b=btn('',p.icon,()=>{if(!ready)return;flash(i);if(i!==seq[at]){msg.textContent=t('again');say(msg.textContent);return show()}if(++at===len){ready=false;party();msg.textContent=L2('🎉 बढ़िया!','🎉 Great!');whenQuiet(()=>swap(()=>echo(len<m.maxLength?len+1:m.startLength)),1600,()=>g.isConnected)}},g);b.style.background=p.color;b.setAttribute('aria-label',p.id)});
 btn('soft','🔊 '+L2('फिर सुनो','Hear again'),show);show()}
/* little scientist */
function lab(){screen(true);const s=EN.littleScientist;txt('h2','','🔬 '+eL(s,'section'));const g=el('div','grid','');s.experiments.map((x,i)=>[x,i]).sort((a,b)=>used('sci:'+a[0].id)-used('sci:'+b[0].id)).forEach(([x],n)=>btn('tile c'+n%6,`<span>${x.icon}</span><small>${nm(x)}${used('sci:'+x.id)?' ✔':''}</small>`,()=>go(()=>experiment(x)),g))}
function experiment(x){screen(true);txt('h2','',x.icon+' '+nm(x));const task=eL(x,'task');txt('div','panel',task);txt('div','warn','🧺 '+eL(x,'materials'));
 if(x.needsGrownUp)txt('div','warn','👨‍👩‍👧 '+L2('बड़ों के साथ करो','Do this with a grown-up'));
 if(x.id==='sci_shadow_clock')txt('div','warn','⚠️ '+L2('सूरज की तरफ़ कभी मत देखो','Never look straight at the sun'));
 btn('soft','🔊 '+L2('सुनो','Hear it'),()=>say(task));say(task);
 if(used('sci:'+x.id))return txt('h2','','✔');
 const done=()=>{if(used('sci:'+x.id))return swap(lab);tick('sci:'+x.id);wins.push({e:x.icon,c:true,k:'know',d:today,n:nm(x)});put('bdwins',wins);swap(lab);party();praise()};
 btn('go','👨‍👩‍👧 '+t('show'),()=>go(()=>EN.littleScientist.parentCheckDefault?gate(done):done()))}
/* print sheets */
function sheetPage(c,file){screen(true);c.className='sheetview';app.append(c);sheetButtons(()=>c,file)}
function sheetStart(title,desc){const [c,x]=paper(1000,1414);x.fillStyle='#fff';x.fillRect(0,0,1000,1414);x.strokeStyle='#5b3fd6';x.lineWidth=14;x.strokeRect(30,30,940,1354);say2(x,title,120,54,'#d81b60');say2(x,desc,195,32,'#333',600);return [c,x]}
function traceSheet(p){const [c,x]=sheetStart(L2(p.titleHi,p.titleEn),L2(p.descHi,p.descEn));x.setLineDash([7,7]);x.lineWidth=3;x.strokeStyle='#666';x.font='600 130px BD3D,system-ui,"Noto Sans Devanagari",sans-serif';
 p.items.forEach((ch,i)=>{const X=i%2?730:270,Y=360+(i/2|0)*225;x.fillStyle='#bbb';x.fillText(ch,X-110,Y);x.strokeText(ch,X+100,Y)});return c}
function huntSheet(p){const [c,x]=sheetStart(L2(p.titleHi,p.titleEn),L2(p.descHi,p.descEn));p.items.forEach((o,i)=>{const Y=340+i*165;x.textAlign='left';x.fillStyle='#000';x.font='90px BD3D,system-ui';x.fillText(o.icon,110,Y);x.fillStyle='#2b1d63';x.font='800 48px BD3D,system-ui,"Noto Sans Devanagari",sans-serif';x.fillText(L2(o.hi,o.en),270,Y);x.strokeStyle='#2b1d63';x.lineWidth=6;x.strokeRect(790,Y-45,90,90)});x.textAlign='center';return c}
function prints(){screen(true);txt('h2','','🖨️ '+L2('छापो','Print sheets'));const g=el('div','grid','');EN.printablePacks.packs.forEach((p,i)=>btn('tile c'+i,`<span>${['⭐','✏️','🍃'][i%3]}</span><small>${L2(p.titleHi,p.titleEn)}</small>`,()=>go(()=>p.id==='ten_star_club'?chartPage():sheetPage(p.id==='hindi_swar_trace'?traceSheet(p):huntSheet(p),`bal-duniya-${p.id}.png`)),g))}
fetch('enrichment.json').then(r=>r.json()).then(d=>{EN=d;if(!trail.length&&!timeUp())home()}).catch(()=>{});
