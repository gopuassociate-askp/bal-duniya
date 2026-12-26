// दिमागी खेल: detective, patterns, odd one out, robot maze, shape builder, two-player games. Starts from brain.json and adds more.
let BR=null;
const BL=(o,k='')=>L2(o[k?k+'Hi':'hi'],o[k?k+'En':'en']);
const after=(el_,ms,fn)=>setTimeout(()=>{if(el_.isConnected)fn()},ms);
const cheer=(msg,el_,next)=>{el_.textContent='🎉 '+msg;say(msg);party();whenQuiet(()=>swap(next),3200,()=>el_.isConnected)};
/* each case: title, three clues, then suspects; the first suspect did it */
const CASES=[
['गाजर किसने कुतरी?|Who nibbled the carrot?',['उसके कान लंबे हैं।|It has long ears.','वह फुदक-फुदक कर चलता है।|It hops.','उसे गाजर बहुत पसंद है।|It loves carrots.'],['🐰 खरगोश|Rabbit','🐱 बिल्ली|Cat','🐟 मछली|Fish','🦁 शेर|Lion']],
['शहद किसने चखा?|Who tasted the honey?',['वह बहुत बड़ा और झबरीला है।|It is big and furry.','उसे शहद बहुत पसंद है।|It loves honey.','वह दो पैरों पर खड़ा हो सकता है।|It can stand on two legs.'],['🐻 भालू|Bear','🐭 चूहा|Mouse','🐸 मेंढक|Frog','🦆 बत्तख|Duck']],
['पनीर कौन ले गया?|Who took the cheese?',['वह बहुत छोटा है।|It is very small.','उसकी पूँछ लंबी है।|It has a long tail.','वह छोटे छेद में घुस गया।|It went into a tiny hole.'],['🐭 चूहा|Mouse','🐘 हाथी|Elephant','🐄 गाय|Cow','🐴 घोड़ा|Horse']],
['पानी किसने उछाला?|Who splashed the water?',['वह पानी में रह सकता है।|It can live in water.','वह उछलता है।|It jumps.','वह टर्र-टर्र बोलता है।|It says ribbit.'],['🐸 मेंढक|Frog','🐔 मुर्गी|Hen','🐐 बकरी|Goat','🐒 बंदर|Monkey']],
['पत्ते कौन खा गया?|Who ate the high leaves?',['पत्ते बहुत ऊँचाई पर थे।|The leaves were very high.','उसकी गर्दन बहुत लंबी है।|It has a very long neck.','उसके शरीर पर धब्बे हैं।|It has spots.'],['🦒 जिराफ़|Giraffe','🐢 कछुआ|Turtle','🐇 खरगोश|Rabbit','🐖 सूअर|Pig']],
['सुबह किसने जगाया?|Who woke everyone up?',['उसके पंख हैं।|It has feathers.','वह सूरज निकलते ही बोलता है।|It calls at sunrise.','वह कुकड़ूँ-कूँ बोलता है।|It says cock-a-doodle-doo.'],['🐓 मुर्गा|Rooster','🦉 उल्लू|Owl','🐝 मधुमक्खी|Bee','🐊 मगरमच्छ|Crocodile']],
['रात को कौन देख रहा था?|Who was watching at night?',['वह रात को जागता है।|It stays awake at night.','उसकी आँखें बड़ी और गोल हैं।|It has big round eyes.','वह पेड़ पर बैठा था और उड़ गया।|It sat in a tree and flew away.'],['🦉 उल्लू|Owl','🐓 मुर्गा|Rooster','🐕 कुत्ता|Dog','🐠 मछली|Fish']],
['रेत पर निशान किसके?|Whose trail is on the sand?',['वह बहुत धीरे चलता है।|It moves very slowly.','वह अपना घर साथ ले जाता है।|It carries its home.','वह तैर भी सकता है।|It can swim too.'],['🐢 कछुआ|Turtle','🐎 घोड़ा|Horse','🐅 बाघ|Tiger','🐒 बंदर|Monkey']],
['फूलों पर कौन आया?|Who visited the flowers?',['वह बहुत छोटी है।|It is tiny.','वह भिन-भिन करती है।|It buzzes.','वह शहद बनाती है।|It makes honey.'],['🐝 मधुमक्खी|Bee','🦋 तितली|Butterfly','🐜 चींटी|Ant','🐦 चिड़िया|Bird']]];
const MORESHAPES=[
{hi:'पेड़ बनाओ',en:'Build a tree',icon:'🌳',slots:[['circle','#22C55E','पत्ते (गोल)','Leaves (circle)'],['rectangle','#92400E','तना (आयत)','Trunk (rectangle)']]},
{hi:'आइसक्रीम बनाओ',en:'Build an ice cream',icon:'🍦',slots:[['circle','#F9A8D4','गोला (गोल)','Scoop (circle)'],['down','#D97706','कोन (उल्टा तिकोना)','Cone (upside-down triangle)']]},
{hi:'रोबोट बनाओ',en:'Build a robot',icon:'🤖',slots:[['circle','#FFD60A','सिर (गोल)','Head (circle)'],['square','#38BDF8','धड़ (चौकोर)','Body (square)'],['rectangle','#8B5CF6','पैर (आयत)','Legs (rectangle)']]},
{hi:'मीनार बनाओ',en:'Build a tower',icon:'🗼',slots:[['triangle','#EF4444','नोक (तिकोना)','Top (triangle)'],['square','#FBBF24','ऊपर का डिब्बा (चौकोर)','Upper block (square)'],['square','#22C55E','नीचे का डिब्बा (चौकोर)','Lower block (square)']]}];
const GROUPS_=[['फल|fruits','🍎🍌🍇🍉🍓🍍🥭🍒🍑🍐'],['सब्ज़ियाँ|vegetables','🥕🥔🍆🌽🥦🧅🥒🫑'],['जंगली जानवर|wild animals','🦁🐯🐘🦒🦓🐻🐺🦍'],['पानी के जीव|water creatures','🐟🐙🐳🐬🦀🦈🐠🦑'],['पक्षी|birds','🦜🦉🦆🦚🐧🕊️🦢🐓'],['गाड़ियाँ|vehicles','🚗🚌🚲🚂🚜🚑🏍️🚚'],['कपड़े|clothes','👕👖👗🧦🧥🧢👚🩳'],['बाजे|music things','🥁🎸🎺🎻🎹🪈🪘🎷'],['पढ़ाई के सामान|school things','✏️📚📏🖍️📒✂️🖊️📐'],['मिठाइयाँ|sweet treats','🍦🍰🍩🍪🍫🧁🍭🍬']];
const pick=(a,n)=>shuffle([...a]).slice(0,n);
function newOdd(){const [g,h]=pick(GROUPS_,2),[gh,ge]=g[0].split('|'),seg=s=>[...new Intl.Segmenter().segment(s)].map(x=>x.segment),odd=pick(seg(h[1]),1)[0];
 return {items:[...pick(seg(g[1]),3),odd],answer:odd,explainHi:`बाकी तीन ${gh} हैं!`,explainEn:`The other three are ${ge}!`}}
