// Learn English: warm-up chat, picture cards, practice, then questions. The microphone is off until a grown-up turns it on.
(()=>{
// word | picture | Hindi | sentence | question
const rows=s=>s.trim().split('\n').map(l=>l.split('|'));
const TOPICS=[
['animals','🐘','Animals','जानवर',rows(`
cow|🐄|गाय|This is a cow. It says moo.|Which animal says moo?
dog|🐶|कुत्ता|This is a dog. It says woof.|Which animal says woof?
cat|🐱|बिल्ली|This is a cat. It says meow.|Which animal says meow?
lion|🦁|शेर|This is a lion. It can roar.|Which animal can roar?
elephant|🐘|हाथी|This is an elephant. It has a long trunk.|Which animal has a long trunk?
monkey|🐒|बंदर|This is a monkey. It likes bananas.|Which animal likes bananas?
fish|🐟|मछली|This is a fish. It lives in water.|Which animal lives in water?
bird|🐦|चिड़िया|This is a bird. It can fly.|Which animal can fly?
rabbit|🐰|खरगोश|This is a rabbit. It has long ears.|Which animal has long ears?
frog|🐸|मेंढक|This is a frog. It can jump.|Which animal is green and jumps?`)],
['colours','🌈','Colours','रंग',rows(`
red|#e63946|लाल|This is red. A tomato is red.|What colour is a tomato?
yellow|#ffd23f|पीला|This is yellow. A banana is yellow.|What colour is a banana?
green|#38b000|हरा|This is green. A leaf is green.|What colour is a leaf?
blue|#2b7fff|नीला|This is blue. A clear sky is blue.|What colour is a clear sky?
orange|#ff8c1a|नारंगी|This is orange. A carrot is orange.|What colour is a carrot?
white|#ffffff|सफ़ेद|This is white. Milk is white.|What colour is milk?
black|#1d1d25|काला|This is black. A crow is black.|What colour is a crow?
pink|#ff7ab8|गुलाबी|This is pink. A lotus can be pink.|What colour is this flower? 🌸
brown|#8d5524|भूरा|This is brown. Chocolate is brown.|What colour is chocolate?
purple|#8e44ec|बैंगनी|This is purple. Some grapes are purple.|What colour are these grapes? 🍇`)],
['body','🖐️','My body','मेरा शरीर',rows(`
eyes|👀|आँखें|These are my eyes. I see with my eyes.|What do you see with?
ear|👂|कान|This is my ear. I hear with my ears.|What do you hear with?
nose|👃|नाक|This is my nose. I smell with my nose.|What do you smell with?
mouth|👄|मुँह|This is my mouth. I speak with my mouth.|What do you speak with?
hand|✋|हाथ|This is my hand. I clap with my hands.|What do you clap with?
foot|🦶|पैर|This is my foot. I stand on my feet.|What do you stand on?
tooth|🦷|दाँत|This is a tooth. I brush my teeth.|What do you brush every morning?
tongue|👅|जीभ|This is my tongue. I taste with my tongue.|What do you taste with?`)],
['numbers','🔢','Numbers','गिनती',['one|एक','two|दो','three|तीन','four|चार','five|पाँच','six|छह','seven|सात','eight|आठ','nine|नौ','ten|दस'].map((v,i)=>{const [w,hi]=v.split('|');return [w,'🍎'.repeat(i+1),hi,i?`There are ${w} apples.`:'There is one apple.','How many apples are there?']})],
['nature','🌳','Nature','प्रकृति',rows(`
sun|☀️|सूरज|This is the sun. It gives us light.|What gives us light in the day?
moon|🌙|चाँद|This is the moon. We see it at night.|What do we see in the night sky?
tree|🌳|पेड़|This is a tree. It gives us shade.|What gives us shade?
flower|🌸|फूल|This is a flower. It smells nice.|What smells nice in a garden?
rain|🌧️|बारिश|This is rain. It makes us wet.|What makes us wet from the sky?
star|⭐|तारा|This is a star. It twinkles.|What twinkles at night?
river|🏞️|नदी|This is a river. Water flows in it.|Where does water flow?
rainbow|🌈|इंद्रधनुष|This is a rainbow. It has seven colours.|What has seven colours in the sky?`)]];
// cards, choices, full sentence asked for
const LEVELS=[['Preschool (3–5)',5,2],['Kindergarten (5–6)',7,3],['First Grade (6–7)',8,4]];
const level=()=>LEVELS[get('bdlevel',1)]||LEVELS[1];
const Ear=window.SpeechRecognition||window.webkitSpeechRecognition, micOn=()=>!!Ear&&get('bdenmic',false);
let ear=null;const quiet=()=>{try{ear&&ear.abort()}catch(e){}ear=null};
const clear=()=>app.querySelector('.dock')?.remove(); // the lesson screens need the whole height
const screenEn=screen;screen=back=>{quiet();screenEn(back)};
/* always spoken in English, whatever language the app is in */
const speak=x=>{const was=lang;lang='en';say(x);lang=was};
const line=(x,hi)=>{const p=txt('div','panel en',x);p.onclick=()=>speak(x);if(hi)txt('small','en-hi',hi,p);return p};
const picture=r=>r[1][0]==='#'?`<i class="en-dot" style="background:${r[1]}"></i>`:`<b class="${[...r[1]].length>3?'en-many':'en-big'}">${r[1]}</b>`;
const SAME={'1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten',won:'one',to:'two',too:'two',for:'four',ate:'eight',son:'sun',read:'red',blew:'blue',i:'eye',eye:'eyes',eyes:'eyes',ears:'ear',hands:'hand',feet:'foot',teeth:'tooth'};
const norm=s=>String(s).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(w=>SAME[w]||w);
/* a mic button that only ever praises or asks to try again */
function mic(words,onYes){if(!micOn())return;const note=txt('div','warn','');const b=btn('soft en-mic','🎤 Say it',()=>{if(ear)return;try{speechSynthesis.cancel();if(typeof hushMine==='function')hushMine()}catch(e){}
  const r=ear=new Ear();r.lang='en-IN';r.maxAlternatives=5;b.textContent='👂 I am listening…';let heard=false;
  r.onresult=e=>{heard=true;const got=[...e.results[0]].flatMap(a=>norm(a.transcript));const hit=words.find(w=>got.includes(norm(w)[0]));if(hit){note.textContent='🎉 Very good!';beep([660,990]);speak('Very good!');onYes&&onYes(hit)}else{note.textContent='Good try! Say it once more.';speak('Good try! Say it once more.')}};
  r.onerror=()=>{note.textContent='I could not hear you. Tap a picture instead.'};r.onend=()=>{if(ear===r)ear=null;b.textContent='🎤 Say it'};
  try{r.start()}catch(e){ear=null;b.textContent='🎤 Say it'}})}
function menu(){screen(true);txt('h2','','🗣️ Learn English');speak('Let us learn English.');const g=el('div','grid','');TOPICS.forEach(([id,e,en,hi],i)=>btn('tile c'+i%6,`<span>${e}</span><small>${en}<br>${hi}</small>${get('bdendone',{})[id]?'<em>✔</em>':''}`,()=>go(()=>chat(i)),g));txt('div','warn',level()[0])}
/* 1. small talk */
function chat(t){screen(true);clear();const q='Hello! How are you today?';txt('h2','','👋 Hello');el('div','',robo(130));line(q,'नमस्ते! आज तुम कैसे हो?');speak(q);const g=el('div','grid three','');
 const pick=(w)=>{const c=[['happy','I am glad you are happy!'],['sleepy','Let us wake up with a game!'],['hungry','Eat something tasty after this game.']].find(v=>v[0]===w);speak(c[1]);swap(()=>ready(t,c[1]))};
 [['😊','happy'],['😴','sleepy'],['😋','hungry']].forEach(([e,w],i)=>btn('tile c'+i,`<span>${e}</span><small>I am ${w}.</small>`,()=>pick(w),g));mic(['happy','sleepy','hungry'],pick)}
function ready(t,reply){screen(true);clear();el('div','',robo(150));line(reply);const list=shuffle(TOPICS[t][4].slice()).slice(0,level()[1]);btn('go','▶ Let us learn',()=>go(()=>card(t,list,0)))}
/* 2. new words */
function card(t,list,i){screen(true);clear();const r=list[i];txt('div','warn',`${i+1} / ${list.length}`);const p=el('button','en-card',picture(r)+`<strong>${r[0]}</strong>`);const tell=()=>speak(r[3]);p.onclick=tell;line(r[3],r[2]);tell();mic([r[0]]);
 btn('go','Next ▶',()=>swap(()=>i+1<list.length?card(t,list,i+1):round(t,list,0,false)))}
/* 3. practice (find the word) and 4. questions */
function round(t,list,i,asking){const rounds=Math.min(4,list.length);if(i===0)list=shuffle(list.slice());screen(true);clear();const r=list[i],q=asking?r[4]:`Find ${t===1||t===3?'':'the '}${r[0]}.`;
 txt('h2','',asking?'❓ Answer me':'🎯 Practice');el('div','',robo(96));line(q);if(asking&&t===3)el('div','en-many',r[1]);speak(q);let done=false;
 const others=shuffle(TOPICS[t][4].filter(o=>o[0]!==r[0])).slice(0,level()[2]-1),g=el('div',level()[2]===3?'grid three':'grid','');
 const right=()=>{if(done)return;done=true;const a=asking?(t===3?r[3]:t===1?`It is ${r[0]}.`:t===2&&r[3].includes('. ')?r[3].split('. ')[1]:r[3].split('. ')[0]+'.'):'Well done!';beep([660,990]);speak(a);const p=line('🎉 '+a);p.scrollIntoView({block:'nearest'});
  whenQuiet(()=>swap(()=>{if(i+1<rounds)return round(t,list,i+1,asking);if(!asking)return round(t,list,0,true);finish(t)}),2200,()=>p.isConnected)};
 shuffle([r,...others]).forEach((o,n)=>btn('tile c'+n,asking&&t===3?`<small class="en-word">${o[0]}</small>`:t===1&&asking?picture(o)+`<small>${o[0]}</small>`:picture(o),function(){if(o===r)return right();this.classList.add('no');beep([300,220]);speak(`That is ${o[0]}. Try once more.`)},g));
 mic([r[0]],right)}
function finish(t){screen(true);clear();const done=get('bdendone',{});done[TOPICS[t][0]]=1;put('bdendone',done);el('div','',robo(170,'win'));const m='Wonderful! You did it!';line(m,'शाबाश!');speak(m);party();btn('go','🗣️ More topics',()=>go(menu))}
/* grown-ups: level and microphone */
const parentsEn=parents;parents=()=>{parentsEn();txt('h2','','🗣️ Learn English');const row=el('div','row','');LEVELS.forEach(([n],i)=>btn(get('bdlevel',1)===i?'go':'soft',n,()=>{put('bdlevel',i);parents()},row));
 txt('div','warn',Ear?'With the microphone on, your child can answer by speaking. The phone usually sends the voice to Google to understand it. Bal Duniya does not keep it.':'This phone cannot recognise speech. The games work by tapping.');
 if(Ear){const on=get('bdenmic',false);btn(on?'soft':'go',on?'Microphone is ON · tap to switch off':'Turn the microphone on',()=>{put('bdenmic',!on);parents()})}};
const homeEn=home;home=()=>{homeEn();if(app.querySelector('.en-open'))return;const at=app.querySelector('.cb-open')||app.querySelector('.grid');if(!at)return;const b=el('button','soft en-open','🗣️ Learn English');b.onclick=()=>go(menu);at.before(b)};
if(!trail.length)home();
})();
