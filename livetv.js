// Live streams from children's channels. Time here counts toward the parent's daily video limit.
(function(){
const {el,open,tile}=window.BD;
const done=w=>{w.innerHTML='';el('div','pic','🌙',w);el('p','q','आज के लिए बस! कल फिर मिलेंगे।',w)};
tile('📺','लाइव टीवी',()=>{const w=open('📺 लाइव टीवी');if(timeUp())return done(w);
 const list=LIVE.filter(v=>LANG==='all'||v[2]===LANG);const show=list.length?list:LIVE;
 if(!show.length){el('p','q','अभी कोई लाइव नहीं है। थोड़ी देर बाद देखो।',w);return}
 const box=el('div','','',w);box.style.cssText='width:100%;aspect-ratio:16/9';const row=el('div','row','',w);
 const play=id=>{box.innerHTML=`<iframe style="width:100%;height:100%;border:0" allow="autoplay; encrypted-media" allowfullscreen src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0"></iframe>`};
 show.forEach(([id,name])=>el('button','opt',name,row).onclick=()=>play(id));play(show[0][0]);
 const t=setInterval(()=>{if(!box.isConnected)return clearInterval(t);if(document.hidden)return;data.sec=(data.sec||0)+1;save();if(timeUp()){clearInterval(t);done(w)}},1000)});
})();
