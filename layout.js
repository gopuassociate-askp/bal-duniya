// Room layout (step 2, from room-layout.json): top bar, stage, and one big action button at the bottom of the main rooms.
let mirror=false,more=[];
const screenPlainer=screen;screen=back=>{mirror=false;screenPlainer(back)};
function foot(button,quiet){app.querySelector('.dock')?.remove();let f=app.querySelector('.foot');if(!f)f=el('div','foot','');if(button)f.replaceChildren(button);return f}
function action(label,colour,run){const b=btn('go main '+colour,label,()=>{say(label.replace(/[▶🎤]/gu,'').trim());run()});foot(b);return b}
/* any big button a game adds later (next question, next story) goes to the bottom too */
new MutationObserver(list=>{if(!mirror)return;for(const m of list)for(const n of m.addedNodes)if(n.parentNode===app&&n.matches?.('button.go')){n.classList.add('main');foot(n)}}).observe(app,{childList:true});
/* a room other than home: no parents' lock at the top */
const room=()=>app.querySelector('.bar [aria-label^="Parents"]')?.remove();
const tileName=b=>[...b.childNodes].filter(n=>!(n.nodeType===1&&n.tagName==='SPAN')).map(n=>n.textContent).join('').trim();
/* home: six tiles; everything else is one tap away behind "more games" */
const homeFull=home;home=()=>{homeFull();if(timeUp())return;const g=app.querySelector('.grid.menu');if(!g)return;
 const keep=[t('watch'),t('live'),t('do'),t('wins'),L2('जादुई खेल','Magic games')],tiles=[...g.children],top=keep.map(n=>tiles.find(b=>tileName(b)===n)).filter(Boolean);
 more=tiles.filter(b=>!top.includes(b));g.replaceChildren(...top);const name=L2('और खेल','More games');btn('tile c2',`<span>🎲</span>${name}`,()=>{say(name);go(moreGames)},g);
 action(L2('आज का मिशन','Today\'s mission'),'c1',()=>go(offline()?doList:watch))};
function moreGames(){screen(true);txt('h2','','🎲 '+L2('और खेल','More games'));el('div','grid menu','').append(...more)}
const watchPlain=watch;watch=()=>{watchPlain();if(timeUp()||!app.querySelector('.grid'))return;room();action(L2('अब करके दिखाओ!','Now do it!'),'c1',()=>go(doList))};
const pickPlain=pickOne;pickOne=(k,set)=>{pickPlain(k,set);room();action(L2('अब करके दिखाओ!','Now do it!'),'c1',()=>go(doList))};
/* do: two doors, easy tasks and thinking games */
function doTabs(on){const row=el('div','row tabs','');[[L2('🧸 आसान (3–5 साल)','🧸 Easy (3–5 yrs)'),doList],[L2('🧠 दिमागी खेल (5–7 साल)','🧠 Challenge (5–7 yrs)'),brainHome]].forEach(([label,fn],i)=>btn('soft'+(i===on?' on':''),label,()=>{if(i!==on){say(label.replace(/\(.*\)|[🧸🧠]/gu,'').trim());swap(i?brainHome:doList)}},row));app.querySelector('.bar').after(row)}
const doPlain=doList;doList=()=>{doPlain();room();if(typeof brainHome==='function'&&BR)doTabs(0)};
const brainPlain=brainHome;brainHome=()=>{brainPlain();room();doTabs(1)};
/* the "done" button of a task still waits for its timer, then a grown-up gives the star */
const taskPlain=task;task=(pack,x)=>{taskPlain(pack,x);const b=app.querySelector('button.go.wait');if(b){room();b.classList.add('main');foot(b)}};
const winsPlain=myWins;myWins=()=>{winsPlain();room();app.querySelector('.dock')?.remove();action(L2('एक और खेलो!','Play one more!'),'c0',goHome)};
const parentsPlainer=parents;parents=()=>{parentsPlainer();room();app.querySelector('.lantern')?.remove();action(L2('सहेजें और बंद करें','Save and close'),'c4',goHome)};
const teachPlain=teachHome;teachHome=()=>{teachPlain();room();foot();mirror=true};
const theatrePlain=theatre;theatre=()=>{theatrePlain();room();const mic=[...app.children].find(n=>n.matches('button.soft'));if(mic){mic.className='go main c3';mic.textContent='🎤 '+L2('सुनो','Listen');foot(mic)}mirror=true};
const levelPlain=levelPlay;levelPlay=(lv,fresh_)=>{levelPlain(lv,fresh_);room();const run=[...app.children].find(n=>n.matches('button.go'));if(run){run.textContent='▶ '+L2('चलाओ','Run');run.classList.add('main');foot(run)}};
if(!trail.length)home();
// the game lists arrive a moment later; draw home again so their tile is there on first opening
Promise.all(['innovations.json','nextgen-games.json','brain.json'].map(u=>fetch(u).then(r=>r.json()))).then(()=>setTimeout(()=>{if(!trail.length)home()},150)).catch(()=>{});
