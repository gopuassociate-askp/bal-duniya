// जादुई खेल, from nextgen-games.json. The motion sensor is read only while the statue game is open; nothing is saved or sent.
let NG=null;fetch('nextgen-games.json').then(r=>r.json()).then(d=>NG=d).catch(()=>{});
const ngNext=(key,list)=>list[get(key,0)%list.length],ngDone=key=>put(key,get(key,0)+1);
const ngButton=(label,fn)=>btn('go','▶ '+label,()=>swap(fn));
function ngPing(f,ms=180,type='triangle'){try{beep([]);const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.22,s);g.gain.exponentialRampToValueAtTime(.001,s+ms/1000);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+ms/1000)}catch(e){}}
/* timers that end when the screen changes */
function ngClock(){const ids=[];release=()=>{ids.forEach(i=>{clearTimeout(i);clearInterval(i)});ids.length=0};return{after:(ms,f)=>ids.push(setTimeout(f,ms)),every:(ms,f)=>{const i=setInterval(f,ms);ids.push(i);return i}}}
function magicHome(){screen(true);txt('h2','','✨ '+L2('जादुई खेल','Magic games'));el('div','',robo(120));
 labTiles([['c0','🕺',L2('स्टैच्यू बनो','Statue'),ngStatue],['c1','🐞',IL(NG.roboMemoryLeak,'title'),bugHunt],['c3','🥁',IL(NG.soundArchitect,'title'),beatGrid],['c4','🔦',IL(NG.shadowAndScale,'title'),shadows],['c0','🤫',L2('बातों की पहेली','Clue game'),telephone],['c1','🔐',L2('तिजोरी','Secret vault'),vault]])}
/* statue: dance, then keep the phone still */
function ngStatue(){screen(true);const S=NG.freezeAndPose,V=S.voiceTags,r=ngNext('bdstatue',S.rounds);txt('h2','','🕺 '+L2('स्टैच्यू बनो','Freeze statue'));const face=el('div','statue','🕺'),msg=txt('div','panel',IL(S,'intro'));say(msg.textContent);
 const start=btn('go','▶ '+L2('संगीत बजाओ','Play the music'),async()=>{start.remove();hushMine();const C=ngClock();let moved=0,seen=0,watching=false,last=null;
  try{if(window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission)await DeviceMotionEvent.requestPermission()}catch(e){}
  const onMove=e=>{const a=e.acceleration;let m=null;if(a&&a.x!==null)m=Math.hypot(a.x,a.y,a.z);else{const g=e.accelerationIncludingGravity;if(g&&g.x!==null){const v=[g.x,g.y,g.z];if(last)m=Math.hypot(v[0]-last[0],v[1]-last[1],v[2]-last[2]);last=v}}if(m===null)return;if(watching){seen++;moved=m>S.stillThresholdAccel?moved+1:moved}};
  addEventListener('devicemotion',onMove);const stopClock=release;release=()=>{removeEventListener('devicemotion',onMove);stopClock()};
  const tune=[523,659,784,659,880,784,659,587];let i=0;face.classList.add('dance');face.textContent='🕺';msg.textContent='🎵 '+L2('नाचो!','Dance!');const music=C.every(60000/r.tempoBpm,()=>ngPing(tune[i++%tune.length],220));
  C.after(r.musicMs,()=>{clearInterval(music);face.classList.remove('dance');face.textContent='🗿';msg.textContent=IL(V,'freeze')+' '+IL(r,'pose');say(msg.textContent);
   C.after(2600,()=>{watching=true;C.after(S.freezeDurationSec*1000,()=>{watching=false;stopSensor();ngDone('bdstatue');
    if(moved>=3){msg.textContent=IL(V,'moved');say(msg.textContent);face.textContent='😄'}else{msg.textContent='🎉 '+IL(V,'won');say(IL(V,'won'));party();face.textContent='🏆'}
    if(!seen)txt('div','warn',L2('इस फ़ोन का हिलने वाला सेंसर नहीं मिला। बड़े देखें कि बच्चा रुका या नहीं।','No motion sensor found. A grown-up can judge who stayed still.'));ngButton(L2('फिर नाचो','Dance again'),ngStatue)})})})})}
