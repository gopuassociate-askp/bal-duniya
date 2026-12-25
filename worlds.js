// The worlds besides reels: games, puzzles, stories, drawing, music. No video files needed.
(function(){
const home=document.createElement('div');home.id='home';const room=document.createElement('div');room.id='room';room.hidden=true;document.body.append(home,room);
const css=document.createElement('style');css.textContent=`
#home,#room{position:fixed;inset:0;z-index:10;overflow-y:auto;padding:14px;text-align:center;background:linear-gradient(170deg,#2b1466,#7b2ff7 55%,#ff2e63)}
#home[hidden],#room[hidden]{display:none}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:520px;margin:auto}
.tile{min-height:112px;border-radius:26px;font-weight:800;font-size:20px;box-shadow:0 6px 0 #0004;color:#fff}.tile span{display:block;font-size:46px}
.bar{display:flex;justify-content:space-between;gap:8px;max-width:520px;margin:auto}.pill{padding:10px 18px;border-radius:30px;background:#ffd60a;color:#222;font-weight:800}
.wrap{max-width:520px;margin:14px auto;display:flex;flex-direction:column;gap:14px;align-items:center}
.opt{font-size:30px;font-weight:800;min-width:96px;min-height:80px;padding:8px 14px;border-radius:22px;background:#ffffff2e}
.q{font-size:26px;font-weight:800;margin:0}.pic{font-size:84px;line-height:1.2;max-width:100%;word-break:break-all}
.keys{display:flex;gap:5px;width:100%;height:240px}.keys button{flex:1;border-radius:0 0 16px 16px;font-size:18px;font-weight:800;color:#222}
canvas{background:#fff;border-radius:20px;touch-action:none;width:100%}
.dot{width:40px;height:40px;border-radius:50%;border:3px solid #fff}`;document.head.append(css);
const el=(tag,cls,html,parent)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(html!=null)x.innerHTML=html;if(parent)parent.append(x);return x};
const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)];
function say(t,lang){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=lang||'hi-IN';u.rate=.9;u.pitch=1.2;speechSynthesis.speak(u)}catch(e){}}
function hush(){try{speechSynthesis.cancel()}catch(e){}}
function open(title){hush();stop();home.hidden=true;room.hidden=false;room.innerHTML='';const bar=el('div','bar','',room);el('button','pill','🏠 घर',bar).onclick=showHome;el('b','',title,bar).style.fontSize='22px';el('span','','',bar).style.width='70px';return el('div','wrap','',room)}
function showHome(){hush();stop();room.hidden=true;room.innerHTML='';home.hidden=false}

/* puzzles: endless, some made on the spot */
const Q=(q,o,pic)=>({q,o,pic}); // first option is the right one
const BANK={
 '🧩 पहेली':[Q('मेरे दाँत हैं पर मैं खाती नहीं',['कंघी','मगर','सेब'],'🤔'),Q('सुइयाँ हैं पर सिलती नहीं',['घड़ी','दर्ज़ी','किताब'],'🤔'),Q('जितना निकालो उतना बड़ा होता हूँ',['गड्ढा','पेड़','गुब्बारा'],'🤔'),Q('हरा घर, लाल कमरा, काले बच्चे',['तरबूज़','आम','केला'],'🤔'),Q('बिना पैर चलती हूँ, बिना मुँह कल कल करती हूँ',['नदी','रेलगाड़ी','बकरी'],'🤔'),Q('रात को आता हूँ, दिन में छिप जाता हूँ',['चाँद','सूरज','कौआ'],'🤔')],
 '🐘 जानवर':[Q('"म्याऊँ" कौन बोलता है?',['🐱','🐶','🐮'],'🔊'),Q('सबसे लंबी गर्दन किसकी?',['🦒','🐘','🐒'],'❓'),Q('पानी में कौन रहता है?',['🐠','🐓','🐐'],'🌊'),Q('शहद कौन बनाता है?',['🐝','🦋','🐜'],'🍯'),Q('सूंड किसकी होती है?',['🐘','🦁','🐎'],'❓'),Q('"कुकड़ू कूँ" कौन करता है?',['🐓','🦆','🦉'],'🌅')],
 '🔬 विज्ञान':[Q('पौधे को क्या चाहिए?',['धूप और पानी','टीवी','खिलौने'],'🌱'),Q('पानी बर्फ़ कब बनता है?',['0°C','50°C','100°C'],'🧊'),Q('सूरज क्या है?',['तारा','ग्रह','चाँद'],'☀️'),Q('हम किससे साँस लेते हैं?',['नाक','कान','घुटना'],'🌬️'),Q('किस ग्रह पर हम रहते हैं?',['पृथ्वी','मंगल','शनि'],'🌍')],
 '🌏 देश दुनिया':[Q('भारत की राजधानी?',['नई दिल्ली','मुंबई','भोपाल'],'🇮🇳'),Q('मध्य प्रदेश की राजधानी?',['भोपाल','इंदौर','जबलपुर'],'🗺️'),Q('राष्ट्रीय पक्षी कौन?',['मोर','तोता','कबूतर'],'🦚'),Q('राष्ट्रीय पशु कौन?',['बाघ','हाथी','घोड़ा'],'🐅'),Q('जबलपुर के पास कौन सी नदी है?',['नर्मदा','गंगा','यमुना'],'🏞️')],
 '➕ गणित':()=>{const a=1+R(9),b=1+R(9),s=a+b;return Q(`${a} + ${b} = ?`,[s,s+1,s-1],'🔢')},
 '🍎 गिनती':()=>{const n=2+R(8),f=pick(['🍎','🐠','🦋','🚗','🍭','⭐']);return Q('कितने हैं?',[n,n+1,n-1],f.repeat(n))},
 '🔍 अलग कौन':()=>{const g=shuffle([['🍎','🍌','🍇','🥭'],['🐶','🐱','🐮','🐘'],['🚗','🚌','✈️','🚂'],['🎸','🥁','🎺','🎻']]);const odd=pick(g[1]);return Q('अलग कौन है?',[odd,...shuffle(g[0]).slice(0,3)],'🧐')}
};
function quiz(name){const w=open(name);let last=-1;
 (function ask(){w.innerHTML='';const src=BANK[name];let c;if(typeof src==='function')c=src();else{let i;do i=R(src.length);while(i===last);last=i;c=src[i]}
  el('p','q',c.q,w);el('div','pic',c.pic,w);el('button','pill','🔊 सुनो',w).onclick=()=>say(c.q);const row=el('div','row','',w),msg=el('p','q','',w);let done=false;
  shuffle(c.o).forEach(t=>el('button','opt',t,row).onclick=()=>{if(done)return;if(t===c.o[0]){done=true;msg.textContent='शाबाश! 🎉';win();setTimeout(()=>{if(msg.isConnected)ask()},1400)}else{msg.textContent='फिर सोचो 🙂';beep([300,220])}})})()}

