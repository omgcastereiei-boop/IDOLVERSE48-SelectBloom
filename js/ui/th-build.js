// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Theater construction and ownership
// -------------------------------------------------------------------------------------
//  · A new group has no theater. The company builds one per group; it belongs to that group and never unlocks anything
//    for another group. The six layouts are drawn in js/art/bg-theater.js. Groups of saves from before this system own
//    the Original AKB48 layout from the start (auto:1).
//  · A finished theater can be rebuilt in another layout for the same cost and time as a first construction (n counts the
//    rebuilds, hist keeps the former layouts). No performances while it is closed; the schedule goes on after the opening.
//  · g.thB = {st:'build'|'done', lay, name, cost, days, start, due, done, tx, up:[monthly maintenance]} lives on the group,
//    so it is saved with it. No g.thB = Not Built.
//  · The cost is one ledger transaction (category "Theater Construction", key thbuild:<group>, then thbuild:<group>:<n>), so it can be paid only once.
//  · Stages, setlists and formations can be prepared at any time; performances need a completed theater.
//  · Pictures of a performance remember the building they took place in (tb), older pictures keep the old backdrop.
// =====================================================================================
const TB_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
// cost of the building, days of construction, monthly maintenance (all shown before the player confirms)
const TB_CFG={akb0:{cost:8000000,days:21,up:1500000},nmb:{cost:12000000,days:28,up:1700000},hkt:{cost:15000000,days:32,up:1900000},ske:{cost:18000000,days:36,up:2100000},snh:{cost:26000000,days:48,up:2600000},akb1:{cost:35000000,days:60,up:3000000}};
const TB_ORD=['akb0','akb1','ske','snh','hkt','nmb'],TB_CV={akb0:0,akb1:1,ske:1,snh:0,hkt:1,nmb:0}; // order of the choice, light of its preview
const tbB=gid=>{const g=grp(gid);return g&&g.thB&&TB_LAY[g.thB.lay]?g.thB:null};
const tbDone=gid=>{const B=tbB(gid);return!!B&&B.st=='done'};
const tbSt=gid=>{const B=tbB(gid);return B?B.st:'none'};
const tbReal=()=>(S.groups||[]).filter(g=>g&&!g.dis&&!uOf(g.id));
const tbAny=()=>tbReal().some(g=>tbDone(g.id));
const tbGid=key=>{const K=thKeysAll().find(k=>k.key==key);return K?K.gid:null};
const tbLN=l=>{const n=(TB_LAY[l]||{n:['Theater','เธียเตอร์']}).n;return TB_T(n[0],n[1])};
const tbStN=st=>({none:TB_T('Not Built','ยังไม่ได้สร้าง'),build:TB_T('Under Construction','กำลังก่อสร้าง'),done:TB_T('Completed','สร้างเสร็จแล้ว')})[st];
const tbArtO=gid=>{const g=grp(gid)||{};let r=null;try{r=lgRef(gid,'tra','#ffffff')}catch(e){}return{n:g.name||'',r}};
const tbKeysOf=gid=>thKeysAll().filter(k=>k.gid==gid);
const tbDate=d=>{const t=jd(d);try{return UIP.lang=='th'?tr(t):t}catch(e){return t}},tbWd=d=>{const t=wd(d);try{return UIP.lang=='th'?tr(t):t}catch(e){return t}};

// ---- construction ----------------------------------------------------------------------------------------------------
const tbKey=(gid,n)=>'thbuild:'+gid+(n?':'+n:'');
const tbPoor=C=>TB_T(`Not enough money: need ${yen(C.cost)}, you have ${yen(S.money)}.`,`เงินไม่พอ ต้องใช้ ${yen(C.cost)} ตอนนี้มี ${yen(S.money)}`);
// performances of the group that fall into the time the building is closed
const tbInWay=(gid,due)=>{const K=new Set(tbKeysOf(gid).map(k=>k.key));return thS().sh.filter(x=>x.st=='sched'&&K.has(x.k)&&x.day<=due)};
// a Stage change, a final performance or a fixed recording inside that time has to be settled first
function tbHold(gid,due){const L=tbInWay(gid,due),T=thS().T;if(L.some(x=>x.pin||x.fin||x.fx))return true;if((S.ct&&S.ct.hst||[]).some(H=>H.st=='sched'&&H.day>=S.day&&H.day<=due&&gsGid(get(H.mid)||{})==gid))return true;return tbKeysOf(gid).some(k=>{const t=T[k.key];return!!t&&(!!(t.trans&&t.trans.dday<=due)||!!(t.rx&&[t.rx.final,t.rx.first].some(x=>x&&x.day>=S.day&&x.day<=due)))})}
const tbHoldT=()=>TB_T('A Stage change, final performance or Honorary Graduation Stage is planned before the new stage would open. Finish or cancel it first.','มีการเปลี่ยนสเตจ รอบสุดท้าย หรือสเตจจบการศึกษากิตติมศักดิ์อยู่ก่อนวันที่เวทีใหม่จะเปิด ให้จบหรือยกเลิกก่อน');
function tbBuild(gid,lay){if(!S.thBv)tbMigrate();const g=grp(gid),C=TB_CFG[lay],P=g&&g.thB;if(!g||!C||uOf(gid)||g.dis)return false;
 if(P&&P.st!='done')return toast(TB_T('This theater is already under construction.','เธียเตอร์ของวงนี้กำลังก่อสร้างอยู่'),'err'),false;
 if(P&&P.lay==lay)return toast(TB_T('This group already uses this stage.','วงนี้ใช้เวทีแบบนี้อยู่แล้ว'),'err'),false;
 const n=P?(P.n|0)+1:0,due=S.day+C.days;if(P&&tbHold(gid,due))return toast(tbHoldT(),'err'),false;
 if(finS().keys[tbKey(gid,n)])return toast(TB_T('This construction was already paid.','จ่ายค่าก่อสร้างของวงนี้ไปแล้ว'),'err'),false;
 if(S.money<C.cost)return toast(tbPoor(C),'err'),false;
 const name=(ui.tbNm&&ui.tbNm.g==gid&&ui.tbNm.v||P&&P.name||`${g.name} Theater`).slice(0,40);
 const tx=finPost({a:-C.cost,l:`Theater ${P?'rebuilding':'construction'}: ${name} (${g.name} · ${TB_LAY[lay].n[0]})`,cat:'thcon',gid,key:tbKey(gid,n),proj:'theater:'+name,type:'Theater construction',note:'Under Construction'});if(!tx)return false;
 tx.th={name,group:g.name,lay,cost:C.cost,st:'build',re:P?1:0};
 g.thB={v:1,st:'build',lay,name,cost:C.cost,days:C.days,start:S.day,due,done:null,tx:tx.id,up:P?P.up||[]:[],...(P?{n,upT:P.upT||0,hist:[...(P.hist||[]),{lay:P.lay,from:P.done,to:S.day,cost:P.cost}].slice(-20)}:{})};
 tbNames(gid);tbShift(gid);tbInWay(gid,due).forEach(x=>{if(x.sp)return;x.st='cancel';x.why=TB_T('The new stage is being built','ปิดสร้างเวทีใหม่');x.ex=1});
 ui.tbPick=null;ui.tbNm=null;ui.tbRe=null;return true}
