// =====================================================================================
//  General Election — Official Mobile Voting in Bloom Social (second and last voting channel)
// -------------------------------------------------------------------------------------
//  One election, two channels:  A. CD serial codes (1 CD = 1 vote, as before)  ·  B. paid digital voting rights.
//   · A right is bought, held, cast once for one candidate of this election, and expires when voting closes.
//     Nothing is free: a right exists only through a completed transaction.
//   · The votes of both channels are one total (e.votes), so rankings, preliminary results, the ceremony, Senbatsu and
//     history work as they always did. What came from this channel is recorded beside it:
//       e.mob = { from, rights, cast, yen (paid by fans), rev (company income), tr (transactions),
//                 v{id: votes}, pend{id: rights held}, c{id:{type: statistics}}, sv{segment: voters}, me (player's account) }
//     e.tokens counts every right to vote (CD codes + mobile rights); geCdTok(e) is the CD part.
//   · Mobile demand is its own decision of each existing fan segment: type, loyalty, engagement, life on social media,
//     Kami Oshi / Oshi, motivation (ambitions, Early Results, campaign poster & video, graduation, fatigue — everything
//     the election already knows), interest in voting, and whether she voted by phone before. CDs and rights are paid
//     from the same monthly fan budget; CDs are bought first. Some lighter fans who only wanted the vote stop buying a CD.
//   · Physical CD sales never change because of this channel; its income is posted as its own finance category.
//  This file also decides how much of a large fanbase takes part in an election at all (gmbAct), for both channels.
//   · A fan club's Election Support Campaign buys its rights here too (gmbFund), so no vote exists outside the two channels.
//  Finished elections are never touched. An election that is already running opens the channel on the next day.
// =====================================================================================
const GMB={YEN:600,NET:330,BUD:112.5,MAX:300,PACKS:[10,30,50,100],
 P:{casual:.005,oshi:.045,dedicated:.12,hardcore:.215},M:{casual:1,oshi:1.15,dedicated:1.9,hardcore:3.2},CAP:{casual:5,oshi:20,dedicated:60,hardcore:200},
 SW:{oshi:.88,dedicated:.93,hardcore:.97},K0:30000,KA:{oshi:.58,dedicated:.53,hardcore:.48,casual:.62},start:0,pr:null};
const geMob=e=>(e&&e.mob)||null,geMobV=(e,id)=>{const M=geMob(e);return M?M.v[id]||0:0};
const geCdTok=e=>Math.max(0,(+e.tokens||0)-((geMob(e)||{}).rights||0)),geCdCast=e=>Math.max(0,(+e.cast||0)-((geMob(e)||{}).cast||0));
const gmbNew=(e,d)=>e.mob={v1:1,from:d,rights:0,cast:0,yen:0,rev:0,tr:0,v:{},pend:{},c:{},sv:{},me:{r:0,b:0,u:0,sq:0,tx:[]}};
// ---- how many of a member's supporters take part -----------------------------------------------------------------------------
// the group's size (cd-economy.js) and the member's own: a community of hundreds of thousands cannot be organised like a small one
let GMB_N={d:-1};
function gmbSize(){if(GMB_N.d===S.day&&GMB_N.s===S&&GMB_N.v===(S.fb&&S.fb.ver))return GMB_N;let n=0;const k={},t={};geSegs().forEach(s=>{if(!(s.n>0))return;n+=s.n;t[s.ft]=(t[s.ft]||0)+s.n;if(s.k!=null)k[s.k]=(k[s.k]||0)+s.n});return GMB_N={d:S.day,s:S,v:S.fb&&S.fb.ver,n,k,act:ceActs(n,t)}}
const gmbAct=(ft,kc)=>{const Z=gmbSize(),t=GMB.KA[ft]?ft:'hardcore';return(Z.act[t]??.5)*(kc!=null?Math.pow(1+(Z.k[kc]||0)/GMB.K0,-GMB.KA[t]):Math.pow(1+Z.n/GMB.K0/40,-GMB.KA[t]))};
{const f=geProf;geProf=function(e,s,PS){const P=f.apply(this,arguments);try{if(GV4.busy||!P||!P.v4||!s||!(s.n>0))return P;const ft=gv4FtOf(s.ft),A=gmbAct(ft,P.kc),M=geMob(e);
  const loy=(s.loy??40)/100,eng=(s.eng??50)/100,os=Object.keys(P.sh||{}).some(j=>j!='_f'&&+j!==P.kc),tie=P.kc!=null?1:os?.72:.35;
  if(M&&GMB.P[ft]){ // motivation of this election, free of fan type: what every other system made of her wish to take part
   const p0=(GV4.BASE[ft]||0)*(.6+.4*loy)*(.7+.6*eng)*tie,mo=p0>0?geCl2(P.p/p0,.25,2.6):1,so=.55+.9*(s.so??50)/100,hb=s.h&&s.h.mbd!=null?1.25:.9,pv=s.pa=='vote'?1.3:s.pa=='cd'?.85:1;
   P.mp=Math.min(.9,GMB.P[ft]*(.55+.6*loy)*(.6+.7*eng)*tie*so*hb*pv*Math.pow(mo,.85)*A);
   const b=Math.max(0,s.bl||0)+fxBud(s)*Math.max(0,(e.vEnd-Math.max(S.day,e.vStart))/30)*.5,cap=Math.max(1,Math.min(GMB.CAP[ft],Math.floor(b*.6/GMB.BUD)));
   P.md=gv4Dist(ft=='casual'?'oshi':ft,Math.round(GMB.M[ft]*geCl2(.75+.35*mo,.7,1.7)*20)/20,cap)}
  P.p*=A*(M&&GMB.SW[ft]||1)}catch(x){console.error(x)}return P}}
