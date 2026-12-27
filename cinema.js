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
/* the painted meadow: the drawn scenery steps back, birds, butterflies, balloons and sparkles stay on top */
let painted=false;const scene=()=>document.getElementById('sky').classList.toggle('cinematic-bg',painted&&get('bdcinema',true));
if(svg)[...svg.children].forEach(n=>{const cls=n.getAttribute('class')||'';if(cls!=='cine'&&cls!=='fly'&&cls!=='rise'&&!n.textContent.includes('🦋')&&n.tagName!=='defs')n.classList.add('drawn')});
fetch('assets/bg_cinematic_hills.webp',{method:'HEAD'}).then(r=>{if(r.ok){painted=true;scene()}}).catch(()=>{});
const parentsCine=parents;parents=()=>{parentsCine();txt('h2','','✨ New look');const on=get('bdcinema',true);btn(on?'soft':'go',on?'Cinematic look is ON · tap to switch off':'Switch the cinematic look on',()=>{put('bdcinema',!on);apply();scene();parents()})};
})();
