// =====================================================================================
//  Concert v2 — Venue Progression, Dynamic Ticket Demand, Tokyo Dome Endgame & Concert Legacy
// -------------------------------------------------------------------------------------
//  Extends the existing Concert System (concert.js / concert2.js / concert-ui.js); one system, same records.
//  PART 1 · Venue progression: every venue of the existing database (CC_V, capacities / prices unchanged) belongs to
//    one of six tiers (Live House → Concert Hall → Arena → Major Arena → Stadium → Tokyo Dome). A group unlocks the next
//    tier through achievements in four areas — popularity (industry ranking), discography (singles, sales, chart),
//    concert history (a well-attended concert in the tier below) and fanbase (Japanese core fans + a real one-show
//    ticket-demand assessment). No waiting periods, no total-fan threshold. Unlocks are permanent (S.cc.vp).
//  PART 2 · Ticket demand: ccDemand is now an EVENT model. For each fan segment (the existing fan identities of S.fb)
//    the single-show interest of every performance is read, then the segment's UNIQUE interested fans for the whole
//    event (more dates help a little, never proportionally) plus LIMITED repeat tickets (fan type, spending power,
//    diminishing per extra show) are shared out over the performances. The general walk-in audience no longer grows
//    with venue size. Each performance keeps its own demand, sales, waiting demand and revenue; sold-out shows pass
//    part of their unmet demand to dates that still have seats. Unique attendees vs repeat tickets are reported.
//  PART 3 · Tokyo Dome: own qualification (tier 6), a per-show demand gate (≥ 55,000 assessed demand for EVERY
//    performance), a financial gate (company funds ≥ all estimated expenses), a debut event (announcement, community,
//    member reactions, sold-out news, achievement), Concert Prestige (5 grades), permanent Concert Legacy per group,
//    and endgame objectives (multiple Dome shows, Dome anniversary, National Stadium Tour, Legendary Group Status).
//  Saves: new data lives in S.cc.vp / S.cc.leg / S.cc.cvq with safe defaults; old concerts are read, never rewritten
//    (legacy and unlocked tiers are rebuilt from the existing history on load).
// =====================================================================================
const CV_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
// ---- 1. tiers -------------------------------------------------------------------------------------------------------------------
const CV_TN=[null,['Live House','ไลฟ์เฮาส์'],['Concert Hall','คอนเสิร์ตฮอลล์'],['Arena','อารีน่า'],['Major Arena','เมเจอร์อารีน่า'],['Stadium','สเตเดียม'],['Tokyo Dome','โตเกียวโดม']];
const cvTN=t=>CV_T(...(CV_TN[t]||CV_TN[1]));
const CV_TIER={zsap:1,zdc:1,zhnd:1,zyok:1,zngy:1,znmb:1,zbay:1,zfuk:1,tifc:2,nhk:2,tifa:2,tgt:2,gaishi:3,budo:3,osakajo:3,yarena:3,karena:4,gmoa:4,gmos:5,vdome:5,fdome:5,kdome:5,nissan:5,tdome:6};
const cvTier=v=>{const V=typeof v=='string'?ccV(v):v;if(!V)return 1;return CV_TIER[V.id]||({lh:1,hall:2,lhall:2,arena:3,stad:5,dome:5}[V.cat]||1)};
const CV_REPV={2:'nhk',3:'budo',4:'gmoa',5:'gmos',6:'tdome'};
// requirements to unlock tier t (all must be met; concert history must come from the tier just below)
const CV_REQ={
 2:{pop:18,rank:0,sg:1,tot:0,best:0,no1:0,t10:0,ct:1,occ:.65,ps:500,dem:1800,core:1500,jp:0,money:0},
 3:{pop:32,rank:0,sg:3,tot:100000,best:0,no1:0,t10:0,ct:2,occ:.75,ps:2500,dem:5500,core:5000,jp:0,money:0},
 4:{pop:45,rank:12,sg:5,tot:300000,best:0,no1:0,t10:1,ct:3,occ:.8,ps:8000,dem:12000,core:15000,jp:.5,money:0},
 5:{pop:55,rank:6,sg:8,tot:800000,best:200000,no1:1,t10:2,ct:4,occ:.8,ps:16000,dem:24000,core:32000,jp:.55,money:0},
 6:{pop:65,rank:3,sg:10,tot:1500000,best:300000,no1:2,t10:3,ct:5,occ:.85,ps:30000,dem:55000,core:70000,jp:.6,money:1}};
const CV_DOME=55000;
const cvSpecial=C=>!!(C&&(C.ge||C.rh!=null||C.type=='ge'||C.type=='rh'));

// ---- state ----------------------------------------------------------------------------------------------------------------------
function cvS(){const X=ccS();if(!X)return null;if(!X.vp||typeof X.vp!='object')X.vp={};if(!X.leg||typeof X.leg!='object')X.leg={};if(!Array.isArray(X.cvq))X.cvq=[];if(!X.ach||typeof X.ach!='object')X.ach={};if(!X.cvmig){X.cvmig=1;X.list.forEach(c=>{if(c.status!='plan'){c.cvAnn=c.cvAnn||-1;if(c.status!='sales'&&c.status!='conf')c.cvSO=1}})}return X}
const cvDone=gid=>ccS().list.filter(c=>c.status=='done'&&c.host==gid&&c.fin&&c.fin.rev&&!cvSpecial(c));
function cvVP(gid){const X=cvS(),k=String(gid);if(!X.vp[k]){let t=1;cvDone(gid).forEach(c=>{t=Math.max(t,cvTier(c.vid))});X.vp[k]={t,at:{1:0},mig:1}}return X.vp[k]}

// ---- 2. dynamic event demand (replaces the per-performance model; same output shape) -------------------------------------------
const CV_U={casual:.27,oshi:.25,dedicated:.34,hardcore:.42,dormant:.24,collector:.34};     // unique interest vs. the old single-show rate
const CV_REP={casual:.05,oshi:.12,dedicated:.24,hardcore:.38,dormant:0,collector:.24};     // chance of a second ticket
const CV_GEN_CAP=6000; // walk-in (non-fan) audience basis no longer scales with venue size above this
const _cvDemand0=ccDemand;
let CV_CACHE=new Map();
function cvKey(C){try{return[C.id,C.vid,C.vcfg,C.host,C.type,(C.parts||[]).join('.'),(C.grad||[]).join('.'),C.start,S.day,(C.pf||[]).map(p=>[p.d,p.sl,p.no,JSON.stringify(p.tix||0),JSON.stringify(p.on||0)].join('/')).join('|'),ccTrust(C.host)].join('#')}catch(e){return null}}
function cvEvent(C){const k=cvKey(C);if(k&&CV_CACHE.has(k))return CV_CACHE.get(k);const V=ccV(C.vid),np=(C.pf||[]).length;const fb=fbState();
 const shows=(C.pf||[]).map(q=>{if(q.tix)return q;const q2={...q};ccTixDef(C,q2,1);return q2});
 const D1=shows.map(q=>{const C1={...C,pf:[q]};return _cvDemand0(C1,q)});
 // the finale (last date) is a little more attractive, as before
 const fin=np>1?shows.findIndex(q=>q.no==np):-1;const sF=shows.map((q,i)=>i==fin?1.1:1);
 const segInfo=new Map();if(fb)fb.segs.forEach(s=>segInfo.set(s.id,s));
 const per=new Map();D1.forEach((D,i)=>D.seg.forEach(([id,ph,on,ft])=>{let r=per.get(id);if(!r){r={ft,ph:new Array(np).fill(0),on:new Array(np).fill(0)};per.set(id,r)}r.ph[i]=ph*sF[i];r.on[i]=on}));
 const ext=n=>{let e=0,q=1;for(let j=1;j<n;j++){e+=q;q*=.55}return e};const X=ext(np);
 const out=shows.map((q,i)=>({phys:{},on:{og:0,op:0},seg:[],br:{group:0,member:0,multi:0,casual:0,general:0},gen:0,genOn:0,uniq:0,rep:0}));let U=0,R=0;
 per.forEach((r,id)=>{const sum=r.ph.reduce((a,b)=>a+b,0),mx=Math.max(...r.ph);const s=segInfo.get(id)||{};const f=CV_U[r.ft]??.35;let u=0,rep=0;
  if(sum>0){u=mx*Math.min(1.35,1+.15*(sum/mx-1))*f*(s.reg&&s.reg!='Japan'?.3:1);rep=u*(CV_REP[r.ft]??.1)*X*(.6+.8*((s.sp??50)/100));}
  U+=u;R+=rep;const osum=r.on.reduce((a,b)=>a+b,0);
  r.ph.forEach((d,i)=>{const sh=sum>0?d/sum:0,ph=(u+rep)*sh,onl=osum>0?r.on[i]*(1+.15*(np-1))/np:0;if(ph+onl<=0)return;out[i].seg.push([id,ph,onl,r.ft]);out[i].uniq+=u*sh;out[i].rep+=rep*sh})});
 // general (non-fan) audience: an event-level pool, shared out, not proportional to capacity or dates
 const cap=ccCap(C)||1,gs=D1.map((D,i)=>D.gen*Math.min(1,CV_GEN_CAP/cap)*sF[i]),gmx=Math.max(0,...gs),gsum=gs.reduce((a,b)=>a+b,0),G=gmx*(1+.15*(np-1));
 out.forEach((o,i)=>{const D=D1[i],segOld=D.seg.reduce((a,z)=>a+z[1],0),segNew=o.seg.reduce((a,z)=>a+z[1],0),gNew=gsum>0?G*gs[i]/gsum:0,old=segOld+D.gen,nw=segNew+gNew,f=old>0?nw/old:0;
  Object.keys(D.phys).forEach(t=>o.phys[t]=D.phys[t]*f);o.gen=gNew;o.uniq+=gNew;
  const onOld=D.seg.reduce((a,z)=>a+z[2],0)+D.genOn,onNew=o.seg.reduce((a,z)=>a+z[2],0)+D.genOn*(1+.15*(np-1))/np,fo=onOld>0?onNew/onOld:0;['og','op'].forEach(t=>o.on[t]=(D.on[t]||0)*fo);o.genOn=D.genOn*(1+.15*(np-1))/np;
  Object.keys(D.br).forEach(t=>o.br[t]=(D.br[t]||0)*f)});
 const res={shows:out,U:U+G,R};if(k){if(CV_CACHE.size>300)CV_CACHE=new Map();CV_CACHE.set(k,res)}return res}
