// Bal TV: tap your picture once and it plays by itself until the parent's daily time is over. No reading needed.
(function(){
const {say}=window.BD;
const AGES=[['3','🐣','3–5',['song','dance']],['6','🦊','6–8',['toon','story','fun','dance']],['9','🚀','9–13',['gyan']]];
const css=document.createElement('style');css.textContent=`#tv{position:fixed;inset:0;z-index:20;background:#1d1040;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:12px;text-align:center}
#tv button{border-radius:30px;background:#7b2ff7;font-size:56px;padding:14px 24px;box-shadow:0 6px 0 #0005}#tv .age{width:min(80vw,300px);font-size:76px}#tv .age b{font-size:30px;margin-left:14px}
#tv .age.on{background:#ff2e63}#tvbox{width:100%;max-width:720px;aspect-ratio:16/9;background:#000;border-radius:18px;overflow:hidden}#tvbox iframe{width:100%;height:100%;border:0}`;document.head.append(css);
const tv=document.createElement('div');tv.id='tv';document.body.append(tv);
let pl=null,timer=null,queue=[],lives=[],at=0,li=0,cur=null;
const off=()=>{clearInterval(timer);try{pl&&pl.destroy&&pl.destroy()}catch(e){}pl=null};
const btn=(txt,label,f,parent=tv)=>{const b=document.createElement('button');b.textContent=txt;b.setAttribute('aria-label',label);b.onclick=f;parent.append(b);return b};
const toGames=()=>{off();tv.remove()};
function sleep(){off();tv.innerHTML='<div style="font-size:120px">🌙</div><h2>आज के लिए बस!<br>अब खेलने चलो।</h2>';say('आज के लिए बस। अब बाहर खेलने चलो।');btn('🎮','खेल',toGames)}
function ages(){off();tv.innerHTML='';let last;try{last=localStorage.getItem('bdage')}catch(e){}
 AGES.forEach(a=>{const b=btn('',a[2]+' साल',()=>{try{localStorage.setItem('bdage',a[0])}catch(e){}start(a)});b.className='age'+(a[0]===last?' on':'');b.innerHTML=`${a[1]}<b>${a[2]}</b>`});
 btn('🎮','खेल',toGames)}
function pickList(cats){const fit=v=>cats.includes(v[1])&&!data.ids.includes(v[0]);let l=ALL.filter(v=>fit(v)&&inLang(v));if(l.length<10)l=ALL.filter(v=>fit(v)&&(!v[3]||v[3]==='hi'||v[3]==='en'));
 return [...shuffle(l.filter(v=>v[2]==='h')),...shuffle(l.filter(v=>v[2]!=='h'))].map(v=>v[0])}
function show(id){cur=id;if(pl&&pl.loadVideoById)pl.loadVideoById(id)}
function skip(){if(!queue.length)return;show(queue[at++%queue.length])}
function start(a){if(timeUp())return sleep();stop();queue=pickList(a[3]);at=0;li=0;
 lives=shuffle((typeof LIVE==='undefined'?[]:LIVE).filter(v=>a[3].includes(v[3])));lives.sort((x,y)=>(y[2]===LANG)-(x[2]===LANG));
 tv.innerHTML='<div id="tvbox"><div></div></div>';const row=document.createElement('div');row.style.cssText='display:flex;gap:14px';tv.append(row);
 btn('⏭️','अगला',skip,row);if(lives.length)btn('📡','लाइव',()=>show(lives[++li%lives.length][0]),row);btn('🏠','वापस',ages,row);btn('🎮','खेल',toGames,row);
 const first=lives.length?lives[0][0]:queue[at++];
 const make=()=>{if(!tv.querySelector('#tvbox'))return;if(!window.YT||!YT.Player)return setTimeout(make,300);cur=first;
  pl=new YT.Player(tv.querySelector('#tvbox div'),{host:'https://www.youtube-nocookie.com',videoId:first,playerVars:{autoplay:1,playsinline:1,rel:0,origin:location.origin},
   events:{onStateChange:e=>{if(e.data===1&&!data.ids.includes(cur)){data.ids.push(cur);save()}if(e.data===0)skip()},onError:()=>skip()}})};make();
 clearInterval(timer);timer=setInterval(()=>{if(document.hidden)return;data.sec=(data.sec||0)+1;save();if(timeUp())sleep()},1000)}
ages();
})();
