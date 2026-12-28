// =====================================================================================
//  IDOLVERSE48: Select Bloom! — lineups with their own Units, positions and Centers; Combined Teams work like a team
// -------------------------------------------------------------------------------------
//  · Every lineup of a Stage (s.lus[]) has its own set-up L.cfg = {units, center, center2, cmode, fmode, gform, it:{item: {pt, unit,
//    form, fo, center, center2}}}. Until the player edits it (L.own) it follows the main lineup: absent members' places go to the
//    members who are only in this lineup. Songs, order, MC and costumes are shared by every lineup.
//  · The set-up is put on the Stage only while one of its shows is checked / performed (tluWith) or edited (tluIn), then taken off.
//  · Weekday rules: s.luf = {'5e': lineup id, '1e': ''} — the lineup of every show on that weekday and time. A show whose lineup was
//    chosen by hand (x.lum) keeps it. Lineup rotation (s.luRot) and weekday rules exclude each other.
//  · A Combined Team starts like a normal team: the player chooses the date of the first show (T.trans); the Stage is "waiting" until
//    then, debuts on that day, and its shows come from the Schedule page. Old saves: a Combined Team that was already "active"
//    without any performance goes back to waiting, with its earliest booked show as the first one.
// =====================================================================================
const TLU_T=(en,th)=>typeof UIP!='undefined'&&UIP.lang=='th'?th:en;
const TLU_COL=['#e0569b','#3f7fd6','#2f9e78','#c77a16','#8b5bd6','#c23b3b','#2391a8','#7a7f2a'];
const tluMain=s=>(s&&s.luMain)||TLU_T('Main lineup','ไลน์อัปหลัก');
// the lineups of a Stage, main first: [{id, name, n (number), c (colour), L}]
const tluAll=s=>[{id:'',name:tluMain(s),n:1,c:TLU_COL[0],L:null},...thLus(s).map((L,i)=>({id:L.id,name:L.name,n:i+2,c:TLU_COL[(i+1)%TLU_COL.length],L}))];
const tluItems=s=>[...s.items,...thEncO(s).items].filter(i=>i.k=='song');
const TLU_K=['units','center','center2','cmode','fmode','gform'],TLU_IK=['pt','unit','form','fo','center','center2'];
const tluKeep=s=>({k:TLU_K.map(k=>s[k]),lineup:s.lineup,ed:s.cfgEd,q:s.cfgQ,it:new Map(tluItems(s).map(i=>[i.id,TLU_IK.map(k=>i[k])]))});
const tluSet=(o,k,v)=>{if(v===undefined)delete o[k];else o[k]=v};
function tluPutBack(s,b){TLU_K.forEach((k,i)=>tluSet(s,k,b.k[i]));tluSet(s,'lineup',b.lineup);tluSet(s,'cfgEd',b.ed);tluSet(s,'cfgQ',b.q);tluItems(s).forEach(i=>{const v=b.it.get(i.id);if(v)TLU_IK.forEach((k,n)=>tluSet(i,k,v[n]))})}
function tluPut(s,L){const c=L.cfg;s.lineup=L.ids;delete s.cfgEd;delete s.cfgQ;if(!c)return;TLU_K.forEach(k=>tluSet(s,k,c[k]));tluItems(s).forEach(i=>{const v=c.it[i.id];if(v)TLU_IK.forEach(k=>tluSet(i,k,v[k]))})}
const tluTake=s=>({...Object.fromEntries(TLU_K.map(k=>[k,s[k]])),it:Object.fromEntries(tluItems(s).map(i=>[i.id,Object.fromEntries(TLU_IK.filter(k=>i[k]!==undefined).map(k=>[k,i[k]]))]))});
let TLU_CUR=null; // the lineup that is on a Stage right now: {s, L}
function tluWith(s,L,fn){if(TLU_CUR&&TLU_CUR.s===s&&TLU_CUR.L===L)return fn();const p=TLU_CUR,b=tluKeep(s);tluPut(s,L);TLU_CUR={s,L};try{return fn()}finally{tluPutBack(s,b);TLU_CUR=p}}

// ---- a lineup without its own set-up: the main one, with the places of absent members given to the others ----------------------------
function tluDerive(s,L){const P=thPool(s.k),in0=new Set(L.ids),B=thBase(s).map(m=>m.id),bs=new Set(B),pop=id=>(get(id)||{}).pop||0,lu=P.filter(m=>in0.has(m.id)).map(m=>m.id),ls=new Set(lu);
 const fr=[...new Set([s.center,s.center2,...((s.gform&&s.gform.o)||[]),...B].filter(id=>id!=null&&bs.has(id)))],out=fr.filter(id=>!ls.has(id)),inn=lu.filter(id=>!bs.has(id)).sort((a,b)=>pop(b)-pop(a)||a-b),M=new Map();out.forEach((id,i)=>{if(inn[i]!=null)M.set(id,inn[i])});
 const mp=id=>id==null?null:ls.has(id)?id:M.get(id)??null,list=o=>[...new Set((o||[]).map(mp).filter(x=>x!=null))],form=f=>f?{...f,o:list(f.o),...(f.rows?{rows:f.rows.slice()}:{})}:f;
 const best=lu.slice().sort((a,b)=>pop(b)-pop(a)||a-b),use=new Map(lu.map(id=>[id,0])),units=thUnits(s).map(u=>{const ids=list(u.ids);ids.forEach(id=>use.set(id,(use.get(id)|0)+1));return{...u,ids}});
 thUnits(s).forEach((u,i)=>{const n=Math.min(lu.length,u.ids.filter(id=>P.some(m=>m.id==id)).length),t=units[i].ids;while(t.length<n){const id=best.filter(x=>!t.includes(x)).sort((a,b)=>use.get(a)-use.get(b))[0];if(id==null)break;t.push(id);use.set(id,use.get(id)+1)}});
 const c=mp(s.center)??best[0]??null,c2=mp(s.center2);
 return{units,center:c,center2:c2!=null&&c2!=c?c2:null,cmode:s.cmode,fmode:s.fmode,gform:form(s.gform)||{o:[],fr:0},it:Object.fromEntries(tluItems(s).map(i=>{const v={};if(i.pt!==undefined)v.pt=i.pt;if(i.unit!==undefined)v.unit=i.unit;if(i.fo!==undefined)v.fo=i.fo;if(i.form!==undefined)v.form=form(i.form);
  if(i.center!==undefined)v.center=mp(i.center);if(i.center2!==undefined)v.center2=mp(i.center2);return[i.id,v]}))}}
