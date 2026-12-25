// World tour, letter tracing, play-along tunes, pizza, aquarium, snakes and ladders, flags quiz.
(function(){
const {el,open,say,pick,R,tile,quiz,Q,BANK,STORIES}=window.BD;
const COUNTRIES=[['🇮🇳','भारत','ताज महल यहीं है।','नमस्ते','hi-IN'],['🇯🇵','जापान','बुलेट ट्रेन और चेरी के फूल।','こんにちは','ja-JP'],['🇨🇳','चीन','लंबी महान दीवार और पांडा।','你好','zh-CN'],['🇫🇷','फ़्रांस','एफ़िल टावर यहाँ है।','Bonjour','fr-FR'],['🇪🇬','मिस्र','बड़े-बड़े पिरामिड।','مرحبا','ar-EG'],['🇺🇸','अमेरिका','स्टैच्यू ऑफ़ लिबर्टी।','Hello','en-US'],['🇧🇷','ब्राज़ील','अमेज़न का घना जंगल।','Olá','pt-BR'],['🇦🇺','ऑस्ट्रेलिया','कंगारू और कोआला।','G’day','en-AU'],['🇷🇺','रूस','सबसे बड़ा देश।','Привет','ru-RU'],['🇮🇹','इटली','पिज़्ज़ा और झुकी मीनार।','Ciao','it-IT'],['🇪🇸','स्पेन','नाच और संतरे।','Hola','es-ES'],['🇰🇪','केन्या','शेर और जिराफ़ का देश।','Jambo','sw-KE'],['🇰🇷','कोरिया','बेबी शार्क वाला देश।','안녕하세요','ko-KR'],['🇩🇪','जर्मनी','परी कथाओं के किले।','Hallo','de-DE']];
tile('✈️','दुनिया की सैर',()=>{const w=open('✈️ दुनिया की सैर'),out=el('p','q','देश चुनो, उड़ चलें!',w),hello=el('div','pic','🌍',w),row=el('div','row','',w);
 COUNTRIES.forEach(([f,n,fact,hi,lang])=>el('button','opt',`${f}<br><small style="font-size:15px">${n}</small>`,row).onclick=()=>{out.textContent=`${n}: ${fact}`;hello.textContent=hi;hello.style.fontSize='48px';say(hi,lang);setTimeout(()=>{if(out.isConnected){const u=new SpeechSynthesisUtterance(`${n}। ${fact}`);u.lang='hi-IN';speechSynthesis.speak(u)}},900);w.parentNode.scrollTop=0})});
const flags=()=>{const s=shuffle([...COUNTRIES]).slice(0,3);return Q(`${s[0][1]} का झंडा कौन सा?`,s.map(c=>c[0]),'🏳️')};
BANK['🚩 झंडे पहचानो']=flags;tile('🚩','झंडे पहचानो',()=>quiz('🚩 झंडे पहचानो'));
tile('✍️','लिखना सीखो',()=>{const w=open('✍️ लिखना सीखो'),list=[...'अआइईउऊएओकखगघचछजटडतथदनपबमयरलवसह1234567890ABCDEFGHIJ'];let n=0;const c=el('canvas','','',w);c.width=600;c.height=600;const x=c.getContext('2d');let down=false;
 function base(){x.fillStyle='#fff';x.fillRect(0,0,600,600);x.fillStyle='#d9d2f0';x.font='bold 420px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(list[n%list.length],300,320)}
 const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height]};
 c.onpointerdown=e=>{down=true;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...pos(e))};c.onpointermove=e=>{if(!down)return;x.strokeStyle='#ff2e63';x.lineWidth=34;x.lineCap='round';x.lineTo(...pos(e));x.stroke()};c.onpointerup=c.onpointercancel=()=>down=false;
 const row=el('div','row','',w);el('button','pill','🗑️ साफ़',row).onclick=base;el('button','pill','🔊',row).onclick=()=>say(list[n%list.length]);el('button','pill','अगला ▶',row).onclick=()=>{n++;win();base();say(list[n%list.length])};base()});
/* follow the light and play a tune */
const F=[262,294,330,349,392,440,494],N=['सा','रे','ग','म','प','ध','नि'],COL=['#ff595e','#ff924c','#ffca3a','#c5ca30','#8ac926','#36a3eb','#8e6cf0'];
const TUNES={'⭐ टिमटिम तारा':[0,0,4,4,5,5,4,3,3,2,2,1,1,0],'🎼 सरगम':[0,1,2,3,4,5,6,6,5,4,3,2,1,0],'🔔 घंटी धुन':[2,2,2,2,2,2,2,4,0,1,2]};
tile('🎼','धुन बजाओ',()=>{const w=open('🎼 धुन बजाओ'),msg=el('p','q','धुन चुनो, चमकती पट्टी दबाओ',w),choose=el('div','row','',w),keys=el('div','keys','',w);let tune=null,i=0;
 const ks=N.map((n,k)=>{const b=el('button','',n,keys);b.style.background=COL[k];b.onpointerdown=()=>{beep([F[k]]);if(!tune||k!==tune[i])return;i++;if(i===tune.length){msg.textContent='वाह! पूरी धुन! 🎉';tune=null;light(-1);win()}else light(tune[i])};return b});
 const light=k=>ks.forEach((b,j)=>{b.style.opacity=k<0||j===k?1:.35});Object.entries(TUNES).forEach(([n,t])=>el('button','pill',n,choose).onclick=()=>{tune=t;i=0;light(t[0]);msg.textContent=n})});