ccDemand=function(C,p,opt){try{if(!C||!Array.isArray(C.pf)||!C.pf.length)return _cvDemand0.apply(this,arguments);let i=C.pf.indexOf(p);if(i<0)i=C.pf.findIndex(q=>q.id!=null&&q.id==p.id);
 if(i<0){const C1={...C,pf:[p]};return cvEvent(C1).shows[0]}const E=cvEvent(C).shows[i];return E}catch(e){console.error('cv demand',e);return _cvDemand0.apply(this,arguments)}};
// assessed physical demand of each performance (expected, before seat limits)
const cvShowDem=C=>{try{return cvEvent(C).shows.map(o=>Object.values(o.phys).reduce((a,x)=>a+x,0))}catch(e){return[]}};

// ---- sales: unique / repeat bookkeeping, waiting demand, sold-out redistribution -----------------------------------------------
{const f=ccSalesOpen;ccSalesOpen=function(C){const r=f.apply(this,arguments);try{C.pf.forEach(p=>{const D=ccDemand(C,p);p.dq={u:Math.round(D.uniq),r:Math.round(D.rep),g:Math.round(D.gen)}})}catch(e){console.error(e)}return r}}
{const f=ccSalesClose;ccSalesClose=function(C){const r=f.apply(this,arguments);try{cvRedistribute(C)}catch(e){console.error(e)}return r}}
function cvPhysDem(p){return Object.keys(p.dem||{}).filter(k=>k in CC_TIX).reduce((a,k)=>a+(p.dem[k]||0),0)}
function cvPhysSold(p){return Object.keys(p.sold||{}).filter(k=>k in CC_TIX).reduce((a,k)=>a+(p.sold[k]||0),0)}
function cvRedistribute(C){if(C.cvRd)return;C.cvRd=1;const L=C.pf.map(p=>{const q=ccPhysQty(p),d=cvPhysDem(p),s=cvPhysSold(p);return{p,q,d,s,over:Math.max(0,d-q),free:Math.max(0,q-s)}});
 const pool=L.reduce((a,x)=>a+x.over,0)*.35,free=L.reduce((a,x)=>a+x.free,0);let moved=0;
 if(pool>0&&free>0)L.forEach(x=>{if(!x.free)return;let add=Math.min(x.free,Math.round(pool*x.free/free));['ga','rs','pr','vip'].forEach(k=>{const t=x.p.tix&&x.p.tix[k];if(!t||!t.on||add<=0)return;const room=(t.qty|0)-(x.p.sold[k]||0);const a=Math.min(room,add);if(a>0){x.p.sold[k]=(x.p.sold[k]||0)+a;add-=a;moved+=a;x.p.mvIn=(x.p.mvIn||0)+a}})});
 L.forEach(x=>{x.p.wait=Math.max(0,Math.round(x.over-(pool>0?x.over/(pool/.35)*moved:0)))})}

// ---- ticket report ------------------------------------------------------------------------------------------------------------
const CV_ST=[[1,'Sold Out','บัตรหมด','so'],[.92,'Almost Sold Out','ใกล้หมด','al'],[.75,'Selling Well','ขายดี','wl'],[.45,'Moderate Sales','ขายปานกลาง','md'],[0,'Low Demand','ความต้องการต่ำ','lo']];
const cvStatus=occ=>CV_ST.find(z=>occ>=z[0]-1e-9)||CV_ST[4];
function cvTix(C){const rows=C.pf.slice().sort((a,b)=>a.no-b.no).map(p=>{const cap=ccPhysQty(p),sold=cvPhysSold(p),dq=p.dq||{u:1,r:0,g:0},den=Math.max(1,dq.u+dq.r),uq=sold*(dq.u/den);
  const rev=Object.keys(p.sold||{}).reduce((a,k)=>a+(p.sold[k]||0)*((k in CC_TIX?(p.tix[k]||{}).price:(p.on&&p.on[k]||{}).price)||0),0),onl=Object.keys(p.sold||{}).filter(k=>!(k in CC_TIX)).reduce((a,k)=>a+(p.sold[k]||0),0);
  return{p,no:p.no,day:ccPfDay(C,p),cap,sold,uq,dem:Math.round(cvPhysDem(p)),wait:p.wait!=null?p.wait:Math.max(0,Math.round(cvPhysDem(p)-cap)),occ:cap?sold/cap:0,rev,onl}});
 const tickets=rows.reduce((a,r)=>a+r.sold,0),cap=rows.reduce((a,r)=>a+r.cap,0),unique=Math.min(tickets,Math.round(rows.reduce((a,r)=>a+r.uq,0)));
 const cat={};C.pf.forEach(p=>Object.keys(p.sold||{}).forEach(k=>{const c=cat[k]=cat[k]||{n:0,rev:0,qty:0};c.n+=p.sold[k]||0;const pr=k in CC_TIX?(p.tix[k]||{}).price:(p.on&&p.on[k]||{}).price;c.rev+=(p.sold[k]||0)*(pr||0);c.qty+=k in CC_TIX?((p.tix[k]||{}).on?(p.tix[k].qty|0):0):0}));
 return{rows,tickets,cap,unique,repeat:Math.max(0,tickets-unique),rev:rows.reduce((a,r)=>a+r.rev,0),remain:Math.max(0,cap-tickets),occ:cap?tickets/cap:0,wait:rows.reduce((a,r)=>a+r.wait,0),cat,online:rows.reduce((a,r)=>a+r.onl,0)}}
function cvTixHtml(C,live){const T=cvTix(C);if(!T.rows.length)return'';const n=x=>Math.round(x).toLocaleString();
 const st=r=>{const z=cvStatus(r.occ);return`<span class="cvst ${z[3]}">${CV_T(z[1],z[2])}</span>`};
 return`<div class="c cvtix"><h3>${CV_T('Ticket sales report','รายงานยอดขายบัตร')}${live?` <small class="st">${CV_T('(live — updates daily)','(อัปเดตทุกวัน)')}</small>`:''}</h3>
 <div class="gekg">${thKpi(CV_T('Tickets sold','บัตรที่ขายได้'),n(T.tickets))}${thKpi(CV_T('Event capacity','ที่นั่งทั้งหมด'),n(T.cap))}${thKpi(CV_T('Unique attendees','ผู้ชมไม่ซ้ำคน'),n(T.unique))}${thKpi(CV_T('Repeat tickets','บัตรซื้อซ้ำ'),n(T.repeat),CV_T('fans with more than one show','แฟนที่ซื้อมากกว่าหนึ่งรอบ'))}${thKpi(CV_T('Ticket revenue','รายได้บัตร'),yen(T.rev))}${thKpi(CV_T('Remaining seats','ที่นั่งว่าง'),n(T.remain))}${thKpi(CV_T('Occupancy','อัตราการเข้าชม'),ccPct(T.occ))}${thKpi(CV_T('Unsuccessful demand','ซื้อไม่ทัน'),n(T.wait),CV_T('wanted a ticket but none was left','อยากได้บัตรแต่บัตรหมด'))}</div>
 <table class="cctab"><tr><th>${CV_T('Show','รอบ')}</th><th>${CV_T('Date','วันที่')}</th><th>${CV_T('Demand','ความต้องการ')}</th><th>${CV_T('Sold / seats','ขาย / ที่นั่ง')}</th><th>${CV_T('Occupancy','เข้าชม')}</th><th>${CV_T('Waiting','รอคิว')}</th><th>${CV_T('Status','สถานะ')}</th></tr>
 ${T.rows.map(r=>`<tr><td>P${r.no}</td><td>${jd(r.day)}</td><td>${n(r.dem)}</td><td>${n(r.sold)} / ${n(r.cap)}</td><td>${ccPct(r.occ)}</td><td>${n(r.wait)}</td><td>${st(r)}</td></tr>`).join('')}</table>
 <table class="cctab"><tr><th>${CV_T('Ticket category','ประเภทบัตร')}</th><th>${CV_T('Sold','ขาย')}</th><th>${CV_T('Revenue','รายได้')}</th></tr>${Object.entries(T.cat).map(([k,c])=>`<tr><td>${esc(CC_TIX[k]||CC_OTIX[k]||k)}</td><td>${n(c.n)}${c.qty?' / '+n(c.qty):''}</td><td>${yen(c.rev)}</td></tr>`).join('')}</table>
 <p class="st">${CV_T('Tickets sold counts every ticket; unique attendees counts each fan once across all shows of this concert. Repeat tickets = tickets sold − unique attendees. Online tickets have no seats and are not part of the capacity.','บัตรที่ขายได้นับทุกใบ ส่วนผู้ชมไม่ซ้ำคนนับแฟนหนึ่งคนครั้งเดียวต่อทุกรอบของคอนเสิร์ตนี้ บัตรซื้อซ้ำ = บัตรที่ขายได้ − ผู้ชมไม่ซ้ำคน บัตรออนไลน์ไม่มีที่นั่งและไม่นับรวมในความจุ')}</p></div>`}
{const f=ccSalesHtml;ccSalesHtml=function(C){const h=f.apply(this,arguments);try{if(C&&C.pf.some(p=>p.sold&&Object.keys(p.sold).length))return h+cvTixHtml(C,C.status=='sales')}catch(e){console.error(e)}return h}}

