// Anything finished gets a tick and stays away for 30 days. Kept on this phone only.
const MONTH=30*864e5;let ticks={};try{ticks=JSON.parse(localStorage.getItem('bdmonth'))||{}}catch(e){}for(const k in ticks)if(Date.now()-ticks[k]>=MONTH)delete ticks[k];
const used=k=>Date.now()-(ticks[k]||-MONTH*1e3)<MONTH;
const tick=k=>{ticks[k]=Date.now();try{localStorage.setItem('bdmonth',JSON.stringify(ticks))}catch(e){}};
// a random item not used this month; if every one is used, the one used longest ago
function pickMonth(kind,list,id){const free=list.filter(x=>!used(kind+':'+id(x))),x=free.length?free[Math.floor(Math.random()*free.length)]:list.reduce((a,b)=>(ticks[kind+':'+id(a)]||0)<=(ticks[kind+':'+id(b)]||0)?a:b);tick(kind+':'+id(x));return x}
