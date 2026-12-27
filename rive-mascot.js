// Step 3, from rive-mascot.json: the blue robot's animation hooks and room sizes.
// If assets/blue_robo.riv is there it is played (player kept in vendor/rive, nothing from outside); if not, the drawn robot stays.
const RIVS={blue:['blue_robo','RoboStates'],cat:['pink_cat','CatStates'],owl:['mango_owl','OwlStates'],dino:['green_dino','DinoStates'],lion:['sunny_lion','LionStates'],elephant:['sky_elephant','ElephantStates'],frog:['mint_frog','FrogStates'],rabbit:['star_rabbit','RabbitStates'],panda:['cloud_panda','PandaStates'],monkey:['joy_monkey','MonkeyStates']};
const RV={files:{},player:null,live:[],talking:false,thinking:false,mood:0};
function rivePlayer(){return RV.player||(RV.player=new Promise((yes,no)=>{const s=document.createElement('script');s.src='vendor/rive/rive.js';s.onload=()=>{rive.RuntimeLoader.setWasmUrl('vendor/rive/rive.wasm');rive.RuntimeLoader.setWasmFallbackUrl?.('vendor/rive/rive_fallback.wasm');yes(true)};s.onerror=no;document.head.append(s)}).catch(()=>false))}
function hasFile(src){return RV.files[src]||(RV.files[src]=fetch(src,{method:'HEAD'}).then(r=>r.ok).catch(()=>false))}
function setInput(m,name,value){const i=m.inputs?.find(x=>x.name===name);if(!i)return;if(value===undefined)i.fire();else i.value=value}
function tell(name,value){RV.live=RV.live.filter(m=>m.canvas.isConnected||(m.player.cleanup(),false));RV.live.forEach(m=>setInput(m,name,value))}
async function bringAlive(svg){const who=RIVS[svg.dataset.k];if(!who||svg.dataset.rive||svg.closest('.tile'))return;svg.dataset.rive='1';const src=`assets/${who[0]}.riv`,states=who[1];if(!await hasFile(src)||!await rivePlayer()||!svg.isConnected)return;
 const canvas=document.createElement('canvas'),w=+svg.getAttribute('width'),h=+svg.getAttribute('height');canvas.className='robo rive';canvas.width=w*2;canvas.height=h*2;canvas.style.cssText=`width:${w}px;height:${h}px`;
 const sleepy=svg.dataset.mood==='sleep';const m={canvas};
 m.player=new rive.Rive({src,canvas,artboard:'Main',stateMachines:states,autoplay:true,layout:new rive.Layout({fit:rive.Fit.Contain,alignment:rive.Alignment.BottomCenter}),
  onLoad:()=>{if(!svg.isConnected)return m.player.cleanup();svg.replaceWith(canvas);m.player.resizeDrawingSurfaceToCanvas();m.inputs=m.player.stateMachineInputs(states);RV.live.push(m);setInput(m,'isTalking',RV.talking&&!sleepy);setInput(m,'isThinking',RV.thinking);setInput(m,'mood',sleepy?2:RV.mood)},
  onLoadError:()=>{}})}
new MutationObserver(()=>app.querySelectorAll('svg.robo[data-k]').forEach(bringAlive)).observe(app,{childList:true,subtree:true});
/* events: speaking, winning, a wrong answer, waiting */
new MutationObserver(()=>{const now=document.body.classList.contains('talking');if(now!==RV.talking){RV.talking=now;tell('isTalking',now)}}).observe(document.body,{attributes:true,attributeFilter:['class']});
let calmDown=0;
function mood(value,trigger,move){RV.mood=value;RV.thinking=false;tell('isThinking',false);tell('mood',value);tell(trigger);
 app.querySelectorAll('svg.robo').forEach(s=>{s.classList.remove('cheer','oops');void s.getBoundingClientRect();s.classList.add(move)});
 clearTimeout(calmDown);calmDown=setTimeout(()=>{RV.mood=0;tell('mood',0);app.querySelectorAll('svg.robo').forEach(s=>s.classList.remove('cheer','oops'))},2200)}
const partyPlain=party;party=(...a)=>{partyPlain(...a);mood(1,'triggerWin','cheer')};
const beepPlain=beep;beep=notes=>{beepPlain(notes);if(String(notes)==='220'||String(notes)==='300,220')mood(3,'triggerOops','oops')};
/* sizes by room */
const sizeTo=(svg,px)=>{if(svg){svg.setAttribute('width',px);svg.setAttribute('height',Math.round(px*1.11))}};
const roomRobot=px=>{let s=app.querySelector(':scope > div > svg.robo');if(!s){const holder=document.createElement('div');holder.innerHTML=robo(px);app.querySelector('.bar').after(holder);s=holder.firstChild}sizeTo(s,px)};
const homeSized=home;home=()=>{homeSized();sizeTo(app.querySelector('.pet svg.robo'),160)};
const winsSized=myWins;myWins=()=>{winsSized();roomRobot(150)};
const teachSized=teachHome;teachHome=()=>{teachSized();roomRobot(140);RV.thinking=true;tell('isThinking',true)};
const theatreSized=theatre;theatre=()=>{theatreSized();roomRobot(180)};
const watchSized=watch;watch=()=>{watchSized();if(!timeUp())roomRobot(96)};
const doSized=doList;doList=()=>{doSized();roomRobot(96)};
if(!trail.length)home();
