// Robo, the little robot friend: parent gives a task, child does it away from the screen, parent crowns the winner.
(function(){
const {el,open,say,pick,R}=window.BD;
const day=()=>new Date().toLocaleDateString('en-CA'),K='bdrobo';
let st;try{st=JSON.parse(localStorage.getItem(K))}catch(e){}st=st||{wins:0,task:null,name:''};
const save=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}};
const COL=[['#5ee7ff','#3a7bd5'],['#ffd86b','#ff7a45'],['#b8f36b','#2bb673'],['#ff9ad5','#a44cff']];
function robo(mood='happy',size=170){const [a,b]=COL[Math.floor(st.wins/5)%COL.length],id='rg'+Math.random().toString(36).slice(2),sleep=mood==='sleep';
 const eye=x=>sleep?`<path d="M${x-11} 86q11 10 22 0" stroke="#7ff6ff" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<g class="rblink"><ellipse cx="${x}" cy="86" rx="11" ry="${mood==='win'?8:13}" fill="#7ff6ff"/><circle cx="${x+3}" cy="81" r="3.5" fill="#fff"/></g>`;
 return `<svg class="robo ${mood}" viewBox="0 0 200 220" width="${size}" height="${size*1.1}" role="img" aria-label="रोबो"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
 <ellipse cx="100" cy="212" rx="52" ry="7" fill="#0005"/><path d="M100 40V18" stroke="#dfe6ff" stroke-width="6"/><circle class="rlamp" cx="100" cy="15" r="10" fill="${sleep?'#777':'#ff4f81'}"/>
 <rect x="22" y="70" width="18" height="34" rx="9" fill="${b}"/><rect x="160" y="70" width="18" height="34" rx="9" fill="${b}"/><rect x="34" y="38" width="132" height="102" rx="46" fill="url(#${id})"/><rect x="50" y="60" width="100" height="60" rx="28" fill="#14163a"/>${eye(78)}${eye(122)}
 <path d="M88 105q12 ${sleep?3:11} 24 0" stroke="#7ff6ff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="62" y="145" width="76" height="52" rx="24" fill="url(#${id})"/><circle cx="100" cy="170" r="11" fill="#fff"/><text x="100" y="175" font-size="14" text-anchor="middle">⭐</text>
 <path d="M62 156q-28 6-24 ${mood==='win'?-18:30}M138 156q28 6 24 ${mood==='win'?-18:30}" stroke="${b}" stroke-width="13" fill="none" stroke-linecap="round"/><rect x="72" y="195" width="20" height="16" rx="7" fill="${b}"/><rect x="108" y="195" width="20" height="16" rx="7" fill="${b}"/>
 ${mood==='win'?'<path d="M66 44l6-30 16 18 12-24 12 24 16-18 6 30z" fill="#ffd60a" stroke="#c98f00" stroke-width="3"/>':''}${sleep?'<text x="160" y="40" font-size="30" fill="#fff">z<tspan font-size="20" dy="-14">z</tspan></text>':''}</svg>`}