function tbBuildAsk(gid,lay){const g=grp(gid),C=TB_CFG[lay],P=g&&g.thB;if(!g||!C||P&&(P.st!='done'||P.lay==lay))return;if(S.money<C.cost)return toast(tbPoor(C),'err');const due=S.day+C.days;if(P&&tbHold(gid,due))return toast(tbHoldT(),'err');
 const L=P?tbInWay(gid,due):[],sp=L.filter(x=>x.sp).length,nc=L.length-sp;
 ask(P?TB_T(`Rebuild the stage of ${P.name} as ${tbLN(lay)}? ${yen(C.cost)} is paid now and it reopens on ${tbDate(due)} (${C.days} days). There are no performances until then: ${nc} scheduled show(s) are cancelled${sp?` and ${sp} special Stage(s) move to after the opening`:''}.`,`เปลี่ยนเวทีของ ${P.name} เป็นแบบ ${tbLN(lay)} ใช่ไหม? จ่าย ${yen(C.cost)} ตอนนี้ และเปิดใช้วันที่ ${tbDate(due)} (${C.days} วัน) ระหว่างนั้นงดแสดง รอบที่จัดไว้ ${nc} รอบจะถูกยกเลิก${sp?` และสเตจพิเศษ ${sp} รอบจะเลื่อนไปหลังวันเปิด`:''}`)
  :TB_T(`Build the ${tbLN(lay)} design for ${g.name}? ${yen(C.cost)} is paid now and it opens on ${tbDate(due)} (${C.days} days). Choosing another stage later costs a new construction.`,`สร้างเธียเตอร์แบบ ${tbLN(lay)} ให้ ${g.name} ใช่ไหม? จ่าย ${yen(C.cost)} ตอนนี้ และเปิดใช้วันที่ ${tbDate(due)} (${C.days} วัน) ถ้าจะเปลี่ยนเวทีภายหลังต้องจ่ายและสร้างใหม่`),
 ()=>{if(tbBuild(gid,lay)){toast(TB_T(`Construction has started. It opens on ${tbDate(due)}.`,`เริ่มก่อสร้างแล้ว เปิดใช้วันที่ ${tbDate(due)}`));render()}},TB_T('Pay and build','จ่ายเงินและเริ่มสร้าง'))}
// one name for the whole building (every team of the group shows it)
function tbNames(gid){const B=tbB(gid);if(B)tbKeysOf(gid).forEach(k=>{const T=thS().T[k.key];if(T)T.name=B.name})}
{const f=thName;thName=function(v){const B=tbB(tbGid(thCur())),n=String(v).replace(/[<>]/g,'').trim().slice(0,40);if(B&&n){B.name=n;tbNames(tbGid(thCur()))}return f.apply(this,arguments)}}
{const f=thOf;thOf=function(key){const nw=!(S.th&&S.th.T&&S.th.T[key]),T=f.apply(this,arguments);if(nw&&T){const B=tbB(tbGid(key));if(B)T.name=B.name}return T}}
// special programs already on the schedule wait for the opening day
function tbShift(gid){const B=tbB(gid),H=thS(),K=new Set(tbKeysOf(gid).map(k=>k.key));if(!B||B.st!='build')return;H.sh.filter(x=>x.st=='sched'&&x.sp&&K.has(x.k)&&x.day<=B.due).sort((a,b)=>a.day-b.day).forEach(x=>{const was=x.day;
  for(let d=B.due+1;d<B.due+90;d++)if(!thForbid(d)&&!H.sh.some(z=>z!==x&&z.st!='cancel'&&z.day==d&&z.sl=='e'&&K.has(z.k))){x.day=d;x.sl='e';break}
  if(x.day==was)return;x.sp.moved=(x.sp.moved||0)+1;(x.sp.mids||[]).forEach(id=>{const m=get(id);if(m&&m.grad&&x.sp.kind=='grad'&&m.grad.target!=null&&m.grad.target<x.day)m.grad.target=x.day});
  thN(`<li>${TB_T(`The ${x.sp.kind=='grad'?'Graduation':'Birthday'} Stage planned for ${tbDate(was)} waits for the new theater: <b>${tbWd(x.day)}</b>.`,`${x.sp.kind=='grad'?'สเตจจบการศึกษา':'สเตจวันเกิด'}ที่วางไว้วันที่ ${tbDate(was)} เลื่อนไปหลังเธียเตอร์เปิด: <b>${tbWd(x.day)}</b>`)}</li>`)})}
