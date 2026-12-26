// Videos the owner adds in a Google Sheet (File > Share > Publish to web > CSV). Paste that link below.
// Columns: youtube link or id, category (song/toon/story/fun/gyan/dance), language (hi/en)
const SHEET_CSV='';
if(SHEET_CSV)fetch(SHEET_CSV).then(r=>r.text()).then(t=>{t.split(/\r?\n/).slice(1).reverse().forEach(line=>{const [link,cat,lang]=line.split(',').map(s=>(s||'').trim().replace(/^"|"$/g,'')),m=(link||'').match(/(?:v=|youtu\.be\/|shorts\/|embed\/|^)([\w-]{11})(?:[?&]|$)/);
 if(m&&!ALL.some(v=>v[0]===m[1]))ALL.unshift([m[1],cat||'fun',/shorts/.test(link)?'v':'h',lang||'hi',new Date().toISOString().slice(0,10)])});build()}).catch(()=>{});