// an edited set-up: songs added later follow the main lineup, members who left the lineup lose their Center
function tluTidy(s,L){const c=L.cfg,ls=new Set(L.ids),I=tluItems(s),D=[];I.forEach(i=>{if(!c.it[i.id])D.push(i)});
 if(D.length){const d=tluDerive(s,L);D.forEach(i=>{const v=c.it[i.id]=d.it[i.id];if(v.pt=='unit'&&v.unit&&!c.units.some(u=>u.id==v.unit)){const u=d.units.find(z=>z.id==v.unit);if(u)c.units.push(u)}})}
 const ok=new Set(I.map(i=>i.id));Object.keys(c.it).forEach(k=>{if(!ok.has(k))delete c.it[k];else{const v=c.it[k];if(v.center!=null&&!ls.has(v.center))v.center=null;if(v.center2!=null&&!ls.has(v.center2))v.center2=null}});
 if(c.center!=null&&!ls.has(c.center))c.center=null;if(c.center2!=null&&!ls.has(c.center2))c.center2=null;
 if(c.center==null&&c.cmode=='setlist'){const m=thPool(s.k).filter(x=>ls.has(x.id)).sort((a,b)=>b.pop-a.pop||a.id-b.id)[0];if(m)c.center=m.id}}
function tluSync(only){if(TLU_CUR||!S||!S.th||!S.th.st)return;Object.values(S.th.st).forEach(s=>{if(only&&s!==only||!thLus(s).length||s.status=='retired'||s.status=='archived')return;try{if(!thK(s.k))return;
  // the main set-up in use now, not an unsaved draft of the running Stage
  const go0=()=>thLus(s).forEach(L=>{if(!L.own||!L.cfg){delete L.own;L.cfg=tluDerive(s,L)}else tluTidy(s,L)});const go=()=>{go0();tluCzMap(s)};if(s.cfgEd&&thCfgDirty(s)){const b=tluKeep(s);thCfgApply(s,s.cfgEd.base);try{go()}finally{tluPutBack(s,b)}}else go()}catch(e){console.error('lineup',e)}})}

// ---- costumes: every lineup wears the costumes of the main lineup ----------------------------------------------------------------------------
// A member without a costume of her own in a song wears the one of the main-lineup member at the same position (looked up, not copied:
// changing it changes every lineup). A costume saved for her is her own and is never replaced.
const TLU_CZ=new WeakMap(); // item → {any: Map(member → main member), [lineup id]: Map}
const tluOwn=(it,mid)=>{const z=it.cdz&&it.cdz.mem&&it.cdz.mem[mid];return!!(z&&z.ok&&z.own&&z.own.p)};
function tluCzMap(s){const I=tluItems(s),base=new Set(thBase(s).map(m=>m.id)),src=I.map(it=>thForm(s,it).o.filter(id=>tluOwn(it,id))),R=I.map(()=>({any:new Map()}));
 thLus(s).forEach(L=>thWithLu0(s,L,()=>I.forEach((it,i)=>{const A=src[i],M=R[i][L.id]=new Map();if(A.length)thForm(s,it).o.forEach((id,k)=>{const o=A[k%A.length];M.set(id,o);if(!base.has(id)&&!R[i].any.has(id))R[i].any.set(id,o)})})));I.forEach((it,i)=>TLU_CZ.set(it,R[i]))}
const thWithLu0=(s,L,fn)=>{const p=SPX_LU;SPX_LU={sid:s.id,ids:new Set(L.ids)};try{return tluWith(s,L,fn)}finally{SPX_LU=p}};
{const f=thCzOf;thCzOf=function(it,mid){const p=f.apply(this,arguments);if(p||!it)return p;const R=TLU_CZ.get(it),M=R&&(TLU_CUR?R[TLU_CUR.L.id]:R.any),o=M&&M.get(+mid);return(o!=null&&f.call(this,it,o))||(TLU_CUR&&TLU_CUR.L?thCzAny(it):null)}}

// ---- editing a lineup with the normal Units and Formation tabs ---------------------------------------------------------------------------
const tluEdL=()=>{const c=ui&&ui.tlu;if(!c||!S||!S.th)return null;if(view=='thset'){if(!['mem','form','cz'].includes(ui.thst))return null}else if(view!='thcz')return null;const s=thStage(c.sid);if(!s)return null;
 if(view=='thset'?ui.ths!=c.sid:!ui.thcz||ui.thcz.sid!=c.sid)return null;const L=thLus(s).find(l=>l.id==c.id);return L?{s,L}:null};
function tluIn(fn,edit){const E=TLU_CUR?null:tluEdL();if(!E)return fn();const{s,L}=E;if(!L.cfg)L.cfg=tluDerive(s,L);E.main=thBase(s).map(m=>m.id);const b=tluKeep(s);tluPut(s,L);const j0=edit?JSON.stringify(tluTake(s)):'';TLU_CUR=E;const R=render;let ask=0;if(edit)render=function(){ask=1};
 try{return fn()}finally{render=R;if(edit){L.cfg=tluTake(s);L.ids=(Array.isArray(s.lineup)?s.lineup:thPool(s.k).map(m=>m.id)).slice();if(JSON.stringify(L.cfg)!=j0)L.own=1}tluPutBack(s,b);TLU_CUR=null;if(edit){tluSync(s);if(ask)render()}}}
