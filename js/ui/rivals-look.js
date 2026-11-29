// =====================================================================================
//  Rival groups — names, looks and yearly costumes
//   · WINÉR4's top member is "Cara" (formerly "Center"); the former Main Vocal "Cara" becomes "Fuyuka".
//   · Every rival idol has fair skin.
//   · Signature looks: Yuki (SUMÉR4) long black hair · Cara (WINÉR4) dark brown hair ·
//     Riko (OMG4ki) cute yellow twin tails · Layla (Sefira) blonde ponytail, fierce.
//   · Yearly costumes — one identical outfit for the whole group, a new one every year:
//       OMG4ki  — original Japanese idol style in pink
//       WINÉR4  — winter elegance, long skirt, navy
//       SUMÉR4  — summer idol in light blue and yellow
//     Sefira (K-pop) keeps an individual, cool and fierce outfit per member (also new every year).
//   Applied to the saved roster (old saves too) and to every drawing of a rival member and the award ceremonies.
// =====================================================================================
const RVL_UNI=new Set(['omg4ki','winer4','sumer4']);
const RVL_LOOK={
 sumer4:{Yuki:{bk:2,hc:0}},
 winer4:{Cara:{hc:1}},
 omg4ki:{Riko:{bk:8,hc:3,hcx:'#ffd93b',hc2x:'#e3b41f',ey:0,mo:1}},
 sefira:{Layla:{bk:5,hc:3,hcx:'#f3d27a',hc2x:'#c9a54a',ey:3,mo:0}}};
const rvlYear=()=>{try{return dt().getFullYear()}catch(e){return 2026}};
function rvlRename(a){if(!a||a.id!='winer4'||!Array.isArray(a.mx))return;if(Array.isArray(a.mem)&&(a.mem.includes('Center')||new Set(a.mem).size!=a.mem.length)){const nm=a.mx.map(s=>s.nm);a.mem=[...nm,...a.mem.filter(n=>!nm.includes(n)&&n!='Center')]}if(a.lkR)return;
 a.mx.forEach(s=>{if(s.nm=='Cara'&&/Main Vocal/.test(s.pos||''))s.nm='Fuyuka'});a.mx.forEach(s=>{if(s.nm=='Center')s.nm='Cara'});
 a.lkR=1;if(Array.isArray(a.mem)){const nm=a.mx.map(s=>s.nm);a.mem=[...nm,...a.mem.filter(n=>!nm.includes(n)&&n!='Center'&&n!='Cara')]}}
