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
 const {form:id,tint}=planting(site,month);
 const petals=tint.slice(1).match(/../g).map(n=>parseInt(n,16));
 const december=month===11;
 let seed=Number(id)*193;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const pts=[],berry=id==='02',yarrow=id==='03',tau=Math.PI*2;
 const cycle=(peak)=>.5+.5*Math.cos((month-peak)*tau/12);
 const bloom=december?1:cycle(berry?3:yarrow?5:4),dry=cycle(8)**3;
 const green=berry?[72,151,79]:yarrow?[137,184,148]:[105,156,68];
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
 function blossom(x,y,z,r,orange){
  for(let i=0;i<(orange?660:280);i++){
   const a=rand()*tau,d=Math.sqrt(rand()),k=d*r*(.84+.16*Math.cos(5*a));
   const c=d<.28?[255,181,45]:petals.map(v=>v*(.83+.19*d));
   dot(x+k*Math.cos(a),y+k*Math.sin(a)*.88+k*d*.23,z-k*Math.sin(a)*.46,c,1.55,.86+rand()*.19);
  }
 }
 const beds=berry?[[-.28,.03,.2],[.08,-.17,.24],[.19,.17,.15]]:yarrow?[[-.24,-.09,.37],[.19,.045,.31],[.28,-.16,.22]]:[[.05,-.14,.38],[-.27,.04,.23],[.23,.10,.27]];
 for(const [cx,cz,height] of beds){
  for(let j=0;j<(berry?10:7);j++){
   const a=j*2.4,dx=Math.cos(a),dz=Math.sin(a),x=cx+.083*dx,z=cz+.083*dz;
   const h=height*(.61+rand()*.39)*(.91+.1*bloom);
   stem(cx,-.025,cz,x,h,z,.005);
   if(berry){
    for(let i=-1;i<=1;i++)blade(x,h,z,a+i*.98,.083,.031,.032);
    if(j%3===0&&(!december||j===0)){
     const fruit=cycle(5.5),r=.018+.019*fruit;
     stem(x,h,z,x,h-.028,z+.04);
     for(let k=0;k<440;k++){
      const t=rand(),b=rand()*tau,R=r*Math.sin(Math.PI*t)**.65*(1.12-.52*t);
      dot(x+R*Math.cos(b),h-.025-t*r*1.9,z+.04+R*Math.sin(b),k%17?[250,50,38]:[255,214,94],1.65);
     }
    }else if(j<=2+6*bloom)blossom(x,h+.043,z,december?.038:.026,false);
   }else{
    for(let k=1;k<=5;k++){
     const t=k*.15,A=a+2.4*k,u=cx+(x-cx)*t,v=cz+(z-cz)*t;
     if(yarrow){
      for(let q=0;q<6;q++)for(const sign of [-1,1])
       blade(u+.011*q*Math.cos(A),h*t+.007*q,v+.011*q*Math.sin(A),A+sign*.64,.035-q*.003,.005,.016);
     }else blade(u,h*t,v,A,.074,.017,.04);
    }
    if(j>1+5*bloom)continue;
    if(yarrow){
     for(let k=0;k<13;k++){
      const b=k*2.4,R=Math.sqrt(k)*.013,X=x+R*Math.cos(b),Z=z+R*Math.sin(b),Y=h+.04-R*.26+rand()*.008;
      stem(x,h-.013,z,X,Y,Z);
      blossom(X,Y,Z,.009+bloom*(december?.008:.005),false);
     }
    }else blossom(x,h,z,.038+bloom*(december?.017:.014),true);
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
function woodlandPatch(m){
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
 const crowns=[[-.105,-.065,1,10],[.197,.081,.76,7],[-.30,.135,.45,4],[.25,-.165,.33,3]];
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
  const [cx,cz]=crowns[i===2||i===4?1:0],fruit=age>=1.18;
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
    point(x+u,y+v*Math.sin(tilt)+.26*t*d,z-v*Math.cos(tilt),t<.34?[245,170,32]:[250,247,231],.9+.13*rand(),1.85);
   }
  }
 }
 return pts;
}
