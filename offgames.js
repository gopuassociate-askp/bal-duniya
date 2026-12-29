// Six more games that need no internet, and one screen that lists everything playable offline.
(()=>{
const done=()=>{const n=btn('go',L2('फिर खेलो ▶','Play again ▶'),()=>swap(again));n.scrollIntoView({behavior:'smooth',block:'end'})};let again;
const start=(f,title)=>{again=f;screen(true);app.querySelector('.dock')?.remove();txt('h2','',title);say(title)};
const cheer=w=>{txt('div','panel',w);say(w);party();done()};
const miss=b=>{beep([300,220]);b.classList.add('no');setTimeout(()=>b.classList.remove('no'),500)};
const fresh=(kind,list,key)=>{const has=x=>window.bdPlayed?.has(kind+key(x));const x=shuffle(list.slice()).find(x=>!has(x))||list[rnd(list.length)];window.bdPlayed?.add(kind+key(x));return x};

/* 1. snakes and ladders, against the friend or with someone at home */
let two=false;
function ladders(){start(ladders,L2('साँप और सीढ़ी','Snakes and ladders'));
 const jumps={},used=new Set([1,30]),pick=(lo,hi)=>{let c;do c=lo+rnd(hi-lo+1);while(used.has(c));used.add(c);return c};
 for(let i=0;i<3;i++){const a=pick(2,18),b=pick(a+6,29);jumps[a]=b;const d=pick(2,18),h=pick(d+6,29);jumps[h]=d}
 const names=()=>two?['🐘','🐯']:['🐘','🤖'],at=[1,1];let turn=0,busy=false,over=false;
 btn('soft','',()=>{two=!two;swap(ladders)}).textContent=two?L2('👫 दो खिलाड़ी','👫 Two players'):L2('🤖 रोबो के साथ','🤖 With the robot');
 const board=el('div','sl-board',''),cells=[];
 for(let row=4;row>=0;row--)for(let c=0;c<6;c++){const n=row*6+(row%2?5-c:c)+1,j=jumps[n];const d=el('div','sl-cell'+(j?(j>n?' up':' down'):''),`<small>${n}</small><em>${j?(j>n?'🪜'+j:'🐍'+j):n===30?'🏆':''}</em><b></b>`,board);cells[n]=d}
 const msg=txt('div','panel','');const dice=btn('go sl-dice','🎲',roll);
 const paint=()=>{for(let n=1;n<=30;n++)cells[n].querySelector('b').textContent=names().filter((_,i)=>at[i]===n).join('')};
 const tell=()=>msg.textContent=names()[turn]+' '+L2('की बारी',"to play");
 function step(k){const p=turn;const move=()=>{if(!board.isConnected)return;if(k>0&&at[p]<30){at[p]++;k--;paint();beep([500]);return setTimeout(move,230)}
   const j=jumps[at[p]];if(j){const w=j>at[p]?L2('वाह! सीढ़ी मिल गई!','Yay! A ladder!'):L2('अरे! साँप ने नीचे उतारा!','Oh! A snake!');say(w);msg.textContent=w;at[p]=j;return setTimeout(()=>{paint();finish()},900)}finish()};move()}
 function finish(){if(at[turn]>=30){over=true;dice.remove();cheer(names()[turn]+' '+L2('जीत गया!','wins!'));return}
  turn=1-turn;busy=false;tell();if(turn===1&&!two){busy=true;setTimeout(()=>board.isConnected&&roll(true),1100)}}
 function roll(robot){if(over||(busy&&robot!==true))return;busy=true;const k=1+rnd(6);dice.textContent='⚀⚁⚂⚃⚄⚅'[k-1]+' '+k;step(k)}
 paint();tell()}

/* 2. write the letter with a finger */
const LETTERS='अ आ इ ई उ ए ओ क ख ग घ च छ ज ट ड त द न प फ ब म य र ल व स ह 1 2 3 4 5 6 7 8 9'.split(' ');
function trace(){const ch=fresh('w:',LETTERS,x=>x);start(trace,L2('उँगली से लिखो','Write with your finger'));
 const size=320,make=()=>{const c=document.createElement('canvas');c.width=c.height=size;return c};
 const view=make();view.className='tr-board';app.append(view);const g=view.getContext('2d'),mask=make().getContext('2d'),ink=make().getContext('2d');
 const letter=(x,col)=>{x.fillStyle=col;x.font='bold 240px "Noto Sans Devanagari",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(ch,size/2,size/2+10)};
 let down=null,won=false;const paint=()=>{g.clearRect(0,0,size,size);letter(g,'#d9d2f5');g.drawImage(ink.canvas,0,0)};
 letter(mask,'#000');paint();
 const pos=e=>{const r=view.getBoundingClientRect();return[(e.clientX-r.left)*size/r.width,(e.clientY-r.top)*size/r.height]};
 const line=(a,b)=>{ink.strokeStyle='#ff4f7b';ink.lineWidth=30;ink.lineCap=ink.lineJoin='round';ink.beginPath();ink.moveTo(...a);ink.lineTo(b[0]+.1,b[1]);ink.stroke();paint()};
 const check=()=>{const m=mask.getImageData(0,0,size,size).data,k=ink.getImageData(0,0,size,size).data;let all=0,on=0,drawn=0;for(let i=3;i<m.length;i+=16){const a=m[i]>128,b=k[i]>128;if(a)all++;if(b)drawn++;if(a&&b)on++}
  if(on>all*.8&&on>drawn*.35){won=true;cheer(L2('शाबाश! बहुत सुंदर लिखा!','Well done! Lovely writing!'))}};
 view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);down=pos(e);line(down,down)};view.onpointermove=e=>{if(!down||won)return;const p=pos(e);line(down,p);down=p};view.onpointerup=view.onpointercancel=()=>{down=null;if(!won)check()};
 btn('soft','🧽 '+L2('मिटाओ','Rub out'),()=>{ink.clearRect(0,0,size,size);paint()})}

/* 3. join the dots in order */
const SHAPES=[['तारा','Star','50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38','#ffd23f'],['घर','House','15,95 15,50 5,50 50,8 95,50 85,50 85,95 60,95 60,68 40,68 40,95','#ff8a5b'],
 ['दिल','Heart','50,30 66,12 88,14 96,36 84,60 50,92 16,60 4,36 12,14 34,12','#ff4f7b'],['मछली','Fish','6,28 28,46 50,24 74,28 95,50 74,72 50,76 28,54 6,72','#36a3eb'],
 ['पतंग','Kite','50,4 82,38 62,62 50,76 58,86 44,96 50,76 38,62 18,38','#8e6cf0'],['नाव','Boat','50,5 82,55 52,55 52,66 95,66 78,92 22,92 5,66 48,66 48,55 20,55','#c98a4b'],
 ['पेड़','Tree','50,4 72,30 62,30 84,56 68,56 92,80 58,80 58,97 42,97 42,80 8,80 32,56 16,56 38,30 28,30','#47b96b'],['रॉकेट','Rocket','50,3 68,26 68,66 86,86 66,82 58,96 42,96 34,82 14,86 32,66 32,26','#ff595e'],
 ['मुकुट','Crown','8,85 8,25 30,50 50,12 70,50 92,25 92,85','#ffca3a'],['चाँद','Moon','62,4 36,12 18,32 14,56 26,80 50,94 76,92 56,80 44,60 44,36 50,18','#ffe27a']];
function dots(){const s=fresh('j:',SHAPES,x=>x[1]);start(dots,L2('1 से बिंदु जोड़ो','Join the dots from 1'));
 const pts=s[2].split(' ').map(p=>p.split(',').map(Number));let next=0;const ns='http://www.w3.org/2000/svg',make=(tag,a)=>{const e=document.createElementNS(ns,tag);for(const k in a)e.setAttribute(k,a[k]);return e};
 const svg=make('svg',{viewBox:'-9 -9 118 118',class:'dj-board'}),shape=make('polygon',{points:s[2],fill:'none'}),path=make('polyline',{points:'',fill:'none',stroke:'#4b2fbf','stroke-width':2.2,'stroke-linejoin':'round'});svg.append(shape,path);app.append(svg);
 pts.forEach(([x,y],i)=>{const dot=make('g',{class:'dj-dot'}),t=make('text',{x,y:y+2.3,'text-anchor':'middle'});t.textContent=i+1;dot.append(make('circle',{cx:x,cy:y,r:6}),t);
  dot.onclick=()=>{if(i!==next){beep([300,220]);return}next++;dot.classList.add('on');beep([400+i*45]);path.setAttribute('points',pts.slice(0,next).map(p=>p.join(',')).join(' '));
   if(next===pts.length){path.setAttribute('points',path.getAttribute('points')+' '+pts[0].join(','));shape.setAttribute('fill',s[3]);svg.classList.add('full');cheer(L2('वाह! यह बना '+s[0]+'!','Wow! It is a '+s[1]+'!'))}};svg.append(dot)})}

/* 4. pop the balloons that show the asked letter */
function balloons(){const set=shuffle(LETTERS.slice()).slice(0,4),want=set[0];start(balloons,L2(want+' वाले गुब्बारे फोड़ो!','Pop the '+want+' balloons!'));
 let left=4;const box=el('div','bl-box',''),all=shuffle([want,want,want,want,...[1,2,3,1,2].map(i=>set[i])]);
 all.forEach((ch,i)=>{const b=btn('bl c'+i%6,`<span>${ch}</span>`,()=>{if(b.classList.contains('popped'))return;if(ch!==want){miss(b);return}b.classList.add('popped');b.innerHTML='<span>💥</span>';beep([760,380]);if(!--left)cheer(L2('वाह! सारे गुब्बारे फूट गए!','Wow! All balloons popped!'))},box);b.style.animationDelay=(-i*.37)+'s'})}

/* 5. jigsaw: tap two pieces to swap them */
const PICS=['meadow','rabbit','peacock','sunflower','boat','mushroom','hibiscus','star','tulip'];
function jigsaw(){const solved=get('bdjig',0),n=solved<3?2:3,pic=fresh('g:'+n,PICS,x=>x),url=`assets/scene/${pic}.webp`;start(jigsaw,L2('दो टुकड़े दबाकर जगह बदलो','Tap two pieces to swap them'));
 el('img','jg-small','').src=url;const board=el('div','jg-board','');board.style.gridTemplateColumns=`repeat(${n},1fr)`;
 let order=[...Array(n*n).keys()];do order=shuffle(order);while(order.every((v,i)=>v===i));let first=null,won=false;
 const paint=b=>{const v=order[b.dataset.i];b.style.backgroundImage=`url(${url})`;b.style.backgroundSize=pic==='meadow'?`${n*100}% ${n*100}%`:`${n*100}% ${n*100}%`;b.style.backgroundPosition=`${v%n*100/(n-1)}% ${Math.floor(v/n)*100/(n-1)}%`};
 const tiles=order.map((_,i)=>{const b=btn('jg-tile','',()=>{if(won)return;if(first===null){first=b;b.classList.add('pick');return}const a=+first.dataset.i,c=+b.dataset.i;[order[a],order[c]]=[order[c],order[a]];paint(first);paint(b);first.classList.remove('pick');first=null;beep([520]);
   if(order.every((v,i)=>v===i)){won=true;put('bdjig',solved+1);board.classList.add('whole');cheer(L2('वाह! तस्वीर पूरी हो गई!','Wow! The picture is complete!'))}},board);b.dataset.i=i;paint(b);return b})}

/* 6. put each thing in its basket */
const SORTS=[[['🍎','फल','Fruit','🍎 🍌 🍇 🍓 🍉 🥭 🍊 🍍'],['🥕','सब्ज़ी','Vegetable','🥕 🥔 🍆 🥦 🌽 🧅 🫑 🥒'],['🍬','मिठाई','Sweets','🍬 🍭 🍩 🧁 🍰 🍪 🍫 🍮']],
 [['✈️','हवा में','In the air','✈️ 🚁 🚀 🪁 🎈 🦅 🛸 🕊️'],['🌊','पानी में','In water','⛵ 🚢 🐠 🐳 🐙 🚤 🦈 🐬'],['🛣️','ज़मीन पर','On land','🚗 🚌 🚲 🐘 🐄 🚜 🐕 🚂']],
 [['🐄','पालतू','Farm and home','🐄 🐕 🐈 🐑 🐐 🐓 🐖 🐎'],['🌳','जंगली','Wild','🦁 🐯 🐘 🦒 🦓 🐵 🐆 🦏'],['🐠','पानी वाले','Water animals','🐠 🐟 🐙 🐳 🐬 🦀 🦈 🐡']]];
function sorting(){const set=SORTS[rnd(SORTS.length)];start(sorting,L2('सही टोकरी में रखो','Put it in the right basket'));
 const queue=shuffle(set.flatMap((b,i)=>shuffle(b[3].split(' ')).slice(0,3).map(e=>[e,i])));let k=0;
 const item=el('div','big so-item',queue[0][0]),left=txt('div','warn','');const g=el('div','grid three','');
 const show=()=>{item.textContent=queue[k][0];left.textContent=`${k} / ${queue.length}`};
 set.forEach(([e,hi,en],i)=>{const b=btn('tile c'+i,`<span>${e}</span><small>${L2(hi,en)}</small>`,()=>{if(k>=queue.length)return;if(queue[k][1]!==i){miss(b);return}beep([660,990]);if(++k<queue.length)return show();item.textContent='🎉';left.textContent='';cheer(L2('शाबाश! सब सही जगह पहुँच गए!','Well done! Everything is in its place!'))},g)});show()}

/* everything that works with no internet, on one screen */
function room(){screen(true);const h=L2('बिना नेट के खेल','Games without internet');txt('h2','','📴 '+h);say(h);const g=el('div','grid','');
 const list=[['🐍','साँप-सीढ़ी','Snakes and ladders',ladders],['✍️','लिखना सीखो','Write letters',trace],['⭐','बिंदु जोड़ो','Join the dots',dots],['🎈','गुब्बारे फोड़ो','Pop balloons',balloons],['🧩','टुकड़े जोड़ो','Jigsaw',jigsaw],['🧺','टोकरी में रखो','Sorting',sorting]];
 if(typeof maze==='function')list.push(['🌀','भूल-भुलैया','Maze',maze]);if(typeof memory==='function')list.push(['🃏','याद रखो','Memory',memory]);list.push(['❓','पहेली','Puzzles',puzzle],['📚','कहानी','Stories',tales],['📒','रंग किताब','Colouring',bookList]);
 list.forEach(([e,hi,en,f],i)=>btn('tile c'+i%6,`<span>${e}</span><small>${L2(hi,en)}</small>`,()=>go(f),g))}
window.bdOffline={room,ladders,trace,dots,balloons,jigsaw,sorting};
const homeGames=home;home=()=>{homeGames();if(app.querySelector('.og-open'))return;const at=app.querySelector('.sp-open')||app.querySelector('.grid');if(!at)return;const b=el('button','soft og-open','📴 '+L2('बिना नेट के खेल','Games without internet'));b.onclick=()=>go(room);at.before(b)};
if(!trail.length)home();
})();
