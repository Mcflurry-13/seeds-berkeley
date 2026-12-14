function plotName(id){return ({'A–02':'Wickson Natural Area','A–03':'Grinnell Natural Area','A–04':'Goodspeed Natural Area'})[String(id).replace('-','–')]||'Grinnell Natural Area';}
// Editorial plot data: demonstration themes, not approved planting instructions.
function plotInfo(id,month=activeMonth){
 const description={'02':'A campus nature area along Strawberry Creek, shaded by coast redwoods.','03':'A campus nature area along Strawberry Creek that includes the Eucalyptus Grove.','04':'A campus nature area along Strawberry Creek, next to Faculty Glade.'};
 return {...planting(id,month),description:description[siteKey(id)]};
}
function mountMachineLayout(){const sheet=document.querySelector('.sheet');sheet.classList.add('machine-footer');sheet.querySelector('.eyebrow').remove();sheet.querySelector('h3').textContent=plotInfo(selectedPlot.name).plant;sheet.querySelector('p').textContent=plotName(selectedPlot.name);}
const speciesMarks={"02": "<svg class=\"plant-icon\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"64\" viewBox=\"0 0 64 64\"><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#ffda90\"/><g fill=\"#e95a31\"><path fill-rule=\"evenodd\" d=\"M31 51C21 47 10 31 18 25Q24 21 31 23Q44 19 48 28C50 36 39 52 31 51ZM23 31a2 2 0 1 0 4 0a2 2 0 1 0-4 0M34 29a2 2 0 1 0 4 0a2 2 0 1 0-4 0M29 39a2 2 0 1 0 4 0a2 2 0 1 0-4 0\"/><path fill-rule=\"evenodd\" d=\"M32 25Q21 23 21 15Q29 14 32 21Q35 10 45 13Q44 22 32 25\"/></g></svg>", "03": "<svg class=\"plant-icon\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"64\" viewBox=\"0 0 64 64\"><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#e6f6be\"/><g fill=\"#374932\"><path fill-rule=\"evenodd\" d=\"M30 30C22 32 13 30 13 25C13 20 19 17 24 19C27 11 36 11 39 17C45 14 51 17 51 22C51 28 40 29 34 30Q33 36 34 39C37 34 43 32 46 33C46 39 41 43 35 44Q37 51 34 52C31 53 31 48 30 44Q28 35 30 30Z\"/></g></svg>", "04": "<svg class=\"plant-icon\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"64\" viewBox=\"0 0 64 64\"><circle cx=\"32\" cy=\"32\" r=\"32\" fill=\"#f77942\"/><g fill=\"#ffe7a3\"><path fill-rule=\"evenodd\" d=\"M31 21C23 6 9 19 18 29C6 35 17 47 25 42C23 55 44 54 41 41C52 46 57 30 45 28C54 15 36 9 31 21ZM28 29Q32 26 36 29Q35 37 32 38Q29 36 28 29Z\"/></g></svg>"};
function plantIcon(id,month=activeMonth){
 const {form,tint,month:planted}=planting(id,month);
 if(planted>=9)return speciesMarks[form];
 return speciesMarks[form].replace(/fill="#[a-f0-9]{6}"/,'fill="'+tint+'"').replace(/<g fill="[^"]+"/,'<g fill="#334238"');
}
function mountWalk(){
 const phone=document.querySelector('#phone');phone.querySelector('.scene')?.dispose?.();phone.querySelector('.scene')?.remove();phone.querySelector('.sheet')?.remove();phone.querySelector('.app-title').textContent='To your plot.';
 const panel=document.createElement('section');panel.className='walk-spatial';panel.innerHTML='<div class="scene walk-terrain"></div>';phone.querySelector('.app-title').after(panel);mountCampus(panel.querySelector('.scene'),'S04');
}
const sampleScanners=[['Maya',9,150],['Jonah',21,28],['Priya',6,200],['Leo',17,95],['Ines',3,330],['Tomas',26,45],['Aiko',12,175],['Noor',30,260],['Sam',8,20],['Elena',19,120],['Kofi',5,230],['Wen',14,300]];
let territorySlide=0,territoryContext=null,territoryBack=false,territoryIndex=0;
const flipIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="4" width="9" height="16" rx="2"/><path d="M5 8C1 10 2 16 7 17M4 14l3 3-3 2M19 16c4-2 3-8-2-9m3-2-3 2 3 3"/></svg>';
// Saved records first, then a preview card for every field not saved yet, so there is always something to page through.
// Sample records for review (user decision 2026-12-12: no “preview” cards; every card carries a date). They are illustrative, never written to storage.
const sampleRecords=[{id:'A-03',date:new Date(2026,10,3,15,20).toISOString(),month:10,year:2026,sample:true},{id:'A-02',date:new Date(2026,10,8,10,45).toISOString(),month:10,year:2026,sample:true},{id:'A-04',date:new Date(2026,10,21,16,10).toISOString(),month:10,year:2026,sample:true}];
// One illustrative record per month for the Collection dial (user request 2026-12-12: every month shows a cloud). Never stored.
const monthSamples=Array.from({length:12},(_,m)=>({id:['A-02','A-03','A-04'][m%3],date:new Date(2026,m,[6,14,22][m%3],[10,15,13][m%3],[40,5,25][m%3]).toISOString(),month:m,year:2026,sample:true,filler:true}));
let territoryScope=null;
function territoryBase(){const saved=new Set(archiveRecords.map(r=>r.id));return archiveRecords.concat(sampleRecords.filter(s=>!saved.has(s.id)));}
// Opened from Collection, the carousel holds only that month's records (user decision 2026-12-12); opened directly, all of them.
function territoryItems(){return territoryScope==null?territoryBase():collectionItems().filter(x=>x.month===territoryScope);}
// Months hold one to three records (user decision 2026-12-13: never four, and not the same count everywhere): the user's own plus illustrative samples from other plots.
const monthCounts=[1,2,3,1,3,2,3,1,2,3,1,3];
function collectionItems(){const base=territoryBase(),out=base.slice(),ids=['A-02','A-03','A-04'];for(let m=0;m<12;m++){const mine=base.filter(x=>x.month===m),used=new Set(mine.map(x=>x.id)),free=ids.filter(id=>!used.has(id));for(let k=0;mine.length+k<monthCounts[m]&&k<free.length;k++){const id=free[(k+m)%free.length];out.push({id,date:new Date(2026,m,[4,11,19,26][(k+m)%4],[10,15,13,9][(k+2*m)%4],[40,5,25,50][(k+m)%4]).toISOString(),month:m,year:2026,sample:true,filler:true});}}return out;}

