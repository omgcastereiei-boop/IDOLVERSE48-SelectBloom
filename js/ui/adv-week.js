// =====================================================================================
//  IDOLVERSE48: Select Bloom! — "+7" no longer freezes the page
// -------------------------------------------------------------------------------------
//  The seven days were calculated in one go: on a phone with a long game the page stood still for many seconds and Android
//  offered to close it ("Page isn't responding"). The days are now calculated one by one with a pause between them, so the
//  browser stays alive and the player sees the day count. Then adv() runs as always: its loop takes the days that are
//  already played instead of playing them again, so every result window, stop rule and autosave works as before.
// =====================================================================================
let ADW=null; // {run:1 while days are played, left: days adv() still has to take over, k: what the days collected, D: stop-rule state}
const ADW_K={get:()=>({r:ui.newRes,h:ui.hsDone,s:ui.rsDone,p:ui.plRel,z:ui.nzNew,g:GMD_Q}),set:k=>{ui.newRes=k.r;ui.hsDone=k.h;ui.rsDone=k.s;ui.plRel=k.p;ui.nzNew=k.z;GMD_Q=k.g}};
{const f=render;render=function(){if(ADW&&ADW.run)return;return f.apply(this,arguments)}}
{const f=tick;tick=function(){const A=ADW;if(!A||A.run)return f.apply(this,arguments);if(A.left>0){if(A.k){ADW_K.set(A.k);A.k=null}A.left--;return}return f.apply(this,arguments)}}
{const f=dcnBegin;dcnBegin=function(n){if(ADW&&!ADW.run){DCN=ADW.D;return}return f.apply(this,arguments)}}
{const f=dcnStop;dcnStop=function(){if(ADW&&!ADW.run)return ADW.left<=0;return f.apply(this,arguments)}}
function advWeek(n,done){const s=S,el=document.getElementById('jmpnow7')||document.querySelector('#advload .advlbox span'),t0=el?el.textContent:'';let i=0;
 ui.newRes=[];ui.hsDone=null;ui.rsDone=[];ui.plRel=null;ui.nzNew=[];GMD_Q=[];dcnBegin(n);const A=ADW={run:1,left:0,k:null,D:DCN};
 const step=()=>{let stop=0;MAF_IN++;SV_ADV++;ui.advBusy=1;try{tick();i++;if(i<n)stop=dcnStop()}catch(e){console.error('week',e);stop=1}finally{MAF_IN--;SV_ADV--;ui.advBusy=0}
  if(S===s&&i<n&&!stop){if(el)el.textContent=JMP_T(`Day ${i} of ${n}`,`วันที่ ${i} จาก ${n}`);return setTimeout(step,16)}
  try{if(S===s){A.k=ADW_K.get();A.left=i;A.run=0;adv(n)}}catch(e){console.error(e)}finally{ADW=null;done()}}; // the restore point was just written: let the page breathe before the first day
 setTimeout(step,30)}
