// =====================================================================================
//  Costume system v3 — renderer side (same design format, every old costume draws as before)
//  · Lengths: mini skirt (short / standard / medium / longer) and shorts (extra-short / short /
//    standard / longer) stored as piece.ln ('' = standard, so old pieces keep their length).
//    The mini skirt now follows the hip line (no gap at the waist, no clipping over the hips).
//  · Plain T-shirts: regular, slim and oversized fit, solid colour, no print (ptee / pteeslim / pteeover).
//  · Complete garments: a top chosen in the designer carries piece.ig = 1. Its own sleeves and
//    neckline are drawn while the sleeve / collar slots are empty; a sleeve or collar piece replaces
//    the built-in one (never two collars). Pieces saved before this update have no ig and are unchanged.
//  · Bow switch: piece.nb = 1 removes the bow(s) drawn by that piece only (ribbons, sashes, skirts...).
//  · Show / hide: piece.hid = 1 keeps a piece in the costume without drawing it.
// =====================================================================================
const CZ3_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;

// ---- 1. lengths ------------------------------------------------------------------------------------------------------------------
const CZ3_LEN={mini:[['s','Short','สั้น'],['','Standard','มาตรฐาน'],['m','Medium','กลาง'],['l','Longer','ยาว']],
 shorts:[['xs','Extra-short','สั้นพิเศษ'],['s','Short','สั้น'],['','Standard','มาตรฐาน'],['l','Longer','ยาว']]};
const CZ3_MINI={s:81.8,'':84,m:89.4,l:95.6};
// mini skirt: waistband at 69, follows the hips (widest around y 78), then a light A-line to the hem
CZX_BOT.__mini3=(B,f,l)=>{const L=CZ3_MINI[B.ln||'']||84,W=11.6+(L-84)*.25,q=N2;
 const d=`M41.1 69L58.9 69C60.3 72.4 61 75.4 61.1 78L${q(50+W)} ${L}Q50 ${q(L+2)} ${q(50-W)} ${L}L38.9 78C39 75.4 39.7 72.4 41.1 69Z`;
 return{svg:`<path d="${d}" fill="${f}" stroke="${l}" stroke-width=".35" stroke-linejoin="round"/><path d="M41 70.6H59" stroke="${B.c2||'#ffffff'}" stroke-width="1.2"/>`,hem:L}};
// shorts: the standard length is the original drawing; the others change the inseam (part of the leg covered)
const CZ3_SH={xs:0,s:.1,'':.24,l:.4};
CZX_BOT.__shorts3=(B,f,l,id)=>{const ln=B.ln||'',t1=CZ3_SH[ln]??.24,xs=ln=='xs',c2=B.c2||'#ffffff',c3=B.c3||'#f3c35c';
 const cut=xs?'M0 69H100V79.2L61.2 79.4Q55.6 80.4 51 83H49Q44.4 80.4 38.8 79.4L0 79.2Z':'M0 69H100V82H0Z';
 let svg=`<clipPath id="${id}p3"><path d="${cut}"/></clipPath><path d="${torsoD}" fill="${f}" stroke="${f}" stroke-width="1.1" clip-path="url(#${id}p3)"/><clipPath id="${id}p3o"><path d="${xs?cut:'M0 69H100V82H0Z'}"/></clipPath><path d="${torsoD}" fill="none" stroke="${l}" stroke-width=".35" clip-path="url(#${id}p3o)"/>`;
 svg+=`<path d="M50 ${xs?77:78}V75" stroke="${l}" stroke-width=".35"/><path d="M41.2 70.6H58.8" stroke="${c2}" stroke-width="1.2"/><circle cx="50" cy="70.6" r=".6" fill="${c3}"/>`;
 if(xs)svg+=`<path d="M38.8 79.4Q44.4 80.4 49 83M61.2 79.4Q55.6 80.4 51 83" stroke="${c2}" stroke-width=".8" fill="none" stroke-linecap="round"/><path d="M38.8 79.4Q44.4 80.4 49 83M61.2 79.4Q55.6 80.4 51 83" stroke="${l}" stroke-width=".2" fill="none" transform="translate(0 .45)"/>`;
 const pf=xs?null:LJ=>LJ.map(J=>{const S=limbPts(J,t=>legProf(t)+1.2+Math.max(0,.2-t)*9,16);return`<path d="${limbPath(S,0,t1,.15,.6)}" fill="${f}" stroke="${l}" stroke-width=".35"/><path d="${limbPath(S,Math.max(0,t1-.04),t1,.4)}" fill="${c2}"/>`}).join('');
 return{svg,hem:0,pf}};