// ---- 3. group metrics for unlocks -------------------------------------------------------------------------------------------------
let CV_RK={d:-1,L:null};
function cvRank(){if(CV_RK.d===S.day&&CV_RK.L)return CV_RK.L;let L=[];try{L=rvRank()}catch(e){L=[]}CV_RK={d:S.day,L};return L}
function cvDisc(gid){const o={sg:0,tot:0,best:0,no1:0,t10:0};try{const I=indS(),a=I&&I.A['P'+gid];if(a){(a.rel||[]).map(id=>I.R[id]).filter(r=>r&&r.k=='s').forEach(r=>{o.sg++;const t=r.tot||0;o.tot+=t;o.best=Math.max(o.best,t);const h=I.H['cs:'+r.id];if(h&&h.pk<=1)o.no1++;if(h&&h.pk<=10)o.t10++})}
  if(!o.sg){(gsCtx(gid,'singles')||[]).forEach(x=>{o.sg++;const t=+x.sales||0;o.tot+=t;o.best=Math.max(o.best,t)})}}catch(e){}return o}
function cvFans(gid){const fb=fbState(),o={jp:0,all:0,core:0,jpShare:0};if(!fb)return o;fb.segs.forEach(s=>{const w=typeof fxGrpOk=='function'?fxGrpOk(s,gid):1;if(!w)return;const n=s.n*w;o.all+=n;const jp=!s.reg||s.reg=='Japan';if(jp){o.jp+=n;if(s.ft=='dedicated'||s.ft=='hardcore')o.core+=n}});o.jpShare=o.all?o.jp/o.all:0;return o}
function cvConc(gid){return cvDone(gid).map(c=>{const np=c.pf.length||1;return{c,t:cvTier(c.vid),ps:(c.fin.phys||0)/np,occ:c.fin.st||0,tix:c.fin.phys||0}})}
// a one-show assessment of real ticket demand at a representative venue of the tier (recommended prices, weekend evening)
function cvProbe(gid,vid){const V=ccV(vid);if(!V)return 0;const parts=S.members.filter(m=>isAct(m)&&m.status!='trainee'&&gsGid(m)==gid).sort((a,b)=>b.pop-a.pop).slice(0,32).map(m=>m.id);if(!parts.length)return 0;
 let d0=S.day+60;for(let i=0;i<7;i++){if(ccWE(d0))break;d0++}
 const C={id:'cvprobe'+gid,name:'probe',type:'reg',host:gid,grad:[],parts,vid,vcfg:V.cap.seat?'seat':'stand',start:d0,pf:[{id:'pp1',no:1,d:0,sl:'e'}],sets:{}};ccTixDef(C,C.pf[0],1);return Math.round(cvShowDem(C)[0]||0)}
function cvProbeCost(gid){try{const parts=S.members.filter(m=>isAct(m)&&m.status!='trainee'&&gsGid(m)==gid).slice(0,24).map(m=>m.id);const C={id:'cvcost',name:'cost',type:'reg',host:gid,grad:[],parts,vid:'tdome',vcfg:'seat',start:S.day+90,pf:[{id:'pc1',no:1,d:0,sl:'e'}],sets:{}};const K=ccCost(C);return K?K.total:0}catch(e){return 0}}
function cvMetrics(gid){const L=cvRank(),i=L.findIndex(x=>x.gid==gid),me=i>=0?L[i]:null;return{pop:me?me.tot:0,rank:i>=0?i+1:99,disc:cvDisc(gid),fan:cvFans(gid),conc:cvConc(gid),money:S.money||0}}
// requirement rows for tier t
function cvReqRows(gid,t,M){M=M||cvMetrics(gid);const q=CV_REQ[t];if(!q)return[];const R=[],n=x=>Math.round(x).toLocaleString(),add=(cat,lab,val,need,ok)=>R.push({cat,lab,val,need,ok});
 add('pop',CV_T('Industry score','คะแนนในวงการ'),Math.round(M.pop),q.pop,M.pop>=q.pop);if(q.rank)add('pop',CV_T('Industry ranking','อันดับในวงการ'),M.rank>=99?'—':'#'+M.rank,'#'+q.rank+CV_T(' or better',' หรือดีกว่า'),M.rank<=q.rank);
 add('disc',CV_T('Singles released','ซิงเกิลที่ออก'),M.disc.sg,q.sg,M.disc.sg>=q.sg);if(q.tot)add('disc',CV_T('Total single sales','ยอดขายซิงเกิลรวม'),n(M.disc.tot),n(q.tot),M.disc.tot>=q.tot);if(q.best)add('disc',CV_T('Best-selling single','ซิงเกิลขายดีที่สุด'),n(M.disc.best),n(q.best),M.disc.best>=q.best);
 if(q.t10)add('disc',CV_T('Top-10 chart singles','ซิงเกิลติดท็อป 10'),M.disc.t10,q.t10,M.disc.t10>=q.t10);if(q.no1)add('disc',CV_T('No.1 chart singles','ซิงเกิลอันดับ 1'),M.disc.no1,q.no1,M.disc.no1>=q.no1);
 const best=M.conc.filter(x=>x.t>=q.ct&&x.occ>=q.occ&&x.ps>=q.ps).sort((a,b)=>b.ps-a.ps)[0],near=M.conc.filter(x=>x.t>=q.ct).sort((a,b)=>b.ps-a.ps)[0];
 add('conc',CV_T(`A ${cvTN(q.ct)} concert with ≥ ${Math.round(q.occ*100)}% occupancy and ≥ ${n(q.ps)} per show`,`คอนเสิร์ตระดับ${cvTN(q.ct)} เข้าชม ≥ ${Math.round(q.occ*100)}% และ ≥ ${n(q.ps)} คนต่อรอบ`),best?`${esc(best.c.name)} · ${n(best.ps)} · ${ccPct(best.occ)}`:near?`${n(near.ps)} · ${ccPct(near.occ)}`:CV_T('none yet','ยังไม่มี'),'',!!best);
 add('fan',CV_T('Japanese core fans (Hardcore + Super Hardcore)','แฟนตัวจริงในญี่ปุ่น (ฮาร์ดคอร์ขึ้นไป)'),n(M.fan.core),n(q.core),M.fan.core>=q.core);if(q.jp)add('fan',CV_T('Japanese share of the fanbase','สัดส่วนแฟนในญี่ปุ่น'),ccPct(M.fan.jpShare),ccPct(q.jp),M.fan.jpShare>=q.jp);
 const dem=cvProbe(gid,CV_REPV[t]);add('fan',CV_T(`Assessed one-show ticket demand (${ccV(CV_REPV[t]).n})`,`ความต้องการบัตรที่ประเมิน 1 รอบ (${ccV(CV_REPV[t]).n})`),n(dem),n(q.dem),dem>=q.dem);
 if(q.money){const c=cvProbeCost(gid);add('money',CV_T('Funds for a Tokyo Dome concert (all estimated expenses)','เงินทุนสำหรับคอนเสิร์ตโตเกียวโดม (ค่าใช้จ่ายทั้งหมดโดยประมาณ)'),yen(M.money),yen(c),M.money>=c)}
 return R}
function cvCheck(gid,announce){const P=cvVP(gid);let up=null;for(let i=0;i<5&&P.t<6;i++){const R=cvReqRows(gid,P.t+1);if(!R.length||!R.every(r=>r.ok))break;P.t++;P.at[P.t]=S.day;up=P.t;cvQ({k:P.t==6?'domeq':'tier',gid,t:P.t})}
 if(up&&announce)cvUnlockPop(gid,up);return up}
