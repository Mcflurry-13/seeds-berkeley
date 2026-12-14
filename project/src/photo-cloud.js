// The three RGB + relative inverse depth samples are precomputed. Only the
// on-device camera scan loads the larger ONNX runtime and weights.
let photoSession;
function decodeDepthBytes(text){
 const raw=atob(text),out=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);
 return out;
}
async function loadPhotoSession(){
 const script=name=>new Promise((resolve,reject)=>{
  const tag=document.createElement('script');
  tag.src='assets/photo-depth/'+name+'.js';tag.onload=resolve;tag.onerror=reject;document.head.append(tag);
 });
 const data=window.seedDepthData={};
 await Promise.all([script('runtime'),script('weights')]);
 const wasm=window.ort.env.wasm;
 wasm.numThreads=1;
 const wasmUrl=URL.createObjectURL(new Blob([decodeDepthBytes(data.wasm)],{type:'application/wasm'}));
 const url=URL.createObjectURL(new Blob([decodeDepthBytes(data.module)],{type:'text/javascript'}));
 wasm.wasmPaths={mjs:url,wasm:wasmUrl};
 try{return await ort.InferenceSession.create(decodeDepthBytes(data.model),{executionProviders:['wasm']});}
 finally{URL.revokeObjectURL(url);delete window.seedDepthData;URL.revokeObjectURL(wasmUrl);}
}
async function estimatePhoto(photo){
 const c=document.createElement('canvas'),ctx=c.getContext('2d');
 const factor=378/Math.max(photo.width,photo.height);
 const w=c.width=Math.max(112,Math.round(photo.width*factor/14)*14);
 const h=c.height=Math.max(112,Math.round(photo.height*factor/14)*14);
 const fit=Math.max(w/photo.width,h/photo.height);
 ctx.drawImage(photo,(w-photo.width*fit)/2,(h-photo.height*fit)/2,photo.width*fit,photo.height*fit);
 photo.close();
 const pixels=ctx.getImageData(0,0,w,h).data;
 const input=new Float32Array(w*h*3),mean=[.485,.456,.406],std=[.229,.224,.225];
 for(let i=0;i<w*h;i++)for(let k=0;k<3;k++)input[k*w*h+i]=(pixels[4*i+k]/255-mean[k])/std[k];
 const session=await (photoSession??=loadPhotoSession().catch(err=>{photoSession=null;throw err;}));
 const result=await session.run({[session.inputNames[0]]:new ort.Tensor('float32',input,[1,3,h,w])});
 const depth=result[session.outputNames[0]].data,sorted=depth.slice().sort();
 const lo=sorted[Math.floor(depth.length*.01)],hi=sorted[Math.floor(depth.length*.99)];
 for(let i=0;i<w*h;i++)pixels[i*4+3]=255*(depth[i]-lo)/(hi-lo||1);
 return [w,h,pixels];
}
const soilCache=new WeakMap();
const sessionGround=new WeakMap();
let pendingGround=null;
// Retain only projected ground samples in memory, never the image or a file handle.
function groundForRecord(record){
 return sessionGround.get(record)||campusDepth[record.id.slice(-2)];
}
function soilGeometry(source){
 if(soilCache.has(source))return soilCache.get(source);
 const [width,height,data]=source;
 // Fit a local ground plane by subtracting the depth trend of each row.
 // Only sample the foreground of camera frames. Bundled crops are ground already.
 const baked=typeof data==='string',rgbd=baked?decodeDepthBytes(data):data;
 const top=baked?0:Math.floor(height*.48);
 let seed=193;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const dust=[];
 const layers=Array.from({length:256},()=>[]);
 const copies=Math.max(1,Math.round(165000/(width*(height-top))));
 function add(x,y,z,r,g,b,alpha){
  const layer=Math.max(0,Math.min(255,Math.floor((y+.2)*400)));
  layers[layer].push(x,-y,z,r*alpha,g*alpha,b*alpha);
 }
 for(let y=top;y<height;y++){
  let mean=0;
  for(let x=0;x<width;x++)mean+=rgbd[4*(y*width+x)+3]/(255*width);
  for(let x=0;x<width;x++){
   const i=4*(y*width+x),r=rgbd[i],g=rgbd[i+1],b=rgbd[i+2];
   const u=(x+.5)/width-.5,v=(y-top+.5)/(height-top)-.5;
   const radius=(Math.abs(u*2)**3+Math.abs(v*2)**3)**(1/3);
   const contour=.94+.056*Math.sin(24*u+11*v)+.044*Math.cos(31*v-9*u)+.025*Math.sin(61*u-48*v);
   const edge=Math.min(1,(contour-radius)/.17);
   if(edge<=0)continue;
   const leaf=Math.max(0,Math.min(1,(g-b)*.022+(g-r)*.016));
   // Vary the height of foliage in neighborhoods, keeping bare soil low.
   const delta=rgbd[i+3]/255-mean;
   const ground=.086*Math.tanh(2.6*delta)+.018*Math.sin(11*u+5*v);
   const patch=.50+.26*Math.sin(13*u+5*v+.35*Math.sin(29*v))
                     +.24*Math.cos(16*v-6*u+.4*Math.sin(26*u));
   const crown=Math.sqrt(leaf)*(.018+.045*patch**2)*edge;
   const relief=ground+crown;
   if((radius>.67&&random()<.043)||random()<.009){
    const spread=.04+.36*random()**2;
    const side=radius>.67;
    const lift=(random()-.43)*(side?.37:.16);
    const tint=random();
    const color=tint<.05?'#afd397':tint<.078?'#81b7b9':tint<.1?'#d49780':
     'rgb('+Math.min(255,r+57)+','+Math.min(255,g+51)+','+Math.min(255,b+30)+')';
    dust.push([u*(1+spread),relief+lift,v*.82*(1+spread),color,tint<.06?2.7:1.1+random()*.95,random()*6.28]);
   }
   for(let n=0;n<copies;n++){
    if(random()>edge)continue;
    const X=u+(random()-.5)*.005,Z=v*.82+(random()-.5)*.005;
    const Y=relief+(random()-.5)*(.015+.028*leaf+.15*crown);
    const a=.33+.41*random();
    add(X,Y,Z,r+5,g+6,b+2,a);
    if(crown>.035&&random()<.68){
     add(X,ground+crown*random(),Z,r+20,g+24,b+12,.48);
    }
    if(random()<.61){
     const depth=random();
     add(X,ground-(.139+.026*Math.cos(17*u-8*v))*depth-.01,Z,143,117,76,(1-depth*.87)*.65);
    }
   }
  }
 }
 const pts=new Float32Array(layers.reduce((sum,l)=>sum+l.length,0));
 let offset=0;
 for(const l of layers){pts.set(l,offset);offset+=l.length;}
 const geometry={pts,dust};
 soilCache.set(source,geometry);
 return geometry;
}
function photoCloud(source,id,recordMonth){
 // A card owns its species. The slider changes only the observation date.
 const cardPlan=recordMonth==null?null:planting(id,recordMonth);
 const {pts,dust}=soilGeometry(source);
 let layer,plantsKey='',lastProgress=-1;
 let key='',cursor=0,rgba,terrainDepth,flora=[],month=-1;
 return (ctx,w,h,yaw,pitch,zoom,progress,time,value,gather=0,light=false,age=0)=>{
  const m=Math.min(11,Math.floor(value));
  const phase=Math.floor(value*8)/8;
  // A return scan observes the previous planting, even when the record is new.
  const plan=cardPlan??planting(id,m);
  const elapsedMonths=(m-plan.month+12)%12;
  const stage=elapsedMonths?elapsedMonths*2.65:age?1.2:0;
  const woodland=plan.plant==='Woodland strawberry';
  const wild=!woodland&&plan.form==='02';
  const growth=woodland||wild?1:m===11?1:Math.min(1,stage/({ '02':3.4,'03':5.2,'04':4.4 }[plan.form]));
  const state=[w,h,yaw,pitch,zoom,phase,stage].join();
  if(month!==m||(!flora.length&&growth>0)){month=m;flora=woodland||wild?woodlandPatch(m,wild):growth?fieldFlora(plan,m):[];}
  if(state!==key){key=state;cursor=0;rgba=ctx.createImageData(w,h);terrainDepth=new Float32Array(w*h);}
  const buf=rgba.data,ang=yaw,tilt=pitch;
  const ca=Math.cos(ang),sa=Math.sin(ang),ct=Math.cos(tilt),st=Math.sin(tilt);
  const sw=Math.min(w*.78,h*.78)*zoom,sh=sw;
  const end=6*Math.floor(Math.min(1,progress/(growth ? .51 : 1))*pts.length/6);
  const level=progress>=.51&&growth ? .1+(progress-.51)*.92:end?-pts[end-5]:-.2;
  for(;cursor<end;cursor+=6){
   const i=cursor,X=pts[i]*sw,Y=pts[i+1]*sh,Z=pts[i+2]*sw;
   const a=ca*X+sa*Z,d=ca*Z-sa*X,p=1/(1-(ct*d-st*Y)/(3*sw));
   const x=w*.5+a*p,y=h*.604+(ct*Y+st*d)*p;
   if(x<0||x>=w-1||y<0||y>=h-1)continue;
   const fx=x%1,fy=y%1,off=4*((y|0)*w+(x|0));
   for(let j=0;j<4;j++){
    const k=off+4*(j&1)+(j>>1)*w*4;
    const weight=(j&1?fx:1-fx)*(j&2?fy:1-fy)*2.1;
    if(weight>.28&&p>terrainDepth[k>>2])terrainDepth[k>>2]=p;
    for(let ch=0;ch<3;ch++)buf[k+ch]+=pts[i+3+ch]*weight*(1-buf[k+ch]/255);
    buf[k+3]=255;
   }
  }
  // Overlay in the same camera coordinates so the fringe and sweep orbit with the soil.
  
  function project(X,Y,Z){
   const d=ca*Z-sa*X,p=sw/(1-(ct*d+st*Y)/3);
   return [w*.5+(ca*X+sa*Z)*p,h*.604+(st*d-ct*Y)*p,p/sw];
  }
  // Cache projected plant splats while only peripheral motion changes.
  const sizeFactor=Math.min(1.5,sw/460);
  if(state!==plantsKey||progress!==lastProgress){
   plantsKey=state;lastProgress=progress;
   const pixels=ctx.createImageData(w,h),out=pixels.data;out.set(buf);
   // Compress bright overlapping soil samples before compositing flowers.
   {
    for(let i=0;i<out.length;i+=4){
     if(!out[i+3])continue;
     const lum=(out[i]+2*out[i+1]+out[i+2])/4;
     const k=1/(1+.0047*lum);
     out[i]*=k*1.14;out[i+1]*=k;out[i+2]*=k*.78;
    }
   }
   // Keep the nearest leaf or petal at every pixel, independent of draw order.
   const front=terrainDepth.slice();
   for(let i=0;i<flora.length;i++){
    const [X,Y,Z,r,g,b,size]=flora[i];
    if(growth<.38)break;
    if(Y>level)continue;
    const flower=r>210||r>g*1.35;
    if(!growth||(flower&&growth<.68)||(growth<.56&&Math.abs(X)>.2+growth*.24))continue;
    const rise=Math.max(0,growth-.09*Math.sin(X*17+Z*9)*(1-growth));
    const [x,y,k]=project(X+(woodland?0:Y*.046*Math.sin(phase*1.7+Z*12)),Y*rise**1.14+.025*(1-growth),Z);
    if(x<0||y<0||x>=w-5||y>=h-5)continue;
    const width=Math.min(5,Math.max(1,Math.round(sizeFactor*size*k*(i%37===0?1.65:.9))));
    const at=((x|0)+(y|0)*w)*4;
    for(let j=0;j<width;j++)for(let q=0;q<width;q++){
     const ix=at+4*(j+q*w);
     if(front[ix>>2]>k)continue;
     front[ix>>2]=k;
     const shade=Math.min(1.09,.79+.61*Y+.92*(k-1));
     const l=.28*r+.55*g+.17*b,sat=flower?.82:.7;
     out[ix]=(l+(r-l)*sat)*shade;out[ix+1]=(l+(g-l)*sat)*shade;out[ix+2]=(l+(b-l)*sat)*shade;out[ix+3]=246;
    }
   }
   layer=pixels;
  }
  ctx.putImageData(layer,0,0);
  ctx.save();
  if(stage>0&&growth<.58){
   // Stagger paired cotyledons at three separate sites.
   for(let j=0;j<3;j++){
    const q=Math.min(1,Math.max(0,(stage-.33*j)*1.35));
    if(!q)continue;
    const x=[-.19,.12,.24][j],z=[-.04,.08,-.13][j];
    ctx.globalAlpha=Math.min(1,(.58-growth)*5);
    for(let i=0;i<310;i++){
     const v=(i*.618034)%1,side=i%2?1:-1,stem=i<52;
     const w=stem?0:Math.sin(v*Math.PI)*Math.sin(i*5.73)*.021;
     const [u,b]=project(x+(stem?0:q*side*v*.059),.023+q*(stem?.097*v:.097+v*.034+w*.37),z+w*q);
     ctx.fillStyle=stem?'#6f8954':i%3?'#91af67':'#bccf8d';
     ctx.fillRect(u,b,1.65*sizeFactor,1.65*sizeFactor);
    }
   }
  }
  for(const [X,Y,Z,color,size,phase] of dust){
   if(Y>level)continue;
   const drift=(.013+.012*Math.cos(phase*5))*Math.sin(time*.87+phase);
   const [x,y,k]=project((X+drift)*(1-gather),Y+drift*1.35,(Z+.014*Math.cos(time+phase))*(1-gather));
   ctx.fillStyle=color;ctx.globalAlpha=(1-gather)*(.55+.32*Math.sin(phase+time*1.2));
   ctx.fillRect(x,y,size*k*sizeFactor,size*k*sizeFactor);
  }
  function ring(height,radius,alpha){
   ctx.globalAlpha=alpha;ctx.strokeStyle=light?'#466052':'#c3dfcf';ctx.lineWidth=1.15;
   ctx.beginPath();
   for(let i=0;i<=112;i++){
    const t=i*Math.PI/56;
    const [x,y]=project(radius*Math.cos(t),height,radius*Math.sin(t));
    ctx.lineTo(x,y);
   }
   ctx.stroke();
  }
  ring(.015,.494,.17*Math.min(1,progress*5));
  if(progress<1){
   const fade=Math.min(1,progress*7,(1-progress)*6);
   const sweep=-.13+(growth?.6:.36)*progress;
   ring(sweep,.49-.084*progress,.68*fade);
   ring(sweep-.055,.507-.084*progress,.21*fade);
  }
  if(progress>.86&&growth>.54){
   ctx.globalAlpha=Math.min(1,(progress-.86)/.14);
   autumnLeaves(project,ctx,m,sw,id);
  }
  ctx.restore();
 };
}