function newPattern(){const marks=pick(['🔴','🔵','🟢','🟡','🟣','⭐','🌙','🌸','🍎','🐟','🎈','🍀'],3),shape=pick([[0,1],[0,0,1],[0,1,1],[0,1,2],[0,1,0,2]],1)[0],n=shape.length*2+rnd(shape.length),seq=Array.from({length:n},(_,i)=>marks[shape[i%shape.length]]),ans=marks[shape[n%shape.length]];
 return {promptHi:'आगे क्या आएगा?',promptEn:'What comes next?',sequence:[...seq,'?'],options:[...marks],answer:ans,explainHi:'पैटर्न बार-बार वही चलता है!',explainEn:'The same pattern repeats!'}}
function brainHome(){screen(true);if(typeof mergeThink==='function')mergeThink();const h=L2(BR.modeLabelHi,BR.modeLabelEn);txt('h2','','🧠 '+h);const g=el('div','grid menu','');
 [['🕵️',L2('जासूस','Detective'),detective],['🔷',L2('पैटर्न','Patterns'),patterns],['🤔',L2('अलग कौन?','Odd one out'),oddOne],['🤖',L2('रोबो का रास्ता','Robo maze'),()=>maze()],['🚀',L2('आकार जोड़ो','Shape builder'),shapes],['🃏',L2('जोड़ी मिलाओ · 2','Memory match · 2'),memory],['❌',L2('जीरो-काटा · 2','Noughts and crosses · 2'),noughts],...(typeof thinkTiles==='function'?thinkTiles():[])].forEach(([e,n,fn],i)=>btn('tile c'+i%6,`<span>${e}</span><small>${n}</small>`,()=>{say(n);go(fn)},g))}