// daily: check every real group (cheap enough: two probes per group)
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{if(S&&S.groups)S.groups.filter(g=>!(g.type=='unit'||g.type=='solo')&&!g.ext&&!g.dis).forEach(g=>{const P=cvVP(g.id);if(P.t<6&&(S.day+g.id)%2==0)cvCheck(g.id,true)})}catch(e){console.error('cv tick',e)}return r}}
function cvQ(ev){const X=cvS();X.cvq.push({...ev,day:S.day});if(X.cvq.length>60)X.cvq.splice(0,X.cvq.length-60)}
function cvUnlockPop(gid,t){const g=grp(gid)||{};const dome=t==6;ui.mod={t:'html',cv:1,h:`<div class="cvpop ${dome?'dome':''}"><div class="cvpop-k">${dome?'TOKYO DOME':'VENUE PROGRESSION'}</div><h2>${dome?CV_T(`${esc(g.name)} qualified for Tokyo Dome`,`${esc(g.name)} ผ่านเกณฑ์โตเกียวโดม`):CV_T(`${esc(g.name)} unlocked ${cvTN(t)} venues`,`${esc(g.name)} ปลดล็อกสถานที่ระดับ${cvTN(t)}`)}</h2>
 <p>${dome?CV_T('Popularity, discography, concert history, the Japanese fanbase and funds all meet the bar. Every Tokyo Dome show must still pass its own 55,000-ticket demand assessment.','ความนิยม ผลงานเพลง ประวัติคอนเสิร์ต ฐานแฟนในญี่ปุ่น และเงินทุนผ่านเกณฑ์ทั้งหมด แต่ทุกรอบที่โตเกียวโดมยังต้องผ่านการประเมินความต้องการบัตร 55,000 ใบของตัวเอง'):CV_T('The unlock is permanent. Each new concert is still assessed for ticket demand and funds.','การปลดล็อกนี้ถาวร แต่คอนเสิร์ตใหม่ทุกครั้งยังต้องผ่านการประเมินความต้องการบัตรและเงินทุน')}</p>
 <div class="row"><button class="b p" onclick="ui.mod=null;ui.ccov='prog';ui.cc=null;goView('concert')">${CV_T('Open Venue Progression','เปิดหน้าความก้าวหน้าสถานที่')}</button><button class="b" onclick="ui.mod=null;render()">${CV_T('Close','ปิด')}</button></div></div>`}}

// ---- gates: venue tier, Tokyo Dome per-show demand, funds ---------------------------------------------------------------------
{const f=ccErrs;ccErrs=function(C){const E=f.apply(this,arguments);try{if(!C||cvSpecial(C)||!ccV(C.vid))return E;const V=ccV(C.vid),t=cvTier(V),P=cvVP(C.host),g=grp(C.host)||{};
  if(t>P.t)E.push(CV_T(`${V.n} is a Tier ${t} (${cvTN(t)}) venue. ${g.name||'This group'} has unlocked up to ${cvTN(P.t)} — see Concerts › Venue Progression.`,`${V.n} เป็นสถานที่ระดับ${cvTN(t)} แต่ ${g.name||'วงนี้'} ปลดล็อกถึงระดับ${cvTN(P.t)} เท่านั้น ดูที่ คอนเสิร์ต › ความก้าวหน้าสถานที่`));
  if(C.pf.length&&t>=3){const D=cvShowDem(C),cap=ccCap(C),K=ccCost(C);
   if(V.id=='tdome')D.forEach((d,i)=>{const p=C.pf[i];if(d<CV_DOME)E.push(CV_T(`Performance ${p.no}: assessed demand ~${Math.round(d).toLocaleString()} — every Tokyo Dome show needs at least ${CV_DOME.toLocaleString()}.`,`รอบที่ ${p.no}: ความต้องการที่ประเมินได้ ~${Math.round(d).toLocaleString()} ใบ — ทุกรอบที่โตเกียวโดมต้องมีอย่างน้อย ${CV_DOME.toLocaleString()} ใบ`))});
   else if(t>=4)D.forEach((d,i)=>{const p=C.pf[i];if(d<cap*.3)E.push(CV_T(`Performance ${p.no}: assessed demand ~${Math.round(d).toLocaleString()} is below 30% of the capacity (${cap.toLocaleString()}). Reduce the number of shows or choose a smaller venue.`,`รอบที่ ${p.no}: ความต้องการ ~${Math.round(d).toLocaleString()} ต่ำกว่า 30% ของความจุ (${cap.toLocaleString()}) ลดจำนวนรอบหรือเลือกสถานที่เล็กลง`))});
   if(K&&S.money<K.total)E.push(CV_T(`Funds ${yen(S.money)} do not cover the estimated expenses ${yen(K.total)} of a ${cvTN(t)} concert.`,`เงินทุน ${yen(S.money)} ไม่พอกับค่าใช้จ่ายโดยประมาณ ${yen(K.total)} ของคอนเสิร์ตระดับ${cvTN(t)}`))}}catch(e){console.error(e)}return E}}
{const f=ccSet;ccSet=function(k,v){try{if(k=='vid'){const C=ccCur();if(C&&!cvSpecial(C)){const t=cvTier(v),P=cvVP(C.host);if(t>P.t)return toast(CV_T(`${ccV(v).n} is locked (${cvTN(t)}). Unlocked: up to ${cvTN(P.t)}.`,`${ccV(v).n} ยังล็อกอยู่ (ระดับ${cvTN(t)}) ปลดล็อกแล้วถึงระดับ${cvTN(P.t)}`),'err')}}}catch(e){console.error(e)}return f.apply(this,arguments)}}

// ---- Tokyo Dome announcement & debut ---------------------------------------------------------------------------------------
// detect the moment a concert becomes confirmed (after the ask dialog) on the next render / tick
function cvWatch(){const X=cvS();X.list.forEach(C=>{if(cvSpecial(C)||!C.vid)return;if(['conf','sales','live','done'].includes(C.status)&&!C.cvAnn){C.cvAnn=S.day;const t=cvTier(C.vid),L=cvLeg(C.host);
  if(C.status=='conf'&&S.day-(C.conf||S.day)<=1){if(C.vid=='tdome'){cvQ({k:'domeann',gid:C.host,c:C.id,first:!L.dome});if(!L.dome)cvDomeAnnPop(C)}else if(t>=3&&!L['f'+t])cvQ({k:'firstann',gid:C.host,c:C.id,t})}}
  if(C.status=='live'&&!C.cvSO){const T=cvTix(C);C.cvSO=1;if(T.occ>=.999&&cvTier(C.vid)>=3)cvQ({k:'soldout',gid:C.host,c:C.id,t:cvTier(C.vid)})}})}
{const f=render;render=function(){try{if(S&&S.cc&&!ui.t)cvWatch()}catch(e){}return f.apply(this,arguments)}}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{cvWatch()}catch(e){}return r}}
const CV_MEML={bright:["Tokyo Dome... I used to watch concerts there on TV. Now it's our turn!","Fifty-five thousand people... I'm going to wave to every single one of them!"],calm:["Tokyo Dome. Every step we took was leading here.","We will not waste this stage. Not one second of it."],soft:["Is this real? I'm scared... but I want to stand there with everyone.","I can't stop shaking... thank you for bringing us this far."],firm:["This is the stage that proves who we are. I will be ready.","Tokyo Dome. We earned it, and we will deliver."]};
Object.assign(I18N_TH,{"Tokyo Dome... I used to watch concerts there on TV. Now it's our turn!":"โตเกียวโดม... หนูเคยดูคอนเสิร์ตที่นั่นผ่านทีวี ตอนนี้ถึงตาพวกเราแล้ว!","Fifty-five thousand people... I'm going to wave to every single one of them!":"ห้าหมื่นห้าพันคน... หนูจะโบกมือให้ทุกคนเลยค่ะ!","Tokyo Dome. Every step we took was leading here.":"โตเกียวโดม ทุกก้าวที่ผ่านมาพาเรามาถึงตรงนี้","We will not waste this stage. Not one second of it.":"เราจะไม่ปล่อยเวทีนี้ให้เสียเปล่า แม้แต่วินาทีเดียว","Is this real? I'm scared... but I want to stand there with everyone.":"เรื่องจริงเหรอคะ... หนูกลัว แต่หนูอยากยืนตรงนั้นกับทุกคน","I can't stop shaking... thank you for bringing us this far.":"มือสั่นไม่หยุดเลย... ขอบคุณที่พาพวกเรามาไกลขนาดนี้นะคะ","This is the stage that proves who we are. I will be ready.":"นี่คือเวทีที่พิสูจน์ว่าเราเป็นใคร ฉันจะเตรียมตัวให้พร้อม","Tokyo Dome. We earned it, and we will deliver.":"โตเกียวโดม เราได้มาด้วยฝีมือ และเราจะทำให้ดีที่สุดค่ะ"});
function cvMemLines(C,n){const M=C.parts.map(get).filter(Boolean).sort((a,b)=>b.pop-a.pop).slice(0,n);return M.map(m=>{const tone=typeof WLTONE=='function'?WLTONE(m):'bright',L=CV_MEML[tone]||CV_MEML.bright;return`<div class="cvline">${typeof ptc=='function'?ptc(m,40):''}<div><b>${esc(m.name)}</b><span>${esc(cmR(L))}</span></div></div>`}).join('')}
function cvDomeAnnPop(C){const g=grp(C.host)||{},D=cvShowDem(C);ui.mod={t:'html',cv:1,h:`<div class="cvpop dome"><div class="cvpop-k">TOKYO DOME · ${CV_T('ANNOUNCEMENT','ประกาศ')}</div><h2>${esc(g.name)} — ${esc(C.name)}</h2><p>${CV_T(`${C.pf.length} show(s) at Tokyo Dome, ${CV_DOME.toLocaleString()} seats each. Assessed demand: `,`${C.pf.length} รอบที่โตเกียวโดม รอบละ ${CV_DOME.toLocaleString()} ที่นั่ง ความต้องการที่ประเมินได้: `)}${D.map((d,i)=>'P'+(i+1)+' ~'+Math.round(d).toLocaleString()).join(' · ')}</p>${cvMemLines(C,3)}<div class="row"><button class="b p" onclick="ui.mod=null;render()">${CV_T('Close','ปิด')}</button></div></div>`}}

