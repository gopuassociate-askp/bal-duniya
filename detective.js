// जासूस पहेली: three people, one owner. The clue lies on the owner's table. Each game is mixed afresh.
(()=>{
const LEASH='<svg viewBox="0 0 64 64" class="dt-leash"><ellipse cx="16" cy="15" rx="11" ry="12" fill="none" stroke="#d7263d" stroke-width="7"/><path d="M24 24C40 30 14 40 26 48S46 42 46 48" fill="none" stroke="#d7263d" stroke-width="7" stroke-linecap="round"/><rect x="42" y="45" width="10" height="11" rx="3" fill="#c9ced6" stroke="#4a5060" stroke-width="2"/><circle cx="51" cy="57" r="5" fill="none" stroke="#4a5060" stroke-width="3"/></svg>';
// id, what is asked about, clue, question, why, clues of other cases that would also fit (never shown here)
const CASES=[
 ['dog','🐕',LEASH,'कुत्ते का मालिक कौन है?','Who owns the dog?','पट्टा इनकी मेज़ पर है। कुत्ता इन्हीं का है!','The leash is on this table!',[]],
 ['bone','🐕','🦴','इस कुत्ते को खाना कौन खिलाता है?','Who feeds this dog?','हड्डी इनके पास है, कुत्ता इन्हीं का दोस्त है!','The bone is here!',[]],
 ['cat','🐈','🧶','बिल्ली किसकी है?','Whose cat is it?','ऊन का गोला! बिल्ली इसी से खेलती है।','Cats play with yarn!',['stitch','kite']],
 ['rabbit','🐇','🥕','खरगोश किसका है?','Whose rabbit is it?','गाजर इनके पास है। खरगोश को गाजर पसंद है!','Rabbits love carrots!',[]],
 ['monkey','🐒','🍌','बंदर किसके पास जाएगा?','Who will the monkey go to?','केला देखकर बंदर इन्हीं के पास जाएगा!','The monkey wants the banana!',[]],
 ['parrot','🦜','🌶️','तोता किसका है?','Whose parrot is it?','हरी मिर्च! तोते को मिर्च बहुत पसंद है।','Parrots love chillies!',[]],
 ['cow','🐄','🪣','गाय का दूध कौन निकालेगा?','Who will milk the cow?','बाल्टी इनके पास है!','Here is the bucket!',['plant']],
 ['bike','🚲','⛑️','साइकिल किसकी है?','Whose bicycle is it?','हेलमेट इनके पास है। साइकिल इन्हीं की है!','The helmet gives it away!',[]],
 ['car','🚗','🔑','गाड़ी किसकी है?','Whose car is it?','चाबी इनकी मेज़ पर है!','The key is here!',['lock']],
 ['ball','⚽','👟','फ़ुटबॉल कौन खेलने आया है?','Who has come to play football?','खेलने के जूते इनके पास हैं!','These are sports shoes!',[]],
 ['paint','🖼️','🖌️','यह चित्र किसने बनाया?','Who painted this picture?','रंगने वाला ब्रश इनके पास है!','Here is the paint brush!',['photo','school','letter']],
 ['kite','🪁','🧵','पतंग किसकी है?','Whose kite is it?','डोर की चरखी इनके पास है!','Here is the string!',['stitch','cat']],
 ['letter','✉️','🖊️','चिट्ठी किसने लिखी?','Who wrote the letter?','क़लम इनके पास है!','Here is the pen!',['paint','school']],
 ['book','📕','👓','यह किताब कौन पढ़ रहा था?','Who was reading the book?','पढ़ने का चश्मा इनके पास है!','Reading glasses are here!',[]],
 ['photo','🏞️','📷','यह फ़ोटो किसने खींची?','Who took this photo?','कैमरा इनके पास है!','Here is the camera!',['paint']],
 ['swim','🏊','🤿','तैरने कौन आया है?','Who has come to swim?','तैरने का चश्मा इनके पास है!','Here are the swimming goggles!',['book']],
 ['fish','🐟','🎣','यह मछली किसने पकड़ी?','Who caught the fish?','मछली पकड़ने की छड़ इनके पास है!','Here is the fishing rod!',[]],
 ['school','🏫','✏️','स्कूल का काम कौन कर रहा है?','Who is doing school work?','पेंसिल इनके पास है!','Here is the pencil!',['paint','letter']],
 ['stitch','👗','🪡','यह फ़्रॉक किसने सिली?','Who stitched this dress?','सुई-धागा इनके पास है!','Here is the needle!',['kite','cat']],
 ['chair','🪑','🔨','कुर्सी किसने ठीक की?','Who repaired the chair?','हथौड़ी इनके पास है!','Here is the hammer!',[]],
 ['stars','🌟','🔭','रात को तारे कौन देखता है?','Who watches the stars?','दूरबीन इनके पास है!','Here is the telescope!',[]],
 ['plant','🪴','🌱','यह पौधा किसने लगाया?','Who planted this?','नन्हे पौधे इनके पास हैं!','Here are the seedlings!',['cow']],
 ['gift','🎁','🎀','यह तोहफ़ा किसने सजाया?','Who wrapped the gift?','रिबन इनके पास है!','Here is the ribbon!',[]],
 ['lock','🔒','🗝️','ताला कौन खोलेगा?','Who can open the lock?','पुरानी चाबी इनके पास है!','Here is the old key!',['car']],
 ['cricket','🏏','🧢','क्रिकेट कौन खेलने आया है?','Who has come to play cricket?','खिलाड़ी वाली टोपी इनके पास है!','Here is the player cap!',[]],
 ['cook','🍲','🥄','खाना किसने बनाया?','Who cooked the food?','बड़ा चम्मच इनके पास है!','Here is the spoon!',[]],
 ['music','🎵','🎸','गाना कौन बजा रहा था?','Who was playing music?','गिटार इनके पास है!','Here is the guitar!',[]],
 ['drum','🎶','🥁','ढोल किसने बजाया?','Who played the drum?','ढोल इनके पास है!','Here is the drum!',['music']],
 ['train','🚂','🎫','रेलगाड़ी से कौन जाएगा?','Who will take the train?','टिकट इनके पास है!','Here is the ticket!',[]],
 ['rain','🌧️','☂️','बारिश में कौन बाहर जाएगा?','Who will go out in the rain?','छाता इनके पास है!','Here is the umbrella!',[]],
 ['cold','❄️','🧣','ठंड में घूमने कौन जाएगा?','Who is going out in the cold?','मफ़लर इनके पास है!','Here is the muffler!',[]],
 ['teeth','🦷','🪥','दाँत साफ़ करने कौन जा रहा है?','Who is going to brush teeth?','टूथब्रश इनके पास है!','Here is the toothbrush!',[]],
 ['bath','🛁','🧼','नहाने कौन जा रहा है?','Who is going for a bath?','साबुन इनके पास है!','Here is the soap!',[]],
 ['night','🌙','🔦','अँधेरे में रास्ता कौन देखेगा?','Who can see in the dark?','टॉर्च इनके पास है!','Here is the torch!',[]],
 ['cut','📄','✂️','काग़ज़ किसने काटा?','Who cut the paper?','कैंची इनके पास है!','Here are the scissors!',[]],
 ['sick','🤒','🩺','डॉक्टर कौन है?','Who is the doctor?','डॉक्टर वाला आला इनके पास है!','Here is the stethoscope!',[]],
 ['post','📮','📦','डाकघर कौन जा रहा है?','Who is going to the post office?','पार्सल इनके पास है!','Here is the parcel!',[]],
 ['shop','🏪','🛒','बाज़ार से सामान कौन लाएगा?','Who will do the shopping?','सामान की गाड़ी इनके पास है!','Here is the shopping cart!',[]],
 ['flower','🌸','💐','फूल कौन देने आया है?','Who has brought flowers?','गुलदस्ता इनके पास है!','Here is the bouquet!',[]],
 ['game','🎲','♟️','शतरंज कौन खेलेगा?','Who will play chess?','शतरंज की गोटी इनके पास है!','Here is the chess piece!',[]]];
const PEOPLE=['👩','👨','👧','👦','👵','👴'],PLAIN=['☕','🍎','🧃','🍪','📰','⌚','🍕','🍦','🎈','🧢'];
const PLACES=[['🌳','🌷','#bdf0a8'],['☕','🪴','#ffe1b8'],['🏖️','🌴','#bfe9ff'],['🏠','🛋️','#ffd6e6'],['🏫','🔔','#fff2a8'],['🎪','🎡','#e3d4ff']];
let last='';
const count=()=>get('bdcases',{});
function game(){screen(true);app.querySelector('.dock')?.remove();const seen=count(),solved=Object.values(seen).reduce((a,b)=>a+b,0),level=solved<5?0:solved<15?1:2;
 const c=shuffle(CASES.filter(x=>x[0]!==last)).sort((a,b)=>(seen[a[0]]||0)-(seen[b[0]]||0))[0];last=c[0];
 const [id,thing,clue,qh,qe,wh,we,clash]=c,right=rnd(3);let place,people,key,tries=0;
 do{place=rnd(PLACES.length);people=shuffle(PEOPLE.slice()).slice(0,3);key='d:'+id+':'+place+':'+people[right]}while(window.bdPlayed?.has(key)&&++tries<60);window.bdPlayed?.add(key);const P=PLACES[place];
 // from the second level the other tables hold clues that belong to other mysteries
 const tricky=shuffle(CASES.filter(x=>x[0]!==id&&x[2]!==clue&&!clash.includes(x[0])&&!x[7].includes(id)&&x[1]!==thing).map(x=>x[2])),plain=shuffle(PLAIN.slice());
 const items=people.map((_,i)=>{const own=i===right?clue:level?tricky.pop():plain.pop();const set=[own];if(level>1)set.push(plain.pop());return shuffle(set)});
 const title=txt('h2','','🕵️ '+L2(qh,qe));say(L2(qh,qe));
 const stage=el('div','dt-stage','');stage.style.background=`linear-gradient(#eaf7ff 0 38%,${P[2]} 38%)`;el('div','dt-deco',`<span>${P[0]}</span><span>${P[1]}</span>`,stage);const row=el('div','dt-row','',stage);
 let wrong=0,done=false;const msg=txt('div','panel',L2('ध्यान से देखो, फिर A, B या C दबाओ','Look carefully, then tap A, B or C'));
 const cards=people.map((who,i)=>{const b=btn('dt-card',`<b>${'ABC'[i]}</b><span class="who">${who}</span><span class="table">${items[i].map(x=>`<i${x===clue?' class="clue"':''}>${x}</i>`).join('')}</span>`,()=>{if(done)return;
   if(i!==right){b.classList.add('no');beep([300,220]);msg.textContent=L2('फिर से देखो! मेज़ पर क्या रखा है?','Look again! What is on the table?');say(msg.textContent);if(++wrong>1)cards[right].classList.add('glow');return}
   done=true;b.classList.add('yes');beep([660,990]);const n=count();n[id]=(n[id]||0)+1;put('bdcases',n);msg.textContent=L2(wh,we);say(msg.textContent);
   if((solved+1)%5===0){party();fireworks()}next.hidden=false;next.scrollIntoView({behavior:'smooth',block:'end'})},row);return b});
 el('div','dt-pet',thing,stage);
 const next=btn('go',L2('अगली पहेली ▶','Next mystery ▶'),()=>swap(game));next.hidden=true;
 txt('div','warn',`🕵️ ${solved} · ${L2('स्तर','Level')} ${level+1}`)}
window.bdDetective=game;
const add=before=>{if(app.querySelector('.dt-open'))return;const at=app.querySelector(before)||app.querySelector('.grid');if(!at)return;const b=el('button','soft dt-open','🕵️ '+L2('जासूस पहेली','Detective puzzles'));b.onclick=()=>go(game);at.before(b)};
const homeDt=home;home=()=>{homeDt();add('.en-open')};
const puzzleDt=puzzle;puzzle=()=>{puzzleDt();add('.board')};
if(!trail.length)home();
})();