['thset','thcz'].forEach(v=>{const f=V[v];if(f)V[v]=function(){return tluIn(()=>f.apply(this,arguments))}});
if(typeof thCzCtx=='function'){const f=thCzCtx;thCzCtx=function(){return tluIn(()=>f.apply(this,arguments))}}
{const f=thCzLoad;thCzLoad=function(){return tluIn(()=>f.apply(this,arguments))}}
// opening the dressing page looks up the song's performers once: those of the lineup being edited
let TLU_OPEN=0;{const f=thMem;thMem=function(){if(!TLU_OPEN)return f.apply(this,arguments);TLU_OPEN=0;return tluIn(()=>f.apply(this,arguments))}}
{const f=thCzOpen;thCzOpen=function(){TLU_OPEN=1;try{return f.apply(this,arguments)}finally{TLU_OPEN=0}}}
{const f=V.thcz;V.thcz=function(){const h=f.apply(this,arguments);if(tluEdL())tluHook(h);return h}}
{const f=thUnitRefresh;thUnitRefresh=function(){return tluIn(()=>f.apply(this,arguments))}}
{const f=ask;ask=function(m,fn,...a){if(TLU_CUR&&typeof fn=='function'){const g=fn;fn=function(){return tluIn(()=>g.apply(this,arguments),1)}}return f.call(this,m,fn,...a)}}
// every edit of the Units and Formation tabs goes to the lineup on screen: the functions their buttons use are found in the page itself
const TLU_SKIP=/^(tlu|thTrans|thCz(Open|Back|Mem$|Load|Ctx|Of|Any)|thThumb|thOpen|thPics|thBar|thCur|thStage|thSched)|^(goView|render|ask|cfOk|toast|nav|day|esc|get|view)/,TLU_DONE=new Set();
function tluHook(h){for(const m of String(h||'').matchAll(/\son[a-z]+="([^"]*)"/g))for(const n of m[1].matchAll(/(^|[^.\w$])((?:th|tb|tco|tcp|cs)[A-Z][A-Za-z0-9_]*)\(/g)){const k=n[2];if(TLU_DONE.has(k)||TLU_SKIP.test(k))continue;TLU_DONE.add(k);const f=window[k];if(typeof f!='function')continue;window[k]=function(){const a=arguments,t=this;return TLU_CUR?f.apply(t,a):tluIn(()=>{const r=f.apply(t,a);if(ui.mod&&ui.mod.t=='html')tluHook(ui.mod.h);return r},1)}}}
const tluInfo=s=>{const L=tluAll(s);return id=>L.filter(l=>(l.L?l.L.ids:tluBaseIds(s)).includes(id))};
// members of the main lineup, also while another one is on the Stage
function tluBaseIds(s){if(TLU_CUR&&TLU_CUR.s===s)return TLU_CUR.main||[];return thBase(s).map(m=>m.id)}
const tluDot=l=>`<i class="tlun" style="--lc:${l.c}">${l.n}</i>`,tluTags=(L,x)=>L.filter(l=>l.id!==x).map(l=>`<span class="tlut" style="--lc:${l.c}" title="${esc(l.name)}">${esc(l.name)}</span>`).join('');
function tluPick(sid,id){const s=thStage(sid);if(!s)return;ui.tlu=id?{sid,id}:null;ui.ths=sid;ui.thsi=null;ui.thsw=null;ui.mod=null;if(!['mem','form'].includes(ui.thst)&&!(ui.thst=='cz'&&view=='thset'))ui.thst='mem';if(view=='thset')render();else goView('thset')}
function tluEdit(sid,id,tab){ui.thst=tab||'form';const s=thStage(sid);if(s){ui.thk=s.k;ui.thCat=spxCatOf(s.k)}tluPick(sid,id)}
function tluReset(sid,id){const s=thStage(sid),L=s&&thLus(s).find(l=>l.id==id);if(!L)return;ask(TLU_T(`Copy Units, positions and Centers of “${tluMain(s)}” to “${L.name}” again? Its own changes are lost.`,`คัดลอกยูนิต ตำแหน่ง และเซ็นเตอร์จาก “${tluMain(s)}” มาที่ “${L.name}” ใหม่? การแก้ไขของไลน์อัปนี้จะหายไป`),()=>{delete L.own;delete L.cfg;tluSync(s);render()},TLU_T('Copy again','คัดลอกใหม่'))}
function tluBar(s){const L=tluAll(s),tab=ui.thst||'songs';if(L.length<2||!['mem','form','cz'].includes(tab))return'';const c=ui.tlu&&ui.tlu.sid==s.id?ui.tlu.id:'',cur=L.find(l=>l.id==c)||L[0];
 return`<div class="c tlubar" data-notr><b>${TLU_T('Lineup being edited','กำลังแก้ไลน์อัป')}</b><div class="tlubs">${L.map(l=>`<button class="${l===cur?'on':''}" style="--lc:${l.c}" onclick="tluPick('${s.id}','${l.id}')">${tluDot(l)}<span>${esc(l.name)}</span></button>`).join('')}</div>
  <p class="st">${cur.L?TLU_T(`Members, Units, positions and Centers here belong only to “${cur.name}”. Songs are shared, and costumes follow the main lineup (each member's can be changed).`,`เมมเบอร์ ยูนิต ตำแหน่ง และเซ็นเตอร์ในหน้านี้เป็นของ “${esc(cur.name)}” เท่านั้น ส่วนเพลงใช้ร่วมกัน และชุดเหมือนไลน์อัปหลักอัตโนมัติ (แก้ชุดรายคนได้)`):TLU_T('This is the main lineup. Choose another one to edit its own Units, positions and Centers.','นี่คือไลน์อัปหลัก แตะไลน์อัปอื่นเพื่อแก้ยูนิต ตำแหน่ง และเซ็นเตอร์ของไลน์อัปนั้น')}</p>${cur.L&&cur.L.own?`<button class="b s" onclick="tluReset('${s.id}','${cur.id}')">${TLU_T('Copy from the main lineup again','คัดลอกจากไลน์อัปหลักใหม่')}</button>`:''}</div>`}
{const f=V.thset;V.thset=function(){const E=tluEdL();let h=f.apply(this,arguments);try{const s=thEd();if(!s||!thLus(s).length)return h;
  const bar=tluBar(s);if(bar){const i=h.indexOf('<div class="c thed">'),j=i<0?-1:h.indexOf('</div></div>',h.indexOf('<div class="row thtabs">',i));h=j<0?h+bar:h.slice(0,j+12)+bar+h.slice(j+12)}
  if(ui.thst=='mem'||ui.thst=='form'||ui.thst=='cz'){const I=tluInfo(s),cur=E?E.L.id:'';h=h.replace(/(onclick="thLuTog\((\d+)\)"[\s\S]*?<b>[^<]*<\/b>)/g,(a,b,id)=>{const t=tluTags(I(+id),cur);return t?`${b}<span class="tluts" data-notr>${t}</span>`:a});
   if(E){const d=document.createElement('template');d.innerHTML=h;d.content.querySelectorAll('.thcfg').forEach(e=>e.remove());const o=document.createElement('div');o.appendChild(d.content);h=o.innerHTML}tluHook(h)}}catch(e){console.error(e)}return h}}

// ---- the lineup card: name, members, buttons of every lineup -------------------------------------------------------------------------------
function tluRen(sid,id,v){const s=thStage(sid);if(!s)return;v=String(v||'').replace(/[<>]/g,'').trim().slice(0,30);if(id){const L=thLus(s).find(l=>l.id==id);if(L&&v)L.name=v}else if(v)s.luMain=v;else delete s.luMain;if(v)toast(TLU_T(`Lineup name: ${v}`,`ตั้งชื่อไลน์อัป: ${v}`));render()}
const tluDays=(s,id)=>Object.keys(s.luf||{}).filter(k=>s.luf[k]===id&&tluSlotOn(s,k)).sort((a,b)=>(+a[0]+6)%7-(+b[0]+6)%7).map(tluSlotN);
function tluFaces(ids,c,U){return`<div class="tluf">${ids.map(get).filter(Boolean).map(m=>`<span class="${m.id===c?'cen':''}">${ptc(m,38)}<small>${esc(String(m.name).split(' ')[0])}</small>${m.id===c?`<em>${TLU_T('Center','เซ็นเตอร์')}</em>`:''}</span>`).join('')}</div>`}
{spxLuCard=function(s,canEdit){tluSync(s);const A=tluAll(s),nx=l=>thShowsOf(s.k).filter(x=>x.st=='sched'&&(x.lu||'')==l.id&&(thStageFor(thOf(s.k),x)||{}).id==s.id).sort((a,b)=>spxShowKey(a)-spxShowKey(b)),dis=canEdit?'':'disabled';
 const one=l=>{const ids=l.L?l.L.ids:thBase(s).map(m=>m.id),c=l.L?(l.L.cfg||{}).center:s.center,N=A.length>1?nx(l):[],D=s.luRot?[]:tluDays(s,l.id),un=l.L?(l.L.cfg||{}).units||[]:thUnits(s);
  return`<section class="tluc" style="--lc:${l.c}"><div class="tluh">${tluDot(l)}<input value="${esc(l.name)}" maxlength="30" aria-label="${TLU_T('Lineup name','ชื่อไลน์อัป')}" ${dis} onchange="tluRen('${s.id}','${l.id}',this.value)"><b>${ids.length} ${TLU_T('member(s)','คน')}</b></div>
   ${ids.length?tluFaces(ids,c):`<p class="thwarn st">${TLU_T('Nobody is in this lineup yet.','ยังไม่มีเมมเบอร์ในไลน์อัปนี้')}</p>`}
   ${un.length?`<p class="st">${TLU_T('Units','ยูนิต')}: ${un.map(u=>`${esc(u.name)} (${u.ids.map(id=>esc(String((get(id)||{}).name||'').split(' ')[0])).filter(Boolean).join(', ')||'—'})`).join(' · ')}</p>`:''}
   ${D.length||N.length?`<p class="st">${D.length?`${TLU_T('Every','แสดงทุก')} <b>${D.join(', ')}</b>`:''}${D.length&&N.length?' · ':''}${N.length?`${TLU_T('next show','รอบถัดไป')} <b>${esc(tnvTr(jd(N[0].day)))}</b> · ${N.length} ${TLU_T('booked','รอบที่จัดไว้')}`:''}</p>`:''}
   ${canEdit?`<div class="row"><button class="b s" onclick="${l.L?`spxLuEdit('${s.id}','${l.id}')`:`tluEdit('${s.id}','','mem')`}">${TLU_T('Members','เลือกเมมเบอร์')}</button><button class="b s" onclick="tluEdit('${s.id}','${l.id}','mem')">${TLU_T('Units','ยูนิต')}</button><button class="b s" onclick="tluEdit('${s.id}','${l.id}','form')">${TLU_T('Positions & Centers','ตำแหน่งเต้นและเซ็นเตอร์')}</button></div>`:''}</section>`};
 return`<div class="c spxlu" data-notr><div class="row"><h3>${TLU_T('Lineups','ไลน์อัป')}</h3><span style="flex:1"></span>${canEdit?`<button class="b s p" onclick="spxLuNew('${s.id}')">＋ ${TLU_T('New lineup','ไลน์อัปใหม่')}</button>`:''}</div>${canEdit?`<p class="st">${TLU_T('Tap a name to change it.','แตะที่ชื่อเพื่อตั้งชื่อเอง')}</p>`:''}${A.map(one).join('')}
 ${A.length>1?`<label class="tlurot"><input type="checkbox" ${s.luRot?'checked':''} ${dis} onchange="spxLuRotTog('${s.id}',this.checked)"><span><b>${TLU_T('Take turns automatically','วนไลน์อัปอัตโนมัติ')}</b><small>${A.map(l=>esc(l.name)).join(' → ')} → … ${TLU_T('(instead of choosing a lineup for each weekday)','(แทนการกำหนดไลน์อัปตามวัน)')}</small></span></label>`:''}</div>`}}
{const f=spxLuNew;spxLuNew=function(sid){const s=thStage(sid);if(!s)return;f.apply(this,arguments);tluSync(s);if(ui.mod)ui.mod.h=spxLuHtml();render()}}
{const f=spxLuRotTog;spxLuRotTog=function(sid,on){const s=thStage(sid);const r=f.apply(this,arguments);if(s&&!s.luRot){thShowsOf(s.k).forEach(x=>{if(x.st=='sched')tluRule(x)});render()}return r}}

// ---- choosing the members: the tapped card changes in place, the window stays where it is --------------------------------------------------
spxLuHtml=function(){const[s,L]=spxLuCur();if(!L)return'';const A=tluAll(s),me=A.find(l=>l.id==L.id),P=thPool(s.k),on=new Set(L.ids),I=tluInfo(s),free=P.filter(m=>!I(m.id).length).length;
 return`<div data-notr class="tluw"><h2 class="ht">${TLU_T('Members of the lineup','เลือกเมมเบอร์ในไลน์อัป')}</h2><label class="tlunm" style="--lc:${me.c}"><span>${TLU_T('Lineup name','ชื่อไลน์อัป')}</span><input value="${esc(L.name)}" maxlength="30" onchange="spxLuRen(this.value)"></label>
 <div class="row"><b id="tlucnt">${L.ids.length} ${TLU_T('member(s)','คน')}</b><button class="b s" onclick="spxLuSet('all')">${TLU_T('Everyone','ทุกคน')}</button><button class="b s" onclick="spxLuSet('free')">${TLU_T('Only members in no other lineup','เฉพาะคนที่ยังไม่อยู่ไลน์อัปอื่น')}</button><button class="b s" onclick="spxLuSet('main')">${TLU_T('Same as the main lineup','เหมือนไลน์อัปหลัก')}</button><button class="b s" onclick="spxLuSet('none')">${TLU_T('Clear','ล้าง')}</button></div>
 <p class="st">${TLU_T('The coloured labels show the lineups a member is already in.','ป้ายสีบอกว่าเมมเบอร์อยู่ในไลน์อัปไหนแล้ว')}${free?` ${TLU_T(`${free} member(s) are in no lineup.`,`ยังไม่อยู่ไลน์อัปไหน ${free} คน`)}`:''}</p>
 <div class="g msel">${P.map(m=>`<button class="c m ${on.has(m.id)?'msel-on':''}" onclick="spxLuTog(${m.id})">${on.has(m.id)?'<i class="mselck">✔</i>':''}${ptc(m,44)}<div class="st"><b>${esc(m.name)}</b><br><small>${esc(m.status=='trainee'?TL():teamLbl(m))}</small><span class="tluts">${tluTags(I(m.id),L.id)||`<span class="tlut no">${TLU_T('no other lineup','ไม่อยู่ไลน์อัปอื่น')}</span>`}</span></div></button>`).join('')}</div>
 <div class="row"><button class="b p" onclick="ui.mod=null;render()">${TLU_T('Done','เสร็จ')}</button><button class="b" onclick="ui.mod=null;tluEdit('${s.id}','${L.id}','form')">${TLU_T('Positions & Centers','ตำแหน่งเต้นและเซ็นเตอร์')}</button><button class="b" onclick="spxLuDel()">${TLU_T('Delete lineup','ลบไลน์อัป')}</button></div></div>`};
spxLuTog=function(mid){const[s,L]=spxLuCur();if(!L)return;const i=L.ids.indexOf(mid);if(i>=0)L.ids.splice(i,1);else L.ids.push(mid);ui.mod.h=spxLuHtml();const on=i<0,b=document.querySelector(`.tluw .msel [onclick="spxLuTog(${mid})"]`),n=document.getElementById('tlucnt');if(!b||!n)return render();
 b.classList.toggle('msel-on',on);const ck=b.querySelector('.mselck');if(on&&!ck)b.insertAdjacentHTML('afterbegin','<i class="mselck">✔</i>');if(!on&&ck)ck.remove();n.textContent=`${L.ids.length} ${TLU_T('member(s)','คน')}`};
{const f=spxLuSet;spxLuSet=function(k){if(k!='free')return f.apply(this,arguments);const[s,L]=spxLuCur();if(!L)return;const I=tluInfo(s);L.ids=thPool(s.k).filter(m=>!I(m.id).some(l=>l.id!==L.id)).map(m=>m.id);ui.mod.h=spxLuHtml();render()}}

// ---- which lineup performs on which weekday ------------------------------------------------------------------------------------------------
const TLU_DN=[['Sunday','อาทิตย์'],['Monday','จันทร์'],['Tuesday','อังคาร'],['Wednesday','พุธ'],['Thursday','พฤหัสบดี'],['Friday','ศุกร์'],['Saturday','เสาร์']];
const tluSlotN=k=>{const d=+k[0];return`${TLU_T(TLU_DN[d][0],'วัน'+TLU_DN[d][1])}${d==0||d==6?` (${k[1]=='a'?TLU_T('afternoon','บ่าย'):TLU_T('evening','เย็น')})`:''}`};
const tluSlotOn=(s,k)=>{const sc=thOf(s.k).sched;return sc.mode!='fixed'||(sc.fixed||[]).includes(k)};
// the Stage whose lineups the theater uses now: the running one, the one waiting for its first show, or the newest draft
function tluStage(key){const T=thOf(key);return thStage(T.active)||(T.trans&&thStage(T.trans.stage))||thStages(key).filter(s=>s.status=='draft'&&!s.gst).sort((a,b)=>(a.created||0)-(b.created||0))[0]||(thIsSx(key)?spxStage(spxOf(key)):null)}
function tluRule(x){if(!x||x.st!='sched'||x.lum)return;let s;try{s=thStageFor(thOf(x.k),x)||tluStage(x.k)}catch(e){}if(!s||s.luRot||!thLus(s).length||!s.luf)return;const v=s.luf[dowOf(x.day)+x.sl];if(v===undefined)return;if(v&&thLus(s).some(l=>l.id==v))x.lu=v;else delete x.lu}
function tluDay(sid,k,v){const s=thStage(sid);if(!s)return;s.luf=s.luf||{};s.luf[k]=v;if(s.luRot){s.luRot=false;toast(TLU_T('Automatic turns are off: each weekday has its lineup now.','ปิดการวนอัตโนมัติแล้ว ใช้ไลน์อัปตามวันแทน'))}
 thShowsOf(s.k).forEach(x=>{if(x.st=='sched'&&dowOf(x.day)+x.sl==k){delete x.lum;tluRule(x)}});render()}
const tluSel=(s,v,on,lab)=>`<select aria-label="${lab||TLU_T('Lineup','ไลน์อัป')}" onchange="${on}">${tluAll(s).map(l=>`<option value="${l.id}" ${l.id==(v||'')?'selected':''}>${l.n}. ${esc(l.name)}</option>`).join('')}</select>`;
const tluNo=(s,id)=>(tluAll(s).find(l=>l.id==(id||''))||tluAll(s)[0]);
function tluDayCard(key){const s=tluStage(key);if(!s||!(thIsSx(key)||thIsGa(key)))return'';const A=tluAll(s);
 if(A.length<2)return`<div class="c" data-notr><h3>${TLU_T('Lineup of each day','ไลน์อัปของแต่ละวัน')}</h3><p class="st">${TLU_T('This Stage has one lineup. Add another one to give each weekday its own lineup.','สเตจนี้มีไลน์อัปเดียว เพิ่มอีกไลน์อัปเพื่อกำหนดว่าแต่ละวันให้ไลน์อัปไหนแสดง')}</p><button class="b s p" onclick="goView('thov')">${TLU_T('Add a lineup','เพิ่มไลน์อัป')}</button></div>`;
 const ord=thAllSlots.slice().sort((a,b)=>(+a[0]+6)%7-(+b[0]+6)%7||(a[1]=='a'?-1:1)),fx=thOf(key).sched.mode=='fixed',K=ord.filter(k=>tluSlotOn(s,k));
 return`<div class="c tlud" data-notr><h3>${TLU_T('Lineup of each day','ไลน์อัปของแต่ละวัน')}</h3>${s.luRot?`<p class="st">${TLU_T('Lineups take turns automatically now. Choose a lineup below to use weekdays instead.','ตอนนี้วนไลน์อัปอัตโนมัติอยู่ เลือกไลน์อัปด้านล่างเพื่อเปลี่ยนเป็นกำหนดตามวัน')}</p>`:''}
 ${K.length?`<div class="tludl">${K.map(k=>{const v=(s.luf||{})[k]||'';return`<label style="--lc:${tluNo(s,v).c}"><b>${tluSlotN(k)}</b>${tluSel(s,v,`tluDay('${s.id}','${k}',this.value)`,tluSlotN(k))}</label>`}).join('')}</div>`:`<p class="st">${fx?TLU_T('Choose the weekdays above first.','เลือกวันแสดงประจำด้านบนก่อน'):''}</p>`}
 <p class="tlulg">${A.map(l=>`<span>${tluDot(l)} ${esc(l.name)}</span>`).join('')}</p><p class="st">${TLU_T('The numbers in the calendar are the lineups. One show can still use another lineup: change it in the list below.','ตัวเลขในตารางคือไลน์อัปที่แสดง ถ้าอยากเปลี่ยนเฉพาะรอบเดียว เปลี่ยนได้ในรายการรอบด้านล่าง')}</p></div>`}
function tluBadge(x){try{if(x.st=='cancel'||!(thIsSx(x.k)||thIsGa(x.k)))return'';const s=x.st=='done'?thStage((thS().pf.find(p=>p.id==x.perf)||{}).st):thStageFor(thOf(x.k),x);if(!s||!thLus(s).length)return'';return tluDot(tluNo(s,x.lu))}catch(e){return''}}
{const f=thAdd;thAdd=function(key,d,sl){const r=f.apply(this,arguments);if(!r&&(thIsSx(key)||thIsGa(key)))try{tluRule(thS().sh.find(x=>x.k==key&&x.day==d&&x.sl==sl&&x.st=='sched'))}catch(e){}return r}}
if(typeof thMoveDo=='function'){const f=thMoveDo;thMoveDo=function(){const id=ui.thmv&&ui.thmv.sid,r=f.apply(this,arguments);try{const x=thS().sh.find(z=>z.id==id);if(x&&x.lum==null&&(thIsSx(x.k)||thIsGa(x.k))){const a=x.lu;tluRule(x);if(a!=x.lu)render()}}catch(e){}return r}}
{const f=spxShowLu;spxShowLu=function(sid,v){const x=thS().sh.find(z=>z.id==sid);let s=null;try{s=x&&thStageFor(thOf(x.k),x)}catch(e){}if(x&&s&&!s.luRot)x.lum=1;return f.apply(this,arguments)}}
{const f=V.thsched;V.thsched=function(){let h=f.apply(this,arguments);try{const key=thCur();if(!thIsSx(key)&&!thIsGa(key))return h;const p=spxOf(key);if(p&&p.fmt!='comb')return h;const s=tluStage(key),T=thOf(key),w=document.createElement('template');w.innerHTML=h;const c=w.content;
  if(s&&thLus(s).length)c.querySelectorAll('.thchk').forEach(e=>{const b=e.querySelector('[onclick^="thShowCancel("]'),id=b&&(/'([^']+)'/.exec(b.getAttribute('onclick'))||[])[1],x=id&&thS().sh.find(z=>z.id==id),t=x&&thStageFor(T,x),h1=e.querySelector('b');if(!t||!thLus(t).length||!h1)return;const l=tluNo(t,x.lu);
   h1.insertAdjacentHTML('afterend',` <span class="tlush" data-notr style="--lc:${l.c}">${t.luRot?`${tluDot(l)} ${esc(l.name)}`:tluSel(t,x.lu,`spxShowLu('${x.id}',this.value)`)}</span>`)});
  const add=(p&&!T.active&&s?tluFirst(key,s):''),g=c.querySelector('.thwg'),card=g&&g.closest('.c');if(add)(c.querySelector('.thhero')||c.firstElementChild).insertAdjacentHTML('afterend',add);if(card)card.insertAdjacentHTML('afterend',tluDayCard(key));
  if(p)c.querySelectorAll('p.st').forEach(e=>{if(/^Click a free slot/.test(e.textContent)){e.setAttribute('data-notr','');e.textContent=TLU_T(`Tap a free slot (${SPX_LEAD}+ days ahead) to add a show; tap a booked one to remove it. Each week can be different.`,`แตะช่องว่าง (ล่วงหน้าอย่างน้อย ${SPX_LEAD} วัน) เพื่อเพิ่มรอบ แตะรอบที่จัดไว้เพื่อเอาออก แต่ละสัปดาห์จัดไม่เหมือนกันได้`)}});
  const o=document.createElement('div');o.appendChild(c);return o.innerHTML}catch(e){console.error(e);return h}}}
function tluSchedRow(key,s){const T=thOf(key);if(!T.active&&!T.trans)return'';return`<div class="row"><button class="b p" onclick="goView('thsched')" data-notr>${TLU_T('Schedule · which lineup performs on which day','ตารางแสดง · กำหนดไลน์อัปตามวัน')}</button></div>`}

// ---- Combined Team: the first show ----------------------------------------------------------------------------------------------------------
const tluBefore=(key,d)=>{const T=thOf(key);return thIsSx(key)&&(spxOf(key)||{}).fmt=='comb'&&!T.active&&!(T.trans&&d>=T.trans.dday)};
let TLU_FS=0;
function tluFirstErr(key,d){if(TLU_FS||!tluBefore(key,d))return'';const T=thOf(key);return T.trans?TLU_T(`Before the first show (${jd(T.trans.dday)}).`,`ก่อนรอบแสดงแรก (${jd(T.trans.dday)})`):TLU_T('Choose the date of the first show first.','เลือกวันแสดงรอบแรกก่อน')}
function tluGoFirst(sid){const s=thStage(sid);if(!s)return;ui.thk=s.k;ui.tluf={sid,open:1};goView('thov');setTimeout(()=>{const e=document.querySelector('.tlu1');if(e)e.scrollIntoView({block:'center'})},60)}
function tluFv(k,v){ui.tluf=ui.tluf||{};ui.tluf[k]=v;render()}
const tluFx=(key,d,sl)=>thShowsOf(key).find(x=>x.day==d&&x.sl==sl&&x.st=='sched');
function tluFirst(key,s){const T=thOf(key);if(T.active||!s)return'';const F=ui.tluf&&ui.tluf.sid==s.id?ui.tluf:{},tr=T.trans,E=thErr(s),D=tr&&tfShow(tr.debut);
 if(tr&&!F.open)return`<div class="c tlu1 on" data-notr><small>${TLU_T('First show','รอบแสดงแรก')}</small><b>${esc(tnvTr(D?thSlotTxt(D):jd(tr.dday)))}</b><p class="st">${TLU_T(`“${esc(s.name)}” debuts on this day. Until then it is waiting.`,`“${esc(s.name)}” จะเปิดตัวในวันนั้น ระหว่างนี้สถานะคือรอเปิดตัว`)}</p><div class="row"><button class="b s" onclick="ui.tluf={sid:'${s.id}',open:1};render()">${TLU_T('Change the date','เปลี่ยนวัน')}</button><button class="b s" onclick="thTransCancel()">${TLU_T('Cancel the date','ยกเลิกวันรอบแรก')}</button></div></div>`;
 if(E.length)return`<div class="c tlu1" data-notr><b>${TLU_T('Date of the first show','วันแสดงรอบแรก')}</b><p class="st">${TLU_T('Finish the Setlist first, then choose the date here.','จัดเซ็ตลิสต์ให้ครบก่อน แล้วเลือกวันได้ที่นี่')}</p></div>`;
 const d=spxStrDay(F.d),sl=F.sl||'e',min=S.day+SPX_LEAD;let chk='',ok=false;if(Number.isFinite(d)){const has=tluFx(key,d,sl);TLU_FS=1;const e=has?'':thSlotErr(key,d,sl,true);TLU_FS=0;if(e)chk=`<p class="thwarn st">${esc(tnvTr(e))}</p>`;else{const M=tluFmiss(s,has||{id:'_tmp',k:key,day:d,sl,st:'sched',rp:{}});ok=!M.length;
   chk=M.length?`<p class="thwarn st">${TLU_T('Not free on this day','ไม่ว่างในวันนี้')}: ${M.map(z=>`<b>${esc(z.name)}</b> (${esc(tnvTr(z.why))})`).join(', ')}. ${TLU_T('The first show needs every member of the lineup.','รอบแรกต้องมาครบทุกคนในไลน์อัป เลือกวันอื่น')}</p>`:`<p class="st thokc">✓ ${TLU_T('Every member of the lineup is free.','เมมเบอร์ในไลน์อัปว่างครบทุกคน')}</p>`}}
 return`<div class="c tlu1" data-notr><b>${TLU_T('Choose the date of the first show','เลือกวันแสดงรอบแรก')}</b><p class="st">${TLU_T('The Stage debuts on this day, like a normal team. Then set the weekly schedule.','สเตจจะเปิดตัวในวันนี้เหมือนทีมปกติ จากนั้นค่อยจัดตารางประจำสัปดาห์')}</p>
 <div class="row"><label class="st">${TLU_T('Date','วันที่')} <input type="date" value="${F.d||''}" min="${spxDayStr(min)}" onchange="tluFv('sid','${s.id}');tluFv('d',this.value)"></label><label class="st">${TLU_T('Time','รอบ')} <select onchange="tluFv('sid','${s.id}');tluFv('sl',this.value)"><option value="e" ${sl=='e'?'selected':''}>${TLU_T('Evening','เย็น')}</option><option value="a" ${sl=='a'?'selected':''}>${TLU_T('Afternoon (weekends)','บ่าย (เสาร์-อาทิตย์)')}</option></select></label></div>${chk}
 <div class="row"><button class="b p" ${ok?'':'disabled'} onclick="tluFirstGo('${s.id}')">${TLU_T('Confirm the first show','ยืนยันวันรอบแรก')}</button>${tr?`<button class="b" onclick="ui.tluf=null;render()">${TLU_T('Close','ปิด')}</button>`:''}</div></div>`}
// who of the lineup of that show is not free
function tluFmiss(s,x){const T=thOf(s.k),t=T.trans,L=thLus(s),v=s.luRot?'':((s.luf||{})[dowOf(x.day)+x.sl]||''),lu=x.lum||s.luRot?x.lu||'':v,l=L.find(z=>z.id==lu);const run=()=>tfMissing(s,x);T.trans={...(t||{}),stage:s.id,dday:x.day,debut:x.id};try{return l?thWithLu({...x,lu},run):run()}finally{T.trans=t}}
function tluFirstGo(sid){const s=thStage(sid),F=ui.tluf||{};if(!s)return;const key=s.k,T=thOf(key),p=spxOf(key),d=spxStrDay(F.d),sl=F.sl||'e';if(!p||T.active)return;if(typeof tbGate=='function'){const g=tbGate();if(g!=null)return toast(tbWhy(g),'err')}
 if(!Number.isFinite(d))return toast(TLU_T('Choose a date.','เลือกวันที่'),'err');const e0=thErr(s);if(e0.length)return toast(TLU_T('The Setlist is not complete: ','เซ็ตลิสต์ยังไม่ครบ: ')+tnvTr(e0[0]),'err');
 let x=tluFx(key,d,sl),made=0;if(!x){TLU_FS=1;const e=thAdd(key,d,sl,'custom');TLU_FS=0;if(e)return toast(tnvTr(e),'err');x=tluFx(key,d,sl);made=1}const M=tluFmiss(s,x);
 if(M.length){if(made){thS().sh=thS().sh.filter(z=>z!==x);spxSync()}return toast(TLU_T(`${M[0].name} is not free on this day. Choose another date.`,`${M[0].name} ไม่ว่างในวันนี้ เลือกวันอื่น`),'err')}
 tluWait(key,s,x);tluRule(x);spxSync();ui.tluf=null;toast(TLU_T(`First show: ${jd(d)}. Now set the weekly schedule.`,`รอบแสดงแรก: ${tnvTr(jd(d))} จัดตารางประจำสัปดาห์ต่อได้เลย`));render()}
// the Stage waits for show x; earlier shows of this team cannot take place
function tluWait(key,s,x){const T=thOf(key),p=spxOf(key),o=T.trans;if(o){thShowsOf(key).forEach(z=>{if(z.id==o.debut&&z!==x)delete z.pin;if((o.cx||[]).includes(z.id)&&z.tc&&z.st=='cancel'&&z.day>x.day){z.st='sched';delete z.tc;delete z.why}});if(o.stage!=s.id){const q=thStage(o.stage);if(q)q.status=o.prev||'draft'}}
 const cx=thShowsOf(key).filter(z=>z!==x&&(z.st=='sched'||z.tc)&&spxShowKey(z)<spxShowKey(x)&&z.day>=S.day);cx.forEach(z=>{z.st='cancel';z.why=TLU_T('Before the first show','ก่อนรอบแสดงแรก');z.tc=1});
 x.pin=1;s.status='upcoming';T.trans={stage:s.id,final:null,fday:null,debut:x.id,dday:x.day,cx:cx.map(z=>z.id),prev:'draft',at:S.day,reuse:!!s.no};if(p)p.status='active'}
{const f=thTransOpen;thTransOpen=function(sid){const s=thStage(sid),p=s&&spxOf(s.k);if(p&&p.fmt=='comb'&&!thOf(s.k).active)return tluGoFirst(sid);return f.apply(this,arguments)}}
{const f=thTransConfirm;thTransConfirm=function(){const r=f.apply(this,arguments);try{const p=spxOf(thCur());if(p&&p.fmt=='comb'&&thOf('sx'+p.id).trans)p.status='active'}catch(e){}return r}}
{const f=spxActivate;spxActivate=function(id){const p=spxS().sp[id];if(p&&p.fmt=='comb'){const s=tluStage('sx'+id);if(s)tluGoFirst(s.id);return}return f.apply(this,arguments)}}
// states that belong together: a Combined Team without a running or waiting Stage and without shows is "preparing"; old saves are put right
function tluFix(){const H=S&&S.th;if(!H||!H.sp||!H.st)return;Object.values(H.sp).forEach(p=>{const key='sx'+p.id,T=H.T&&H.T[key];if(!T||p.status!='active')return;const s=H.st[T.active],n=(p.done|0)||(H.pf||[]).some(r=>r.k==key);if(n)return;
  if(p.fmt!='comb'){if(s&&s.status=='active'&&s.debut!=null&&!(s.perfs|0))s.debut=null;return}
  if(s&&s.status=='active'){T.active=null;if(s.no){T.no=Math.max(0,(T.no|0)-1);s.no=null}delete s.debut;delete s.runs;delete s.orig;delete s.origUnits;delete s.cfgEd;s.status='draft';const x=(H.sh||[]).filter(z=>z.k==key&&z.st=='sched'&&z.day>S.day).sort((a,b)=>spxShowKey(a)-spxShowKey(b))[0];if(x)tluWait(key,s,x)}
  if(!T.active&&!T.trans)p.status='draft'})}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);const go=()=>{try{tluFix();tluSync()}catch(e){console.error('lineups',e)}};try{if(S&&S.th){if((S.groups||[]).length)S.groups.forEach(g=>gsWith(g.id,go));else go()}}catch(e){console.error(e)}return r}}
{const f=render;render=function(){try{if(S&&S.th&&!ui.t&&/^th/.test(String(view))&&!TLU_CUR){tluFix();tluSync()}}catch(e){console.error(e)}return f.apply(this,arguments)}}
{const f=tick;tick=function(){try{tluSync()}catch(e){}const r=f.apply(this,arguments);try{tluFix()}catch(e){}return r}}
{const f=thStBadge;thStBadge=function(s){try{if(s&&thIsSx(s.k)&&s.status=='upcoming')return`<span class="thsb up" data-notr>${TLU_T('WAITING · first show ','รอเปิดตัว · รอบแรก ')}${tnvTr(jd((thOf(s.k).trans||{}).dday??S.day))}</span>`;if(s&&thIsSx(s.k)&&s.status=='active'&&s.debut==null)return`<span class="thsb up" data-notr>${TLU_T('WAITING FOR THE FIRST SHOW','รอแสดงรอบแรก')}</span>`}catch(e){}return f.apply(this,arguments)}}
