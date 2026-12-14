// Keep the demo at native layout size so rotating the tablet preserves the scene.
const stageEl=document.getElementById('stage');
function fitPhone(){
 const scale=Math.min((stageEl.clientWidth-30)/393,(stageEl.clientHeight-40)/852,1.35);
 stageEl.style.setProperty('--fit',Math.max(.1,scale));
}
fitPhone();
new ResizeObserver(fitPhone).observe(stageEl);
const expand=document.getElementById('expand');
document.querySelector('#nav .wordmark').append(expand);
expand.hidden=!document.fullscreenEnabled;
expand.onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else await document.documentElement.requestFullscreen();
 }catch{expand.hidden=true;}
};
document.addEventListener('fullscreenchange',()=>{
 expand.setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen');
 expand.querySelector('path').setAttribute('d',document.fullscreenElement?
 'M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6':'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6');
});
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.target.closest('#phone'))return;
 const dir={ArrowRight:1,ArrowLeft:-1}[e.key];
 if(!dir)return;
 const next=screens[screens.findIndex(s=>s.id===current)+dir];
 if(next){e.preventDefault();go(next.id);}
});
