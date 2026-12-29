// रंग किताब: like a printed colouring book. A small coloured sample, a large outline, tap a part to fill it. Our own characters.
(()=>{
const INK='#2b2140';
const oval=(x,y,a,b)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`;
const star=(x,y,r)=>'M'+Array.from({length:10},(_,i)=>{const t=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;return `${(x+q*Math.cos(t)).toFixed(1)} ${(y+q*Math.sin(t)).toFixed(1)}`}).join('L')+'Z';
const SKIN='#f2b98b';
/* one figure: every [path, sample colour] is a part the child can fill */
function figure(o){const p=[],add=(d,c)=>p.push([d,c]),lines=[],line=d=>lines.push(d);
 const skin=o.skin||SKIN,girl=o.body==='gown'||o.body==='lehenga';
 if(o.wings){add('M160 205C60 90 10 150 40 230C55 270 110 262 160 240Z',o.wings);add('M160 250C80 260 45 330 80 362C112 388 150 320 170 280Z',o.wings);add('M240 205C340 90 390 150 360 230C345 270 290 262 240 240Z',o.wings);add('M240 250C320 260 355 330 320 362C288 388 250 320 230 280Z',o.wings)}
 if(o.cape){add('M158 182C120 260 96 360 82 476Q120 498 158 470L185 300Z',o.cape);add('M242 182C280 260 304 360 318 476Q280 498 242 470L215 300Z',o.cape)}
 if(o.hairBack)add('M142 96C132 34 268 34 258 96C272 150 262 196 288 232C250 244 232 214 232 196L168 196C168 214 150 244 112 232C138 196 128 150 142 96Z',o.hairBack);
 if(o.bubble)add(oval(200,112,86,86),o.bubble);
 if(girl){add('M178 556h16l-2 40Q168 606 164 594Q170 582 180 578Z',o.shoes);add('M222 556h-16l2 40Q232 606 236 594Q230 582 220 578Z',o.shoes)}
 else{add('M164 362L236 362L250 478L214 480L200 408L186 480L150 478Z',o.pants);
  add('M152 500L184 500L180 570Q182 600 150 604Q108 610 110 592Q124 576 150 572Z',o.boots);add('M248 500L216 500L220 570Q218 600 250 604Q292 610 290 592Q276 576 250 572Z',o.boots);
  add('M146 476L190 476L186 504L150 504Z',o.cuff||o.boots);add('M254 476L210 476L214 504L250 504Z',o.cuff||o.boots)}
 if(o.body==='gown'){add('M170 300C130 380 100 480 84 560Q200 602 316 560C300 480 270 380 230 300Z',o.top);add('M186 302C172 400 160 490 154 572Q200 582 246 572C240 490 228 400 214 302Z',o.panel);
   add('M84 560Q103 590 126 572Q147 600 172 582Q200 604 228 582Q253 600 274 572Q297 590 316 560Q200 602 84 560Z',o.trim)}
 if(o.body==='lehenga'){add('M168 330L232 330L312 552Q200 590 88 552Z',o.pants);add('M104 510Q200 544 296 510L312 552Q200 590 88 552Z',o.trim);[140,180,220,260].forEach(x=>add(oval(x,x<150||x>250?486:494,11,11),o.panel))}
 /* upper body */
 if(girl){add('M160 186Q200 204 240 186L232 306Q200 318 168 306Z',o.top);if(o.body==='lehenga'){add('M168 306Q200 318 232 306L232 332L168 332Z',skin);add('M240 188C206 232 182 268 166 334L144 326C162 262 190 214 224 184Z',o.panel)}}
 else if(o.body==='coat'){add('M158 184Q200 170 242 184L252 372L148 372Z',o.top);add('M186 180L200 262L214 180Q200 176 186 180Z',o.panel);line('M200 262V372');[292,322,352].forEach(y=>add(oval(212,y,6,6),o.trim))}
 else{add('M158 184Q200 170 242 184L232 300L248 368L152 368L168 300Z',o.top);if(o.vest){add('M160 185L188 178L204 300L178 318L168 300Z',o.vest);add('M240 185L212 178L196 300L222 318L232 300Z',o.vest)}}
 if(o.belt){add('M166 298L234 298L236 318L164 318Z',o.belt);add('M188 296h24v24h-24Z',o.buckle||'#ffd23f')}
 /* arms and hands */
 const sleeve=o.sleeve||o.top;
 add('M160 188Q132 196 120 236L112 272L76 290L88 314L130 296Q140 290 144 280L166 226Z',sleeve);
 add('M76 290C62 284 56 268 48 270C44 280 56 290 54 296C40 296 24 298 26 308C38 322 70 326 88 314Z',skin);
 add('M240 188Q266 196 272 230L288 342L262 348L244 250L234 226Z',sleeve);
 add('M262 348C258 366 262 386 276 386C282 386 280 374 281 370C286 382 296 374 292 364L288 342Z',skin);
 if(o.puff){add(oval(153,203,27,24),o.puff);add(oval(247,203,27,24),o.puff)}
 if(o.collar){add('M184 168L152 184Q150 216 176 226L200 196Z',o.collar);add('M216 168L248 184Q250 216 224 226L200 196Z',o.collar);add(oval(200,196,9,9),o.brooch||'#7b4dff')}
 /* head */
 add('M187 148L213 148L214 182Q200 190 186 182Z',skin);
 add(oval(154,112,9,13),skin);add(oval(246,112,9,13),skin);
 add('M155 100C155 56 245 56 245 100C245 140 222 164 200 164C178 164 155 140 155 100Z',skin);
 if(o.hair)add(girl?'M153 108C146 46 254 46 247 108C232 88 214 80 204 68C192 88 172 98 153 108Z':'M154 104C142 44 258 40 246 104C240 90 236 82 226 76C208 92 178 80 154 104Z',o.hair);
 if(o.beard)add('M162 122Q170 190 200 190Q230 190 238 122Q224 148 214 142Q200 136 186 142Q176 148 162 122Z',o.beard);
 const face=['M170 98q10 -8 20 -1','M210 97q10 -7 20 1','M199 114q-6 14 4 15',o.beard?'M189 148q11 7 22 0':'M184 140q16 14 32 0'];
 /* hats */
 const h=o.hat;
 if(h==='feather'){add('M232 56C240 22 262 10 274 4C270 30 262 50 244 62Z',o.feather);add('M146 82C150 40 196 26 244 46L252 76C210 66 176 72 120 96C128 88 138 84 146 82Z',o.hatc)}
 if(h==='crown'){add('M164 68L158 24L184 46L200 14L216 46L242 24L236 68Q200 58 164 68Z',o.hatc);add(oval(200,50,8,8),o.gem||'#ef476f')}
 if(h==='tiara'){add('M170 66L172 46L188 56L200 34L212 56L228 46L230 66Q200 56 170 66Z',o.hatc);add(oval(200,54,6,6),o.gem||'#ef476f')}
 if(h==='pagdi'){add('M148 84C140 20 260 20 252 84Q200 58 148 84Z',o.hatc);add('M152 62Q200 26 250 66L246 76Q200 46 150 76Z',o.feather);add(oval(200,46,9,11),o.gem||'#ffd23f')}
 if(h==='chef'){add('M166 66C130 56 140 10 176 20C184 -4 218 -4 226 20C262 10 272 56 234 66Z',o.hatc);add('M166 66Q200 56 234 66L232 84Q200 74 168 84Z',o.feather)}
 if(h==='wizard'){add('M152 74L206 -2L250 74Q200 56 152 74Z',o.hatc);add(star(202,40,13),o.feather)}
 if(h==='farm'){add('M162 74Q162 24 200 24Q238 24 238 74Z',o.hatc);add('M122 80Q200 52 278 80Q200 100 122 80Z',o.hatc);add('M163 58Q200 46 237 58L238 70Q200 60 162 70Z',o.feather)}
 /* things to hold */
 if(o.wand){add('M278 372l8 -4 56 -112 -8 -4Z','#b07b45');add(star(344,240,30),o.wand)}
 if(o.balloon){line('M36 302Q20 220 58 150');add(oval(60,108,38,46),o.balloon)}
 if(o.shield){add('M292 330L356 330L356 374Q350 416 324 430Q298 416 292 374Z',o.shield);add(star(324,372,20),o.trim)}
 if(o.flower){line('M40 300L36 236');[0,1,2,3,4].forEach(i=>add(oval(36+17*Math.cos(i*1.257),222+17*Math.sin(i*1.257),13,13),o.flower));add(oval(36,222,10,10),'#ffd23f')}
 if(o.badge)add(star(200,240,24),o.badge);
 return{parts:p,lines,face}}

const BOOK=[
 ['टोपी वाला राजकुमार','Prince with a feather',{hat:'feather',hatc:'#ffd23f',feather:'#6ec6ff',hair:'#7a4a25',top:'#9b5de5',sleeve:'#ef476f',belt:'#2fbf71',buckle:'#ef476f',collar:'#bde8ff',cape:'#8fd3f4',pants:'#4a6fd0',boots:'#5b3a24'}],
 ['गाउन वाली राजकुमारी','Princess in a gown',{body:'gown',hat:'tiara',hatc:'#ffd23f',hair:'#5a3216',hairBack:'#5a3216',top:'#ff7ab8',panel:'#ffd6ea',trim:'#b5179e',puff:'#ffa6d1',shoes:'#b5179e'}],
 ['राजा साहब','The king',{hat:'crown',hatc:'#ffd23f',hair:'#8d8d99',beard:'#d9d9e3',top:'#d62839',belt:'#ffd23f',buckle:'#4361ee',cape:'#7b2cbf',collar:'#ffffff',pants:'#3a506b',boots:'#4a2c1a',body:'coat',panel:'#ffe8b0',trim:'#ffd23f'}],
 ['परी रानी','Fairy queen',{body:'gown',wings:'#b8f2e6',wand:'#ffd23f',hair:'#e85d04',hairBack:'#e85d04',hat:'tiara',hatc:'#90e0ef',top:'#48cae4',panel:'#caf0f8',trim:'#0077b6',shoes:'#ffd23f'}],
 ['लहँगा वाली गुड़िया','Girl in a lehenga',{body:'lehenga',skin:'#e8a877',hair:'#2b1a12',hairBack:'#2b1a12',top:'#e63946',pants:'#ff9f1c',trim:'#2a9d8f',panel:'#ffd23f',puff:'#e63946',shoes:'#e63946',flower:'#ff5d8f'}],
 ['पगड़ी वाला मुन्ना','Boy with a pagdi',{skin:'#e8a877',hat:'pagdi',hatc:'#ff7b00',feather:'#ffd23f',gem:'#2ec4b6',hair:'#2b1a12',body:'coat',top:'#2ec4b6',panel:'#fff3b0',trim:'#ffd23f',pants:'#ffffff',boots:'#8d5524',belt:'#e63946'}],
 ['जादूगर','The wizard',{hat:'wizard',hatc:'#3a0ca3',feather:'#ffd23f',hair:'#c9c9d6',beard:'#e9e9f2',body:'coat',top:'#4361ee',panel:'#7b2cbf',trim:'#ffd23f',cape:'#3a0ca3',pants:'#240046',boots:'#5a189a',wand:'#80ffdb'}],
 ['अंतरिक्ष यात्री','Astronaut',{bubble:'#cdefff',hair:'#3b2314',body:'coat',top:'#e9ecef',panel:'#4cc9f0',trim:'#f72585',belt:'#adb5bd',pants:'#e9ecef',boots:'#4361ee',cuff:'#f72585',badge:'#ffd23f'}],
 ['रसोइया','The chef',{hat:'chef',hatc:'#ffffff',feather:'#ef476f',hair:'#5a3216',body:'coat',top:'#ffffff',panel:'#ef476f',trim:'#3a506b',belt:'#3a506b',pants:'#6c757d',boots:'#343a40',balloon:'#ff9f1c'}],
 ['किसान दीदी','Farmer girl',{body:'gown',hat:'farm',hatc:'#e9c46a',feather:'#e76f51',hairBack:'#6f4518',hair:'#6f4518',top:'#52b788',panel:'#fefae0',trim:'#2d6a4f',puff:'#f4a261',shoes:'#8d5524',flower:'#ffd23f'}],
 ['वीर रक्षक','The brave knight',{hat:'feather',hatc:'#adb5bd',feather:'#ef233c',hair:'#4a2511',top:'#8d99ae',sleeve:'#adb5bd',belt:'#7f5539',cape:'#ef233c',pants:'#495057',boots:'#6c757d',cuff:'#ced4da',shield:'#4361ee',trim:'#ffd23f'}],
 ['सुपर दोस्त','Super friend',{hair:'#1d1d2b',top:'#2b59c3',belt:'#ffd23f',buckle:'#ef233c',cape:'#ef233c',pants:'#2b59c3',boots:'#ef233c',badge:'#ffd23f',balloon:'#80ed99'}],
 ['गुब्बारे वाली सहेली','Friend with a balloon',{body:'gown',hair:'#c1121f',hairBack:'#c1121f',top:'#ffd23f',panel:'#fff3b0',trim:'#f77f00',puff:'#90dbf4',shoes:'#f72585',balloon:'#f72585'}],
 ['सैर वाला लड़का','Boy on a walk',{hair:'#8a5a2b',top:'#ffd23f',vest:'#8ecae6',belt:'#6f4e37',pants:'#5c4b42',boots:'#a47148',cuff:'#bc8a5f',balloon:'#ef476f'}]];

const COLOURS=('#e6194b #ff595e #d62828 #9d0208 #ff5d8f #ff99c8 #ffc2d1 #b5179e '+
 '#f77f00 #ff9f1c #ffbf69 #ffd23f #ffee32 #fff3b0 #e9c46a #bc8a5f '+
 '#80ed99 #38b000 #2fbf71 #008000 #1b4332 #b7e4c7 #aacc00 #606c38 '+
 '#90e0ef #48cae4 #00b4d8 #0096c7 #4361ee #2b59c3 #023e8a #03045e '+
 '#e0aaff #c77dff #9b5de5 #7b2cbf #5a189a #3a0ca3 #2ec4b6 #80ffdb '+
 '#ffe0bd #f2b98b #e8a877 #c68642 #8d5524 #7a4a25 #4a2c1a #2b1a12 '+
 '#ffffff #e9ecef #ced4da #adb5bd #6c757d #495057 #212529 #000000').split(' ');
const stripes=c=>c.map((v,i)=>`<rect y="${i*6}" width="36" height="6" fill="${v}"/>`).join('');
const MAGIC={rainbow:stripes(['#ff595e','#ff9f1c','#ffd23f','#38b000','#4361ee','#9b5de5']),
 stars:`<rect width="36" height="36" fill="#3a0ca3"/><path d="${star(11,11,8)}${star(27,27,6)}" fill="#ffd23f"/>`,
 dots:'<rect width="36" height="36" fill="#ff5d8f"/><circle cx="9" cy="9" r="6" fill="#fff"/><circle cx="27" cy="27" r="6" fill="#fff"/>',
 hearts:'<rect width="36" height="36" fill="#ffd6e7"/><path d="M18 29C4 19 8 7 18 14C28 7 32 19 18 29Z" fill="#e6194b"/>',
 checks:'<rect width="36" height="36" fill="#fff"/><path d="M0 0h18v18H0ZM18 18h18v18H18Z" fill="#00b4d8"/>',
 gold:'<rect width="36" height="36" fill="#f4b400"/><path d="M0 24L24 0h8L0 32ZM16 36L36 16v8l-12 12Z" fill="#ffe680"/>',
 sea:'<rect width="36" height="36" fill="#0096c7"/><path d="M0 12q9 -10 18 0t18 0M0 30q9 -10 18 0t18 0" fill="none" stroke="#caf0f8" stroke-width="4"/>',
 grass:'<rect width="36" height="36" fill="#80ed99"/><path d="M4 34l4-16 4 16M22 20l4-16 4 16" fill="#2d6a4f"/>'};
const defs=()=>`<defs>${Object.entries(MAGIC).map(([k,v])=>`<pattern id="cb-${k}" width="36" height="36" patternUnits="userSpaceOnUse">${v}</pattern>`).join('')}</defs>`;
const paint=v=>v&&v[0]!=='#'?`url(#cb-${v})`:v||'#fff';
function drawing(i,fills,sample){const f=figure(BOOK[i][2]),st=`stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
 const eyes=[180,220].map(x=>`<path d="${oval(x,111,9,8)}" fill="#fff" ${st}/><circle cx="${x+1}" cy="112" r="5" fill="${INK}"/><circle cx="${x+3}" cy="109" r="1.8" fill="#fff"/>`).join('');
 /* the face goes in just before the beard or hat that covers it */
 const head=f.parts.findIndex(p=>p[0].startsWith('M155 100'));let out='';
 const behind=f.lines.map(d=>`<path d="${d}" fill="none" ${st} pointer-events="none"/>`).join('');
 f.parts.forEach(([d,c],n)=>{out+=`<path class="part" data-n="${n}" d="${d}" fill="${sample?c:paint(fills[n])}" ${st}/>`;if(n===head)out+=`<g pointer-events="none">${eyes+f.face.map(a=>`<path d="${a}" fill="none" ${st}/>`).join('')}</g>`});
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -10 400 630" role="img" aria-label="${BOOK[i][1]}">${sample?'':defs()}${out}${behind}</svg>`}
const kept=()=>get('bdbook',{});
let brush='#e6194b';
function bookList(){screen(true);const h=L2('रंग किताब','Colouring book');txt('h2','','📒 '+h);say(h);const g=el('div','grid cb-list',''),done=kept();
 BOOK.forEach(([hi,en],i)=>{const b=btn('tile',`${drawing(i,{},true)}<small>${L2(hi,en)}</small>${done[i]?.done?'<em>✔</em>':''}`,()=>go(()=>page(i)),g)})}
function page(i){screen(true);const [hi,en]=BOOK[i],all=kept(),state=all[i]||{f:{}},fills=state.f,undo=[],total=figure(BOOK[i][2]).parts.length;txt('h2','',L2(hi,en));say(L2(hi,en));
 const sheet=el('div','cb-sheet',`<div class="cb-sample">${drawing(i,{},true)}</div><div class="cb-main">${drawing(i,fills)}</div>`),main=sheet.lastChild;
 const save=()=>{const now=kept();now[i]={f:fills,done:Object.keys(fills).length>=total};put('bdbook',now)};
 const show=n=>main.querySelector(`[data-n="${n}"]`).setAttribute('fill',paint(fills[n]));
 main.onclick=e=>{const part=e.target.closest('.part');if(!part)return;const n=part.dataset.n;if(fills[n]===brush)return;undo.push([n,fills[n]]);const was=Object.keys(fills).length;fills[n]=brush;show(n);save();beep([500+Math.random()*400,900]);
  if(was<total&&Object.keys(fills).length===total){const m=L2('वाह! कितना सुंदर रंगा!','Wow! How beautifully coloured!');tick('c:book'+i);party();say(m)}};
 const tools=el('div','row cb-tools','');
 btn('soft','↶',()=>{const last=undo.pop();if(!last)return;const [n,v]=last;v?fills[n]=v:delete fills[n];show(n);save()},tools).setAttribute('aria-label','undo');
 let sure=0;btn('soft','🗑️',()=>{if(Date.now()-sure>4000){sure=Date.now();return say(L2('सब मिटाने के लिए दोबारा दबाओ','Tap again to clear'))}Object.keys(fills).forEach(n=>{delete fills[n];show(n)});undo.length=0;save()},tools).setAttribute('aria-label','clear');
 btn('soft','💾',()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=800;c.height=1260;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,800,1260);x.drawImage(img,0,0,800,1260);const a=document.createElement('a');a.download=`bal-duniya-${en.toLowerCase().replace(/ /g,'-')}.png`;a.href=c.toDataURL('image/png');a.click();say(L2('तस्वीर सहेज ली','Picture saved'))};
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(main.innerHTML.replace('<svg ','<svg width="800" height="1260" '))},tools).setAttribute('aria-label','save');
 btn('soft','➡️',()=>swap(()=>page((i+1)%BOOK.length)),tools).setAttribute('aria-label','next');
 app.querySelector('.dock')?.remove();const pal=el('div','cb-pal','');
 const chip=(value,style,into)=>{const b=btn(value===brush?'on':'','',()=>{brush=value;pal.querySelectorAll('button,label').forEach(n=>n.classList.remove('on'));b.classList.add('on');beep([700])},into);b.style.background=style;b.setAttribute('aria-label',value);return b};
 const magic=pal;
 COLOURS.forEach(c=>chip(c,c,pal));
 Object.keys(MAGIC).reverse().forEach(k=>pal.prepend(chip(k,`url('data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36">${MAGIC[k]}</svg>`)}')`,magic)));
 const own_=el('label','cb-own','🌈<input type="color" value="#ff6600">');pal.prepend(own_);own_.lastChild.oninput=e=>{brush=e.target.value;own_.style.background=brush;pal.querySelectorAll('.on').forEach(n=>n.classList.remove('on'));own_.classList.add('on')};}

window.bookList=bookList;
const homeBook=home;home=()=>{homeBook();if(app.querySelector('.cb-open'))return;const b=btn('soft cb-open','📒 '+L2('रंग किताब','Colouring book'),()=>go(bookList));const at=app.querySelector('.grid');if(at)at.before(b)};
const padBook=drawPad;drawPad=()=>{padBook();const h=app.querySelector('h2');const b=btn('go','📒 '+L2('रंग किताब','Colouring book'),()=>go(bookList));h&&h.after(b)};
if(!trail.length)home();
})();
