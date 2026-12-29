// तीन अंतर ढूँढो: two pictures mixed afresh each time, three differences. Played pictures are kept for 31 days.
(()=>{
// scene: sky colour, ground colour, things that can appear
const SCENES=[
 ['समुद्र','Sea','#bfe9ff','#4fb6e8','🐠 🐟 🐡 🐙 🦀 🐳 🐬 🦈 🐚 ⭐ ⛵ 🚤 🦑 🐢 ⚓ 🏝️ 🦆 ☁️'],
 ['बगीचा','Garden','#dff6ff','#8ed36b','🌷 🌹 🌻 🌼 🌸 🍄 🦋 🐝 🐞 🐌 🐇 🐦 🌳 🌵 🪴 🍀 🐛 ☀️'],
 ['खेत','Farm','#e8f7ff','#c9b458','🐄 🐖 🐑 🐐 🐓 🦆 🐎 🐕 🐈 🚜 🌽 🥕 🏠 🌳 🐣 🪣 🍉 ☁️'],
 ['अंतरिक्ष','Space','#1d2257','#3a2a6e','🚀 🛸 🌙 ⭐ 🪐 🌍 ☄️ 🛰️ 👽 🤖 🌟 💫 🔭 👨‍🚀 🌕 ✨ 🌠 🧑‍🚀'],
 ['रसोई','Kitchen','#fff1d6','#e9a96b','🍎 🍌 🍇 🍓 🍒 🥐 🍞 🧁 🍪 🍩 🥛 🫖 🍯 🥚 🧀 🍰 🥄 🍉'],
 ['जंगल','Jungle','#d9f4d0','#5fa84a','🐘 🦒 🦁 🐯 🐵 🦓 🐊 🐍 🦜 🐸 🦏 🐼 🌴 🌳 🍌 🦚 🐆 🦌'],
 ['खिलौने','Toys','#ffe3ef','#c9a2f0','🧸 🚗 🚂 ⚽ 🏀 🪁 🎈 🪀 🎲 🧩 🥁 🎸 🚁 🤖 🛴 🎨 🪆 🎯'],
 ['सड़क','Road','#dceeff','#8b95a5','🚗 🚕 🚌 🚑 🚒 🚓 🛵 🚲 🚚 🚜 🚦 🌳 🏠 🏫 🐕 ⛽ 🚏 ☁️'],
 ['आसमान','Sky','#aee0ff','#d8f1ff','🎈 🪁 ✈️ 🚁 🐦 🕊️ 🦅 🦋 ☁️ ☀️ 🌈 🪂 🦉 🦇 🐝 🌙 ⭐ 🛩️'],
 ['त्योहार','Festival','#3b2a63','#e4912f','🪔 🎆 🎇 🎉 🎈 🎁 🍬 🍭 🥁 🌸 🌼 ⭐ 🏮 🎀 🍡 🧨 🪅 🎺']];
// only things whose mirror or new colour can clearly be seen
const FACING='🐠 🐟 🐡 🐬 🦈 🐢 🐄 🐖 🐎 🐕 🐈 🐘 🦒 🦓 🐊 🐆 🚗 🚕 🚌 🚒 🚚 🚜 🚲 🛵 ✈️ 🚀 🚂 🛴 🐌 🦆'.split(' ');
const COLOURED='🌷 🌹 🎈 🍎 🍓 🍒 🚗 🚒 🐠 🐙 🦀 🦋 🎁 🧁 🏀 🪁 🌸 🎀'.split(' ');
const MONTH=31*864e5;
const played=()=>Object.fromEntries(Object.entries(get('bdplayed',{})).filter(([,t])=>Date.now()-t<MONTH));
const remember=k=>put('bdplayed',{...played(),[k]:Date.now()});
window.bdPlayed={has:k=>k in played(),add:remember};
function make(level){const old=played();let scene,things,diffs,key,tries=0;
 do{scene=rnd(SCENES.length);const pool=shuffle(SCENES[scene][4].split(' ')),n=level?12:9;things=pool.slice(0,n);const spare=pool.slice(n);
  const cells=shuffle([...Array(12).keys()]).slice(0,n),where=shuffle([...things.keys()]).slice(0,3);
  diffs=where.map(i=>{const x=things[i],kinds=['gone','other'];if(level)kinds.push('size');if(FACING.includes(x))kinds.push('flip');if(level&&COLOURED.includes(x))kinds.push('colour');
   const kind=kinds[rnd(kinds.length)];return{i,kind,to:kind==='other'?spare.pop():x}});
  things=things.map((e,i)=>({e,cell:cells[i],dx:rnd(9)-4,dy:rnd(9)-4}));
  key='s:'+scene+':'+things.map(t=>t.e+t.cell).sort().join('')+':'+diffs.map(d=>d.i+d.kind).join('')}
 while(key in old&&++tries<50);return{scene,things,diffs,key}}
function game(){screen(true);app.querySelector('.dock')?.remove();const solved=get('bdspot',0),level=solved<3?0:solved<10?1:2,g=make(level);remember(g.key);
 const [hi,en,sky,ground]=SCENES[g.scene],h=L2('तीन अंतर ढूँढो!','Find 3 differences!');txt('h2','','🔍 '+h);say(h);
 const stars=txt('div','sp-stars','☆☆☆'),found=new Set(),spots={};let wrong=0;
 const pics=[0,1].map(side=>{const p=el('div','sp-pic','');p.style.background=`linear-gradient(${sky} 0 58%,${ground} 58%)`;
  for(let cell=0;cell<12;cell++){const t=g.things.findIndex(x=>x.cell===cell),d=g.diffs.findIndex(x=>x.i===t&&t>=0),b=el('button','sp-cell','',p);
   if(t>=0){const x=g.things[t],diff=side&&d>=0?g.diffs[d]:null;
    if(!(diff&&diff.kind==='gone')){const s=el('span','',diff?diff.to:x.e,b);s.style.translate=`${x.dx*2}px ${x.dy*2}px`;
     if(diff?.kind==='size')s.style.scale=level>1?'.68':'1.45';if(diff?.kind==='flip')s.style.transform='scaleX(-1)';if(diff?.kind==='colour')s.style.filter='hue-rotate(150deg) saturate(1.4)'}}
   if(d>=0)(spots[d]=spots[d]||[]).push(b);
   b.onclick=()=>tap(d,b)}return p});
 function tap(d,b){if(found.size===3)return;
  if(d<0){b.classList.add('miss');setTimeout(()=>b.classList.remove('miss'),500);beep([300,220]);if(++wrong>3){const left=[0,1,2].find(i=>!found.has(i));spots[left].forEach(x=>x.classList.add('glow'))}return}
  if(found.has(d))return;found.add(d);wrong=0;spots[d].forEach(x=>{x.classList.remove('glow');x.classList.add('got')});stars.textContent='★'.repeat(found.size)+'☆'.repeat(3-found.size);
  if(found.size<3){beep([660,990]);say(L2('शाबाश! एक मिल गया!','Well done! You found one!'));return}
  put('bdspot',solved+1);const w=L2('वाह! तीनों अंतर मिल गए!','Wow! You found all three!');txt('h2','',w);say(w);party();if((solved+1)%5===0)fireworks();
  const n=btn('go',L2('अगली तस्वीर ▶','Next picture ▶'),()=>swap(game));n.scrollIntoView({behavior:'smooth',block:'end'})}
 txt('div','warn',`🔍 ${solved} · ${L2(hi,en)} · ${L2('स्तर','Level')} ${level+1}`)}
window.bdSpot=game;
const add=()=>{if(app.querySelector('.sp-open'))return;const at=app.querySelector('.dt-open')||app.querySelector('.board')||app.querySelector('.grid');if(!at)return;const b=el('button','soft sp-open','🔍 '+L2('तीन अंतर ढूँढो','Spot the difference'));b.onclick=()=>go(game);at.before(b)};
const homeSp=home;home=()=>{homeSp();add()};
const puzzleSp=puzzle;puzzle=()=>{puzzleSp();add()};
if(!trail.length)home();
})();
