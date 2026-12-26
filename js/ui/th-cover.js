// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Theater: open positions, substitutes, Trainee limit, cover picture
// -------------------------------------------------------------------------------------
//  · Open positions. When a performer of an active Stage graduates or leaves the team, nobody else moves: her
//    position (rows, Centers, Units) stays open and a substitute stands in it at every show, until the player fills
//    it for good, closes it or schedules a new formation. s.vac = {member id: {day, nm, why}}.
//  · Substitutes: Under members (team members outside the lineup) first, then Trainees. Trainees may be at most
//    20 % of the team (Under members count as team members). When that is not enough, that show is cancelled.
//  · Who: a member who already performed that position in this theater comes first. Trainees take turns: a Trainee who
//    covered in both of the last two shows with Trainees rests, and experience stops counting for one who already
//    covered more often than her skill calls for (one who has had too few turns is next in line); otherwise Vocal / Dance skill raises the chance and
//    every recent cover lowers it. The draw is fixed per show, so the plan shown is the one performed.
//  · During a restructuring transition the old lineup stays complete everywhere (Units too) until its final show.
//  · Theater overview picture: the song whose costumes are the Stage costume, in that song's own formation.
//  · Encore songs after an Encore MC were recorded without their costumes: records are repaired once on load.
// =====================================================================================
const TV_TR=.2;
let TV=null; // the show being checked / performed
const tvRx=s=>{const T=s&&S.th&&S.th.T[s.k],rx=T&&T.rx;return rx&&rx.sid==s.id?rx:null};
// is the old lineup of a restructuring still the one that performs this Stage?
fxFrozen=function(s){try{const rx=tvRx(s);if(!rx)return false;const x=TV||ORG_X||TH5_X;if(x)return x.k==s.k&&(!rx.final||thSlotLe(x,rx.final));
 const E=ui.orgEd;if(E&&!E.b&&E.key==s.k)return false;return!rx.final||S.day<=rx.final.day}catch(e){return false}};
const tvNow=s=>({id:'_tv',k:s.k,day:S.day,sl:'a',st:'sched'});
function tvIn(x,fn){const p=TV;TV=x;try{return fn()}finally{TV=p}}
// open positions that apply to show x (a formation scheduled after she left replaces them from its first show)
function tvOpen(s,x){if(!s||!s.vac||s.status!='active')return[];const rx=fxFrozen(s)?tvRx(s):null,L=rx?rx.lu:SPX_LU&&SPX_LU.sid==s.id?[...SPX_LU.ids]:s.lineup||null;
 return Object.keys(s.vac).map(Number).filter(id=>(!L||L.includes(id))&&!(x&&(s.cfgQ||[]).some(q=>q.made>=s.vac[id].day&&thSlotLe(q.eff,x))))}
{const f=thBase;thBase=function(s){let r;const rx=s&&fxFrozen(s)?tvRx(s):null;if(rx){r=rx.lu.map(get).filter(m=>m&&m.status!='graduated');if(!r.length)r=f.apply(this,arguments)}else r=f.apply(this,arguments);
 if(!TV||!s||TV.k!=s.k||!s.vac)return r;const have=new Set(r.map(m=>m.id)),add=tvOpen(s,TV).filter(id=>!have.has(id)).map(ctMem).filter(Boolean);return add.length?[...r,...add]:r}}
