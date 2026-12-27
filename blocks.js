// ब्लॉक और निशाना: tower stacking, colour-block building and a slingshot. No timers, no losing.
const HUES=['#ef4444','#f59e0b','#facc15','#22c55e','#38bdf8','#8b5cf6','#ec4899','#92400e'];
function field(h){const c=document.createElement('canvas');c.width=340;c.height=h;c.className='field';app.append(c);return [c,c.getContext('2d')]}
const at=(c,e)=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
function frames(c,step){let last=0;const go_=t=>{if(!c.isConnected)return;step(last?Math.min(40,t-last)/16.7:1);last=t;requestAnimationFrame(go_)};requestAnimationFrame(go_)}
const block=(x,X,Y,w,h,col)=>{x.fillStyle=col;x.fillRect(X,Y,w,h);x.fillStyle='#ffffff55';x.fillRect(X,Y,w,6);x.strokeStyle='#0003';x.lineWidth=2;x.strokeRect(X,Y,w,h)};
/* tower: tap to drop the moving block; only what rests on the one below stays */
function tower(){screen(true);txt('h2','','🏗️ '+L2('ऊँची मीनार','Tall tower'));const msg=txt('div','panel','');const [c,x]=field(420);const H=32,GOAL=10;let pile=[{x:90,w:160}],bx=0,dir=1,over=false;
 const show=()=>msg.textContent=`${L2('दबाकर ब्लॉक गिराओ','Tap to drop the block')} · ${pile.length-1}/${GOAL}`;show();say(L2('दबाकर ब्लॉक गिराओ','Tap to drop the block'));
 const drop=()=>{if(over)return;const top=pile[pile.length-1];let X=bx,w=top.w;if(Math.abs(X-top.x)<26)X=top.x;const l=Math.max(X,top.x),r=Math.min(X+w,top.x+top.w);
  if(r-l<24){beep([220]);return}pile.push({x:Math.min(l,340-Math.max(70,r-l)),w:Math.max(70,r-l)});beep([520,520+pile.length*50]);show();if(pile.length>GOAL){over=true;const m=L2('वाह! कितनी ऊँची मीनार!','Wow, what a tall tower!');msg.textContent='🎉 '+m;say(m);party();btn('go','▶ '+L2('फिर बनाओ','Build again'),()=>swap(tower))}};
 c.onpointerdown=drop;frames(c,k=>{const top=pile[pile.length-1];bx+=dir*1.7*k;if(bx<=0){bx=0;dir=1}if(bx>=340-top.w){bx=340-top.w;dir=-1}
  x.clearRect(0,0,340,420);x.fillStyle='#4cbb5a';x.fillRect(0,400,340,20);pile.forEach((p,i)=>block(x,p.x,400-(i+1)*H,p.w,H,HUES[i%HUES.length]));if(!over)block(x,bx,400-(pile.length+1)*H-14,top.w,H,HUES[pile.length%HUES.length])})}
/* building: copy the model, or build anything */
const MODELS=[['दिल|heart',['.0.0.','00000','00000','.000.','..0..']],['पेड़|tree',['.333.','33333','.333.','..7..','..7..']],['घर|house',['..0..','.000.','00000','.242.','.272.']],['रॉकेट|rocket',['..0..','.444.','.424.','.444.','1.1.1']],['मछली|fish',['.....','4.44.','44424','4.44.','.....']],['फूल|flower',['.6.6.','66266','.6.6.','..3..','.33..']],['सूरज|sun',['1.2.1','.222.','22222','.222.','1.2.1']],['सेब|apple',['..7..','.030.','00000','00000','.0.0.']],['झंडा|flag',['71111','72222','73333','7....','7....']],['नाव|boat',['..7..','..74.','..744','77777','.777.']],['छतरी|umbrella',['.555.','55555','..7..','..7..','.77..']],['तितली|butterfly',['6.7.6','66766','66766','.676.','6.7.6']]];
function buildHome(){screen(true);txt('h2','','🧱 '+L2('ब्लॉक बनाओ','Block building'));const g=el('div','grid','');btn('tile c3',`<span>👀</span><small>${L2('देखकर बनाओ','Copy the model')}</small>`,()=>go(()=>builder(true)),g);btn('tile c4',`<span>✨</span><small>${L2('मन से बनाओ','Build anything')}</small>`,()=>go(()=>builder(false)),g)}
function builder(copy){screen(true);const n=copy?5:8,m=copy?pickMonth('block',MODELS,a=>a[0]):null,msg=txt('div','panel','');
 const paint=(box,cells)=>cells.forEach(v=>{const i=el('i','','',box);if(v>=0)i.style.background=HUES[v]});
 let want=null;if(m){const [hi,en]=m[0].split('|');msg.textContent=L2('ऐसा बनाओ: '+hi,'Build this: '+en);want=m[1].join('').split('').map(ch=>ch==='.'?-1:+ch);const r=el('div','blocks small','');r.style.gridTemplateColumns=`repeat(${n},1fr)`;paint(r,want)}else msg.textContent=L2('रंग चुनो और जो चाहो बनाओ','Pick a colour and build anything');say(msg.textContent);
 const have=Array(n*n).fill(-1),board=el('div','blocks','');board.style.gridTemplateColumns=`repeat(${n},1fr)`;let col=want?want.find(v=>v>=0):0,won_=false;
 have.forEach((_,i)=>{const b=btn('','',()=>{if(won_)return;have[i]=have[i]===col?-1:col;b.style.background=have[i]<0?'':HUES[col];beep([have[i]<0?300:600]);
   if(want&&have.every((v,k)=>v===want[k])){won_=true;const s=L2('शाबाश! बिल्कुल वैसा ही बनाया!','Well done! Exactly the same!');msg.textContent='🎉 '+s;say(s);party();btn('go','▶ '+L2('अगला','Next'),()=>swap(()=>builder(true)))}},board);b.setAttribute('aria-label','block '+(i+1))});
 const pal=el('div','palette','');(want?[...new Set(want.filter(v=>v>=0))]:HUES.map((_,i)=>i)).forEach(v=>{const b=btn(v===col?'on':'','',()=>{col=v;[...pal.children].forEach(c=>c.classList.toggle('on',c===b));beep([500])},pal);b.style.background=HUES[v];b.setAttribute('aria-label','colour '+(v+1))});
 if(!want)btn('soft','🗑️ '+L2('नया बनाओ','Start again'),()=>swap(()=>builder(false)))}
