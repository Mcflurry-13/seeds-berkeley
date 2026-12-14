let machineClaimed=false;
function mountMachineCanvas(host){
 host.innerHTML='<div class="cloud-caption"><span>SEED STATION / B</span><span>DRAG TO ROTATE</span></div><div class="machine-status" role="status">Preparing your seeds</div>';host.classList.add('machine-scene');
 const c=document.createElement('canvas');c.className='terrain-canvas';c.tabIndex=0;c.setAttribute('aria-label','Version B oak cabinet concept model. Drag to rotate. Left and right arrows rotate.');host.prepend(c);const ctx=c.getContext('2d');let yaw=-.26,phase=0,last=null,raf=0,started=0,intro=0,podReady=machineClaimed;const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const status=host.querySelector('.machine-status');status.innerHTML='<i></i><span></span>';Object.defineProperty(status,'label',{set(v){if(v===this._v)return;this._v=v;const s=this.lastChild;s.textContent=v;this.classList.toggle('done',/^Collect|collected$/.test(v));if(!reducedMotion)s.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});}});status.label='Preparing your seeds';
 function draw(){if(!host.isConnected)return;const w=host.clientWidth,h=host.clientHeight,dpr=Math.min(devicePixelRatio,2);c.width=w*dpr;c.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);let faces=[];
 function project(p){let x=p[0]*Math.cos(yaw)+p[2]*Math.sin(yaw),z=-p[0]*Math.sin(yaw)+p[2]*Math.cos(yaw),y=p[1]*.98-z*.18;return[w/2+x*w*(.43+.12*intro),h*.49-y*w*(.43+.12*intro),z];}
 function poly(ps,color){const q=ps.map(project);faces.push({q,z:q.reduce((a,v)=>a+v[2],0)/q.length,color});}
 function box(x,y,z,a,b,d,color){const p=[[x-a,y-b,z-d],[x+a,y-b,z-d],[x+a,y+b,z-d],[x-a,y+b,z-d],[x-a,y-b,z+d],[x+a,y-b,z+d],[x+a,y+b,z+d],[x-a,y+b,z+d]];[[0,1,2,3],[0,4,7,3],[1,5,6,2],[3,2,6,7],[4,5,6,7]].forEach((v,i)=>poly(v.map(k=>p[k]),Array.isArray(color)?color[i%color.length]:color));}
 box(0,0,0,.49,.92,.19,['#aa9574','#bda583','#ad9878','#deccab','#cebb99']);
 for(let i=0;i<13;i++){box(-.46+i*.076,0,.195,.009,.89,.004,['#b4a083','#c6b290']);box(-.496,0,-.17+i*.028,.004,.88,.005,'#8f7c61');}
 for(let row=0;row<10;row++)for(let col=0;col<5;col++){
  const x=(col-2)*.157+(row%2?.078:0)-.038,y=.73-row*.145,selected=row===6&&col===2,z=.22+(selected?Math.max(0,phase-1)*.17:0),r=.092;let front=[],back=[];
  for(let k=0;k<6;k++){const a=Math.PI/3*k+Math.PI/6;front.push([x+r*Math.cos(a),y+r*Math.sin(a),z+.035]);back.push([x+r*Math.cos(a),y+r*Math.sin(a),z]);}
  for(let k=0;k<6;k++)poly([back[k],back[(k+1)%6],front[(k+1)%6],front[k]],selected?'#abc59c':'#424d4c');poly(front,selected?(phase>0?'#91b7a0':'#789482'):(row<4?'#7e8986':row<7?'#596460':'#303b38'));
 }
 // Small planted roof, different heights and sparse blossom tips.
 for(let i=0;i<23;i++){const x=Math.sin(i*13)*.42,z=Math.cos(i*7)*.14,y=.94,ht=.05+(i%4)*.023;box(x,y+ht/2,z,.004,ht/2,.004,'#687d51');box(x+.014,y+ht,z,.016,.012,.014,i%5===0?'#d0b2ba':'#8caa69');}
 if(phase>1){const t=Math.min(1,phase-1);box(.04,-.18-t*.3,.34+t*.6,.10,.13,.035,['#a6b7a0','#c7d5bd','#cad5c1','#e5ebd9','#dce7cd']);}
 faces.sort((a,b)=>a.z-b.z);for(const {q,color} of faces){ctx.beginPath();q.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();const yy=q.map(v=>v[1]),xx=q.map(v=>v[0]);const gradient=ctx.createLinearGradient(Math.min(...xx),Math.min(...yy),Math.max(...xx),Math.max(...yy));gradient.addColorStop(0,color);gradient.addColorStop(.45,color);const rgb=color.slice(1).match(/../g).map(x=>parseInt(x,16));gradient.addColorStop(1,'rgb('+rgb.map(v=>Math.round(v*.73)).join(',')+')');ctx.fillStyle=gradient;ctx.fill();ctx.fillStyle='#ffffff0c';ctx.fill();ctx.strokeStyle='#101c151c';ctx.lineWidth=.5;ctx.stroke();}
 if(phase>0&&phase<1){const yy=h*.18+(phase*h*.58);ctx.fillStyle='#c7f9df44';ctx.fillRect(w*.22,yy,w*.56,2);ctx.shadowBlur=15;ctx.shadowColor='#d9fff1';ctx.fillRect(w*.22,yy,w*.56,1);ctx.shadowBlur=0;}
 c.dataset.phase=phase;c.dataset.yaw=yaw;
 }
 c.onpointerdown=e=>{last=e.clientX;c.setPointerCapture(e.pointerId);};c.onpointermove=e=>{if(last===null)return;yaw+=(e.clientX-last)*.008;last=e.clientX;draw();};c.onpointerup=c.onpointercancel=()=>last=null;c.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home'].includes(e.key)){e.preventDefault();yaw=e.key==='Home'?-.26:yaw+(e.key==='ArrowLeft'?-.1:.1);draw();}};
 host.claim=async()=>{if(machineClaimed||podReady){machineClaimed=true;status.label='Seed pod collected';go('S04');return;}const button=document.querySelector('#continue');button.disabled=true;status.label='Opening the machine…';started=performance.now();const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function tick(now){if(!host.isConnected)return;phase=reduced?2:Math.min(2,(now-started)/950);status.label=phase<1?'Opening the machine…':phase<2?'Your seed pod is dropping…':'Collect your seed pod';draw();if(phase<2)raf=requestAnimationFrame(tick);else{podReady=true;button.disabled=false;button.textContent='Collected · Show directions ↗';}}
 raf=requestAnimationFrame(tick);};const ro=new ResizeObserver(draw);ro.observe(host);host.dispose=()=>{cancelAnimationFrame(raf);ro.disconnect();};if(machineClaimed){phase=2;status.label='Seed pod collected';document.querySelector('#continue').textContent='Show directions';}const initial=performance.now();const btn=document.querySelector('#continue');btn.disabled=true;function approach(now){if(!host.isConnected)return;intro=reducedMotion?1:Math.min(1,(now-initial)/1300);status.label=machineClaimed?'Seed pod collected':'Preparing your seeds';draw();c.dataset.approach=intro;if(intro<1)raf=requestAnimationFrame(approach);else if(machineClaimed)btn.disabled=false;else showReader(host,status,btn,reducedMotion);}if(machineClaimed)btn.disabled=false;else raf=requestAnimationFrame(approach);
}

