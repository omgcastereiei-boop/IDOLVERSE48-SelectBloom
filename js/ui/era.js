// =====================================================================================
//  Era Archive — play for decades: the detail of an old era moves to a separate file
// -------------------------------------------------------------------------------------
//  Management › Save & Load › Era Archive. The player picks how old an era must be (5 / 10 / 20 years). The game writes
//  an era file (downloaded, and also kept in the browser) with the DETAIL of finished things older than that:
//   · Concerts: setlists, costumes, stage pictures and per-song performance tables (the report, money, attendance,
//     Prestige and Concert Legacy stay in the save).
//   · Singles: launch-event / handshake / roadshow records of the promotion (title, sales, chart, covers, costumes,
//     discography and statistics stay).
//   · Calendar events, roadshow history and External Event bookings of that era (Music Programs stay).
//   · Theater Stages retired in that era: only the debut pictures. Setlists, Units, formations and EVERY member costume
//     stay, so a retired Stage can still be revived exactly as before.
//  Nothing else changes (members, songs, stages, elections, awards, legacy, finance). An era can be restored at any time
//  from the file or from the copy kept in the browser: everything goes back where it was.
//  Retired Stages also share identical costume designs in memory (they are read-only; a revival copies them), which keeps
//  memory low without changing any data.
// =====================================================================================
const ERA_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const ERA_RES=['day','phys','onl','sold','revP','revO','cap','eff','mistakes','priceR','growth'];
function eraS(){if(!Array.isArray(S.era))S.era=[];return S.era}
const eraEach=fn=>{(S.groups||[{id:null}]).forEach(g=>{if(g.id!=null&&typeof gsWith=='function')gsWith(g.id,()=>fn(g.id));else fn(null)})};
const eraSz=x=>{try{return JSON.stringify(x).length}catch(e){return 0}};
// collect (and, when apply, remove) the detail of everything finished before day `cut`
function eraCollect(cut,apply){const D={cc:{},sg:{},st:{},cal:{},rs:{},xe:[]},N={cc:0,sg:0,st:0,cal:0,rs:0,xe:0};let B=0;
 // concerts (global)
 try{(ccS().list||[]).forEach(C=>{if(C.status!='done'||C.era||(C.done||C.start||0)>=cut)return;const pfRes={};C.pf.forEach(p=>{if(p.res&&typeof p.res=='object')pfRes[p.id]=p.res});
   const d={sets:C.sets,snap:C.snap,log:C.log,res:pfRes};B+=eraSz(d);D.cc[C.id]=d;N.cc++;
   if(apply){try{if(!C.prest&&typeof cvPrestige=='function')C.prest=cvPrestige(C);if(!C.att&&typeof cvTix=='function'){const T=cvTix(C);C.att={tickets:T.tickets,unique:T.unique,repeat:T.repeat,cap:T.cap,wait:T.wait}}}catch(e){}C.sets={};C.snap={};C.log=[];C.pf.forEach(p=>{if(p.res){const r={};ERA_RES.forEach(k=>{if(p.res[k]!=null)r[k]=p.res[k]});r.era=1;p.res=r}});C.era=1}})}catch(e){console.error('era cc',e)}
 // per group: singles, calendar, roadshow history
 eraEach(gid=>{const k=String(gid);
  (S.singles||[]).forEach(x=>{const day=x.relDay!=null?x.relDay:x.day;if(x.era||day==null||day>=cut||!(x.promo||x.repLog))return;const d={promo:x.promo,repLog:x.repLog};B+=eraSz(d);(D.sg[k]=D.sg[k]||{})[x.rid]=d;N.sg++;if(apply){delete x.promo;delete x.repLog;x.era=1}});
  if(Array.isArray(S.cal)){const out=S.cal.filter(e=>e&&e.done&&e.day!=null&&e.day<cut);if(out.length){D.cal[k]=out;N.cal+=out.length;B+=eraSz(out);if(apply)S.cal=S.cal.filter(e=>!out.includes(e))}}
  const H=S.rs&&S.rs.hist;if(H&&typeof H=='object')Object.keys(H).forEach(loc=>{const L=H[loc];if(!Array.isArray(L))return;const out=L.filter(r=>r&&r.day!=null&&r.day<cut);if(!out.length)return;(D.rs[k]=D.rs[k]||{})[loc]=out;N.rs+=out.length;B+=eraSz(out);if(apply)H[loc]=L.filter(r=>!out.includes(r))});
  const T=S.th;if(T&&T.st)Object.values(T.st).forEach(s=>{if(!s||s.status!='retired'||!s.debutPics)return;const last=(T.pf||[]).filter(p=>p.st==s.id).reduce((a,p)=>Math.max(a,p.day||0),s.created||0);if(last>=cut)return;(D.st[k]=D.st[k]||{})[s.id]={debutPics:s.debutPics};N.st++;B+=eraSz(s.debutPics);if(apply)delete s.debutPics})});
 // External Events (global; Music Programs stay)
 try{const X=S.xe;if(X&&Array.isArray(X.list)){const out=X.list.filter(r=>r&&!(r.ch=='mp'||r.cat=='mp')&&['done','cancelled','expired','declined'].includes(r.status)&&(r.end!=null?r.end:r.day)<cut);D.xe=out;N.xe=out.length;B+=eraSz(out);if(apply)X.list=X.list.filter(r=>!out.includes(r))}}catch(e){console.error('era xe',e)}
 return{D,N,B}}
