// =====================================================================================
//  IDOLVERSE48: Select Bloom! — sort members by their latest Handshake Event
// -------------------------------------------------------------------------------------
//  hsTm = sessions (tickets used at her booth), hsPp = different people who came: the same numbers as on the event's result page.
//  Only the latest finished Handshake Event of each group counts (2-Shot Events are separate); a member who was not there shows "—" and counts
//  as 0. Nothing is stored: values are read from the results kept with the singles, once per screen.
//  The keys are part of STATS, so every list, auto-select and auto-arrange that uses it offers them (core sv / svs, ageS).
// =====================================================================================
let HSL=null;
const HSL_O=[['hsTm','Latest handshake: sessions','จับมือล่าสุด: จำนวนครั้ง'],['hsPp','Latest handshake: people','จับมือล่าสุด: จำนวนคน']];
const hslOp=()=>HSL_O.map(([k,e,t])=>[k,ageT(e,t)]);
function hslMap(){if(HSL&&HSL.s===S)return HSL.M;const M=new Map();(S.groups||[]).forEach(g=>{let P=null,d=-1;(gsCtx(g.id,'singles')||[]).forEach(x=>(x.promo||[]).forEach(r=>{const p=r&&r.type=='handshake'&&r.res;if(!p||!Array.isArray(p.rows)||p.fmt=='two')return;const k=r.day2??r.day??0;if(k>=d){d=k;P=p}}));
  if(P)P.rows.forEach(r=>{const o=M.get(r.mid);if(!o||d>o.d)M.set(r.mid,{d,hsTm:r.inter,hsPp:r.uv})})});HSL={s:S,M};return M}
const hslRaw=(m,k)=>{const r=m&&m.id!=null&&hslMap().get(m.id);return r&&r[k]!=null?Math.round(r[k]):null};
const hslV=(m,k)=>hslRaw(m,k)||0,hslS=(m,k)=>{const v=hslRaw(m,k);return v==null?'—':v.toLocaleString()};
{const f=render;render=function(){HSL=null;return f.apply(this,arguments)}}
{const f=hsRun2;hsRun2=function(){HSL=null;const r=f.apply(this,arguments);HSL=null;return r}}
{const i=STATS.findIndex(x=>x[0]=='geRk'),L=HSL_O.map(z=>[z[0],z[1]]);STATS.splice(i<0?STATS.length:i,0,...L);ORG_SORT.splice(3,0,...L);CC_MSORT.push(...L)}
HSL_O.forEach(z=>I18N_TH[z[1]]=z[2]);
// Idol Collection: the number on each card while the list is sorted by it
{const f=mcard;mcard=function(m){const h=f.apply(this,arguments),k=view=='members'&&ui.f&&ui.f.sk;return k=='hsTm'||k=='hsPp'?h.replace(/<\/div>\s*<\/div>\s*$/,`<small class="hslv" data-notr>🤝 ${hslS(m,k)}</small></div></div>`):h}}
