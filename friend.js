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
const CHAT=[
 /* "open this game": named games first */
 [/(अंतर|अन्तर|डिफरेंस|डिफ़रेंस|फर्क|difference)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdSpot()],
 [/(जासूस|किसका|किसकी|मालिक|detective)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdDetective()],
 [/(साप|साँप|सीढ|लूडो|snake|ladder)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdOffline.ladders()],
 [/(लिखन|लिखेंगे|writing)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdOffline.trace()],
 [/(बिंदु|डॉट|dots)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdOffline.dots()],
 [/(गुब्बार|बैलून|balloon)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdOffline.balloons()],
 [/(टुकड|जिगसॉ|jigsaw)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdOffline.jigsaw()],
 [/(टोकरी|basket)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdOffline.sorting()],
 [/(घड़ी|घड़ि|clock)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdOffline.clock()],
 [/(दुकान|सिक्के|shop)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdOffline.shop()],
 [/(आकार|shapes)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdOffline.colours()],
 [/(गेम|खेल खेलेंगे|खेल खिला|खेल खोलो|बिना नेट|game)/,['ठीक है! चलो खेलते हैं!','All right, let us play!'],'happy','clap',()=>window.bdOffline.room()],
 [/(कहानी|story)/,['चलो, एक मज़ेदार कहानी सुनते हैं!','Let us hear a fun story!'],'happy','clap',()=>tales()],
 [/(रंग भर|कलर|ड्राइंग|पेंटिंग|चित्र)/,['वाह! चलो रंग भरते हैं!','Wow! Let us colour!'],'happy','clap',()=>bookList()],
 [/(पहेली|puzzle)/,['ठीक है, पहेली खेलते हैं!','All right, let us solve a puzzle!'],'happy','clap',()=>puzzle()],
 [/(वीडियो|कार्टून|video)/,['ठीक है, चलो देखें!','All right, let us watch!'],'happy','wave',()=>watch()],
 [/(तुम्हारा नाम|आपका नाम|तुम कौन|your name)/,['मैं तुम्हारा बाल दुनिया वाला दोस्त हूँ। मैं एक रोबो जैसा दोस्त हूँ, असली इंसान नहीं। तुम्हें क्या पसंद है?','I am your Bal Duniya friend. I am a computer friend, not a real person. What do you like?'],'happy','wave'],
 [/(कैसे हो|कैसी हो|how are you)/,['मैं बढ़िया हूँ! तुम्हारा दिन कैसा था?','I am great! How was your day?'],'happy','wave'],
 [/(नमस्ते|हेलो|हैलो|हाय |hello)/,['नमस्ते दोस्त! आज तुमने क्या किया?','Hello friend! What did you do today?'],'happy','wave'],
 [/(प्यार|love you)/,['तुम बहुत प्यारे दोस्त हो! घर पर सबको भी एक झप्पी देना।','You are a lovely friend! Give everyone at home a hug too.'],'love','hug'],
 [/(स्कूल|क्लास|school)/,['अच्छा, स्कूल की बात! वहाँ आज क्या हुआ?','Oh, school! What happened there today?'],'happy',''],
 [/(खेला|खेली|खेलना|खेल रहे)/,['खेलना तो मज़ेदार होता है! तुमने कौन सा खेल खेला?','Playing is fun! Which game did you play?'],'happy','clap'],
 [/(खाना खा|खाना खाया|खा लिया|आइसक्रीम|चॉकलेट|फल )/,['वाह! तुम्हें खाने में सबसे अच्छा क्या लगता है?','Nice! What do you like to eat best?'],'happy',''],
 [/(डॉग|कुत्ता|बिल्ली|खरगोश|मोर|हाथी|शेर|जानवर)/,['मुझे जानवर बहुत पसंद हैं! तुम्हें कौन सा सबसे अच्छा लगता है?','I love animals! Which one do you like best?'],'happy','clap'],
 [/(मम्मी|पापा|दादी|दादा|नानी|भैया|दीदी)/,['घर वालों की बात! उनके साथ तुम्हें क्या करना अच्छा लगता है?','Your family! What do you like doing with them?'],'happy','']];
