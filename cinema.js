// The cinematic layer: sun rays, gold sparkles, a rocking boat, glass cards. A grown-up can switch it off behind 🔒.
(()=>{
const apply=()=>document.body.classList.toggle('cinema',get('bdcinema',true));apply();
const svg=document.querySelector('#sky svg');
if(svg){const NS='http://www.w3.org/2000/svg',night=document.body.classList.contains('night');
 /* the little boat rocks while it drifts */
 const hull=[...svg.querySelectorAll('path')].find(p=>p.getAttribute('d')?.startsWith('M0 752h54'));
 if(hull){const drift=hull.parentNode,rock=document.createElementNS(NS,'g');rock.setAttribute('class','rock');rock.append(...drift.childNodes);drift.append(rock)}
 const layer=document.createElementNS(NS,'g');layer.setAttribute('class','cine');layer.setAttribute('pointer-events','none');let s='';
 if(!night){s+='<g class="rays">';for(const [a,w] of [[105,9],[128,6],[150,11],[175,7]]){const r=t=>`${(330+760*Math.cos(t*Math.PI/180)).toFixed(0)} ${(92+760*Math.sin(t*Math.PI/180)).toFixed(0)}`;s+=`<path d="M330 92L${r(a)}L${r(a+w)}Z" fill="#fff2b0" opacity=".16"/>`}s+='</g>'}
 for(let i=0;i<16;i++)s+=`<circle class="spark" cx="${(i*97+40)%400}" cy="${260+(i*71)%430}" r="${2+i%3}" fill="#ffd60a" stroke="#fff6c2" stroke-width="1.5" style="animation-delay:-${i*.55}s"/>`;
 layer.innerHTML=s;svg.append(layer)}
/* the painted meadow and objects from his pictures, in the places of the drawings. Birds, kites, butterflies and balloons stay. */
const sky=document.getElementById('sky');
if(svg)[...svg.children].forEach(n=>{const cls=n.getAttribute('class')||'';if(!['cine','fly','rise','kite','leaf','twinkle'].includes(cls)&&!n.textContent.includes('🦋')&&n.tagName!=='defs')n.classList.add('drawn')});
const meadow=document.createElement('div');meadow.id='meadow';meadow.innerHTML=['boat','sunflower','mushroom','tulip','rabbit','peacock','hibiscus'].map(n=>`<img class="m-${n}" src="assets/scene/${n}.webp" alt="">`).join('');sky.append(meadow);
/* his moving garden scene: silent, loops forward and back so the boat never jumps */
const live=document.createElement('div');live.id='lively';live.innerHTML='<video muted loop playsinline preload="auto" poster="assets/scene/lively.webp" src="assets/scene/lively.mp4"></video>';sky.append(live);
const film=live.firstChild;film.muted=true;
/* rest it while a video is on screen, in calm mode, or when the old look is chosen */
const run=()=>{const on=get('bdcinema',true)&&!document.hidden&&!document.body.classList.contains('calm')&&!app.querySelector('iframe');if(!on)film.pause();else if(film.paused)film.play().catch(()=>{})};
film.addEventListener('playing',()=>sky.classList.add('moving'));
const scene=()=>{sky.classList.toggle('cinematic-bg',get('bdcinema',true));run()};scene();
document.addEventListener('visibilitychange',run);document.addEventListener('pointerdown',run);
new MutationObserver(run).observe(app,{childList:true,subtree:true});
/* the big star of a task is the golden one */
new MutationObserver(()=>{if(get('bdcinema',true))app.querySelectorAll('.big').forEach(b=>{if(b.textContent.trim()==='⭐')b.innerHTML='<img class="star3d" src="assets/scene/star.webp" alt="⭐">'})}).observe(app,{childList:true,subtree:true});
const parentsCine=parents;parents=()=>{parentsCine();txt('h2','','✨ New look');const on=get('bdcinema',true);btn(on?'soft':'go',on?'Cinematic look is ON · tap to switch off':'Switch the cinematic look on',()=>{put('bdcinema',!on);apply();scene();parents()})};
})();