// ---- 4. prestige & legacy ------------------------------------------------------------------------------------------------------------
const CV_PR=[['leg','Legendary','ตำนาน'],['exc','Excellent','ยอดเยี่ยม'],['suc','Successful','ประสบความสำเร็จ'],['avg','Average','ปานกลาง'],['dis','Disappointing','น่าผิดหวัง']];
function cvPrestige(C){const F=C.fin||{},R=C.pf.map(p=>p.res||{}),occ=Math.min(1,F.st||0),perf=avg(R.map(r=>r.eff||0)),sat=avg(R.map(r=>((r.resp||{}).all||{}).all||50)),exp=Math.max(1,F.expTotal||1),margin=(F.net||0)/exp;
 const songs=R.reduce((a,r)=>a+((r.songs||[]).length||0),0)||1,mis=R.reduce((a,r)=>a+(r.mistakes||0),0),tech=R.filter(r=>r.onEx!=null&&r.onEx<50).length,V=ccV(C.vid)||{prest:50};
 let s=32*occ+.22*perf+.24*sat+12*Math.max(0,Math.min(1,margin+.5))+10*Math.max(0,1-mis/(songs*.35))-tech*4;let i=s>=86?0:s>=74?1:s>=61?2:s>=47?3:4;
 if(i==0&&!(occ>=.95&&sat>=72&&perf>=70&&(F.net||0)>=0))i=1;if((F.net||0)<0&&i<2)i=2;if(margin<-.25&&i<3)i=3;if(occ<.45&&i<3)i=3;
 return{k:CV_PR[i][0],i,score:Math.round(s),occ,perf:Math.round(perf),sat:Math.round(sat),margin}}
function cvLeg(gid){const X=cvS(),k=String(gid);if(!X.leg[k]||!X.leg[k].v2){const L={v2:1,f3:null,f4:null,f5:null,f6:null,dome:0,domeShows:0,tickets:0,unique:0,rev:0,so:0,hi:null,best:null,cc:0,ach:{}};
  cvDone(gid).sort((a,b)=>(a.done||0)-(b.done||0)).forEach(C=>cvLegAdd(L,C,1));X.leg[k]=L}return X.leg[k]}
function cvLegAdd(L,C,old){const t=cvTier(C.vid),V=ccV(C.vid)||{},T=cvTix(C),np=C.pf.length,day=C.done||C.start;L.cc++;
 for(let tt=3;tt<=6;tt++)if(t>=tt&&!L['f'+tt]&&(tt<6||C.vid=='tdome'))L['f'+tt]={day,name:C.name,venue:V.n,c:C.id};
 if(C.vid=='tdome'){L.dome++;L.domeShows+=np}
 L.tickets+=T.tickets;L.unique+=C.att?C.att.unique:T.unique;L.rev+=(C.fin&&C.fin.rev&&C.fin.rev.total)||0;L.so+=T.rows.filter(r=>r.occ>=.999).length;
 T.rows.forEach(r=>{if(!L.hi||r.sold>L.hi.n)L.hi={n:r.sold,name:C.name,venue:V.n,day:r.day}});
 if(C.prest&&(!L.best||C.prest.i<L.best.i))L.best={i:C.prest.i,k:C.prest.k,name:C.name,day}}
{const f=ccFinish;ccFinish=function(C){const r=f.apply(this,arguments);try{if(!cvSpecial(C)&&C.fin&&C.fin.rev){const T=cvTix(C);C.att={tickets:T.tickets,unique:T.unique,repeat:T.repeat,cap:T.cap,wait:T.wait};C.prest=cvPrestige(C);
  const L=cvLeg(C.host),firstDome=C.vid=='tdome'&&!L.dome,t=cvTier(C.vid),firstT=t>=3&&!L['f'+t];cvLegAdd(L,C);cvGoals(C.host);
  if(firstDome){cvQ({k:'domedone',gid:C.host,c:C.id,first:1});C.cvDebut=1;CC_REP_Q.push({c:C.id,cvdebut:1})}else if(C.vid=='tdome')cvQ({k:'domedone',gid:C.host,c:C.id});else if(firstT)cvQ({k:'firstdone',gid:C.host,c:C.id,t});
  cvCheck(C.host,true)}}catch(e){console.error('cv finish',e)}return r}}
// the post-concert pop-up queue also shows the Tokyo Dome debut achievement
{const f=ccQHtml;ccQHtml=function(q){const extra=q.filter(x=>x.cvdebut).map(x=>{const C=ccGet(x.c);return C?cvDebutHtml(C):''}).join('');return extra+f.call(this,q.filter(x=>!x.cvdebut))}}
function cvDebutHtml(C){const g=grp(C.host)||{},T=cvTix(C),P=C.prest||cvPrestige(C);return`<div class="cvdebut"><div class="cvpop-k">TOKYO DOME · FIRST CONCERT</div><h2>${esc(g.name)}</h2><div class="cvdebut-t">${esc(C.name)}</div>
 <div class="gekg">${thKpi(CV_T('Shows','รอบ'),C.pf.length)}${thKpi(CV_T('Tickets sold','บัตรที่ขายได้'),T.tickets.toLocaleString())}${thKpi(CV_T('Unique attendees','ผู้ชมไม่ซ้ำคน'),T.unique.toLocaleString())}${thKpi(CV_T('Prestige','ระดับความสำเร็จ'),CV_T(CV_PR[P.i][1],CV_PR[P.i][2]))}</div>
 ${cvMemLines(C,3)}<p class="st">${CV_T('Recorded permanently in the Concert Legacy.','บันทึกถาวรในประวัติคอนเสิร์ตของวงแล้ว')}</p></div>`}
// prestige on the financial report + ticket report after the concert
{const f=ccFinHtml;ccFinHtml=function(C,popup){const h=f.apply(this,arguments);try{if(!h||cvSpecial(C))return h;const P=C.prest||cvPrestige(C);return`<div class="cvprest p-${P.k}"><span>${CV_T('Concert Prestige','ระดับความสำเร็จของคอนเสิร์ต')}</span><b>${CV_T(CV_PR[P.i][1],CV_PR[P.i][2])}</b><small>${CV_T(`score ${P.score} · occupancy ${ccPct(P.occ)} · performance ${P.perf} · satisfaction ${P.sat} · ${P.margin>=0?'profit':'loss'} ${Math.round(P.margin*100)}%`,`คะแนน ${P.score} · เข้าชม ${ccPct(P.occ)} · การแสดง ${P.perf} · ความพอใจ ${P.sat} · ${P.margin>=0?'กำไร':'ขาดทุน'} ${Math.round(P.margin*100)}%`)}</small></div>`+h+(popup?'':cvTixHtml(C,false))}catch(e){console.error(e);return h}}}

// ---- 5. endgame objectives -------------------------------------------------------------------------------------------------------
const CV_GOAL=[['domeMulti','Tokyo Dome multiple shows','โตเกียวโดมหลายรอบ','A Tokyo Dome concert with 2+ shows at 90%+ occupancy.','คอนเสิร์ตโตเกียวโดม 2 รอบขึ้นไป เข้าชม 90% ขึ้นไป'],
 ['domeAnni','Tokyo Dome anniversary concert','คอนเสิร์ตครบรอบที่โตเกียวโดม','An Anniversary Concert at Tokyo Dome.','จัดคอนเสิร์ตครบรอบที่โตเกียวโดม'],
 ['tour','National Stadium Tour','สเตเดียมทัวร์ทั่วประเทศ','Stadium / dome concerts (each with its own local demand) in 3+ different prefectures within 365 days, each at 80%+ occupancy.','คอนเสิร์ตระดับสเตเดียม/โดมใน 3 จังหวัดขึ้นไปภายใน 365 วัน แต่ละที่เข้าชม 80% ขึ้นไป (ความต้องการคำนวณแยกแต่ละเมือง)'],
 ['legend','Legendary Group Status','สถานะวงระดับตำนาน','3+ Tokyo Dome concerts, 2+ large concerts rated Excellent or Legendary, 15+ singles with 3+ No.1s, and a current top-3 industry ranking.','โตเกียวโดม 3 ครั้งขึ้นไป คอนเสิร์ตใหญ่ระดับยอดเยี่ยม/ตำนาน 2 ครั้งขึ้นไป ซิงเกิล 15 ขึ้นไปและอันดับ 1 อย่างน้อย 3 ซิง และอยู่ท็อป 3 ของวงการตอนนี้']];
function cvGoalState(gid){const L=cvLeg(gid),D=cvDone(gid),o={};
 o.domeMulti=D.some(C=>C.vid=='tdome'&&C.pf.length>=2&&(C.fin.st||0)>=.9);o.domeAnni=D.some(C=>C.vid=='tdome'&&C.type=='anni');
 const big=D.filter(C=>cvTier(C.vid)>=5&&(C.fin.st||0)>=.8);o.tour=big.some(C=>{const pr=new Set(big.filter(z=>Math.abs((z.done||z.start)-(C.done||C.start))<=365).map(z=>(ccV(z.vid)||{}).pref));return pr.size>=3});
 const exc=D.filter(C=>cvTier(C.vid)>=4&&C.prest&&C.prest.i<=1).length,M=cvDisc(gid),rk=cvRank().findIndex(x=>x.gid==gid)+1;o.legend=L.dome>=3&&exc>=2&&M.sg>=15&&M.no1>=3&&rk>0&&rk<=3;return o}
function cvGoals(gid){const L=cvLeg(gid),st=cvGoalState(gid);CV_GOAL.forEach(([k])=>{if(st[k]&&!L.ach[k]){L.ach[k]=S.day;cvQ({k:'goal',gid,g:k})}})}

