// =====================================================================================
//  Go back in time
// -------------------------------------------------------------------------------------
//  · Before the days move (Next day, +7, Go to a date) the whole game is kept as a restore point; a long jump also keeps
//    the first day of each month. A point is the packed save (svPack), compressed outside the main thread, in IndexedDB.
//  · Kept per game (S.tmid): the 14 newest days, then one point per month for a year. Other games on this device keep a
//    few of their own. At most TMB_CAP bytes in total. Without IndexedDB, 3 points stay in memory until the page closes.
//  · Going back first keeps "now" as one special point, so going back can be undone. Points after the chosen day are
//    removed: they belong to days that will be played differently.
// =====================================================================================
const TMB_CAP=120e6,TMB={ix:null,mem:new Map(),q:Promise.resolve(),n:0,busy:0};
const tmbId=()=>S.tmid||(S.tmid='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,7));
async function tmbIx(){if(TMB.ix)return TMB.ix;for(let k=0;!SV.ready&&k<100;k++)await new Promise(r=>setTimeout(r,200));let L=[];try{L=JSON.parse(await svGet('tmbix')||'[]')}catch(e){}if(!TMB.ix)TMB.ix=Array.isArray(L)?L:[];return TMB.ix}
async function tmbZip(j){if(typeof CompressionStream!='function')return j;try{return await new Response(new Blob([j]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()}catch(e){return j}}
async function tmbUnzip(v){if(typeof v=='string')return v;return await new Response(new Blob([v]).stream().pipeThrough(new DecompressionStream('gzip'))).text()}
const tmbMon=x=>{const t=dayDate(x.day);return t.getFullYear()*12+t.getMonth()};
async function tmbDrop(L){for(const x of L){const i=TMB.ix.indexOf(x);if(i>=0)TMB.ix.splice(i,1);TMB.mem.delete(x.id);await svDel('tmb:'+x.id)}}
function tmbOld(gid){const L=TMB.ix,by={},out=[];L.forEach(x=>(by[x.g]=by[x.g]||[]).push(x));const other=Object.keys(by).filter(g=>g!=gid).sort((a,b)=>Math.max(...by[b].map(x=>x.ts))-Math.max(...by[a].map(x=>x.ts)));
 other.forEach((g,i)=>by[g].sort((a,b)=>b.ts-a.ts).forEach((x,j)=>{if(i>1||j>2)out.push(x)}));
 const M=new Map();(by[gid]||[]).filter(x=>x.why!='fwd').sort((a,b)=>b.day-a.day).forEach((x,i)=>{if(i<14)return;const k=tmbMon(x),p=M.get(k);if(p){out.push(p);M.set(k,x)}else if(M.size<12)M.set(k,x);else out.push(x)});
 let sum=0;const keep=L.filter(x=>!out.includes(x));keep.forEach(x=>sum+=x.sz);const mine=keep.filter(x=>x.g==gid).sort((a,b)=>a.ts-b.ts),R=[...keep.filter(x=>x.g!=gid).sort((a,b)=>a.ts-b.ts),...mine.slice(0,-3)];while(sum>TMB_CAP&&R.length){const x=R.shift();out.push(x);sum-=x.sz}
 return out}
// keep the current day; the text is made at once (the game may change right after), the rest runs in the background
function tmbTake(why){if(!S||!svValid(S)||!S.members.length||TMB.n>3)return Promise.resolve(null);let j,x;
 try{try{if(RCCV)rcCvExit(0)}catch(e){}const g=tmbId();j=svPack(S);x={id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),g,day:S.day,ts:Date.now(),why,co:S.co||'',money:S.money,fans:Math.round(+S.fans||0),mem:S.members.length}}catch(e){console.error('restore point',e);return Promise.resolve(null)}
 TMB.n++;return TMB.q=TMB.q.then(async()=>{try{const L=await tmbIx(),z=await tmbZip(j);j=null;x.sz=typeof z=='string'?z.length*2:z.byteLength;
   const same=L.filter(y=>y.g==x.g&&(why=='fwd'?y.why=='fwd':y.why!='fwd'&&y.day==x.day));
   let ok=await svPut('tmb:'+x.id,z);if(!ok&&SV.db){await tmbDrop(L.filter(y=>y.g!=x.g||y.why!='fwd').sort((a,b)=>a.ts-b.ts).slice(0,Math.max(3,L.length>>1)));ok=await svPut('tmb:'+x.id,z)}
   if(!ok){TMB.mem.set(x.id,z);while(TMB.mem.size>3){const k=TMB.mem.keys().next().value;TMB.mem.delete(k);const i=L.findIndex(y=>y.id==k);if(i>=0)L.splice(i,1)}}
   L.push(x);await tmbDrop(same);await tmbDrop(tmbOld(x.g));await svPut('tmbix',JSON.stringify(L.filter(y=>!TMB.mem.has(y.id))));return x}catch(e){console.error('restore point',e);return null}finally{TMB.n--}})}
// ---- going back ---------------------------------------------------------------------------------------------------------------
function tmbReset(){ui.mod=null;ui.modNext=null;['geN','wlN','ssvN','blN','gePopQ','orgPop','nzNew'].forEach(k=>{if(ui[k])ui[k]=[]});['es','scz','czE','thk','ths','gec','plRel','mchPop','nvBlPop','jmpR','jmp','asid','au'].forEach(k=>{if(ui[k]!=null)ui[k]=null});
 const z=fn=>{try{fn()}catch(e){}};z(()=>{CTQ=[]});z(()=>{SE_Q=[]});z(()=>{GMD_Q=[]});z(()=>{CV_RK={d:-1,L:null}});z(()=>{RG_C=null});z(()=>{FBC={s:null,v:-1,val:null}});z(()=>{ADVL_FC=null});z(()=>{ADVL_GEN++});z(()=>{SO.raw=null;SO.val=null});z(()=>{MB.stack=[];MB.from=null;MB.last=null});z(()=>nvCmPopClose());z(()=>nvBlClose());z(()=>{clearTimeout(SVP.tm);SVP.tm=null;SVP.dirty=false;clearTimeout(SV.t);clearTimeout(SVA_T)})}
async function tmbGo(id){if(!S||TMB.busy||ADVL_ON||JMP)return;TMB.busy=1;ADVL_ON=1;let el=document.getElementById('advload');if(!el){el=document.createElement('div');el.id='advload';el.setAttribute('data-notr','1');document.body.appendChild(el)}
 el.innerHTML=`<div class="advlbox" role="status"><div class="advlspin"></div><b>${JMP_T('Going back in time…','กำลังย้อนเวลา…')}</b></div>`;el.className='on';let msg=null,err=0;
 try{await new Promise(r=>setTimeout(r,60));await TMB.q;const L=await tmbIx(),x=L.find(y=>y.id==id);const v=x&&(TMB.mem.get(id)||await svGet('tmb:'+id)),s=v&&svParse(await tmbUnzip(v));
  if(!s)throw new Error(JMP_T('this restore point could not be read','อ่านจุดย้อนนี้ไม่ได้'));
  const now=await tmbTake('fwd');if(!now)throw new Error(JMP_T('today could not be kept, so nothing was changed','เก็บวันปัจจุบันไว้ไม่ได้ จึงยังไม่ได้ย้อน'));
  s.tmid=x.g;S=s;try{migrate()}catch(e){console.error('migrate',e)}tmbReset();view='dash';ui.t=false;try{ui.g=S.groups[0].id}catch(e){}
  await tmbDrop(L.filter(y=>y.g==x.g&&y.id!=now.id&&(x.why=='fwd'?y.id==x.id:y.day>x.day)));await svPut('tmbix',JSON.stringify(L.filter(y=>!TMB.mem.has(y.id))));
  SVP.now=1;try{save()}finally{SVP.now=0}msg=JMP_T(`Back on ${jmpFmt(S.day)}.`,`กลับมาที่วันที่ ${jmpFmt(S.day)} แล้ว`)}
 catch(e){console.error('go back',e);err=1;msg=JMP_T('Could not go back: ','ย้อนเวลาไม่สำเร็จ: ')+(e&&e.message||e)}
 finally{TMB.busy=0;ADVL_ON=0;el.className='';setTimeout(()=>{if(!ADVL_ON)el.innerHTML=''},250)}
 render();if(msg)toast(msg,err?'err':undefined)}
function tmbAsk(id){const x=(TMB.ix||[]).find(y=>y.id==id);if(!x)return;const t=jmpFmt(x.day);ask(x.why=='fwd'?JMP_T(`Return to ${t}, where you were before going back?`,`กลับไปวันที่ ${t} ก่อนที่จะย้อนเวลา?`):JMP_T(`Go back to ${t}? Everything that happened after that day is undone. You can return to today once from the same menu.`,`ย้อนกลับไปวันที่ ${t}? ทุกอย่างที่เกิดหลังจากวันนั้นจะถูกยกเลิก ถ้าเปลี่ยนใจ กลับมาวันนี้ได้จากเมนูเดียวกัน`),()=>tmbGo(id),x.why=='fwd'?JMP_T('Return','กลับไป'):JMP_T('Go back','ย้อนเวลา'))}
// ---- window ---------------------------------------------------------------------------------------------------------------------
function tmbHtml(){const L=(TMB.ix||[]).filter(x=>x.g==S.tmid),F=L.find(x=>x.why=='fwd'),P=L.filter(x=>x.why!='fwd'&&x.day<=S.day).sort((a,b)=>b.day-a.day);
 const row=x=>{const n=S.day-x.day;return`<button class="tmbi ${x.why=='fwd'?'fwd':''}" onclick="tmbAsk('${x.id}')"><span><b>${jmpFmt(x.day)}</b><small>${x.why=='fwd'?JMP_T('Where you were before going back','วันที่อยู่ก่อนย้อนเวลา'):n?JMP_T(`${n.toLocaleString()} day(s) ago`,`${n.toLocaleString()} วันก่อน`):JMP_T('Earlier today','วันนี้ ก่อนหน้านี้')}</small></span><span class="tmbr"><small>${yen(x.money)}</small><small>${JMP_T('Fans','แฟนคลับ')} ${x.fans.toLocaleString()}</small></span><i>↶</i></button>`};
 return`<div data-notr><h2 class="ht">${JMP_T('Go back in time','ย้อนเวลา')}</h2><p class="st">${JMP_T('Today','วันนี้')}: <b>${jmpFmt(S.day)}</b></p>${F?`<h3>${JMP_T('Undo going back','ยกเลิกการย้อน')}</h3>${row(F)}`:''}
 ${P.length?`<h3>${JMP_T('Choose a day','เลือกวันที่จะย้อนไป')}</h3><div class="tmbl">${P.map(row).join('')}</div>`:emptyBox(JMP_T('No restore points yet. One is kept each time you press Next day, +7 or Go to a date.','ยังไม่มีจุดย้อน เกมจะเก็บให้ทุกครั้งที่กดวันถัดไป, +7 หรือไปยังวันที่'))}
 <p class="st">${JMP_T('The newest 14 days are kept, then one per month for a year. Days played again can turn out differently. Restore points stay in this browser and are not part of an exported save.','เก็บ 14 วันล่าสุดที่กดข้าม และเดือนละหนึ่งจุดย้อนหลังหนึ่งปี เล่นวันเดิมซ้ำผลอาจไม่เหมือนเดิม จุดย้อนอยู่ในเบราว์เซอร์นี้เท่านั้น ไม่ติดไปกับไฟล์เซฟที่ส่งออก')}</p></div>`}
async function tmbOpen(){if(!S||TMB.busy||ADVL_ON||JMP)return;await TMB.q;await tmbIx();try{nvCmPopClose()}catch(e){}ui.mod={t:'html',tmb:1,h:tmbHtml()};render()}
{const f=chrome;chrome=function(){let h=f.apply(this,arguments);try{const l=JMP_T('Go back in time','ย้อนเวลา');const a=`data-notr onclick="tmbOpen()" title="${l}" aria-label="${l}"`,i='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5v5h5"/><path d="M4.6 10A8 8 0 1 1 4 14"/><path d="M12 8.5V13l3 1.8"/></svg>';
  // phones: a chip in the second row; wide screens: a round button before Next day
  h=h.replace('<div class="hud">',`<div class="hud"><button class="hp tmbbtn tmbs" ${a}>${i}<b>${JMP_T('Back','ย้อน')}</b></button>`).replace(/(<button class="b p nd" onclick="advUI\(1\)">)/,`<button class="b s tmbbtn tmbw" ${a}>${i}</button>$1`)}catch(e){}return h}}
{const f=V.manage;V.manage=function(){return f.apply(this,arguments).replace('<button class="b" onclick="uiLoad()">',`<button class="b" data-notr onclick="tmbOpen()">↶ ${JMP_T('Go back in time','ย้อนเวลา')}</button><button class="b" onclick="uiLoad()">`)}}
tmbIx();
