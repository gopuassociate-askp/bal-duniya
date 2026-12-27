// The friend as a companion: it looks at the child, waves, and shows the feeling she shows.
// It is glad to see her and glad to see her go: nothing here asks her to stay longer.
(()=>{
const hi=()=>lang==='hi';
const faces=()=>document.querySelectorAll('svg.toon');
const look=(s,x,y)=>{s.style.setProperty('--lx',x.toFixed(2));s.style.setProperty('--ly',y.toFixed(2))};
let touched=0;
const toward=e=>{touched=Date.now();faces().forEach(s=>{const r=s.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v/160));look(s,c(e.clientX-r.left-r.width/2),c(e.clientY-r.top-r.height/2))})};
addEventListener('pointerdown',toward,true);addEventListener('pointermove',toward,true);
setInterval(()=>{if(calm||document.hidden||Date.now()-touched<2500)return;const x=Math.random()<.35?0:Math.random()*2-1,y=Math.random()<.5?0:Math.random()-.5;faces().forEach(s=>look(s,x,y))},2200);
const act=(move,ms=2800)=>faces().forEach(s=>{s.classList.remove(move);void s.getBoundingClientRect();s.classList.add(move);setTimeout(()=>s.classList.remove(move),ms)});
const both=a=>a[hi()?0:1];
/* Two-way talk. The phone turns her words into text; the friend picks out the subject, answers and
   remembers only the subject and the time (never her words or voice). A grown-up can see the list. */
const Ear=window.SpeechRecognition||window.webkitSpeechRecognition;let ear=null;
const plain=x=>' '+String(x).normalize('NFD').replace(/[\u093C\u0901\u0902]/g,'').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim()+' ';
// id, picture, label, words to listen for, feeling shown, move, reply, what to ask next time
const TOPICS=[
 ['serious','','ज़रूरी बात',/ (मारा|मारी|मारे|मारता|मारती|मारते|पीटा|पीटता|पीटती|छुआ|छूता|छूती|धमकी|धमकाया|गंदा टच|किसी को मत बताना|मर जा\S*) /,'sad','hug',['यह बहुत ज़रूरी बात है। तुमने बताकर अच्छा किया। अभी मम्मी या पापा को बताओ।','This is very important. You did well to tell. Tell Mummy or Papa now.'],null],
 ['nofood','🍱','खाना नहीं खाया',/(खाना|टिफिन|टिफन|लंच|नाश्ता)[^।]* (नही|नहीं) |भूख/,'sad','',['अरे, खाना नहीं खाया? पेट को भी ताकत चाहिए। मम्मी से कुछ खाने को माँगो।','Oh, you did not eat? Your tummy needs strength. Ask Mummy for something.'],['पिछली बार तुमने खाना नहीं खाया था। आज खाया?','Last time you had not eaten. Did you eat today?']],
 ['hurt','🤒','दर्द',/ (दर्द|दुख रहा|दुख रही|बुखार|चोट|तबीयत|उल्टी) /,'sad','hug',['ओह, दर्द हो रहा है? अभी मम्मी या पापा को दिखाओ।','Oh, does it hurt? Show Mummy or Papa now.'],['पिछली बार तुम्हें दर्द था। अब कैसा है?','Last time something hurt. How is it now?']],
 ['fight','🤜','झगड़ा',/(झगड|लडाई|कट्टी|बात नही कर|नही खेला|नही खिलाया|चिढा)/,'sad','hug',['दोस्त से झगड़ा हो जाए तो बुरा लगता है। कल प्यार से बात करके देखना।','It feels bad to fight with a friend. Try talking kindly tomorrow.'],['दोस्त वाली बात अब ठीक हुई?','Is it better with your friend now?']],
 ['scolded','🧑‍🏫','डाँट पड़ी',/(डाट|डांट)/,'sad','hug',['डाँट पड़ी तो मन भारी हो जाता है। मम्मी-पापा को पूरी बात बताना।','Being scolded feels heavy. Tell Mummy and Papa all about it.'],['पिछली बार डाँट पड़ी थी। अब मन ठीक है?','Last time you were scolded. Do you feel better now?']],
 ['scared','😨','डर',/ (डर|डरा|डरी|डरावना) /,'surprised','hug',['डर लगे तो अभी किसी बड़े को बताओ। यह झप्पी तुम्हारे लिए।','If you feel scared, tell a grown-up now. This hug is for you.'],['पिछली बार तुम्हें डर लगा था। अब ठीक हो?','Last time you were scared. Are you all right now?']],
 ['angry','😠','गुस्सा',/(गुस्स|angry)/,'listening','',['गुस्सा आना ठीक है। चलो, साथ में एक लंबी साँस लें।','It is all right to feel angry. Let us take a long breath together.'],['पिछली बार तुम गुस्सा थे। अब मन कैसा है?','Last time you were angry. How do you feel now?']],
 ['nofun','😕','मज़ा नहीं आया',/(मजा नही|अच्छा नही लगा|बोर |पसंद नही)/,'sad','',['अच्छा, आज मज़ा नहीं आया? कोई बात नहीं। किस बात से, मुझे बताओ।','No fun today? That is all right. Tell me what happened.'],['पिछली बार मज़ा नहीं आया था। आज कुछ अच्छा हुआ?','Last time was not fun. Did something nice happen today?']],
 ['sad','😢','उदास',/(खुश नही|उदास|रोना|रोया|रोई|दुखी|याद आ|अकेल)/,'sad','hug',['ओह, यह सुनकर मुझे भी उदास लगा। आओ, एक झप्पी। मम्मी-पापा को भी बताना।','Oh, that makes me sad too. Come, a hug. Tell Mummy and Papa as well.'],['पिछली बार तुम उदास थे। आज कैसे हो?','Last time you were sad. How are you today?']],
 ['sleepy','😴','थकान',/(नीद|नींद|थक)/,'sleepy','',['थक गए हो? थोड़ा पानी पियो और आराम करो।','Are you tired? Drink some water and rest.'],null],
 ['happy','😊','खुश',/(खुश|मजा आया|अच्छा लगा|बहुत अच्छा|स्टार मिला|जीत|happy)/,'happy','clap',['यह सुनकर मैं भी खुश हूँ! चलो, साथ में ताली!','That makes me happy too! Let us clap!'],['पिछली बार तुम बहुत खुश थे। आज क्या अच्छा हुआ?','You were so happy last time. What good thing happened today?']]];
