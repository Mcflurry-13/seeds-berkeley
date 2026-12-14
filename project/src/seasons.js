const monthNames=['January','February','March','April','May','June','July','August','September','October','November','December'];
// Editorial demo schedule. Plot coordinates match the participant atlas.
const fieldSites=[
 {id:'A–03',u:.40,v:.63,color:'238f87'},
 {id:'A–02',u:.57,v:.43,color:'9474c6'},
 {id:'A–04',u:.29,v:.37,color:'db8054'}
];
const plantingPlan=[
 ['04','California poppy','04','#f4ac49'],['02','Blue-eyed grass','04','#9da4ed'],
 ['03','Wild strawberry','02','#ffebe4'],['04','Douglas iris','04','#a58dd7'],
 ['02','Golden yarrow','03','#f6d66e'],['03','Buckwheat','03','#f4c4bf'],
 ['04','California rose','04','#ef9cb5'],['02','Seaside daisy','03','#c0b8f3'],
 ['03','Goldenrod','03','#ffd76a'],['04','Yarrow','03','#fff4cf'],
 ['02','Woodland strawberry','02','#fff6ec'],['03','Sticky monkeyflower','04','#ff983f']
].map(([site,plant,form,tint],month)=>({site,plant,form,tint,month}));
const activeMonth=new Date().getMonth();
const siteKey=id=>String(id).slice(-2);
function planting(id,month=activeMonth){
 for(let age=0;age<12;age++){
  const plan=plantingPlan[(month-age+12)%12];
  if(plan.site===siteKey(id))return plan;
 }
}
function siteForMonth(month){
 const {id:name,u,v}=fieldSites.find(f=>siteKey(f.id)===plantingPlan[month].site);
 return {name,u,v};
}
function canSow(id){return plantingPlan[activeMonth].site===siteKey(id);}
let revisit=false;
let seasonValue=3;
// Illustrative species, anchored in the same coordinates as the photo samples.
function fieldFlora(site,month){
 const {form:id,tint,plant}=planting(site,month);
 const petals=tint.slice(1).match(/../g).map(n=>parseInt(n,16));
 const december=month===11;
 let seed=Number(id)*193+plant.length*37;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const pts=[],yarrow=id==='03',tau=Math.PI*2;
 const cycle=(peak)=>.5+.5*Math.cos((month-peak)*tau/12);
 const bloom=december?1:cycle(yarrow?5:4),dry=cycle(8)**3;
 const green=yarrow?[137,184,148]:[105,156,68];
 const leaf=[green[0]+dry*46,green[1]-dry*20,green[2]-dry*35];
 function dot(x,y,z,c,size=1,l=.72+rand()*.47){
  pts.push([x,y,z,c[0]*l,c[1]*l,c[2]*l,size]);
 }
 function stem(x,y,z,X,Y,Z,width=.003){
  for(let i=0;i<100;i++){
   const t=i/100;
   dot(x+(X-x)*t+width*(rand()-.5),y+(Y-y)*t,z+(Z-z)*t+width*(rand()-.5),leaf,1.35);
  }
 }
 // Fold each leaflet about its midrib. Serration and width vary by species.
 function blade(x,y,z,a,len,w,lift){
  const ca=Math.cos(a),sa=Math.sin(a);
  for(let i=0;i<Math.ceil(88000*len*w)+48;i++){
   const t=rand(),s=rand()*2-1;
   const side=s*w*Math.sin(t*Math.PI)**.63*(1+.10*Math.sin(46*t));
   const h=y+lift*t+len*(.26*Math.sin(Math.PI*t)-.09*Math.abs(s));
   dot(x+ca*t*len-sa*side,h,z+sa*t*len+ca*side,leaf,1.3,(Math.abs(s)<.07?1.32:.62+.35*t+.2*s)+.16*rand());
  }
 }
 // Sample an oriented corolla around the stem axis, including the throat.
 function blossom(x,y,z,r,heading,elevation,fluted){
  const ca=Math.cos(heading),sa=Math.sin(heading),ct=Math.cos(elevation),st=Math.sin(elevation);
  const twist=rand()*tau,depth=fluted?.92:.23;
  for(let i=0;i<(fluted?950:185);i++){
   const a=rand()*tau,t=Math.sqrt(rand()),rim=.84+.16*Math.cos(5*a+twist);
   const d=r*t*rim,u=d*Math.cos(a),v=d*Math.sin(a);
   const axial=r*(depth*t**.72+.15*t*t+.1*Math.sin(3*a)*t);
   const radial=ct*axial-st*v;
   dot(x+ca*radial-sa*u,y+st*axial+ct*v,z+sa*radial+ca*u,
    t<.29?[255,183,58]:petals,fluted?1.85:1.53,.65+.35*t+.1*Math.cos(a)+.1*rand());
  }
 }
 // Root, height, branch count, reach and lean. Satellites share no radial template.
 const beds=yarrow?[[-.13,-.15,.39,6,.14,-.042],[.205,.075,.245,3,.091,.063],[-.27,.116,.14,2,.065,-.018],[.09,-.21,.176,1,.04,.031]]:
 [[.082,-.13,.36,8,.156,.052],[-.23,.035,.248,4,.133,-.042],[.17,.193,.126,2,.06,.03]];
 for(const [cx,cz,height,count,reach,lean] of beds){
  const start=rand()*tau;
  // Lower leaves spread from the crown, below the flowering shoots.
  for(let j=0;j<count+3;j++){
   const b=start+j*2.4,L=reach*(.58+.58*rand()),H=.045+.075*rand();
   if(!yarrow){blade(cx,.023,cz,b,L,.026,H);continue;}
   const dx=Math.cos(b)*L,dz=Math.sin(b)*L;
   stem(cx,.018,cz,cx+dx,H,cz+dz);
   for(let q=1;q<=8;q++)for(const side of [-1,1]){
    const t=q/9;
    blade(cx+t*dx,.018+(H-.018)*t,cz+t*dz,b+side*.91,L*(.4-.22*t),.008,.019);
   }
  }
  for(let j=0;j<count;j++){
   const a=start+j*2.4+rand()*.61,dx=Math.cos(a),dz=Math.sin(a);
   const span=reach*(.22+.84*rand()),x=cx+lean+span*dx,z=cz+span*dz;
   const h=height*(1.04-.34*span/reach+.21*rand())*(.91+.1*bloom);
   const joint=t=>[cx+(x-cx)*t+dz*.024*Math.sin(t*Math.PI),h*t,cz+(z-cz)*t-dx*.024*Math.sin(t*Math.PI)];
   let prev=[cx,-.015,cz];
   const steps=3+Math.floor(rand()*4);
   for(let k=1;k<=steps;k++){
    const t=k/(steps+1),pos=joint(t),[u,H,v]=pos,A=a+2.4*k;
    stem(...prev,...pos,.005);prev=pos;
    const len=(.048+.063*rand())*(1.24-t*.62)*(height+.69);
    if(yarrow){
     const lift=len*(.24+rand()*.64);
     stem(u,H,v,u+len*Math.cos(A),H+lift,v+len*Math.sin(A));
     for(let q=0;q<7;q++)for(const sign of [-1,1]){
      const f=q/7;
      blade(u+len*f*Math.cos(A),H+lift*f,v+len*f*Math.sin(A),A+sign*.81,len*(.42-.27*f),.006,.014);
     }
    }else for(const side of [0,Math.PI])blade(u,H,v,A+side,len,.024,.056*rand()-.008);
   }
   stem(...prev,x,h,z);
   if(j>count*(.18+.82*bloom)||count===1)continue;
   if(yarrow){
    const n=6+Math.floor(11*rand()),spread=.028+.035*rand();
    for(let k=0;k<n;k++){
     const b=a+k*2.4,R=Math.sqrt(k/n)*spread,X=x+R*Math.cos(b),Z=z+R*Math.sin(b),Y=h+.035-R*.27+.012*rand();
     stem(x,h,z,X,Y,Z);
     blossom(X,Y,Z,(.009+.009*rand())*(.74+.4*bloom),b,.72+.84*rand(),false);
    }
   }else{
    const r=(.027+rand()*.027)*(.78+.32*bloom);
    blossom(x,h,z,r,a,.28+rand()*1.05,true);
    if(rand()<.52){
     const pos=joint(.73),b=a+1.8,X=pos[0]+.06*Math.cos(b),Z=pos[2]+.06*Math.sin(b);
     stem(...pos,X,h-.04,Z);
     blossom(X,h-.04,Z,r*.61,b,.37+rand()*.84,true);
    }
   }
  }
 }
 return pts;
}