function choices(list,right,onRight,msg){const g=el('div','grid','');shuffle([...list]).forEach((o,i)=>{const b=btn('tile c'+i%6,`<span>${o}</span>`,()=>{if(g.dataset.won)return;if(o!==right){b.style.opacity=.35;msg.textContent=t('again');beep([220]);return}g.dataset.won=1;onRight()},g)});return g}
function detective(){screen(true);const all=[...BR.detectiveCases,...CASES.map(([tt,clues,sus],n)=>{const s=x=>x.split('|');return {id:'more'+n,titleHi:s(tt)[0],titleEn:s(tt)[1],cluesHi:clues.map(c=>s(c)[0]),cluesEn:clues.map(c=>s(c)[1]),suspects:sus.map((x,i)=>{const [a,en]=s(x),[icon,hi]=a.split(' ');return {icon,hi,en,isCulprit:!i}})}})],c=pickMonth('det',all,x=>x.id),clues=L2(c.cluesHi,c.cluesEn);
 txt('h2','','🕵️ '+L2(c.titleHi,c.titleEn));const list=el('div','',''),msg=txt('h2','',''),g=el('div','grid','');let n=0;
 const more=btn('soft','🔍 '+L2('अगला सुराग','Next clue'),()=>add());
 const add=()=>{if(n>=clues.length)return;const s=clues[n++];txt('div','panel',n+'. '+s,list);say(s);if(n>=clues.length)more.remove()};add();g.before(more);
 shuffle([...c.suspects]).forEach((o,i)=>{const b=btn('tile c'+i,`<span>${o.icon}</span><small>${BL(o)}</small>`,()=>{if(g.dataset.won)return;const r=o.reasonHi?BL(o,'reason'):o.isCulprit?L2('शाबाश जासूस! यही था।','Well done, detective!'):L2('सारे सुराग फिर सोचो।','Think about all the clues again.');
  if(!o.isCulprit){b.style.opacity=.35;msg.textContent=r;say(r);return}g.dataset.won=1;cheer(r,msg,detective)},g)})}
function patterns(){screen(true);const list=BR.patternMatrix.filter(p=>!used('pat:'+p.id)),p=list.length?list[0]:newPattern();if(p.id)tick('pat:'+p.id);
 const q=BL(p,'prompt');txt('h2','',q);say(q);txt('div','panel seq',p.sequence.join(' '));const msg=txt('h2','','');choices(p.options,p.answer,()=>cheer(BL(p,'explain'),msg,patterns),msg)}
function oddOne(){screen(true);const list=BR.oddOneOut.filter(p=>!used('odd:'+p.id)),p=list.length?list[0]:newOdd();if(p.id)tick('odd:'+p.id);
 const q=L2('कौन अलग है?','Which one is different?');txt('h2','',q);say(q);const msg=txt('h2','','');choices(p.items,p.answer,()=>cheer(BL(p,'explain'),msg,oddOne),msg)}