const BYE_WORDS=/ (बाय|bye|टाटा|फिर मिलेंगे|अलविदा) /,YES=/ (हा|हां|हाँ|जी|yes) /,NO=/ (नही|नहीं|ना|no) /;
const MORE=[['अच्छा! फिर क्या हुआ?','I see! What happened then?'],['हम्म, मैं सुन रहा हूँ। और बताओ।','Hmm, I am listening. Tell me more.'],['अरे वाह! उसके बाद क्या किया?','Oh! What did you do after that?']];
const NEXT=['और कुछ बताओगे?','Anything else to tell?'];
const norm_=re=>new RegExp(re.source.normalize('NFD').replace(/[\u093C\u0901\u0902]/g,''));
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
let asked=null,more=0,talking_=0;
function talkTo(){screen(true);asked=null;const id=++talking_;const big=el('div','big friendbig',mascot(190));const line=txt('div','panel','');
 const talk=btn('go mic','',()=>{if(ear){stopTalk()}else{silent=0;listen()}},app);const note=txt('div','warn','');let silent=0;
 const label=x=>talk.textContent=x||('🎤 '+(hi()?'दबाओ और बोलो':'Tap and speak'));label();
 const here=()=>id===talking_&&talk.isConnected&&!document.hidden;
 /* wait till the friend has finished speaking, so it does not hear itself */
 const after=f=>{let n=0;const wait=()=>{if(!here())return;if(document.body.classList.contains('talking')&&n++<100)return setTimeout(wait,200);setTimeout(()=>here()&&f(),350)};setTimeout(wait,600)};
 const speak=(l,emo,move,then)=>{line.textContent=both(l);big.scrollIntoView({behavior:'smooth',block:'start'});say(both(l));feel(emo,8000);if(move)act(move);if(then)after(then)};
 const on=()=>Ear&&get('bdfriendmic',false);
 const next=()=>{if(on())listen()};
 function answer(ids,then){remember(ids);const [first,second]=ids.map(topic);const l=second&&first[0]!=='serious'?[first[6][0]+' '+second[6][0],first[6][1]+' '+second[6][1]]:first[6];asked=ids.includes('nofood')?'food':null;speak(l,first[4],first[5],then)}
 function reply(words){const p=plain(words),ids=understand(words),yes=norm_(YES).test(p),no=norm_(NO).test(p);
  if(ids.length)return answer(ids,next);
  if(asked==='food'&&(yes||no)){asked=null;return speak(yes&&!no?['ठीक है! खाओगे तो ताकत आएगी। और कुछ बताओगे?','Good! Food will give you strength. Anything else?']:['तो अभी मम्मी से कुछ माँग लो। और कुछ बताओगे?','Then ask Mummy for something now. Anything else?'],'happy','',next)}
  if(norm_(BYE_WORDS).test(p))return speak(['बाय बाय! फिर आना।','Bye bye! Come again.'],'happy','wave');
  const c=CHAT.find(c=>norm_(c[0]).test(p));if(c)return speak(c[1],c[2],c[3],c[4]?()=>go(c[4]):next);
  if(yes||no)return speak(NEXT,'happy','',next);
  speak(MORE[more++%MORE.length],'listening','',next)}
 function stopTalk(){const r=ear;ear=null;if(r){r.onend=r.onresult=r.onerror=null;r.abort()}document.body.classList.remove('hearing');label()}
 function listen(){if(!here()||ear)return;
  if(!get('bdfriendmic',false)){askGrownUp();return}
  if(!Ear){note.textContent=hi()?'इस फ़ोन पर बोलकर नहीं चलता। तस्वीर दबाओ।':'Speaking does not work on this phone. Tap a picture.';return}
  try{speechSynthesis.cancel();if(typeof hushMine==='function')hushMine();if(typeof sound!=='undefined'&&sound)sound.pause()}catch(e){}
  const r=ear=new Ear();r.lang=hi()?'hi-IN':'en-IN';let got=false,failed='';const done=()=>{if(ear===r)ear=null;document.body.classList.remove('hearing');label()};
  r.onresult=e=>{if(!here())return;got=true;silent=0;const words=[...e.results].map(x=>x[0].transcript).join(' ');note.textContent='“'+words+'”';done();reply(words)};
  r.onerror=e=>{failed=e?.error||'error'};
  r.onend=()=>{done();if(got||!here())return;
   if(failed==='not-allowed'||failed==='service-not-allowed'){note.textContent=hi()?'फ़ोन में माइक की इजाज़त बंद है। बड़ों से कहो।':'The phone has not allowed the microphone.';return}
   if(failed&&failed!=='no-speech'){note.textContent=hi()?'सुनाई नहीं दिया। फिर दबाओ।':'I could not hear. Tap again.';return}
   if(++silent<2)speak(['मैं सुन रहा हूँ। बोलो!','I am listening. Speak!'],'happy','wave',next);else note.textContent=hi()?'जब बोलना हो, बटन दबाओ।':'Tap the button when you want to talk.'};
  label('👂 '+(hi()?'बोलो, मैं सुन रहा हूँ…':'Speak, I am listening…'));document.body.classList.add('hearing');feel('listening',8000);try{r.start()}catch(e){done()}}
 /* the microphone is switched on by a grown-up: hold the button for two seconds */
 function askGrownUp(){note.textContent=hi()?'पहले किसी बड़े को माइक चालू करना होगा। तब तक तस्वीर दबाओ।':'A grown-up has to switch the microphone on first. Tap a picture till then.';if(app.querySelector('.micon'))return;
  const b=el('button','soft micon',hi()?'👨‍👩‍👧 बड़े: माइक चालू करने के लिए 2 सेकंड दबाकर रखें':'👨‍👩‍👧 Grown-up: hold 2 seconds to switch the microphone on');note.after(b);
  b.after(el('div','warn','Her speech usually goes to Google to become text. Only the subject and time are kept, on this phone.'));
  let t=0;const off=()=>clearTimeout(t);b.onpointerdown=()=>{off();t=setTimeout(()=>{put('bdfriendmic',true);b.nextElementSibling?.remove();b.remove();note.textContent=hi()?'माइक चालू हो गया!':'The microphone is on!';listen()},2000)};b.onpointerup=b.onpointerleave=b.onpointercancel=off;b.oncontextmenu=e=>e.preventDefault()}
 const g=el('div','grid','');['happy','sad','angry','scared','nofun','nofood','fight','hurt'].forEach((k,i)=>{const t=topic(k);btn('tile c'+i%6,`<span>${t[1]}</span><small>${hi()?t[2]:k}</small>`,()=>{stopTalk();answer([k])},g)});
 txt('h2','',hi()?'👋 बाय बोलो':'👋 Say bye');const b=el('div','grid','');
 BYES.forEach(([e,h,n,w,l],i)=>btn('tile c'+(i+3),`<span>${e}</span><small>${hi()?h:n}</small>`,()=>{stopTalk();put('bdbye',{w,t:Date.now()});speak(l,'happy','wave')},b));
 big.onclick=()=>{silent=0;act('wave');listen()};
 if(!on())askGrownUp();
 speak(['नमस्ते! मैं तुम्हारा दोस्त हूँ। आज का दिन कैसा था? बोलो!','Hello! I am your friend. How was your day? Tell me!'],'happy','wave',next)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ear){ear.abort()}});