// ---- 2. plain T-shirts -------------------------------------------------------------------------------------------------------------
// drawn over a base top (t4Base repaints the torso so nothing of the base type shows): regular = T-shirt cut,
// slim = the closer blouse cut, oversized = T-shirt cut with a dropped, looser hem
czxTop('ptee','tee',(T,f,l,hem)=>t4Base(T,f,hem));
czxTop('pteeslim','blouse',(T,f,l,hem)=>t4Base(T,f,hem)+`<path d="M42.2 58Q41.4 62 42.4 66M57.8 58Q58.6 62 57.6 66" stroke="${l}" stroke-width=".25" fill="none" opacity=".35"/>`);
czxTop('pteeover','tee',(T,f,l,hem)=>t4Base(T,f,hem)+`<path d="M38.4 47.4Q37.6 52 38.6 56M61.6 47.4Q62.4 52 61.4 56" stroke="${l}" stroke-width=".35" fill="none"/>`);
T4X.pteeover=(T,f,l)=>({mid:`<path d="M37.6 66Q36.4 74 37.2 80.4Q50 82.4 62.8 80.4Q63.6 74 62.4 66Q50 69 37.6 66Z" fill="${f}" stroke="${l}" stroke-width=".4"/><path d="M42.6 70.4Q41.8 75 42.6 80.6M57.4 70.4Q58.2 75 57.4 80.6" stroke="${l}" stroke-width=".28" fill="none" opacity=".35"/>`});
{const c=CZ_CATS.find(x=>x.k=='top'),i=c.items.findIndex(x=>x[0]=='tee')+1;c.items.splice(i,0,['ptee','Plain T-shirt (regular fit)'],['pteeslim','Plain T-shirt (slim fit)'],['pteeover','Plain T-shirt (oversized)'])}
const CZ3_PTEE=new Set(['ptee','pteeslim','pteeover']);

// ---- 3. complete garments ---------------------------------------------------------------------------------------------------------
// top -> its built-in sleeves (sl) and neckline (col); cuff: which colour the sleeve cuff takes; always: integrated even without ig
const CZ3_IG={tee:{sl:'short',col:'crew'},ptee:{sl:'short',col:'crew',always:1},pteeslim:{sl:'short',col:'crew',always:1},pteeover:{sl:'short',col:'crew',always:1},
 teeover:{sl:'short',col:'crew'},teeknot:{sl:'short',col:'crew'},teeringer:{sl:'short',cuff:'c2'},teeraglan:{sl:'short',cuff:'c2'},graphictee:{sl:'short'},croptee:{sl:'short'},
 shirt:{sl:'long',col:'shirtc'},resort:{sl:'short'},jersey:{sl:'short'},sweatshirt:{sl:'long'},hoodie:{sl:'long'},crophoodie:{sl:'long'},trackjkt:{sl:'long'},zipup:{sl:'long'},
 sleeveless:{},crop:{},tube:{},cami:{},tankini:{},pracTank:{},athtop:{}};