function openTerritory(record=null,month=seasonValue,fromCollection=false){territoryScope=fromCollection&&record?record.month:null;
 // Collection rebuilds sample objects, so match the saved scan by value.
 territoryIndex=Math.max(0,territoryItems().findIndex(item=>item.id===record?.id&&item.date===record.date&&item.month===record.month));
 territoryContext={record,month,fromCollection};territoryBack=false;seasonValue=month;go('S09');}
function mountTerritory(back=false){
 const phone=document.querySelector('#phone');phone.querySelectorAll('.scene').forEach(n=>n.dispose?.());phone.querySelector('.scene')?.remove();phone.querySelector('.sheet')?.remove();phone.querySelector('.app-title').remove();
 if(!territoryContext)territoryScope=null;
 if(!territoryContext&&archiveRecord)territoryIndex=Math.max(0,archiveRecords.indexOf(archiveRecord));
 const record=territoryContext?.record||(!territoryContext?archiveRecord:null)||territoryItems()[territoryIndex%territoryItems().length]||null;const id=record?.id||territoryItems()[territoryIndex%territoryItems().length]?.id||'A-02';const info=plotInfo(id,record?.month);if(!territoryContext&&record)seasonValue=record.month;territoryBack=back||territoryBack;
 const wrapper=document.createElement('section');wrapper.className='territory-experience';wrapper.innerHTML='<div class="territory-toolbar"><button class="back-month">← Collection</button><span>'+(record?'SAVED MEMORY':'PREVIEW CARD')+'</span></div><div class="territory-perspective"><article class="territory-card"><section class="territory-face territory-front"><header><span>'+plotName(id)+'</span><span>01 — FRONT</span></header><h2>'+info.plant+'</h2><div class="scene memory-land"></div><footer><div class="memory-meta"><small>'+(record?'Saved':'Preview')+'</small><strong class="memory-date">'+(record?new Date(record.date).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'Not saved yet')+'</strong></div>'+(record?'<div class="memory-meta"><small>Time</small><strong>'+new Date(record.date).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})+'</strong></div>':'')+'<button class="turn-card" aria-label="Flip to Changing Season">'+flipIcon+'</button></footer></section><section class="territory-face territory-reverse"><header><span>COMMUNITY SCANS</span><span>02 — REVERSE</span></header><div class="reverse-heading"><h2>What others<br>scanned here.</h2><button class="return-front" aria-label="Flip to front">'+flipIcon+'</button></div><div class="scene season-land"></div><div class="card-season-controls"></div><footer class="scan-credit" aria-live="polite"><span class="scan-avatar" aria-hidden="true"></span><div><strong></strong><small></small></div><em hidden>Sample</em></footer></section></article></div><div class="territory-paging"><button class="previous-territory" aria-label="Previous territory">←</button><span></span><button class="next-territory" aria-label="Next territory">→</button></div>';
 phone.querySelector('.app-head').after(wrapper);
 const strawberry=info.plant==='Woodland strawberry';
 if(strawberry){
  wrapper.classList.add('woodland');
  wrapper.querySelector('.territory-reverse header span').textContent='SEASONAL SIMULATION';
  wrapper.querySelector('.reverse-heading h2').innerHTML='Woodland<br>strawberry';

 }
 const items=territoryItems(),stage=wrapper.querySelector('.territory-perspective');wrapper.classList.toggle('single',items.length<2);

 // Ring carousel. Geometry after Bencho's Carousel block (MIT, bencho.dev/blocks/carousel), ported to plain JS: cards sit on a turning ring, the back ones shrink and ride up, paint order follows depth.
 let ringAt=territoryIndex,spinning=false,ghosts=[];const stillMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function place(){const n=items.length,put=(el,i)=>{const th=(i-ringAt)*Math.PI*2/n,f=(Math.cos(th)+1)/2;el.style.translate=(Math.sin(th)*118).toFixed(1)+'px '+(-(1-f)*30).toFixed(1)+'px';el.style.scale=(.5+.5*f).toFixed(4);el.style.rotate=(Math.sin(th)*2.5).toFixed(2)+'deg';el.style.zIndex=Math.round(f*100)+1;el.style.setProperty('--dim',((1-f)*.2).toFixed(3));};put(card,territoryIndex);ghosts.forEach(g=>put(g.el,g.i));}
 function buildGhosts(){items.forEach((it,i)=>{if(i===territoryIndex)return;const gi=plotInfo(it.id,it.month),when=it.preview?null:new Date(it.date),el=document.createElement('article');el.className='territory-ghost'+(gi.plant==='Woodland strawberry'?' berry-ghost':'');el.inert=true;el.setAttribute('aria-hidden','true');el.innerHTML='<section class="territory-face territory-front"><header><span>'+plotName(it.id)+'</span><span></span></header><h2>'+gi.plant+'</h2><div class="scene memory-land" data-plot="'+it.id+'"></div><footer><div class="memory-meta"><small>'+(when?'Saved':'Preview')+'</small><strong class="memory-date">'+(when?when.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'Not saved yet')+'</strong></div>'+(when?'<div class="memory-meta"><small>Time</small><strong>'+when.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})+'</strong></div>':'')+'<span class="turn-card">'+flipIcon+'</span></footer></section>';stage.append(el);el.style.left=card.offsetLeft+'px';el.style.top=card.offsetTop+'px';el.style.width=card.offsetWidth+'px';el.style.height=card.offsetHeight+'px';el.querySelector(".memory-land").groundSource=groundForRecord(it);el.querySelector(".memory-land").dataset.month=it.month;el.querySelector(".memory-land").dataset.age=it.sample?it.month:0;mountTerrain(el.querySelector('.memory-land'),'S09');ghosts.push({el,i});});}
 function finish(delta){territoryIndex=((territoryIndex+delta)%items.length+items.length)%items.length;const record=items[territoryIndex]||null;territoryContext={record,month:record?.month??seasonValue,fromCollection:true};seasonValue=territoryContext.month;territoryBack=false;render();}
 function spinTo(target){spinning=true;const from=ringAt,t0=performance.now(),dur=stillMotion?0:694;(function tick(now){if(!wrapper.isConnected)return;const q=dur?Math.min(1,Math.max(0,(now-t0)/dur)):1,e=1-Math.pow(1-q,4);ringAt=from+(target-from)*e;place();if(q<1){requestAnimationFrame(tick);return;}spinning=false;const delta=Math.round(target)-territoryIndex;if(delta)finish(delta);})(t0);}
 function step(delta){if(turning||spinning||items.length<2)return;if(territoryBack){territoryBack=false;face();}spinTo(territoryIndex+delta);}
 wrapper.querySelector('.previous-territory').onclick=()=>step(-1);wrapper.querySelector('.next-territory').onclick=()=>step(1);wrapper.querySelector('.territory-paging span').innerHTML=items.map((_,i)=>'<i'+(i===territoryIndex?' class="on"':'')+'></i>').join('');wrapper.querySelector('.territory-paging').setAttribute('aria-label','Card '+(territoryIndex+1)+' of '+items.length);
 let pull=null;wrapper.addEventListener('pointerdown',e=>{if(items.length<2||spinning||e.target.closest('button,input,canvas,.territory-toolbar,.territory-paging'))return;pull={x:e.clientX,y:e.clientY,ring0:ringAt,last:e.clientX,t:e.timeStamp,vx:0,moved:false,onCard:!!e.target.closest('.territory-card')};});
 wrapper.addEventListener('pointermove',e=>{if(!pull)return;const dx=e.clientX-pull.x,dy=e.clientY-pull.y;if(!pull.moved){if(Math.abs(dx)<8)return;if(Math.abs(dy)>Math.abs(dx)||territoryBack){pull=null;return;}pull.moved=true;try{wrapper.setPointerCapture(e.pointerId);}catch(_){}}const dt=Math.max(1,e.timeStamp-pull.t);pull.vx=(pull.vx+(e.clientX-pull.last)/dt)/2;pull.last=e.clientX;pull.t=e.timeStamp;ringAt=pull.ring0-dx/140;place();});
 const release=e=>{if(!pull)return;const p=pull;pull=null;if(!p.moved){if(!p.onCard&&e.type==='pointerup'){const r=card.getBoundingClientRect();step(e.clientX<r.left+r.width/2?-1:1);}return;}const carry=Math.max(-.6,Math.min(.6,-p.vx*120/140));spinTo(Math.round(ringAt+carry));};wrapper.addEventListener('pointerup',release);wrapper.addEventListener('pointercancel',release);
 const card=wrapper.querySelector('.territory-card'),front=wrapper.querySelector('.territory-front'),rear=wrapper.querySelector('.territory-reverse');let turning=false;
 // Both faces retain their rendered pixels, camera and interaction state.
 const land=front.querySelector('.memory-land'),annual=rear.querySelector('.season-land');
 for(const n of [land,annual]){
  n.dataset.plot=id;n.groundSource=record?groundForRecord(record):null;
  n.dataset.month=record?.month??activeMonth;
 }
 land.dataset.age=record&&!record.sample?0:land.dataset.month;
 annual.onSeason=showScanCredit;
 mountTerrain(land,'S09');
 setupSeason(annual,wrapper.querySelector('.card-season-controls'),record);
 wrapper.querySelector('.season-rail input').setAttribute('aria-label',info.plant+' seasons');
 function face(){
  front.inert=territoryBack;rear.inert=!territoryBack;
  front.setAttribute('aria-hidden',territoryBack);rear.setAttribute('aria-hidden',!territoryBack);
  (territoryBack?annual:land).redraw();
  card.classList.toggle('is-flipped',territoryBack);
 }
 // Community scans: illustrative sample contributors, one per month; the user's own saved record replaces the sample in its month.
 function showScanCredit(m,when,selected){
  const credit=wrapper.querySelector('.scan-credit'),mine=selected&&!record?.sample;
  if(strawberry){
   credit.querySelector('.scan-avatar').hidden=true;
   credit.querySelector('strong').textContent=monthNames[m];
   credit.querySelector('small').textContent=['Winter foliage','New leaves','First flowers','Spring bloom','Flowers and green fruit','Ripening fruit','Late berries','Summer foliage','Dry leaves','Autumn foliage','New growth','Winter foliage'][m];
   credit.querySelector('em').hidden=true;return;
  }
  const name=mine?'You':sampleScanners[m][0],avatar=credit.querySelector('.scan-avatar');
  avatar.textContent=mine?'You':name[0];avatar.style.background='#1c2420';
  credit.querySelector('strong').textContent=name;
  credit.querySelector('small').textContent='Scanned '+when.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
  credit.querySelector('em').hidden=mine;
 }
 // Rotate only the visible half. Safari can composite mirrored descendants
 // through a preserve-3d parent when the card contains multiple canvases.
 async function turn(to){
  if(turning||spinning)return;
  turning=true;
  const sign=to?1:-1;
  const rotate=async(a,b,easing)=>{
   const pose=d=>'perspective(1100px) rotateY('+d+'deg)';
   const anim=card.animate([{transform:pose(a)},{transform:pose(b)}],{duration:350,easing,fill:'forwards'});
   try{await anim.finished;}finally{anim.cancel();}
  };
  try{
   if(!stillMotion)await rotate(0,90*sign,'ease-in');
   if(!card.isConnected)return;
   territoryBack=to;face();
   if(!stillMotion)await rotate(-90*sign,0,'ease-out');
   if(card.isConnected)wrapper.querySelector(to?'.return-front':'.turn-card').focus({preventScroll:true});
  }finally{turning=false;}
 }
 wrapper.querySelector('.turn-card').onclick=()=>turn(true);wrapper.querySelector('.return-front').onclick=()=>turn(false);wrapper.querySelector('.back-month').onclick=()=>{const origin=territoryContext;if(origin?.fromCollection){current='S11';location.hash='S11';collectionMode='folders';collectionMonth=origin.month;collectionExpanded=origin.month;render();}else go('S11');};phone.querySelector('#back').onclick=()=>wrapper.querySelector('.back-month').click();face();territorySlide=0;buildGhosts();place();
}