const screenHear=screen;screen=back=>{if(ear){ear.abort();ear=null}document.body.classList.remove('hearing');screenHear(back)};
/* for grown-ups: the microphone switch and what she has told her friend */
const parentsFriend=parents;parents=()=>{parentsFriend();txt('h2','','💬 Friend talk');const on=get('bdfriendmic',false);
 txt('div','warn','With the microphone on, Android usually sends her speech to Google to turn it into text. Bal Duniya keeps only the subject and time, on this phone.');
 btn(on?'soft':'go',on?'Microphone is ON · tap to switch off':'Switch the microphone on',()=>{put('bdfriendmic',!on);parents()});
 const list=memory().slice().reverse();if(!list.length){txt('div','panel','Nothing told yet.');return}
 list.sort((a,b)=>(b.id==='serious')-(a.id==='serious'));list.slice(0,15).forEach(m=>txt('div','panel',`${m.id==='serious'?'⚠️ Please talk to her. She spoke of being hit, touched, threatened or a secret':(topic(m.id)||[])[2]} · ${new Date(m.t).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}`));
 btn('soft','Clear this list',()=>{put('bdfriendmem',[]);parents()})};
/* when she comes back the friend waves and remembers where she said she was going */
let greet=null,until=0,waved=false;function arrive(){const last=get('bdfriendlast',0),bye=get('bdbye',null);put('bdfriendlast',Date.now());if(!last||Date.now()-last<20*60e3)return;
 const told=memory().filter(m=>!m.asked&&topic(m.id)?.[7]&&Date.now()-m.t<48*3600e3).pop();
 greet=told?topic(told.id)[7]:BACK[bye&&Date.now()-bye.t<20*3600e3?bye.w:'any'];if(told)put('bdfriendmem',memory().map(m=>({...m,asked:1})));until=Date.now()+30000;waved=false;put('bdbye',null)}
const homeFriend=home;home=()=>{homeFriend();const buddy=app.querySelector('.buddy');if(!buddy)return;
 btn('go tell',hi()?'🎤 दोस्त से बात करो':'🎤 Talk to your friend',()=>go(talkTo),buddy);
 const pet=buddy.querySelector('.pet');if(pet)pet.onclick=()=>go(talkTo);const bubble_=buddy.querySelector('.bubble');if(bubble_)bubble_.onclick=()=>go(talkTo);
 if(greet&&Date.now()<until){const bubble=buddy.querySelector('.bubble');if(bubble)bubble.textContent=both(greet);if(!waved){waved=true;feel('happy',5000);setTimeout(()=>act('wave'),300)}}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)put('bdfriendlast',Date.now());else{arrive();if(greet&&app.querySelector('.buddy'))home()}});
addEventListener('pagehide',()=>put('bdfriendlast',Date.now()));
const react={happy:['happy','clap'],sleepy:['sleepy',''],grumpy:['sad','hug'],bored:['surprised','wave']};
const replyFriend=feelReply;feelReply=f=>{replyFriend(f);const r=react[f.id];if(!r)return;app.querySelector('.panel')?.insertAdjacentHTML('beforebegin',`<div class="big friendbig">${mascot(170)}</div>`);feel(r[0],6000);if(r[1])act(r[1])};
arrive();if(!trail.length)home();
})();