/* slingshot: pull the ball back and let go */
function aim(){screen(true);txt('h2','','🎯 '+L2('निशाना लगाओ','Take aim'));const msg=txt('div','panel',L2('गेंद को पीछे खींचो और छोड़ो','Pull the ball back and let go'));say(msg.textContent);const [c,x]=field(440);
 const HOME=[170,350],G=.22;let ball=null,pull=null,round=0,done=false,balloons_=[];
 const fill=()=>{balloons_=[];const n=3+Math.min(round,3);while(balloons_.length<n){const p=[35+rnd(270),35+rnd(170),rnd(5)];if(balloons_.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>55))balloons_.push(p)}};fill();
 const speed=p=>[(HOME[0]-p[0])*.14,(HOME[1]-p[1])*.14];
 c.onpointerdown=e=>{if(!ball&&!done){pull=at(c,e);c.setPointerCapture(e.pointerId)}};
 c.onpointermove=e=>{if(!pull)return;const [px,py]=at(c,e),dx=px-HOME[0],dy=py-HOME[1],d=Math.hypot(dx,dy),k=d>85?85/d:1;pull=[HOME[0]+dx*k,HOME[1]+dy*k]};
 c.onpointerup=c.onpointercancel=()=>{if(!pull)return;const [vx,vy]=speed(pull);if(Math.hypot(vx,vy)>2){ball={x:pull[0],y:pull[1],vx,vy};beep([400,800])}pull=null};
 frames(c,k=>{if(ball){ball.x+=ball.vx*k;ball.y+=ball.vy*k;ball.vy+=G*k;if(ball.x<12||ball.x>328){ball.vx*=-1;ball.x=Math.max(12,Math.min(328,ball.x))}
    balloons_=balloons_.filter(b=>{if(Math.hypot(b[0]-ball.x,b[1]-ball.y)>36)return true;beep([880,1320]);return false});if(ball.y>460)ball=null;
    if(!balloons_.length&&!done){done=true;ball=null;const s=L2('सारे गुब्बारे फोड़ दिए!','All balloons popped!');msg.textContent='🎉 '+s;say(s);party();whenQuiet(()=>{round++;done=false;fill()},1800,()=>c.isConnected,4000)}}
  x.clearRect(0,0,340,440);x.fillStyle='#4cbb5a';x.fillRect(0,420,340,20);x.strokeStyle='#92400e';x.lineWidth=10;x.beginPath();x.moveTo(170,420);x.lineTo(170,385);x.moveTo(170,385);x.lineTo(140,345);x.moveTo(170,385);x.lineTo(200,345);x.stroke();
  x.font='52px BD3D,system-ui';x.textAlign='center';x.textBaseline='middle';balloons_.forEach(b=>{x.save();x.filter=`hue-rotate(${b[2]*70}deg)`;x.fillText('🎈',b[0],b[1]);x.restore()});
  const p=ball?[ball.x,ball.y]:pull||HOME;if(!ball){x.strokeStyle='#d81b60';x.lineWidth=5;x.beginPath();x.moveTo(140,345);x.lineTo(...p);x.lineTo(200,345);x.stroke()}
  if(pull){let [X,Y]=pull,[vx,vy]=speed(pull);x.fillStyle='#fff';for(let i=1;i<40;i++){X+=vx;Y+=vy;vy+=G;if(X<12||X>328)vx*=-1;if(i%4===0){x.beginPath();x.arc(X,Y,4,0,7);x.fill()}}}
  x.fillStyle='#ffd60a';x.beginPath();x.arc(p[0],p[1],14,0,7);x.fill();x.strokeStyle='#2b1d63';x.lineWidth=3;x.stroke()})}
function blockHome(){screen(true);const h=L2('ब्लॉक और निशाना','Blocks and aim');txt('h2','','🎯 '+h);const g=el('div','grid menu','');[['🏗️',L2('ऊँची मीनार','Tall tower'),tower],['🧱',L2('ब्लॉक बनाओ','Block building'),buildHome],['🎯',L2('निशाना लगाओ','Take aim'),aim]].forEach(([e,n,f],i)=>btn('tile c'+(i+1),`<span>${e}</span><small>${n}</small>`,()=>{say(n);go(f)},g))}
const extras0=homeExtras;homeExtras=()=>{extras0();const g=app.querySelector('.grid.menu');if(g){const n=L2('ब्लॉक और निशाना','Blocks and aim');btn('tile c0',`<span>🎯</span>${n}`,()=>{say(n);go(blockHome)},g)}};
if(!trail.length&&!timeUp())home();
