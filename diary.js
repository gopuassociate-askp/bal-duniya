// Parent's diary: what was opened, for how long, which videos were watched or skipped. Stays on this phone only.
(function(){
const {el,open,R,tile}=window.BD,K='bdlog';
let log;try{log=JSON.parse(localStorage.getItem(K))}catch(e){}
const blank=()=>({order:[],rooms:{},watched:{},skipped:{}});log=log||blank();
const save=()=>{try{localStorage.setItem(K,JSON.stringify(log))}catch(e){}};
let room=null,vid=null,secs=0;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#home .tile');if(!b)return;const n=b.textContent.trim();if(n.includes('डायरी'))return;room=n;const r=log.rooms[n]=log.rooms[n]||{n:0,s:0};r.n++;if(log.order.length<40)log.order.push(n);save()},true);
setInterval(()=>{if(document.hidden)return;
 const h=document.getElementById('home'),m=document.getElementById('room');
 if(room&&m&&!m.hidden&&h.hidden){log.rooms[room].s++;save()}
 const id=typeof current!=='undefined'&&current?current.dataset.id:null;
 if(id!==vid){if(vid){const v=ALL.find(x=>x[0]===vid),c=v?v[1]:'other',box=secs<8?log.skipped:log.watched;box[c]=(box[c]||0)+1;save()}vid=id;secs=0}else if(id)secs++},1000);
const list=o=>Object.entries(o).map(([k,v])=>k+' '+v).join(', ')||'none';
const report=()=>{const top=Object.entries(log.rooms).sort((a,b)=>b[1].s-a[1].s);return ['Bal Duniya diary','Opened first: '+(log.order.slice(0,5).join(' > ')||'nothing yet'),'Most time:',...top.slice(0,10).map(([n,r])=>`${n}: ${r.n} times, ${Math.round(r.s/6)/10} min`),'Videos watched: '+list(log.watched),'Videos skipped: '+list(log.skipped)].join('\n')};
tile('📔','पापा की डायरी',()=>{const a=6+R(4),b=6+R(4),w=open('📔 Parent diary');el('p','q',`Grown-ups only: ${a} × ${b} = ?`,w);const row=el('div','row','',w);
 [a*b,a*b+a,a*b-b].sort(()=>Math.random()-.5).forEach(v=>el('button','opt',v,row).onclick=()=>{if(v!==a*b)return;w.innerHTML='';const p=el('p','',report(),w);p.style.whiteSpace='pre-line';p.style.width='100%';
  const c=el('button','pill','📋 Copy report',w);c.onclick=()=>{navigator.clipboard?navigator.clipboard.writeText(report()).then(()=>c.textContent='✅ Copied',()=>c.textContent='Take a screenshot'):c.textContent='Take a screenshot'};
  el('button','pill','🗑️ Clear diary',w).onclick=()=>{log=blank();room=null;save();p.textContent=report()}})});
})();
