// Achievement book, puzzles and read-aloud stories.
let awards=get('bdawards',[]),puz=get('bdpuz',0),read=get('bdread',{});
const GROUPS=[['make','✂️','बनाया','Made'],['draw','🎨','चित्र','Drawings'],['move','💃','कसरत और नाच','Moving'],['song','🎵','गाने','Songs'],['story','📖','कहानी सुनाई','Story telling'],['know','🔎','खोजा और जाना','Discovering'],['family','⭐','घर से मिले काम','Family tasks']];
const groupOf=w=>(Object.entries(TASKS).find(([,l])=>l.some(x=>x[1]===w.n||x[2]===w.n))||[])[0]||(Object.entries(TASKS).find(([,l])=>l.some(x=>x[0]===w.e))||['family'])[0];
const tally=()=>{const c={};wins.forEach(w=>{const g=groupOf(w);c[g]=(c[g]||0)+1});return c};
const medal=n=>n>=25?'🥇':n>=10?'🥈':n>=3?'🥉':'';
const nextAt=n=>n<3?3:n<10?10:n<25?25:(Math.floor(n/25)+1)*25;
const when=d=>{const x=new Date(d);return isNaN(x)?'':x.toLocaleDateString(lang==='hi'?'hi-IN':'en-IN',{day:'numeric',month:'short'})};

/* her achievement book: nothing here is lost or spent */
function book(){screen(true);const h=L2('मेरी उपलब्धि','My Achievements');txt('h2','','🏆 '+h);say(h);el('div','',robo(110,'win'));
 const top=el('div','totals','');[['⭐',stars(),L2('पक्के सितारे','Stars')],['🏆',trophies.length,L2('बड़े इनाम','Big prizes')],['🧩',puz,L2('पहेलियाँ','Puzzles')],['📚',Object.keys(read).length,L2('कहानियाँ','Stories')]].forEach(([e,n,l])=>el('div','',`<span>${e}</span><b>${n}</b><small>${l}</small>`,top));
 const c=tally(),list=el('div','groups','');GROUPS.forEach(([k,e,hi,en])=>{const n=c[k]||0;if(k==='family'&&!n)return;const r=el('div','group','',list);el('span','',e,r);const mid=el('div','',`<b></b><i><u style="width:${Math.min(100,n/nextAt(n)*100)}%"></u></i>`,r);mid.querySelector('b').textContent=`${L2(hi,en)}: ${n}`;el('em','',medal(n)||`${n}/${nextAt(n)}`,r)});
 if(trophies.length){txt('h2','',L2('बड़े इनाम','Big prizes'));const g=el('div','shelf','');trophies.forEach((t,i)=>{const a=awards[i]||{};const d=el('div','',`<span>${t}</span><small></small>`,g);d.querySelector('small').textContent=[when(a.d),a.p].filter(Boolean).join(' · ')||`#${i+1}`})}
 if(wins.length){txt('h2','',L2('मेरे पूरे किए काम','Tasks I finished'));const g=el('div','done','');wins.slice(-40).reverse().forEach(w=>txt('div','',`${w.e} ${w.n||''} ${when(w.d)?'· '+when(w.d):''}`,g))}
 btn('go','📣 '+L2('दोस्तों को दिखाओ','Show to family and friends'),()=>go(()=>gate(bookCard)))}
function drawBook(name){const [c,x]=paper(1000,1414),n=tally();x.fillStyle='#fff8dc';x.fillRect(0,0,1000,1414);x.strokeStyle='#c98f00';x.lineWidth=18;x.strokeRect(30,30,940,1354);
 say2(x,'🏆',125,110);say2(x,L2('मेरी उपलब्धि','My Achievements'),245,66,'#d81b60');say2(x,name||'______________',340,60);
 say2(x,`⭐ ${stars()}    🏆 ${trophies.length}    🧩 ${puz}    📚 ${Object.keys(read).length}`,445,48);
 GROUPS.filter(g=>g[0]!=='family'||n.family).forEach(([k,e,hi,en],i)=>say2(x,`${e} ${L2(hi,en)}: ${n[k]||0} ${medal(n[k]||0)}`,545+i*75,40,'#2b1d63',700));
 if(trophies.length)say2(x,trophies.slice(-10).join(' '),1130,64);
 say2(x,`⭐ ${L2('बाल दुनिया','Bal Duniya')} ⭐`,1260,42,'#5b3fd6');say2(x,new Date().toLocaleDateString(L2('hi-IN','en-IN'),{day:'numeric',month:'long',year:'numeric'}),1325,32,'#555',600);return c}
function bookCard(){screen(true);const i=el('input','certname','');i.placeholder=L2('बच्चे का नाम (चाहें तो)','Child\'s name (optional)');let c=drawBook('');c.className='sheetview';app.append(c);i.oninput=()=>{const n=drawBook(i.value.trim());n.className='sheetview';c.replaceWith(n);c=n};sheetButtons(()=>c,'bal-duniya-achievements.png')}