// members a Unit may consist of (see thUnitIds in theater.js)
const tvPool=s=>{const P=thPool(s.k);if(!(TV&&TV.k==s.k)&&!fxFrozen(s))return P;const h=new Set(P.map(m=>m.id));return[...P,...thBase(s).filter(m=>!h.has(m.id))]};
{const f=thPerf;thPerf=function(s){if(!s||!TV||TV.k!=s.k||!s.vac)return f.apply(this,arguments);const I=new Set();thAll(s).forEach(it=>thMem(s,it).forEach(id=>I.add(id)));return thBase(s).filter(m=>I.has(m.id))}}
{const f=thWhy;thWhy=function(m,x){try{if(TV&&m&&x&&x.k==TV.k){const s=thStageFor(thOf(x.k),x),v=s&&s.vac&&s.vac[m.id];if(v&&!(fxFrozen(s)&&m.status!='graduated')&&!thPool(x.k).some(z=>z.id==m.id))return m.status=='graduated'?TF_T('Graduated · position open','แกรดแล้ว · ตำแหน่งว่าง'):TF_T('Left the team · position open','ออกจากทีมแล้ว · ตำแหน่งว่าง')}}catch(e){}return f.apply(this,arguments)}}
// members of other shows never include somebody who already left
{const f=thPlanned;thPlanned=function(){const a=arguments,t=this;return tvIn(null,()=>f.apply(t,a))}}

// ---- a performer leaves: keep every position as it is ---------------------------------------------------------------
// run fn on every configuration of the Stage (current, unsaved draft, planned changes)
function tvCfgs(s,fn){const live=thCfgSnap(s),run=c=>{thCfgApply(s,c);fn();return thCfgSnap(s)};if(s.cfgEd&&s.cfgEd.base)s.cfgEd.base=run(s.cfgEd.base);(s.cfgQ||[]).forEach(q=>{if(q.cfg)q.cfg=run(q.cfg);if(q.prev)q.prev=run(q.prev)});thCfgApply(s,live);fn()}
const tvGl=s=>({k:'song',pt:'team',id:'g',center:s.center,center2:s.center2});
function tvFreeze(s){tvIn(tvNow(s),()=>{if(!Array.isArray(s.lineup))s.lineup=thBase(s).map(m=>m.id);const add=(o,F)=>[...(o||[]),...F.o.filter(id=>!(o||[]).includes(id))];
 thAll(s).forEach(it=>{const own=(s.fmode=='song'||it.fo)&&it.form;if(!own&&thPt(it)!='unit')return;const F=thForm(s,it);if(own)it.form.o=add(it.form.o,F);else{it.fo=1;it.form={o:F.o.slice(),fr:F.fr,...(F.auto?{}:{rows:F.rows.slice()})}}});
 s.gform=s.gform||{o:[],fr:0};s.gform.o=add(s.gform.o,thForm(s,tvGl(s)))})}