tile('🍕','पिज़्ज़ा बनाओ',()=>{const w=open('🍕 पिज़्ज़ा बनाओ'),p=el('div','','',w);p.style.cssText='width:280px;height:280px;border-radius:50%;background:#ffcf66;border:16px solid #c98a3a;position:relative';
 const row=el('div','row','',w);['🍅','🧀','🫑','🍄','🌽','🫒','🧅','🍍'].forEach(t=>el('button','opt',t,row).onclick=()=>{const a=Math.random()*6.28,r=Math.sqrt(Math.random())*100,s=el('span','',t,p);s.style.cssText=`position:absolute;left:${106+Math.cos(a)*r}px;top:${104+Math.sin(a)*r}px;font-size:34px`;beep([500+R(300)])});
 el('button','pill','🔥 पकाओ',w).onclick=()=>{p.style.filter='sepia(.35) saturate(1.5)';say('गरमा गरम पिज़्ज़ा तैयार!');win()}});
tile('🐠','मछलीघर',()=>{const w=open('🐠 मछलीघर'),t=el('div','','',w);t.style.cssText='width:100%;height:60vh;border-radius:24px;background:linear-gradient(#4fc3f7,#01579b);position:relative;overflow:hidden';let n=0;
 const add=e=>{if(++n>40)return;const f=el('span','',e,t);f.style.cssText=`position:absolute;font-size:44px;left:${R(75)}%;top:${R(80)}%;transition:left 4s,top 4s`;const move=()=>{if(!f.isConnected)return;f.style.left=R(80)+'%';f.style.top=R(82)+'%';setTimeout(move,3800+R(900))};setTimeout(move,100)};
 ['🐠','🐟','🐡'].forEach(add);const row=el('div','row','',w);['🐠','🐙','🐢','🦈','🐳','🦀'].forEach(e=>el('button','opt',e,row).onclick=()=>{add(e);beep([400,600])})});
tile('🎲','साँप सीढ़ी',()=>{const w=open('🎲 साँप सीढ़ी'),jump={4:14,9:21,16:26,23:8,29:11},msg=el('p','q','पासा फेंको',w),g=el('div','','',w);g.style.cssText='display:grid;grid-template-columns:repeat(6,52px);gap:3px';let me=1,bot=1,busy=false;const cells={};
 for(let r=4;r>=0;r--)for(let k=0;k<6;k++){const n=r*6+(r%2?5-k:k)+1,c=el('div','','',g);c.style.cssText='height:52px;border-radius:8px;background:'+(jump[n]?(jump[n]>n?'#2e9d57':'#c0392b'):'#ffffff30')+';font-size:13px';cells[n]=c}
 const paint=()=>Object.entries(cells).forEach(([n,c])=>{n=+n;c.innerHTML=(jump[n]?(jump[n]>n?'🪜'+jump[n]:'🐍'+jump[n]):n)+'<div style="font-size:22px">'+(me===n?'🧒':'')+(bot===n?'🤖':'')+'</div>'});
 const move=(p,d)=>{let n=p+d>30?p:p+d;return jump[n]||n};paint();
 const b=el('button','pill','🎲 फेंको',w);b.onclick=()=>{if(busy||me===30||bot===30)return;busy=true;const d=1+R(6);me=move(me,d);msg.textContent='तुम्हें मिला '+d;beep([600]);paint();if(me===30){msg.textContent='तुम जीते! 🎉';win();return}setTimeout(()=>{if(!msg.isConnected)return;const e=1+R(6);bot=move(bot,e);msg.textContent='रोबोट को मिला '+e;paint();if(bot===30)msg.textContent='रोबोट जीता! फिर खेलो';busy=false},800)};
 el('button','pill','🔁 नया खेल',w).onclick=()=>[...document.querySelectorAll('#home .tile')].find(t=>t.textContent.includes('साँप सीढ़ी')).click()});
STORIES.push(
 ['🐺','सूअर के तीन बच्चे (इंग्लैंड)',['तीन नन्हे सूअरों ने तीन घर बनाए।','भेड़िये ने घास और लकड़ी के घर गिरा दिए।','ईंट का घर नहीं गिरा।','सीख: मेहनत से बना काम टिकता है।']],
 ['🦆','बदसूरत बत्तख (डेनमार्क)',['एक चूज़ा बाकी बत्तखों से अलग दिखता था।','सब उसका मज़ाक उड़ाते थे।','बड़ा होकर वह सुंदर हंस बना।','सीख: हर कोई अपने समय पर खिलता है।']],
 ['🍑','आड़ू वाला बच्चा (जापान)',['एक दादी को नदी में बड़ा सा आड़ू मिला।','उसमें से एक बहादुर बच्चा निकला।','उसने कुत्ते, बंदर और तीतर के साथ गाँव की रक्षा की।','सीख: दोस्तों के साथ हिम्मत बढ़ती है।']],
 ['🐢','आसमान से बातें (अफ्रीका)',['कछुआ पक्षियों की दावत में जाना चाहता था।','पक्षियों ने उसे पंख उधार दिए।','लालच में उसने सारा खाना खा लिया और पंख वापस चले गए।','सीख: बाँटकर खाओ।']]);
})();
