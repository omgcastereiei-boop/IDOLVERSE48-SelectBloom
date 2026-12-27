// Safety net for Safari: a member picture that still ends up with no width gets the size it was drawn for
function ptsFix(){try{const L=[];document.querySelectorAll('svg[data-ms]:not([data-msf])').forEach(e=>{if(+e.dataset.ms>0&&e.parentElement&&e.getBoundingClientRect().width<8&&e.parentElement.getClientRects().length&&getComputedStyle(e).display!='none')L.push(e)});L.forEach(e=>{e.dataset.msf=1;e.style.width=e.dataset.ms+'px';e.style.height='auto';e.style.flex='none'});return L.length}catch(e){return 0}}
let PTS_Q=0;function ptsSoon(){if(PTS_Q)return;PTS_Q=1;requestAnimationFrame(()=>{PTS_Q=0;ptsFix()})}
{const f=render;render=function(){const r=f.apply(this,arguments);ptsSoon();return r}}
document.addEventListener('toggle',ptsSoon,true);
