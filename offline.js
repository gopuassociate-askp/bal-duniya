// Without internet the games, stories and drawing carry on; only videos wait.
if(document.fonts)document.fonts.load('40px BD3D','🐘').catch(()=>{});
const offline=()=>navigator.onLine===false;
function noNet(){screen(true);el('div','',robo(170));const m=L2('अभी इंटरनेट नहीं है, वीडियो बाद में। चलो खेलें!','No internet now, videos later. Let us play!');txt('div','panel',m);say(m);playRow();if(typeof brainHome==='function'&&BR)btn('go','🧠 '+L2('दिमागी खेल','Brain games'),()=>go(brainHome));if(typeof blockHome==='function')btn('go','🎯 '+L2('ब्लॉक और निशाना','Blocks and aim'),()=>go(blockHome))}
for(const name of ['watch','liveTv','again']){const online=window[name];window[name]=(...a)=>offline()?noNet():online(...a)}
const homeOnline=home;home=()=>{homeOnline();if(!offline()||timeUp())return;app.querySelector('.hero')?.remove();
 app.querySelectorAll('.grid.menu .tile').forEach(b=>{const s=b.querySelector('.art3d')?.textContent;if(['📺','📡','🔁'].includes(s))b.remove()});
 app.querySelector('h1')?.after(Object.assign(document.createElement('div'),{className:'warn',textContent:L2('📴 इंटरनेट नहीं है। सारे खेल चलेंगे!','📴 No internet. All games still work!')}))};
addEventListener('online',()=>{if(!trail.length)home()});addEventListener('offline',()=>{if(!trail.length)home()});
if(offline()&&!trail.length)home();
