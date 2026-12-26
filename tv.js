// Bal TV: tap your picture once and it plays by itself until the parent's daily time is over. No reading needed.
(function(){
const {say}=window.BD;
const AGES=[['3','🐣','3–5',['song','dance']],['6','🦊','6–8',['toon','story','fun','dance']],['9','🚀','9–13',['gyan']]];
const css=document.createElement('style');css.textContent=`#tv{position:fixed;inset:0;z-index:20;background:#1d1040;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:12px;text-align:center}
#tv button{border-radius:30px;background:#7b2ff7;font-size:48px;padding:12px 20px;box-shadow:0 6px 0 #0005}#tv .age{width:min(80vw,300px);font-size:76px}#tv .age b{font-size:30px;margin-left:14px}
#tv .age.on{background:#ff2e63}#tvbox{width:100%;max-width:720px;aspect-ratio:16/9;background:#000;border-radius:18px;overflow:hidden}#tvbox iframe{width:100%;height:100%;border:0}
#tvrow{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
#tvin{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;width:100%}
#tv.full{padding:0;background:#000}#tv.full #tvin{position:fixed;inset:0;gap:0;width:auto;background:#000}
#tv.full #tvbox{position:absolute;inset:0;max-width:none;width:100%;height:100%;aspect-ratio:auto;border-radius:0}
#tv.full #tvrow{position:absolute;z-index:2;top:8px;left:8px;right:8px;justify-content:space-between;pointer-events:none}
#tv.full #tvrow button{pointer-events:auto;font-size:26px;padding:8px 14px;background:#000a;box-shadow:none}
@media(orientation:portrait){#tv.full #tvin{inset:auto;top:50%;left:50%;width:100vh;height:100vw;width:100dvh;height:100dvw;transform:translate(-50%,-50%) rotate(90deg)}}
#tvsound{position:absolute;z-index:3;bottom:16%;left:50%;transform:translateX(-50%);font-size:44px;padding:12px 30px;border-radius:40px;background:#ff2e63}
.tvtop{grid-column:1/-1;width:min(100%,560px);margin:6px auto;display:block;font-size:26px;font-weight:800;padding:16px;border-radius:26px;background:#ff2e63;box-shadow:0 6px 0 #0004}`;document.head.append(css);
let tv=document.createElement('div');tv.id='tv';document.body.append(tv);
let pl=null,timer=null,queue=[],lives=[],at=0,cur=null,back=null,liveMode=false,run=0,ended=0;
const off=()=>{tv.classList.remove('full');run++;clearInterval(timer);try{pl&&pl.destroy&&pl.destroy()}catch(e){}pl=null;tv.classList.remove('play');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
const btn=(txt,label,f,parent=tv)=>{const b=document.createElement('button');b.textContent=txt;b.setAttribute('aria-label',label);b.onclick=f;parent.append(b);return b};
const toGames=()=>{off();tv.remove()};
const wide=matchMedia('(orientation:landscape) and (max-height:600px)');
const setFull=on=>{tv.classList.toggle('full',on);const b=tv.querySelector('[aria-label="पूरी स्क्रीन"]');if(b)b.textContent=on?'✖️':'⛶';
 if(on){const f=tv.requestFullscreen;f&&Promise.resolve(f.call(tv)).then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{})}else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
wide.addEventListener('change',e=>{if(tv.isConnected&&tv.classList.contains('play'))setFull(e.matches)});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&tv.classList.contains('full')&&!wide.matches)setFull(false)});
/* learns what this child stays with */
let likes={};try{likes=JSON.parse(localStorage.getItem('bdlike'))||{}}catch(e){}
let since=Date.now();const learn=d=>{const v=ALL.find(x=>x[0]===cur);if(v&&d>0){likes[v[1]]=(likes[v[1]]||0)+(Date.now()-since<10000?-1:1);likes[v[1]]=Math.max(-10,Math.min(10,likes[v[1]]));try{localStorage.setItem('bdlike',JSON.stringify(likes))}catch(e){}}since=Date.now()};
const show_tv=()=>{if(!tv.isConnected)document.body.append(tv)};
function sleep(){off();if(window.ROBOT){ROBOT.sleep(tv,btn);return}tv.innerHTML='<div style="font-size:120px">🌙</div><h2>आज के लिए बस!<br>अब खेलने चलो।</h2>';say('आज के लिए बस। अब बाहर खेलने चलो।');btn('🎮','खेल',toGames)}
function ages(){off();show_tv();tv.innerHTML='';let last;try{last=localStorage.getItem('bdage')}catch(e){}
 AGES.forEach(a=>{const b=btn('',a[2]+' साल',()=>{try{localStorage.setItem('bdage',a[0])}catch(e){}start(a)});b.className='age'+(a[0]===last?' on':'');b.innerHTML=`${a[1]}<b>${a[2]}</b>`});
 btn('📺','लाइव टीवी',()=>live(ages));btn('🎮','खेल',toGames)}