const cz3IsIg=T=>!!(T&&CZ3_IG[T.t]&&(T.ig||CZ3_IG[T.t].always));
const CZ3_NCOL=['krongkho','furcollar','gothcollar'];
const cz3HasNcol=cd=>!!(cd&&cd.ncol&&CZ3_NCOL.some(k=>cd.ncol[k]&&!cd.ncol[k].hid));
// the pieces a complete garment adds to the drawing (only into empty slots)
function cz3Builtin(cd){const T=cd&&cd.top,out={};if(!cz3IsIg(T)||(cd.dr&&cd.dr.t&&cd.dr.t!='none'))return out;const G=CZ3_IG[T.t];
 if(G.sl&&(!cd.sleeve||!cd.sleeve.t||cd.sleeve.t=='none'))out.sleeve={...T,t:G.sl,v:0,c2:G.cuff?(T[G.cuff]||T.c1):T.c1,nb:0,hid:0,_ig:1};
 if(G.col&&(!cd.collar||!cd.collar.t||cd.collar.t=='none')&&!cz3HasNcol(cd))out.collar={...T,t:G.col,v:0,nb:0,hid:0,_ig:1};
 return out}

// ---- 4. hidden pieces -------------------------------------------------------------------------------------------------------------
function cz3HasHid(cd){if(!cd||typeof cd!='object')return false;for(const k in cd){const v=cd[k];if(!v||typeof v!='object')continue;if(v.t){if(v.hid)return true}else for(const j in v){if(v[j]&&v[j].hid)return true}}return false}
function cz3Strip(cd){const c={};for(const k in cd){const v=cd[k];if(!v||typeof v!='object'){c[k]=v;continue}
  if(v.t)c[k]=v.hid?(k=='top'||k=='bottom'||k=='shoes'?v:{t:'none'}):v;else{const o={};for(const j in v)if(!(v[j]&&v[j].hid))o[j]=v[j];c[k]=o}}return c}
{const f=figBuild;figBuild=function(m,l,id){if(l&&l.cd&&cz3HasHid(l.cd))l={...l,cd:cz3Strip(l.cd)};return f.call(this,m,l,id)}}
{const f=headParts;headParts=function(m,ex,id,opt){try{const a=opt&&opt.a;if(a&&a.cd&&cz3HasHid(a.cd))opt={...opt,a:{...a,cd:cz3Strip(a.cd)}}}catch(e){}return f.apply(this,[m,ex,id,opt||{}].concat([].slice.call(arguments,4)))}}

// ---- 5. bow switch ------------------------------------------------------------------------------------------------------------------
// While a piece is being drawn it is the "current piece"; a bow drawn then belongs to it and is left out when piece.nb is set.
// _pb marks a probe piece: the probe counts its bows to know whether the piece has any (switch shown only then).
let CZB_CUR=null,CZB_IN=0,CZB_SKIP1=0,CZB_N=0;
const czbOff=()=>{if(CZB_SKIP1){CZB_SKIP1=0;return true}if(CZB_CUR){if(CZB_CUR._pb)CZB_N++;if(CZB_CUR.nb)return true}return false};
{const f=bowS;bowS=function(){return czbOff()?'':f.apply(this,arguments)}}
{const f=bowSvg;bowSvg=function(){return czbOff()?'':f.apply(this,arguments)}}
{const f=czPat;czPat=function(pid,P){if(CZB_IN&&P&&typeof P=='object'&&P.t)CZB_CUR=P;return f.apply(this,arguments)}}
const czbW=(fn,pick)=>{if(typeof fn!='function'||fn.__czb)return fn;const w=function(){const pv=CZB_CUR;const P=pick(arguments);if(P&&typeof P=='object')CZB_CUR=P;try{return fn.apply(this,arguments)}finally{CZB_CUR=pv}};Object.assign(w,fn);w.__czb=1;return w};
let CZB_WRAPPED=0;
function czbWrapAll(){CZB_WRAPPED=Object.keys(CZX).length+Object.keys(CZX_TOP).length+Object.keys(CZX_BOT).length;const a0=a=>a[0];
 [CZX_TOP,CZX_BOT,CZX_COL,CZX_OUT,T4X].forEach(R=>Object.keys(R).forEach(k=>{R[k]=czbW(R[k],a0)}));
 Object.keys(CZX_DR).forEach(k=>{const R=CZX_DR[k];if(R&&R.sk)R.sk=czbW(R.sk,a0)});
 Object.keys(CZX).forEach(k=>{const D=CZX[k];if(!D)return;if(D.draw)D.draw=czbW(D.draw,a=>a[0]&&a[0].P);if(D.head)D.head=czbW(D.head,a=>a[0]&&a[0].P);if(D.arm)D.arm=czbW(D.arm,a=>a[3]&&a[3].P)})}
{const f=czHeadAcc;czHeadAcc=function(cd){const H=cd&&cd.a&&cd.a.hribbon;CZB_SKIP1=H&&H.nb?1:0;try{return f.apply(this,arguments)}finally{CZB_SKIP1=0}}}
{const f=legBuild;legBuild=function(J,sk,O,left){const s=O&&O.shoe;if(!s||!(s.nb||s._pb))return f.apply(this,arguments);const pv=CZB_CUR;CZB_CUR={nb:s.nb,_pb:s._pb};try{return f.apply(this,arguments)}finally{CZB_CUR=pv}}}

