// Bal TV: tap your picture once and it plays by itself until the parent's daily time is over. No reading needed.
(function(){
const {say}=window.BD;
const AGES=[['3','🐣','3–5',['song','dance']],['6','🦊','6–8',['toon','story','fun','dance']],['9','🚀','9–13',['gyan']]];
const css=document.createElement('style');css.textContent=`#tv{position:fixed;inset:0;z-index:20;background:#1d1040;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:12px;text-align:center}
#tv button{border-radius:30px;background:#7b2ff7;font-size:48px;padding:12px 20px;box-shadow:0 6px 0 #0005}#tv .age{width:min(80vw,300px);font-size:76px}#tv .age b{font-size:30px;margin-left:14px}
#tv .age.on{background:#ff2e63}#tvbox{width:100%;max-width:720px;aspect-ratio:16/9;background:#000;border-radius:18px;overflow:hidden}#tvbox iframe{width:100%;height:100%;border:0}
#tvrow{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
@media(orientation:landscape) and (max-height:600px){#tv.play{padding:0;gap:0;background:#000}#tv.play #tvbox{position:absolute;inset:0;max-width:none;width:100%;height:100%;aspect-ratio:auto;border-radius:0}
#tv.play #tvrow{position:absolute;z-index:2;top:8px;left:env(safe-area-inset-left,8px);right:env(safe-area-inset-right,8px);justify-content:space-between;pointer-events:none}
#tv.play #tvrow button{pointer-events:auto;font-size:26px;padding:8px 14px;background:#000a;box-shadow:none}}
.tvtop{grid-column:1/-1;width:min(100%,560px);margin:6px auto;display:block;font-size:26px;font-weight:800;padding:16px;border-radius:26px;background:#ff2e63;box-shadow:0 6px 0 #0004}`;document.head.append(css);
let tv=document.createElement('div');tv.id='tv';document.body.append(tv);
let pl=null,timer=null,queue=[],lives=[],at=0,cur=null,back=null,liveMode=false,run=0;
const off=()=>{run++;clearInterval(timer);try{pl&&pl.destroy&&pl.destroy()}catch(e){}pl=null;tv.classList.remove('play');if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
const btn=(txt,label,f,parent=tv)=>{const b=document.createElement('button');b.textContent=txt;b.setAttribute('aria-label',label);b.onclick=f;parent.append(b);return b};
const toGames=()=>{off();tv.remove()};
const show_tv=()=>{if(!tv.isConnected)document.body.append(tv)};
function sleep(){off();tv.innerHTML='<div style="font-size:120px">🌙</div><h2>आज के लिए बस!<br>अब खेलने चलो।</h2>';say('आज के लिए बस। अब बाहर खेलने चलो।');btn('🎮','खेल',toGames)}
function ages(){off();show_tv();tv.innerHTML='';let last;try{last=localStorage.getItem('bdage')}catch(e){}
 AGES.forEach(a=>{const b=btn('',a[2]+' साल',()=>{try{localStorage.setItem('bdage',a[0])}catch(e){}start(a)});b.className='age'+(a[0]===last?' on':'');b.innerHTML=`${a[1]}<b>${a[2]}</b>`});
 btn('📺','लाइव टीवी',()=>live(ages));btn('🎮','खेल',toGames)}
function pickList(cats){const fit=v=>cats.includes(v[1])&&!data.ids.includes(v[0]);let l=ALL.filter(v=>fit(v)&&inLang(v));if(l.length<10)l=ALL.filter(v=>fit(v)&&(!v[3]||v[3]==='hi'||v[3]==='en'));
 return [...shuffle(l.filter(v=>v[2]==='h')),...shuffle(l.filter(v=>v[2]!=='h'))].map(v=>v[0])}
function show(id){cur=id;if(pl&&pl.loadVideoById)pl.loadVideoById(id)}
function move(d){if(!queue.length)return;at=(at+d+queue.length)%queue.length;show(queue[at])}
const full=()=>{const f=tv.requestFullscreen||tv.webkitRequestFullscreen;if(!f)return;Promise.resolve(f.call(tv)).then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape')).catch(()=>{})};
function player(){off();show_tv();const mine=run;tv.classList.add('play');tv.innerHTML='<div id="tvbox"><div></div></div><div id="tvrow"></div>';const row=tv.querySelector('#tvrow');
 btn('⬅️','वापस',()=>back(),row);btn('⏮️','पिछला',()=>move(-1),row);btn('⏭️','अगला',()=>move(1),row);
 if(!liveMode&&lives.length)btn('📡','लाइव',()=>live(back),row);btn('⛶','पूरी स्क्रीन',()=>document.fullscreenElement?document.exitFullscreen():full(),row);btn('🎮','खेल',toGames,row);
 cur=queue[at];
 const make=()=>{if(mine!==run)return;if(!window.YT||!YT.Player)return setTimeout(make,300);
  pl=new YT.Player(tv.querySelector('#tvbox div'),{host:'https://www.youtube-nocookie.com',videoId:cur,playerVars:{autoplay:1,playsinline:1,rel:0,origin:location.origin},
   events:{onStateChange:e=>{if(e.data===1&&!data.ids.includes(cur)){data.ids.push(cur);save()}if(e.data===0)move(1)},onError:()=>move(1)}})};make();
 timer=setInterval(()=>{if(document.hidden)return;data.sec=(data.sec||0)+1;save();if(timeUp())sleep()},1000)}
const allLive=()=>shuffle([...(typeof LIVE==='undefined'?[]:LIVE)]).sort((x,y)=>(y[2]===LANG)-(x[2]===LANG));
function live(from){back=from;show_tv();if(timeUp())return sleep();stop();queue=allLive().map(v=>v[0]);at=0;
 if(!queue.length){off();tv.innerHTML='<h2>अभी कोई लाइव नहीं है।</h2>';btn('⬅️','वापस',()=>back());return}liveMode=true;player()}
function start(a){if(timeUp())return sleep();stop();back=ages;liveMode=false;lives=allLive().filter(v=>a[3].includes(v[3]));
 queue=[...(lives[0]?[lives[0][0]]:[]),...pickList(a[3])];at=0;player()}
/* big buttons at the top of the games page */
const home=document.getElementById('home'),oldTile=[...home.querySelectorAll('.tile')].find(t=>t.textContent.includes('लाइव टीवी'));oldTile&&oldTile.remove();
const bar=document.createElement('div');bar.style.width='100%';const h1=home.querySelector('h1');h1?h1.after(bar):home.prepend(bar);
btn('📺 लाइव टीवी','लाइव टीवी',()=>live(toGames),bar).className='tvtop';btn('▶️ बाल टीवी','बाल टीवी',ages,bar).className='tvtop';
ages();
})();
