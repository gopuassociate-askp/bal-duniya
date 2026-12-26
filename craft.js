// Make with your hands, and a small daily mission that ends with a gift box.
(function(){
const {el,open,say,pick,tile}=window.BD;
const C=[
['🐢','मिट्टी या आटे का कछुआ',['आटे या क्ले की एक बड़ी गोली बनाओ','उसे हल्का दबाकर पीठ बनाओ','पाँच छोटी गोलियों से सिर और पैर लगाओ','तीली से पीठ पर डिज़ाइन बनाओ']],
['🚚','माचिस की गाड़ी',['एक खाली डिब्बी लो','उस पर रंगीन कागज़ चिपकाओ','चार बोतल के ढक्कन पहिए बनाओ (बड़ों की मदद लो)','गाड़ी को नाम दो']],
['⛵','कागज़ की नाव',['एक चौकोर से लंबा कागज़ लो और आधा मोड़ो','ऊपर के दोनों कोने बीच में मोड़ो','नीचे की पट्टियाँ ऊपर मोड़ो','धीरे से खोलकर नाव खींचो, बड़े से मदद ले सकते हो','पानी के टब में तैराओ']],
['🌸','पत्तों की तस्वीर',['गिरे हुए पत्ते और फूल जमा करो','कागज़ पर उनसे जानवर या चेहरा बनाओ','बड़ों के साथ गोंद से चिपकाओ']],
['🎭','कागज़ की कठपुतली',['पुराने लिफ़ाफ़े में हाथ डालो','आँख, नाक और बाल बनाओ','अपनी कठपुतली से घर वालों को कहानी सुनाओ']]];
const day=Math.floor((Date.now()+19800000)/864e5);
function make(i,done){const w=open('✂️ बनाओ');let s=-1;const [e,n,steps]=C[i%C.length];(function show(){w.innerHTML='';el('div','pic',e,w);const t=s<0?`आज बनाएँगे: ${n}`:s<steps.length?`${s+1}. ${steps[s]}`:'शाबाश! अपनी बनाई चीज़ घर वालों को दिखाओ 👏';el('p','q',t,w);el('button','pill','🔊',w).onclick=()=>say(t);
 if(s<steps.length)el('button','pill',s<0?'▶ शुरू':'हो गया ▶',w).onclick=()=>{s++;if(s===steps.length){win();done&&done()}show()};
 el('button','pill','🔁 दूसरी चीज़',w).onclick=()=>make(i+1,done)})()}
tile('✂️','हाथ से बनाओ',()=>make(day));
const K='bdmission';
const get=()=>{try{const m=JSON.parse(localStorage.getItem(K));if(m&&m.day===day)return m}catch(e){}return {day,done:[]}};
const put=m=>{try{localStorage.setItem(K,JSON.stringify(m))}catch(e){}};
const go=name=>{const b=[...document.querySelectorAll('#home .tile')].find(x=>x.textContent.includes(name));b&&b.click()};
function mission(){const w=open('🎯 आज का मिशन'),m=get();const mark=k=>{const x=get();if(!x.done.includes(k))x.done.push(k);put(x)};
 el('p','q','तीन काम करो, फिर जादुई डिब्बा खोलो!',w);
 [['make','✂️ कुछ बनाओ',()=>make(day,()=>mark('make'))],['move','🧊 नाचो और रुको',()=>go('नाचो और रुको')],['think','🧠 दिमाग की कसरत',()=>go('दिमागी कसरत')]].forEach(([k,t,f])=>{const row=el('div','row','',w);el('button','opt',(m.done.includes(k)?'✅ ':'')+t,row).onclick=f;if(k!=='make'&&!m.done.includes(k))el('button','pill','मैंने कर लिया',row).onclick=()=>{mark(k);mission()}});
 if(m.done.length>=3)el('button','pill','🎁 डिब्बा खोलो',w).onclick=()=>{w.innerHTML='';el('div','pic',pick(['🦄','🚀','🦚','🐬','👑','🦖']),w);el('p','q','आज का इनाम तुम्हारा! अब फ़ोन रखो और घर वालों के साथ खेलो 🤗',w);win()}}
tile('🎯','आज का मिशन',mission);
})();