// ---- 6. the outfit hook: lengths, complete garments, bow bookkeeping ---------------------------------------------------------------
function cz3Pre(cd){if(!cd||typeof cd!='object')return cd;let c=cd;const B=cd.bottom,T=cd.top;
 if(B&&B.t&&!(T&&T.t=='dress')){if(B.t=='mini')c={...c,bottom:{...B,t:'__mini3',_o:'mini'}};else if(B.t=='shorts'&&B.ln&&CZ3_SH[B.ln]!=null)c={...c,bottom:{...B,t:'__shorts3',_o:'shorts'}}}
 const bi=cz3Builtin(cd);if(bi.sleeve||bi.collar)c={...c,...bi};
 return c}
{const f=modOutfit;modOutfit=function(cd,id,D,sk){if(CZB_WRAPPED!=Object.keys(CZX).length+Object.keys(CZX_TOP).length+Object.keys(CZX_BOT).length)czbWrapAll();
 let c=cd;try{c=cz3Pre(cd)}catch(e){console.error(e)}const pv=CZB_CUR;CZB_IN=1;CZB_CUR=null;let O;
 try{O=f.call(this,c,id,D,sk)}finally{CZB_IN=0;CZB_CUR=pv}
 try{if(O&&c&&c.bottom&&c.bottom._o)O.bot=c.bottom._o;const SH=cd&&cd.shoes;if(O&&O.shoe&&SH&&(SH.nb||SH._pb))O.shoe={...O.shoe,nb:SH.nb?1:0,_pb:SH._pb?1:0}}catch(e){}
 return O}}

// does this piece draw a bow of its own? (rendered once off-screen with a probe piece; cached per type / style)
const CZ3_BOWC={};
function cz3BowHas(path,P){if(!P||!P.t||P.t=='none')return false;const k=path.split('.');if(k[0]=='a'&&k[1]=='hbow')return false;if(k[0]=='a'&&k[1]=='hribbon')return true;
 const key=path+'|'+P.t+'|'+(P.v|0);if(key in CZ3_BOWC)return CZ3_BOWC[key];let r=false;
 try{const m=typeof S!='undefined'&&S&&S.members&&S.members[0];if(!m)return false;const a=ap(m);
  const cd={top:czPiece('ptee','#ffffff'),sleeve:{t:'none'},collar:{t:'none'},outer:{t:'none'},bottom:czPiece('pants','#7f9fcf'),over:{t:'none'},shoes:czPiece('loafers','#ffffff'),legs:{t:'none'},x:{},a:{}};
  const Q={...czClone(P),_pb:1,nb:0,hid:0};if(k.length>1){cd[k[0]]=cd[k[0]]&&typeof cd[k[0]]=='object'&&!cd[k[0]].t?cd[k[0]]:{};cd[k[0]][k[1]]=Q}else cd[k[0]]=Q;
  if(k[0]=='over')cd.bottom=czPiece('pleated','#7f9fcf');
  CZB_N=0;figBuild(m,{pose:0,of:a.of,oh:a.oh,ac:a.ac,ex:2,cd},'§pb');r=CZB_N>0}catch(e){console.error(e);r=false}
 CZB_N=0;return CZ3_BOWC[key]=r}

