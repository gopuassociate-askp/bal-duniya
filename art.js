// Original drawings for Bal Duniya: 10 friends and picture tiles. No downloaded or branded art.
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,
      C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,
      O=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`,
      R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`,
      L=(d,c,w=5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const FRIENDS=[ // [id, Hindi, English, body, accent]
  ['blue','नीला रोबो','Blue Robo','#4cc9f5','#3a7bd5'],
  ['pink','गुलाबी रोबो','Pink Robo','#ff8fc8','#d9468f'],
  ['elephant','हाथी','Elephant','#a9b7e8','#7f8fcd'],
  ['tiger','बाघ','Tiger','#ffa531','#7a3d10'],
  ['monkey','बंदर','Monkey','#b8743f','#f4cfa2'],
  ['peacock','मोर','Peacock','#1f8fe0','#12b886'],
  ['rabbit','खरगोश','Rabbit','#fff4f7','#ff9bbd'],
  ['panda','पांडा','Panda','#ffffff','#2b2b3d'],
  ['girl','गुड़िया','Girl','#f6b98a','#ff4f81'],
  ['boy','मुन्ना','Boy','#e8a877','#2fbf71']
];

let friend='blue';try{friend=localStorage.getItem('bdfriend')||'blue'}catch(e){}
let wear={};try{wear=JSON.parse(localStorage.getItem('bdwear'))||{}}catch(e){}

const FACE3D={blue:'🤖',pink:'🤖',elephant:'🐘',tiger:'🐅',monkey:'🐒',peacock:'🦚',rabbit:'🐇',panda:'🐼',girl:'👧',boy:'👦'};
function mascot(size=150,mood='happy',id=friend,on=id===friend?wear:{}){
  const f=FRIENDS.find(x=>x[0]===id)||FRIENDS[0],z=mood==='sleep',w=mood==='win';
  const T=(e,x,y,s,extra='')=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" ${extra}>${e}</text>`;
  const top=w||(!z&&on.hat==='crown')?T('👑',100,62,58):!z&&on.hat==='party'?T('🥳',100,58,52):'';
  return `<svg data-k="${f[0]}" data-mood="${mood}" class="robo three-d${w?' win':''}${z?' sleep':''}" viewBox="0 -6 200 222" width="${size}" height="${size*1.11}" role="img" aria-label="${f[2]}">`+
   `<ellipse cx="100" cy="208" rx="62" ry="9" fill="#0003"/>`+(on.cape?T('🧣',46,196,62):'')+`<g class="chest">${T(FACE3D[f[0]],100,180,150,f[0]==='blue'?'style="filter:hue-rotate(290deg) saturate(1.5)"':'')}</g>`+
   ((f[0]==='blue'||f[0]==='pink')&&!z?`<g class="lips"><ellipse cx="100" cy="175" rx="20" ry="12" fill="#2a1540"/><ellipse cx="100" cy="180" rx="11" ry="5" fill="#ff6b8f"/></g>`:'')+(on.glasses?T('👓',100,128,62):'')+(on.bow?T('🎀',150,196,54):'')+top+(z?T('💤',166,56,52):'')+`</svg>`;
}
function drawnMascot(size=150,mood='happy',id=friend,on=id===friend?wear:{}){
  const f=FRIENDS.find(x=>x[0]===id)||FRIENDS[0],[k,,,b,a]=f,z=mood==='sleep',w=mood==='win',robot=k==='blue'||k==='pink',human=k==='girl'||k==='boy';
  const eye=(x,y,c)=>z?L(`M${x-9} ${y}q9 9 18 0`,c):`<g class="blink">${O(x,y,8,w?7:10,c)}${C(x+3,y-4,3,'#fff')}</g>`;
  const lips=(x,y,rx,ry)=>z?'':O(x,y,rx,ry,robot?'#7ff6ff':'#5a1630','class="lips"')+O(x,y+ry*.45,rx*.6,ry*.4,robot?'#1673e6':'#ff6b8f','class="lips"');
  const mouth=(y,c)=>`<g class="mouth">${L(`M86 ${y}q14 ${z?3:w?20:12} 28 0`,c,4)}</g>`+lips(100,y+7,12,9);
  let back='',head='',body='',ink=robot?'#7ff6ff':'#23233a';

  body=R(64,142,72,54,26,human?a:b)+
       L(`M68 154q-30 8-24 ${w?-22:28}M132 154q30 8 24 ${w?-22:28}`,human?b:k==='panda'?a:k==='peacock'?'#1466b0':b,14)+
       R(72,192,22,18,8,human?'#35357a':k==='panda'?a:robot?a:b)+
       R(106,192,22,18,8,human?'#35357a':k==='panda'?a:robot?a:b);

  if(robot){
    head=L('M100 40V16','#8a93c9',6)+C(100,13,10,z?'#999':'#ffd60a')+
         R(22,72,18,34,9,a)+R(160,72,18,34,9,a)+
         R(34,38,132,104,46,b)+R(50,60,100,62,28,'#14163a');
    body+=C(100,168,11,'#fff')+`<text x="100" y="173" font-size="14" text-anchor="middle">⭐</text>`;
  }else if(k==='elephant'){
    back=O(36,86,34,46,a)+O(164,86,34,46,a)+O(36,88,19,29,'#f5b8d0')+O(164,88,19,29,'#f5b8d0');
    head=C(100,86,56,b);
  }else if(k==='tiger'){
    back=C(55,44,21,b)+C(145,44,21,b)+C(55,44,10,'#ffd9b0')+C(145,44,10,'#ffd9b0');
    head=C(100,88,58,b)+L('M100 34v18M82 37l5 14M118 37l-5 14M45 82l19 5M47 104l18-2M155 82l-19 5M153 104l-18-2',a,6)+O(100,110,30,22,'#fff');
  }else if(k==='monkey'){
    back=C(38,86,24,b)+C(162,86,24,b)+C(38,86,13,a)+C(162,86,13,a)+L('M136 180q44 8 34-34q-6-14-18-4',b,9);
    head=C(100,86,56,b)+O(80,80,25,27,a)+O(120,80,25,27,a)+O(100,110,40,28,a);
  }else if(k==='peacock'){
    for(let i=0;i<7;i++){
      const t=(i-3)*.45,x=100+Math.sin(t)*86,y=105-Math.cos(t)*86;
      back+=L(`M100 120L${x} ${y}`,a,9)+C(x,y,17,a)+C(x,y,10,'#ffd60a')+C(x,y,5,'#5a33d6');
    }
    head=C(100,92,46,b)+L('M100 46V26M86 48L76 30M114 48l10-18',b,4)+C(100,24,6,'#ffd60a')+C(75,28,6,'#ffd60a')+C(125,28,6,'#ffd60a');
  }else if(k==='rabbit'){
    back=O(72,30,17,42,b,'transform="rotate(-10 72 30)"')+O(128,30,17,42,b,'transform="rotate(10 128 30)"')+O(72,32,8,30,a,'transform="rotate(-10 72 32)"')+O(128,32,8,30,a,'transform="rotate(10 128 32)"');
    head=C(100,92,54,b)+C(64,108,10,'#ffc2d6')+C(136,108,10,'#ffc2d6');
  }else if(k==='panda'){
    back=C(54,44,22,a)+C(146,44,22,a);
    head=C(100,88,58,b)+O(77,84,19,23,a,'transform="rotate(30 77 84)"')+O(123,84,19,23,a,'transform="rotate(-30 123 84)"');
  }else if(k==='girl'){
    back=C(42,108,23,'#3a2418')+C(158,108,23,'#3a2418');
    head=C(100,86,54,b)+P('M46 82Q50 30 100 30t54 52q-28-4-42-28q-22 24-66 28z','#3a2418')+C(42,84,9,a)+C(158,84,9,a)+C(100,64,4,'#d81b60')+C(68,108,8,'#ff9a8b')+C(132,108,8,'#ff9a8b');
  }else{
    head=C(48,90,12,b)+C(152,90,12,b)+C(100,88,54,b)+P('M46 80Q46 30 100 30q30 0 42 16l14-6q4 20-2 40q-14-26-40-28q-30 14-68 28z','#2a1a12')+C(68,108,8,'#ff9a8b')+C(132,108,8,'#ff9a8b');
  }

  let face;
  if(k==='panda')face=(z?eye(78,86,'#fff')+eye(122,86,'#fff'):C(79,86,8,'#fff')+C(121,86,8,'#fff')+C(80,87,4,a)+C(120,87,4,a))+O(100,106,9,6,a)+mouth(118,a);
  else if(k==='elephant')face=eye(76,80,ink)+eye(124,80,ink)+L(`M100 92q-4 34 14 40q14 2 12-12`,a,18)+lips(84,126,10,8)+C(68,104,8,'#f5b8d0')+C(132,104,8,'#f5b8d0');
  else if(k==='peacock')face=eye(82,86,'#fff')+eye(118,86,'#fff')+(z?'':C(82,87,4,ink)+C(118,87,4,ink))+lips(100,113,9,12)+P('M88 100h24l-12 11z','#ffa531')+`<g class="jaw">${P('M91 112h18l-9 10z','#e8870f')}</g>`;
  else if(k==='tiger'||k==='rabbit'||k==='monkey')face=eye(80,82,ink)+eye(120,82,ink)+O(100,103,8,5,k==='rabbit'?a:'#5b2b0e')+mouth(112,ink)+(k==='rabbit'?R(93,122,7,10,2,'#fff','stroke="#ccc"')+R(101,122,7,10,2,'#fff','stroke="#ccc"'):'');
  else face=eye(78,86,ink)+eye(122,86,ink)+mouth(robot?105:112,robot?ink:'#8a2d3a');

  const extra=w?P('M70 40l5-30 15 18 10-24 10 24 15-18 5 30z','#ffd60a','stroke="#c98f00" stroke-width="3"'):z?P('M62 46q40-60 94-2z','#8d6bff')+C(156,44,10,'#fff'):'';
  const cape=on.cape?P('M64 138L22 206q78 18 156 0L136 138z','#ef4444'):'';
  const bow=on.bow?P('M100 146l-24-12v24zM100 146l24-12v24z','#ff2d6c')+C(100,146,6,'#ffd60a'):'';
  const specs=on.glasses?C(79,84,17,'none','stroke="#ffc400" stroke-width="5"')+C(121,84,17,'none','stroke="#ffc400" stroke-width="5"')+L('M96 84h8','#ffc400',5):'';
  const hat=w||z?'':on.hat==='party'?P('M100-4L74 42h52z','#8d6bff','stroke="#fff" stroke-width="3"')+C(100,0,7,'#ffd60a'):on.hat==='crown'?P('M70 40l5-30 15 18 10-24 10 24 15-18 5 30z','#ffd60a','stroke="#c98f00" stroke-width="3"'):'';
  const zzz=z?'<g class="zzz" font-weight="800" fill="#8d6bff"><text x="160" y="28" font-size="28">Z</text><text x="182" y="8" font-size="20">z</text></g>':'';

  return `<svg class="robo${w?' win':''}${z?' sleep':''}" viewBox="0 -6 200 222" width="${size}" height="${size*1.11}" role="img" aria-label="${f[2]}">${cape}${back}${body}${head}${face}${specs}${bow}${hat}${extra}${zzz}</svg>`;
}

/* picture tiles */
const kid=(x,y,s,skin,shirt,arms)=>`<g transform="translate(${x} ${y}) scale(${s})">${L(arms,skin,7)}${R(-14,2,28,30,12,shirt)}${L('M-8 30l-6 20M8 30l6 20','#35357a',8)}${C(0,-14,17,skin)}${P('M-17-16q2-20 17-20t17 20q-12-2-17-10q-6 10-17 10z','#2a1a12')}${C(-6,-13,2.5,'#222')}${C(6,-13,2.5,'#222')}${L('M-6-6q6 6 12 0','#8a2d3a',2.5)}</g>`;
const note=(x,y,c)=>`<g class="note">${C(x,y,6,c)}${L(`M${x+5} ${y}v-22l12 4`,c,4)}</g>`;
const star=(x,y,s,c='#ffe25a')=>`<g class="note"><path transform="translate(${x} ${y}) scale(${s})" d="M0-12l3.5 7.5 8.5 1-6 6 1.5 8.5L0 7l-7.5 4 1.5-8.5-6-6 8.5-1z" fill="${c}"/></g>`;

const ART={
  watch:R(22,12,116,76,14,'#2b1d63')+R(30,20,100,60,8,'#8fd8ff')+P('M30 66q30-18 55-4t45-6v24H30z','#6fce6a')+C(50,36,9,'#ffd60a')+P('M68 34l32 18-32 18z','#ff2d6c','stroke="#fff" stroke-width="4"')+L('M60 98h40M80 88v10','#2b1d63',7),
  do:P('M42 62h76l-20 28H62z','#fff')+P('M80 14l30 44H80z','#ffd60a')+P('M76 22l-26 36h26z','#ff6b8f')+L('M78 14v48','#7a4a12',4)+L('M22 74q10 22 40 16','#f6b98a',14)+L('M138 74q-10 22-40 16','#f6b98a',14)+L('M22 96q20-8 40 0t40 0t38 0','#bfe9ff',5),
  wins:P('M52 16h56v26q0 26-28 30q-28-4-28-30z','#ffd60a','stroke="#c98f00" stroke-width="3"')+L('M52 24q-24 0-18 16q4 12 22 12M108 24q24 0 18 16q-4 12-22 12','#ffd60a',7)+R(72,70,16,16,2,'#c98f00')+R(54,84,52,14,5,'#7a4a12')+star(80,40,1.3,'#fff')+star(24,20,.9)+star(138,22,1.1)+star(134,76,.7),
  live:L('M62 26L44 6M98 26l18-20','#2b1d63',5)+C(44,6,5,'#ff2d6c')+C(116,6,5,'#ff2d6c')+R(24,24,112,70,14,'#2b1d63')+R(32,32,96,54,8,'#fff')+C(80,59,9,'#ff2d6c','class="beat"')+L('M64 45q-12 14 0 28M96 45q12 14 0 28M52 38q-18 20 0 42M108 38q18 20 0 42','#ff2d6c',4),
  again:L('M122 48a44 40 0 1 1-18-30','#fff',11)+P('M96 4l30 10-22 24z','#fff')+P('M80 76C48 56 52 30 68 30q9 0 12 10q3-10 12-10c16 0 20 26-12 46z','#ff2d6c','stroke="#fff" stroke-width="4"'),
  make:P('M96 10l34 34-34 40-34-40z','#ffd60a')+L('M96 10v74M62 44h68','#c9510c',3)+L('M96 84q-10 10 4 14q10 3 2 8','#fff',3)+C(30,66,11,'none','stroke="#fff" stroke-width="7"')+C(58,80,11,'none','stroke="#fff" stroke-width="7"')+L('M38 58l36-34M62 70l4-48','#dfe6ff',7),
  draw:O(70,58,54,40,'#f0c58a')+C(94,72,10,'#079a62')+C(44,42,9,'#ff2d6c')+C(68,32,9,'#ffd60a')+C(94,40,9,'#1673e6')+C(40,66,9,'#8d6bff')+L('M106 84l34-60','#7a4a12',9)+P('M136 30q4-20 18-22q2 16-8 28z','#ff2d6c')+L('M52 70q10 12 24 6','#fff',4),
  move:kid(58,48,1,'#f6b98a','#ffd60a','M-14 8l-20-20M14 8l22 8')+kid(112,52,.85,'#e8a877','#5a33d6','M-14 8l-20 10M14 8l18-24')+note(20,34,'#fff')+note(138,26,'#fff'),
  song:kid(68,52,1.15,'#f6b98a','#ff2d6c','M-14 8l-14 14M14 8l10-6l-6-10')+C(84,38,8,'#333')+L('M86 44l8 18','#333',5)+note(120,40,'#ffd60a')+note(24,52,'#fff')+note(134,78,'#ff9bbd'),
  story:P('M80 46q-28-18-62-8v52q34-10 62 8z','#fff')+P('M80 46q28-18 62-8v52q-34-10-62 8z','#fff8dc')+L('M30 52q18-4 36 4M30 66q18-4 36 4M94 56q18-8 36-4M94 70q18-8 36-4','#9aa3d0',3)+P('M62 40V18h8v8h6v-8h8v8h6v-8h8v22z','#8d6bff')+star(30,18,1)+P('M128 6a14 14 0 1 0 12 20a11 11 0 0 1-12-20z','#ffd60a'),
  know:C(58,46,30,'#1673e6')+P('M38 32q18-14 28 0t-8 16q4 16-10 18q-14-14-10-34z','#6fce6a')+O(58,46,48,12,'none','stroke="#ffd60a" stroke-width="5" transform="rotate(-20 58 46)"')+C(114,62,23,'#dff6ff','stroke="#2b1d63" stroke-width="8"')+L('M130 80l18 18','#2b1d63',11)+P('M104 68q4-20 24-18q-4 22-24 18z','#079a62')+star(134,18,1)
};
const ART3D={watch:'📺',do:'✋',wins:'🏆',live:'📡',again:'🔁',make:'✂️',draw:'🎨',move:'💃',song:'🎵',story:'📖',know:'🔬'};
const art=k=>`<span class="art3d" aria-hidden="true">${ART3D[k]||'⭐'}</span>`;

/* a living world behind every screen */
(function(){
  const h=new Date().getHours(),night=h>=19||h<6,eve=!night&&h>=16;
  const sky=night?['#1b1464','#4b3aa8']:eve?['#ff9a76','#ffe0a3']:['#0f9dff','#c4f4ff'];
  const g=(cls,s,style='')=>`<g class="${cls}" style="${style}">${s}</g>`,d=x=>`animation-delay:-${x}s`;
  const E=(e,x,y,size,more='')=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" ${more}>${e}</text>`;
  const cloud=(y,s,t)=>g('drift',E('☁️',40,y+40,86*s,'opacity=".95"'),`animation-duration:${t}s;${d(t*y/300)}`);
  const bird=(x,y,s,t,e='🕊️')=>g('fly',`<g transform="translate(0 ${y})"><g class="bob" style="${d(x)}"><g transform="scale(-1 1)">${E(e,0,0,48*s)}</g></g></g>`,`animation-duration:${t}s;${d(x)}`);
  const kite=(x,y,c,e,t)=>g('kite',P(`M${x} ${y}l20 24-20 30-20-30z`,c)+L(`M${x} ${y}v54M${x-20} ${y+24}h40`,'#fff',2)+L(`M${x} ${y+54}q-18 20 0 36t-6 40`,e,3),d(t));
  const tree=(x,y,s,t)=>g('sway',E('🌳',x,y,120*s),d(t));

  let s=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>`+R(0,0,400,800,0,'url(#sk)');
  if(night){for(let i=0;i<34;i++)s+=g('twinkle',C((i*97)%400,(i*53)%420,1.6+i%3*.6,'#fff'),d(i*.3));s+=C(330,92,34,'#fff6c2')+C(345,82,30,sky[0])}
  else s+=g('spin',Array.from({length:12},(_,i)=>`<path d="M330 32v-16" stroke="#ffd60a" stroke-width="6" stroke-linecap="round" transform="rotate(${i*30} 330 92)"/>`).join('')+C(330,92,34,'#ffd60a'),'transform-origin:330px 92px');
  s+=cloud(60,1,38)+cloud(170,.7,55)+cloud(300,.85,47)+bird(2,150,1,15)+bird(5,200,.8,18,'🦜')+bird(9,300,.9,21,'🐦')+bird(12,110,.7,25)+kite(58,170,'#ff2d6c','#ff2d6c',0)+kite(345,250,'#8d6bff','#ffd60a',2.5);
  s+=P('M0 640q70-120 150-30q80-110 160-10q50-60 90-20v220H0z',night?'#2d4a7a':'#8fdc9a')+P('M0 690q100-70 210-20t190-30v160H0z',night?'#2f6b55':'#63c562')+tree(36,700,1,0)+tree(366,676,1.15,1.4)+tree(318,690,.7,.7);
  s+=P('M0 724q100-26 200 0t200 0v76H0z','#2ea9e8');
  for(let i=0;i<3;i++)s+=g('flow',L('M-200 '+(744+i*18)+'q25-10 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0','#bfeaff',3),`animation-duration:${3+i}s`);
  s+=g('drift',P('M0 752h54l-12 16H12z','#8a5a2b')+P('M27 718v32H2z','#fff')+P('M30 724v26h20z','#ff6b8f'),'animation-duration:34s;animation-delay:-12s')+g('jump',O(250,770,13,7,'#ff8a1e')+P('M262 770l10-8v16z','#ff8a1e'));
  for(let i=0;i<9;i++)s+=g('leaf',O((i*83)%400,-12,8,4.5,['#3fb56a','#ffb52e','#ff6b8f'][i%3]),`animation-duration:${9+i%4*2}s;${d(i*1.7)}`);
  [['🌻',96,716,46],['🌷',140,726,34],['🌼',226,720,30],['🦚',262,712,62],['🐇',172,704,40],['🍄',60,728,28],['🌺',338,736,34]].forEach(([e,x,y,z],i)=>s+=g(i%2?'sway':'bob',E(e,x,y,z),d(i*.8)));
  for(let i=0;i<3;i++)s+=g('rise',E('🎈',50+i*150,860,44),`animation-duration:${22+i*7}s;${d(i*9)}`);
  for(let i=0;i<3;i++)s+=g('bob',E('🦋',80+i*125,590-i%2*70,30+i*4),d(i*2));
  const skyEl=document.getElementById('sky');
  if(skyEl)skyEl.innerHTML=`<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice" width="100%" height="100%">${s}</svg>`;
  if(night)document.body.classList.add('night');
})();