function eraCutOf(y){return S.day-Math.round(y*365.25)}
function eraMake(){const y=+(ui.eraY||10),cut=eraCutOf(y);if(cut<=0)return toast(ERA_T('Nothing is that old yet.','ยังไม่มีข้อมูลเก่าขนาดนั้น'),'err');const P=eraCollect(cut,false);const tot=Object.values(P.N).reduce((a,b)=>a+b,0);if(!tot)return toast(ERA_T('Nothing to archive for this era.','ไม่มีข้อมูลยุคนี้ให้เก็บ'),'err');
 ask(ERA_T(`Move the detail of everything finished before ${jd(cut)} (${(P.B/1e6).toFixed(1)} MB) to an era file? The file is downloaded and also kept in this browser; you can restore it any time.`,`ย้ายรายละเอียดของทุกอย่างที่จบก่อน ${jd(cut)} (${(P.B/1e6).toFixed(1)} MB) ไปไว้ในไฟล์ยุค? ไฟล์จะถูกดาวน์โหลดและเก็บสำรองไว้ในเบราว์เซอร์ด้วย กู้คืนได้ทุกเมื่อ`),async()=>{
  const id='era'+Date.now().toString(36),R=eraCollect(cut,true);const file={iv48era:1,id,co:S.co,cut,y,made:S.day,N:R.N,D:R.D};const raw=JSON.stringify(file);
  let kept=false;try{kept=await svPut('era_'+id,raw)}catch(e){}eraS().push({id,cut,y,made:S.day,N:R.N,mb:+(raw.length/1e6).toFixed(2),kept:!!kept});
  try{svDl(raw,`IDOLVERSE48_${(S.co||'save').replace(/[^\w-]+/g,'_')}_era_to_${new Date(2026,3,1+cut).getFullYear()}.json`)}catch(e){}
  try{SVP.now=1;save()}finally{SVP.now=0}toast(ERA_T('Era archived. The save is smaller now.','เก็บยุคเรียบร้อย เซฟเล็กลงแล้ว'));render()},ERA_T('Archive era','เก็บยุค'))}
// put an era file back into the save
function eraApply(file){if(!file||!file.iv48era||!file.D)return toast(ERA_T('That is not an era file.','ไฟล์นี้ไม่ใช่ไฟล์ยุค'),'err');const D=file.D;let n=0;
 Object.entries(D.cc||{}).forEach(([id,d])=>{const C=ccGet(id);if(!C)return;C.sets=d.sets||{};C.snap=d.snap||{};C.log=d.log||[];C.pf.forEach(p=>{if(d.res&&d.res[p.id])p.res=d.res[p.id]});delete C.era;n++});
 eraEach(gid=>{const k=String(gid);Object.entries((D.sg||{})[k]||{}).forEach(([rid,d])=>{const x=(S.singles||[]).find(z=>z.rid==rid);if(!x)return;if(d.promo)x.promo=d.promo;if(d.repLog)x.repLog=d.repLog;delete x.era;n++});
  const cal=(D.cal||{})[k];if(Array.isArray(cal)&&Array.isArray(S.cal)){const have=new Set(S.cal.map(e=>e.id));cal.forEach(e=>{if(!have.has(e.id)){S.cal.push(e);n++}});S.cal.sort((a,b)=>(a.day||0)-(b.day||0))}
  const rs=(D.rs||{})[k];if(rs&&S.rs){S.rs.hist=S.rs.hist||{};Object.entries(rs).forEach(([loc,L])=>{const cur=S.rs.hist[loc]||[],have=new Set(cur.map(r=>r.id));S.rs.hist[loc]=[...L.filter(r=>!have.has(r.id)),...cur].sort((a,b)=>(a.day||0)-(b.day||0));n+=L.length})}
  const st=(D.st||{})[k];if(st&&S.th&&S.th.st)Object.entries(st).forEach(([sid,d])=>{const s=S.th.st[sid];if(s&&d.debutPics&&!s.debutPics){s.debutPics=d.debutPics;n++}})});
 if(Array.isArray(D.xe)&&S.xe){const have=new Set(S.xe.list.map(r=>r.id));D.xe.forEach(r=>{if(!have.has(r.id)){S.xe.list.push(r);n++}});S.xe.list.sort((a,b)=>(a.day||0)-(b.day||0))}
 S.era=eraS().filter(e=>e.id!=file.id);try{SVP.now=1;save()}finally{SVP.now=0}toast(ERA_T(`Era restored (${n} record(s)).`,`กู้คืนยุคแล้ว (${n} รายการ)`));render()}