// v0.19 · The studio's own machine (Option B v54d export) drawn with WebGL. Falls back to the authored canvas model above.
let machineMeshBuffer=null;
function machineMeshData(){if(!machineMeshBuffer){const s=atob(machineMesh),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);machineMeshBuffer=u.buffer;}return machineMeshBuffer;}
function mountMachine(host){
 const c=document.createElement('canvas');const gl=typeof machineMesh==='string'?c.getContext('webgl2',{antialias:true,alpha:true}):null;
 if(!gl)return mountMachineCanvas(host);
 host.innerHTML='<div class="machine-tap"><img alt="The seed vending machine lighting up on a lawn"></div><div class="machine-status" role="status"></div>';host.classList.add('machine-scene','machine-real');const tap=host.querySelector('.machine-tap');let clipUrl='';const playClip=(name,pos)=>{const s=atob(machineClips[name]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);if(clipUrl)URL.revokeObjectURL(clipUrl);clipUrl=URL.createObjectURL(new Blob([u],{type:'image/webp'}));const im=tap.querySelector('img');im.style.objectPosition=pos;im.src=clipUrl;};if(machineClaimed)tap.remove();else playClip('front','50% 44%');
 c.className='terrain-canvas';c.tabIndex=0;c.setAttribute('aria-label','Seed vending machine, studio model v54d. Drag to rotate. Left and right arrows rotate.');host.prepend(c);
 let yaw=-.42,phase=0,last=null,raf=0,started=0,intro=0,podReady=machineClaimed;const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const status=host.querySelector('.machine-status');status.innerHTML='<i></i><span></span>';Object.defineProperty(status,'label',{set(v){if(v===this._v)return;this._v=v;const s=this.lastChild;s.textContent=v;this.classList.toggle('done',/^Collect|collected$/.test(v));if(!reducedMotion)s.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});}});status.label='Preparing your seeds';
 const vs=`#version 300 es
 in vec3 aPos;in vec4 aCol;uniform float uYaw,uScale,uAspect,uSlide,uPacket,uPoint;out vec3 vView;out vec3 vObj;out vec3 vCol;flat out int vFlag;out float vY;
 void main(){int f=int(aCol.a*255.+.5);vec3 p=aPos*.1;if((f&1)!=0)p.y-=uSlide;if((f&2)!=0){p.y-=uSlide+uPacket;p.z+=uPacket*.35;}
  vec3 q=vec3(p.x,p.z-960.,60.-p.y)/1150.;float cy=cos(uYaw),sy=sin(uYaw);float x=q.x*cy+q.z*sy,z=-q.x*sy+q.z*cy;const float pt=.2;float y=q.y*cos(pt)-z*sin(pt),d=q.y*sin(pt)+z*cos(pt);
  vView=vec3(x,y,d);vObj=p;vCol=aCol.rgb;vFlag=f;vY=q.y;gl_Position=vec4(x*uScale/uAspect,y*uScale-.11,-d*.5,1.);gl_PointSize=uPoint;}`;
 const fs=`#version 300 es
 precision highp float;in vec3 vView;in vec3 vObj;in vec3 vCol;flat in int vFlag;in float vY;uniform float uScan,uScanOn,uActive;out vec4 o;
 void main(){if(vObj.z<0.)discard;vec3 col=vCol;if((vFlag&32)!=0){o=vec4(col,1.);return;}
  vec3 n=normalize(cross(dFdx(vView),dFdy(vView)));if(n.z<0.)n=-n;float diff=max(dot(n,normalize(vec3(-.5,.62,.6))),0.);
  if((vFlag&16)!=0){float g=sin((vObj.x+vObj.y)*.26+sin(vObj.z*.011)*3.2)*.5+.5,g2=sin((vObj.x-vObj.y)*1.7+sin(vObj.z*.03)*2.)*.5+.5;col*=.9+.1*g+.04*g2;}
  if((vFlag&8)!=0)col=col*1.05;
  else if((vFlag&4)!=0){vec3 r=reflect(vec3(0.,0.,-1.),n);float e=r.y*1.5+r.x*.6-vObj.x/900.+(vObj.z-1150.)/1500.;vec3 env=mix(vec3(.2,.25,.22),vec3(.95,.97,1.),smoothstep(-.4,.2,e));col=col*env*1.2;}
  else col*=.56+.58*diff;
  if((vFlag&3)!=0)col=mix(col,vec3(.66,.86,.7),uActive*.55);
  col+=vec3(.7,1.,.86)*smoothstep(.014,0.,abs(vY-uScan))*uScanOn;
  o=vec4(col,1.);}`;
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(s));return s;}
 const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){c.remove();host.classList.remove('machine-real');return mountMachineCanvas(host);}
 gl.useProgram(prog);const U=n=>gl.getUniformLocation(prog,n),aPos=gl.getAttribLocation(prog,'aPos'),aCol=gl.getAttribLocation(prog,'aCol');
 const data=machineMeshData(),M=machineMeshMeta,vb=gl.createBuffer(),ib=gl.createBuffer();
 gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(data,0,M.vertices*10),gl.STATIC_DRAW);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(data,M.vertices*10,M.indices),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(aPos);gl.enableVertexAttribArray(aCol);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 const ease=t=>t<=0?0:t>=1?1:1-Math.pow(1-t,3);
 function draw(){if(!host.isConnected)return;const w=host.clientWidth,h=host.clientHeight,dpr=Math.min(devicePixelRatio,2);if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);}
  gl.viewport(0,0,c.width,c.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform1f(U('uYaw'),yaw);gl.uniform1f(U('uScale'),.72+.2*ease(intro));gl.uniform1f(U('uAspect'),w/h);gl.uniform1f(U('uPoint'),1.6*dpr);
  gl.uniform1f(U('uSlide'),ease(phase-1)*80);gl.uniform1f(U('uPacket'),ease((phase-1.35)/.65)*70);gl.uniform1f(U('uActive'),Math.min(1,phase*3));
  gl.uniform1f(U('uScan'),.72-phase*1.1);gl.uniform1f(U('uScanOn'),phase>0&&phase<1?1:0);
  for(const b of M.batches){gl.vertexAttribPointer(aPos,3,gl.SHORT,false,10,b.base*10);gl.vertexAttribPointer(aCol,4,gl.UNSIGNED_BYTE,true,10,b.base*10+6);gl.drawElements(gl.TRIANGLES,b.count,gl.UNSIGNED_SHORT,b.first*2);}
  gl.vertexAttribPointer(aPos,3,gl.SHORT,false,10,0);gl.vertexAttribPointer(aCol,4,gl.UNSIGNED_BYTE,true,10,6);gl.drawArrays(gl.POINTS,M.points.first,M.points.count);
  c.dataset.phase=phase;c.dataset.yaw=yaw;}
 c.onpointerdown=e=>{last=e.clientX;c.setPointerCapture(e.pointerId);};c.onpointermove=e=>{if(last===null)return;yaw+=(e.clientX-last)*.008;last=e.clientX;draw();};c.onpointerup=c.onpointercancel=()=>last=null;c.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home'].includes(e.key)){e.preventDefault();yaw=e.key==='Home'?-.42:yaw+(e.key==='ArrowLeft'?-.1:.1);draw();}};
 const tile=seedTile(host);
 function present(t){
  if(!tile)return;
  c.style.opacity=1-Math.min(1,t*1.6);
  c.style.transform='scale('+(1-.22*t)+')';
  c.inert=t>0;
  host.classList.toggle('packet-ready',t===1);
  tile.reveal(t);
 }
 host.claim=()=>{
  if(machineClaimed||podReady){machineClaimed=true;go('S04');return;}
  const button=document.querySelector('#continue');
  if(button.disabled)return;
  button.disabled=true;button.textContent='Dispensing…';
  if(!reducedMotion){
   playClip('pop','50% 42%');
   tap.querySelector('img').alt='A hexagonal drawer sliding out of the machine';
  }
  status.label='Opening the machine…';started=performance.now();
  function tick(now){
   if(!host.isConnected)return;
   const elapsed=reducedMotion?5000:now-started;
   if(elapsed>=1900)tap.classList.add('out');
   phase=Math.min(2,Math.max(0,(elapsed-2100)/500)+1);
   const t=Math.max(0,Math.min(1,(elapsed-2710)/1100));
   if(elapsed>=1700 && t<.66)draw();
   if(t>0)present(t);
   if(t<1){
    if(elapsed>1850)status.label='Your seed packet is coming out…';
    raf=requestAnimationFrame(tick);return;
   }
   podReady=true;status.label='Collect your seed packet';
   button.disabled=false;button.textContent='Collected · Show directions ↗';
  }
  raf=requestAnimationFrame(tick);
 };
 const ro=new ResizeObserver(draw);ro.observe(host);
 host.dispose=()=>{cancelAnimationFrame(raf);ro.disconnect();tile?.dispose();if(clipUrl)URL.revokeObjectURL(clipUrl);host.closest("#phone")?.querySelector(".tap-sheet")?.remove();gl.getExtension('WEBGL_lose_context')?.loseContext();};
 if(machineClaimed){phase=2;present(1);status.label='Seed packet collected';document.querySelector('#continue').textContent='Show directions';}
 const initial=performance.now(),btn=document.querySelector('#continue');btn.disabled=true;
 function approach(now){if(!host.isConnected)return;intro=reducedMotion?1:Math.min(1,(now-initial)/1300);status.label=machineClaimed?'Seed pod collected':'The machine is waking up';draw();c.dataset.approach=intro;if(intro<1)raf=requestAnimationFrame(approach);else if(machineClaimed)btn.disabled=false;else{btn.textContent='Waiting for your phone…';setTimeout(()=>showReader(host,status,btn,reducedMotion),reducedMotion?0:2600);}}
 if(machineClaimed)btn.disabled=false;else raf=requestAnimationFrame(approach);
}