function tbFinish(g){const B=g.thB;if(!B||B.st!='build'||S.day<B.due)return;B.st='done';B.done=S.day;const t=(finLedger().tx||[]).find(x=>x.id==B.tx);if(t){t.note='Completed';if(t.th){t.th.st='done';t.th.done=S.day}}
 gsWith(g.id,()=>{tbNames(g.id);thKeys().forEach(k=>{try{thGen(k.key)}catch(e){console.error(e)}})});
 CTQ.push(`<div class="tbopen" data-notr><h2 class="ht">${esc(TB_T(`${B.name} is open`,`${B.name} เปิดแล้ว`))}</h2>${tbSvg(B.lay,TB_CV[B.lay],tbArtO(g.id))}<p class="st">${esc(TB_T(`${B.n?'':`${g.name} owns this theater from today. `}${B.n?'The new stage is ready and performances start again.':'Teams with an active Stage can perform from tomorrow.'}`,`${B.n?'เวทีใหม่พร้อมแล้ว กลับมาแสดงได้ตามตาราง':`${g.name} เป็นเจ้าของเธียเตอร์นี้ตั้งแต่วันนี้ ทีมที่มีสเตจอยู่แล้วแสดงได้ตั้งแต่พรุ่งนี้`}`))}</p></div>`)}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{if(S){if(!S.thBv)tbMigrate();(S.groups||[]).forEach(g=>{if(g.thB)tbFinish(g)})}}catch(e){console.error(e)}return r}}

// ---- only a completed theater can hold performances ------------------------------------------------------------------
const tbWhy=gid=>tbSt(gid)=='build'?TB_T(`The theater is under construction until ${tbDate(tbB(gid).due)}.`,`เธียเตอร์ยังก่อสร้างอยู่ถึง ${tbDate(tbB(gid).due)}`):TB_T('This group has no theater yet. Build one first.','วงนี้ยังไม่มีเธียเตอร์ ต้องสร้างก่อน');
// while it is being built, shows can be planned for the days after the opening
let TB_GEN=0;
{const f=thGen;thGen=function(key){const g=tbGid(key),B=g!=null&&tbB(g);if(g==null||B&&B.st=='done')return f.apply(this,arguments);if(!B)return;const sc=thOf(key).sched;if(sc&&sc.rw)for(let w=thWeek(S.day);w+6<=B.due;w+=7)sc.rw[w]=1;TB_GEN++;try{return f.apply(this,arguments)}finally{TB_GEN--}}}
{const f=thSlotErr;thSlotErr=function(key,d){const g=tbGid(key);if(g!=null&&!tbDone(g)){const B=tbB(g);if(!B||d<=B.due)return TB_GEN?'Already closed for construction.':tbWhy(g)}return f.apply(this,arguments)}}
{const f=thPerform;thPerform=function(x){const gid=x&&x.st=='sched'?tbGid(x.k):null;
 if(gid!=null&&!tbDone(gid)){if(x.sp&&tbSt(gid)=='build'){tbShift(gid);if(x.day>S.day)return}if(x.sp)try{spCancel(x,TB_T('the group has no theater','วงยังไม่มีเธียเตอร์'))}catch(e){console.error(e)}x.st='cancel';x.why='No completed theater';x.ex=1;return}
 const n0=thS().pf.length,r=f.apply(this,arguments);try{if(gid!=null&&thS().pf.length>n0){const rec=thS().pf.at(-1),B=tbB(gid);rec.tb=[gid,B.lay];const s=thStage(rec.st);(s&&s.debut==rec.day&&s.debutPics||[]).forEach(p=>p.tb=p.tb||rec.tb)}}catch(e){console.error(e)}return r}}
// the online membership shows theater performances: without any completed theater it neither grows nor bills
{const f=thMonthly;thMonthly=function(){if(!tbAny())return;return f.apply(this,arguments)}}
// an owned building has maintenance instead of the flat lease of the old system, posted to its own group
{const f=finOpsPlan;finOpsPlan=function(){const P=f.apply(this,arguments);P.rows=P.rows.filter(r=>r[0]!='Theater lease');(S.groups||[]).forEach(g=>{const B=!g.dis&&tbB(g.id);if(B&&B.st=='done')P.rows.push([`Theater maintenance: ${B.name}`,'ops',TB_CFG[B.lay].up,g.id])});return P}}
finOps=function(ym){const P=finOpsPlan(),main=FIN_GID!=null?FIN_GID:(S.groups.find(finRealGroup)||{}).id;let t=0;P.rows.forEach(([n,c,a,g])=>{if(a>0&&finPost({a:-a,l:`${n} (${ym})`,cat:c,key:`op:${ym}:${g!=null?'thb'+g:n}`,proj:g!=null?'theater:'+tbB(g).name:null,gid:g!=null?g:main})){t+=a;if(g!=null){const B=tbB(g);B.up=[...(B.up||[]),[ym,a]].slice(-60);B.upT=(B.upT||0)+a}}});return t};