// the profiles of today's CD purchases are used again for the phone (they are expensive to compute)
{const f=geProfs;geProfs=function(e){const r=f.apply(this,arguments);if(e&&!GKR_OFFSW&&!GV4.busy)GMB.pr={e:e.id,d:S.day,t:(e.daily||[]).length,r};return r}}
// ---- opening, daily purchases and votes ----------------------------------------------------------------------------------------
{const f=geStartVoting;geStartVoting=function(e){const s=GMB.start;GMB.start=1;if(e&&e.st=='producing')delete e.mob;try{return f.apply(this,arguments)}finally{GMB.start=s}}}
{const f=geRelAttr;geRelAttr=function(e){if(GMB.start&&e&&!e.mob&&!e.final)gmbNew(e,e.vStart);return f.apply(this,arguments)}}
{const f=geDay;geDay=function(e){try{if(e&&e.v2&&e.st=='voting'&&!e.mob&&!e.final&&e.salesDay>=e.vStart&&Object.keys(e.votes||{}).length)gmbNew(e,Math.min(e.vEnd,e.salesDay+1))}catch(x){console.error(x)}return f.apply(this,arguments)}}
// buying rhythm: opening day, a rise after each Early Result, the rush before the deadline
const GMB_Z={};
const gmbTw=(e,t,T)=>{let w=(t==0?2.4:.45+.7*Math.exp(-t/5))+2.6*Math.pow(t/T,7);[e.p1,e.p2].forEach(p=>{const k=e.vStart+t-p;if(p!=null&&k>=0&&k<5)w+=.9-.18*k});return w};
function gmbZ(e,T){const k=[T,e.p1-e.vStart,e.p2-e.vStart].join();if(GMB_Z[k])return GMB_Z[k];let z=0;for(let t=0;t<=T;t++)z+=gmbTw(e,t,T);return GMB_Z[k]=z}
function gmbBuy(e,d){const M=e.mob,T=Math.max(1,e.vEnd-e.vStart),t=d-e.vStart,w=gmbTw(e,t,T)/gmbZ(e,T),c=GMB.pr,PR=c&&c.e==e.id&&c.d==S.day&&c.t==(e.daily||[]).length?c.r:geProfs(e),FW=geFloatW(e),tx=fxTx(),K=tx.k.mvote=tx.k.mvote||{y:0,u:0,t:0,b:0};let U=0;
 PR.forEach(P=>{const s=P.s;if(!(P.mp>0)||!P.md||!s||s.id=='g0')return;let u=fbRound(P.n*P.mp*P.md.mean*w*Math.exp(geRandN()*.25));if(u<=0)return;u=Math.min(u,Math.floor(Math.max(0,s.bl||0)*P.n/GMB.BUD));if(u<=0)return; // an empty wallet buys nothing
  const g=geSplit(u,P.sh);let fl=g._f||0;delete g._f;if(fl>0){const x=geSplit(fl,FW);for(const k in x)g[k]=(g[k]||0)+x[k]}
  const ft=gv4FtOf(s.ft),y=u*GMB.BUD,trn=Math.max(1,Math.round(u/Math.max(1,P.md.mean)));s.bl-=y/P.n;s.h=s.h||{};s.h.mbd=d;U+=u;M.tr+=trn;const ov=Math.min(.95,1.35*(P.p||0)),V=P.n*P.mp;M.sv[s.id]=Math.max(M.sv[s.id]||0,V*(1-ov));
  s.bx=s.bx||{};s.bx.mvote=Math.min(s.n,(s.bx.mvote||0)+Math.min(s.n,trn)*(1-(s.bx.mvote||0)/s.n));
  K.y+=y;K.u+=u;K.t+=trn;tx.tot+=y;tx.cat[s.ft]=(tx.cat[s.ft]||0)+y;tx.grp[gsAg()]=(tx.grp[gsAg()]||0)+y;
  for(const k in g){const n=g[k];if(!n)continue;M.pend[k]=(M.pend[k]||0)+n;const mm=tx.mem[k]=tx.mem[k]||{};mm.mvote=(mm.mvote||0)+n*GMB.BUD;
   // who these voters are (for the statistics after the ceremony)
   const sh=(P.sh&&P.sh[k])||0,oj=+k===P.kc||!sh?P.n:Math.max(1,Math.min(P.n,(s.o||{})[k]||0)),a=sh?Math.min(1,sh*P.n/oj):Math.min(1,(P.sh._f||0)*.1),gv=gv4Give(P.md,a),C=M.c[k]=M.c[k]||{},q=C[ft]=C[ft]||{T:0,Aw:0,E:0,Ed:0,d,O:0,H:0};
   if(q.d!=d){q.E=Math.max(q.E,q.Ed);q.Ed=0;q.d=d}q.Ed+=oj*P.mp*gv;q.T+=n;q.Aw+=n*Math.max(1,gv>0?P.md.mean*a/gv:1);q.O+=n*ov;q.H+=n*gv4Heavy(P.md,a)}});
 if(U){M.rights+=U;e.tokens+=U;gmbIncome(e,U)}return U}
