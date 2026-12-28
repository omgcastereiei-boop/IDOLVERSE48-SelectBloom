// =====================================================================================
//  IDOLVERSE48: Select Bloom! — MATSURI on a day with Theater shows
// -------------------------------------------------------------------------------------
//  · A Theater show never stops a festival: its members can be chosen, and the festival can be confirmed.
//  · When the festival is confirmed, the Theater shows of every group with a participating member are cancelled on the
//    festival days (setup and removal days keep their shows), and no new show is scheduled on them.
//  · Shows that something depends on (Graduation / Birthday Stage, the first or final show of a Stage, a re-recording)
//    are not lost: they move to the nearest free day.
//  · Cancelling the festival gives the cancelled shows back when they are still ahead and the time is free.
// =====================================================================================
const mthGids=T=>{const s=new Set();(T.parts||[]).forEach(i=>{const m=get(i);if(m)s.add(+gsGid(m))});return s};
const mthDay=(T,d)=>d>=T.start&&d<T.start+T.days;
// the festival group `gid` takes part in on day d
function mthOn(gid,d){return(S&&S.mat&&S.mat.list||[]).find(T=>(matLive(T)||T.st=='done')&&mthDay(T,d)&&mthGids(T).has(+gid))||null}
function mthShows(T){if(!S||!S.th)return[];const G=mthGids(T),K=new Set(thKeysAll().filter(k=>G.has(+k.gid)).map(k=>k.key));return thS().sh.filter(x=>x.st=='sched'&&K.has(x.k)&&x.day>S.day&&mthDay(T,x.day)).sort((a,b)=>a.day-b.day||(a.sl=='a'?-1:1))}
const mthKeep=x=>{const t=S.th.T[x.k]||{},rx=t.rx||{},tr=t.trans||{};return!!(x.sp||x.pin||x.fx||x.fin||[tr.debut,tr.final,(rx.final||{}).id,(rx.first||{}).id].includes(x.id))};
// ---- members of a Theater show are free for the festival ---------------------------------------------------------------
{const f=matBusy;matBusy=function(){const g=gsCommits;gsCommits=function(){return g.apply(this,arguments).filter(c=>c.src!='th'&&c.src!='thd')};try{return f.apply(this,arguments)}finally{gsCommits=g}}}
{const f=ccConf;ccConf=function(C){if(!C||!C.mat)return f.apply(this,arguments);const g=gsCommits;gsCommits=function(){return g.apply(this,arguments).filter(c=>c.src!='th'&&c.src!='thd')};try{return f.apply(this,arguments)}finally{gsCommits=g}}}
// ---- no Theater show on a festival day -----------------------------------------------------------------------------------
{const f=thForbid;thForbid=function(d){const r=f.apply(this,arguments);if(r)return r;try{const T=mthOn(gsAg(),d);if(T)return`Matsuri “${T.name}”`}catch(e){}return r}}
// a show that must take place: the nearest free evening. A final show looks backwards first and always stays before the debut
function mthMove(x){const H=thS(),K=thKeysAll().find(k=>k.key==x.k);if(!K)return false;const t=S.th.T[x.k]||{},rx=t.rx||{},tr=t.trans||{},was=x.day,Q=new Set(thKeysAll().filter(k=>k.gid==K.gid).map(k=>k.key)),
  fin=tr.final==x.id||(rx.final||{}).id==x.id,deb=tr.debut==x.id||(rx.first||{}).id==x.id,lo=deb?Math.max(tr.debut==x.id&&tr.fday!=null?tr.fday:0,(rx.first||{}).id==x.id&&rx.final?rx.final.day:0):0,hi=fin?Math.min(tr.final==x.id&&tr.dday!=null?tr.dday:1e9,(rx.final||{}).id==x.id&&rx.first?rx.first.day:1e9):1e9,
  free=d=>d>S.day&&d>lo&&d<hi&&!thForbid(d)&&!H.sh.some(z=>z!==x&&z.st!='cancel'&&z.day==d&&z.sl=='e'&&Q.has(z.k)),D=[];
 for(let i=1;i<=90;i++)D.push(was+i);if(fin){const B=[];for(let i=1;i<=14;i++)B.push(was-i);D.unshift(...B)}
 const d=gsWith(K.gid,()=>D.find(free));if(d==null)return false;x.day=d;x.sl='e';x.ex=1;
 if(tr.debut==x.id)tr.dday=d;if(tr.final==x.id)tr.fday=d;[rx.final,rx.first].forEach(z=>{if(z&&z.id==x.id){z.day=d;z.sl='e'}});
 const s=thStage(t.active);if(s&&s.finAuto&&s.finAuto.show==x.id){s.finAuto.day=d;s.finAuto.sl='e'}
 if(x.sp){x.sp.moved=(x.sp.moved||0)+1;(x.sp.mids||[]).forEach(id=>{const m=get(id);if(m&&m.grad&&x.sp.kind=='grad'&&m.grad.target!=null&&m.grad.target<d)m.grad.target=d})}return true}
