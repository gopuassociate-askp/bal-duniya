// Active games. The camera game compares frames on the phone itself; nothing is recorded or sent.
(function(){
const {el,open,say,pick,R,tile}=window.BD;
const every=(node,fn,ms)=>{const t=setInterval(()=>node.isConnected?fn():clearInterval(t),ms);return t};
const safe=w=>el('p','','आसपास जगह खाली रखो।',w);
tile('📸','कूदो और फोड़ो',()=>{const w=open('📸 कूदो और फोड़ो');safe(w);el('p','','बड़ों के साथ खेलें। कैमरा सिर्फ़ इसी फ़ोन पर चलता है, कुछ सेव या भेजा नहीं जाता। फ़ोन को टिकाकर रखें।',w);
 const msg=el('p','q','',w);el('button','pill','▶ कैमरा चालू करो',w).onclick=async e=>{e.target.remove();let stream;try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:320,height:420},audio:false})}catch(x){msg.textContent='कैमरा नहीं खुला';return}
  const stopCam=()=>stream.getTracks().forEach(t=>t.stop());if(!msg.isConnected)return stopCam();
  const v=document.createElement('video');v.playsInline=true;v.muted=true;v.srcObject=stream;await v.play().catch(()=>{});
  const c=el('canvas','','',w);c.width=300;c.height=400;const x=c.getContext('2d'),s=document.createElement('canvas');s.width=60;s.height=80;const y=s.getContext('2d',{willReadFrequently:true});let prev=null,score=0,b=null,ticks=0;
  const spawn=()=>b={x:45+R(210),y:45+R(230),e:pick(['🎈','🎈','⭐','🍎','🦋'])};spawn();
  const watch=setInterval(()=>{if(!c.isConnected){clearInterval(watch);stopCam()}},300);
  (function frame(){if(!c.isConnected){stopCam();return}x.save();x.scale(-1,1);x.drawImage(v,-300,0,300,400);x.restore();y.drawImage(c,0,0,60,80);const now=y.getImageData(0,0,60,80).data;
   if(prev&&++ticks>12){let hit=0,n=0;const bx=b.x/5|0,by=b.y/5|0;for(let i=bx-5;i<=bx+5;i++)for(let j=by-5;j<=by+5;j++){if(i<0||j<0||i>59||j>79)continue;const k=(j*60+i)*4;n++;if(Math.abs(now[k+1]-prev[k+1])>35)hit++}
    if(hit>n*.25){score++;ticks=0;beep([600,900]);if(score%10===0){win();say('शाबाश')}spawn()}}
   prev=now;x.font='52px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(b.e,b.x,b.y);msg.textContent='पकड़े: '+score;requestAnimationFrame(frame)})()}});
tile('🧊','नाचो और रुको',()=>{const w=open('🧊 नाचो और रुको');safe(w);const pic=el('div','pic','💃',w),msg=el('p','q','दबाओ, संगीत पर नाचो!',w);let on=false;const b=el('button','pill','▶ शुरू',w);
 b.onclick=()=>{if(on)return;on=true;b.remove();let left=6+R(6),dance=true,i=0;msg.textContent='नाचो!';every(msg,()=>{if(dance){beep([[262,330,392,523,392,330][i++%6]]);pic.textContent=['💃','🕺','🐧','🐒'][i%4]}if(--left<=0){dance=!dance;left=dance?10+R(12):8;pic.textContent=dance?'💃':'🧊';msg.textContent=dance?'नाचो!':'रुक जाओ! हिलना नहीं';say(msg.textContent)}},350)}});
tile('🗣️','जो कहूँ वो करो',()=>{const w=open('🗣️ जो कहूँ वो करो');safe(w);const msg=el('p','q','"रानी कहती है" सुनो तभी करो!',w);const A=['ताली बजाओ','कूदो','घूम जाओ','नाक छुओ','हाथ ऊपर करो','बैठ जाओ','एक पैर पर खड़े हो','मेंढक बनो'];
 el('button','pill','▶ अगला हुक्म',w).onclick=()=>{const t=(Math.random()<.65?'रानी कहती है, ':'')+pick(A);msg.textContent=t;say(t);beep([500])}});
tile('🏃','5 मिनट कसरत',()=>{const w=open('🏃 कसरत');safe(w);const STEPS=[['🐸','मेंढक कूद'],['✈️','हवाई जहाज़ बनकर घूमो'],['🦩','एक पैर पर खड़े रहो'],['🏃','जगह पर दौड़ो'],['🌟','स्टार जम्प'],['🐻','भालू की तरह चलो'],['🙆','पंजों को छुओ'],['🧘','आँखें बंद, लंबी साँस']];
 const pic=el('div','pic','🤸',w),msg=el('p','q','तैयार?',w),clock=el('p','q','',w),b=el('button','pill','▶ शुरू',w);b.onclick=()=>{b.remove();let s=0,t=30;const show=()=>{pic.textContent=STEPS[s][0];msg.textContent=STEPS[s][1];say(STEPS[s][1])};show();const id=every(msg,()=>{clock.textContent=--t;if(t<=0){if(++s===STEPS.length){clearInterval(id);msg.textContent='शाबाश! पानी पियो 💧';clock.textContent='';win();return}t=30;beep([600,800]);show()}},1000)}});
tile('🧘','बच्चों का योग',()=>{const w=open('🧘 योग');safe(w);const P=[['🌳','वृक्षासन','पेड़ की तरह एक पैर पर।'],['🐍','भुजंगासन','पेट के बल लेटकर सिर उठाओ।'],['🦋','तितली आसन','पैर जोड़ो और घुटने हिलाओ।'],['🐱','बिल्ली आसन','हाथ घुटनों पर, कमर ऊपर-नीचे।'],['⛰️','ताड़ासन','पंजों पर खड़े होकर हाथ ऊपर।']];let i=0;const pic=el('div','pic','',w),t=el('p','q','',w),d=el('p','q','',w);const show=()=>{[pic.textContent,t.textContent,d.textContent]=P[i%P.length];say(t.textContent+'। '+d.textContent)};el('button','pill','अगला आसन ▶',w).onclick=()=>{i++;show()};show()});
})();