// ---- 6. Fan Community -----------------------------------------------------------------------------------------------------------------
try{CM_INT.ccv='perf'}catch(e){}
cm3New('ccTierUp','p','any',["{g} can book {tn} venues now. The next concert is going to be huge","{tn} level unlocked for {g}. Remember when we were fighting for live house tickets?"],["{g} จองสถานที่ระดับ{tn}ได้แล้ว คอนเสิร์ตหน้าใหญ่แน่นอน","{g} ขึ้นระดับ{tn}แล้ว จำตอนแย่งบัตรไลฟ์เฮาส์กันได้มั้ย","จากไลฟ์เฮาส์เล็กๆ มาถึงระดับ{tn} ภูมิใจใน {g} มาก","ปลดล็อก{tn}แล้ว รอประกาศคอนเสิร์ตเลยค่ะค่าย"]);
cm3New('ccDomeQual','p','any',["Industry insiders say {g} is finally a real Tokyo Dome contender","Tokyo Dome talk for {g} is no longer a joke"],["วงในบอกว่า {g} มีลุ้นโตเกียวโดมจริงๆ แล้ว","เรื่องโตเกียวโดมของ {g} ไม่ใช่มุกอีกต่อไปแล้วนะ","ถ้า {g} ได้ยืนโตเกียวโดม จะร้องไห้หนักมาก","ห้าหมื่นห้าพันที่นั่ง... {g} ทำได้แน่ เชื่อ"]);
cm3New('ccDomeAnn','p','any',["TOKYO DOME. {g} at TOKYO DOME. I'm shaking","{g} announced Tokyo Dome!! Taking the day off to get tickets"],["โตเกียวโดม!!! {g} ได้ไปโตเกียวโดมแล้ว มือสั่น","{g} ประกาศโตเกียวโดม!! ลางานรอกดบัตรเลย","ร้องไห้หนักมาก รอวันนี้มาตั้งแต่ไลฟ์เฮาส์","ห้าหมื่นห้าพันที่นั่ง ไปกันให้เต็มนะทุกคน","ใครยังไม่เก็บเงิน รีบเลยค่ะ บัตรโดมแย่งกันแน่"]);
cm3New('ccDomeWorry','u','ana',["Tokyo Dome is 55,000 seats a night. Hope the demand holds for every show","Big step for {g}. The sales numbers will tell us a lot"],["โตเกียวโดมคืนละห้าหมื่นห้า หวังว่าทุกรอบจะขายได้นะ","ก้าวใหญ่ของ {g} ดูยอดขายบัตรก็รู้เลยว่าแฟนเหนียวแน่นแค่ไหน"]);
cm3New('ccFirstAnn','p','any',["{g}'s first {tn} concert at {v}! We've come so far","First time at a {tn} venue for {g}. {v} here we come"],["คอนเสิร์ตระดับ{tn}ครั้งแรกของ {g} ที่ {v}! มาไกลมากเลย","{g} ได้ไป {v} ครั้งแรก ระดับ{tn}แล้วนะทุกคน","{v}!!! ต้องไปให้ได้ ห้ามพลาด"]);
cm3New('ccSoldOut','p','any',["{c} is SOLD OUT. I didn't get a ticket and I'm still happy for them","Sold out at {v}! {g} fans showed up"],["{c} บัตรหมดเกลี้ยง! ไม่ได้บัตรแต่ก็ดีใจด้วย","{v} sold out!! แฟน {g} มาเต็มจริงๆ","กดบัตรไม่ทันเลย แต่ดีใจที่น้องๆ ได้เห็นที่นั่งเต็มทุกที่","ซื้อไม่ได้ร้องไห้ แต่ภูมิใจในด้อมมาก"]);
cm3New('ccDomeDebut','p','any',["I was there. {g} at Tokyo Dome. I'll remember tonight forever","Fifty-five thousand penlights and {g} in the middle. History"],["ไปมาแล้ว {g} ที่โตเกียวโดม จะจำคืนนี้ไปตลอดชีวิต","แท่งไฟห้าหมื่นห้าพันแท่ง กับ {g} ตรงกลาง นี่คือประวัติศาสตร์","ร้องไห้ตั้งแต่เพลงแรกยันเพลงสุดท้าย","ทุกคนบนเวทีร้องไห้ คนดูก็ร้อง โดมทั้งโดมร้องไห้ด้วยกัน","จากไลฟ์เฮาส์สู่โตเกียวโดม ขอบคุณที่ให้พวกเราได้เห็นวันนี้"]);
cm3New('ccGoal_domeMulti','p','vet',["{g} sold out Tokyo Dome more than one night. That's a different league","Multiple Tokyo Dome nights for {g}. Long-time fans know what this means"],["{g} ทำโตเกียวโดมหลายรอบได้แล้ว นี่มันคนละระดับเลย","โตเกียวโดมหลายคืนของ {g} แฟนเก่าเข้าใจดีว่ามันยิ่งใหญ่แค่ไหน","จำได้ว่าเคยลุ้นแค่บัตรไลฟ์เฮาส์ ตอนนี้โดมหลายรอบแล้ว"]);
cm3New('ccGoal_domeAnni','p','vet',["An anniversary concert at Tokyo Dome. {g} really made it","{g} celebrating another year at Tokyo Dome. Crying"],["คอนเสิร์ตครบรอบที่โตเกียวโดม {g} มาถึงจุดนี้จริงๆ","{g} ฉลองครบรอบที่โตเกียวโดม ร้องไห้หนักมาก"]);
cm3New('ccGoal_tour','p','vet',["{g} just finished a national stadium tour. Every city showed up","Stadium after stadium, city after city. {g} is everywhere"],["{g} ปิดสเตเดียมทัวร์ทั่วประเทศแล้ว ทุกเมืองมาเต็ม","สเตเดียมแล้วสเตเดียมเล่า เมืองแล้วเมืองเล่า {g} ไปทั่วประเทศแล้ว"]);
cm3New('ccGoal_legend','p','vet',["People are calling {g} a legendary group now. They earned every word","{g} — legendary status. Future idols will study this era"],["ตอนนี้ใครๆ ก็เรียก {g} ว่าวงระดับตำนานแล้ว สมควรได้ทุกคำ","{g} สถานะวงระดับตำนาน รุ่นน้องในอนาคตต้องมาศึกษายุคนี้แน่"]);
{const f=cmCollect;cmCollect=function(){const E=f.apply(this,arguments);try{const X=cvS(),C0=cmS();X.cvq.filter(q=>S.day-q.day<=2).forEach((q,i)=>{const key='ccv:'+q.k+':'+q.gid+':'+(q.c||q.t||q.g||'')+':'+q.day;if(C0.seen[key]!=null)return;const g=grp(q.gid);if(!g)return;const C=q.c?ccGet(q.c):null,V=C?ccV(C.vid):null,tn=cvTN(q.t||(C?cvTier(C.vid):1)),v={g:g.name,tn,v:V?V.n:'',c:C?C.name:''};let its=[],imp=2;
  if(q.k=='tier'){its=[{i:'ccTierUp',sub:'tu'+q.gid+q.t,v:{}}]}else if(q.k=='domeq'){its=[{i:'ccDomeQual',sub:'dq'+q.gid,v:{}},{i:'ccTierUp',sub:'tu'+q.gid+6,v:{}}];imp=3}
  else if(q.k=='domeann'){its=[{i:'ccDomeAnn',sub:'da'+q.c,v:{},w:3},{i:'ccDomeAnn',sub:'da2'+q.c,v:{}},{i:'ccDomeWorry',sub:'dw'+q.c,v:{}}];imp=3}
  else if(q.k=='firstann'){its=[{i:'ccFirstAnn',sub:'fa'+q.c,v:{}}]}else if(q.k=='soldout'){its=[{i:'ccSoldOut',sub:'so'+q.c,v:{}},{i:'ccSoldOut',sub:'so2'+q.c,v:{}}];imp=q.t>=5?3:2}
  else if(q.k=='domedone'){its=q.first?[{i:'ccDomeDebut',sub:'dd'+q.c,v:{},w:3},{i:'ccDomeDebut',sub:'dd2'+q.c,v:{}},{i:'ccDomeDebut',sub:'dd3'+q.c,v:{}}]:[{i:'ccDomeDebut',sub:'dd'+q.c,v:{}}];imp=3}
  else if(q.k=='firstdone'){its=[{i:'ccFirstAnn',sub:'fd'+q.c,v:{}}]}else if(q.k=='goal'){its=CM_I['ccGoal_'+q.g]?[{i:'ccGoal_'+q.g,sub:'gl'+q.gid+q.g,v:{}}]:[];imp=3}
  if(its.length)E.push({key,cat:'ccv',gid:q.gid,imp,v,its,lb:{en:V?V.n:'Concert',th:V?V.n:'คอนเสิร์ต'},tag:q.k.startsWith('dome')?'#TokyoDome':null})})}catch(e){console.error('cv community',e)}return E}}
try{CM3_BIG.add('ccv')}catch(e){}

// ---- 7. Roadshow: per-city demand, the same fans across both days -------------------------------------------------------------------
{const f=rsDay;rsDay=function(l,day,ids,x,q1,R){const r=f.apply(this,arguments);try{if(!r)return r;let trav=r.trav;if(l&&l.kind=='jp'){const F=cvFans(gsAg());trav*=.5+.5*Math.min(1,F.jpShare/.9)}
  if(q1!=null)trav*=.55; // day 2: most travelling fans already came on day 1 — only some come back, some new
  trav=Math.round(trav);return{...r,trav,att:r.local+trav}}catch(e){return r}}}

