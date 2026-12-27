// Colour by number. Each picture is turned into a pixel grid on the phone itself, so nothing is downloaded.
const range=(a,b,skip=[])=>Array.from({length:b-a+1},(_,i)=>a+i).filter(c=>!skip.includes(c)).map(c=>{const s=String.fromCodePoint(c);return /\p{Emoji_Presentation}/u.test(s)?s:s+'\uFE0F'}).filter(s=>/\p{Emoji}/u.test(s));
const PIX=[
 ['🐘','जानवर','Animals',[...range(0x1F400,0x1F43C),...range(0x1F980,0x1F9AE),...range(0x1F54A,0x1F54A),...range(0x1FAB0,0x1FAB3),...range(0x1FACE,0x1FACF),...range(0x1FABD,0x1FABD),...range(0x1FABF,0x1FABF)]],
 ['🍎','खाना','Food',[...range(0x1F345,0x1F373),...range(0x1F950,0x1F96F),...range(0x1F9C0,0x1F9CB),...range(0x1FAD0,0x1FADB)]],
 ['🌸','प्रकृति','Nature',[...range(0x1F300,0x1F321),...range(0x1F324,0x1F32C),...range(0x1F330,0x1F344),...range(0x1F337,0x1F33C),...range(0x1F311,0x1F31F),...range(0x1FAB4,0x1FAB8),...range(0x2600,0x2604),...range(0x26C4,0x26C5),...range(0x26F0,0x26F1)]],
 ['🚗','गाड़ियाँ और जगहें','Vehicles and places',[...range(0x1F680,0x1F6A2),...range(0x1F6A4,0x1F6A8),...range(0x1F6B2,0x1F6B2),...range(0x1F6F4,0x1F6FC),...range(0x1F3D4,0x1F3DF),...range(0x1F3E0,0x1F3F0,[0x1F3E9]),...range(0x1F5FC,0x1F5FF)]],
 ['⚽','खेल और उत्सव','Play and festivals',[...range(0x1F380,0x1F393),...range(0x1F396,0x1F397),...range(0x1F399,0x1F39F),...range(0x1F3A0,0x1F3AF),...range(0x1F3B1,0x1F3CF),...range(0x1F93A,0x1F93E),...range(0x1F94A,0x1F94F),...range(0x1FA80,0x1FA88),...range(0x1F9E7,0x1F9E9)]],
 ['🎒','चीज़ें','Things',[...range(0x1F451,0x1F45F),...range(0x1F4A1,0x1F4A1),...range(0x1F4B0,0x1F4B0),...range(0x1F4BB,0x1F4FF),...range(0x1F50B,0x1F52A,[0x1F52A]),...range(0x1F9E0,0x1F9E6),...range(0x1F9EA,0x1F9FF),...range(0x1FA91,0x1FAA8,[0x1FA92]),...range(0x1F5A5,0x1F5A8),...range(0x1F6CB,0x1F6D2,[0x1F6CC])]],
 ['😊','चेहरे','Faces',[...range(0x1F600,0x1F64A,[0x1F610,0x1F611]),...range(0x1F910,0x1F92B,[0x1F92C]),...range(0x1F970,0x1F97A),...range(0x1F466,0x1F469),...range(0x1F474,0x1F478),...range(0x1F47B,0x1F47D),...range(0x1F9D1,0x1F9D6)]],
 ['❤️','आकार','Shapes',[...range(0x1F493,0x1F49F),...range(0x1F7E0,0x1F7EB),...range(0x2648,0x2653),...range(0x1F534,0x1F53D),...range(0x2B50,0x2B55),...range(0x23E9,0x23EC),'❤️','🧡','💛','💚','💙','💜','🤍','🤎','✅','❌','❓','❗','➕','➖','➗','✖️','♻️','⚜️','🔱','☮️','☯️','♾️']],
 ['अ','हिन्दी','Hindi letters',[...'अआइईउऊऋएऐओऔकखगघचछजझटठडढणतथदधनपफबभमयरलवशषसह','क्ष','त्र','ज्ञ',...'०१२३४५६७८९']],
 ['A','ABC','ABC',[...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz']],
 ['12','अंक','Numbers',Array.from({length:100},(_,i)=>String(i+1))]
].map(([e,h,n,l])=>[e,h,n,[...new Set(l)]]);
const PIXTOTAL=PIX.reduce((s,c)=>s+c[3].length,0);
const HUE=['#1f1f1f','#ffffff','#9e9e9e','#e53935','#ff8a00','#fdd835','#43a047','#00acc1','#1e88e5','#7e57c2','#ff6fa8','#8d5a3b','#f3c9a0','#8bc34a','#b0bec5','#f8bbd0','#90caf9'];
const rgb=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16));
/* picture -> grid of colour numbers (-1 = empty) */
function toGrid(sym,N){const letter=!/\p{Extended_Pictographic}/u.test(sym);N=N||(letter?18:16);const S=N*10,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});x.textAlign='center';x.textBaseline='middle';x.font=`900 ${S*(letter?(sym.length>2?.55:sym.length>1?.66:.86):.84)}px BD3D,system-ui,"Noto Sans Devanagari","Noto Color Emoji",sans-serif`;
 x.fillStyle=letter?HUE[[3,4,6,8,9][(sym.codePointAt(0)+sym.length)%5]]:'#000';x.fillText(sym,S/2,S*.54);
 const d=x.getImageData(0,0,S,S).data,cell=[];for(let gy=0;gy<N;gy++)for(let gx=0;gx<N;gx++){const votes={};let on=0;for(let y=1;y<10;y+=2)for(let i=1;i<10;i+=2){const p=((gy*10+y)*S+gx*10+i)*4;if(d[p+3]<128)continue;on++;let best=0,bd=1e9;HUE.forEach((h,k)=>{const q=rgb(h),m=2*(q[0]-d[p])**2+4*(q[1]-d[p+1])**2+3*(q[2]-d[p+2])**2;if(m<bd){bd=m;best=k}});votes[best]=(votes[best]||0)+1}
  cell.push(on<(letter?12:10)?-1:+Object.keys(votes).sort((a,b)=>votes[b]-votes[a])[0])}
 /* keep at most six colours */
 const count={};cell.forEach(k=>k>=0&&(count[k]=(count[k]||0)+1));const keep=Object.keys(count).map(Number).sort((a,b)=>count[b]-count[a]).slice(0,6);
 const near=k=>keep.reduce((m,j)=>{const d2=v=>rgb(HUE[v]).reduce((s,n,i)=>s+(n-rgb(HUE[k])[i])**2,0);return d2(j)<d2(m)?j:m},keep[0]);
 return {N,cell:cell.map(k=>k<0?-1:keep.indexOf(keep.includes(k)?k:near(k))),colors:keep.map(k=>HUE[k])}}