// ---- 7. waist-to-hem underlayer: the body never shows outside a skirt or dress --------------------------------------------------
// Straight / fitted skirts and dresses are narrower than the hips and thighs, so the body used to bulge out at both sides
// below the waist. A layer of the garment's own fabric now follows the body from the waistband to the real hem (under the
// garment, over the skin): the fabric hugs the hips instead of the skin showing. Diagonal / high-low hems keep their legs
// visible (only the hips are covered there).
const CZ3_UL_HIPONLY=new Set(['asym','highlow','uneven']);
const CZ3_UL_NOPANTS=new Set(['bikinib','hwbikini','nobot','denimsh']);
const CZX_LAP={}; // skirts made of several cloths: (piece, id) => {d,f}, the cloth shown over the thighs when sitting
function cz3Under(O,c,id){if(!O||!c)return;const T=c.top||{},D=c.dr&&c.dr.t&&c.dr.t!='none'?c.dr:null;
 const P=D||(T.t=='dress'?T:c.bottom);if(!P||!P.t)return;let hem=O.hemY||0;if(O.skB&&O.skB.y>hem)hem=O.skB.y;if(CZX_LAP[P.t]&&CZX_LAP[P.t].hem)hem=CZX_LAP[P.t].hem;
 // pants and shorts: the same smooth hip line over the waist-to-thigh step (fabric ends at the leg openings, so only down to 88)
 if(!hem&&(O.skirt||'').includes('class="s6pt"'))return; // one-piece trousers already cover the hips
 let pants=false;if(!hem&&O.pantsFn&&!CZ3_UL_NOPANTS.has(P.t)&&!(P.t=='__shorts3'&&P.ln=='xs')){hem=88.6;pants=true}
 if(!hem||hem<74)return;
 const r=CZX_LAP[P.t]&&(P.pat||'solid')=='solid'?CZX_LAP[P.t](P,id+'Zul'):czPat(id+'Zul',P);if(r.d)O.defs=(O.defs||'')+r.d;const f=r.f,l=czLine(P.c1||'#ffffff'),yH=Math.min(hem-.6,90),hipOnly=CZ3_UL_HIPONLY.has(P.t);
 // one smooth line: waist (69) -> widest hip (~80) -> thigh (90); outline only on the two sides
 const w=pants?11.9:11.2,q=N2,side=`M41.3 69C${q(50-w+1.7)} 72.4 ${q(50-w)} 76 ${q(50-w)} 80C${q(50-w)} 83.6 ${q(50-w+.4)} 86.6 ${q(50-w+1)} 90.2`;
 const hip=`<clipPath id="${id}ulc"><rect x="0" y="69" width="100" height="${N2(yH-69)}"/></clipPath><g clip-path="url(#${id}ulc)"><path d="${side}L${q(50+w-1)} 90.2C${q(50+w-.4)} 86.6 ${q(50+w)} 83.6 ${q(50+w)} 80C${q(50+w)} 76 ${q(50+w-1.7)} 72.4 58.7 69Z" fill="${f}"/><path d="${side}" fill="none" stroke="${l}" stroke-width=".35"/><path d="${side}" fill="none" stroke="${l}" stroke-width=".35" transform="translate(100 0) scale(-1 1)"/></g>`;
 O.skirt=hip+(O.skirt||'');if(pants)return;
 const yL=hipOnly?90:Math.min(hem-.8,196),pf0=O.pantsFn;
 O.pantsFn=LJ=>{let s='';try{s=CZX_LAP[P.t]&&CZX_LAP[P.t].drape?h2Drape(LJ,f,l):LJ.map(J=>{const S=limbPts(J,t=>legProf(t)+.7,24);let t1=0;for(const q of S){if(q.p[1]<=yL)t1=q.t;else break}if(t1<=.01)return'';return`<path d="${limbPath(S,0,t1,0,.2)}" fill="${f}" stroke="${l}" stroke-width=".3"/>`}).join('')}catch(e){console.error(e)}return s+(pf0?pf0(LJ):'')}}
{const f=modOutfit;modOutfit=function(cd,id){const O=f.apply(this,arguments);try{if(cd&&O)cz3Under(O,cz3Pre(cd),id)}catch(e){console.error(e)}return O}}