async function eraRestoreKept(id){let raw=null;try{raw=await svGet('era_'+id)}catch(e){}if(!raw)return toast(ERA_T('The browser copy is not available here. Use the era file.','ไม่มีสำเนาในเบราว์เซอร์นี้ ใช้ไฟล์ยุคแทน'),'err');
 ask(ERA_T('Restore this era into the save?','กู้คืนยุคนี้กลับเข้าเซฟ?'),()=>{try{eraApply(JSON.parse(raw))}catch(e){toast('Restore failed: '+e.message,'err')}},ERA_T('Restore','กู้คืน'))}
async function eraDlKept(id){let raw=null;try{raw=await svGet('era_'+id)}catch(e){}if(!raw)return toast(ERA_T('The browser copy is not available here.','ไม่มีสำเนาในเบราว์เซอร์นี้'),'err');svDl(raw,`IDOLVERSE48_${(S.co||'save').replace(/[^\w-]+/g,'_')}_${id}.json`)}
function eraImport(inp){const f=inp.files&&inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{let o=null;try{o=JSON.parse(String(r.result||'').replace(/^﻿/,''))}catch(e){}inp.value='';
  if(!o||!o.iv48era)return toast(ERA_T('That is not an era file.','ไฟล์นี้ไม่ใช่ไฟล์ยุค'),'err');ask(ERA_T(`Restore the era up to ${jd(o.cut)}${o.co&&o.co!=S.co?` (made by “${esc(o.co)}”)`:''} into this save?`,`กู้คืนยุคถึง ${jd(o.cut)}${o.co&&o.co!=S.co?` (จากเซฟ “${esc(o.co)}”)`:''} เข้าเซฟนี้?`),()=>eraApply(o),ERA_T('Restore','กู้คืน'))};r.readAsText(f)}
