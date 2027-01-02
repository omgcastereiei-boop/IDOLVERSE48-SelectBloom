// =====================================================================================
//  IDOLVERSE48: Select Bloom! — a release can no longer get stuck
// -------------------------------------------------------------------------------------
//  1. doRelease() is all or nothing. When something fails halfway, the single used to stay "released" without existing: it was
//     in no list, its MV waited forever and a Request Hour / election linked to it never started. Now everything is rolled back
//     and the single stays in production. Old saves with such a single get it back (rlhFix).
//  2. A single whose Release Day has passed is shown on the home page and in the MV department with what is missing.
//  3. rlhAuto() completes what can be completed (random covers, empty places) and releases at once.
//  Works for every group and for Special Releases.
// =====================================================================================
const RLH_T=(en,th)=>gpT(en,th);
const rlhHas=p=>(S.singles||[]).some(x=>p.id!=null?x.pid==p.id:x.title==p.title&&x.relDay>=(p.startDay||0))||(S.albums||[]).some(x=>p.id!=null&&x.pid==p.id);
// ---- 1. all or nothing --------------------------------------------------------------------------------------------------------
{const f=doRelease;doRelease=function(){const p=S.pj;if(!p||p.status!='producing')return f.apply(this,arguments);
 const ids=[...new Set(usedSongs(p))],C=JSON.stringify,B={n:(S.singles||[]).length,a:(S.albums||[]).length,cov:C(S.cov||{}),sg:ids.map(i=>[i,C(S.songs[i])]),prod:C(S.prod||null),money:S.money,mOk:S.mOk,inc:S.inc,exp:S.exp,fans:S.fans,led:(S.led||[]).slice()};
 const r=f.apply(this,arguments);
 try{if(S.pj===p&&p.status=='released'&&(S.singles||[]).length==B.n&&(S.albums||[]).length==B.a&&!rlhHas(p)){p.status='producing';S.cov=JSON.parse(B.cov);S.prod=JSON.parse(B.prod);B.sg.forEach(([i,j])=>{const o=S.songs[i];if(!o)return;Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,JSON.parse(j))});['money','mOk','inc','exp','fans','led'].forEach(k=>S[k]=B[k])}}catch(e){console.error('release rollback',e)}
 return r}}
// ---- old saves ------------------------------------------------------------------------------------------------------------------
function rlhFix1(){const p=S.pj;if(!p||p.status!='released'||!p.mainId||!S.songs[p.mainId]||rlhHas(p))return 0;p.status='producing';if(p.releaseDay==null)p.releaseDay=S.day;if(p.startDay==null)p.startDay=p.releaseDay-(CFG.prodDays||28);S.prod={title:p.title,left:Math.max(0,p.releaseDay-S.day)};
 [...new Set(usedSongs(p))].forEach(i=>{const o=S.songs[i];if(o&&o.rel===p.title&&!(p.reu||[]).includes(i)){delete o.rel;delete o.relDay;delete o.videoPub}});return 1}