/* bug hunt: tap the card that does not belong */
function bugHunt(){screen(true);const G=NG.roboMemoryLeak,V=G.voiceTags,x=ngNext('bdbug',G.levels);txt('h2','','🐞 '+IL(G,'title'));el('div','',robo(110));const msg=txt('div','panel',IL(G,'prompt'));say(msg.textContent);const C=ngClock(),g=el('div','row','');let over=false;
 /* in a swapped pair (5 before 4) either of the two is a fair answer */
 const also={bug_count:4,bug_days:4}[x.id];
 x.sequence.forEach((v,i)=>{const b=btn('soft bug',v==='10'?'🔟':v,()=>{if(over)return;if(i!==x.bugIndex&&i!==also){beep([220]);return say(IL(V,'retry'))}over=true;ngDone('bdbug');b.classList.add('yes');stopSensor();msg.textContent='🎉 '+IL(x,'fix');say(IL(V,'found')+' '+IL(x,'fix'));party();ngButton(L2('अगला बग','Next bug'),bugHunt)},g)});
 C.after(G.timeLimitSec*1000,()=>{if(!over){const s=L2('कोई जल्दी नहीं। एक-एक कार्ड पढ़ो।','No hurry. Read one card at a time.');msg.textContent=s;say(s)}})}
/* beat grid */
function beatGrid(){screen(true);const B=NG.soundArchitect;txt('h2','','🥁 '+IL(B,'title'));const msg=txt('div','panel',L2('खाने दबाओ, फिर चलाओ','Tap the boxes, then play'));say(msg.textContent);const C=ngClock();
 let target=null,playing=false;const mine_=Object.fromEntries(B.tracks.map(t=>[t.id,[0,0,0,0]])),cells={},board=el('div','beats','');
 B.tracks.forEach(t=>{const head=el('b','',t.icon+'<small>'+choose(t)+'</small>',board);cells[t.id]=mine_[t.id].map((_,i)=>btn('beat','',()=>{if(playing)return;mine_[t.id][i]^=1;cells[t.id][i].style.background=mine_[t.id][i]?t.color:'';if(mine_[t.id][i])ngPing(t.freq,250)},board))});
 const play=(grid,done)=>{if(playing)return;playing=true;hushMine();let i=0;const gap=60000/B.bpm;const step=()=>{B.tracks.forEach(t=>{cells[t.id].forEach(c=>c.classList.remove('now'));if(i<B.beats*2){const k=i%B.beats;cells[t.id][k].classList.add('now');if(grid[t.id][k])ngPing(t.freq,260)}});if(i++<B.beats*2)C.after(gap,step);else{playing=false;done&&done()}};step()};
 const check=()=>{if(!target)return;if(B.tracks.every(t=>String(target.grid[t.id])===String(mine_[t.id]))){ngDone('bdbeat');const s=L2('शाबाश! बिल्कुल वही ताल!','Well done! The same beat!');msg.textContent='🎉 '+s;say(s);party();target=null}else{const s=L2('थोड़ा अलग है, फिर सुनो','A little different, listen again');msg.textContent=s;say(s)}};
 btn('go','▶ '+L2('मेरी धुन चलाओ','Play my beat'),()=>play(mine_,check));
 btn('soft','👂 '+L2('ताल सुनो और दोहराओ','Hear a beat and copy it'),()=>{target=ngNext('bdbeat',B.challengePatterns);msg.textContent=choose(target);play(target.grid)})}
/* shadows */
function shadows(){screen(true);const S=NG.shadowAndScale,x=ngNext('bdshadow',S.puzzles);txt('h2','','🔦 '+IL(S,'title'));const msg=txt('div','panel',IL(S,'prompt'));say(msg.textContent);el('div','silhouette',`<span style="transform:rotate(${x.rotateDeg}deg)">${x.icon}</span>`);const g=el('div','grid three','');let over=false;
 shuffle(x.options.slice()).forEach((o,i)=>{const b=btn('tile c'+[1,3,4][i],`<span style="transform:rotate(${o.rotateDeg}deg)">${o.icon}</span>`,()=>{if(over)return;if(!o.isCorrect){beep([220]);return say(L2('ध्यान से देखो, फिर सोचो','Look carefully and think again'))}over=true;ngDone('bdshadow');b.classList.add('picked');const s=L2('शाबाश! सही परछाई!','Well done! The right shadow!');msg.textContent='🎉 '+s;say(s);party();ngButton(L2('अगली परछाई','Next shadow'),shadows)},g)})}