let ERA_SZ={};
function eraCard(){if(!S)return'';const y=+(ui.eraY||10),cut=eraCutOf(y),P=cut>0?eraCollect(cut,false):{N:{},B:0},sz=(typeof SVP!='undefined'&&SVP.sz)||(ERA_SZ.d===S.day&&ERA_SZ.s===S?ERA_SZ.v:(ERA_SZ={d:S.day,s:S,v:(()=>{try{return svPack(S).length}catch(e){return 0}})()}).v),E=eraS();
 const cnt=N=>[['cc',ERA_T('concerts','คอนเสิร์ต')],['sg',ERA_T('singles','ซิงเกิล')],['cal',ERA_T('calendar events','กิจกรรมในปฏิทิน')],['rs',ERA_T('roadshows','โรดโชว์')],['xe',ERA_T('external events','งานนอก')],['st',ERA_T('retired Stages (pictures)','สเตจที่ปลดแล้ว (รูป)')]].filter(([k])=>N[k]).map(([k,l])=>`${N[k]} ${l}`).join(' · ')||ERA_T('nothing yet','ยังไม่มี');
 return`<div class="c era"><h3>${ERA_T('Era Archive','เก็บยุคเก่า')}</h3><p class="st">${ERA_T('For very long play: the detail of an old era (concert setlists and pictures, promotion records, old calendar, roadshow and event bookings) moves to a separate file, and the save stays small. Members, songs, Stages, elections, awards, legacy, finance and statistics stay in the save. Retired Stages keep their setlists, Units, formations and costumes, so they can still be revived. An era can be restored any time.','สำหรับเล่นยาวมาก ๆ: รายละเอียดของยุคเก่า (เซ็ตลิสต์และรูปคอนเสิร์ต บันทึกโปรโมต ปฏิทิน โรดโชว์ และงานนอกเก่า) ย้ายไปไว้ในไฟล์แยก เซฟจะเล็กลง เมมเบอร์ เพลง สเตจ เลือกตั้ง รางวัล ประวัติวง การเงิน และสถิติยังอยู่ในเซฟ สเตจที่ปลดแล้วยังเก็บเซ็ตลิสต์ ยูนิต ฟอร์เมชัน และชุดครบ จึงยัง revival ได้เหมือนเดิม กู้คืนยุคได้ทุกเมื่อ')}</p>
 <div class="row"><span class="st">${ERA_T('Save size','ขนาดเซฟ')}: <b>${sz?(sz/1e6).toFixed(1)+' MB':'—'}</b></span><label class="st">${ERA_T('Archive what finished more than','เก็บสิ่งที่จบไปแล้วเกิน')} <select onchange="ui.eraY=+this.value;render()">${[5,10,20].map(v=>`<option value="${v}" ${v==y?'selected':''}>${v} ${ERA_T('years ago','ปี')}</option>`).join('')}</select></label></div>
 <p class="st">${cut>0?ERA_T(`Before ${jd(cut)}: ${cnt(P.N)} — about ${(P.B/1e6).toFixed(1)} MB.`,`ก่อน ${jd(cut)}: ${cnt(P.N)} — ประมาณ ${(P.B/1e6).toFixed(1)} MB`):ERA_T('The game has not run that long yet.','เกมยังเดินไม่ถึงช่วงนั้น')}</p>
 <div class="row"><button class="b p" ${P.B>0?'':'disabled'} onclick="eraMake()">${ERA_T('Archive this era','เก็บยุคนี้')}</button><label class="b s">${ERA_T('Restore from an era file','กู้คืนจากไฟล์ยุค')}<input type="file" accept="application/json,.json,text/plain,.txt" style="display:none" onchange="eraImport(this)"></label></div>
 ${E.length?`<table class="cctab"><tr><th>${ERA_T('Era','ยุค')}</th><th>${ERA_T('Contents','เนื้อหา')}</th><th></th></tr>${E.map(e=>`<tr><td>${ERA_T('until','ถึง')} ${jd(e.cut)}<br><small class="st">${ERA_T('archived','เก็บเมื่อ')} ${jd(e.made)} · ${e.mb} MB</small></td><td>${cnt(e.N||{})}</td><td><button class="b s" onclick="eraDlKept('${e.id}')">${ERA_T('Download','ดาวน์โหลด')}</button> <button class="b s" onclick="eraRestoreKept('${e.id}')">${ERA_T('Restore','กู้คืน')}</button></td></tr>`).join('')}</table>`:''}</div>`}
{const f=V.manage;V.manage=function(){return f.apply(this,arguments)+eraCard()}}
// archived concert reports: a short note instead of the per-song tables
{const f=ccRepHtml;ccRepHtml=function(C,p){if(C&&C.era&&p&&p.res&&p.res.era)return`<div class="c"><h3>${ERA_T('Performance','รอบการแสดง')} ${p.no}</h3><p class="st">${ERA_T(`${(p.res.phys||0).toLocaleString()} in the venue · ${(p.res.onl||0).toLocaleString()} online. The setlist and per-song detail of this concert are in an era file (Management › Save & Load › Era Archive).`,`ผู้ชมในฮอลล์ ${(p.res.phys||0).toLocaleString()} · ออนไลน์ ${(p.res.onl||0).toLocaleString()} เซ็ตลิสต์และรายละเอียดรายเพลงของคอนเสิร์ตนี้อยู่ในไฟล์ยุค (การจัดการ › บันทึก/โหลด › เก็บยุคเก่า)`)}</p></div>`;return f.apply(this,arguments)}}
// retired Stages: identical costume designs share one object in memory (read-only; revival and copies clone them)
function eraShareRetired(){try{const T=S.th;if(!T||!T.st)return 0;const M=new Map();let n=0;Object.values(T.st).forEach(s=>{if(!s||(s.status!='retired'&&s.status!='archived'))return;[...(s.items||[]),...((s.enc&&s.enc.items)||[])].forEach(it=>{const mem=it&&it.cdz&&it.cdz.mem;if(!mem)return;Object.values(mem).forEach(z=>{const p=z&&z.own&&z.own.p;if(!p||typeof p!='object')return;const k=JSON.stringify(p),o=M.get(k);if(o&&o!==p){z.own.p=o;n++}else if(!o)M.set(k,p)})})});return n}catch(e){console.error('eraShare',e);return 0}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S)eraShareRetired()}catch(e){}return r}}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{if(dt().getDate()==1)eraShareRetired()}catch(e){}return r}}