// ---- 8. UI: venue cards, Venue Progression, Tokyo Dome, Concert Legacy ----------------------------------------------------------------
function cvVenArt(v){const t=cvTier(v),h=({1:330,2:285,3:210,4:190,5:150,6:42})[t],dome=v.id=='tdome',w=150,ht=72,c1=`hsl(${h},55%,${dome?18:30}%)`,c2=`hsl(${h},60%,${dome?40:55}%)`,c3=dome?'#e8c66a':`hsl(${h},80%,85%)`;let s='';
 if(t==1)s=`<rect x="40" y="26" width="70" height="36" rx="2" fill="${c2}"/><rect x="48" y="34" width="54" height="6" fill="${c3}" opacity=".8"/><rect x="66" y="46" width="18" height="16" fill="${c1}"/>`;
 else if(t==2)s=`<path d="M30 62V30L75 16L120 30V62Z" fill="${c2}"/>${[40,55,70,85,100].map(x=>`<rect x="${x}" y="34" width="8" height="28" fill="${c3}" opacity=".55"/>`).join('')}`;
 else if(t==3||t==4)s=`<ellipse cx="75" cy="50" rx="${t==3?52:62}" ry="${t==3?16:18}" fill="${c1}"/><path d="M${t==3?23:13} 50Q75 ${t==3?14:8} ${t==3?127:137} 50Z" fill="${c2}"/><path d="M${t==3?35:25} 44Q75 ${t==3?24:18} ${t==3?115:125} 44" stroke="${c3}" stroke-width="2" fill="none"/>`;
 else if(t==5)s=`<ellipse cx="75" cy="52" rx="66" ry="16" fill="${c1}"/><path d="M9 52Q12 30 75 26Q138 30 141 52Q138 40 75 38Q12 40 9 52Z" fill="${c2}"/>${[25,45,65,85,105,125].map(x=>`<path d="M${x} 28V16" stroke="${c3}" stroke-width="2"/><circle cx="${x}" cy="15" r="2.5" fill="${c3}"/>`).join('')}`;
 else s=`<ellipse cx="75" cy="58" rx="66" ry="10" fill="${c1}"/><path d="M12 58Q14 18 75 14Q136 18 138 58Z" fill="${c2}"/><path d="M22 52Q24 24 75 20Q126 24 128 52" stroke="${c3}" stroke-width="1.6" fill="none"/>${[40,60,75,90,110].map(x=>`<path d="M${x} 20Q${x} 40 ${x} 58" stroke="${c3}" stroke-width=".7" opacity=".6"/>`).join('')}<circle cx="75" cy="14" r="3" fill="${c3}"/>`;
 return`<svg class="cvart t${t}" viewBox="0 0 150 72" width="${w}" height="${ht}" aria-hidden="true"><rect width="150" height="72" rx="10" fill="${dome?'#0f1630':`hsl(${h},40%,95%)`}"/>${dome?[...Array(14)].map((_,i)=>`<circle cx="${(i*37)%150}" cy="${(i*17)%30+4}" r=".9" fill="#e8c66a" opacity=".8"/>`).join(''):''}${s}</svg>`}
{const f=ccVenueCard;ccVenueCard=function(C,v){let h=f.apply(this,arguments);try{const t=cvTier(v),gid=C?C.host:gsAg(),P=cvVP(gid),lock=t>P.t&&!(C&&cvSpecial(C)),dome=v.id=='tdome';
  const badge=`<div class="cvvhead">${cvVenArt(v)}<div><span class="cvtier t${t}">${CV_T('TIER','ระดับ')} ${t} · ${cvTN(t)}</span>${lock?`<span class="cvlock">${CV_T('LOCKED','ล็อก')}</span>`:`<span class="cvopen">${CV_T('AVAILABLE','จองได้')}</span>`}<div class="st">${CV_T('Capacity per show','ความจุต่อรอบ')} ${(ccCapOf(v)).toLocaleString()}</div></div></div>`;
  h=h.replace('<div class="c ccv ','<div class="c ccv cvv '+(lock?'cvlocked ':'')+(dome?'cvdome ':'')).replace(/(<div class="c ccv[^>]*>)/,'$1'+badge);
  if(lock){const nx=Math.min(6,P.t+1);h=h.replace(/<button class="b s p" onclick="ccSet\('vid','[^']+'\)">[^<]*<\/button>/,`<button class="b s" disabled>${CV_T('Locked','ล็อกอยู่')}</button>`);
   h=h.replace(/<\/div>$/,`<div class="st cvreq">${CV_T(`Requires ${cvTN(t)} unlock. ${esc((grp(gid)||{}).name||'')} is at ${cvTN(P.t)}${t>nx?` — first unlock ${cvTN(nx)}`:''}. See Venue Progression for every requirement.`,`ต้องปลดล็อกระดับ${cvTN(t)} ตอนนี้ ${esc((grp(gid)||{}).name||'')} อยู่ระดับ${cvTN(P.t)}${t>nx?` ต้องปลดล็อกระดับ${cvTN(nx)}ก่อน`:''} ดูเงื่อนไขทั้งหมดในหน้าความก้าวหน้าสถานที่`)}</div></div>`)}}catch(e){console.error(e)}return h}}
const ccCapOf=v=>v.cap.seat&&v.cap.stand?Math.max(v.cap.seat,v.cap.stand):(v.cap.seat||v.cap.stand||0);
// venue list: tier filter replaces nothing — an extra "Tier" sort/filter
{const f=ccVenueList;ccVenueList=function(C){let h=f.apply(this,arguments);try{const t=ui.cvtf||'';h=h.replace('<div class="row ccfil">',`<div class="row ccfil"><label class="st">${CV_T('Tier','ระดับ')} <select onchange="ui.cvtf=this.value;render()"><option value="">${CV_T('All','ทั้งหมด')}</option>${[1,2,3,4,5,6].map(i=>`<option value="${i}" ${t==i?'selected':''}>${i} · ${cvTN(i)}</option>`).join('')}</select></label>`);
  if(t){const keep=new Set(CC_V.filter(v=>cvTier(v)==+t).map(v=>v.id));h=h.replace(/<div class="c ccv[\s\S]*?(?=<div class="c ccv|<\/div>$)/g,m=>{const id=(/ccSet\('vid','([^']+)'\)/.exec(m)||/data-v="([^"]+)"/.exec(m)||[])[1];const nm=(/<b>([^<]+)<\/b>/.exec(m)||[])[1];const v=CC_V.find(z=>z.id==id||esc(z.n)==nm);return!v||keep.has(v.id)?m:''})}}catch(e){console.error(e)}return h}}
{const f=ccVenueTab;ccVenueTab=function(C){let h=f.apply(this,arguments);try{h=h.replace('Any venue can be chosen — there are no popularity or fanbase requirements. Recommendations and warnings only inform.',CV_T('Venues are grouped in six tiers. Locked tiers open through achievements (Concerts › Venue Progression); large venues also need real ticket demand for every show and enough funds.','สถานที่แบ่งเป็น 6 ระดับ ระดับที่ล็อกจะเปิดด้วยผลงาน (คอนเสิร์ต › ความก้าวหน้าสถานที่) สถานที่ใหญ่ต้องมีความต้องการบัตรจริงทุกรอบและเงินทุนพอ'));if(C&&!cvSpecial(C)&&C.vid&&C.pf.length&&cvTier(C.vid)>=3){const D=cvShowDem(C);h=h.replace('</div>',`<div class="st cvdem">${CV_T('Assessed demand per show','ความต้องการที่ประเมินต่อรอบ')}: ${D.map((d,i)=>'P'+C.pf[i].no+' ~'+Math.round(d).toLocaleString()).join(' · ')}${C.vid=='tdome'?' · '+CV_T('Tokyo Dome needs ≥ 55,000 each','โตเกียวโดมต้อง ≥ 55,000 ทุกรอบ'):''}</div></div>`)}}catch(e){console.error(e)}return h}}
// Venue Progression page (Concerts › Venue Progression)
{const f=V.concert;V.concert=function(){const C=ccCur();if(C||ui.ccov!='prog'){let h=f.apply(this,arguments);if(!C)h=h.replace('<span style="flex:1"></span><button class="b p" onclick="ccNew()">',`<button class="b s ${ui.ccov=='prog'?'p':''}" onclick="ui.ccov='prog';render()">${CV_T('Venue Progression','ความก้าวหน้าสถานที่')}</button><span style="flex:1"></span><button class="b p" onclick="ccNew()">`);return h}
 const keep=ui.ccov;ui.ccov='__none';let h=f.apply(this,arguments);ui.ccov=keep;h=h.replace('<span style="flex:1"></span><button class="b p" onclick="ccNew()">',`<button class="b s p" onclick="ui.ccov='prog';render()">${CV_T('Venue Progression','ความก้าวหน้าสถานที่')}</button><span style="flex:1"></span><button class="b p" onclick="ccNew()">`);return h+cvProgHtml()}}
function cvProgHtml(){const gs=S.groups.filter(g=>!(g.type=='unit'||g.type=='solo')&&!g.ext&&!g.dis),gid=ui.cvg!=null&&gs.some(g=>g.id==ui.cvg)?ui.cvg:gsAg(),_ck=cvCheck(ui.cvg!=null&&gs.some(g=>g.id==ui.cvg)?ui.cvg:gsAg(),false),P=cvVP(gid),M=cvMetrics(gid),L=cvLeg(gid),st=cvGoalState(gid);
 const sel=gs.length>1?`<label class="st">${CV_T('Group','วง')} <select onchange="ui.cvg=+this.value;render()">${gs.map(g=>`<option value="${g.id}" ${g.id==gid?'selected':''}>${esc(g.name)}</option>`).join('')}</select></label>`:'';
 const ladder=`<div class="cvladder">${[1,2,3,4,5,6].map(t=>`<div class="cvstep ${t<=P.t?'on':''} ${t==P.t+1?'next':''} ${t==6?'dome':''}"><i>${t}</i><b>${cvTN(t)}</b><small>${t<=P.t?(P.at[t]!=null&&P.at[t]>0?CV_T('unlocked ','ปลดล็อก ')+jd(P.at[t]):CV_T('unlocked','ปลดล็อกแล้ว')):t==P.t+1?CV_T('next','ถัดไป'):CV_T('locked','ล็อก')}</small></div>`).join('')}</div>`;
 const catN={pop:CV_T('Popularity','ความนิยม'),disc:CV_T('Discography','ผลงานเพลง'),conc:CV_T('Concert history','ประวัติคอนเสิร์ต'),fan:CV_T('Fanbase','ฐานแฟน'),money:CV_T('Finance','การเงิน')};
 const reqTab=t=>{const R=cvReqRows(gid,t,M);return`<table class="cctab cvreqt">${['pop','disc','conc','fan','money'].map(c=>{const rs=R.filter(r=>r.cat==c);return rs.length?`<tr class="ccg"><th colspan="3">${catN[c]}</th></tr>`+rs.map(r=>`<tr class="${r.ok?'ok':'no'}"><td>${r.ok?'✓':'·'} ${esc(r.lab)}</td><td>${r.val}</td><td>${r.need!==''?r.need:''}</td></tr>`).join(''):''}).join('')}</table>`};
 const next=P.t<6?`<div class="c"><h3>${CV_T('Next unlock','ปลดล็อกถัดไป')}: ${CV_T('Tier','ระดับ')} ${P.t+1} · ${cvTN(P.t+1)}</h3><p class="st">${CV_T('All requirements must be met at the same time. Concert history must come from the tier just below — tiers cannot be skipped. Unlocks are permanent.','ต้องผ่านทุกเงื่อนไขพร้อมกัน ประวัติคอนเสิร์ตต้องมาจากระดับที่ต่ำกว่าหนึ่งขั้น ข้ามระดับไม่ได้ และการปลดล็อกเป็นแบบถาวร')}</p>${reqTab(P.t+1)}</div>`:'';
 const dome=`<div class="c cvdomebox ${P.t>=6?'q':''}"><div class="cvpop-k">TOKYO DOME · 東京ドーム</div><h3>${P.t>=6?CV_T('Qualified','ผ่านเกณฑ์แล้ว'):CV_T('Qualification','เกณฑ์คัดเลือก')}</h3><p>${CV_T('55,000 seats per show. Qualification needs national popularity, a strong discography, a proven large-concert history, a strong Japanese fanbase, funds, and real demand for 55,000 tickets. There is no fan-count threshold. Every show of a Tokyo Dome concert must pass its own demand assessment before it can be confirmed.','55,000 ที่นั่งต่อรอบ ต้องมีความนิยมระดับประเทศ ผลงานเพลงแข็งแรง ประวัติคอนเสิร์ตใหญ่ ฐานแฟนญี่ปุ่นแข็งแรง เงินทุน และความต้องการบัตรจริง 55,000 ใบ ไม่มีเกณฑ์จำนวนแฟนขั้นต่ำ ทุกรอบต้องผ่านการประเมินความต้องการของตัวเองก่อนยืนยัน')}</p>${P.t>=5||P.t>=6?reqTab(6):`<p class="st">${CV_T(`Unlock ${cvTN(5)} first.`,`ปลดล็อกระดับ${cvTN(5)}ก่อน`)}</p>`}
  ${L.f6?`<div class="cvach"><b>${CV_T('FIRST TOKYO DOME CONCERT','คอนเสิร์ตโตเกียวโดมครั้งแรก')}</b><span>${esc(L.f6.name)} · ${jd(L.f6.day)}</span></div>`:''}</div>`;
 const goals=`<div class="c"><h3>${CV_T('Endgame objectives','เป้าหมายระยะยาว')}</h3>${CV_GOAL.map(([k,en,th,den,dth])=>`<div class="cvgoal ${L.ach[k]||st[k]?'ok':''}"><b>${CV_T(en,th)}</b><span>${CV_T(den,dth)}</span><small>${L.ach[k]?CV_T('Achieved ','สำเร็จ ')+jd(L.ach[k]):CV_T('Not yet','ยังไม่สำเร็จ')}</small></div>`).join('')}</div>`;
 return`<div class="c cvprog"><div class="row"><h3 style="margin:0">${CV_T('Venue Progression','ความก้าวหน้าสถานที่')}</h3><span style="flex:1"></span>${sel}</div>${ladder}<div class="gekg">${thKpi(CV_T('Industry ranking','อันดับในวงการ'),M.rank>=99?'—':'#'+M.rank)}${thKpi(CV_T('Industry score','คะแนนในวงการ'),Math.round(M.pop))}${thKpi(CV_T('Singles','ซิงเกิล'),M.disc.sg)}${thKpi(CV_T('Japanese core fans','แฟนตัวจริงในญี่ปุ่น'),Math.round(M.fan.core).toLocaleString())}${thKpi(CV_T('Concerts completed','คอนเสิร์ตที่จัดแล้ว'),M.conc.length)}</div></div>${next}${dome}${cvLegHtml(gid)}${goals}`}
function cvLegHtml(gid){const L=cvLeg(gid),n=x=>Math.round(x||0).toLocaleString(),f=x=>x?`${esc(x.name)} · ${esc(x.venue)} · ${jd(x.day)}`:`<span class="st">—</span>`;
 return`<div class="c cvleg"><h3>${CV_T('Concert Legacy','ประวัติคอนเสิร์ตของวง')} <small class="st">${esc((grp(gid)||{}).name||'')}</small></h3>${L.f6?`<div class="cvach big"><b>${CV_T('TOKYO DOME','โตเกียวโดม')}</b><span>${CV_T('First concert','ครั้งแรก')}: ${esc(L.f6.name)} · ${jd(L.f6.day)}</span></div>`:''}
 <table class="cctab"><tr><td>${CV_T('First Arena concert','คอนเสิร์ตอารีน่าครั้งแรก')}</td><td>${f(L.f3)}</td></tr><tr><td>${CV_T('First Major Arena concert','คอนเสิร์ตเมเจอร์อารีน่าครั้งแรก')}</td><td>${f(L.f4)}</td></tr><tr><td>${CV_T('First Stadium concert','คอนเสิร์ตสเตเดียมครั้งแรก')}</td><td>${f(L.f5)}</td></tr><tr><td>${CV_T('First Tokyo Dome concert','คอนเสิร์ตโตเกียวโดมครั้งแรก')}</td><td>${f(L.f6)}</td></tr>
 <tr><td>${CV_T('Tokyo Dome concerts / shows','คอนเสิร์ต / รอบที่โตเกียวโดม')}</td><td>${L.dome} / ${L.domeShows}</td></tr><tr><td>${CV_T('Concerts','คอนเสิร์ตทั้งหมด')}</td><td>${L.cc}</td></tr><tr><td>${CV_T('Total tickets sold','บัตรที่ขายได้รวม')}</td><td>${n(L.tickets)}</td></tr><tr><td>${CV_T('Total unique attendees','ผู้ชมไม่ซ้ำคนรวม')}</td><td>${n(L.unique)}</td></tr><tr><td>${CV_T('Total concert revenue','รายได้คอนเสิร์ตรวม')}</td><td>${yen(L.rev||0)}</td></tr><tr><td>${CV_T('Sold-out shows','รอบที่บัตรหมด')}</td><td>${L.so}</td></tr>
 <tr><td>${CV_T('Highest attendance (one show)','ผู้ชมสูงสุด (1 รอบ)')}</td><td>${L.hi?`${n(L.hi.n)} · ${esc(L.hi.name)} · ${esc(L.hi.venue)}`:'—'}</td></tr><tr><td>${CV_T('Best concert prestige','ระดับความสำเร็จสูงสุด')}</td><td>${L.best?`${CV_T(CV_PR[L.best.i][1],CV_PR[L.best.i][2])} · ${esc(L.best.name)}`:'—'}</td></tr></table><p class="st">${CV_T('Achievements are permanent — a later drop in popularity never removes them.','ความสำเร็จเหล่านี้ถาวร แม้ความนิยมจะลดลงภายหลังก็ไม่ถูกลบ')}</p></div>`}
// Group profile (Group & Team › Group Report) shows the legacy too
{const f=V.gsreport;if(f)V.gsreport=function(){const h=f.apply(this,arguments);try{const g=grp(ui.gsv)||grp(gsAg());return h+cvLegHtml(g.id)}catch(e){return h}}}
try{Object.assign(I18N_TH,{'Venue Progression':'ความก้าวหน้าสถานที่'})}catch(e){}
