// =====================================================================================
//  IDOLVERSE48: Select Bloom! — one-performance Stages and Graduation Stages: numbering, counting, where they are shown
// -------------------------------------------------------------------------------------
//  · A Special Stage with a single performance (Anniversary / Seasonal, "One performance", or a limited one that ended after one
//    show) has no Stage number, cannot be staged again and has no Revival. When it is over it leaves the Special Stage list; its
//    report stays in Stage Archive and in the profiles of the performers. s.once = 1 on its Stage.
//  · A performed Graduation Stage leaves the Theater pages. Its report opens from the member's page (profile / Former Members).
//  · Counting (thRecRef): an early Graduation Stage is the team's own Stage + farewell songs, so it counts as that Stage;
//    Graduation Stages with their own Setlist and one-performance Special Stages count together as "Special Stage".
//  · A Combined Team is a special team with its own name, numbered Stages and original songs.
// =====================================================================================
const ONC_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
function spxOnce(p){if(!p||p.fmt=='comb')return false;if(p.fmt=='ann')return true;const D=p.dur||{};return D.t=='one'||(D.t=='count'&&(D.n|0)<=1)||(p.status=='done'&&(p.done|0)<=1)}
const spxOnceId=id=>{const p=S&&S.th&&S.th.sp&&S.th.sp[id];return!!p&&spxOnce(p)};
// over: not listed among the theaters any more (its key still exists for old records)
const spxHid=key=>{const p=spxOf(key);return!!p&&p.status=='done'&&spxOnce(p)};
// which Stage a performance record counts for in statistics
function thRecRef(p){const H=S.th,sp=p.sp,own={id:p.st,nm:p.nm,k:p.k,no:p.no};
 if(p.spx||/^sx/.test(String(p.k))){const q=spxOf(p.k);if(q?spxOnce(q):p.spx&&p.spx.fmt=='ann')return{id:'SP',nm:p.nm,k:p.k};return own}
 const g=H.st[(sp&&sp.gst)||p.st],G=g&&g.gst;
 if(G){const b=G.early&&H.st[G.base];return b?{id:b.id,nm:b.name,k:b.k,no:b.no}:G.early?own:{id:'SP',nm:p.nm,k:p.k}}
 if(sp&&sp.kind=='grad'&&sp.full&&sp.g4x==null)return{id:'SP',nm:p.nm,k:p.k};return own}