function tvLeave(m,only){if(!S||!S.th||!m)return;try{thAllK(()=>thKeysAll().forEach(K=>{if(K.kind=='tr'||only&&!only(K))return;const T=S.th.T[K.key],s=T&&thStage(T.active);if(!s||s.status!='active'||!thBase(s).some(z=>z.id==m.id))return;
 tvCfgs(s,()=>tvFreeze(s));s.vac=s.vac||{};s.vac[m.id]={day:S.day,nm:m.stage||m.name}}))}catch(e){console.error(e)}}
{const f=setTeamOf;setTeamOf=function(m,t){if(m&&m.tid&&(t?t.id:null)!==m.tid){const old='t'+m.tid;tvLeave(m,K=>K.key==old||!t&&(K.kind=='all'||K.kind=='sp'))}return f.apply(this,arguments)}}
{const f=gsKnEnd;gsKnEnd=function(mid,quiet){const m=get(mid);if(quiet&&m&&m.kn){const k='t'+m.kn.tid;tvLeave(m,K=>K.key==k)}return f.apply(this,arguments)}}
// open positions right now, with their number in the formation
function tvList(s){if(!s||!s.vac)return[];return tvIn(tvNow(s),()=>{const P=new Set(thBase(s).map(m=>m.id)),pool=new Set(thPool(s.k).map(m=>m.id)),fr=fxFrozen(s);return tvOpen(s,TV).filter(id=>{const m=ctMem(id);return m&&P.has(id)&&!pool.has(id)&&!(fr&&m.status!='graduated')}).map(id=>({id,...s.vac[id],pos:tvPos(s,id)})).sort((a,b)=>a.pos-b.pos)})}
// position number (1 = Center) in the formation of the Stage's first whole-team song
const tvLead=s=>thAll(s).find(it=>thPt(it)!='unit')||null;
function tvPos(s,id){const it=tvLead(s)||tvGl(s);let i=thForm(s,it).o.indexOf(id);if(i<0)i=thForm(s,tvGl(s)).o.indexOf(id);return i<0?99:i+1}
// a formation planned after she left takes effect: the open positions it replaces are gone
function tvDue(x){const s=thStageFor(thOf(x.k),x);if(!s||!s.vac)return;const D=(s.cfgQ||[]).filter(q=>thSlotLe(q.eff,x));Object.keys(s.vac).forEach(id=>{if(D.some(q=>q.made>=s.vac[id].day))delete s.vac[id]});if(!Object.keys(s.vac).length)delete s.vac}
// change every place a member stands in: replaced by nw, or closed (nw = null)
function tvSwap(s,old,nw){const L=a=>{if(!Array.isArray(a)||!a.includes(old))return a;return nw==null?a.filter(i=>i!=old):a.filter(i=>i!=nw).map(i=>i==old?nw:i)};
 tvCfgs(s,()=>{const F=thForm(s,tvGl(s)).o.filter(i=>i!=old);s.lineup=L(s.lineup);thUnits(s).forEach(u=>{u.ids=L(u.ids)});if(s.gform)s.gform.o=L(s.gform.o);if(s.center==old)s.center=nw??F.find(i=>i!=s.center2)??null;if(s.center2==old)s.center2=nw;
  [...thSongs(s),...thEncO(s).items.filter(i=>i.k=='song')].forEach(it=>{if(it.form){it.form.o=L(it.form.o);if(Array.isArray(it.form.sl))it.form.sl.forEach(z=>{if(z.m==old)z.m=nw})}if(it.center==old)it.center=nw;if(it.center2==old)it.center2=nw})});
 thLus(s).forEach(l=>{l.ids=L(l.ids)});[...s.items,...thEncO(s).items].forEach(it=>{if(it.k=='mc')it.mem=L(it.mem);else if(it.k=='song'&&nw!=null){const p=thCzOf(it,old);if(p)thSetOwn(it,nw,p)}});
 delete s.vac[old];if(!Object.keys(s.vac).length)delete s.vac}