const css=document.createElement('style');css.textContent=`.robo{animation:rbob 2.6s ease-in-out infinite}.robo.sleep{animation-duration:5s}@keyframes rbob{50%{transform:translateY(-7px)}}
.rblink{transform-origin:100px 86px;animation:rbl 4s infinite}@keyframes rbl{94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}.rlamp{animation:rgl 1.4s ease-in-out infinite}@keyframes rgl{50%{opacity:.4}}
#robohome{width:100%;background:none;text-align:center;font-size:20px;font-weight:800}@media print{body>*:not(#chart){display:none!important}#chart{display:block!important;color:#000;background:#fff;text-align:center}body{overflow:visible;background:#fff}}#chart{display:none}`;document.head.append(css);
// [picture, task, needs, needs-nothing]
const T=[['🎨','अपने घर का चित्र बनाओ','📄 ✏️',0],['🐘','अपना पसंदीदा जानवर बनाओ','📄 🖍️',0],['🐢','आटे या मिट्टी से कछुआ बनाओ','🫓',0],['⛵','कागज़ की नाव बनाओ','📄',0],['🧦','सारे मोज़ों की जोड़ी बनाओ','🧦',0],['🪴','पौधे को पानी दो और उसे ध्यान से देखो','💧',0],['🗼','घर की चीज़ों से ऊँची मीनार बनाओ','🥤 📚',0],
['💃','अपना नया डांस बनाओ और दिखाओ','✋',1],['🗣️','घर वालों को एक कहानी बनाकर सुनाओ','✋',1],['🔎','घर में पाँच लाल चीज़ें ढूँढो','✋',1],['🤸','दस बार कूदो, फिर एक पैर पर खड़े रहो','✋',1],['🤗','किसी की एक काम में मदद करो','✋',1]];
let noStuff=false;
function room(){const w=open('🤖 रोबो');if(st.task)return doing(w);el('div','',robo(),w);el('p','q','कोई काम चुनो, करो और दिखाओ!',w);
 el('button','pill',(noStuff?'✓ ':'')+'✋ बिना सामान',w).onclick=()=>{noStuff=!noStuff;room()};
 const g=el('div','tiles','',w);g.style.width='100%';T.filter(t=>!noStuff||t[3]).forEach(([e,n,m])=>{const b=el('button','tile',`<span>${e}</span><small>${n}</small><br>${m}`,g);b.style.background=['#ff2e63','#1e88ff','#00a878','#ff6a00'][T.findIndex(t=>t[1]===n)%4];b.onclick=()=>give(e,n,10)});
 el('button','pill','👨‍👩‍👧 मम्मी-पापा काम दें',w).onclick=()=>gate(parentTask)}
function gate(then){const w=open('👨‍👩‍👧 माता-पिता'),a=6+R(4),b=6+R(4);el('p','q',`Grown-ups only: ${a} × ${b} = ?`,w);const row=el('div','row','',w);[a*b,a*b+a,a*b-b].sort(()=>Math.random()-.5).forEach(v=>el('button','opt',v,row).onclick=()=>v===a*b?then():room())}
function parentTask(){const w=open('📝 अपना काम दें');el('p','q','What should your child do? Type or speak with your keyboard mic.',w);const i=el('textarea','','',w);i.rows=3;i.placeholder='जैसे: अपनी दादी के लिए एक कार्ड बनाओ';i.style.cssText='width:100%;font-size:20px;padding:10px;border-radius:14px';
 const row=el('div','row','',w);[10,15].forEach(m=>el('button','pill',`▶ Give task, ${m} min`,row).onclick=()=>{const v=i.value.trim();if(v)give('⭐',v,m)})}