const OTHER=['अच्छा! मैं सुन रहा हूँ। और बताओ।','I see! I am listening. Tell me more.'];
const topic=id=>TOPICS.find(t=>t[0]===id);
function understand(words){const p=plain(words),found=TOPICS.filter(t=>new RegExp(t[3].source.normalize('NFD').replace(/[\u093C\u0901\u0902]/g,'')).test(p)).map(t=>t[0]);
 // "not happy", "no fun" must not count as happy
 return found.length>1&&found.some(i=>i!=='happy')?found.filter(i=>i!=='happy').slice(0,2):found}
const memory=()=>get('bdfriendmem',[]).filter(m=>Date.now()-m.t<14*864e5);
const remember=ids=>put('bdfriendmem',[...memory(),...ids.map(id=>({id,t:Date.now()}))].slice(-60));
const MOODS=[['😊','खुश','Happy','happy','clap',['यह सुनकर मैं भी खुश हूँ! चलो, साथ में ताली!','That makes me happy too! Let us clap!']],
 ['😢','उदास','Sad','sad','hug',['ओह, यह सुनकर मुझे भी उदास लगा। आओ, एक झप्पी। मम्मी-पापा को भी बताना।','Oh, that makes me sad too. Come, a hug. Tell Mummy and Papa as well.']],
 ['😠','गुस्सा','Angry','listening','',['गुस्सा आना ठीक है। चलो, साथ में एक लंबी साँस लें।','It is all right to feel angry. Let us take a long breath together.']],
 ['😨','डर','Scared','surprised','hug',['डर लगे तो अभी किसी बड़े को बताओ। यह झप्पी तुम्हारे लिए।','If you feel scared, tell a grown-up now. This hug is for you.']]];