// ---- finance: category and history entry -----------------------------------------------------------------------------
FIN_EXP.thcon='Theater Construction';try{FIN_TH['Theater Construction']='ก่อสร้างเธียเตอร์'}catch(e){}
const tbTxInfo=t=>t.th?`${esc(t.th.name)} · ${esc(t.th.group)} · ${esc(tbLN(t.th.lay))} · ${tbStN(t.th.st)}`:'';
{const f=V.finances;V.finances=function(){let h=f.apply(this,arguments);try{(finLedger().tx||[]).filter(t=>t.th).forEach(t=>{h=h.replace(new RegExp(`(<small>${t.id}</small></span><span class="fntxl">)[^<]*(<small>)`),(z,a,b)=>`${a}${esc(t.th.re?TB_T('New theater stage','สร้างเวทีใหม่'):TB_T('Theater construction','ก่อสร้างเธียเตอร์'))}<small data-notr>${tbTxInfo(t)}</small>${b}`)})}catch(e){console.error(e)}return h}}

// ---- older saves: every group owns the Original AKB48 stage and goes on performing -------------------------------
// S.thBv 1 was the first version, which took the old theaters away: those groups get theirs now, and money paid for the
// same layout is returned.
function tbMigrate(){if(!S||!S.groups)return;if((S.thBv|0)<2){const v1=S.thBv==1,note=S.thBnote;S.thBv=2;delete S.thBnote;
  tbReal().forEach(g=>{const B=g.thB;if(B&&TB_LAY[B.lay]){if(!(v1&&note&&B.lay=='akb0'&&!B.auto))return;
    if(B.cost>0)finPost({a:B.cost,l:`Theater construction refund: ${B.name}`,cat:'thcon',gid:g.id,key:'threfund:'+g.id,proj:'theater:'+B.name,type:'Theater construction'});const t=(finLedger().tx||[]).find(x=>x.id==B.tx);if(t){t.note='Completed';if(t.th)t.th.st='done'}Object.assign(B,{st:'done',done:B.done!=null?B.done:S.day,auto:1,cost:0});return}
   const k=tbKeysOf(g.id)[0],T=k&&thS().T[k.key];g.thB={v:1,st:'done',auto:1,lay:'akb0',name:(T&&T.name||`${g.name} Theater`).slice(0,40),cost:0,days:0,start:S.day,due:S.day,done:S.day,tx:null,up:[]}})}
 (S.groups||[]).forEach(g=>{const B=g.thB;if(!B)return;if(typeof B!='object'||!TB_LAY[B.lay]||!['build','done'].includes(B.st)){delete g.thB;return}B.up=Array.isArray(B.up)?B.up:[];if(B.st=='build'&&!isFinite(B.due))B.due=S.day;if(!B.name)B.name=`${g.name} Theater`})}
// a new game starts without a theater
{const f=newGame;newGame=function(){const r=f.apply(this,arguments);if(S){S.thBv=2;(S.groups||[]).forEach(g=>delete g.thB)}return r}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{tbMigrate()}catch(e){console.error(e)}return r}}