/* games */
function memory(){const w=open('🃏 याद रखो'),set=shuffle(['🦁','🐘','🦋','🐠','🚀','🦖','🍉','🌈','🐼','🚁']).slice(0,6);let up=[],left=6;const row=el('div','row','',w),msg=el('p','q','',w);
 shuffle([...set,...set]).forEach(t=>{const b=el('button','opt','❔',row);b.onclick=()=>{if(up.length>1||b.textContent!=='❔')return;b.textContent=t;beep([520]);up.push(b);if(up.length<2)return;
  if(up[0].textContent===up[1].textContent){up=[];if(!--left){msg.textContent='कमाल! 🎉';win();el('button','pill','फिर खेलें',w).onclick=memory}}else setTimeout(()=>{up.forEach(x=>x.textContent='❔');up=[]},800)}})}
function game(name,i){const w=open(name);(function again(){w.innerHTML='';const box=el('div','wrap','',w);GAMES[i](box);el('button','pill','🔁 फिर से',w).onclick=again})()}
function mole(){const w=open('🐹 पकड़ो!'),msg=el('p','q','0 पकड़े',w),row=el('div','row','',w);row.style.maxWidth='340px';let n=0,at=-1;const holes=[...Array(9)].map((_,i)=>{const b=el('button','opt','🕳️',row);b.onclick=()=>{if(i!==at)return;at=-1;b.textContent='💥';beep([800]);msg.textContent=(++n)+' पकड़े';if(n%10===0)win()};return b});
 const t=setInterval(()=>{if(!msg.isConnected)return clearInterval(t);if(at>=0)holes[at].textContent='🕳️';holes.forEach(h=>{if(h.textContent==='💥')h.textContent='🕳️'});at=R(9);holes[at].textContent='🐹'},900)}