/* robot maze: cells are [row, column] */
const MOVES={'⬆️':[-1,0],'⬇️':[1,0],'⬅️':[0,-1],'➡️':[0,1]};
function shortest(L,n){const rock=new Set(L.rocks.map(String)),seen=new Set([String(L.start)]),q=[[L.start,0]];while(q.length){const [p,d]=q.shift();if(String(p)===String(L.goal))return d;for(const [a,b] of Object.values(MOVES)){const c=[p[0]+a,p[1]+b],k=String(c);if(c[0]>=0&&c[1]>=0&&c[0]<n&&c[1]<n&&!rock.has(k)&&!seen.has(k)){seen.add(k);q.push([c,d+1])}}}return -1}
function newMaze(n){for(;;){const cells=shuffle(Array.from({length:n*n},(_,i)=>[i/n|0,i%n])),L={start:cells[0],goal:cells[1],rocks:cells.slice(2,5+rnd(2))},d=shortest(L,n);if(d>=4){L.maxSteps=d+2;return L}}}
let mazeAt=0;
function maze(){screen(true);const M=BR.codeMaze,L=M.levels[mazeAt]||newMaze(M.gridSize),n=L.n||M.gridSize,q=BL(L.promptHi?L:M,'prompt');txt('h2','',q);say(q);
 const board=el('div','maze','');board.style.gridTemplateColumns=`repeat(${n},1fr)`;const cells=Array.from({length:n*n},()=>el('i','','',board)),rock=new Set(L.rocks.map(String));
 const draw=at=>cells.forEach((c,i)=>{const k=String([i/n|0,i%n]);c.textContent=k===String(at)?'🤖':k===String(L.goal)?L.star||'👑':rock.has(k)?'🪨':''});draw(L.start);
 let steps=[],running=false;const plan=txt('div','panel seq','…'),msg=txt('h2','',''),show=()=>plan.textContent=steps.join(' ')||'…',pad=el('div','row','');
 M.arrows.forEach(a=>btn('soft arrow',a,()=>{if(!running&&steps.length<L.maxSteps){steps.push(a);show()}},pad));
 const acts=el('div','row','');btn('soft','⌫',()=>{if(!running){steps.pop();show()}},acts);
 btn('go','▶ '+L2('चलाओ','Go'),()=>{if(running||!steps.length)return;running=true;let at=L.start,i=0;const fail=()=>{msg.textContent=t('again');say(msg.textContent);after(board,900,()=>{draw(L.start);running=false})};
  const walk=()=>{if(!board.isConnected)return;if(String(at)===String(L.goal)){mazeAt++;return cheer(L2('पहुँच गए!','You made it!'),msg,maze)}const m=MOVES[steps[i++]];if(!m)return fail();const c=[at[0]+m[0],at[1]+m[1]];if(c[0]<0||c[1]<0||c[0]>=n||c[1]>=n||rock.has(String(c)))return fail();at=c;draw(at);beep([500]);setTimeout(walk,420)};walk()},acts)}
