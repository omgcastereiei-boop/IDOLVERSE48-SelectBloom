// =====================================================================================
//  Dynamic popularity (extends fan3.js — same fan database, same Fan IDs, no new fan types)
//  · Current popularity = ACTIVE supporters (Kami Oshi > Oshi > other supporters; dormant fans count very little)
//    + buzz + "heat" (recent public attention). Lifetime totals are not the ranking factor any more.
//  · Heat (S.fb.heat[id], 0–100) rises with what a member actually earns (the activity signals that already flow
//    through fbSync → fdInterest: releases, center / senbatsu, theater incl. Breakthroughs, concerts, variety, MV,
//    drama, documentaries…) relative to her own fanbase, and fades every day (older achievements lose weight).
//  · Growth from a signal has diminishing returns on the member's OWN supporter count (small fanbase = room to grow,
//    big fanbase = still the largest absolute numbers and the best retention). Nothing is created for free.
//  · Lifecycle: fans of a member with no attention slowly lose activity (→ the existing Active → Dormant → Former
//    path); fans of a member in the spotlight stay active, and dormant fans come back (Reactivated).
//    Status shown for a Fan ID: Active / Cooling / Inactive (Dormant) / Reactivated.
//  · Migration: a few fans move their Kami Oshi to a member they already like who is hotter now (the old one
//    stays as Oshi for most of them), add / drop Oshi; casual fans move far more readily than hardcore fans.
//    Moved fans keep their IDs and are never counted as new fans. At most ~2% of active fans move per month.
//  · Momentum (monthly, from the real popularity history): Breakthrough / Rising / Stable / Declining.
//  No generation, debut date or seniority enters any formula.
// =====================================================================================
const PDY_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const pdyH=()=>{const fb=S&&S.fb;if(!fb)return{};return fb.heat=fb.heat||{}};
const pdyEff=X=>(X.k-X.kd)*1.25+(X.o-X.od)*.9+(X.u-X.ud)*.35+X.dorm*.05;
{const f=popOf;popOf=function(m){try{const fb=S&&S.fb,E=fb&&fb.eff&&fb.eff[m.id];if(E!=null&&Number.isFinite(E)){const h=(fb.heat&&fb.heat[m.id])||0;const raw=68*Math.sqrt(Math.max(0,E)/30000)+.18*(m.buzz||0)+.22*h;return cl(Math.round(raw<=70?raw:70+30*(1-Math.exp(-(raw-70)/60))))}}catch(e){}return f(m)}}
fdWrite=function(){const fb=S.fb;const M=fdSup();fb.eff=fb.eff||{};S.fans=fb.segs.reduce((a,s)=>a+s.n,0);fb.lastS=S.fans;fdAct().forEach(m=>{const X=M[m.id];if(!X)return;m.fans=X.t;fb.mf[m.id]=m.fans;fb.eff[m.id]=Math.round(pdyEff(X));try{m.pop=popOf(m)}catch(e){}});fb.ver++};
// new fans choosing a Kami Oshi lean toward members with recent attention (fans brought in by real activity only)
{const f=fdAppealW;fdAppealW=function(m){let h=0;try{h=(S.fb.heat&&S.fb.heat[m.id])||0}catch(e){}return f.apply(this,arguments)*(.25+Math.min(1.75,h/25))}}
// per-member diminishing returns + heat from the activity signal
const pdyDim=n=>Math.max(.45,Math.min(1.4,1.4*Math.pow(1+Math.max(0,n)/50000,-.3)));
function pdyHeat(id,v){const H=pdyH();H[id]=Math.max(0,Math.min(100,(H[id]||0)+v))}
{const f=fdInterest;fdInterest=function(m,d,org){if(!(d>0))return f.apply(this,arguments);const n=(S.fb.mf&&S.fb.mf[m.id])||m.fans||0;try{pdyHeat(m.id,Math.min(22,140*d/(n+4000)))}catch(e){}return f.call(this,m,Math.round(d*pdyDim(n)),org)}}
{const f=fdDisinterest;fdDisinterest=function(m,d){try{pdyHeat(m.id,-Math.min(10,60*d/((m.fans||0)+4000)))}catch(e){}return f.apply(this,arguments)}}
{const f=fbAcquire;fbAcquire=function(n,o){try{if(o&&o.mid!=null&&n>0&&o.via!='member'){const m=get(o.mid);pdyHeat(o.mid,Math.min(8,60*n/(((m&&m.fans)||0)+4000)))}}catch(e){}return f.apply(this,arguments)}}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{const H=pdyH();for(const k in H){H[k]*=.985;if(H[k]<.05)delete H[k]}}catch(e){}return r}}
// monthly: lifecycle, migration, momentum
const PDY_TF={casual:1,oshi:.6,dedicated:.3,hardcore:.08};
function pdyMonthly(){const fb=S.fb,H=pdyH(),act=fdAct(),ids=new Set(act.map(m=>m.id)),hot=id=>H[id]||0;let moved=0,re=0;const A=fb.segs.reduce((a,s)=>a+(s.ft!='dormant'?s.n:0),0),cap=Math.max(2,Math.round(A*.02));
 fb.segs.slice().forEach(s=>{if(!(s.n>0)||!ids.has(s.k))return;const hk=hot(s.k),tf=PDY_TF[s.ft]||.6;
  if(s.ft!='dormant'){s.eng=fbCl(s.eng+Math.max(-3,Math.min(3,(hk-22)*.09))*(s.ft=='hardcore'?.5:1));if(hk>40)s.loy=fbCl(s.loy+.5);
   // Kami Oshi migration toward a member this fan already follows who is clearly hotter now
   if(moved<cap&&s.n>=2){let best=null,bh=hk+10;for(const j in s.o){if(ids.has(+j)&&hot(+j)>bh){bh=hot(+j);best=+j}}for(const j in s.u){if(ids.has(+j)&&hot(+j)>bh+6){bh=hot(+j)-6;best=+j}}
    if(best!=null){const rate=Math.min(.05,.05*(bh-hk-10)/40)*tf*(1.2-s.loy/100),c=Math.min(cap-moved,fbRound(s.n*Math.max(0,rate)));
     if(c>0){const t=c<s.n?fbSplit(s,c):s,old=t.k;t.k=best;delete t.o[best];delete t.u[best];const room=FD_OMAX*t.n-Object.values(t.o).reduce((a,b)=>a+b,0);if(room>0)t.o[old]=Math.min(t.n,Math.round(t.n*.6),room);t.mig=S.day;moved+=t.n;try{fbLife(old,'kl',t.n);fbLife(best,'kg',t.n)}catch(e){}}}}
   // Oshi add / drop with attention
   for(const j in s.o){if(+j!=s.k&&ids.has(+j)&&hot(+j)<6&&s.ft!='hardcore'){const c=fbRound(s.o[j]*.03*tf);if(c>0){s.o[j]-=c;s.u[j]=(s.u[j]||0)+c}}}
   for(const j in s.u){if(+j!=s.k&&ids.has(+j)&&hot(+j)>45){const room=FD_OMAX*s.n-Object.values(s.o).reduce((a,b)=>a+b,0),c=Math.min(room,fbRound(s.u[j]*.03),s.n-(s.o[j]||0));if(c>0){s.u[j]-=c;s.o[j]=(s.o[j]||0)+c}}}}
  else if(hk>40){const c=fbRound(s.n*Math.min(.15,.12*(hk-40)/60)*(.6+s.loy/150));if(c>0){const t=c<s.n?fbSplit(s,c):s;t.ft=t.pf&&t.pf!='dormant'?(t.pf=='hardcore'?'dedicated':t.pf):'oshi';delete t.dsince;t.eng=fbCl(t.eng+20);t.re=S.day;re+=t.n}}});
 fb.pdyLog=fb.pdyLog||[];fb.pdyLog.push([S.day,moved,re]);if(fb.pdyLog.length>24)fb.pdyLog.shift()}