function tvFill(sid,old,nw){const s=thStage(sid),m=get(+nw);if(!s||!s.vac||!s.vac[old]||!m)return;const o=s.vac[old].nm;tvSwap(s,+old,+nw);toast(TF_T(`${m.name} takes over ${o}'s position for good (same place, Units and costumes).`,`${m.name} รับตำแหน่งของ ${o} เป็นตัวจริงแล้ว (ตำแหน่ง ยูนิต และชุดเดิม)`));render()}
function tvClose(sid){const s=thStage(sid),L=tvList(s);if(!L.length)return;ask(TF_T(`Close ${L.length} open position(s)? The remaining members move together and the Stage performs with fewer members.`,`ปิดตำแหน่งว่าง ${L.length} ตำแหน่งไหม? เมมเบอร์ที่เหลือจะขยับเข้าหากัน และสเตจนี้จะแสดงด้วยจำนวนคนที่น้อยลง`),()=>{L.forEach(z=>tvSwap(s,z.id,null));render()},TF_T('Close positions','ปิดตำแหน่ง'))}
function tvForm(sid){const s=thStage(sid);if(!s)return;ui.ths=sid;ui.thst='form';ui.thsi=null;goView('thset')}
function tvHtml(s){const L=tvList(s);if(!L.length)return'';const B=thBench(s),nx=thNext(s.k),C=nx&&thStageFor(thOf(s.k),nx)===s?thCheck(nx):null,ro=fxFrozen(s);
 return`<div class="c tvac" data-notr><h3>${TF_T(`Open positions (${L.length})`,`ตำแหน่งว่าง (${L.length})`)}</h3><p class="st">${TF_T(`Nobody else moves. Under members cover first, then Trainees (at most 20% of the team). A show without enough people is cancelled.`,`เมมเบอร์คนอื่นยืนตำแหน่งเดิม อันเดอร์ขึ้นแทนก่อน แล้วจึงเป็นเทรนนี (ไม่เกิน 20% ของทีม) ถ้าคนไม่พอ รอบนั้นจะงดแสดง`)}</p>
 ${L.map(z=>{const m=ctMem(z.id),c=C&&C.rp[z.id]&&get(C.rp[z.id]);return`<div class="tvr">${ptc(m,38)}<div><b>${esc(z.nm)}</b><small>${z.pos<99?TF_T(`Position ${z.pos}`,`ตำแหน่ง ${z.pos}`)+' · ':''}${m.status=='graduated'?TF_T('graduated','แกรดแล้ว'):TF_T('left the team','ออกจากทีม')} ${jd(z.day)}</small>${nx?`<small>${TF_T('Next show','รอบถัดไป')}: ${c?esc(c.name):`<span class="thwarn">${TF_T('nobody available','ยังไม่มีคนแทน')}</span>`}</small>`:''}</div>
 ${!ro&&B.length?`<select aria-label="${TF_T('Choose a new main member','เลือกตัวจริงคนใหม่')}" onchange="if(this.value)tvFill('${s.id}',${z.id},this.value)"><option value="">${TF_T('New main member…','เลือกตัวจริงคนใหม่…')}</option>${B.map(b=>`<option value="${b.id}">${esc(b.name)}</option>`).join('')}</select>`:''}</div>`}).join('')}
 ${ro?'':`<div class="row"><button class="b s p" onclick="tvForm('${s.id}')">${TF_T('Change the formation','ปรับตำแหน่งเต้นใหม่')}</button><button class="b s" onclick="tvClose('${s.id}')">${TF_T('Close the open positions','ปิดตำแหน่งว่าง')}</button></div>`}</div>`}
{const f=V.thov;V.thov=function(){let h=f.apply(this,arguments);try{const k=thCur(),s=k&&thStage(thOf(k).active),c=s?tvHtml(s):'';if(c){const i=h.indexOf('<div class="g2">');h=i<0?h+c:h.slice(0,i)+c+h.slice(i)}}catch(e){console.error(e)}return h}}
{const f=V.thsched;V.thsched=function(){let h=f.apply(this,arguments);try{const k=thCur(),s=k&&thStage(thOf(k).active);if(k&&!thTr(k)){const n=tvCap(k,s);h=h.replace(/(onclick="thRmode\('manual'\)">[^<]*<\/button><\/div>)/,`$1<p class="st" data-notr>${TF_T(`Under members cover first, then at most ${n} Trainee(s) per show (20% of the team). Trainees take turns. If that is not enough, only that show is cancelled.`,`อันเดอร์ขึ้นแทนก่อน แล้วจึงเป็นเทรนนี ไม่เกินรอบละ ${n} คน (20% ของทีม) โดยสลับกันขึ้น ถ้ายังไม่พอจะยกเลิกเฉพาะรอบนั้น`)}</p>`)}}catch(e){console.error(e)}return h}}

// ---- substitutes ----------------------------------------------------------------------------------------------------
const tvIsTr=(P,id)=>{const m=get(+id);return!!m&&m.status=='trainee'&&!P.has(m.id)};
const tvCap=(key,s)=>{if(thTr(key)||thIsSx(key))return Infinity;const I=new Set(thPool(key).map(m=>m.id));if(s&&fxFrozen(s))thBase(s).forEach(m=>{if(m.status!='graduated')I.add(m.id)});return Math.floor(I.size*TV_TR+1e-9)};
// recent shows of the group with Trainees: how often each covered (28 days), and who covered in both of the last two
let TV_RC=null;
function tvRecent(key){const P=thS().pf,K=thKAny(key),gid=K?K.gid:null,sig=[P.length,(P.at(-1)||{}).id,S.day,gid].join('|');if(TV_RC&&TV_RC.S===S&&TV_RC.sig==sig)return TV_RC;const keys=new Set(thAllK(()=>thKeysAll().filter(z=>z.gid==gid&&z.kind!='tr').map(z=>z.key))),n={},L=[];
 for(let i=P.length-1;i>=0&&P[i].day>=S.day-28;i--){const p=P[i];if(!keys.has(p.k))continue;const t=(p.rp||[]).map(r=>+r[1]).filter(id=>(get(id)||{}).status=='trainee');if(!t.length)continue;t.forEach(id=>n[id]=(n[id]|0)+1);if(L.length<2)L.push(t)}
 return TV_RC={S,sig,n,rest:new Set(L.length==2?L[0].filter(id=>L[1].includes(id)):[])}}
