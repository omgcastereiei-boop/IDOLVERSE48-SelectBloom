// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Who really buys CDs (purchase demand of a growing fanbase)
// -------------------------------------------------------------------------------------
//  A supporter is not automatically a customer. This file only answers one question for the fan segments that
//  already exist (S.fb.segs: Casual · Regular(Light) · Dedicated(Core) · Hardcore): what part of them buys.
//   1. ceAct(type, N): a small group is carried by fans who found it themselves and buy. The larger a fanbase grows,
//      the more of its new supporters came through TV, streaming and social media and never buy a CD. Casual fans
//      thin out first, Hardcore fans last. Nothing changes for small groups (20,000 fans: 99.7%), and there is no
//      ceiling: a bigger fanbase always sells more, just not in proportion.
//   2. ceHabit(segment): purchase frequency, willingness to spend, CD collecting and how long ago
//      the segment last bought one.
//   3. ceRivals(): big releases of other acts in the same weeks take a little of the money of lighter fans.
//  Interest in the release, Kami Oshi / Oshi, loyalty, concept and music reception, promotion, fatigue and price are
//  decided in cd-demand.js / release-price.js; the monthly fan budget in faneco.js. Rival acts use ceReach too.
//  Loaded before cd-demand.js. No save data of its own: past sales are never recalculated.
// =====================================================================================
const CE={N0:3000000,A:{casual:.62,oshi:.54,dedicated:.45,hardcore:.38,collector:.38,dormant:.62},
 RIV:{casual:.16,oshi:.12,dedicated:.05,hardcore:.02},H:{casual:.4,oshi:.6,dedicated:.8,hardcore:1,collector:1}};
const ceCl=(v,a,b)=>Math.max(a,Math.min(b,v));
// share of a fan type that is an active purchasing supporter in a fanbase of N people
const ceAct=(ft,N)=>Math.pow(1+Math.max(0,N||0)/CE.N0,-(CE.A[ft]??.5));
// the same for a whole fanbase (formulas that only know the number of fans)
const ceReach=N=>Math.pow(1+Math.max(0,N||0)/CE.N0,-.45);
// a long pre-order reaches extra buyers; a group whose fans already hear about every release has few left to reach
const cePre=(len,reach)=>1+.45*Math.log(1+(len||0)/7)*Math.pow(ceCl(reach??1,.05,1),1.3);
// buying habits of one segment (1 = a normal fan of her type)
function ceHabit(s){const h=CE.H[s.ft]??.5;let f=1+.5*((s.pq??(25+45*h))-(25+45*h))/100+.35*((s.ws??(35+35*h))-(35+35*h))/100+(s.pa=='cd'?.14:s.pa?-.07:0);
 if(s.h&&s.h.cdb>0&&s.cdl!=null&&S.day-s.cdl>400)f-=.12;return ceCl(f,.55,1.5)}
// other acts' singles around today: 0 (quiet weeks) … 1 (several million-sellers at once)
function ceRivals(){try{const R=S.ind&&S.ind.R;if(!R)return 0;let t=0;for(const k in R){const r=R[k];if(r&&r.k=='s'&&r.F>0&&Math.abs(r.day-S.day)<=10&&!(S.ind.A[r.aid]&&S.ind.A[r.aid].cat=='player'))t+=r.F}return t/(t+900000)}catch(e){return 0}}
// all types at once; cnt = fans of each type. When an unusually large part of millions of fans counts as Core or Hardcore, they
// are no longer the few who buy everything: the type behaves like the one of a larger fanbase. No effect on small groups.
const CE_TYPES=['casual','oshi','dedicated','hardcore','collector','dormant'],CE_SH={oshi:.5,dedicated:.24,hardcore:.14,collector:.14};
const ceActs=(N,cnt)=>Object.fromEntries(CE_TYPES.map(t=>[t,ceAct(t,N*Math.pow(Math.max(1,CE_SH[t]&&cnt&&N>0?(cnt[t]||0)/N/CE_SH[t]:1),2))]));
function ceCtx(N,cnt){const c=ceRivals(),riv={};CE_TYPES.forEach(t=>riv[t]=1-(CE.RIV[t]||.02)*c);return{N,act:ceActs(N,cnt),riv}}
const ceBuy=(s,C)=>(C.act[s.ft]??.5)*(C.riv[s.ft]??1)*ceHabit(s);
// digital singles of older saves were given a "stock" of 5,000,000 as if it were a limit
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S)(S.groups||[{id:0}]).forEach(g=>{const go=()=>(S.singles||[]).forEach(x=>{if(x.sale&&(x.fmt=='digital'||x.spFmt=='digital'))x.sale.eds.forEach(e=>{if(e.cap==5000000)e.cap=999999999})});typeof gsWith=='function'?gsWith(g.id,go):go()})}catch(e){console.error(e)}return r}}