let pixDone=get('bdpixdone',{}),pixWork=get('bdpixwork',{});
function pixelHome(){screen(true);const h=L2('पिक्सेल रंग भरो','Pixel colouring');txt('h2','','🟦 '+h);say(h);txt('div','warn',`${PIXTOTAL} ${L2('चित्र','pictures')} · ✔ ${Object.keys(pixDone).length}`);
 btn('go','🎲 '+L2('कोई भी चित्र','Surprise me'),()=>{let k,s;for(let i=0;i<40;i++){k=rnd(PIX.length);s=PIX[k][3][rnd(PIX[k][3].length)];if(!used('x:'+s))break}go(()=>pixelPlay(k,PIX[k][3].indexOf(s)))});
 const g=el('div','grid','');PIX.forEach((c,k)=>btn('tile c'+k%6,`<span>${c[0]}</span><small>${L2(c[1],c[2])} · ${c[3].length}</small>`,()=>go(()=>pixelList(k,0)),g))}
function pixelList(k,page){screen(true);const list=PIX[k][3],n=24,pages=Math.ceil(list.length/n);txt('h2','',L2(PIX[k][1],PIX[k][2]));const g=el('div','pix-list','');list.slice(page*n,page*n+n).forEach((s,i)=>btn(used('x:'+s)?'done-one ticked':'',s,()=>go(()=>pixelPlay(k,page*n+i)),g));
 const r=el('div','row','');if(page)btn('soft','⏮️',()=>swap(()=>pixelList(k,page-1)),r);txt('div','warn',`${page+1} / ${pages}`,r);if(page<pages-1)btn('soft','⏭️',()=>swap(()=>pixelList(k,page+1)),r)}