thAutoPick=function(x,s,missing,taken){const P=new Set(thPool(s.k).map(m=>m.id)),bench=new Set(thBench(s).map(m=>m.id)),C=thTrainees(x,s).filter(m=>!taken.has(m.id)),cap=tvCap(s.k,s),X=thOf(s.k).px||{},R={};let tr=[...taken].filter(id=>tvIsTr(P,id)).length;
 const pos=new Map(missing.map(id=>[id,tvPos(s,id)])),rd=(m,id)=>{const p=spForSub(m.id,s,id);return p>=SPR.READY?2:p>=SPR.ALMOST?1:0},best=Math.max(1,...C.map(m=>skV(m,'cha')));let rc=null;
 missing.slice().sort((a,b)=>pos.get(a)-pos.get(b)).forEach(id=>{const n=pos.get(id),ex=m=>X[n]&&X[n][m.id]?1:0,F=C.filter(m=>!taken.has(m.id)),U=F.filter(m=>bench.has(m.id)||P.has(m.id));let c=null;
  if(U.length)c=U.map(m=>({m,k:[-ex(m),-rd(m,id),-skV(m,'dance'),m.id]})).sort((a,b)=>{for(let i=0;i<4;i++)if(a.k[i]!=b.k[i])return a.k[i]-b.k[i];return 0})[0].m;
  else if(F.length&&tr<cap){rc=rc||tvRecent(s.k);const sk=Math.max(1,avg(F.map(q=>skV(q,'cha')))),even=F.reduce((q,m)=>q+(rc.n[m.id]|0),0)/F.length,g=m=>rc.rest.has(m.id)?2:(rc.n[m.id]|0)<=(even+(ex(m)?.5:-1.5))*Math.pow(skV(m,'cha')/sk,1.2)?0:1,draw=m=>{const w=Math.pow(.2+skV(m,'cha')/best,2)*Math.pow(.8,rc.n[m.id]|0)*(1+.25*rd(m,id));return-Math.log(Math.max(1e-6,thSeed(x.id+'|'+m.id+'|'+n)()))/w};
   c=F.map(m=>({m,g:g(m),d:draw(m)})).sort((a,b)=>a.g-b.g||a.d-b.d||a.m.id-b.m.id)[0].m;tr++}
  if(c){R[id]=c.id;taken.add(c.id)}});return R};
{const f=thCheck;thCheck=thScoped(function(x){if(!x)return f.apply(this,arguments);return tvIn(x,()=>{const C=f.apply(this,arguments);try{const s=C&&C.s;if(!s||!C.miss.length)return C;const T=thOf(x.k),P=new Set(thPool(s.k).map(m=>m.id));
  // open positions are always covered automatically, also with manual replacement
  if(T.rmode!='auto'&&!thIsSx(x.k)&&s.vac){const L=C.miss.filter(z=>s.vac[z.id]&&!C.rp[z.id]&&!P.has(z.id)).map(z=>z.id);if(L.length)thWithLu(x,()=>Object.assign(C.rp,thAutoPick(x,s,L,new Set(Object.values(C.rp).map(Number)))))}
  const cap=tvCap(s.k,s),tr=Object.entries(C.rp).filter(([,n])=>tvIsTr(P,n));if(tr.length>cap)tr.sort((a,b)=>tvPos(s,+a[0])-tvPos(s,+b[0])).slice(cap).forEach(([o])=>delete C.rp[o]);
  if(tr.length>=cap&&C.miss.some(z=>!C.rp[z.id]))C.tcap=cap}catch(e){console.error(e)}return C})})}
{const f=thShowLuHtml;thShowLuHtml=function(x){const a=arguments,t=this;return tvIn(x,()=>f.apply(t,a))}}
{const f=thSubPlan;thSubPlan=function(x){const a=arguments,t=this;return tvIn(x,()=>f.apply(t,a))}}
// a manual choice cannot go over the Trainee limit either
function tvOver(sid,out,inn){const x=thS().sh.find(z=>z.id==sid),s=x&&thStageFor(thOf(x.k),x);if(!inn||!s)return false;const P=new Set(thPool(s.k).map(m=>m.id));if(!tvIsTr(P,inn))return false;const miss=new Set(thCheck(x).miss.map(z=>z.id)),L=new Set(Object.entries({...(x.rp||{}),...(x.sw||{})}).filter(([o,n])=>+o!=+out&&miss.has(+o)&&tvIsTr(P,n)).map(([,n])=>+n)),cap=tvCap(s.k,s);
 if(L.size+1<=cap)return false;toast(TF_T(`At most ${cap} Trainee(s) can cover in one show (20% of the team).`,`เทรนนีขึ้นแทนได้ไม่เกินรอบละ ${cap} คน (20% ของทีม)`),'err');return true}
{const f=thRp;thRp=function(sid,out,inn){if(tvOver(sid,out,inn))return render();return f.apply(this,arguments)}}
{const f=thSwSet;thSwSet=function(sid,out,inn){if(tvOver(sid,out,inn))return render();return f.apply(this,arguments)}}
// who has performed which position (kept per theater)
function tvLog(p){const L=(S.th.snap[p.snap]||[]).find(z=>z.k=='song'&&z.pt!='unit'),T=S.th.T[p.k];if(!L||!T)return;(L.sub||[]).forEach(([,n])=>{const i=(L.mem||[]).indexOf(+n)+1;if(!i)return;T.px=T.px||{};const q=T.px[i]=T.px[i]||{};q[n]=(q[n]|0)+1})}
{const f=thPerform;thPerform=function(x){if(!x||x.st!='sched')return f.apply(this,arguments);const H=thS(),n0=H.pf.length;try{tvDue(x)}catch(e){console.error(e)}
 const r=tvIn(x,()=>f.apply(this,arguments));try{if(H.pf.length>n0)tvLog(H.pf.at(-1))}catch(e){console.error(e)}return r}}