// keep the records in order (new performances and old saves)
function thOnceSync(){const H=S&&S.th;if(!H||!H.st)return;const ids=new Set();
 Object.values(H.sp||{}).forEach(p=>{const key='sx'+p.id,on=spxOnce(p),L=Object.values(H.st).filter(s=>s.k==key);if(!on)return;ids.add(key);L.forEach(s=>{s.once=1;s.no=null});if(H.T[key])H.T[key].no=0});
 if(ids.size)(H.pf||[]).forEach(r=>{if(ids.has(r.k)&&r.no)r.no=null});
 Object.values(H.st).forEach(s=>{const G=s.gst;if(!G||!G.early||G.cnt||s.status!='gradone')return;const b=H.st[G.base],P=(H.pf||[]).filter(r=>r.st==s.id);if(!b||!P.length)return;G.cnt=1;
  P.forEach(r=>{b.perfs=(b.perfs|0)+1;b.att=(b.att|0)+(r.att|0);b.on=(b.on|0)+(r.online|0);b.rev=(b.rev|0)+(r.rev|0);b.lastDay=Math.max(b.lastDay??r.day,r.day)})})}
{const f=thPerform;thPerform=function(x){const r=f.apply(this,arguments);try{if(x&&x.st=='done'){const s=x.perf&&thStage((thS().pf.find(p=>p.id==x.perf)||{}).st);
  if(s&&thIsSx(s.k))thAll(s).forEach(it=>{const o=S.songs[it.song];if(o&&o.th&&!o.th.deb)o.th.deb=x.day}); // original songs of a Combined Team are released with its first performance
  thOnceSync()}}catch(e){console.error(e)}return r}}
{const f=spxActivate;spxActivate=function(id){const r0=render;let r;render=()=>{};try{r=f.apply(this,arguments);thOnceSync()}finally{render=r0}render();return r}}
{const f=spxComplete;spxComplete=function(){const r=f.apply(this,arguments);try{thOnceSync()}catch(e){console.error(e)}return r}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{(S.groups||[]).forEach(g=>gsWith(g.id,thOnceSync));if(!(S.groups||[]).length)thOnceSync()}catch(e){console.error(e)}return r}}
// ---- a one-performance Stage has no second Stage, no reuse and no Revival ------------------------------------------------------------
const oncCur=()=>{const p=spxOf(thCur());return p&&spxOnce(p)?p:null},oncNo=()=>toast(ONC_T('This Special Stage has a single performance.','สเปเชียลสเตจนี้จัดแสดงรอบเดียว'),'err');
{const f=thNewStage;thNewStage=function(){if(oncCur()&&spxStage(oncCur()))return oncNo();return f.apply(this,arguments)}}
{const f=thReuse;thReuse=function(sid){const s=thStage(sid);if(s&&s.once)return oncNo();return f.apply(this,arguments)}}
{const f=thRevival;thRevival=function(sid){const s=thStage(sid);if(s&&s.once||oncCur())return oncNo();return f.apply(this,arguments)}}
const oncDom=(h,fn)=>{const t=document.createElement('template');t.innerHTML=h;fn(t.content);const d=document.createElement('div');d.appendChild(t.content);return d.innerHTML};
{const f=V.thstage;V.thstage=function(){const h=f.apply(this,arguments);try{if(!oncCur())return h;return oncDom(h,c=>{c.querySelectorAll('.threv').forEach(e=>e.remove());c.querySelectorAll('[onclick^="thNewStage"]').forEach(e=>(e.closest('.row')||e).remove());c.querySelectorAll('[onclick^="thReuse"],[onclick^="thRevival"],[onclick^="thTransOpen"]').forEach(e=>e.remove());c.querySelectorAll('.thsc .thno').forEach(e=>e.remove())})}catch(e){console.error(e);return h}}}
{const f=V.thset;V.thset=function(){const h=f.apply(this,arguments);try{if(!oncCur())return h;return oncDom(h,c=>c.querySelectorAll('.thed .thno').forEach(e=>e.remove()))}catch(e){return h}}}
{const f=thOpenStage;thOpenStage=function(sid){const r=f.apply(this,arguments);try{const s=thStage(sid);if(s&&s.once&&ui.mod&&ui.mod.h){ui.mod.h=oncDom(ui.mod.h,c=>c.querySelectorAll('[onclick*="thReuse"],[onclick*="thRevival"]').forEach(e=>e.remove()));render()}}catch(e){}return r}}
// the Special Stage category with nothing in it shows only its list, not another team's theater
['thov','thstage','thset','thsched','thaud','thhist'].forEach(v=>{const f=V[v];if(!f)return;V[v]=function(){try{if(ui.thCat=='sp'&&ui.spxE&&!ui.orgEd&&ui.spxE===thCur())return thBar()}catch(e){}return f.apply(this,arguments)}});
// ---- Stage Archive: the finished one-performance Special Stages, without numbers --------------------------------------------------------
function oncRow(p){return`<button class="thstc" onclick="thOpenPerf('${p.id}')"><b data-notr>${esc(p.nm||'')}</b><small>${jd(p.day)} · ${(p.att|0).toLocaleString()} ${ONC_T('seats','ที่นั่ง')} · ${p.sat|0}%</small></button>`}
{const f=V.tharch;V.tharch=function(){const h=f.apply(this,arguments);try{const L=thS().pf.filter(p=>spxHid(p.k)).sort((a,b)=>a.day-b.day);return L.length?h+`<div class="c"><h3 data-notr>${ONC_T('Special Stage','สเปเชียลสเตจ')} <span class="st">${L.length}</span></h3><div class="thsth">${L.map(oncRow).join('')}</div></div>`:h}catch(e){return h}}}
// ---- Graduation Stages: not in the Theater's history; on the member's page --------------------------------------------------------------
{const f=V.thhist;V.thhist=function(){const T=thS(),all=T.pf;T.pf=all.filter(p=>!(p.sp&&p.sp.kind=='grad')&&!((T.st[p.st]||{}).gst));try{return f.apply(this,arguments)}finally{T.pf=all}}}
function oncGrad(m){if(!m||!S)return[];const out=[];const see=()=>((S.th&&S.th.pf)||[]).forEach(p=>{const g=(S.th.st||{})[(p.sp&&p.sp.gst)||p.st],G=g&&g.gst;if(!((p.sp&&p.sp.kind=='grad'&&(p.sp.mids||[]).includes(m.id))||(G&&G.mid==m.id)))return;if(!out.some(z=>z.p===p))out.push({p,gid:gsAg()})});
 try{const g=grp(m.group);if(g)gsWith(g.id,see);if(!out.length)(S.groups||[]).forEach(q=>{if(q!==g)gsWith(q.id,see)})}catch(e){see()}return out.sort((a,b)=>a.p.day-b.p.day)}