/* shape builder: give each part its shape */
const shapeSvg=(s,c)=>`<svg viewBox="0 0 100 ${s==='rectangle'?60:100}" width="${s==='rectangle'?110:74}" height="66"><g fill="${c}" stroke="#2b1d63" stroke-width="4">${s==='circle'?'<circle cx="50" cy="50" r="46"/>':s==='triangle'?'<path d="M50 4 96 96H4Z"/>':s==='down'?'<path d="M4 4H96L50 96Z"/>':s==='square'?'<rect x="6" y="6" width="88" height="88"/>':'<rect x="3" y="3" width="94" height="54"/>'}</g></svg>`;
function shapes(){screen(true);const all=[...BR.shapeBuilder,...MORESHAPES.map((m,i)=>({id:'ms'+i,hi:m.hi,en:m.en,icon:m.icon,slots:m.slots.map(([shape,color,hi,en])=>({shape,color,hi,en}))}))],s=pickMonth('shape',all,x=>x.id);
 txt('h2','',s.icon+' '+BL(s));const build=el('div','build','');const slots=s.slots.map(p=>el('div','slot',shapeSvg(p.shape,'#eee'),build)),msg=txt('h2','',''),g=el('div','row','');let at=0;
 const ask=()=>{const p=s.slots[at];msg.textContent=BL(p);say(msg.textContent);slots[at].classList.add('now')};
 shuffle([...s.slots]).forEach(p=>{const b=btn('soft',shapeSvg(p.shape,p.color),()=>{const want=s.slots[at];if(!want)return;if(p.shape!==want.shape){beep([220]);say(BL(want));return}slots[at].innerHTML=shapeSvg(want.shape,want.color);slots[at].classList.remove('now');at++;b.style.visibility='hidden';beep([660,990]);if(at<s.slots.length)ask();else cheer(L2('बन गया!','You built it!'),msg,shapes)},g);b.setAttribute('aria-label',BL(p))});ask()}
/* two players on one phone */
const PL=i=>L2(['पहला खिलाड़ी 🔵','दूसरा खिलाड़ी 🔴'][i],['Player 1 🔵','Player 2 🔴'][i]);
function memory(){screen(true);const base=BR.passAndPlay.games.find(x=>x.id==='memory_match').cardPairs,icons=pick([...new Set([...base,'🐵','🍎','🚗','🌸','🐟','🍦','🦋','⚽'])],6),deck=shuffle([...icons,...icons]);
 const msg=txt('h2','',''),board=el('div','cards',''),score=[0,0];let turn=0,open=[],wait=false;const show=()=>msg.textContent=`${PL(turn)} · ${score[0]} – ${score[1]}`;show();
 deck.forEach(e=>{const b=btn('card','❓',()=>{if(wait||b.dataset.up)return;b.dataset.up=1;b.textContent=e;beep([520]);open.push(b);if(open.length<2)return;const [p,q]=open;open=[];
  if(p.textContent===q.textContent){score[turn]++;beep([660,990]);show();if(score[0]+score[1]===6){const r=score[0]===score[1]?L2('दोनों जीते!','You both win!'):PL(score[0]>score[1]?0:1)+' '+L2('जीत गया!','wins!');cheer(r,msg,memory)}return}
  wait=true;after(board,1200,()=>{[p,q].forEach(c=>{c.textContent='❓';delete c.dataset.up});turn=1-turn;wait=false;show()})},board);b.setAttribute('aria-label','card')})}
function noughts(){screen(true);const sym=BR.passAndPlay.games.find(x=>x.id==='tic_tac_toe').symbols,msg=txt('h2','',''),board=el('div','cards three',''),v=Array(9).fill('');let turn=0,over=false;
 const show=()=>msg.textContent=sym[turn]+' '+L2('की बारी','to play');show();
 v.forEach((_,i)=>{const b=btn('card','',()=>{if(over||v[i])return;v[i]=sym[turn];b.textContent=sym[turn];beep([520]);
  const won=['012','345','678','036','147','258','048','246'].some(l=>[...l].every(k=>v[k]===v[i]));
  if(won){over=true;return cheer(v[i]+' '+L2('जीत गया!','wins!'),msg,noughts)}if(v.every(x=>x)){over=true;return cheer(L2('बराबर! बढ़िया खेल।','A draw! Good game.'),msg,noughts)}turn=1-turn;show()},board);b.setAttribute('aria-label','square '+(i+1))})}
fetch('brain.json').then(r=>r.json()).then(d=>{BR=d;if(!trail.length&&!timeUp())home()}).catch(()=>{});