function pdyMom(){const fb=S.fb,P=fb.popH=fb.popH||{};fdAct().forEach(m=>{const L=P[m.id]=P[m.id]||[];L.push(m.pop|0);if(L.length>13)L.shift()})}
function pdyState(m){const L=(S.fb&&S.fb.popH&&S.fb.popH[m.id])||[];if(L.length<2)return null;const n=L.length,d1=L[n-1]-L[n-2],d3=L[n-1]-L[Math.max(0,n-4)];
 const k=d1>=8||d3>=15?'Breakthrough':d1>=2||d3>=5?'Rising':d1<=-2||d3<=-5?'Declining':'Stable';return{k,d1,d3}}
const PDY_ST={Breakthrough:['ทะลุเป้า','#e0408a'],Rising:['กำลังมาแรง','#2e9a5c'],Stable:['คงที่','#7d8794'],Declining:['กำลังลดลง','#c0602e']};
{const f=fbMonthly;fbMonthly=function(){try{pdyMonthly()}catch(e){console.error(e)}const r=f.apply(this,arguments);try{pdyMom()}catch(e){console.error(e)}return r}}
// Fan ID status: Active / Cooling / Inactive / Reactivated
{const f=fdFanOf;fdFanOf=function(s){const r=f.apply(this,arguments);try{if(r){if(s.ft=='dormant')r.status=PDY_T('Inactive','ไม่เคลื่อนไหว');else if(s.re&&S.day-s.re<90)r.status=PDY_T('Reactivated','กลับมาเชียร์');else if(s.eng<40)r.status=PDY_T('Cooling','เริ่มห่างหาย');else r.status=PDY_T('Active','เชียร์อยู่')}}catch(e){}return r}}
// profile: current popularity, active supporters, momentum
{const f=fdSupHtml;fdSupHtml=function(m){const h=f.apply(this,arguments);try{if(!h)return h;const st=pdyState(m),E=(S.fb.eff||{})[m.id]||0,H=Math.round(pdyH()[m.id]||0),c=st&&PDY_ST[st.k];
 return h+`<div class="st pdy">${PDY_T('Current popularity','ความนิยมปัจจุบัน')} <b>${m.pop|0}</b> · ${PDY_T('Recent attention','กระแสช่วงนี้')} <b>${H}</b>/100 · ${PDY_T('Momentum','แนวโน้ม')} ${st?`<b style="color:${c[1]}">${PDY_T(st.k,c[0])}</b> (${st.d1>=0?'+':''}${st.d1} ${PDY_T('this month','เดือนนี้')})`:'—'}<br><small>${PDY_T('Popularity follows active supporters and what she is doing now; it can rise or fall for anyone, whatever her generation.','ความนิยมคิดจากแฟนที่ยังเชียร์อยู่และผลงานช่วงนี้ ขึ้นหรือลงได้ทุกคนไม่ว่ารุ่นไหน')}</small></div>`}catch(e){return h}}}
// migration for old saves: compute eff once so popularity switches to the new formula without waiting for a fan update
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S&&S.fb&&S.fb.segs&&!S.fb.eff){fdWrite()}}catch(e){}return r}}