/* puzzles: made fresh every time, so they never run out */
const ICONS=['🍎','🍌','🍇','🐶','🐱','🐰','🐸','🦋','🌸','⭐','🚗','⚽','🎈','🐟','🦁','🐘','🌙','☂️','🍓','🚀'];
const some=(a,n)=>shuffle(a).slice(0,n),rnd=n=>Math.floor(Math.random()*n);
const PUZZLES=[
 ()=>{const [a,b]=some(ICONS,2),at=rnd(9);return {q:['कौन सा अलग है?','Which one is different?'],show:'',opts:Array.from({length:9},(_,i)=>i===at?b:a),ans:at,cols:3}},
 ()=>{const [a,b,c]=some(ICONS,3),u=[[a,b],[a,a,b],[a,b,b],[a,b,c]][rnd(4)],seq=Array.from({length:u.length*2+1},(_,i)=>u[i%u.length]),right=u[(u.length*2+1)%u.length],o=shuffle([a,b,c]);return {q:['आगे क्या आएगा?','What comes next?'],show:seq.join(' ')+' ❓',opts:o,ans:o.indexOf(right),cols:3}},
 ()=>{const a=some(ICONS,1)[0],n=2+rnd(8),o=shuffle([n,n+1,n-1]);return {q:['गिनो, कितने हैं?','How many are there?'],show:Array(n).fill(a).join(' '),opts:o,ans:o.indexOf(n),cols:3}},
 ()=>{const [a,b]=some(ICONS,2),n=2+rnd(5),m=n+1+rnd(3),o=shuffle([[a,n],[b,m]]);return {q:['किस डिब्बे में ज़्यादा हैं?','Which box has more?'],show:'',opts:o.map(([e,k])=>e.repeat(k)),ans:o.findIndex(v=>v[1]===m),cols:1}},
 ()=>{const four=some(ICONS,4),gone=four[rnd(4)],o=shuffle([gone,...some(ICONS.filter(i=>!four.includes(i)),2)]);return {q:['ध्यान से देखो, कौन गायब होगा?','Look well. Which one will vanish?'],show:four.join(' '),then:{show:shuffle(four.filter(i=>i!==gone)).join(' '),q:['कौन गायब हुआ?','Which one vanished?']},opts:o,ans:o.indexOf(gone),cols:3}},
 ()=>{const o=some(ICONS,3),at=rnd(3);return {q:['यह किसकी परछाई है?','Whose shadow is this?'],show:`<span class="shadow">${o[at]}</span>`,opts:o,ans:at,cols:3}},
 ()=>{const a=1+rnd(5),b=1+rnd(4),e=some(ICONS,1)[0],n=a+b,o=shuffle([n,n+1,n-1]);return {q:['दोनों मिलाकर कितने?','How many altogether?'],show:`${e.repeat(a)} ➕ ${e.repeat(b)}`,opts:o,ans:o.indexOf(n),cols:3}}];
let lastKind=-1;
function puzzle(){screen(true);let k;do k=rnd(PUZZLES.length);while(k===lastKind);lastKind=k;const p=PUZZLES[k](),say1=v=>{title.textContent=L2(...v);say(title.textContent)};
 btn('go','❓ '+L2('बूझो तो जानें','Riddles'),()=>go(riddleRoom));const title=txt('h2','',''),board=el('div','board',p.show),grid=el('div','puz',''),msg=txt('h2','','');grid.style.gridTemplateColumns=`repeat(${p.cols},1fr)`;say1(p.q);
 const options=()=>p.opts.forEach((v,i)=>{const b=btn('',String(v),()=>{if(grid.dataset.won)return;if(i!==p.ans){b.classList.add('no');msg.textContent=t('again');say(msg.textContent);beep([300,220]);return}grid.dataset.won=1;b.classList.add('yes');puz++;put('bdpuz',puz);msg.textContent=puz%10?t('right'):L2(`वाह! ${puz} पहेलियाँ पूरी!`,`Wow! ${puz} puzzles solved!`);say(msg.textContent);puz%10?beep([660,990]):(party(),fireworks());setTimeout(()=>{if(b.isConnected)swap(puzzle)},puz%10?1400:3200)},grid)});
 if(p.then)setTimeout(()=>{if(!board.isConnected)return;board.innerHTML=p.then.show;say1(p.then.q);options()},4000);else options();
 txt('div','warn',`🧩 ${puz} · ${10-puz%10} ${L2('और, फिर आतिशबाज़ी','more, then fireworks')}`)}