/* clue game for two */
function telephone(){screen(true);const W=NG.whisperingTelephone,card=W.cards[(get('bdclue',0)*5)%W.cards.length];txt('h2','','🤫 '+L2('बातों की पहेली','Clue game'));const msg=txt('div','panel',IL(W,'step1'));say(msg.textContent);const C=ngClock();
 const secret=el('div','secret',`<span>${card.icons.join(' ')}</span><small>${choose(card)}</small>`),bar=el('div','countdown','<i></i>');bar.firstChild.style.animationDuration=W.clueTimeSec+'s';
 const pass=()=>{stopSensor();secret.remove();bar.remove();go_.remove();msg.textContent=IL(W,'step2');say(msg.textContent);const g=el('div','grid','');let over=false;
  shuffle([card,...shuffle(W.cards.filter(c=>c!==card)).slice(0,3)]).forEach((o,i)=>{const b=btn('tile c'+[0,1,3,4][i],`<span class="pair">${o.icons.join('')}</span>`,()=>{if(over)return;if(o!==card){beep([220]);return say(L2('कोई बात नहीं, फिर सोचो','Think once more'))}over=true;ngDone('bdclue');b.classList.add('picked');const s=L2('वाह! दोनों की जीत!','Wow! You both win!');msg.textContent='🎉 '+s+' '+choose(card);say(s);party();ngButton(L2('अगला कार्ड','Next card'),telephone)},g)})};
 const go_=btn('go','🤝 '+L2('बता दिया, अब छुपाओ','Clue given, hide it'),pass);C.after(W.clueTimeSec*1000,()=>{const s=L2('अब फ़ोन दूसरे को दो','Now pass the phone');go_.textContent='🤝 '+s})}
/* tap-code vault */
function vault(){screen(true);const V=NG.secretTapCodeVault,x=ngNext('bdvault',V.levels),T=V.voiceTags;txt('h2','','🔐 '+L2('सीक्रेट तिजोरी','Secret vault'));const door=el('div','statue','🔒'),msg=txt('div','panel',IL(V,'prompt'));say(msg.textContent);
 const signs=p=>p.map(k=>k==='dot'?'●':'▬').join('  '),line=txt('div','panel seq',signs(x.pattern)),typed=txt('div','panel seq',' ');const C=ngClock(),cut=(V.dotMaxMs+V.dashMinMs)/2;let have=[],down=0,busy=false,open=false;
 const listen=()=>{if(busy||open)return;busy=true;hushMine();let at_=0;x.pattern.forEach(k=>{const ms=k==='dot'?160:650;C.after(at_,()=>{ngPing(520,ms,'square');door.classList.add('dance');C.after(ms,()=>door.classList.remove('dance'))});at_+=ms+320});C.after(at_,()=>busy=false)};
 btn('soft','👂 '+L2('धुन सुनो','Listen'),listen);
 const key=btn('go hold','👆 '+L2('यहाँ दबाओ','Press here'),()=>{});key.onpointerdown=e=>{if(busy||open)return;down=performance.now();key.setPointerCapture(e.pointerId);ngPing(520,120,'square')};key.oncontextmenu=e=>e.preventDefault();
 key.onpointerup=()=>{if(!down||open)return;have.push(performance.now()-down<cut?'dot':'dash');down=0;typed.textContent=signs(have);const i=have.length-1;
  if(have[i]!==x.pattern[i]){have=[];busy=true;say(IL(T,'listen'));C.after(1800,()=>{typed.textContent=' ';busy=false;listen()});return}
  if(have.length===x.pattern.length){open=true;ngDone('bdvault');door.textContent=x.reward;msg.textContent='🎉 '+IL(T,'open');say(IL(T,'open'));party();ngButton(L2('अगला ताला','Next lock'),vault)}}}
const extrasMagic=homeExtras;homeExtras=()=>{extrasMagic();const g=app.querySelector('.grid.menu');if(g&&NG){const name=L2('जादुई खेल','Magic games');btn('tile c4',`<span>✨</span><small>${name}</small>`,()=>{say(name);go(magicHome)},g)}};