// ---- pages -------------------------------------------------------------------------------------------------------------
const tbPic=(lay,gid,m)=>tbSvg(lay,m==null?TB_CV[lay]:m,tbArtO(gid));
function tbLights(lay,gid){const D=TB_LAY[lay];ui.mod={t:'html',h:`<div data-notr><h2 class="ht">${esc(tbLN(lay))}</h2><p class="st">${TB_T('Every light the stage uses. Songs get different lights.','ไฟเวทีทุกแบบของเธียเตอร์นี้ แต่ละเพลงใช้ไฟต่างกัน')}</p><div class="tblt">${D.m.map((n,i)=>`<figure>${tbPic(lay,gid,i)}<figcaption>${esc(TB_T(n[0],n[1]))}</figcaption></figure>`).join('')}</div></div>`};render()}
function tbRows(gid){const B=tbB(gid),g=grp(gid),C=TB_CFG[B.lay],r=(a,b)=>`<div><small>${a}</small><b>${b}</b></div>`;return`<div class="tbinfo">${r(TB_T('Theater','เธียเตอร์'),esc(B.name))}${r(TB_T('Owner','เจ้าของ'),esc(g.name))}${r(TB_T('Design','แบบเวที'),esc(tbLN(B.lay)))}${r(TB_T('Status','สถานะ'),tbStN(B.st))}${B.auto?'':r(TB_T('Construction cost','ค่าก่อสร้าง'),yen(B.cost))+r(TB_T('Started','เริ่มสร้าง'),tbDate(B.start))}${B.st=='done'?(B.auto?'':r(TB_T('Completed','สร้างเสร็จ'),tbDate(B.done)))+r(TB_T('Maintenance','ค่าดูแล'),`${yen(C.up)} ${TB_T('a month','ต่อเดือน')} · ${TB_T('paid','จ่ายแล้ว')} ${yen(B.upT||0)}`):r(TB_T('Opens','เปิดใช้'),tbDate(B.due))+r(TB_T('Time left','เหลือเวลา'),TB_T(`${Math.max(0,B.due-S.day)} day(s)`,`${Math.max(0,B.due-S.day)} วัน`))}${(B.hist||[]).length?r(TB_T('Former stages','เวทีก่อนหน้า'),B.hist.map(h=>esc(tbLN(h.lay))).join(', ')):''}</div>`}
function tbAllHtml(gid){const L=tbReal();if(L.length<2)return'';return`<section class="tball"><h3>${TB_T('Theaters of the company','เธียเตอร์ของทุกวง')}</h3>${L.map(g=>{const B=tbB(g.id),st=tbSt(g.id);return`<button type="button" class="${g.id==gid?'on':''}" onclick="${g.id==gid?'':`gsSelect(${g.id});goView('thov')`}">${gsLogo(g,34)}<span><b>${esc(g.name)}</b><small>${B?esc(tbLN(B.lay)):TB_T('No theater','ยังไม่มีเธียเตอร์')}</small></span><em class="tbst ${st}">${tbStN(st)}${st=='build'?' · '+TB_T(`${B.due-S.day} d`,`${B.due-S.day} วัน`):''}</em></button>`}).join('')}</section>`}
function tbPage(gid){const g=grp(gid),B=tbB(gid),R=B&&B.st=='done'?B:null; // R: choosing a new stage for a finished theater
 if(B&&!R){const p=Math.max(0,Math.min(100,Math.round((S.day-B.start)/Math.max(1,B.due-B.start)*100)));
  return`<div class="c tbx" data-notr><h2 class="ht">${esc(B.name)}</h2><div class="tbwip">${tbPic(B.lay,gid)}<span class="tbst build">${tbStN('build')}</span></div><div class="tbbar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div><p><b>${TB_T(`Opens ${tbDate(B.due)}, in ${Math.max(0,B.due-S.day)} day(s)`,`เปิดใช้ ${tbDate(B.due)} อีก ${Math.max(0,B.due-S.day)} วัน`)}</b> · ${p}%</p><p class="st">${TB_T('No performances until the opening. You can prepare Stages, formations and costumes now and plan shows for the days after it.','งดแสดงจนกว่าเวทีจะเปิด ระหว่างนี้เตรียมสเตจ ตำแหน่ง และชุดไว้ก่อนได้ และวางรอบแสดงหลังวันเปิดได้')}</p>${tbRows(gid)}<div class="row"><button class="b s" onclick="tbLights('${B.lay}',${gid})">${TB_T('See every light','ดูไฟเวทีทุกแบบ')}</button><button class="b s p" onclick="goView('thstage')">${TB_T('Prepare Stages','เตรียมสเตจ')}</button></div>${tbAllHtml(gid)}</div>`}
 const k=ui.tbPick&&TB_CFG[ui.tbPick]&&!(R&&R.lay==ui.tbPick)?ui.tbPick:null,C=k&&TB_CFG[k],nm=ui.tbNm&&ui.tbNm.g==gid?ui.tbNm.v:R?R.name:`${g.name} Theater`;
 return`<div class="c tbx" data-notr><h2 class="ht">${esc(R?TB_T(`Choose a new stage for ${R.name}`,`เลือกเวทีใหม่ให้ ${R.name}`):TB_T(`Build a theater for ${g.name}`,`สร้างเธียเตอร์ให้ ${g.name}`))}</h2><p>${R?TB_T('Cost and time are the same as for a first construction. There are no performances until the new stage opens.','ค่าใช้จ่ายและเวลาเท่ากับตอนสร้างเธียเตอร์ และงดแสดงจนกว่าเวทีใหม่จะเปิด'):TB_T('Choose one design. You can choose another later, which is a new construction. Every design holds 300 people.','เลือกได้หนึ่งแบบ ภายหลังเปลี่ยนเวทีได้โดยจ่ายและสร้างใหม่ ทุกแบบจุผู้ชม 300 คน')}</p>${R?`<div class="row"><button class="b s" onclick="ui.tbRe=null;ui.tbPick=null;render()">${TB_T('Keep the current stage','ใช้เวทีเดิมต่อ')}</button></div>`:''}
 <div class="tbgrid" role="radiogroup" aria-label="${TB_T('Theater design','แบบเธียเตอร์')}">${TB_ORD.map(l=>{const c=TB_CFG[l];return`<button type="button" role="radio" aria-checked="${k==l}" class="tbcard ${k==l?'on':''}" ${R&&R.lay==l?'disabled':''} onclick="ui.tbPick='${l}';render()">${tbPic(l,gid)}<span class="tbct"><b>${esc(tbLN(l))}</b><small>${esc(TB_T(...TB_LAY[l].d))}</small>${R&&R.lay==l?`<span class="tbst done">${TB_T('In use','ใช้อยู่')}</span>`:''}<span class="tbfx"><b>${yen(c.cost)}</b><span>${TB_T(`${c.days} days`,`${c.days} วัน`)}</span><span>${TB_T('upkeep','ค่าดูแล')} ${yen(c.up)}${TB_T('/month','/เดือน')}</span></span></span></button>`}).join('')}</div>
 ${k?`<section class="tbok"><div><b>${esc(tbLN(k))}</b><span>${yen(C.cost)} · ${TB_T(`opens ${tbDate(S.day+C.days)}`,`เปิดใช้ ${tbDate(S.day+C.days)}`)}</span><small>${TB_T('Company funds after paying','เงินบริษัทหลังจ่าย')} ${yen(S.money-C.cost)}</small></div><label>${TB_T('Theater name','ชื่อเธียเตอร์')}<input maxlength="40" value="${esc(nm)}" onchange="ui.tbNm={g:${gid},v:this.value.replace(/[<>]/g,'').trim()}"></label><button class="b s" onclick="tbLights('${k}',${gid})">${TB_T('See every light','ดูไฟเวทีทุกแบบ')}</button><button class="b p" ${S.money<C.cost?'disabled':''} onclick="tbBuildAsk(${gid},'${k}')">${R?TB_T('Build this stage','สร้างเวทีนี้'):TB_T('Build this theater','สร้างเธียเตอร์นี้')}</button>${S.money<C.cost?`<small class="tbbad">${TB_T(`${yen(C.cost-S.money)} short`,`เงินขาดอีก ${yen(C.cost-S.money)}`)}</small>`:''}</section>`:''}${tbAllHtml(gid)}</div>`}
