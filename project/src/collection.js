let collectionMode='folders',collectionMonth=0,collectionCard=0,collectionExpanded=null,collectionArrive=null;
function mountCollection(){
 // Month dial after the user's reference (PXDX navigation study, viewed 2026-12-12). Browse: one black disc per month in a row, wheel of knobs below.
 // Open: the centred disc grows to fill the screen, the other knobs leave and the chosen knob joins the wheel by a neck. Then a field can be enlarged and its card opened.
 const phone=document.querySelector('#phone');phone.querySelector('.scene')?.dispose?.();phone.querySelector('.scene')?.remove();phone.querySelector('.sheet')?.remove();phone.querySelector('.app-title').textContent='Collection';collectionMode='folders';
 const content=document.createElement('section');content.className='cloud-collection month-dial scene-controller';phone.querySelector('.app-title').after(content);
 content.innerHTML='<div class="dial-stage" tabindex="0" role="group" aria-label="Your fields by month. Turn the dial or use the arrow keys to change month; press Enter to open a month."><canvas aria-hidden="true"></canvas><div class="dial-month" aria-live="polite"><strong></strong><small></small></div><div class="dial-fields"></div><section class="dial-detail" aria-live="polite"><span class="dial-detail-icon"></span><div><strong></strong><small></small></div><button class="dial-open">Open card ↗</button></section><div class="dial-wheel-wrap"><div class="dial-disc"></div><svg class="dial-neck" viewBox="0 0 60 53" aria-hidden="true"><path class="neck-nub" d="M26.7 14Q30 10 33.3 14L33.3 26C33.3 41 42 50.500 66 52.500L66 58L-6 58L-6 52.500C18 50.500 26.7 41 26.7 26Z"/><path class="neck-cup" d="M13 9C23 16 26.7 22 26.7 29L33.3 29C33.3 22 37 16 47 9Z"/></svg><div class="dial-wheel">'+monthNames.map((n,m)=>'<button class="dial-knob" style="--a:'+(m*30)+'deg" aria-label="'+n+'"><span>'+n.slice(0,3)+'</span></button>').join('')+'</div></div></div><small class="collection-footnote"></small>';
 const stage=content.querySelector('.dial-stage'),canvas=stage.querySelector('canvas'),ctx=canvas.getContext('2d'),label=stage.querySelector('.dial-month'),layer=stage.querySelector('.dial-fields'),detail=stage.querySelector('.dial-detail'),wheel=stage.querySelector('.dial-wheel'),knobs=[...stage.querySelectorAll('.dial-knob')],note=content.querySelector('.collection-footnote');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,mod=m=>((Math.round(m)%12)+12)%12,all=collectionItems(),byMonth=m=>all.filter(x=>x.month===mod(m));
 const slots={1:[[0,.06,1.7]],2:[[-.62,-.3,1.05],[.6,.36,1.2]],3:[[-.66,-.5,1],[.78,-.2,.82],[.02,.62,1.25]]};
 knobs.forEach((k,m)=>k.classList.toggle('has',archiveRecords.some(r=>r.month===m)));
 const latest=all.slice().sort((a,b)=>new Date(b.date)-new Date(a.date))[0];
 let pos=collectionArrive??collectionExpanded??(latest?latest.month:new Date().getMonth()),target=pos,open=0,openTarget=collectionArrive!=null||collectionExpanded!=null?1:0,focus=null,zoom=0,zoomTarget=0,shown=null,buttons=[],raf=0,neckX=0,neckV=0,disposed=false,drag=null,last=0;collectionArrive=null;if(reduced)open=openTarget;
 content.dispose=()=>{disposed=true;cancelAnimationFrame(raf);phone.style.removeProperty('--dial-ground');};
 const sprites=new Map();
 function sprite(item,active,t){
  const key=item.id+'|'+item.date;
  let entry=sprites.get(key);
  if(!entry){
   const c=document.createElement('canvas'),id=item.id.slice(-2);
   c.width=520;c.height=440;
   entry={c,render:photoCloud(groundForRecord(item),id),last:-1};
   sprites.set(key,entry);
   if(sprites.size>16)sprites.delete(sprites.keys().next().value);
  }
  if(entry.last<0||(active&&t-entry.last>.05)){
   entry.render(entry.c.getContext('2d'),520,440,-.45,.48,1.15,1,t,item.month,0,false,item.sample?item.month:0);
   entry.last=t;
  }
  return entry.c;
 }
 function build(m){shown=m;layer.innerHTML='';buttons=byMonth(m).slice(0,3).map((item,i)=>{const b=document.createElement('button');b.className='dial-field';b.onclick=()=>{if(drag?.moved)return;if(openTarget===0)setOpen(1);else if(focus===i&&zoomTarget===1)openCard(item);else setFocus(i);};layer.append(b);return {b,item};});labels();}
 function labels(){buttons.forEach((x,k)=>{const p=plotInfo(x.item.id,x.item.month).plant;x.b.setAttribute('aria-label',openTarget===0?'Open '+monthNames[shown]:focus===k&&zoomTarget===1?'Open the card for '+p:'Look closer at '+p+', '+plotName(x.item.id));});note.innerHTML=openTarget?'Tap a field to look closer · Tap outside to close<br>Illustrative point clouds, not scans':'Turn the dial to change month · Tap a month to open it<br>Illustrative point clouds, not scans';}
 function openCard(item){collectionMonth=item.month;collectionExpanded=item.month;openTerritory(item,item.month,true);}
 function setOpen(v){openTarget=v;if(!v){zoomTarget=0;collectionExpanded=null;}else collectionExpanded=mod(target);labels();kick();}
 function setFocus(i){focus=i;zoomTarget=1;const item=buttons[i].item,info=plotInfo(item.id,item.month),when=new Date(item.date);detail.querySelector('.dial-detail-icon').innerHTML=plantIcon(item.id,item.month);detail.querySelector('strong').textContent=info.plant;detail.querySelector('small').textContent=plotName(item.id)+(item.revisit||item.sample?' · Scanned ':' · Sown ')+when.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})+', '+when.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});detail.querySelector('.dial-open').onclick=()=>openCard(item);labels();kick();}
 function collapse(){zoomTarget=0;labels();kick();}
 function go(to){target=to;if(openTarget)setOpen(0);kick();}
 function kick(){if(reduced){pos=target;open=openTarget;zoom=zoomTarget;if(zoom===0)focus=null;draw(0);}}
 function draw(now){if(disposed||!canvas.isConnected)return;const dt=last?Math.min(50,now-last):16;last=now;
  if(!reduced){if(!(drag&&drag.moved&&!drag.done))pos+=(target-pos)*Math.min(1,dt/190);if(Math.abs(target-pos)<.001)pos=target;open+=(openTarget-open)*Math.min(1,dt/230);if(Math.abs(openTarget-open)<.003)open=openTarget;zoom+=(zoomTarget-zoom)*Math.min(1,dt/170);if(zoomTarget===0&&zoom<.004){zoom=0;focus=null;}}
  const w=stage.clientWidth,h=stage.clientHeight,dpr=Math.min(devicePixelRatio||1,2);if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  const centre=Math.round(pos),cy=h*.36,Rd=w*.27,t=reduced?0:now/1000,o=open*open*(3-2*open),e=zoom*zoom*(3-2*zoom);if(mod(centre)!==shown)build(mod(centre));
  for(let k=centre-2;k<=centre+2;k++){const off=k-pos,mx=w/2+off*w*.66,mine=k===centre,items=byMonth(k).slice(0,3),alpha=mine?1:1-o;if(alpha<.01||mx+Rd<0||mx-Rd>w)continue;
   ctx.globalAlpha=alpha;ctx.fillStyle='#000';ctx.beginPath();ctx.arc(mx,cy,mine?Rd+o*Math.hypot(w,h):Rd,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
   const lay=slots[Math.max(1,items.length)],grow=mine?o:0;items.forEach((item,i)=>{const s=lay[i],bob=Math.sin(t*.9+i*2.1+k)*3;let px=mx+s[0]*Rd*.46*(1+grow*.75),py=cy+s[1]*Rd*.46*(1+grow*.75)+bob,size=Rd*.25*s[2]*(1+grow*.6),a=alpha;
    if(mine&&focus!==null){if(i===focus){px+=(w/2-px)*e;py+=(cy+6-py)*e;size+=(w*.3-size)*e;}else{a*=1-e;px+=(px-w/2)*.5*e;}}
    if(a>.01){ctx.globalAlpha=a;const z=size/170;ctx.drawImage(sprite(item,mine&&focus===i&&e>.45,t),px-260*z,py-255*z,520*z,440*z);ctx.globalAlpha=1;}
    if(mine&&buttons[i]){const b=buttons[i].b,r=size*1.45;b.style.left=(px-r)+'px';b.style.top=(py-r*.85)+'px';b.style.width=(r*2)+'px';b.style.height=(r*1.7)+'px';b.style.display=focus!==null&&i!==focus&&e>.5?'none':'block';}});}
  const m=mod(centre),n=byMonth(m).length,fr=Math.abs(pos-Math.round(pos));label.querySelector('strong').textContent=monthNames[m];label.querySelector('small').textContent=n+(n===1?' field':' fields');label.style.opacity=1-e*.75;
  detail.style.opacity=e;detail.style.pointerEvents=e>.6?'auto':'none';detail.style.transform='translate(-50%,'+((1-e)*10).toFixed(1)+'px)';
  wheel.style.setProperty('--rot',(-pos*30).toFixed(2)+'deg');{const nT=openTarget&&open>.5?1:0;if(reduced){neckX=nT;neckV=0;}else{const s=Math.min(.032,dt/1000);neckV+=((nT-neckX)*(nT?95:520)-neckV*(nT?10.500:40))*s;neckX+=neckV*s;if(neckX<0){neckX=0;neckV=0;}}const nk=neckX*Math.max(0,1-fr*6);stage.style.setProperty('--nub',(Math.min(1,nk/.62)+Math.max(0,nk-1)*.6).toFixed(3));stage.style.setProperty('--cup',Math.max(0,Math.min(1.3,(nk-.62)/.38)).toFixed(3));stage.style.setProperty('--pull',(Math.sin(Math.PI*Math.max(0,Math.min(1,nk/.9)))*11+(nk>1?(nk-1)*14:0)).toFixed(2)+'px');}stage.style.setProperty('--others',(1-o).toFixed(3));
  knobs.forEach((kn,i)=>{let d=Math.abs(((i-pos)%12+12)%12);if(d>6)d=12-d;kn.style.setProperty('--s',(1+.5*Math.max(0,1-d*2.2)).toFixed(3));kn.classList.toggle('on',i===m&&fr<.2);});
  const g=Math.round(24*(1-o));phone.style.setProperty('--dial-ground','rgb('+g+','+g+','+Math.round(g*1.08)+')');
  collectionMonth=m;stage.dataset.month=m;stage.dataset.open=open.toFixed(2);stage.dataset.focus=focus===null?'':focus;stage.dataset.zoom=zoom.toFixed(2);
  if(!reduced)raf=requestAnimationFrame(draw);}
 knobs.forEach((k,m)=>k.onclick=()=>{if(drag?.moved)return;const base=Math.round(pos);let d=(m-mod(base)+12)%12;if(d>6)d-=12;if(d===0)setOpen(openTarget?0:1);else go(base+d);});
 stage.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,pos0:pos,moved:false,wheel:!!e.target.closest('.dial-wheel-wrap'),button:!!e.target.closest('button')};});
 stage.addEventListener('pointermove',e=>{if(!drag||drag.done)return;if(drag.moved&&e.buttons===0){release(e);return;}const dx=e.clientX-drag.x;if(!drag.moved){if(Math.abs(dx)<7)return;drag.moved=true;try{stage.setPointerCapture(e.pointerId);}catch(_){ }if(openTarget)setOpen(0);}pos=drag.pos0-dx/(drag.wheel?62:stage.clientWidth*.66);target=pos;if(reduced)draw(0);});
 const release=e=>{if(!drag)return;const d=drag;if(d.done)return;if(d.moved){d.done=true;target=Math.round(pos);kick();setTimeout(()=>{if(drag===d)drag=null;},0);return;}drag=null;if(d.button||e.type!=='pointerup')return;const r=stage.getBoundingClientRect(),inDisc=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height*.36)<r.width*.27;if(focus!==null&&zoomTarget)collapse();else if(openTarget)setOpen(0);else if(inDisc)setOpen(1);};stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);stage.addEventListener('lostpointercapture',release);
 // Two-finger horizontal scroll turns the dial and settles on the nearest month once the scroll stops.
 let wheelT=0;stage.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||openTarget)return;e.preventDefault();pos+=e.deltaX/260;target=pos;clearTimeout(wheelT);wheelT=setTimeout(()=>{target=Math.round(pos);kick();},130);if(reduced)draw(0);},{passive:false});
 stage.onkeydown=e=>{if(e.key==='Escape'){if(focus!==null&&zoomTarget){e.preventDefault();collapse();}else if(openTarget){e.preventDefault();setOpen(0);}}if(e.key==='Enter'&&e.target===stage&&!openTarget){e.preventDefault();setOpen(1);}if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(Math.round(target)+(e.key==='ArrowRight'?1:-1));}};
 labels();draw(performance.now());
}