const BYES=[['🏫','स्कूल','School','school',['अच्छे से जाना! खूब मज़े करना। लौटकर बताना।','Go well! Have lots of fun. Tell me when you are back.']],
 ['⚽','खेलने','To play','play',['जाओ, दोस्तों के साथ खूब खेलो!','Go and have a great time with your friends!']],
 ['😴','सोने','To bed','sleep',['शुभ रात्रि! मीठे सपने देखना।','Good night! Sweet dreams.']]];
const BACK={school:['स्कूल कैसा रहा? जब मन करे, मुझे बताना।','How was school? Tell me whenever you like.'],play:['खेलने में मज़ा आया? जब मन करे, मुझे बताना।','Did you enjoy playing? Tell me whenever you like.'],sleep:['नमस्ते! नींद अच्छी आई?','Hello! Did you sleep well?'],any:['वाह, मेरा दोस्त! तुम्हें देखकर मज़ा आ गया!','Yay, my friend! So good to see you!']};
function talkTo(){screen(true);const big=el('div','big friendbig',mascot(190));const line=txt('div','panel',hi()?'अपने दोस्त से बोलो':'Tell your friend');
 const speak=(l,emo,move)=>{line.textContent=both(l);big.scrollIntoView({behavior:'smooth',block:'start'});say(both(l));feel(emo,8000);if(move)act(move)};
 const answer=ids=>{if(!ids.length){speak(OTHER,'listening','');return}remember(ids);const [first,second]=ids.map(topic);
  const l=second&&first[0]!=='serious'?[first[6][0]+' '+second[6][0],first[6][1]+' '+second[6][1]]:first[6];speak(l,first[4],first[5])};
 const talk=btn('go mic','🎤 '+(hi()?'दबाओ और बोलो':'Tap and speak'),()=>listen(),app);const note=txt('div','warn','');
 function listen(){if(ear){ear.abort();return}
  if(!get('bdfriendmic',false)){note.textContent=hi()?'माइक बंद है। मम्मी-पापा 🔒 में चालू कर सकते हैं। तब तक तस्वीर दबाओ।':'The microphone is off. A grown-up can switch it on under 🔒.';return}
  if(!Ear){note.textContent=hi()?'इस फ़ोन पर बोलकर नहीं चलता। तस्वीर दबाओ।':'Speaking does not work on this phone. Tap a picture.';return}
  try{speechSynthesis.cancel();if(typeof hushMine==='function')hushMine();if(typeof sound!=='undefined'&&sound)sound.pause()}catch(e){}
  const r=ear=new Ear();r.lang=hi()?'hi-IN':'en-IN';const stop=()=>{if(ear===r)ear=null;talk.textContent='🎤 '+(hi()?'फिर बोलो':'Speak again');document.body.classList.remove('hearing')};
  r.onresult=e=>{if(!talk.isConnected)return;const words=[...e.results].map(x=>x[0].transcript).join(' ');note.textContent='“'+words+'”';answer(understand(words))};
  r.onerror=()=>{note.textContent=hi()?'सुनाई नहीं दिया। फिर बोलो या तस्वीर दबाओ।':'I could not hear. Try again or tap a picture.'};r.onend=stop;
  talk.textContent='👂 '+(hi()?'मैं सुन रहा हूँ…':'I am listening…');document.body.classList.add('hearing');feel('listening',8000);try{r.start()}catch(e){stop()}}
 const g=el('div','grid','');['happy','sad','angry','scared','nofun','nofood','fight','hurt'].forEach((id,i)=>{const t=topic(id);btn('tile c'+i%6,`<span>${t[1]}</span><small>${hi()?t[2]:id}</small>`,()=>answer([id]),g)});
 txt('h2','',hi()?'👋 बाय बोलो':'👋 Say bye');const b=el('div','grid','');
 BYES.forEach(([e,h,n,w,l],i)=>btn('tile c'+(i+3),`<span>${e}</span><small>${hi()?h:n}</small>`,()=>{put('bdbye',{w,t:Date.now()});speak(l,'happy','wave')},b));
 big.onclick=tickle;say(line.textContent);act('wave')}