/* stories (retold short folk tales), read aloud */
const STORIES=[
 ['🐢','कछुआ और खरगोश',['खरगोश को अपनी तेज़ चाल पर बहुत घमंड था।','उसने धीमे कछुए से दौड़ लगाई और आगे निकलकर सो गया।','कछुआ बिना रुके चलता रहा और जीत गया!','सीख: लगातार कोशिश करने वाला जीतता है।']],
 ['🐦‍⬛','प्यासा कौआ',['एक कौआ बहुत प्यासा था।','घड़े में पानी बहुत नीचे था।','उसने एक-एक कंकड़ डाला और पानी ऊपर आ गया।','सीख: सोचने से रास्ता मिलता है।']],
 ['🦁','शेर और चूहा',['सोते शेर पर एक चूहा चढ़ गया।','शेर ने उसे पकड़ा, पर दया करके छोड़ दिया।','बाद में शेर जाल में फँसा तो चूहे ने जाल काट दिया।','सीख: छोटा दोस्त भी बड़ा काम आता है।']],
 ['🐒','बंदर और मगरमच्छ',['बंदर रोज़ मगरमच्छ को मीठे जामुन देता था।','मगरमच्छ उसे धोखे से नदी के बीच ले गया।','बंदर बोला, मेरा कलेजा तो पेड़ पर रखा है!','किनारे आते ही वह पेड़ पर चढ़ गया।','सीख: मुश्किल में दिमाग से काम लो।']],
 ['🐰','शेर और चतुर खरगोश',['जंगल का शेर रोज़ एक जानवर माँगता था।','खरगोश उसे एक कुएँ पर ले गया।','शेर ने पानी में अपनी परछाईं देखी और गुस्से में कूद पड़ा।','सीख: बुद्धि ताकत से बड़ी है।']],
 ['🕊️','कबूतर और जाल',['कई कबूतर शिकारी के जाल में फँस गए।','सब एक साथ उड़े और जाल लेकर निकल गए।','उनके दोस्त चूहे ने जाल काट दिया।','सीख: एकता में बल है।']]
];
function stories(){const w=open('📚 कहानियाँ'),g=el('div','tiles','',w);g.style.width='100%';STORIES.forEach((s,i)=>{const b=el('button','tile',`<span>${s[0]}</span>${s[1]}`,g);b.style.background=COLORS[i%5];b.onclick=()=>read(s,0)})}
function read(s,p){const w=open(s[1]);el('div','pic',s[0],w);el('p','q',s[2][p],w);say(s[2][p]);el('button','opt','🔊',w).onclick=()=>say(s[2][p]);
 el('button','pill',p+1<s[2].length?'आगे ▶':'और कहानियाँ',w).onclick=()=>{if(p+1<s[2].length)read(s,p+1);else{win();stories()}}}

/* drawing */
function draw(){const w=open('🎨 चित्रकारी'),c=el('canvas','','',w);c.width=600;c.height=660;const x=c.getContext('2d');x.lineCap='round';let color='#ff2e63',stamp='',down=false;
 const pos=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*660/r.height]};
 c.onpointerdown=e=>{const[a,b]=pos(e);if(stamp){x.font='80px sans-serif';x.textAlign='center';x.fillText(stamp,a,b+28);beep([660]);return}down=true;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(a,b)};
 c.onpointermove=e=>{if(!down)return;x.strokeStyle=color;x.lineWidth=color==='#fff'?44:16;x.lineTo(...pos(e));x.stroke()};c.onpointerup=c.onpointercancel=()=>down=false;
 const row=el('div','row','',w);['#ff2e63','#ff6a00','#ffd60a','#00a878','#1e88ff','#7b2ff7','#222','#fff'].forEach(k=>{const b=el('button','dot','',row);b.style.background=k;b.onclick=()=>{color=k;stamp=''}});
 const r2=el('div','row','',w);['⭐','🌸','🦋','🚗','🐠','🌳'].forEach(s=>el('button','pill',s,r2).onclick=()=>stamp=s);el('button','pill','🗑️ साफ़',r2).onclick=()=>x.clearRect(0,0,600,660)}

/* music */
function music(){const w=open('🎹 संगीत'),k=el('div','keys','',w);[['सा',262],['रे',294],['ग',330],['म',349],['प',392],['ध',440],['नि',494],['सां',523]].forEach(([n,f],i)=>{const b=el('button','',n,k);b.style.background=['#ff595e','#ff924c','#ffca3a','#c5ca30','#8ac926','#36a3eb','#8e6cf0','#ff70a6'][i];b.onpointerdown=()=>beep([f])});
 const row=el('div','row','',w);[['🥁',90],['🔔',1200],['🐸',180],['🐦',1600],['🚂',130]].forEach(([e,f])=>el('button','opt',e,row).onpointerdown=()=>beep([f,f*1.02]))}

/* home */
const g=()=>el('div','tiles','',home);
el('h1','','🌈 बाल दुनिया',home);const t=g();
const TILES=[['🎬','रील्स',()=>{hush();home.hidden=true;started=true;settle()}],['📚','कहानियाँ',stories],['🎨','चित्रकारी',draw],['🎹','संगीत',music],
 ['🃏','याद रखो',memory],['🐹','पकड़ो!',mole],['🎁','डिब्बा खोलो',()=>game('🎁 डिब्बा खोलो',0)],['🎈','गुब्बारे',()=>game('🎈 गुब्बारे',1)],
 ...Object.keys(BANK).map(k=>[k.split(' ')[0],k.slice(k.indexOf(' ')+1),()=>quiz(k)])];
TILES.forEach(([e,n,f],i)=>{const b=el('button','tile',`<span>${e}</span>${n}`,t);b.style.background=COLORS[i%5];b.onclick=()=>{beep([660]);f()}});
window.BD={el,open,say,pick,R,quiz,Q,BANK,STORIES,tile:(e,n,f)=>{const b=el('button','tile',`<span>${e}</span>${n}`,t);b.style.background=COLORS[t.children.length%5];b.onclick=()=>{beep([660]);f()}}};
const nav=el('button','','🏠');nav.onclick=showHome;top_.prepend(nav);
})();