// ---- overview picture ------------------------------------------------------------------------------------------------
function thCoverIt(s){const m=String(s.scz||'').match(/^thz:(.+)$/);return m&&thAll(s).find(it=>it.id==m[1])||tvLead(s)||thSongs(s)[0]}

// ---- restructuring: choose the Stage of the new team ------------------------------------------------------------------
function orgTrPick(pid,key,v){const p=orgP(pid),t=p&&p.tr[key];if(!t||!v||t.st=='set'||t.st=='done')return;const i=v.indexOf(':'),k=v.slice(0,i),id=v.slice(i+1);
 const back=()=>{const o=t.reuse&&thStage(t.reuse);if(o&&o.status=='draft')o.status='retired';delete t.reuse};
 if(k=='d'){back();t.newSid=id}
 else if(k=='r'){back();const s=thStage(id);if(!s)return;s.status='draft';t.reuse=id;t.newSid=id}
 else{orgGo(key);const s=k=='v'?thRevival(id):(thNewStage(),thEd());if(!s||!s.id)return;back();t.newSid=s.id;ui.ths=s.id;ui.orgEd={pid,key,b:1};view='thset'}render()}
function orgTrPickHtml(p,t){return thAllK(()=>{const M=thStages(t.key),D=M.filter(s=>s.status=='draft'),R=M.filter(s=>s.no&&(s.status=='retired'||s.status=='archived')),V0=Object.values(thS().st).filter(s=>s.no&&!s.gst&&!thRevSrc(s)&&thKAny(s.k)).sort((a,b)=>(a.k==t.key?0:1)-(b.k==t.key?0:1)||String(a.k).localeCompare(String(b.k))||a.no-b.no);
 const og=(n,L,k,f)=>L.length?`<optgroup label="${n}">${L.map(s=>`<option value="${k}:${s.id}" ${k!='v'&&s.id==t.newSid?'selected':''}>${esc(f(s))}</option>`).join('')}</optgroup>`:'';
 return`<label class="st tvpick" data-notr>${TF_T('Stage of the new team','สเตจของทีมใหม่')} <select onchange="orgTrPick('${p.id}','${t.key}',this.value)"><option value="">${TF_T('Choose…','เลือก…')}</option><option value="n:">${TF_T('✦ Create a new Stage','✦ สร้างสเตจใหม่')}</option>${og(TF_T('Drafts','สเตจที่ดราฟไว้'),D,'d',s=>s.name)}${og(TF_T('Revival (a new version of a debuted Stage)','รีไววัล (นำสเตจที่เคยเปิดตัวมาทำใหม่)'),V0,'v',s=>`${thLabelAny(s.k)} ${ordN(s.no)} · ${s.name}`)}${og(TF_T("Bring back this team's own Stage",'นำสเตจเดิมของทีมกลับมาแสดง'),R,'r',s=>`${ordN(s.no)} · ${s.name}`)}</select></label>`})}