function mthApply(T){let n=0,mv=[];mthShows(T).forEach(x=>{const was=x.day;if(mthKeep(x)&&mthMove(x)){mv.push([was,x.day]);return}x.st='cancel';x.why=`Matsuri “${T.name}”`;x.ex=1;x.mat=T.id;n++});return{n,mv}}
const mthTxt=T=>{const L=mthShows(T),k=L.filter(mthKeep).length,n=L.length-k;return[n?mtT(`${n} Theater show(s) on the festival days will be cancelled.`,`รอบเธียเตอร์ในวันงาน ${n} รอบจะถูกยกเลิก`):'',k?mtT(`${k} special show(s) (Graduation, Birthday, first or final show of a Stage) will move to another day.`,`รอบพิเศษ ${k} รอบ (จบการศึกษา วันเกิด รอบแรกหรือรอบสุดท้ายของสเตจ) จะเลื่อนไปวันอื่น`):''].filter(Boolean).join(' ')};
{const f=matConfirm;matConfirm=function(T){const r=f.apply(this,arguments);if(r)try{const o=mthApply(T);
 if(o.n)matLog(T,CV_T(`${o.n} Theater show(s) on the festival days were cancelled.`,`ยกเลิกรอบเธียเตอร์ในวันงาน ${o.n} รอบ`));o.mv.forEach(([a,b])=>matLog(T,CV_T(`A special Theater show moved from ${matD(a)} to ${matD(b)}.`,`เลื่อนรอบพิเศษของเธียเตอร์จาก ${matD(a)} ไป ${matD(b)}`)))}catch(e){console.error(e)}return r}}
{const f=matCancel;matCancel=function(T){const r=f.apply(this,arguments);try{if(T.st=='cancel')mthBack(T)}catch(e){console.error(e)}return r}}
function mthBack(T){const H=thS();H.sh.filter(x=>x.mat==T.id).forEach(x=>{delete x.mat;const K=thKeysAll().find(k=>k.key==x.k);if(x.st!='cancel'||x.day<=S.day||!K)return;gsWith(K.gid,()=>{if(thSlotErr(x.k,x.day,x.sl,false))return;x.st='sched';delete x.why;delete x.ex})})}
// ---- screens ---------------------------------------------------------------------------------------------------------------
{const f=mtCal;mtCal=function(T){let h=f.apply(this,arguments);try{const t=T.st=='plan'?mthTxt(T):'';if(t)h=h.replace('<div class="mt-cn">',()=>`<p class="dto-wn">${mtE(t)}</p><div class="mt-cn">`)}catch(e){console.error(e)}return h}}
{const f=matConfAsk;matConfAsk=function(){const a=ask,T=matCur();let t='';try{t=mthTxt(T)}catch(e){}if(!t)return f.apply(this,arguments);ask=function(q,...z){return a.call(this,q+'\n\n'+t,...z)};try{return f.apply(this,arguments)}finally{ask=a}}}
