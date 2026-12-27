// Things to do without any video: draw pad, sound game, and a four-card story maker.
const INK=['#111111','#e53935','#ff8a00','#fdd835','#43a047','#00acc1','#1e88e5','#7e57c2','#ff5fa2','#8d5a3b'];
const STAMPS=['⭐','❤️','🌸','🦋','🐟','🚗','🌙','🎈','🐘','🌳','☀️','🐶'];
const GUIDES=['','अ','आ','इ','क','ख','ग','A','B','C','1','2','3','○','△','□','❤','★'];
let art_=get('bdart',[]),guide=0,draft=null,page=-1; // draft: the drawing survives leaving the pad
function keepArt(url){art_=art_.filter(a=>a.u!==url);art_.push({u:url,d:today});art_=art_.slice(-30);try{localStorage.setItem('bdart',JSON.stringify(art_))}catch(e){art_=art_.slice(-8);put('bdart',art_)}}
function drawPad(){screen(true);const h=L2('जादुई ड्रॉ पैड','Magic draw pad');txt('h2','','🎨 '+h);say(h);btn('go','🟦 '+L2('पिक्सेल रंग भरो','Pixel colouring'),()=>go(pixelHome));
 const wrap=el('div','pad-wrap',''),back=el('b',null,GUIDES[guide],wrap),c=el('canvas',null,null,wrap),x=c.getContext('2d',{willReadFrequently:true}),top=el('canvas','lines',null,wrap),o2=top.getContext('2d',{willReadFrequently:true});c.width=top.width=600;c.height=top.height=660;outline(o2,page);back.textContent=page<0?GUIDES[guide]:'';c.setAttribute('aria-label',h);
 let ink=INK[1],size=14,stamp=null,erase=false,down=false,last,drawn=0,bucket=page>=0;const undo=[];if(draft){x.putImageData(draft.img,0,0);drawn=draft.n}
 const hold=()=>draft={img:x.getImageData(0,0,600,660),n:drawn};
 const at=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 const line=(a,b)=>{x.globalCompositeOperation=erase?'destination-out':'source-over';x.strokeStyle=ink;x.lineWidth=erase?size*3:size;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo(...a);x.lineTo(b[0]+.1,b[1]);x.stroke()};
 c.onpointerdown=e=>{e.preventDefault();c.setPointerCapture(e.pointerId);undo.push(x.getImageData(0,0,600,660));if(undo.length>10)undo.shift();last=at(e);if(bucket){if(flood(x,o2,...last,ink)){if(page>=0)tick('c:'+PAGES[page][2]);beep([660,880]);drawn+=20;hold()}else undo.pop();return}if(stamp){x.globalCompositeOperation='source-over';x.font='72px BD3D,system-ui';x.textAlign='center';x.textBaseline='middle';x.fillText(stamp,...last);beep([880]);drawn+=20;hold();return}down=true;line(last,last)};
 c.onpointermove=e=>{if(!down)return;const p=at(e);line(last,p);last=p;drawn++};c.onpointerup=c.onpointercancel=()=>{if(down){down=false;hold()}};
 const mark=(row,b)=>{[...row.children].forEach(k=>k.classList.remove('on'));b.classList.add('on')};
 const colors=el('div','swatches','');INK.forEach((col,i)=>{const b=btn(i===1?'on':'','',()=>{ink=col;if(erase){erase=false;bucket=true;mark(tools,fill)}stamp=null;mark(colors,b);stamps.querySelectorAll('.on').forEach(k=>k.classList.remove('on'))},colors);b.style.background=col;b.setAttribute('aria-label','colour '+(i+1))});
 const tools=el('div','tools','');[['✏️',6],['🖊️',14],['🖌️',30]].forEach(([e,n])=>{const b=btn(n===14&&page<0?'on':'',e,()=>{size=n;erase=false;bucket=false;stamp=null;mark(tools,b)},tools)});
 const fill=btn(page>=0?'on':'','🪣',()=>{bucket=true;erase=false;stamp=null;mark(tools,fill)},tools);
 const er=btn('','🧽',()=>{erase=true;bucket=false;stamp=null;mark(tools,er)},tools);
 btn('','↩️',()=>{const d=undo.pop();if(d){x.putImageData(d,0,0);hold()}},tools);
 const bin=btn('','🗑️',()=>{if(!bin.classList.contains('on')){bin.classList.add('on');say(L2('सब मिटाने के लिए दोबारा दबाओ','Tap again to clear'));setTimeout(()=>bin.classList.remove('on'),2500);return}undo.push(x.getImageData(0,0,600,660));x.clearRect(0,0,600,660);drawn=0;draft=null;bin.classList.remove('on')},tools);
 txt('h2','','🖍️ '+L2('रंग भरो','Colour a picture'));const pages=el('div','pages','');[['⬜','खाली पन्ना','Blank page'],...PAGES].forEach(([e,hi,en],k)=>{const b=btn((k-1===page?'on':'')+(used('c:'+en)?' ticked':''),e,()=>{if(k-1===page)return;page=k-1;draft=null;say(L2(hi,en));swap(drawPad)},pages);b.setAttribute('aria-label',L2(hi,en))});
 const stamps=el('div','stamps','');STAMPS.forEach(s=>{const b=btn('',s,()=>{stamp=s;erase=false;bucket=false;mark(stamps,b)},stamps)});
 const picture=()=>{const o=document.createElement('canvas');o.width=400;o.height=440;const y=o.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,400,440);y.fillStyle='#0002';y.textAlign='center';y.textBaseline='middle';y.font='800 280px BD3D,system-ui';y.fillText(page<0?GUIDES[guide]:'',200,220);y.drawImage(c,0,0,400,440);y.drawImage(top,0,0,400,440);return o.toDataURL('image/jpeg',.8)};
 const r=el('div','row','');
 btn('soft','💡 '+L2('क्या बनाऊँ?','What to draw?'),()=>{const i=pickFresh('idea',TASKS.draw);idea.textContent=`${i[0]} ${tl(i)}`;say(tl(i))},r);
 btn('soft','🔤 '+L2('ऊपर से लिखो','Trace'),()=>{if(page>=0){page=-1;draft=null;guide=1;return swap(drawPad)}guide=(guide+1)%GUIDES.length;back.textContent=GUIDES[guide];if(GUIDES[guide])say(GUIDES[guide])},r);
 const idea=txt('h2','','');
 const r2=el('div','row','');
 btn('soft','💾 '+L2('रखो','Keep'),()=>{if(!drawn)return say(L2('पहले कुछ बनाओ','Draw something first'));keepArt(picture());party();say(L2('रख लिया!','Saved!'))},r2);
 btn('soft','📥 '+L2('फ़ोन में सहेजो','Save to phone'),()=>{if(!drawn)return say(L2('पहले कुछ बनाओ','Draw something first'));const u=picture();keepArt(u);go(()=>gate(()=>swap(()=>picturePage(u))))},r2);
 btn('soft','🖼️ '+L2('मेरे चित्र','My pictures'),()=>go(gallery),r2);
 btn('go','👨‍👩‍👧 '+t('show'),()=>{if(drawn<15)return say(L2('पहले कुछ बनाओ','Draw something first'));const u=picture();go(()=>gate(()=>{keepArt(u);draft=null;wins.push({e:'🎨',c:true,d:today,k:'draw',n:L2('ड्रॉ पैड पर चित्र बनाया','Made a picture on the draw pad')});put('bdwins',wins);swap(()=>{screen(true);const i=el('img','sheetview','');i.src=u;txt('div','panel',t('crown'));road();party();fireworks();say(t('crown'));btn('go','🎨 '+L2('और बनाओ','Draw more'),()=>go(drawPad))})}))},r2)}