const rlhEach=fn=>(S.groups||[]).forEach(g=>{if(!g||g.dis)return;try{gsWith(g.id,()=>{const on=S.srx&&S.srx.on;if(on)srxLeave();try{fn(g,null);const X=S.srx;((X&&X.list)||[]).forEach(sp=>{if(sp.st!='released'&&sp.pj&&sp.pj.status!='draft')srxWith(sp,()=>fn(g,sp))})}finally{if(on&&srxGet(on)&&srxGet(on).st!='released')srxEnter(on)}})}catch(e){console.error('rel-help',e)}});
function rlhFix(){let n=0;rlhEach(()=>{n+=rlhFix1()});return n}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S&&S.groups)rlhFix()}catch(e){console.error(e)}return r}}
// ---- 2. overdue releases ----------------------------------------------------------------------------------------------------------
function rlhList(){const L=[];rlhEach((g,sp)=>{const p=S.pj;if(!p||p.status!='producing'||p.releaseDay==null||S.day<p.releaseDay)return;let pr=[];try{pr=readiness(p)}catch(e){}L.push({g:g.id,gn:g.name,sx:sp?sp.id:null,title:p.title||S.songs[p.mainId].title,d:p.releaseDay,pr})});return L}
let RLH_C={};const rlhCur=()=>{const k=S.day+'|'+(Date.now()>>10);if(RLH_C.k!=k||RLH_C.s!==S)RLH_C={k,s:S,L:rlhList()};return RLH_C.L};
const rlhBtn=(g,sx)=>`<button class="b p" onclick="rlhAuto('${g}',${sx?`'${sx}'`:'null'})">${RLH_T('Complete automatically and release today','เติมส่วนที่ขาดให้อัตโนมัติ แล้ววางขายวันนี้')}</button>`;
function rlhCard(){const L=rlhCur();return L.map(z=>`<div class="c rlhc" data-notr role="status"><h3>${RLH_T(`“${esc(z.title)}” has not been released yet`,`ซิงเกิล “${esc(z.title)}” ยังไม่ได้วางขาย`)}</h3><p>${esc(z.gn)} · ${RLH_T('planned for','กำหนดวางขาย')} ${gmbDt(z.d)}. ${z.pr.length?RLH_T('These items are missing:','ยังขาดรายการต่อไปนี้'):RLH_T('Everything is ready.','ทุกอย่างพร้อมแล้ว')}</p>${z.pr.length?`<ul class="ms">${z.pr.slice(0,6).map(x=>`<li>${esc(typeof tr=='function'?tr(x):x)}</li>`).join('')}</ul>`:''}<div class="row">${rlhBtn(z.g,z.sx)}<button class="b" onclick="rlhOpen('${z.g}',${z.sx?`'${z.sx}'`:'null'})">${RLH_T('Open the production','เปิดหน้าผลิตซิงเกิล')}</button></div></div>`).join('')}
function rlhOpen(g,sx){ui.mod=null;if(String(g)!=String(S.ag))gsSwitch((S.groups.find(x=>String(x.id)==g)||{}).id);if(sx)return srxOpen(sx);srxLeave();goView('music')}
['dash','mvdept'].forEach(k=>{const f=V[k];if(f)V[k]=function(){const h=f.apply(this,arguments);try{return rlhCard()+h}catch(e){console.error(e);return h}}});
// the message of the Release Day: which release it is about, and the button
{const f=plAutoRelease;plAutoRelease=function(){const r=f.apply(this,arguments);try{const M=ui.plRel,p=S.pj;if(M&&M.t=='rel'&&M.g==null&&p){M.g=S.ag;M.sx=p.srx||null;M.ttl=p.title}}catch(e){}return r}}
{const f=relHtml;relHtml=function(M){const p=S.pj,g=M.g??S.ag,sx=M.g!=null?M.sx:(p&&p.srx)||null,here=p&&g==S.ag&&(p.srx||null)==sx;let h='';
 if(here||p&&M.g==null)h=f.apply(this,arguments);else h=`<h2 class="ht">Not ready for release</h2><ul class="ms">${M.pr.map(x=>`<li style="color:var(--err)">✗ ${esc(x)}</li>`).join('')}</ul><div class="row"></div>`;
 const t=M.ttl||(p&&p.title);if(t)h=h.replace('</h2>',`</h2><p data-notr><b>“${esc(t)}”</b></p>`);const due=M.g!=null||(p&&p.releaseDay!=null&&S.day>=p.releaseDay);
 return h+`<div class="row" data-notr>${due?rlhBtn(g,sx):''}${here?'':`<button class="b" onclick="rlhOpen('${g}',${sx?`'${sx}'`:'null'})">${RLH_T('Open the production','เปิดหน้าผลิตซิงเกิล')}</button>`}</div>`}}
// ---- 3. complete and release --------------------------------------------------------------------------------------------------------
function rlhCover(k,src){const c=S.cov[k],ok=c&&(c.layers||[]).some(l=>l.t=='m'&&get(l.mid));if(ok){c.status='confirmed';return}
 if(src&&S.cov[src]){S.cov[k]=JSON.parse(JSON.stringify(S.cov[src]));S.cov[k].status='confirmed';return}
 delete S.cov[k];ui.cvCtx=null;syncSaved();syncEds();const d=cgMake(newDesign(k),k,'all',cgUsed(k));if(d&&(d.layers||[]).some(l=>l.t=='m')){d.status='confirmed';S.cov[k]=JSON.parse(JSON.stringify(d))}}
function rlhFill(p){const r0=render,t0=toast,v0=view,K=['cd','ed','cvCtx','es'],U=K.map(k=>ui[k]);render=toast=function(){};
 try{usedSongs(p).forEach(i=>{const o=S.songs[i];if(!o||plReused(p,o))return;if(!o.ssv&&(!o.fm.saved||fmCheck(o).length)){if(fmCheck(o).length)fillTop(o);if(!fmCheck(o).length)o.fm.saved=true}else if(o.ssv&&!fmCheck(o).length)o.fm.saved=true;
   if(o.video&&o.video!='none'&&!o.videoDone&&p.startDay!=null&&S.day-p.startDay>=21)o.videoDone=S.day});
  p.types.forEach(t=>{const c=S.cov[t.name];if(!c||c.status!='confirmed'||!(c.layers||[]).some(l=>l.t=='m'))rlhCover(t.name)});
  ((p.sale&&p.sale.eds)||[]).forEach(e=>{if(e.off||e.kind!='lim')return;const k=seEdKey(p,e);if(!S.cov[k]||S.cov[k].status!='confirmed')rlhCover(k,p.types[e.ti]&&p.types[e.ti].name)})
 }finally{render=r0;toast=t0;view=v0;K.forEach((k,i)=>ui[k]=U[i])}}
function rlhAuto(gid,sx){const g=(S.groups||[]).find(x=>String(x.id)==String(gid));if(!g)return;ui.mod=null;let left=null,done=0;
 gsWith(g.id,()=>{const go=()=>{const p=S.pj;if(!p||p.status!='producing')return;if(!coverLock())rlhFill(p);left=readiness(p);if(!left.length){ui.cd=null;ui.ed=null;doRelease();done=rlhHas(p)||!S.pj||S.pj!==p}};
  if(sx){const sp=srxGet(sx);if(sp)srxWith(sp,go)}else{srxLeave();go()}});
 RLH_C={};if(!done&&left&&left.length)ui.mod={t:'rel',pr:left,g:g.id,sx:sx||null};render()}