function showReader(host,status,btn,reducedMotion){
 let sheet=null;
 if(!host.isConnected||host.closest("#phone")?.querySelector(".tap-sheet"))return;const phone=host.closest('#phone'),plant=phone.querySelector('.sheet h3,.sheet h2,.sheet strong')?.textContent||'Your seeds';status.label='Hold your phone to the mark';
  sheet=document.createElement('div');sheet.className='tap-sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','Hold your phone to the machine to collect your seeds');
  sheet.innerHTML='<button class="tap-glyph" aria-label="Simulate phone tap"><i class="tap-phone"><b></b></i></button><p class="tap-title" role="status">Hold Near Reader</p><button class="tap-card"><span class="tap-plant">'+plantIcon(selectedPlot.name)+'</span><small>'+plotName(selectedPlot.name)+'</small><strong>'+plant+'</strong></button><button class="tap-close" aria-label="Cancel">×</button>';
  phone.append(sheet);
  const cardBtn=sheet.querySelector('.tap-card');cardBtn.onclick=()=>{if(!sheet||sheet.classList.contains('done'))return;sheet.classList.add('done');cardBtn.disabled=true;sheet.querySelector('.tap-glyph').disabled=true;sheet.querySelector('.tap-title').textContent='Done';setTimeout(()=>{if(!sheet?.isConnected||!host.isConnected)return;sheet.classList.add('leave');setTimeout(()=>{if(!sheet?.isConnected||!host.isConnected)return;sheet.remove();sheet=null;btn.disabled=false;host.claim();},reducedMotion?0:350);},reducedMotion?0:750);};
  sheet.querySelector('.tap-glyph').onclick=()=>cardBtn.click();
  sheet.querySelector('.tap-close').onclick=()=>{sheet.remove();sheet=null;go('S02');};cardBtn.focus({preventScroll:true});}
