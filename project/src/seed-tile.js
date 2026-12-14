// One model, two stages. Local coordinates are millimetres; Y is the embossed face normal.
let tileBytes;
function seedTile(stage,sowing=false){
 const canvas=document.createElement('canvas');
 canvas.className='seed-object';
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
 if(!gl)return null;
 const program=gl.createProgram();
 function shader(type,source){
  const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);
  gl.attachShader(program,s);gl.deleteShader(s);
 }
 shader(gl.VERTEX_SHADER,`#version 300 es
 layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;
 uniform vec3 angle;
 uniform float opening;
 flat out vec2 sector;
 out vec3 normal;out vec2 st;out vec3 pos;
 mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 vec3 rotateTile(vec3 a){
   vec3 b=vec3(a.x,-a.z,a.y);
   b.yz=turn(angle.y)*b.yz;
   b.xz=turn(angle.x)*b.xz;
   b.xy=turn(angle.z)*b.xy;
   return b;
 }
 void main(){
  pos=p;normal=rotateTile(n);st=vec2(uv.x,1.-uv.y);
  // Three independent wedges along the original Y-shaped emboss.
  float theta=.52359878+2.0943951*float(gl_InstanceID);
  sector=vec2(cos(theta),sin(theta));
  vec3 piece=p;
  piece.xz+=vec2(sector.x,-sector.y)*opening*7.5;
  piece.y+=opening*sector.y*3.;
  vec3 q=rotateTile(piece)/(55.+opening*7.5);
  gl_Position=vec4(q.xy,-q.z*.5,1.-q.z*.13);
 }`);
 shader(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec3 normal;in vec2 st;in vec3 pos;
 flat in vec2 sector;
 uniform float opening;
 uniform sampler2D pulp;out vec4 color;
 void main(){
  vec2 xy=vec2(pos.x,-pos.z);
  float split=dot(sector,xy)-.5*length(xy);
  if(opening>0. && split<0.)discard;
  vec3 n=normalize(normal),base=texture(pulp,st).rgb;
  float key=max(0.,dot(n,normalize(vec3(-.65,.82,.42))));
  float rim=pow(1.-abs(n.z),3.);
  float fleck=fract(sin(dot(floor(pos*4.),vec3(17.1,45.7,92.3)))*4314.7);
  if(opening>0. && !gl_FrontFacing)base*=.61;
  color=vec4(base*(.62+.65*key+.055*(fleck-.5))+.09*rim,1.);
 }`);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
 if(!tileBytes)tileBytes=Uint8Array.from(atob(seedTileMesh),c=>c.charCodeAt(0));
 const end=4+new Uint32Array(tileBytes.buffer,0,1)[0]*32;
 function buffer(type,arr){gl.bindBuffer(type,gl.createBuffer());gl.bufferData(type,arr,gl.STATIC_DRAW);}
 buffer(gl.ARRAY_BUFFER,tileBytes.subarray(4,end));
 buffer(gl.ELEMENT_ARRAY_BUFFER,tileBytes.subarray(end));
 for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===2?2:3,gl.FLOAT,false,32,12*i);}
 const angle=gl.getUniformLocation(program,'angle'),opening=gl.getUniformLocation(program,'opening');
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([228,205,170,255]));
 const image=new Image();
 image.onload=()=>{
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
  gl.generateMipmap(gl.TEXTURE_2D);render();
 };
 image.src=seedTileTexture;
 canvas.width=canvas.height=sowing?420:600;
 gl.viewport(0,0,canvas.width,canvas.height);
 const shadow=document.createElement('div');shadow.className='tile-shadow';
 stage.append(shadow,canvas);
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let time=0,spin=0,drag=null,frame=0,previous=0,progress=sowing?1:0;
 function render(){
  const wave=Math.sin(time*.74);
  const yaw=Math.max(-.58,Math.min(.58,spin+Math.sin(time*.49)*(sowing ? .14 : .30)));
  const u=still?1:Math.max(0,Math.min(1,(time-.6)/1.15));
  const gap=sowing?u*u*(3-2*u):0;
  gl.uniform1f(opening,gap);
  if(sowing)stage.paintSeeds?.(time,gap,still);
  const t=progress,travel=1-(1-t)**3;
  const scale=.062+.938*travel+.085*Math.sin(Math.PI*t);
  canvas.style.transform='translate(-50%,-50%) translate('+(-3*(1-travel))+'px,'+((1-travel)*12-34*Math.sin(Math.PI*t)-wave*3)+'px) scale('+scale+')';
  shadow.style.transform='translateX(-50%) scale('+(1-wave*.07)+')';
  shadow.style.opacity=t*(.28-wave*.05);
  gl.uniform3f(angle,yaw-.32*(1-travel), (sowing?-.26:-.32)+wave*.045,-.06+.24*(1-travel)+wave*.025);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.drawElementsInstanced(gl.TRIANGLES,(tileBytes.length-end)/4,gl.UNSIGNED_INT,0,gap>0?3:1);
 }
 function float(now){
  if(!stage.isConnected)return;
  const dt=Math.min(.06,(now-previous)/1000);previous=now;
  if(drag===null){time+=dt;if(!still)spin*=Math.exp(-dt*.9);render();}
  if(sowing&&time>=5.85){stage.dataset.finished="true";return;}
  frame=requestAnimationFrame(float);
 }
 canvas.tabIndex=0;canvas.setAttribute('aria-label','Hexagonal seed packet. Drag or use arrow keys to rotate.');
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId);};
 canvas.onpointermove=e=>{if(drag!==null){spin=Math.max(-.58,Math.min(.58,spin-(e.clientX-drag)*.005));drag=e.clientX;render();}};
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();spin=Math.max(-.58,Math.min(.58,spin+(e.key==='ArrowLeft' ? .12 : -.12)));render();}};
 function reveal(t){
  progress=t;canvas.style.visibility=t?'visible':'hidden';
  if(!t)return;
  render();if(t===1&&!still&&!frame)frame=requestAnimationFrame(float);
 }
 reveal(progress);
 return {reveal,dispose(){cancelAnimationFrame(frame);image.onload=null;gl.getExtension('WEBGL_lose_context')?.loseContext();}};
}