function pixelPlay(k,i){screen(true);const list=PIX[k][3],sym=list[i],p=toGrid(sym),N=p.N,next=()=>swap(()=>pixelPlay(k,(i+1)%list.length));
 if(p.cell.filter(v=>v>=0).length<12){txt('div','panel',L2('यह चित्र इस फ़ोन पर नहीं बनता','This picture cannot be shown on this phone'));btn('go','⏭️',next);return}
 let done=(pixWork.s===sym&&pixWork.d&&pixWork.d.length===N*N)?pixWork.d.split(''):Array(N*N).fill('0'),ink=0,finished=false;
 txt('h2','',L2('नंबर देखकर रंग भरो','Colour by number'));const c=el('canvas','pix',''),x=c.getContext('2d'),Z=40;c.width=c.height=N*Z;
 const draw=()=>{x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.textAlign='center';x.textBaseline='middle';x.font='800 22px BD3D,system-ui';p.cell.forEach((v,q)=>{const X=q%N*Z,Y=(q/N|0)*Z;if(v<0)return;if(done[q]==='1'){x.fillStyle=p.colors[v];x.fillRect(X,Y,Z,Z)}else{x.fillStyle=v===ink?'#ffe98a':'#eef1f8';x.fillRect(X,Y,Z,Z);x.fillStyle='#333';x.fillText(v+1,X+Z/2,Y+Z/2)}x.strokeStyle='#0002';x.strokeRect(X+.5,Y+.5,Z-1,Z-1)})};
 const left=v=>p.cell.filter((w,q)=>w===v&&done[q]!=='1').length;
 const pal=el('div','pix-pal','');const paintPal=()=>{[...pal.children].forEach((b,v)=>{b.classList.toggle('on',v===ink);b.querySelector('small').textContent=left(v)||'✔'})};
 p.colors.forEach((col,v)=>{const b=btn('',`<b>${v+1}</b><small></small>`,()=>{ink=v;draw();paintPal();beep([600+v*80])},pal);b.style.background=col;const q=rgb(col);b.style.color=q[0]*.3+q[1]*.6+q[2]*.1>150?'#111':'#fff'});
 const picture=()=>{const o=document.createElement('canvas');o.width=400;o.height=440;const y=o.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,400,440);y.drawImage(c,0,20,400,400);return o.toDataURL('image/jpeg',.85)};
 const win_=()=>{finished=true;tick('x:'+sym);pixDone[sym]=1;put('bdpixdone',pixDone);pixWork={};put('bdpixwork',pixWork);puz++;put('bdpuz',puz);party();fireworks();const m=L2('वाह! पूरा चित्र रंग गया!','Wow! You coloured it all!');msg.textContent=m;say(m)};
 const tap=e=>{if(finished)return;const r=c.getBoundingClientRect(),gx=(e.clientX-r.left)/r.width*N|0,gy=(e.clientY-r.top)/r.height*N|0;if(gx<0||gy<0||gx>=N||gy>=N)return;const q=gy*N+gx;if(p.cell[q]!==ink||done[q]==='1')return;done[q]='1';beep([900]);draw();paintPal();pixWork={s:sym,d:done.join('')};put('bdpixwork',pixWork);
  if(!left(ink)){const n=p.colors.findIndex((_,v)=>left(v));if(n<0)return win_();ink=n;draw();paintPal()}};
 let down=false;c.onpointerdown=e=>{e.preventDefault();c.setPointerCapture(e.pointerId);down=true;tap(e)};c.onpointermove=e=>down&&tap(e);c.onpointerup=c.onpointercancel=()=>down=false;
 const msg=txt('h2','','');const r=el('div','row','');btn('soft','📥 '+L2('फ़ोन में सहेजो','Save to phone'),()=>{const u=picture();keepArt(u);go(()=>gate(()=>swap(()=>picturePage(u))))},r);btn('soft','⏭️ '+L2('अगला चित्र','Next picture'),next,r);
 if(p.cell.every((v,q)=>v<0||done[q]==='1'))done=Array(N*N).fill('0');draw();paintPal()}
