// Brain gym: each game has levels that rise with success and ease after two misses. Saved on the phone.
(function(){
const {el,open,say,pick,R,tile}=window.BD,home=document.getElementById('home');
let L={};try{L=JSON.parse(localStorage.getItem('bdbrain'))||{}}catch(e){}
const save=()=>{try{localStorage.setItem('bdbrain',JSON.stringify(L))}catch(e){}};
const GAMES=[];
function game(e,name,run){GAMES.push(name);const start=()=>{const w=open(e+' '+name);let miss=0;(function round(){if(!w.isConnected)return;w.innerHTML='';const lv=L[name]||1;el('p','q','स्तर '+lv,w);const msg=el('p','q','');
  const done=ok=>{if(ok){miss=0;L[name]=Math.min(20,lv+1);save();msg.textContent='बढ़िया! 🎉';win();setTimeout(()=>msg.isConnected&&round(),1300)}else{if(++miss>=2){miss=0;L[name]=Math.max(1,lv-1);save()}msg.textContent='कोई बात नहीं, फिर करो';beep([250]);setTimeout(()=>msg.isConnected&&round(),1700)}};
  run(w,lv,done);w.append(msg)})()};tile(e,name,start)}
const opts=(w,list,right,done,fmt)=>{const row=el('div','row','',w);let used=false;shuffle([...list]).forEach(v=>el('button','opt',fmt?fmt(v):v,row).onclick=()=>{if(used)return;used=true;done(v===right)})};
/* working memory */
game('🧠','अंक याद',(w,lv,done)=>{const n=Math.min(9,2+Math.ceil(lv/2)),seq=[...Array(n)].map(()=>R(10)).join(''),show=el('div','pic',seq,w);let typed='';
 setTimeout(()=>{if(!show.isConnected)return;show.textContent='❓';const row=el('div','row','',w);row.style.maxWidth='340px';let used=false;for(let d=0;d<10;d++)el('button','opt',d,row).onclick=()=>{if(used)return;typed+=d;show.textContent=typed;if(typed.length===n){used=true;done(typed===seq)}}},900+n*550)});
/* spatial memory */
game('🟨','जगह याद',(w,lv,done)=>{const size=lv>6?5:4,k=Math.min(size*size-5,2+Math.ceil(lv/2)),set=new Set();while(set.size<k)set.add(R(size*size));const g=el('div','','',w);g.style.cssText=`display:grid;grid-template-columns:repeat(${size},56px);gap:6px`;let can=false,got=0,over=false;
 const cells=[...Array(size*size)].map((_,i)=>{const b=el('button','',null,g);b.style.cssText='height:56px;border-radius:12px;background:'+(set.has(i)?'#ffd60a':'#ffffff30');b.onclick=()=>{if(!can||over||b.dataset.on)return;if(!set.has(i)){over=true;b.style.background='#e53935';return done(false)}b.dataset.on=1;b.style.background='#ffd60a';beep([500+got*60]);if(++got===k){over=true;done(true)}};return b});
 setTimeout(()=>{cells.forEach(c=>c.style.background='#ffffff30');can=true},1200+k*250)});
/* attention: name the ink colour */
game('🎯','ध्यान लगाओ',(w,lv,done)=>{const C=[['लाल','#ff5252'],['पीला','#ffd60a'],['हरा','#69f0ae'],['नीला','#40c4ff']],word=pick(C),ink=lv>2?pick(C.filter(c=>c!==word)):word;el('p','q','शब्द नहीं, रंग बताओ',w);el('div','pic',word[0],w).style.color=ink[1];opts(w,C.map(c=>c[0]),ink[0],done)});
/* reasoning: pattern grid */
game('🔷','पैटर्न',(w,lv,done)=>{const S=shuffle(['🔴','🟦','⭐','🔺','💚','🌙']).slice(0,3),step=lv>4?2:1,len=5+Math.min(3,lv>>2),unit=lv>8?[0,0,1,2]:lv>2?[0,1,2]:[0,1];const seq=[...Array(len+1)].map((_,i)=>S[unit[(i*(unit.length===2?1:step))%unit.length]]);el('p','q','आगे क्या आएगा?',w);el('div','pic',seq.slice(0,len).join('')+'❓',w).style.fontSize='38px';opts(w,S,seq[len],done)});
/* mental maths */
game('⚡','दिमागी गणित',(w,lv,done)=>{const m=5+lv*3,a=1+R(m),b=1+R(m),op=lv<4?'+':lv<8?pick(['+','−']):pick(['+','−','×']);let x=a,y=b;if(op==='−'&&y>x)[x,y]=[y,x];if(op==='×'){x=2+R(Math.min(12,lv));y=2+R(9)}const r=op==='+'?x+y:op==='−'?x-y:x*y;el('div','pic',`${x} ${op} ${y}`,w).style.fontSize='52px';opts(w,[r,r+1+R(3),r+10],r,done)});
/* coding: give the robot its steps */
game('🤖','कोडिंग रोबोट',(w,lv,done)=>{const N=5,walls=new Set();let at=0,goal,path;
 const moves={'⬆️':-N,'⬇️':N,'⬅️':-1,'➡️':1},ok=(i,d)=>{const k=i+d;return k>=0&&k<25&&!(d===1&&i%N===4)&&!(d===-1&&i%N===0)&&!walls.has(k)};
 while(walls.size<Math.min(7,lv>>1))walls.add(1+R(24));
 const dist={0:0},q=[0];while(q.length){const i=q.shift();Object.values(moves).forEach(d=>{const k=i+d;if(ok(i,d)&&dist[k]===undefined){dist[k]=dist[i]+1;q.push(k)}})}
 const want=Math.min(8,1+Math.ceil(lv/2)),cand=Object.keys(dist).map(Number).filter(k=>k>0).sort((a,b)=>Math.abs(dist[a]-want)-Math.abs(dist[b]-want));goal=cand[0]??1;walls.delete(goal);
 el('p','','रोबोट को तारे तक के कदम बताओ, फिर चलाओ',w);const g=el('div','','',w);g.style.cssText='display:grid;grid-template-columns:repeat(5,52px);gap:4px';
 const cells=[...Array(25)].map((_,i)=>el('div','',walls.has(i)?'🧱':i===goal?'⭐':i===0?'🤖':'',g));cells.forEach(c=>c.style.cssText='height:52px;background:#ffffff26;border-radius:10px;font-size:30px;line-height:52px');
 const prog=el('div','q','…',w),row=el('div','row','',w);let steps=[],running=false;Object.keys(moves).forEach(m=>el('button','opt',m,row).onclick=()=>{if(!running&&steps.length<14){steps.push(m);prog.textContent=steps.join('')}});
 const r2=el('div','row','',w);el('button','pill','⌫ हटाओ',r2).onclick=()=>{if(!running){steps.pop();prog.textContent=steps.join('')||'…'}};
 el('button','pill','▶ चलाओ',r2).onclick=()=>{if(running||!steps.length)return;running=true;let i=0;(function go(){if(!g.isConnected)return;if(at===goal)return done(true);const d=moves[steps[i++]];if(d===undefined||!ok(at,d))return done(false);cells[at].textContent='';at+=d;cells[at].textContent='🤖';beep([500]);setTimeout(go,420)})()}});
/* logic: little sudoku */
game('🔢','सुडोकू',(w,lv,done)=>{const F=shuffle(['🍎','🍌','🍇','🥭']),base=[0,1,2,3,2,3,0,1,1,0,3,2,3,2,1,0],sol=base.map(i=>F[i]),holes=new Set(),k=Math.min(10,2+Math.ceil(lv/2));while(holes.size<k)holes.add(R(16));const cur=sol.map((v,i)=>holes.has(i)?'':v);let over=false;
 el('p','','हर पंक्ति, खाने और डिब्बे में चारों फल एक-एक बार',w);const g=el('div','','',w);g.style.cssText='display:grid;grid-template-columns:repeat(4,64px);gap:4px';
 cur.forEach((v,i)=>{const b=el('button','',v,g);b.style.cssText=`height:64px;font-size:34px;border-radius:10px;background:${((i%4>1)^(i>7))?'#ffffff45':'#ffffff22'}`;if(holes.has(i))b.onclick=()=>{if(over)return;cur[i]=F[(F.indexOf(cur[i])+1)%4];b.textContent=cur[i];if(cur.every(x=>x)){const lines=[];for(let a=0;a<4;a++){lines.push([0,1,2,3].map(j=>a*4+j),[0,1,2,3].map(j=>j*4+a));const s=[0,2,8,10][a];lines.push([s,s+1,s+4,s+5])}if(lines.every(l=>new Set(l.map(j=>cur[j])).size===4)){over=true;done(true)}}}})});
/* planning: tower */
game('🗼','मीनार',(w,lv,done)=>{const n=Math.min(5,2+((lv-1)>>2)),P=[[...Array(n)].map((_,i)=>n-i),[],[]];let from=-1,over=false;el('p','','पूरी मीनार तीसरी जगह पहुँचाओ। बड़ा छल्ला छोटे पर नहीं।',w);const g=el('div','row','',w);
 (function paint(){g.innerHTML='';P.forEach((p,i)=>{const b=el('button','','',g);b.style.cssText=`width:104px;height:200px;border-radius:14px;display:flex;flex-direction:column-reverse;align-items:center;gap:3px;padding:6px;background:${i===from?'#ffd60a55':'#ffffff22'}`;p.forEach(s=>{const d=el('span','','',b);d.style.cssText=`width:${20+s*14}px;height:24px;border-radius:12px;background:${['#ff5252','#ffd60a','#69f0ae','#40c4ff','#ff80ab'][s-1]}`});
  b.onclick=()=>{if(over)return;if(from<0){if(p.length)from=i}else{const a=P[from];if(from!==i&&(!p.length||p[p.length-1]>a[a.length-1])){p.push(a.pop());beep([500])}from=-1}paint();if(P[2].length===n&&!over){over=true;done(true)}}})})()});
/* daily workout and report */
const b=document.createElement('button');b.className='pill';b.style.cssText='font-size:22px;padding:14px 26px;margin:12px 6px 0;background:#69f0ae';b.textContent='🏋️ आज की दिमागी कसरत';
b.onclick=()=>{const d=Math.floor((Date.now()+19800000)/864e5),names=[0,1,2].map(i=>GAMES[(d+i*3)%GAMES.length]),w=open('🏋️ आज की कसरत');el('p','q','आज के तीन खेल',w);names.forEach(n=>el('button','pill',`${n} · स्तर ${L[n]||1}`,w).onclick=()=>[...home.querySelectorAll('.tile')].find(t=>t.textContent.endsWith(n)).click())};
home.querySelector('h1').after(b);
window.BD.brain={GAMES,L};
})();