/* short stories read aloud by her friend */
function tales(){screen(true);const h=L2('कहानी सुनो','Story time');txt('h2','','📚 '+h);say(h);btn('go','🎲 '+L2('जादुई कहानी बनाओ','Make your own story'),()=>go(storyMix));const g=el('div','grid','');TALES.map((s,i)=>[s,i]).sort((a,b)=>(read[a[1]]||0)-(read[b[1]]||0)).forEach(([s,i],n)=>btn('tile c'+n%6,`<span>${s.e}</span><small>${L2(...s.t)}</small>${read[i]?'<em>✔</em>':''}`,()=>go(()=>tell(i,0)),g))}
function tell(i,at){screen(true);const s=TALES[i],p=s.p[at],line=L2(p[1],p[2]);txt('h2','',L2(...s.t));el('div','scene',p[0]);el('div','',robo(110));txt('div','panel',line);txt('div','warn',`${at+1} / ${s.p.length}`);
 const mark=txt('i','',''),last=at===s.p.length-1;let moved=false;
 const next=()=>{if(moved||!mark.isConnected)return;moved=true;if(last){read[i]=(read[i]||0)+1;put('bdread',read);swap(()=>taleEnd(i))}else swap(()=>tell(i,at+1))};
 btn('go',last?'🎉':'▶',next);say(line);
 const began=Date.now(),min=Math.max(3500,line.length*95);const t0=setInterval(()=>{if(!mark.isConnected||moved)return clearInterval(t0);const ago=Date.now()-began;if(ago>min&&(!document.body.classList.contains('talking')||ago>min+6000)){clearInterval(t0);next()}},400)}
function taleEnd(i){screen(true);el('div','',robo(170,'win'));const m=L2('कहानी पूरी हुई!','The story is done!');txt('h2','',m);say(m);party();const g=el('div','grid','');btn('tile c1',`<span>🎭</span>${L2('अब इसे करके दिखाओ','Now act it out')}`,()=>{const x=pickTask('story');go(()=>task('story',x))},g);btn('tile c4',`<span>📚</span>${L2('और कहानी','Another story')}`,()=>go(tales),g)}

/* voice riddles and the story maker (content in funbank.js) */
for(const k in BD_FUN.extraTasks)TASKS[k].push(...BD_FUN.extraTasks[k]);
function pickFresh(key,list){let used=get('bdused_'+key,[]),pool=list.map((_,i)=>i).filter(i=>!used.includes(i));if(!pool.length){used=[];pool=list.map((_,i)=>i)}const i=pool[rnd(pool.length)];used.push(i);put('bdused_'+key,used);return list[i]}
function riddleRoom(){screen(true);const r=pickFresh('riddles',BD_FUN.riddles),q=L2(r[3],r[4]);txt('h2','','❓ '+L2('बूझो तो जानें','Riddle time'));el('div','',robo(118));txt('div','panel',q);btn('soft','🔊 '+L2('फिर से सुनो','Hear again'),()=>say(q));
 const msg=txt('h2','',''),g=el('div','puz','');g.style.gridTemplateColumns='repeat(3,1fr)';shuffle(r.slice(0,3)).forEach(e=>{const b=btn('',e,()=>{if(g.dataset.won)return;if(e!==r[0]){b.classList.add('no');msg.textContent=t('again');say(msg.textContent);beep([300,220]);return}g.dataset.won=1;b.classList.add('yes');puz++;put('bdpuz',puz);msg.textContent=L2('🎉 सही जवाब!','🎉 Correct!');say(msg.textContent);party();setTimeout(()=>{if(b.isConnected)swap(riddleRoom)},1800)},g)});say(q)}
/* Hindi verbs must agree with girl, butterfly and duck */
const SHE=['गुड़िया','एक छोटी तितली','एक गाती बत्तख'];
function storyLine(w,p,a){return L2(`${w[1]} ${p[1]} ${SHE.includes(w[1])?a[1].replace(/रहा था$/,'रही थी'):a[1]}। अब आगे की कहानी सुनाओ!`,`${w[2][0].toUpperCase()+w[2].slice(1)} was ${a[2]} ${p[2]}. Now tell what happens next!`)}
function storyMix(){screen(true);const w=pickFresh('swho',BD_FUN.storyWho),p=pickFresh('swhere',BD_FUN.storyWhere),a=pickFresh('swhat',BD_FUN.storyWhat),line=storyLine(w,p,a);
 txt('h2','','🎲 '+L2('जादुई कहानी बनाओ','Story maker'));const g=el('div','grid three','');[w,p,a].forEach((c,i)=>btn('tile c'+(i+1),`<span>${c[0]}</span><small>${L2(c[1],c[2])}</small>`,()=>say(L2(c[1],c[2])),g));
 txt('div','panel',line);btn('soft','🔊 '+L2('कहानी सुनो','Hear it'),()=>say(line));btn('go','🎲 '+L2('नई कहानी','New story'),()=>swap(storyMix));say(line)}
