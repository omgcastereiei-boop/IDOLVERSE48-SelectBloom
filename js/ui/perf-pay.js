// =====================================================================================
//  IDOLVERSE48: Select Bloom! — faster days in long games with many members and fans
// -------------------------------------------------------------------------------------
//  A day-by-day test (90 members, 18 months) showed "Next day" becoming three times slower while nothing else grew:
//   · Bloom Social booked every gift and campaign payment on its own, and each one went through every fan cohort several
//     times. The payments of one day are now collected and shared out in one pass (same weights, budgets and records).
//   · Above 900 cohorts, every fan change of Bloom Social merged the whole fanbase again, although a merge cannot go below
//     members × fan types. The next merge now waits until the number of cohorts has really grown.
// =====================================================================================
let FPQ=null; // while Bloom Social plays its day: {cap:{group:money the fans still have}, L:[[kind,yen,units,member,group]]}
{const f=fxPayNow;fxPayNow=function(kind,yen,units,ctx){const Q=FPQ;if(!Q||!ctx||!ctx.mids||ctx.mids.length!=1||ctx.gid==null)return f.apply(this,arguments);yen=Math.round(yen);if(!(yen>0)||!S.fb)return 0;
 const g=ctx.gid;if(Q.cap[g]==null){let c=0;S.fb.segs.forEach(s=>{fxSeg(s);if(s.n>0&&s.bl>0&&fxGrpOk(s,g))c+=s.n*s.bl});Q.cap[g]=c}
 const paid=Math.min(yen,Math.floor(Q.cap[g]));if(!(paid>0))return 0;Q.cap[g]-=paid;Q.L.push([kind,paid,units||0,+ctx.mids[0],g,yen]);return paid}}
function fpqShare(kind,gid,P){// P: Map member → {y,u}
 const PR=FX_PREF[kind]||FX_PREF.other,T=fxTx(),A=[],W=new Map();let W0=0,Y=0,U=0,Y0=0;P.forEach((p,m)=>{W.set(m,0);Y+=p.y;U+=p.u;Y0+=p.y0});
 S.fb.segs.forEach(s=>{fxSeg(s);const g=fxGrpOk(s,gid);if(!g||s.n<=0||!(s.bl>0))return;const w=s.n*Math.max(20,s.bl)*PR[s.ft]*(s.pa==kind?1.6:1)*g*(.5+(s.pq??50)/100);if(!(w>0))return;W0+=w;let X=null;
  if(s.k!=null&&P.has(+s.k))(X=X||[]).push([+s.k,w*2.5*fxAf(s,s.k,1)/60,1]);for(const j in s.o)if(s.o[j]>0&&P.has(+j))(X=X||[]).push([+j,w*1.2*Math.min(1,s.o[j]/s.n),0]);if(X)for(const x of X)W.set(x[0],W.get(x[0])+x[1]);A.push([s,w,X])});
 let left=Y,rate=0;if(W0>0){P.forEach((p,m)=>{p.r=p.y/(W0+W.get(m));rate+=p.r});const M={};
  for(const[s,w,X]of A){let want=w*rate;if(X)for(const x of X)want+=x[1]*P.get(x[0]).r;const pay=Math.min(s.n*s.bl,want);if(!(pay>0))continue;const q=pay/want;s.bl-=pay/s.n;left-=pay;T.cat[s.ft]=(T.cat[s.ft]||0)+pay;
   const buyers=Math.min(s.n,Math.max(1,U*pay/Math.max(1,Y)/(1+(s.pq||50)/60)));s.bx=s.bx||{};s.bx[kind]=Math.min(s.n,(s.bx[kind]||0)+buyers*(1-(s.bx[kind]||0)/s.n));
   const y=Math.round(pay);if(y>0){s.h=s.h||{};s.h[kind]=(s.h[kind]||0)+y;s.h.yen=(s.h.yen||0)+y;s.last=S.day}
   if(X){const D=new Map();for(const x of X)D.set(x[0],(D.get(x[0])||w)+x[1]);D.forEach((ww,m)=>{M[m]=(M[m]||0)+ww*P.get(m).r*q})}}
  for(const m in M){const Z=T.mem[m]=T.mem[m]||{};Z[kind]=(Z[kind]||0)+M[m]}}
 const K=T.k[kind]=T.k[kind]||{y:0,u:0,t:0,b:0};K.y+=Y0;K.u+=U;K.t+=Math.max(1,Math.round(U/1.3));T.tot+=Y0;T.grp[gid]=(T.grp[gid]||0)+Y0;T.pub+=Y0-Y+Math.max(0,left);const F=fxS();F.tv=(F.tv||0)+1}
function fpqFlush(Q){const G=new Map();Q.L.forEach(([k,y,u,m,g,y0])=>{const key=k+'|'+g;let z=G.get(key);if(!z)G.set(key,z={k,g,P:new Map()});let p=z.P.get(m);if(!p)z.P.set(m,p={y:0,u:0,y0:0});p.y+=y;p.u+=u;p.y0+=y0});G.forEach(z=>fpqShare(z.k,z.g,z.P))}
{const f=bsDaily;bsDaily=function(){if(FPQ)return f.apply(this,arguments);const Q=FPQ={cap:{},L:[]};try{return f.apply(this,arguments)}finally{FPQ=null;try{if(Q.L.length)fpqFlush(Q)}catch(e){console.error('fan payments',e)}}}}
// ---- merging: only when there is something to merge ----------------------------------------------------------------------
let FPM={s:null,n:0};
bsFanDone=function(){const fb=S.fb;fb.ver=(fb.ver||0)+1;if(FPM.s!==S)FPM={s:S,n:0};if(fb.segs.length>Math.max(900,FPM.n)){fbMerge();FPM.n=Math.round(fb.segs.length*1.15)}if(FD_DEFER)FD_DIRTY=1;else{fdFixAll();fdWrite()}};