function gmbIncome(e,n){const M=e.mob,g=n*GMB.YEN,r=n*GMB.NET;M.yen+=g;M.rev+=r;earn(r,`Bloom Social mobile voting: ${e.name}`)}
// every right moves from "held" to "cast" exactly once
function gmbCast(e,id,n){const M=e.mob;M.v[id]=(M.v[id]||0)+n;M.cast+=n;e.votes[id]=(e.votes[id]||0)+n;e.last[id]=++e.ts}
function gmbCastDay(e,d){const M=e.mob,live=new Set(geLive(e));let V=0;Object.keys(M.pend).map(Number).sort(()=>Math.random()-.5).forEach(id=>{const h=M.pend[id]||0;if(!h||!live.has(id))return;const c=Math.min(h,fbRound(h*(d>=e.vEnd?.985:.82)));if(c>0){M.pend[id]=h-c;gmbCast(e,id,c);V+=c}});return V}
{const f=geCast2;geCast2=function(e,d){let u=0,c=0;const on=e&&e.mob&&!e.final&&e.st=='voting'&&d>=e.mob.from&&!(e.mob.last>=d);try{if(on){e.mob.last=d;u=gmbBuy(e,d)}}catch(x){console.error('mobile voting',x)}
 const v=f.apply(this,arguments);try{if(on){c=gmbCastDay(e,d);e.cast+=c;(e.mob.dl=e.mob.dl||[]).push([d,u,c])}}catch(x){console.error('mobile voting',x)}return v+c}}