function tbReOpen(gid){ui.tbRe=gid;ui.tbPick=null;ui.tbNm=null;goView('thov')}
const tbReBtn=gid=>`<button class="b s p" onclick="tbReOpen(${gid})">${TB_T('Choose a new stage','เลือกเวทีใหม่')}</button>`;
const tbGate=()=>{const g=gsAg();return grp(g)&&!uOf(g)&&!tbDone(g)?g:null};
{const f=V.thov;V.thov=function(){const g=tbGate();if(g!=null)return tbPage(g);if(ui.tbRe!=null&&ui.tbRe==gsAg()&&tbDone(ui.tbRe))return tbPage(ui.tbRe);let h=f.apply(this,arguments);try{const gid=gsAg(),B=tbB(gid);if(B)h+=`<div class="c tbx" data-notr><h3>${TB_T('The building','ข้อมูลเธียเตอร์')}</h3>${tbRows(gid)}<div class="row">${tbReBtn(gid)}<button class="b s" onclick="tbLights('${B.lay}',${gid})">${TB_T('See every light','ดูไฟเวทีทุกแบบ')}</button></div>${tbAllHtml(gid)}</div>`}catch(e){console.error(e)}return h}}
{const f=V.thsched;V.thsched=function(){const g=tbGate();return g!=null&&tbSt(g)!='build'?tbPage(g):(g!=null?tbBan(g):'')+f.apply(this,arguments)}}
const tbBan=g=>`<div class="c tbban" data-notr><span>${esc(tbWhy(g))} ${TB_T('You can still prepare Stages.','ระหว่างนี้เตรียมสเตจไว้ก่อนได้')}</span><button class="b s p" onclick="goView('thov')">${tbSt(g)=='build'?TB_T('See progress','ดูความคืบหน้า'):TB_T('Build Theater','สร้างเธียเตอร์')}</button></div>`;
['thstage','thset','thaud'].forEach(v=>{const f=V[v];V[v]=function(){const h=f.apply(this,arguments),g=tbGate();return g!=null?tbBan(g)+h:h}});
{const f=thTransOpen;thTransOpen=function(){const g=tbGate();if(g!=null&&tbSt(g)!='build'){toast(tbWhy(g),'err');return}return f.apply(this,arguments)}}
{const f=spxActivate;spxActivate=function(){const g=tbGate();if(g!=null){toast(tbWhy(g),'err');return}return f.apply(this,arguments)}}
{const f=hgErr;hgErr=function(H){const E=f.apply(this,arguments);try{const m=get(H.mid),g=m&&gsGid(m),B=g!=null&&tbB(g);if(g!=null&&(!B||B.st=='build'&&H.day!=null&&H.day<=B.due))E.push(tbWhy(g))}catch(e){console.error(e)}return E}}
// group page: status and the way to build
{const f=V.groups;V.groups=function(){const h=f.apply(this,arguments);try{const gid=gsAg(),g=grp(gid);if(!g||uOf(gid)||g.dis)return h;const B=tbB(gid),st=tbSt(gid);return h+`<section class="c tbgrp" data-notr>${B?`<div class="tbgp">${tbPic(B.lay,gid)}</div>`:''}<div><h3>${TB_T('Theater','เธียเตอร์')} · ${esc(g.name)}</h3><span class="tbst ${st}">${tbStN(st)}</span><p class="st">${B?esc(B.name)+' · '+esc(tbLN(B.lay))+(st=='build'?' · '+TB_T(`opens ${tbDate(B.due)}`,`เปิดใช้ ${tbDate(B.due)}`):''):TB_T('This group cannot hold theater performances yet.','วงนี้ยังจัดการแสดงเธียเตอร์ไม่ได้')}</p><button class="b s ${B?'':'p'}" onclick="goView('thov')">${B?TB_T('Open theater','ไปที่เธียเตอร์'):TB_T('Build Theater','สร้างเธียเตอร์')}</button>${st=='done'?tbReBtn(gid):''}</div></section>`}catch(e){console.error(e);return h}}}

// ---- the stage with its performers ---------------------------------------------------------------------------------------
let TB_CX=null; // {g,l,song,mood,click,sel} while a picture of a theater is drawn
function tbIn(cx,fn){const p=TB_CX;TB_CX=cx;try{return fn()}finally{TB_CX=p}}
const tbMood=(l,cx)=>{const o=cx.song!=null&&S.songs[cx.song];if(cx.mood!=null)return cx.mood;if(o&&o.tbL!=null)return o.tbL;return cx.t||o?tbHash('m'+(cx.t||o.title||''))%TB_LAY[l].m.length:TB_CV[l]};
// where everyone stands: [{id, x −1…1, t 0 back … 1 front}] — the saved Dance Formation of the song, or its rows
function tbPlaces(ids,rows,nc,song){const o=song!=null&&S.songs[song],d=o&&o.df;
 if(d&&dfValid(d)&&ids.length&&ids.every(id=>d.pos[id])){const P=ids.map(id=>d.pos[id]),y0=Math.min(...P.map(p=>p.y)),y1=Math.max(...P.map(p=>p.y)),w=d.stage.w/2,D=Math.max(d.stage.d*.62,y1-y0);return{df:1,L:ids.map((id,i)=>({id,x:Math.max(-.94,Math.min(.94,P[i].x/w)),t:.93-(P[i].y-y0)/D*.84}))}}
 let R=(rows||[]).slice();if(R.reduce((a,b)=>a+b,0)!=ids.length)R=ids.length?[ids.length]:[];R=stSplitCounts(R,12).filter(n=>n>0);const RN=R.length,L=[],dy=RN>1?Math.min(.42,.86/(RN-1)):0;let a=0,par=0;
 R.forEach((n,r)=>{const row=thArr(ids.slice(a,a+n));par=r&&R[r-1]==n?par^1:0;const st=Math.min(.3,1.72/Math.max(1,n));row.forEach((id,i)=>L.push({id,x:(i-(n-1)/2)*st+(par?st/2:0),t:(RN==1?.72:.93)-dy*r+(r==0&&ids.indexOf(id)<nc?.05:0)}));a+=n});return{L,m:Math.max(1,...R),RN}}