function oncOpen(gid,pid){if(gid!=null&&typeof gsWith=='function'&&gid!==gsAg()){let mod;const r0=render;render=()=>{};try{gsWith(gid,()=>{thOpenPerf(pid);mod=ui.mod})}finally{render=r0}ui.mod=mod;render();return}thOpenPerf(pid)}
function oncGradHtml(m){const L=oncGrad(m);return L.length?`<div class="c oncgr"><h3>🎓 ${ONC_T('Graduation Stage','สเตจจบการศึกษา')}</h3>${L.map(({p,gid})=>`<div class="row"><span style="flex:1;min-width:0"><b data-notr>${esc(((S.th.st||{})[(p.sp||{}).gst]||{}).name||p.nm||'')}</b> <span class="st">${jd(p.day)}</span></span><button class="b s p" onclick="oncOpen(${gid==null?'null':gid},'${p.id}')">${ONC_T('Performance report & photos','รายงานการแสดงและภาพ')}</button></div>`).join('')}</div>`:''}
{const f=ctFormerOpen;ctFormerOpen=function(id){const r=f.apply(this,arguments);try{const m=ctMem(id),x=m&&oncGradHtml(m);if(x&&ui.mod&&ui.mod.h&&!ui.mod.h.includes('oncgr')){const k=ui.mod.h.indexOf('<div class="c');ui.mod.h=k<0?ui.mod.h+x:ui.mod.h.slice(0,k)+x+ui.mod.h.slice(k);render()}}catch(e){console.error(e)}return r}}
{const f=profHtml;profHtml=function(m,cand){const h=f.apply(this,arguments);try{if(!cand&&m&&(ui.ptab||'stats')=='stats'&&m.grad)return h+oncGradHtml(m)}catch(e){console.error(e)}return h}}
// ---- Combined Team: rename the special team -------------------------------------------------------------------------------------------------
function spxRen(id){const p=spxS().sp[id],v=String((document.getElementById('spxren')||{}).value||'').trim().slice(0,40);if(!p)return;if(!v)return toast(ONC_T('Enter the special team name.','ใส่ชื่อทีมพิเศษ'),'err');if(v==p.name)return;p.name=v;toast(ONC_T(`Special team renamed: ${v}`,`เปลี่ยนชื่อทีมพิเศษเป็น ${v} แล้ว`));render()}
{const s=document.createElement('style');s.textContent='.thmpsp summary{cursor:pointer;list-style:none}.thmpsp summary::-webkit-details-marker{display:none}.thmpsp summary em::after{content:"▾";margin-left:6px;color:var(--pk);font-size:12px}.thmpsp[open] summary em::after{content:"▴"}.thmpsp>.b{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;margin:6px 0 0;min-height:42px;text-align:left;white-space:normal}.thmpsp>.b b{min-width:0;overflow-wrap:anywhere}.oncgr .row+.row{margin-top:6px}';document.head.appendChild(s)}