function pickList(cats){const fit=v=>cats.includes(v[1])&&!data.ids.includes(v[0]);let l=ALL.filter(v=>fit(v)&&inLang(v));if(l.length<10)l=ALL.filter(v=>fit(v)&&(!v[3]||v[3]==='hi'||v[3]==='en'));
 const order=a=>a.map(v=>[Math.random()+(likes[v[1]]||0)/20,v]).sort((p,q)=>q[0]-p[0]).map(x=>x[1]);
 return [...order(l.filter(v=>v[2]==='h')),...order(l.filter(v=>v[2]!=='h'))].map(v=>v[0])}
function show(id){cur=id;if(pl&&pl.loadVideoById)pl.loadVideoById(id)}
function move(d){if(!queue.length)return;learn(d);at=(at+d+queue.length)%queue.length;show(queue[at])}
function player(quiet){off();show_tv();const mine=run;tv.classList.add('play');tv.innerHTML='<div id="tvin"><div id="tvbox"><div></div></div><div id="tvrow"></div></div>';const row=tv.querySelector('#tvrow');
 btn('⬅️','वापस',()=>back(),row);btn('⏮️','पिछला',()=>move(-1),row);btn('⏭️','अगला',()=>move(1),row);
 if(!liveMode&&lives.length)btn('📡','लाइव',()=>live(back),row);btn('⛶','पूरी स्क्रीन',()=>setFull(!tv.classList.contains('full')),row);btn('🎮','खेल',toGames,row);
 cur=queue[at];since=Date.now();if(wide.matches)setFull(true);
 if(quiet){const s=btn('🔊','आवाज़',()=>{pl&&pl.unMute&&pl.unMute();s.remove()},tv.querySelector('#tvin'));s.id='tvsound'}
 const make=()=>{if(mine!==run)return;if(!window.YT||!YT.Player)return setTimeout(make,300);
  pl=new YT.Player(tv.querySelector('#tvbox div'),{host:'https://www.youtube-nocookie.com',videoId:cur,playerVars:{autoplay:1,playsinline:1,rel:0,fs:0,mute:quiet?1:0,origin:location.origin},
   events:{onStateChange:e=>{if(e.data===1&&!data.ids.includes(cur)){data.ids.push(cur);save()}if(e.data===0){if(++ended%3===0&&window.ROBOT)ROBOT.offer(tv,()=>move(1));else move(1)}},onError:()=>move(1)}})};make();
 timer=setInterval(()=>{if(document.hidden)return;data.sec=(data.sec||0)+1;save();if(timeUp())sleep()},1000)}
const allLive=()=>shuffle([...(typeof LIVE==='undefined'?[]:LIVE)]).sort((x,y)=>(y[2]===LANG)-(x[2]===LANG));
function live(from){back=from;show_tv();if(timeUp())return sleep();stop();queue=allLive().map(v=>v[0]);at=0;
 if(!queue.length){off();tv.innerHTML='<h2>अभी कोई लाइव नहीं है।</h2>';btn('⬅️','वापस',()=>back());return}liveMode=true;player()}
function start(a,quiet){if(timeUp())return sleep();stop();back=ages;liveMode=false;lives=allLive().filter(v=>a[3].includes(v[3]));
 queue=[...(lives[0]?[lives[0][0]]:[]),...pickList(a[3])];at=0;player(quiet)}
const mine=()=>{let v;try{v=localStorage.getItem('bdage')}catch(e){}return AGES.find(a=>a[0]===v)};
window.BDTV={ages};
/* big buttons at the top of the games page */
const home=document.getElementById('home'),oldTile=[...home.querySelectorAll('.tile')].find(t=>t.textContent.includes('लाइव टीवी'));oldTile&&oldTile.remove();
const bar=document.createElement('div');bar.style.width='100%';const h1=home.querySelector('h1');h1?h1.after(bar):home.prepend(bar);
btn('📺 लाइव टीवी','लाइव टीवी',()=>live(toGames),bar).className='tvtop';btn('▶️ बाल टीवी','बाल टीवी',()=>{const a=mine();a?(back=toGames,start(a),back=toGames):ages()},bar).className='tvtop';
if(location.hash==='#games'){tv.remove();const l=document.createElement('a');l.href='index.html';l.textContent='⬅️ बाल दुनिया';l.style.cssText='display:block;color:#ffd60a;font-weight:800;font-size:20px;padding:10px';document.getElementById('home').prepend(l);return}
const a=mine();if(a){start(a,true);if(!timeUp())back=toGames}else ages();
})();
