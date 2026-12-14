function mountTerrain(host, screen) {
  if (!host) return;
  host.querySelectorAll('img,.route,.marker,.scene-note').forEach(n => n.remove());
  const fieldId=host.dataset.plot||(screen==='S09'&&archiveRecord?archiveRecord.id:selectedPlot.name);
  const id=fieldId.slice(-2),ghost=!!host.closest('.territory-ghost');
  const light=screen==='S09'||screen==='S10'||host.hasAttribute('data-spin');
  host.classList.toggle('cloud-dark', !light);
  const canvas = document.createElement('canvas');
  canvas.className='terrain-canvas'; canvas.tabIndex=0;
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label','Illustrative ground patch with seasonal plants. Drag or use arrow keys to rotate. Plus and minus to zoom; Home resets.');
  host.prepend(canvas);
  const badge=document.createElement('div');badge.className='cloud-caption';
  badge.innerHTML='<span>FIELD / '+fieldId+'</span><span>360° ORBIT</span>';host.append(badge);
  const controls=document.createElement('div');controls.className='cloud-controls';
  controls.innerHTML='<button aria-label="Zoom out">−</button><button aria-label="Reset view">↺</button><button aria-label="Zoom in">+</button>';
  host.append(controls);
  const scanning=screen==='S06';const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let scanProgress=scanning?0:1;const ctx=canvas.getContext('2d');let yaw=-.45,pitch=.45,zoom=1,last=null,frame=0;if(host.classList.contains('memory-land')){zoom=.8;pitch=.6;}
  let preview,scanStart,disposed=false,pointCount;
  
  const sample=host.groundSource||((scanning||screen==='S08')&&pendingGround?.id===id?pendingGround.source:null)||campusDepth[id]||campusDepth['03'];
  const month=()=>Number(host.dataset.season??host.dataset.month??new Date().getMonth());
  
  if(!scanning){
   preview=photoCloud(sample,id,host.dataset.month===undefined?undefined:Number(host.dataset.month));pointCount=sample[0]*sample[1];
   zoom=1;pitch=.45;scanStart=performance.now();badge.hidden=true;
  }
  if(scanning){
    badge.hidden=true;
    const marks=['M5 12h14','M9 3 5 7l4 4M5 7h8a7 7 0 1 1-7 9','M5 12h14M12 5v14'];
    controls.querySelectorAll('button').forEach((button,i)=>{
      button.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+marks[i]+'"/></svg>';
    });
    canvas.setAttribute('aria-label','Estimated ground patch. Drag to look around or use the arrow keys. Plus and minus zoom. Home resets.');

    pointCount=sample[0]*sample[1];preview=photoCloud(sample,id,host.dataset.month===undefined?undefined:Number(host.dataset.month));
    yaw=-.45;pitch=.51;zoom=1;scanStart=performance.now();
  }
  function draw(){
      cancelAnimationFrame(frame);
      if(disposed||!canvas.isConnected)return;
      const ratio=2,w=host.clientWidth*ratio,h=host.clientHeight*ratio;
      if(!w||!h)return;
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      const elapsed=performance.now()-scanStart;
      scanProgress=reduced||!scanning?1:Math.min(1,elapsed/2600);
      
      preview(ctx,w,h,yaw,pitch,zoom,scanProgress,reduced||ghost?0:elapsed/1000,month(),Number(host.dataset.gather||0),light,
        scanning||screen==='S08'?0:Number(host.dataset.age??host.dataset.month??month()));
      if(scanning){
      const title=host.closest('#phone').querySelector('.app-title');
      let pc=title.querySelector('.scan-percent');
      if(!pc){pc=document.createElement('span');pc.className='scan-percent';title.append(pc);}
      pc.textContent=scanProgress<1?Math.floor(scanProgress*100)+'%':'';
      }
      Object.assign(canvas.dataset,{month:Math.floor(month()),plot:id,scanProgress,yaw,pitch,zoom,points:pointCount});
      if(!reduced&&!disposed&&!ghost&&!host.closest("[inert]")){
       const previous=performance.now();
       function tick(now){
        if(scanProgress<1||now-previous>=38)draw();
        else frame=requestAnimationFrame(tick);
       }
       frame=requestAnimationFrame(tick);
      }
  }
  const queue=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);};
  const clamp=()=>{if(scanning){pitch=Math.max(.25,pitch);}pitch=Math.max(.12,Math.min(1.25,pitch));zoom=Math.max(.7,Math.min(1.7,zoom));queue();};
  canvas.addEventListener('pointerdown',e=>{last=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);canvas.classList.add('dragging');});
  canvas.addEventListener('pointermove',e=>{if(!last)return;yaw+=(e.clientX-last[0])*.007;pitch+=(e.clientY-last[1])*.005;last=[e.clientX,e.clientY];clamp();});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>{last=null;canvas.classList.remove('dragging');});
  canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')yaw-=.1;if(e.key==='ArrowRight')yaw+=.1;if(e.key==='ArrowUp')pitch-=.1;if(e.key==='ArrowDown')pitch+=.1;if(e.key==='+')zoom+=.1;if(e.key==='-')zoom-=.1;if(e.key==='Home'){yaw=-.45;pitch=scanning ? .51 : .45;zoom=1;}clamp();});
  const buttons=controls.querySelectorAll('button');buttons[0].onclick=()=>{zoom-=.1;clamp();};buttons[1].onclick=()=>{yaw=-.45;pitch=scanning ? .51 : .45;zoom=1;clamp();};buttons[2].onclick=()=>{zoom+=.1;clamp();};
  host.redraw=draw;const observer=new ResizeObserver(queue);observer.observe(host);host.dispose=()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();};draw();
}