function tbStage(cx,ids,rows,nc,cdOf,poseOf,mic,w,deco){ids=ids.filter(id=>get(id));const A=tbArt(cx.l,tbMood(cx.l,cx),tbArtO(cx.g)),P=tbPlaces(ids,rows,nc,cx.song),k=t=>.82+.18*t,X=(x,t)=>A.cx+x*(A.wb+(A.wf-A.wb)*t)*.95,Y=t=>A.yb+6+(A.yf-A.yb-10)*t;
 let ww=84;if(P.df){P.L.forEach((p,i)=>P.L.forEach((q,j)=>{if(j>i&&Math.abs(p.t-q.t)<.12){const g=Math.abs(X(p.x,p.t)-X(q.x,q.t));if(g>4)ww=Math.min(ww,Math.max(34,g*1.25))}}))}else ww=Math.min(84,2*A.wb*.95*Math.min(.3,1.72/P.m)/2*1.24,P.RN>1?(A.yf-A.yb-10)*Math.min(.42,.86/(P.RN-1))*2.5+12:99);
 const cen=new Set(ids.slice(0,nc));let fg='';P.L.slice().sort((a,b)=>a.t-b.t).forEach(p=>{const m=get(p.id),a=ap(m),z=ww*k(p.t),x=X(p.x,p.t),y=Y(p.t),cd=cdOf(p.id),ps=poseOf(p.id),c=cen.has(p.id),i=ids.indexOf(p.id);
  const F=`<ellipse cx="${x.toFixed(1)}" cy="${(y+1).toFixed(1)}" rx="${(z*.32).toFixed(1)}" ry="${(z*.07).toFixed(1)}" fill="${cx.sel===i?'#7fe3b0':'#000'}" opacity="${cx.sel===i?.95:.34}"/>`+stFig(m,x,y,z,fig(m,{pose:ps!=null?ps:c?3:0,of:a.of,oh:a.oh,ac:a.ac,ex:2,...(mic?{prop:1}:{}),...(cd?{cd}:{})})+(deco?deco(m)||'':''));
  fg+=cx.click?`<g class="tbm" role="button" tabindex="0" aria-label="${esc(m.name)}" onclick="${cx.click(i)}" onkeydown="if(event.key=='Enter')this.dispatchEvent(new MouseEvent('click',{bubbles:true}))">${F}</g>`:F});
 return`<svg class="thart tbart" viewBox="0 0 ${TB_W} ${TB_H}" ${w?`width="${w}"`:''} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(tbLN(cx.l))}">${A.b}${fg}<rect width="${TB_W}" height="${TB_H}" fill="${A.tint}" opacity=".05" pointer-events="none"/><g pointer-events="none">${A.f}</g>${ids.length?'':`<text x="${A.cx}" y="${A.yf-34}" text-anchor="middle" fill="#fff" font-size="20">${esc(TB_T('No performers yet','ยังไม่มีผู้แสดง'))}</text>`}</svg>`}
{const f=thStageSvg;thStageSvg=function(o,ids,rows,nc,cdOf,poseOf,mic,hue,w,deco){if(TB_CX&&TB_LAY[TB_CX.l])try{return tbStage(TB_CX,ids||[],rows,nc,cdOf,poseOf,mic,w,deco)}catch(e){console.error(e)}return f.apply(this,arguments)}}
// the group's own building in the lobby and in the previews of its Stages (also while it is being built)
const tbCxOf=(key,song)=>{const g=tbGid(key),B=g!=null&&tbB(g);return B?{g,l:B.lay,song}:null};
{const f=thArt;thArt=function(s,it){const a=arguments,cx=tbCxOf(s?s.k:thCur(),it&&it.song);return cx?tbIn(cx,()=>f.apply(this,a)):f.apply(this,a)}}
// photos: the building of that day
const tbPicCx=p=>p&&p.tb&&TB_LAY[p.tb[1]]?{g:p.tb[0],l:p.tb[1],t:p.title,song:p.sg}:null;
{const f=thPicSvg;thPicSvg=function(p){const a=arguments,cx=tbPicCx(p);return cx?tbIn(cx,()=>f.apply(this,a)):f.apply(this,a)}}
{const f=thPicsFrom;thPicsFrom=function(rec){const L=f.apply(this,arguments),I=(S.th.snap[rec.snap]||[]).filter(x=>x.k=='song'),g=tbGid(rec.k),B=g!=null&&tbB(g);L.forEach((p,i)=>{if(I[i])p.sg=I[i].song;if(B&&B.st=='done')p.tb=[g,B.lay]});return L}}
{const f=thPerfPics;thPerfPics=function(rec){const L=f.apply(this,arguments);if(rec&&rec.tb)L.forEach(p=>p.tb=rec.tb);return L}}
const tbLazy=(L,rec)=>rec&&rec.tb&&Array.isArray(L)?L.map(p=>({...p,svg:()=>tbIn({g:rec.tb[0],l:rec.tb[1],t:p.cap},p.svg)})):L;
{const f=tf7BdPics;tf7BdPics=function(rec){return tbLazy(f.apply(this,arguments),rec)}}
{const f=g4Pics;g4Pics=function(rec){return tbLazy(f.apply(this,arguments),rec)}}
// Setlist › Dance formation: the chosen stage with everyone on her place; tap two members to swap them
function tbFormPic(s){const it=thAll(s).find(x=>x.id==ui.thsi)||null,cx0=tbCxOf(s.k,it&&it.song);if(!cx0)return'';const ed=it&&(s.fmode=='song'||it.fo||thPt(it)=='unit')?it:null,M=ed||it?thMem(s,ed||it):thBase(s).map(m=>m.id),F=thForm(s,ed||it||{k:'song',pt:'team',mem:null,center:s.center,center2:s.center2,id:'g'},M),nc=F.c2!=null?2:F.c!=null?1:0,G=it&&!ed&&!it.center&&M.length==thBase(s).length?thForm(s,{k:'song',pt:'team',mem:null,center:s.center,center2:s.center2,id:'g'},thBase(s).map(m=>m.id)):F,can=!it||!!ed||G!=F&&F.o.every(id=>G.o.includes(id)),o=it&&S.songs[it.song],df=o&&o.df&&dfValid(o.df)&&F.o.length&&F.o.every(id=>o.df.pos[id]),D=TB_LAY[cx0.l],cur=tbMood(cx0.l,cx0),cv=it||thCoverIt(s);
 const sc=thStageCz(s),cd=id=>it?(it.cz||it.cdz?thCzOf(it,id):sc?thStageCzOf(s,id):null):(sc?thStageCzOf(s,id):null)||(cv?thCzOf(cv,id):null);
 const cx={...cx0,sel:can&&ui.thsw!=null?F.o.indexOf(G.o[ui.thsw]):null,click:can?i=>`thFormPick(${ed?`'${ed.id}'`:'null'},${G.o.indexOf(F.o[i])})`:null};
 return`<div class="tbform" data-notr><div class="tbfs">${tbIn(cx,()=>thStageSvg(++PTC[0],F.o,F.rows,nc,cd,()=>null,0,null,null,null))}</div><div class="row"><b>${esc(tbLN(cx0.l))}</b>${tbSt(cx0.g)=='build'?`<span class="tbst build">${tbStN('build')}</span>`:''}${o?`<label class="st">${TB_T('Stage light','ไฟเวที')} <select onchange="tbLight('${it.song}',this.value)">${D.m.map((n,i)=>`<option value="${i}" ${cur==i?'selected':''}>${esc(TB_T(n[0],n[1]))}</option>`).join('')}</select></label>`:''}</div><p class="st">${df?TB_T('Positions follow the saved Dance Formation of this song.','ตำแหน่งยืนตาม Dance Formation ที่บันทึกไว้ของเพลงนี้'):TB_T('Positions follow the rows below.','ตำแหน่งยืนตามแถวด้านล่าง')}${can?' '+TB_T('Tap two members to swap them.','แตะเมมเบอร์สองคนเพื่อสลับที่กัน'):''}</p></div>`}
