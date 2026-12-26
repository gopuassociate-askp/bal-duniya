// Order and sorting games, maze, parents' page, phone back button.
(function(){
const {el,open,say,pick,R,tile,quiz,Q,BANK}=window.BD;
function order(title,list){const w=open(title),msg=el('p','q','क्रम से छुओ: '+list[0],w),row=el('div','row','',w);let n=0;
 shuffle([...list]).forEach(v=>{const b=el('button','opt',v,row);b.style.minWidth='68px';b.onclick=()=>{if(v!==list[n]){beep([250]);return}b.style.visibility='hidden';beep([400+n*40]);n++;if(n===list.length){msg.textContent='कमाल! 🎉';win();el('button','pill','🔁 फिर से',w).onclick=()=>order(title,list)}else msg.textContent='अब: '+list[n]}})}
tile('1️⃣','गिनती क्रम',()=>order('1️⃣ गिनती क्रम',['1','2','3','4','5','6','7','8','9','10','11','12']));
tile('🔡','ABC क्रम',()=>order('🔡 ABC क्रम','ABCDEFGHIJKL'.split('')));
tile('कख','क ख ग क्रम',()=>order('क ख ग क्रम',['क','ख','ग','घ','च','छ','ज','झ','ट','ठ','ड','ढ']));
function sorting(title,left,right,a,b){const w=open(title);let score=0;(function round(){w.innerHTML='';const isLeft=Math.random()<.5,item=pick(isLeft?a:b);el('div','pic',item,w);el('p','q','यह कहाँ जाएगा?',w);const row=el('div','row','',w),msg=el('p','q','सही: '+score,w);let done=false;
 [[left,true],[right,false]].forEach(([n,v])=>el('button','opt',n,row).onclick=()=>{if(done)return;if(v===isLeft){done=true;score++;beep([600,800]);if(score%10===0)win();setTimeout(()=>msg.isConnected&&round(),500)}else{msg.textContent='फिर सोचो';beep([250])}})})()}
tile('🥗','सेहत वाला खाना',()=>sorting('🥗 सेहत वाला खाना','💪 रोज़','🎂 कभी-कभी',['🍎','🥕','🥛','🥦','🍌','🥜'],['🍭','🍩','🍟','🥤','🍫','🍕']));
tile('🌊','कौन कहाँ रहता',()=>sorting('🌊 कौन कहाँ रहता','💧 पानी','🌳 ज़मीन',['🐠','🐳','🐙','🦈','🦀','🐬'],['🐘','🐄','🦁','🐒','🐎','🐕']));
tile('🌗','दिन या रात',()=>sorting('🌗 दिन या रात','☀️ दिन','🌙 रात',['🌞','🏫','🐓','🌻','🏏'],['🌙','🦉','😴','🌌','🛌']));
tile('🗺️','भूलभुलैया',()=>{const w=open('🗺️ भूलभुलैया'),msg=el('p','q','🐭 को 🧀 तक पहुँचाओ',w),g=el('div','','',w);g.style.cssText='display:grid;grid-template-columns:repeat(7,44px);gap:2px';const N=7;
 let wall;do{wall=[...Array(49)].map((_,i)=>i!==0&&i!==48&&Math.random()<.3);var seen=new Set([0]),q=[0];while(q.length){const i=q.pop();for(const k of near(i))if(!wall[k]&&!seen.has(k)){seen.add(k);q.push(k)}}}while(!seen.has(48));
 function near(i){return [i-N,i+N,i%N?i-1:-1,i%N<N-1?i+1:-1].filter(k=>k>=0&&k<49)}
 let at=0;const cells=wall.map((_,i)=>{const c=el('button','','',g);c.style.cssText=`width:44px;height:44px;font-size:28px;padding:0;border-radius:8px;background:${wall[i]?'#00a878':'#fff'}`;c.onclick=()=>{if(at===48||wall[i]||!near(at).includes(i))return;cells[at].textContent='';at=i;c.textContent='🐭';beep([500]);if(at===48){msg.textContent='पनीर मिल गया! 🎉';win()}};return c});cells[0].textContent='🐭';cells[48].textContent='🧀';
 el('button','pill','🔁 नया रास्ता',w).onclick=()=>[...document.querySelectorAll('#home .tile')].find(t=>t.textContent.includes('भूलभुलैया')).click()});
/* parents */
const p=document.createElement('button');p.className='pill';p.textContent='👨‍👩‍👧 माता-पिता';p.style.margin='26px 0';
p.onclick=()=>{const a=6+R(4),b=6+R(4),w=open('👨‍👩‍👧 माता-पिता');el('p','q',`Grown-ups only: ${a} × ${b} = ?`,w);const row=el('div','row','',w);
 shuffle([a*b,a*b+a,a*b-b]).forEach(v=>el('button','opt',v,row).onclick=()=>{if(v!==a*b)return showHome();w.innerHTML='';
  el('p','q','For parents',w);el('p','',`Video time today: ${Math.round((data.sec||0)/60)} of ${MINS} minutes. Videos: ${data.ids.length}. Stars: ${data.stars}.`,w);
  el('p','q','Brain gym levels',w);const br=window.BD.brain;br.GAMES.forEach(n=>el('p','',`${n}: level ${br.L[n]||1}`,w));
  const ag=el('button','pill','👶 बच्चे की उम्र बदलो',w);ag.onclick=()=>{showHome();window.BDTV.ages()};
  el('p','q','Video time per day',w);const lim=el('div','row','',w);[15,30,45,60].forEach(n=>{const t=el('button','tile',`<span>⏱️</span>${n===MINS?'✓ ':''}${n} min`,lim);t.style.background=n===MINS?'#00a878':'#7b2ff7';t.onclick=()=>{MINS=n;try{localStorage.setItem('bdmin',n)}catch(e){}build();showHome()}});
  el('p','','Videos play through YouTube and may show ads. Please watch with your child and check what is shown.',w);
  el('p','','This app has no sign-up, comments or search. It stores today\'s stars and watched videos on this phone only. YouTube has its own data practices when a video plays.',w);
  el('p','','Take breaks: rest the eyes, drink water, play outside.',w)})};
home.append(p);
/* phone back button returns home */
function showHome(){const b=document.querySelector('#room .bar .pill');if(b)b.click()}
document.addEventListener('click',e=>{if(e.target.closest('#home .tile')&&!history.state)history.pushState({in:1},'')},true);
addEventListener('popstate',()=>{const home=document.getElementById('home');if(!home.hidden)return;const b=document.querySelector('#room:not([hidden]) .bar .pill')||document.querySelector('#top button');if(b)b.click()});
})();