function gallery(){screen(true);txt('h2','','🖼️ '+L2('मेरे चित्र','My pictures'));if(!art_.length)return txt('div','panel',L2('अभी कोई चित्र नहीं। बनाओ और रखो!','No pictures yet. Draw and keep one!'));const g=el('div','grid','');art_.slice().reverse().forEach(a=>{const b=btn('card',`<img alt="" src="${a.u}">`,()=>go(()=>gate(()=>swap(()=>picturePage(a.u)))),g)})}
function picturePage(u){screen(true);const c=document.createElement('canvas'),i=new Image();i.onload=()=>{c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0)};i.src=u;c.className='sheetview';app.append(c);
 btn('go','📥 '+L2('फ़ोन में सहेजो','Save to phone'),()=>{const a=document.createElement('a');a.href=u;a.download=`bal-duniya-drawing-${Date.now()}.jpg`;a.click();say(L2('सहेज लिया','Saved'))});
 sheetButtons(()=>c,'bal-duniya-drawing.png');
 const del=btn('soft','🗑️ '+L2('यह चित्र हटाओ','Delete this picture'),()=>{if(!del.dataset.sure){del.dataset.sure=1;del.textContent=L2('हटाने के लिए दोबारा दबाओ','Tap again to delete');return}art_=art_.filter(a=>a.u!==u);put('bdart',art_);history.back()})}