function autumnLeaves(project,ctx,m,scale,id){
 const plot=Number(id)-2;
 let seed=481+plot;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);

 function grain(x,y,z,a,size=1){
  const [u,v,k]=project(x,y,z),side=Math.max(.85,scale*k*.0025*size);
  ctx.globalAlpha=a;ctx.fillRect(u,v,side,side);
 }
 if(m>=8&&m<=10){
  for(let i=0;i<11;i++){
   const x=rand()*.68-.34,z=rand()*.46-.23,y=rand()*.24+.015;
   ctx.fillStyle=i%2?'#ab815d':'#ba9e6b';
   for(let j=0;j<48;j++){
    const v=rand()-.5;grain(x+v*.036,y+v*.019+.011*rand(),z+rand()*.012,.52);
   }
  }
 }
}
function setupSeason(host,container,record){
 // Local calendar dates, counted in UTC to avoid daylight-saving offsets.
 const saved=record?new Date(record.date):null;
 const year=(saved||new Date()).getFullYear(),first=Date.UTC(year,0,1);
 const day=(m,d)=>(Date.UTC(year,m,d)-first)/86400000;
 const last=day(11,31),initial=saved?saved.getMonth():Math.floor(seasonValue);
 const dates=sampleScanners.map((person,m)=>saved&&m===initial?saved:new Date(year,m,person[1]));
 const stops=dates.map((date,m)=>day(m,date.getDate()));
 const rail=document.createElement('div');rail.className='season-rail';
 rail.innerHTML='<input type="range" min="0" step="1" aria-label="Community scans through the year"><div class="season-dots" aria-hidden="true">'+Array(12).fill('<i></i>').join('')+'</div>';
 container.append(rail);
 const slider=rail.querySelector('input');
 slider.max=last;
 rail.querySelectorAll('i').forEach((dot,m)=>{
  dot.style.left=100*stops[m]/last+'%';
 });
 host.classList.add('season-view');
 function show(m,snap){
  if(snap)slider.value=stops[m];
  seasonValue=m;
  host.dataset.season=m;
  // The personal capture is the bare sowing site. Other months show community examples.
  host.dataset.age=saved&&!record.sample&&m===initial?0:m;
  slider.style.setProperty('--progress',100*slider.valueAsNumber/last+'%');
  slider.setAttribute('aria-valuetext',dates[m].toLocaleDateString('en-US',{dateStyle:'long'}));
  host.onSeason?.(m,dates[m],!!saved&&m===initial);
  host.redraw?.();
 }
 const monthAtThumb=()=>new Date(first+slider.valueAsNumber*86400000).getUTCMonth();
 slider.oninput=()=>show(monthAtThumb(),false);
 slider.onchange=()=>show(monthAtThumb(),true);
 slider.onkeydown=e=>{
  const step={ArrowLeft:-1,ArrowDown:-1,ArrowUp:1,ArrowRight:1}[e.key];
  if(!step)return;
  e.preventDefault();show(Math.max(0,Math.min(11,monthAtThumb()+step)),true);
 };
 show(initial,true);
 mountTerrain(host,'S10');
}