function showDirection(trigger){
 const phone=document.querySelector('#phone');if(phone.querySelector('.direction-panel'))return;
 const panel=document.createElement('section');panel.className='direction-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label','Direction guide');
 panel.innerHTML='<button class="close-direction" aria-label="Close direction guide">×</button><div class="finding-head"><small>FINDING</small><strong>'+plotName(selectedPlot.name)+'</strong></div><div class="direction-compass"><svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="103"/><g class="bearing"><circle class="bearing-dot" cx="120" cy="17" r="10"/><path d="M120 174V72M80 112L120 72L160 112"/></g></svg></div><div class="finding-readout"><strong>Ahead</strong><span>to your right</span><small class="finding-demo">Demo direction · no live location</small></div><button class="primary direction-arrived">I’m here · Start scanning</button>';
 const siblings=[...phone.children];siblings.forEach(n=>n.inert=true);phone.append(panel);const close=()=>{siblings.forEach(n=>n.inert=false);panel.remove();trigger?.focus();};panel.querySelector('.close-direction').onclick=close;panel.querySelector('.direction-arrived').onclick=()=>{close();go('S05');};panel.onkeydown=e=>{if(e.key==='Escape')close();if(e.key==='Tab'){e.preventDefault();(document.activeElement===panel.querySelector('.close-direction')?panel.querySelector('.direction-arrived'):panel.querySelector('.close-direction')).focus();}};panel.querySelector('.close-direction').focus();
}
function polishScreen(){
 const phone=document.querySelector('#phone');phone.querySelectorAll('.sheet>.eyebrow').forEach(n=>n.remove());
 if(current==='S06'){phone.querySelector('.app-title').textContent='Scan Preview';phone.querySelector('.sheet h3')?.remove();phone.querySelector('.sheet p')?.remove();phone.querySelector('#continue').textContent=revisit?'Keep this scan':'Start sowing';}
 phone.querySelectorAll('.cloud-caption').forEach(n=>{if(current!=='S06')n.hidden=true;});
}
