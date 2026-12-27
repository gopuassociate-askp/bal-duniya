// Expressive friends (characters-v2.json): every friend is drawn here with eyes that blink, brows, cheeks and five mouth shapes.
// The mouth follows the loudness of the ready-made voice; with the phone's voice it follows the syllables.
(()=>{
const TINK='#1E1B4B';
// id, Hindi, English, face colour, accent, greeting Hindi, greeting English, lip scale
const TOONS=[
 ['blue','ब्लू रोबो','Blue Robo','#38BDF8','#FFD60A','नमस्ते दोस्त! आज क्या खेलें?','Hello friend! What should we play today?',1],
 ['cat','पिंक कैट','Pink Cat','#F472B6','#FEF08A','म्याऊँ! तुम्हें देखकर बहुत खुशी हुई!','Meow! So happy to see you!',.9],
 ['owl','मैंगो उल्लू','Mango Owl','#F59E0B','#1E1B4B','हू-हू! आज एक नया रहस्य सुलझाएं?','Hoo-hoo! Ready to solve a mystery?',.95],
 ['dino','ग्रीन डिनो','Green Dino','#10B981','#FDE047','रॉर! चलो कुछ बड़ा करते हैं!','Roar! Let us do something awesome!',1.15],
 ['lion','सनी शेर','Sunny Lion','#FB923C','#FEF3C7','शाबाश दोस्त! आज तुम बहुत बहादुर लग रहे हो!','Hey friend! You look brave today!',1.1],
 ['elephant','स्काई हाथी','Sky Elephant','#60A5FA','#E0F2FE','नमस्ते! मेरी सूंड के साथ हाथ मिलाओ!','Hi! High-five with my trunk!',1],
 ['frog','मिंट मेंढक','Mint Frog','#4ADE80','#F472B6','टर्-टर्! कूदकर खेलें?','Ribbit! Want to hop and play?',1.1],
 ['rabbit','स्टार खरगोश','Star Rabbit','#C084FC','#FFFFFF','हैलो! मेरे कान तुम्हारी बात ध्यान से सुन रहे हैं!','Hello! My ears are listening closely!',.85],
 ['panda','क्लाउड पांडा','Cloud Panda','#E2E8F0','#1E293B','हग चाहिए? चलो आराम से खेलते हैं!','Need a hug? Let us play calmly together!',.9],
 ['monkey','जॉय बंदर','Joy Monkey','#B45309','#FDE68A','ही-ही! आज कौन सी शरारत करें?','Hehe! What fun trick shall we try today?',1.1],
 ['pink','गुलाबी रोबो','Pink Robo','#ff8fc8','#ffd60a','नमस्ते! आज क्या खेलें?','Hello! What shall we play?',1],
 ['tiger','बाघ','Tiger','#ffa531','#fff1d6','नमस्ते! चलो खेलें!','Hello! Let us play!',1.1],
 ['peacock','मोर','Peacock','#1f8fe0','#12b886','नमस्ते! चलो खेलें!','Hello! Let us play!',.95],
 ['girl','गुड़िया','Girl','#f6b98a','#ff4f81','नमस्ते! चलो खेलें!','Hello! Let us play!',1],
 ['boy','मुन्ना','Boy','#e8a877','#2fbf71','नमस्ते! चलो खेलें!','Hello! Let us play!',1]];
FRIENDS.splice(0,FRIENDS.length,...TOONS.map(t=>t.slice(0,5)));
const toon=id=>TOONS.find(t=>t[0]===id)||TOONS[0];
const S=`stroke="${TINK}" stroke-width="5" stroke-linejoin="round"`;
const ball=(x,y,r,f)=>C(x,y,r,f,S), egg=(x,y,a,b,f,e='')=>O(x,y,a,b,f,S+' '+e), shape=(d,f)=>P(d,f,S);
const two=fn=>fn(1)+`<g transform="translate(200 0) scale(-1 1)">${fn(0)}</g>`; // ears and the like, left and right
function toonParts(k,c,a){ // [behind the head, head, on the face]
 const head=egg(100,104,66,62,c);
 if(k==='blue'||k==='pink')return[two(()=>L('M58 52L44 24',TINK,6)+ball(42,20,9,a))+two(()=>R(22,86,20,38,9,a,S)),R(36,44,128,120,34,c,S),R(50,66,100,82,26,'#f4fbff',S)];
 if(k==='cat')return[two(()=>shape('M42 76L40 22L90 50Z',c)+P('M50 62L50 38L74 50Z',a)),head,two(()=>L('M60 130L26 124M60 140L28 146',TINK,3))+P('M92 122h16l-8 9Z',TINK)];
 if(k==='owl')return[two(()=>shape('M46 66L34 24L84 50Z',c))+two(()=>egg(36,132,18,34,'#d97706')),head,two(()=>C(74,98,29,'#fff7e0'))+shape('M90 116h20l-10 15Z','#ff8a00')];
 if(k==='dino')return[shape('M68 52L80 22L94 46L106 14L118 46L132 24L140 56Z',a),head,egg(100,138,42,24,'#a7f3d0')+C(86,126,3.5,TINK)+C(114,126,3.5,TINK)];
 if(k==='lion'){let m='';for(let i=0;i<12;i++){const t=i*Math.PI/6;m+=ball(100+68*Math.cos(t),104+66*Math.sin(t),21,'#c2410c')}return[m,head+two(()=>ball(52,56,15,c)),egg(100,134,32,22,a)+P('M90 120h20l-10 10Z',TINK)]}
 if(k==='elephant')return[two(()=>egg(36,100,34,46,c)+O(36,100,20,31,'#fbcfe8')),head,shape('M88 112C86 142 92 164 112 170C128 174 136 160 126 154C118 160 110 154 112 112Z',c)];
 if(k==='frog')return[two(()=>ball(68,54,28,c)),egg(100,112,70,56,c),two(()=>O(46,128,10,6,a,'opacity=".6"'))];
 if(k==='rabbit')return[two(()=>`<g transform="rotate(-10 72 40)">${egg(72,34,17,46,c)+O(72,34,8,32,a)}</g>`),head,egg(100,134,28,19,a)+O(100,123,8,6,'#ff7aa8')];
 if(k==='panda')return[two(()=>ball(48,54,24,a)),head,two(()=>`<g transform="rotate(24 74 100)">${O(74,100,22,27,a)}</g>`)+O(100,122,9,6,TINK)];
 if(k==='monkey')return[two(()=>ball(34,100,25,c)+C(34,100,13,a)),head,P('M100 68C78 46 46 66 52 96C36 126 66 162 100 160C134 162 164 126 148 96C154 66 122 46 100 68Z',a)+C(93,120,3.5,TINK)+C(107,120,3.5,TINK)];
 if(k==='tiger')return[two(()=>ball(52,52,21,c)+C(52,52,9,a)),head,egg(100,134,34,23,a)+two(()=>L('M38 92l18 5M40 112l18 1',TINK,7))+L('M88 48l4 16M112 48l-4 16M100 44v18',TINK,7)+P('M90 120h20l-10 9Z',TINK)];
 if(k==='peacock'){let f='';for(let i=0;i<7;i++){const t=Math.PI*(1.0+i/6),x=100+78*Math.cos(t),y=112+84*Math.sin(t);f+=L(`M100 110L${x} ${y}`,'#0f766e',6)+ball(x,y,17,a)+C(x,y,8,'#1d4ed8')+C(x,y,3,'#fde047')}return[f,egg(100,106,56,56,c)+L('M100 52v-16',TINK,4)+C(100,32,7,a),shape('M91 118h18l-9 13Z','#f59e0b')]}
 const hair=k==='girl'?two(()=>ball(36,126,19,'#4a2511'))+egg(100,94,76,70,'#4a2511'):'';
 return[hair,head,(k==='girl'?P('M38 92C50 36 150 36 162 92C128 82 112 62 100 58C86 74 64 86 38 92Z','#4a2511')+ball(100,42,11,a):P('M36 86C40 30 160 30 164 86C140 66 116 76 100 56C90 74 62 70 36 86Z','#3b2314'))+L('M95 121q5 4 10 0',TINK,3)]}
const MOUTHS=(y,n)=>`<g class="v v-sad">${L(`M84 ${y+12}q16 -15 32 0`,TINK,5)}</g><g class="v v-rest">${L(`M84 ${y}q16 13 32 0`,TINK,5)}</g><g class="v v-small">${egg(100,y+4,13,7,'#7a1f3d')}</g><g class="v v-open">${egg(100,y+6,15,16,'#7a1f3d')+O(100,y+14,9,6,'#ff6b8f')}</g><g class="v v-round">${egg(100,y+5,9,13,'#7a1f3d')}</g><g class="v v-smile_talk">${shape(`M80 ${y-3}Q100 ${y+32} 120 ${y-3}Q100 ${y+5} 80 ${y-3}Z`,'#7a1f3d')+O(100,y+11,9,4,'#ff6b8f')}</g>`;
function toonSvg(size,mood,id,on){const t=toon(id),[k,,en,c,a]=t,z=mood==='sleep',w=mood==='win',[back,head,front]=toonParts(k,c,a);
 const eyeY=k==='frog'?54:98,ex=k==='frog'?68:74,mouthY=k==='frog'?112:k==='elephant'?126:k==='owl'?142:k==='dino'?134:136;
 const eye=x=>`<g class="eye">${egg(x,eyeY,15.5,18,'#fff')}<g class="pupil">${C(x,eyeY+2,10,TINK)+C(x+4,eyeY-3,4,'#fff')+C(x-4,eyeY+6,1.8,'#fff')}</g></g>`;
 const emoji=(e,x,y,s)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${e}</text>`;
 const mouth=k==='elephant'?`<g transform="translate(-38 6) scale(.9)">${MOUTHS(mouthY,k)}</g>`:MOUTHS(mouthY,k);
 const hat=w||(!z&&on.hat==='crown')?emoji('👑',100,54,52):!z&&on.hat==='party'?emoji('🥳',100,48,46):'';
 return `<svg data-k="${k}" data-mood="${mood}" data-v="rest" class="robo toon${w?' win':''}${z?' sleep':''}" viewBox="0 -6 200 222" width="${size}" height="${size*1.11}" role="img" aria-label="${en}">`+
  `<ellipse cx="100" cy="212" rx="60" ry="8" fill="${TINK}" opacity=".09"/>${on.cape?emoji('🧣',44,200,56):''}<g class="breathe">${egg(100,180,40,30,c)+`<g class="arm al">${egg(56,184,11,23,c)}</g><g class="arm ar">${egg(144,184,11,23,c)}</g>`}<g class="tilt">${'<g class="ears">'+back+'</g>'+head+'<g class="face">'+front}`+
  two(()=>O(52,126,12,7,'#ff5d8f','class="blush"'))+eye(ex)+eye(200-ex)+`<g class="brow left">${L(`M${ex-14} ${eyeY-27}q14 -7 28 0`,TINK,5)}</g><g class="brow right">${L(`M${186-ex} ${eyeY-27}q14 -7 28 0`,TINK,5)}</g>`+mouth+`<g class="hearts"><text x="${ex}" y="${eyeY+12}" font-size="34" text-anchor="middle">💖</text><text x="${200-ex}" y="${eyeY+12}" font-size="34" text-anchor="middle">💖</text></g>`+
  (on.glasses?emoji('👓',100,eyeY+20,76):'')+hat+`</g></g>${on.bow?emoji('🎀',100,190,40):''}</g>${z?emoji('💤',170,44,44):''}</svg>`}
mascot=(size=150,mood='happy',id=friend,on=id===friend?wear:{})=>toonSvg(size,mood,id,on);
/* the chosen friend says its own hello */
const homeGreet=home;home=()=>{const t_=toon(friend);HELLO.hi[0]=t_[5];HELLO.en[0]=t_[6];homeGreet()};
/* shared feelings: what happens in the app shows on every face */
let emotionTimer=0;function feel(e,ms){document.body.dataset.emo=e;clearTimeout(emotionTimer);if(ms)emotionTimer=setTimeout(()=>delete document.body.dataset.emo,ms)}
const screenFeel=screen;screen=back=>{feel('idle',1);screenFeel(back)};
const partyFeel=party;party=(...x)=>{partyFeel(...x);feel('win',2600)};
const beepFeel=beep;beep=n=>{beepFeel(n);if(String(n)==='220'||String(n)==='300,220')feel('confused',1600)};
const replyFeel=feelReply;feelReply=f=>{replyFeel(f);feel({happy:'happy',sleepy:'sleepy',grumpy:'listening',bored:'happy'}[f.id]||'listening')};
addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&/🎤|🎙️|👂/.test(b.textContent))setTimeout(()=>feel('listening',6000),50)},true);
/* mouth: loudness of the ready clip, else syllables of the words being spoken */
let spoken='',began=0;const envelopes={};
const sayFace=say;say=x=>{spoken=String(x);began=performance.now();sayFace(x)};
function envelope(src){if(envelopes[src]!==undefined)return envelopes[src];envelopes[src]=null;fetch(src).then(r=>r.arrayBuffer()).then(b=>new OfflineAudioContext(1,1,22050).decodeAudioData(b)).then(d=>{const s=d.getChannelData(0),step=d.sampleRate/20|0,v=[];for(let i=0;i<s.length;i+=step){let q=0;for(let j=i;j<Math.min(i+step,s.length);j++)q+=s[j]*s[j];v.push(Math.sqrt(q/step))}const top=Math.max(.01,...v);envelopes[src]=v.map(n=>n/top)}).catch(()=>{});return null}
let shape_='rest';
function viseme(){const scale=toon(friend)[7],clip=typeof sound!=='undefined'&&sound&&!sound.paused&&!sound.ended?sound:null;
 const letters=[...spoken].filter(ch=>/[\p{L}\p{M}]/u.test(ch));const at_=clip&&clip.duration?Math.floor(letters.length*clip.currentTime/clip.duration):Math.floor((performance.now()-began)/85);const ch=letters[at_%Math.max(1,letters.length)]||'';
 let level=null;if(clip){const v=envelope(clip.src);if(v)level=(v[Math.floor(clip.currentTime*20)]||0)*scale}
 if(level===null)level=[.2,.75,.45,.9,.3,.6][Math.floor((performance.now()-began)/170)%6]*scale;
 if(level<.12)return 'rest';if(/[ोूुउऊओौou]/i.test(ch))return 'round';if(level>.62)return 'open';return document.body.dataset.emo==='win'?'smile_talk':'small'}
setInterval(()=>{const talking_=document.body.classList.contains('talking');const next=talking_?viseme():'rest';if(next===shape_&&!talking_)return;shape_=next;document.querySelectorAll('svg.toon').forEach(s=>s.dataset.v=next)},80);
/* blinking, at uneven moments */
(function blink(){setTimeout(()=>{if(!calm){document.body.classList.add('blinking');setTimeout(()=>document.body.classList.remove('blinking'),140)}blink()},2600+Math.random()*2200)})();
if(!trail.length)home();
window.feel=feel;
})();