// Election Support Campaign of a fan club (bsoc.js): most of the money pays for advertising, a part buys voting rights in this
// channel. The fans already paid into the campaign, so their budget is not charged again.
function gmbFund(e,id,raised){if(!gmbOpen(e)||!geLive(e).includes(+id))return 0;const n=Math.floor((+raised||0)*.15/GMB.BUD);if(n<1)return 0;const M=e.mob;M.rights+=n;e.tokens+=n;M.tr++;M.fund=(M.fund||0)+n;gmbIncome(e,n);gmbCast(e,+id,n);e.cast+=n;return n}
// ---- the close: one result, both channels on record ------------------------------------------------------------------------------
function geChOf(e){const M=geMob(e),x=geSingleOf(e),F=e.final;if(F&&F.ch)return F.ch;const cds=x&&x.cd?x.cd.units:(F&&F.sales)||0;
 return{cd:cds,cdTok:geCdTok(e),cdV:geCdCast(e),mR:M?M.rights:0,mV:M?M.cast:0,tot:e.cast||0,cdRev:x?Math.round(x.rev||0):0,mRev:M?M.rev:0,mYen:M?M.yen:0,tr:M?M.tr:0}}
{const f=geClose;geClose=function(e){const was=e&&e.st,r=f.apply(this,arguments);try{if(was=='voting'&&e.final&&e.mob&&!e.final.ch){e.final.ch=geChOf(e);e.final.rows.forEach(z=>z.mb=geMobV(e,z.id));delete e.mob.c;delete e.mob.sv;delete e.mob.pend;e.mob.me.x=e.mob.me.r;e.mob.me.r=0}}catch(x){console.error(x)}return r}}
// statistics: a fan who used both channels is one voter
{const f=geVsBuild;geVsBuild=function(e){const F=e&&e.final,M=geMob(e);if(!F||F.vs||!M||!M.cast)return f.apply(this,arguments);const sv=F.rows.map(r=>r.votes),c0=e.cast,t0=e.tokens;let R;
 F.rows.forEach(r=>r.votes-=geMobV(e,r.id));e.cast=geCdCast(e);e.tokens=t0-M.rights;try{R=f.apply(this,arguments)}finally{F.rows.forEach((r,i)=>r.votes=sv[i]);e.cast=c0;e.tokens=t0}
 if(!R||!R.rows||!R.grp)return R;const cf=M.rights?Math.min(1,M.cast/M.rights):1;
 R.rows.forEach(r=>{const mv=geMobV(e,r.id),C=(M.c||{})[r.id]||{};if(!mv)return;let uv=0,hv=0;for(const ft in C){const q=C[ft],a=q.T?q.Aw/q.T:1,U=Math.min(Math.max(q.E,q.Ed),q.T/a)*cf,k=ft=='oshi'?'regular':ft;uv+=U*(1-(q.T?q.O/q.T:0));hv+=q.H*cf;r.mv[k]=Math.round((r.mv[k]||0)+q.T*cf);r.mu[k]=Math.round((r.mu[k]||0)+U*(1-(q.T?q.O/q.T:0)))}
  const cv=r.votes;r.heavy=Math.round(Math.min(100,(r.heavy*cv+hv*100)/(cv+mv))*10)/10;r.votes=cv+mv;r.mob=mv;r.uv=Math.max(1,Math.min(r.votes,r.uv+Math.round(uv)));r.avg=Math.round(r.votes/r.uv*100)/100});
 const G=R.grp;G.votes+=M.cast;G.uv=Math.min(G.votes,G.uv+Math.round(Object.values(M.sv||{}).reduce((a,v)=>a+v,0)*cf));G.unused+=M.rights-M.cast;return R}}
// ---- the player's own Bloom Social account -----------------------------------------------------------------------------------------
const gmbOpen=e=>!!(e&&e.mob&&e.st=='voting'&&!e.final&&S.day<e.vEnd);
const gmbTx=(e,o)=>{const A=e.mob.me;A.tx.unshift({id:'BV-'+String(e.ed||1).padStart(2,'0')+'-'+String(++A.sq).padStart(4,'0'),d:S.day,...o});return A.tx[0]};
// returns an error text or null; the whole transaction succeeds or nothing changes
function gmbMeBuy(e,n){n=Math.floor(+n);if(!gmbOpen(e))return gpT('Mobile voting is not open.','ตอนนี้ไม่ได้เปิดให้โหวตผ่านมือถือ');if(!(n>=1))return gpT('Choose how many voting rights to buy.','เลือกจำนวนสิทธิ์ที่จะซื้อก่อน');
 const A=e.mob.me;if(A.b+n>GMB.MAX)return gpT(`One account can buy up to ${GMB.MAX} rights in an election. You can still buy ${GMB.MAX-A.b}.`,`หนึ่งบัญชีซื้อได้สูงสุด ${GMB.MAX} สิทธิ์ต่อการเลือกตั้ง ซื้อเพิ่มได้อีก ${GMB.MAX-A.b} สิทธิ์`);
 const y=n*GMB.YEN;if(!spend(y,`Bloom Social voting rights: ${e.name}`))return gpT('Not enough money.','เงินไม่พอ');A.b+=n;A.r+=n;e.mob.rights+=n;e.tokens+=n;e.mob.tr++;gmbIncome(e,n);gmbTx(e,{k:'buy',n,y});return null}
function gmbMeVote(e,id,n){n=Math.floor(+n);id=+id;if(!gmbOpen(e))return gpT('Mobile voting is not open.','ตอนนี้ไม่ได้เปิดให้โหวตผ่านมือถือ');if(!geLive(e).includes(id))return gpT('This member is not a candidate.','เมมเบอร์คนนี้ไม่ได้ลงสมัคร');
 const A=e.mob.me;if(!(n>=1)||n>A.r)return gpT('You do not have that many voting rights.','สิทธิ์โหวตที่เหลืออยู่ไม่พอ');A.r-=n;A.u+=n;gmbCast(e,id,n);e.cast+=n;gmbTx(e,{k:'vote',n,m:id});return null}
// ---- finance ---------------------------------------------------------------------------------------------------------------------------------
try{FX_KIND.mvote='Mobile voting'}catch(x){}