function tbLight(song,v){const o=S.songs[song];if(!o)return;o.tbL=+v|0;render()}
{const f=thFormTab;thFormTab=function(s){const h=f.apply(this,arguments);try{const p=tbFormPic(s),i=p?h.indexOf('<div class="thstagef">'):-1;return i<0?h:h.slice(0,i)+p+h.slice(i)}catch(e){console.error(e);return h}}}
// Dance Formation editor, front view: the theater of the Stage this song belongs to
function tbDfCx(D){if(!D||!D.st||!D.st.s)return null;return tbCxOf(D.st.s.k,D.o.id)}
function tbDfArt(D,cx){const k=cx.l+tbMood(cx.l,cx);if(!D.tbA||D.tbA.k!=k)D.tbA={k,a:tbArt(cx.l,tbMood(cx.l,cx),{...tbArtO(cx.g),id:'df'})};return D.tbA.a}
const tbDfKb=(A,g,s)=>Math.max((g.x({x:s.w/2,y:s.d})-g.x({x:-s.w/2,y:s.d}))/2/A.wb,g.W/TB_W);
// the front view gets room above the members, so that the whole back wall and the sign of the theater are visible
{const f=dfGeo;dfGeo=function(D,h){const g=f.apply(this,arguments);try{if(g.k!='front')return g;const cx=tbDfCx(D);if(!cx)return g;const A=tbDfArt(D,cx),s=D.d.stage,e=Math.max(0,A.yb*tbDfKb(A,g,s)-g.y({x:0,y:s.d}));if(e>0){const y=g.y;g.H+=e;g.y=p=>y(p)+e}}catch(e){console.error(e)}return g}}
{const f=dfScene;dfScene=function(){const r=f.apply(this,arguments);try{const D=dfD(),cx=tbDfCx(D);if(!cx)return r;const A=tbDfArt(D,cx),s=D.d.stage;
 DFH.forEach(h=>{const g=h.g;if(!g||h.k!='front')return;const u='tbd'+(h.mini?1:0),X=(x,y)=>g.x({x,y}),y0=g.y({x:0,y:0}),y1=g.y({x:0,y:s.d}),kf=(X(s.w/2,0)-X(-s.w/2,0))/2/A.wf,kb=tbDfKb(A,g,s),ky=(y0-y1)/(A.yf-A.yb),c=g.W/2,b=A.b.replace(/tbdf/g,u),old=h.bg.innerHTML,k=old.indexOf('Z" fill="#cdb7ea"'),e=old.indexOf('</path>',k)+7;
  h.bg.innerHTML=`<rect width="${g.W}" height="${g.H}" fill="#0a0810"/><defs><g id="${u}g">${b}</g><clipPath id="${u}w"><rect width="${TB_W}" height="${A.yb}"/></clipPath><clipPath id="${u}f"><rect y="${A.yb}" width="${TB_W}" height="${A.yf-A.yb}"/></clipPath></defs><g transform="translate(${c-A.cx*kb} ${y1-A.yb*kb}) scale(${kb})"><use href="#${u}g" clip-path="url(#${u}w)"/></g><g transform="translate(${c-A.cx*kf} ${y1-A.yb*ky}) scale(${kf} ${ky})"><use href="#${u}g" clip-path="url(#${u}f)"/></g>`+(k>0?old.slice(e):'')})}catch(e){console.error(e)}return r}}
