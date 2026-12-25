// Second set of worlds: learning, brain games, yoga, jokes.
(function(){
const {el,open,say,pick,R,tile,quiz,Q,BANK,STORIES}=window.BD;
/* flash cards: tap to hear */
function cards(title,list,lang){const w=open(title),row=el('div','row','',w);list.forEach(([big,small,speak])=>{const b=el('button','opt',`${big}<br><small>${small||''}</small>`,row);b.onclick=()=>say(speak||small||big,lang)})}
const HI='अ आ इ ई उ ऊ ए ऐ ओ औ क ख ग घ च छ ज झ ट ठ ड ढ त थ द ध न प फ ब भ म य र ल व श ष स ह'.split(' ').map(c=>[c]);
const ABC='Apple🍎 Ball⚽ Cat🐱 Dog🐶 Elephant🐘 Fish🐠 Grapes🍇 Hat🎩 Icecream🍦 Jug🫙 Kite🪁 Lion🦁 Mango🥭 Nest🪺 Orange🍊 Parrot🦜 Queen👸 Rabbit🐰 Sun☀️ Tiger🐯 Umbrella☂️ Van🚐 Watch⌚ Xylophone🎶 Yak🐂 Zebra🦓'.split(' ').map(s=>{const word=s.match(/^[A-Za-z]+/)[0];return [word[0]+' '+s.slice(word.length),word,`${word[0]} for ${word}`]});
tile('🔤','वर्णमाला',()=>cards('🔤 वर्णमाला',HI));
tile('🅰️','ABC',()=>cards('🅰️ ABC',ABC,'en-IN'));
tile('🔢','1 से 100',()=>cards('🔢 1 से 100',[...Array(100)].map((_,i)=>[String(i+1)])));
tile('✖️','पहाड़े',()=>{const w=open('✖️ पहाड़े'),pickRow=el('div','row','',w),out=el('div','wrap','',w);for(let n=2;n<=10;n++)el('button','pill',n,pickRow).onclick=()=>{out.innerHTML='';let all='';for(let i=1;i<=10;i++){el('div','q',`${n} × ${i} = ${n*i}`,out);all+=`${n} गुणा ${i} बराबर ${n*i}. `}el('button','pill','🔊 सुनो',out).onclick=()=>say(all);out.scrollIntoView()}});
/* brain games */
function simon(){const w=open('🚦 रंग याद करो'),msg=el('p','q','देखो और दोहराओ',w),row=el('div','row','',w);row.style.maxWidth='300px';let seq=[],pos=0,busy=true;
 const pads=['#ff595e','#8ac926','#ffca3a','#36a3eb'].map((c,i)=>{const b=el('button','opt','',row);b.style.cssText=`background:${c};width:130px;height:130px;opacity:.55`;b.onclick=()=>{if(busy)return;flash(i);if(i!==seq[pos]){msg.textContent='फिर से! 🙂';seq=[];busy=true;setTimeout(add,900);return}if(++pos===seq.length){busy=true;if(seq.length%4===0)win();setTimeout(add,700)}};return b});
 function flash(i){pads[i].style.opacity=1;beep([300+i*120]);setTimeout(()=>pads[i].style.opacity=.55,350)}
 function add(){if(!msg.isConnected)return;seq.push(R(4));pos=0;msg.textContent='स्तर '+seq.length;seq.forEach((s,i)=>setTimeout(()=>msg.isConnected&&flash(s),500+i*600));setTimeout(()=>busy=false,500+seq.length*600)}
 setTimeout(add,500)}
tile('🚦','रंग याद करो',simon);
function ttt(){const w=open('❌ कट्टम ज़ीरो'),msg=el('p','q','तुम ❌ हो',w),row=el('div','row','',w);row.style.maxWidth='330px';const b=Array(9).fill('');let over=false;
 const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],won=m=>L.some(l=>l.every(i=>b[i]===m));
 const cells=b.map((_,i)=>{const c=el('button','opt','·',row);c.onclick=()=>{if(over||b[i])return;put(i,'❌');if(won('❌')){over=true;msg.textContent='तुम जीते! 🎉';win();return}
  const free=b.map((v,k)=>v?-1:k).filter(k=>k>=0);if(!free.length){over=true;msg.textContent='बराबरी!';return}
  const block=free.find(k=>L.some(l=>l.includes(k)&&l.filter(j=>b[j]==='❌').length===2));put(block!==undefined&&Math.random()<.6?block:pick(free),'⭕');if(won('⭕')){over=true;msg.textContent='इस बार ⭕ जीता'}else if(b.every(v=>v)){over=true;msg.textContent='बराबरी!'}};return c});
 function put(i,m){b[i]=m;cells[i].textContent=m;beep([m==='❌'?600:350])}
 el('button','pill','🔁 फिर से',w).onclick=ttt}
tile('❌','कट्टम ज़ीरो',ttt);
function slide(){const w=open('🧮 अंक जमाओ'),msg=el('p','q','1 से 8 तक जमाओ',w),g=el('div','','',w);g.style.cssText='display:grid;grid-template-columns:repeat(3,96px);gap:8px';let a=[1,2,3,4,5,6,7,8,0];
 const near=i=>[i-3,i+3,i%3?i-1:-1,i%3<2?i+1:-1].filter(k=>k>=0&&k<9);let z=8;for(let n=0;n<30;n++){const k=pick(near(z));a[z]=a[k];a[k]=0;z=k}
 (function paint(){g.innerHTML='';a.forEach((v,i)=>{const b=el('button','opt',v||'',g);b.onclick=()=>{const k=near(i).find(k=>!a[k]);if(k===undefined)return;a[k]=a[i];a[i]=0;beep([500]);paint();if(a.join()==='1,2,3,4,5,6,7,8,0'){msg.textContent='कमाल! 🎉';win()}}})})();
 el('button','pill','🔁 नया',w).onclick=slide}
tile('🧮','अंक जमाओ',slide);
function spot(){const w=open('🔎 अलग ढूँढो');(function round(){w.innerHTML='';const [a,b]=pick([['🐶','🐺'],['🍎','🍅'],['😀','😃'],['🌕','🌖'],['🐝','🐞'],['🌷','🌹']]),odd=R(20);el('p','q','जो अलग है उसे छुओ',w);const row=el('div','row','',w);for(let i=0;i<20;i++){const c=el('button','opt',i===odd?b:a,row);c.style.cssText='min-width:66px;min-height:66px';c.onclick=()=>{if(i===odd){win();setTimeout(()=>c.isConnected&&round(),900)}else beep([250])}}})()}
tile('🔎','अलग ढूँढो',spot);
/* quizzes */
const add=(e,n,src)=>{BANK[e+' '+n]=src;tile(e,n,()=>quiz(e+' '+n))};
add('➖','घटाओ',()=>{const a=5+R(10),b=1+R(5),s=a-b;return Q(`${a} − ${b} = ?`,[s,s+1,s-1],'🔢')});
add('📈','बड़ा कौन',()=>{const s=new Set();while(s.size<3)s.add(1+R(99));const a=[...s].sort((x,y)=>y-x);return Q('सबसे बड़ी संख्या?',a,'📈')});
add('➡️','आगे क्या',()=>{const a=1+R(10),d=pick([1,2,5,10]),n=a+3*d;return Q(`${a}, ${a+d}, ${a+2*d}, … ?`,[n,n+1,n-d],'🧠')});
add('🎨','रंग',[Q('लाल फल कौन सा?',['🍎','🍌','🥝'],'🔴'),Q('पीली चीज़ कौन सी?',['🍌','🍇','🍓'],'🟡'),Q('हरी चीज़ ढूँढो',['🍃','🌞','🍓'],'🟢'),Q('नीली चीज़ कौन सी?',['🌊','🌻','🍅'],'🔵')]);
add('🪥','अच्छी आदतें',[Q('खाने से पहले क्या करें?',['हाथ धोएँ','टीवी देखें','सो जाएँ'],'🍽️'),Q('सुबह उठकर क्या करें?',['दाँत साफ़ करें','चिल्लाएँ','खिलौने फेंकें'],'🌅'),Q('कचरा कहाँ डालें?',['कूड़ेदान में','सड़क पर','नदी में'],'🗑️'),Q('सड़क कहाँ से पार करें?',['ज़ेब्रा क्रॉसिंग से','कहीं से भी','दौड़कर'],'🚦'),Q('कोई मदद करे तो क्या कहें?',['धन्यवाद','कुछ नहीं','जाओ'],'🤝'),Q('अनजान कोई टॉफ़ी दे तो?',['मना करें और बड़ों को बताएँ','ले लें','साथ चले जाएँ'],'🛑')]);
add('📅','दिन महीने',[Q('सोमवार के बाद?',['मंगलवार','बुधवार','रविवार'],'📅'),Q('साल में कितने महीने?',['12','10','7'],'🗓️'),Q('हफ़्ते में कितने दिन?',['7','5','12'],'📆'),Q('साल का पहला महीना?',['जनवरी','मार्च','दिसंबर'],'🎊')]);
/* move and laugh */
const MOVES=[['🐸','मेंढक की तरह 3 बार कूदो'],['🌳','पेड़ की तरह एक पैर पर खड़े हो'],['🐘','हाथी की तरह सूंड हिलाओ'],['🐱','बिल्ली की तरह कमर तानो'],['🦅','चील की तरह हाथ फैलाकर घूमो'],['🐧','पेंगुइन की तरह चलो'],['🌬️','गहरी साँस लो और धीरे छोड़ो'],['👀','आँखें बंद करके 10 तक गिनो'],['🪟','खिड़की से दूर की चीज़ देखो'],['💧','एक गिलास पानी पियो']];
tile('🤸','करके दिखाओ',()=>{const w=open('🤸 करके दिखाओ');let n=R(MOVES.length);(function show(){w.innerHTML='';const [e,t]=MOVES[n%MOVES.length];el('div','pic',e,w);el('p','q',t,w);say(t);el('button','pill','✅ हो गया',w).onclick=()=>{win();n++;show()}})()});
const J=['टीचर: तुम स्कूल देर से क्यों आए? बच्चा: बोर्ड पर लिखा था, धीरे चलें!','माँ: दूध पी लिया? बेटा: हाँ, बिस्कुट ने!','मछली पढ़ने कहाँ जाती है? फिश-कूल!','पंखा क्यों घूमता रहता है? उसे बैठना नहीं आता!','एक केला डॉक्टर के पास क्यों गया? उसका छिलका उतर रहा था!','घड़ी को सज़ा क्यों मिली? वह क्लास में टिक-टिक करती थी!'];
tile('😂','चुटकुले',()=>{const w=open('😂 चुटकुले');let n=R(J.length);(function show(){w.innerHTML='';el('div','pic','😂',w);el('p','q',J[n%J.length],w);say(J[n%J.length]);el('button','pill','और सुनाओ ▶',w).onclick=()=>{n++;show()}})()});
/* more stories */
STORIES.push(
 ['🐜','चींटी और टिड्डा',['गर्मी में चींटी दाना जमा करती रही।','टिड्डा बस गाता रहा।','सर्दी आई तो चींटी के घर खाना था। उसने टिड्डे को भी खिलाया।','सीख: समय पर मेहनत करो और बाँटकर खाओ।']],
 ['🐑','भेड़िया आया',['एक लड़का झूठ-मूठ चिल्लाता, भेड़िया आया!','गाँव वाले दौड़कर आते और वह हँसता।','जब सच में भेड़िया आया तो कोई नहीं आया।','सीख: झूठ बोलने पर भरोसा टूट जाता है।']],
 ['🥚','सोने का अंडा',['एक किसान की मुर्गी रोज़ सोने का अंडा देती थी।','लालच में उसने सारे अंडे एक साथ पाने चाहे।','उसके हाथ कुछ भी न आया।','सीख: लालच बुरी बला है।']],
 ['🦊','लोमड़ी और अंगूर',['भूखी लोमड़ी ने ऊँचे अंगूर देखे।','वह बहुत उछली पर पहुँच न सकी।','बोली, अंगूर खट्टे हैं, और चली गई।','सीख: हार का बहाना मत बनाओ।']]);
})();