// ---- repair: Encore costumes recorded one place off ------------------------------------------------------------------
function tvEncFix(){const H=S&&S.th;if(!H||H.encFix)return;H.encFix=1;const bad=L=>{let mc=0;return(L||[]).filter(z=>{if(!z.enc)return false;if(z.k=='mc')mc=1;return z.k=='song'&&mc})},seen=new Set();
 const cm=(s,z,mem,sub)=>{const it=thEnc(s).find(i=>i.song==z.song)||[...s.items].find(i=>i.k=='song'&&i.song==z.song);if(!it)return null;const inv=Object.fromEntries((sub||[]).map(([o,n])=>[n,o])),o={};mem.forEach(id=>{const p=thCzOf(it,id)||(inv[id]!=null&&thCzOf(it,+inv[id]))||thCzAny(it);if(p)o[id]=thPoolCz(p)});return Object.keys(o).length?o:null};
 const fix=(s,L)=>{if(!Array.isArray(L)||seen.has(L))return;seen.add(L);bad(L).forEach(z=>{const c=cm(s,z,z.mem||[],z.sub);if(c)z.cm=c})};
 Object.values(H.st).forEach(s=>{const P=H.pf.filter(p=>p.st==s.id),first=s.orig||(P[0]&&H.snap[P[0].snap]);P.forEach(p=>fix(s,H.snap[p.snap]));const E=(first||[]).filter(z=>z.enc&&z.k=='song'),B=new Set(bad(first));fix(s,s.orig);
  (s.debutPics||[]).forEach(q=>{const m=String(q.lbl).match(/^E(\d+)$/),z=m&&E[+m[1]-1];if(z&&B.has(z)){const c=cm(s,z,q.o||[]);if(c)q.cm=c}});
  const fp=typeof rcS=='function'&&rcS().fps[s.id];if(fp){let n=0;bad(fp.items).forEach(z=>{const c=cm(s,z,z.mem||[]);if(c){z.cm=c;if(z.mem.every(id=>c[id]))z.miss=(z.miss||[]).filter(k=>k!='costumes');n++}});if(n&&!fp.items.some(z=>z.k=='song'&&(z.miss||[]).includes('costumes'))){fp.miss=fp.miss.filter(k=>!/^Costumes were not recorded/.test(k));fp.ok.dvd=!fp.miss.length}}})}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S&&S.th){tvEncFix();Object.values(S.th.T).forEach(T=>{if(!T.px){T.px={};S.th.pf.filter(p=>p.k==T.key).forEach(tvLog)}})}}catch(e){console.error(e)}return r}}
