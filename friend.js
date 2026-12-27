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
const MOODS=[['😊','खुश','Happy','happy','clap',['यह सुनकर मैं भी खुश हूँ! चलो, साथ में ताली!','That makes me happy too! Let us clap!']],
 ['😢','उदास','Sad','sad','hug',['ओह, यह सुनकर मुझे भी उदास लगा। आओ, एक झप्पी। मम्मी-पापा को भी बताना।','Oh, that makes me sad too. Come, a hug. Tell Mummy and Papa as well.']],
 ['😠','गुस्सा','Angry','listening','',['गुस्सा आना ठीक है। चलो, साथ में एक लंबी साँस लें।','It is all right to feel angry. Let us take a long breath together.']],
 ['😨','डर','Scared','surprised','hug',['डर लगे तो अभी किसी बड़े को बताओ। यह झप्पी तुम्हारे लिए।','If you feel scared, tell a grown-up now. This hug is for you.']]];
const BYES=[['🏫','स्कूल','School','school',['अच्छे से जाना! खूब मज़े करना। लौटकर बताना।','Go well! Have lots of fun. Tell me when you are back.']],
 ['⚽','खेलने','To play','play',['जाओ, दोस्तों के साथ खूब खेलो!','Go and have a great time with your friends!']],
 ['😴','सोने','To bed','sleep',['शुभ रात्रि! मीठे सपने देखना।','Good night! Sweet dreams.']]];
const BACK={school:['स्कूल कैसा रहा? जब मन करे, मुझे बताना।','How was school? Tell me whenever you like.'],play:['खेलने में मज़ा आया? जब मन करे, मुझे बताना।','Did you enjoy playing? Tell me whenever you like.'],sleep:['नमस्ते! नींद अच्छी आई?','Hello! Did you sleep well?'],any:['वाह, मेरा दोस्त! तुम्हें देखकर मज़ा आ गया!','Yay, my friend! So good to see you!']};
function talkTo(){screen(true);const big=el('div','big friendbig',mascot(200));const line=txt('div','panel',hi()?'अपने दोस्त से बोलो':'Tell your friend');
 const speak=(l,emo,move)=>{line.textContent=both(l);big.scrollIntoView({behavior:'smooth',block:'start'});say(both(l));feel(emo,7000);if(move)act(move)};
 const g=el('div','grid','');MOODS.forEach(([e,h,n,emo,move,l],i)=>btn('tile c'+i,`<span>${e}</span><small>${hi()?h:n}</small>`,()=>speak(l,emo,move),g));
 txt('h2','',hi()?'👋 बाय बोलो':'👋 Say bye');const b=el('div','grid','');
 BYES.forEach(([e,h,n,w,l],i)=>btn('tile c'+(i+3),`<span>${e}</span><small>${hi()?h:n}</small>`,()=>{put('bdbye',{w,t:Date.now()});speak(l,'happy','wave')},b));
 big.onclick=tickle;say(line.textContent);act('wave')}
const TICKLES=[['happy','giggle',['ही ही! गुदगुदी हो गई!','Hee hee! That tickles!']],['surprised','',['अरे! तुमने तो चौंका दिया!','Oh! You surprised me!']],['love','hug',['तुम मेरे अच्छे दोस्त हो!','You are my good friend!']]];
let n=0;function tickle(){const [emo,move,l]=TICKLES[n++%3];say(both(l));feel(emo,3000);if(move)act(move)}
addEventListener('click',e=>{if(e.target.closest?.('.pet')){const [emo,move]=TICKLES[n++%3];feel(emo,2500);act(move||'wave')}});
/* when she comes back the friend waves and remembers where she said she was going */
let greet=null,until=0,waved=false;function arrive(){const last=get('bdfriendlast',0),bye=get('bdbye',null);put('bdfriendlast',Date.now());if(!last||Date.now()-last<20*60e3)return;
 greet=BACK[bye&&Date.now()-bye.t<20*3600e3?bye.w:'any'];until=Date.now()+30000;waved=false;put('bdbye',null)}
const homeFriend=home;home=()=>{homeFriend();const buddy=app.querySelector('.buddy');if(!buddy)return;
 btn('chip tell',hi()?'💬 दोस्त को बताओ':'💬 Tell your friend',()=>go(talkTo),buddy);
 if(greet&&Date.now()<until){const bubble=buddy.querySelector('.bubble');if(bubble)bubble.textContent=both(greet);if(!waved){waved=true;feel('happy',5000);setTimeout(()=>act('wave'),300)}}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)put('bdfriendlast',Date.now());else{arrive();if(greet&&app.querySelector('.buddy'))home()}});
addEventListener('pagehide',()=>put('bdfriendlast',Date.now()));
const react={happy:['happy','clap'],sleepy:['sleepy',''],grumpy:['sad','hug'],bored:['surprised','wave']};
const replyFriend=feelReply;feelReply=f=>{replyFriend(f);const r=react[f.id];if(!r)return;app.querySelector('.panel')?.insertAdjacentHTML('beforebegin',`<div class="big friendbig">${mascot(170)}</div>`);feel(r[0],6000);if(r[1])act(r[1])};
arrive();if(!trail.length)home();
})();