function rvlAp(a,s,ap){if(!ap)return ap;const o={...ap,sk:0};delete o.skx;const L=(RVL_LOOK[a.id]||{})[s.nm];if(L){Object.assign(o,L);if(L.hcx==null){delete o.hcx;delete o.hc2x}}return o}
function rvlFix(a){try{if(!a||a.cat=='player'||!Array.isArray(a.mx))return;rvlRename(a);a.mx.forEach(s=>{if(s&&s.ap)s.ap=rvlAp(a,s,s.ap)})}catch(e){console.error('rvlFix',e)}}
// one uniform per group and year (deterministic: the same year always gives the same outfit)
const RVL_CACHE=new Map();
function rvlUni(aid,year){const k=aid+'|'+year;if(RVL_CACHE.has(k))return czClone(RVL_CACHE.get(k));const r=mulb(awSeedN('uni|'+k)),P=L=>L[Math.floor(r()*L.length)],C=czPiece;let p;
 if(aid=='omg4ki'){const m=P(['#ff9cc8','#ffb3d4','#f77fb4','#ff8fbf','#ffa6cf']),w='#ffffff',g=P(['#ffd84d','#ff5fa2','#f3c35c']);
  p={top:C(P(['blouse','sweettop','perftop','middy']),m,w,g,{dc:w}),sleeve:C(P(['puff','lpuff','short','flutter']),m,w),collar:C(P(['frill','sailor','bigsailor','layfrill','lacebib']),w,m,g,{dc:m}),outer:{t:'none'},dr:{t:'none'},
   bottom:C(P(['layered','tiersum','fluffy','ruffles','bowskirt','pleated']),m,w,g,{dc:w,pat:P(['solid','solid','dots','hearts']),pc:w,pd:.55}),over:r()<.5?C('frillhem',w):{t:'none'},
   shoes:C(P(['mary','ribbonshoe','frillplat','maryplat']),m,w),legs:C(P(['knee','socks']),w,m,0,{v:1}),x:{ribbon:C('ribbon',P(['#ff5fa2',w,g]))},a:{hbow:C('hbow',P(['#ff5fa2',m,w])),earrings:C('earrings',m,g)}}}
 else if(aid=='winer4'){const n=P(['#1f2a5c','#26346e','#18224a','#202c66']),sv=P(['#c9ced8','#dfe3ea','#e8f0fb']),l=P(['#ffffff','#b8d3f0','#f7f9ff']);
  p={top:C(P(['blouse','perftop','sweettop','haltop']),n,sv,l,{dc:sv,fab:P(['satin','velvet'])}),sleeve:C(P(['long','formal','lace','bell']),n,sv),collar:C(P(['high','formal','boat','vneck']),n,sv,l),outer:r()<.45?C(P(['bolero','cardigan','coat']),P([n,'#ffffff']),sv,l):{t:'none'},dr:{t:'none'},
   bottom:C('gown',n,sv,l,{dc:sv,fab:P(['satin','velvet']),pat:P(['solid','solid','sparkle']),pc:sv}),over:{t:'none'},
   shoes:C(P(['heels','ankle']),n,sv),legs:C('stockings',P(['#d9dde6','#1f2a5c']),sv),x:{},a:{earrings:C('earrings',sv,l),necklace:C('necklace',sv,l)}}}
 else{const b=P(['#8fd3ff','#7cc8f2','#a6dcff','#6ab8ea']),y=P(['#ffd84d','#ffe680','#ffcf3a']),w='#ffffff';
  p={top:C(P(['middy','blouse','sweettop','perftop']),w,b,y,{dc:b}),sleeve:C(P(['short','puff','flutter']),w,b),collar:C(P(['sailor','bigsailor','frill','round']),b,y,w,{dc:y}),outer:{t:'none'},dr:{t:'none'},
   bottom:C(P(['pleated','flared','tiersum','layered','mini']),b,y,w,{dc:y,pat:P(['solid','solid','stripe','dots']),pc:w}),over:{t:'none'},
   shoes:C(P(['sneakers','mary','ribbonshoe']),y,w),legs:C(P(['socks','knee']),w,b),x:{ribbon:C('ribbon',y)},a:{hribbon:C('hribbon',y,b)}}}
 RVL_CACHE.set(k,p);return czClone(p)}
// Sefira: an individual K-pop stage outfit per member and year (the award-ceremony style generator, seeded by year)
function rvlKpop(a,i,year){try{return awOutfit(a,i,a.id+'|'+year)}catch(e){return null}}
function rvlCd(a,i,year){if(!a)return null;if(RVL_UNI.has(a.id))return rvlUni(a.id,year);if(a.id=='sefira')return rvlKpop(a,i,year);return null}
{const f=rvPm;rvPm=function(a,s){const r=f.apply(this,arguments);try{if(a&&a.cat!='player'){r.ap=rvlAp(a,s,r.ap);const i=Array.isArray(a.mx)?a.mx.indexOf(s):0,cd=rvlCd(a,Math.max(0,i),rvlYear());if(cd)r.ap={...r.ap,cd}}}catch(e){console.error('rvPm look',e)}return r}}
{const f=rvRoster;rvRoster=function(a){const r=f.apply(this,arguments);rvlFix(a);return r}}
{const f=indStars;indStars=function(a){rvlFix(a);return f.apply(this,arguments)}}
// award ceremonies: the group uniform of that ceremony's year (Sefira: individual)
{const f=awNpcCz;awNpcCz=function(Y,aid,i){try{const a=S.ind.A[aid];if(a&&(RVL_UNI.has(aid)||aid=='sefira')&&Y&&Y.y!=null){const cd=rvlCd(a,i,Y.y);if(cd)return cd}}catch(e){console.error(e)}return f.apply(this,arguments)}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S&&S.ind&&S.ind.A)Object.values(S.ind.A).forEach(rvlFix)}catch(e){console.error(e)}return r}}
