// A touch owns the card until release. Mouse hover keeps the desktop behavior.
function bindCardTilt(card,reduced){
 let drag=null;
 function tilt(x,y){
  if(!card.classList.contains('hovering'))return;
  const clamp=v=>Math.min(1,Math.max(-1,v));
  x=clamp(x);y=clamp(y);
  const angle=reduced?5:15;
  card.classList.add('is-moving');
  card.style.setProperty('--ry',x*angle+'deg');
  card.style.setProperty('--rx',-y*angle+'deg');
  card.style.setProperty('--gx',50+x*50+'%');
  card.style.setProperty('--gy',50+y*50+'%');
  card.style.setProperty('--go','1');
 }
 function reset(){
  drag=null;card.classList.remove('is-moving');
  for(const key of ['--rx','--ry','--gx','--gy','--go'])card.style.removeProperty(key);
 }
 card.onpointerdown=e=>{
  if(e.pointerType==='mouse'||drag||!e.isPrimary)return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY};
  card.setPointerCapture(e.pointerId);
 };
 card.onpointermove=e=>{
  if(drag){
   if(drag.id===e.pointerId)tilt((e.clientX-drag.x)/95,(e.clientY-drag.y)/120);
  }else if(e.pointerType==='mouse'&&!reduced){
   const r=card.getBoundingClientRect();
   tilt(((e.clientX-r.left)/r.width-.5)*1.6,((e.clientY-r.top)/r.height-.5)*1.6);
  }
 };
 card.onpointerup=card.onpointercancel=card.onlostpointercapture=e=>{if(drag?.id===e.pointerId)reset();};
 card.onpointerleave=()=>{if(!drag)reset();};
}
let archiveRecords=[],archiveRecord=null;
try{const saved=JSON.parse(localStorage.getItem('seed-territories-v2')||'null');if(Array.isArray(saved))archiveRecords=saved.filter(x=>/^A-0[234]$/.test(x.id)&&Number.isInteger(x.month)&&x.month>=0&&x.month<12&&x.date).map(x=>({...x,persisted:true}));else{const old=JSON.parse(localStorage.getItem('seed-territory-v1')||'null');if(/^A-0[234]$/.test(old?.id)&&old.date)archiveRecords=[{...old,month:new Date(old.date).getMonth(),year:new Date(old.date).getFullYear(),persisted:true}];}archiveRecord=archiveRecords.at(-1)||null;}catch{}
let archiving=false,cancelArchive=null;
async function archiveTerritory(){
 if(archiving)return;archiving=true;
 const phone=document.querySelector('#phone'),scene=phone.querySelector('.scene'),button=phone.querySelector('#continue');button.disabled=true;button.textContent='Gathering your memory…';
 const curtain=document.createElement('div');curtain.className='archive-curtain gathering';curtain.setAttribute('role','dialog');curtain.setAttribute('aria-modal','true');curtain.setAttribute('aria-label','Review your memory before saving');curtain.innerHTML='<span class="archive-step" aria-live="polite">Gathering…</span>';
 [...phone.children].forEach(x=>x.inert=true);phone.append(curtain);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let cancelled=false,resolveChoice=null;cancelArchive=()=>{cancelled=true;resolveChoice?.(false);};const valid=()=>!cancelled&&scene.isConnected&&current==='S08';
 try{
  if(!reduced)await new Promise(resolve=>{const start=performance.now();function tick(now){if(!valid())return resolve();const p=Math.min(1,(now-start)/1300);scene.dataset.gather=p;scene.redraw?.();if(p<1)requestAnimationFrame(tick);else resolve();}requestAnimationFrame(tick);});if(!valid())return;
  curtain.classList.remove('gathering');const card=document.createElement('div');card.className='archive-flying-card';const cardInfo=plotInfo(selectedPlot.name),sown=new Date();card.innerHTML='<div class="card-head"><span class="card-icon">'+plantIcon(selectedPlot.name)+'</span><div><strong>'+cardInfo.plant+'</strong><small>'+plotName(selectedPlot.name)+'</small></div></div><div class="card-stage scene-controller" data-spin=""></div><div class="card-foot"><div><small>Sown</small><strong>'+sown.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})+'</strong></div><div><small>Time</small><strong>'+sown.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})+'</strong></div></div><i class="card-sheen"></i>';curtain.append(card);mountTerrain(card.querySelector('.card-stage'),'S08');curtain.querySelector('.archive-step').textContent='';
  if(!reduced){const entrance=card.animate([{opacity:0,transform:'translateY(35px) scale(.85) rotateY(-18deg)'},{opacity:1,transform:'translateY(0) scale(1) rotateY(0)'}],{duration:950,easing:'cubic-bezier(.2,.7,.2,1)'});await entrance.finished;}if(!valid())return;
  card.classList.add('hovering');bindCardTilt(card,reduced);
  const actions=document.createElement('div');actions.className='archive-confirmation';actions.innerHTML='<button class="primary" id="confirm-archive">Add to Collection</button><button class="secondary" id="cancel-archive">Not yet</button>';curtain.append(actions);
  const confirm=actions.querySelector('#confirm-archive'),cancel=actions.querySelector('#cancel-archive');confirm.focus();curtain.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();resolveChoice?.(false);}if(e.key==='Tab'){e.preventDefault();(document.activeElement===confirm?cancel:confirm).focus();}};
  const accepted=await new Promise(resolve=>{resolveChoice=resolve;confirm.onclick=()=>resolve(true);cancel.onclick=()=>resolve(false);});if(!accepted||!valid())return;
  actions.remove();card.classList.remove('hovering');curtain.querySelector('.archive-step').textContent='Saving…';
  const target=document.createElement('span');target.className='archive-destination';target.textContent='Collection ↓';curtain.append(target);
  if(!reduced){const a=card.getBoundingClientRect(),b=target.getBoundingClientRect();await card.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${b.x+b.width/2-a.x-a.width/2}px,${b.y+b.height/2-a.y-a.height/2}px) scale(.1)`,opacity:0}],{duration:1000,easing:'cubic-bezier(.55,0,.2,1)',fill:'forwards'}).finished;}if(!valid())return;
  const now=new Date(),id=selectedPlot.name.replace('–','-'),month=now.getMonth(),year=now.getFullYear();archiveRecord=archiveRecords.find(x=>x.id===id&&x.month===month&&x.year===year)||{id,date:now.toISOString(),month,year,revisit:false};if(!archiveRecords.includes(archiveRecord)){
   archiveRecords.push(archiveRecord);
   if(pendingGround?.id===id.slice(-2))sessionGround.set(archiveRecord,pendingGround.source);
  }
  pendingGround=null;
  try{localStorage.setItem('seed-territories-v2',JSON.stringify(archiveRecords));archiveRecords.forEach(x=>x.persisted=true);}catch{archiveRecord.persisted=false;}
  cancelArchive=null;collectionMode='folders';collectionArrive=month;go('S11');
 }finally{if(scene.isConnected){scene.dataset.gather=0;scene.redraw?.();}curtain.querySelector('.card-stage')?.dispose?.();curtain.remove();[...phone.children].forEach(x=>x.inert=false);cancelArchive=null;archiving=false;if(button.isConnected){button.disabled=false;button.textContent='Save to collection';button.focus();}}
}