const screenHear=screen;screen=back=>{if(ear){ear.abort();ear=null}document.body.classList.remove('hearing');screenHear(back)};
/* for grown-ups: the microphone switch and what she has told her friend */
const parentsFriend=parents;parents=()=>{parentsFriend();txt('h2','','💬 Friend talk');const on=get('bdfriendmic',false);
 txt('div','warn','With the microphone on, Android usually sends her speech to Google to turn it into text. Bal Duniya keeps only the subject and time, on this phone.');
 btn(on?'soft':'go',on?'Microphone is ON · tap to switch off':'Switch the microphone on',()=>{put('bdfriendmic',!on);parents()});
 const list=memory().slice().reverse();if(!list.length){txt('div','panel','Nothing told yet.');return}
 list.sort((a,b)=>(b.id==='serious')-(a.id==='serious'));list.slice(0,15).forEach(m=>txt('div','panel',`${m.id==='serious'?'⚠️ Please talk to her. She spoke of being hit, touched, threatened or a secret':(topic(m.id)||[])[2]} · ${new Date(m.t).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}`));
 btn('soft','Clear this list',()=>{put('bdfriendmem',[]);parents()})};
const TICKLES=[['happy','giggle',['ही ही! गुदगुदी हो गई!','Hee hee! That tickles!']],['surprised','',['अरे! तुमने तो चौंका दिया!','Oh! You surprised me!']],['love','hug',['तुम मेरे अच्छे दोस्त हो!','You are my good friend!']]];
let n=0;function tickle(){const [emo,move,l]=TICKLES[n++%3];say(both(l));feel(emo,3000);if(move)act(move)}
addEventListener('click',e=>{if(e.target.closest?.('.pet')){const [emo,move]=TICKLES[n++%3];feel(emo,2500);act(move||'wave')}});
/* when she comes back the friend waves and remembers where she said she was going */
let greet=null,until=0,waved=false;function arrive(){const last=get('bdfriendlast',0),bye=get('bdbye',null);put('bdfriendlast',Date.now());if(!last||Date.now()-last<20*60e3)return;
 const told=memory().filter(m=>!m.asked&&topic(m.id)?.[7]&&Date.now()-m.t<48*3600e3).pop();
 greet=told?topic(told.id)[7]:BACK[bye&&Date.now()-bye.t<20*3600e3?bye.w:'any'];if(told)put('bdfriendmem',memory().map(m=>({...m,asked:1})));until=Date.now()+30000;waved=false;put('bdbye',null)}
const homeFriend=home;home=()=>{homeFriend();const buddy=app.querySelector('.buddy');if(!buddy)return;
 btn('chip tell',hi()?'💬 दोस्त को बताओ':'💬 Tell your friend',()=>go(talkTo),buddy);
 if(greet&&Date.now()<until){const bubble=buddy.querySelector('.bubble');if(bubble)bubble.textContent=both(greet);if(!waved){waved=true;feel('happy',5000);setTimeout(()=>act('wave'),300)}}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)put('bdfriendlast',Date.now());else{arrive();if(greet&&app.querySelector('.buddy'))home()}});
addEventListener('pagehide',()=>put('bdfriendlast',Date.now()));
const react={happy:['happy','clap'],sleepy:['sleepy',''],grumpy:['sad','hug'],bored:['surprised','wave']};
const replyFriend=feelReply;feelReply=f=>{replyFriend(f);const r=react[f.id];if(!r)return;app.querySelector('.panel')?.insertAdjacentHTML('beforebegin',`<div class="big friendbig">${mascot(170)}</div>`);feel(r[0],6000);if(r[1])act(r[1])};
arrive();if(!trail.length)home();
})();