// Seasonal study of an established Fragaria vesca colony. Leaf positions
// persist across months. The monthly event schedule does not drive phenology.
function woodlandPatch(m,wild=false){
 const pts=[],tau=2*Math.PI;
 const vigor=[.66,.78,.9,1,1,.98,.91,.78,.69,.65,.68,.64][m];
 const dry=[0,0,0,0,0,.12,.45,.7,.8,.46,.08,0][m];
 let seed=97;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function point(x,h,z,c,l=1,size=1.6){pts.push([x,h,z,c[0]*l,c[1]*l,c[2]*l,size]);}
 const green=[51+dry*65,130-dry*20,69-dry*20];
 function stalk(x,y,z,X,Y,Z,arch){
  for(let j=0;j<=130;j++){
   const t=j/130;
   point(x+t*(X-x),y+t*(Y-y)+arch*Math.sin(t*Math.PI),z+t*(Z-z),[101,131,64],1,1.45);
  }
 }
 function leaf(x,y,z,a,len,slope){
  const cs=Math.cos(a),sn=Math.sin(a);
  for(let k=0;k<1050;k++){
   const t=rand(),v=rand()*2-1;
   const w=v*len*.365*Math.pow(Math.sin(Math.PI*t),.65)*(.82+t*.36)*(.94+.06*Math.cos(53*t));
   const rib=Math.abs(v)<.035||Math.abs(Math.sin(22*t-4*Math.abs(v)))<.08;
   point(x+len*t*cs-w*sn,y+len*(slope*t+.18*Math.sin(t*Math.PI))+.16*Math.abs(w),z+len*t*sn+w*cs,green,(rib?1.32:.72+.34*t+.15*v)+rand()*.12);
  }
 }
 const crowns=wild?[[.115,-.09,1,12],[-.213,.06,.68,6],[.245,.15,.42,3],[-.263,-.152,.29,2]]:[[-.105,-.065,1,10],[.197,.081,.76,7],[-.30,.135,.45,4],[.25,-.165,.33,3]];
 for(const [i,[cx,cz,s,n]] of crowns.entries()){
  seed=73+13*i;
  const size=s*vigor;
  if(i){
   const [x,z]=crowns[i===3?1:0];
   stalk(x,.022,z,cx,.022,cz,.019);
  }
  for(let j=0;j<n;j++){
   const a=2.39996*j+i*.84,reach=(.045+.115*rand())*size;
   const x=cx+Math.cos(a)*reach,z=cz+Math.sin(a)*reach,y=.04+(.07+.135*rand())*size;
   stalk(cx,.005,cz,x,y,z,.022*size);
   for(let v=-1;v<=1;v++)leaf(x,y,z,a+v*(1.04+rand()*.22),(.105+rand()*.03)*size*(v?.82:1),rand()*.65-.3);
  }
 }
 // Each inflorescence has its own timing. Blossoms turn into pendent
 // green, pale and finally red fruit, with the calyx above the berry.
 for(const [i,[x,z,h,start,r]] of [[-.19,.08,.224,2,.048],[.028,-.08,.26,2.7,.041],[.235,.17,.188,3.2,.036],[-.093,-.19,.216,3.8,.032],[.11,.115,.194,4.2,.035]].entries()){
  const age=m-start;if(age<-.55||age>2.85)continue;
  seed=390+i;
  const [cx,cz]=crowns[wild?(x<0?1:0):(i===2||i===4?1:0)],fruit=age>=1.18;
  const y=fruit?h-.053:h;
  stalk(cx,.018,cz,x,y,z,fruit?.09:.018);
  if(fruit){
   const colour=age>2?[211,53,36]:age>1.6?[230,176,107]:[161,182,84];
   for(let k=0;k<1200;k++){
    const a=rand()*tau,t=rand(),d=r*.68*Math.sin(t*Math.PI)**.58*(1.22-.57*t);
    point(x+d*Math.cos(a),y-t*r*1.69,z+d*Math.sin(a),k%34?colour:[252,202,104],.84+.19*Math.sin(a));
   }
   for(let j=0;j<5;j++)leaf(x,y,z,j*tau/5,r*.6,-.35);
  }else{
   const open=age<0?.31:1,tilt=.35+.23*i;
   for(let k=0;k<1550;k++){
    const a=rand()*tau,t=Math.sqrt(rand()),d=t*r*(.78+.22*Math.cos(5*a))*open;
    const v=d*Math.sin(a),u=d*Math.cos(a);
    const b=i*2.4+.25,q=-v*Math.cos(tilt);
    point(x+u*Math.cos(b)-q*Math.sin(b),y+v*Math.sin(tilt)+.35*t*d,z+q*Math.cos(b)+u*Math.sin(b),t<.34?[245,170,32]:[250,247,231],.9+.13*rand(),1.85);
   }
  }
 }
 return pts;
}