/* which animal or thing makes this sound? */
function soundGame(){screen(true);const s=pickFresh('sounds',BD_FUN.sounds),sound=L2(s[1],s[2]),q=L2(`${sound}… कौन बोलता है?`,`${sound}… who says this?`);txt('h2','','🔊 '+L2('आवाज़ पहचानो','Guess the sound'));el('div','',robo(110));txt('div','panel',q);btn('soft','🔊 '+L2('फिर से सुनो','Hear again'),()=>say(q));
 const msg=txt('h2','',''),g=el('div','puz','');g.style.gridTemplateColumns='repeat(3,1fr)';shuffle([s[0],...some(BD_FUN.sounds.map(v=>v[0]).filter(e=>e!==s[0]),2)]).forEach(e=>{const b=btn('',e,()=>{if(g.dataset.won)return;if(e!==s[0]){b.classList.add('no');msg.textContent=t('again');say(msg.textContent);beep([300,220]);return}g.dataset.won=1;b.classList.add('yes');puz++;put('bdpuz',puz);msg.textContent=L2('🎉 सही! अब तुम भी बोलो','🎉 Yes! Now you say it');say(`${msg.textContent}. ${sound}`);party();whenQuiet(()=>swap(soundGame),2600,()=>b.isConnected)},g)});say(q)}

/* four spinning cards: who, where, doing what, with what */
function storyMix(){screen(true);const F=BD_FUN,pools=[['swho',F.storyWho],['swhere',F.storyWhere],['swhat',F.storyWhat],['sthing',F.storyThing]],cards=pools.map(([k,l])=>pickFresh(k,l));
 txt('h2','','🎲 '+L2('जादुई कहानी बनाओ','Story maker'));txt('div','warn',L2('किसी भी कार्ड को दबाओ, वह घूमेगा','Tap a card to spin it'));const g=el('div','grid','');let line='',busy=false;
 const text=el('div','panel',''),write=()=>{const [w,p,a,th]=cards;line=storyLine(w,p,a).replace(/ (अब आगे|Now tell).*$/,'')+L2(` उसे वहाँ ${th[1]} मिला। अब आगे की कहानी सुनाओ!`,` There they found ${th[2]}. Now tell what happens next!`);text.textContent=line};
 const face=(b,c)=>b.innerHTML=`<span>${c[0]}</span><small>${L2(c[1],c[2])}</small>`;
 cards.forEach((c,i)=>{const b=btn('tile c'+(i+1),'',()=>{if(busy)return;busy=true;let n=0;const spin=setInterval(()=>{const l=pools[i][1];face(b,l[rnd(l.length)]);beep([500+n*40]);if(++n>7){clearInterval(spin);cards[i]=pickFresh(...pools[i]);face(b,cards[i]);busy=false;write();say(L2(cards[i][1],cards[i][2]))}},90)},g);face(b,c)});
 g.after(text);write();btn('soft','🔊 '+L2('कहानी सुनो','Hear it'),()=>say(line));btn('go','🎲 '+L2('सब नए कार्ड','All new cards'),()=>swap(storyMix));btn('soft','🎭 '+L2('सुना दी, मम्मी-पापा को','I told it to Mummy or Papa'),()=>go(()=>gate(()=>{wins.push({e:'🎲',c:true,d:today,k:'story',n:L2('अपनी जादुई कहानी सुनाई','Told a story of her own')});questHit('story');put('bdwins',wins);party();fireworks();swap(()=>{screen(true);el('div','',robo(190,'win'));txt('div','panel',t('crown'));road();say(t('crown'));btn('go','🎲 '+L2('और कहानी','Another story'),()=>go(storyMix))})})));say(line)}

/* one row of big buttons for everything that needs no video */
function playRow(){const g=el('div','grid menu','');[['c3','🟦',L2('पिक्सेल रंग','Pixel colours'),pixelHome],['c1','🎨',L2('ड्रॉ पैड','Draw pad'),drawPad],['c2','❓',L2('पहेली बूझो','Riddles'),riddleRoom],['c3','🔊',L2('आवाज़ पहचानो','Sounds'),soundGame],['c4','🎲',L2('कहानी बनाओ','Story maker'),storyMix],['c5','🧩',L2('दिमागी खेल','Puzzles'),puzzle],['c0','📚',L2('कहानी सुनो','Stories'),tales],['c3','🎵',L2('संगीत बनाओ','Make music'),music]].forEach(([c,e,n,f])=>btn('tile '+c,`<span>${e}</span><small>${n}</small>`,()=>go(f),g))}