function give(e,n,m){st.task={e,n,m,end:0};save();room()}
function doing(w){const t=st.task;el('div','',robo('happy',120),w);el('div','pic',t.e,w);el('p','q',t.n,w).textContent=t.n;el('button','pill','🔊 सुनो',w).onclick=()=>say(t.n);
 const clock=el('p','q','',w);let id;const tick=()=>{if(!clock.isConnected)return clearInterval(id);const s=t.end?Math.max(0,Math.round((t.end-Date.now())/1000)):t.m*60;clock.textContent=`⏳ ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;if(t.end&&!s){clearInterval(id);clock.textContent='⏰ समय पूरा! दिखाओ।';say('समय पूरा। अब दिखाओ।')}};
 if(!t.end)el('button','pill','▶ शुरू करो',w).onclick=e=>{t.end=Date.now()+t.m*60000;save();say(t.n);e.target.remove()};tick();id=setInterval(tick,1000);
 el('button','opt','🙋 हो गया! दिखाता/दिखाती हूँ',w).onclick=()=>gate(judge);el('button','pill','✖ दूसरा काम',w).onclick=()=>{st.task=null;save();room()}}
function judge(){const w=open('👀 देखिए');el('p','q','Look at what your child made or did.',w);el('p','q',st.task.n,w).textContent=st.task.n;
 el('button','opt','👏 शाबाश, विजेता!',w).onclick=winner;el('button','pill','🔁 थोड़ा और',w).onclick=()=>{st.task.end=0;save();room()}}
function winner(){const done=st.task.n;st.task=null;st.wins++;save();const w=open('🏆 विजेता');el('div','',robo('win',200),w);el('p','q','वाह! तुम विजेता हो! 🏆',w);el('p','q',`कुल जीत: ${st.wins}${st.wins%5?'':' · रोबो को नया रंग मिला!'}`,w);say('वाह! तुम विजेता हो!');win();
 el('button','pill','📜 प्रमाणपत्र भेजें',w).onclick=()=>gate(()=>cert(done));el('button','pill','🖨️ 10 सितारों का चार्ट',w).onclick=chart}
function cert(done){const w=open('📜 प्रमाणपत्र'),n=el('input','','',w);n.placeholder="Child's name";n.value=st.name;n.style.cssText='font-size:20px;padding:10px;border-radius:14px;width:100%';
 const c=el('canvas','','',w);c.width=800;c.height=600;c.style.width='100%';const x=c.getContext('2d');
 const draw=()=>{st.name=n.value;save();x.fillStyle='#2b1466';x.fillRect(0,0,800,600);x.strokeStyle='#ffd60a';x.lineWidth=14;x.strokeRect(22,22,756,556);x.textAlign='center';x.fillStyle='#fff';x.font='90px BD3D,system-ui';x.fillText('🏆 🤖',400,150);x.font='bold 56px BD3D,system-ui';x.fillText(n.value||'Winner',400,260);x.font='34px BD3D,system-ui';x.fillText('आज के विजेता!',400,330);x.font='28px BD3D,system-ui';x.fillText(done.slice(0,48),400,400,700);x.fillStyle='#ffd60a';x.fillText('⭐ बाल दुनिया ⭐',400,520)};draw();n.oninput=draw;
 el('button','opt','📤 Share',w).onclick=()=>c.toBlob(b=>{const f=new File([b],'winner.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='winner.png';a.click()}})}
function chart(){let c=document.getElementById('chart');c&&c.remove();c=el('div','','',document.body);c.id='chart';el('h1','','🤖 बाल दुनिया: 10 सितारों का क्लब',c);el('p','','हर जीत पर एक सितारा रंगो। दस सितारे = घर का इनाम!',c);el('div','','☆ ☆ ☆ ☆ ☆<br>☆ ☆ ☆ ☆ ☆',c).style.fontSize='64px';window.print()}
function sleepScreen(box,btn){box.innerHTML=robo('sleep',190)+'<h2>रोबो को नींद आ गई…<br>कल फिर मिलेंगे।</h2>';say('रोबो को नींद आ गई। कल फिर मिलेंगे। अब एक काम करो।');btn('✋','एक काम करो',()=>{box.remove();room()},box)}
function offer(box,again){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0;z-index:4;background:#1d1040;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px';
 const t=pick(T);d.innerHTML=robo('happy',110)+`<div style="font-size:60px">${t[0]}</div><h2></h2><div id="rrow" style="display:flex;gap:14px"></div>`;d.querySelector('h2').textContent=t[1];box.append(d);say('चलो, अब ये करो। '+t[1]);
 const row=d.querySelector('#rrow'),b=(x,l,f)=>{const k=document.createElement('button');k.textContent=x;k.setAttribute('aria-label',l);k.onclick=f;row.append(k)};
 b('✋','करूँगा',()=>{box.remove();st.task={e:t[0],n:t[1],m:10,end:0};save();room()});b('▶️','और देखो',()=>{d.remove();again()})}
window.ROBOT={sleep:sleepScreen,offer,room};
const home=document.getElementById('home'),h=document.createElement('button');h.id='robohome';h.innerHTML=robo('happy',130)+'<br>रोबो के साथ करो';h.onclick=room;const h1=home.querySelector('h1');h1?h1.after(h):home.prepend(h);
})();
