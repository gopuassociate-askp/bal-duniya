// A family voice: a grown-up records a few lines on the 🔒 screen and they replace the phone's voice. Kept on this phone only.
const MINE=[['praise1','शाबाश! बहुत बढ़िया!'],['praise2','वाह! तुमने कर दिखाया!'],['praise3','बहुत खूब, बेटा!'],['again1','कोई बात नहीं, फिर कोशिश करो।'],['again2','एक बार और सोचते हैं।'],['hello1','नमस्ते बेटा! आज क्या खेलें?'],['hello2','आओ, मेरे साथ खेलो!']];
let mine=get('bdvoice',{}),sound=null,recorder=null;
const pickMine=kind=>{const l=Object.keys(mine).filter(k=>k.startsWith(kind));return l.length?mine[l[Math.floor(Math.random()*l.length)]]:null};
function kindOf(x){if(lang!=='hi'||x.length>60)return null;if(HELLO.hi.includes(x))return 'hello';if(/कोई बात नहीं|फिर कोशिश|एक बार और|फिर सोच/.test(x)||x===t('again'))return 'again';if(/शाबाश|बहुत खूब|बहुत बढ़िया|बहुत अच्छी|वाह|सही जवाब|कर दिखाया/.test(x)||x===t('right')||x===t('yay')||x===t('crown'))return 'praise';return null}
function hushMine(){if(sound){sound.pause();sound=null}}
const sayPhone=say;
// ready-made lines in the chosen voice (voice/ folder); anything not made yet uses the phone's voice
let ready={};fetch('voice/list.json').then(r=>r.ok?r.json():{}).then(d=>ready=d).catch(()=>{});
const keyOf=x=>x.replace(/[^\p{L}\p{M}\p{N}]+/gu,'');
function readyFor(x){if(lang!=='hi')return null;const one=ready[keyOf(x)];if(one)return[one];const p=x.split(/[।.!?]+/).map(keyOf).filter(Boolean);return p.length&&p.every(k=>ready[k])?p.map(k=>ready[k]):null}
say=x=>{hushMine();const text=String(x),k=kindOf(text),own=k&&pickMine(k),made=own?null:readyFor(text),list=own?[own]:made&&made.map(f=>'voice/'+f+'.mp3');if(!list)return sayPhone(x);
 try{speechSynthesis.cancel()}catch(e){}const run=++talkRun;talking=true;saidAt=Date.now();document.body.classList.add('talking');
 const done=()=>{if(run===talkRun){talking=false;document.body.classList.remove('talking')}};
 const play=i=>{if(run!==talkRun)return;if(i>=list.length)return done();const a=sound=new Audio(list[i]);a.onended=()=>play(i+1);a.onerror=()=>{done();sayPhone(x)};a.play().catch(()=>{done();sayPhone(x)})};
 play(0);setTimeout(done,20000)};
const screenPlain=screen;screen=back=>{if(Date.now()-saidAt>300)hushMine();if(recorder&&recorder.state==='recording')recorder.stop();screenPlain(back)};
async function record(key,button,note){if(recorder&&recorder.state==='recording')return recorder.stop();
 try{const stream=await navigator.mediaDevices.getUserMedia({audio:true}),parts=[];recorder=new MediaRecorder(stream,{audioBitsPerSecond:32000});recorder.ondataavailable=e=>parts.push(e.data);
  recorder.onstop=()=>{stream.getTracks().forEach(s=>s.stop());const read_=new FileReader();read_.onload=()=>{mine[key]=read_.result;try{localStorage.setItem('bdvoice',JSON.stringify(mine))}catch(e){delete mine[key];note.textContent='Not saved: this phone has no room. Delete an old recording.';return}if(button.isConnected)parents()};read_.readAsDataURL(new Blob(parts,{type:recorder.mimeType}))};
  recorder.start();button.textContent='⏹ Stop';const r=recorder;setTimeout(()=>{if(r.state==='recording')r.stop()},6000)}
 catch(e){note.textContent='The microphone could not be opened. Open bal-duniya.vercel.app in Chrome and allow the microphone.'}}
const parentsPlain=parents;parents=()=>{parentsPlain();txt('h2','','🎙️ Your voice');txt('div','warn','Tap Record, read the line warmly, then tap Stop (6 seconds at most). She will hear you instead of the phone voice. Saved on this phone only.');const note=txt('div','panel',`${Object.keys(mine).length} of ${MINE.length} recorded`);
 MINE.forEach(([key,line])=>{txt('div','panel',line);const r=el('div','row','');const b=btn(mine[key]?'soft':'go',mine[key]?'🔁 Record again':'⏺ Record',()=>record(key,b,note),r);if(mine[key]){btn('soft','▶ Play',()=>{hushMine();sound=new Audio(mine[key]);sound.play()},r);btn('soft','🗑️',()=>{delete mine[key];put('bdvoice',mine);parents()},r)}})};
