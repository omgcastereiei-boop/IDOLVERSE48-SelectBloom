// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Costume Studio: every garment is made of parts
// -------------------------------------------------------------------------------------
//  A garment is drawn by one function, so its bows, buttons, ruffles, collars, trims … used to be fixed to it.
//  js/art/cz-parts.js lists which shapes of a garment make up which part. With that list this file can
//   · leave a part out of a garment        piece.pt = {k: garment, part: 1}
//   · draw the plain garment               piece.pt = {k: garment, all: 1}   (what choosing a garment in the studio gives)
//   · draw one part alone, as a piece of its own (category "gp"), which can be worn with any other garment, moved,
//     resized, turned, recoloured, duplicated and layered like every other piece.
//  A garment without pt draws exactly as before. If a drawing does not have the number of shapes the list was made for,
//  the garment is drawn whole.
// =====================================================================================
const CZSP_LEAF=new Set(['path','circle','ellipse','rect','line','polyline','polygon','text','use','image']),CZSP_DEF=new Set(['defs','clipPath','pattern','linearGradient','radialGradient','mask','symbol','filter','marker']);
const CZSP_RE=/<(\/?)([a-zA-Z]+)((?:"[^"]*"|[^">])*?)(\/?)>/g;
// fn(index, text) for every visible shape; what it returns is put in its place (undefined: unchanged)
function czspMap(s,fn){let out='',last=0,n=0,def=0,m;CZSP_RE.lastIndex=0;while((m=CZSP_RE.exec(s))){const[t,cl,tag,,sc]=m;
  if(CZSP_DEF.has(tag)){if(cl)def--;else if(!sc)def++;continue}if(def||cl||!CZSP_LEAF.has(tag))continue;
  let a=m.index,b=a+t.length;if(!sc){const e=s.indexOf(`</${tag}>`,b);if(e>=0)b=e+tag.length+3}
  const r=fn(n++,s.slice(a,b));if(r!==undefined){out+=s.slice(last,a)+r;last=b}CZSP_RE.lastIndex=b}
 return{s:last?out+s.slice(last):s,n}}
// ---- the list -------------------------------------------------------------------------------------------------------------------
const CZSP_DC={},czspRng=s=>{const o=new Set();s.split(',').forEach(x=>{const[a,b]=x.split('-').map(Number);for(let i=a;i<=(b??a);i++)o.add(i)});return o},czspCh=s=>s.split(' ').map(x=>{const i=x.lastIndexOf(':');return[x.slice(0,i),x.slice(i+1)]});
function czspDef(cat,t,v){const d=CZSP[cat+'.'+t];if(!d)return null;const V=Array.isArray(d)?d[Math.min(v|0,d.length-1)]:d;if(!V)return null;if(CZSP_DC[V])return CZSP_DC[V];
 const[n,...p]=V.split('|'),D={n:Object.fromEntries(czspCh(n).map(([c,x])=>[c,+x])),parts:{}};p.forEach(x=>{const[id,r,c,dup]=x.split('~');D.parts[id]={id,under:/u$/.test(id),kind:id.match(/^[a-z]{3,}?(?=[123cbu]*$)/)[0],roles:r?r.split(','):[],ch:Object.fromEntries(czspCh(c).map(([k,y])=>[k,czspRng(y)])),dup:!!dup}});return CZSP_DC[V]=D}
// the switches of a piece count only for the garment they were made for
const czspPt=(P,t)=>P&&P.pt&&typeof P.pt=='object'&&P.pt.k==t&&Object.keys(P.pt).length>1?P.pt:null;
// ---- drawing a garment without some of its parts, and collecting the drawing of one garment -------------------------------------------------
// garments whose cloth itself is one of the parts: that part stays when the garment is plain, and is not offered as a detail
const CZSP_KEEP={'bottom.ftpump':'panel1 panel2','bottom.s6p18':'panel2','outer.jdCoat':'panel2','outer.paBlazer':'body','sleeve.water':'panel2','top.bcJer':'panel2','top.bcTank':'sparkle panel2','top.csLapel':'panel1 panel2','top.gkTop':'panel1 panel2','top.h2rom':'panel2 panel3 body','top.pjKnit':'trim2','top.rbSquare':'panel1','top.rbTube':'body','top.smTie':'body','top.wnTop':'sparkle panel3','top.ysShirt':'body'};
const czspKeep=(cat,t,id)=>(' '+(CZSP_KEEP[cat+'.'+t]||'')+' ').includes(' '+id+' ');
const czspCut=(pt,cat,t,id)=>pt[id]||(pt.all&&!czspKeep(cat,t,id)&&!!CZX[`pz_${cat}_${t}_${id}`]);
let CZSP_TH=null; // the garment whose picture is being made for the list (shown plain)
let CZSP_CAP=null,CZSP_D=[{},['#f6d6c4','#e8b8a0','#d89880']];
function czspOut(cat,t,c,s,P){if(typeof s!='string'||!s)return s;if(CZSP_CAP){if(CZSP_CAP.cat==cat&&CZSP_CAP.t==t)CZSP_CAP.L.push([c,s]);return s}
 const pt=czspPt(P,t)||(CZSP_TH&&CZSP_TH.cat==cat&&CZSP_TH.t==t?{k:t,all:1}:null),d=pt&&czspDef(cat,t,P.v);if(!d||d.n[c]==null)return s;const off=new Set();for(const id in d.parts)if((czspCut(pt,cat,t,id)||(P.nb&&d.parts[id].kind=='bow'))&&d.parts[id].ch[c])d.parts[id].ch[c].forEach(i=>off.add(i));
 if(!off.size)return s;const r=czspMap(s,i=>off.has(i)?'':undefined);return r.n==d.n[c]?r.s:s}
let czspLeg=(cat,P,s)=>P&&P._dr?s:czspOut(cat,P._x||P.t,'L',s,P);
function czspW(R,c,cat,pick){Object.keys(R).forEach(k=>{const f=R[k];if(typeof f!='function'||f.__sp||k=='__dr')return;const w=function(){const P=pick(arguments),pt=czspPt(P,k)||(CZSP_TH&&CZSP_TH.cat==cat&&CZSP_TH.t==k),nb=pt&&P.nb;let r;
   // the bow switch changes the number of shapes: draw with the bow, then leave it out like any other part
   if(nb)delete P.nb;try{r=f.apply(this,arguments)}finally{if(nb)P.nb=nb}
   if(!CZSP_CAP&&!pt)return r;const t=P&&P._dr?null:k;if(!t)return r;if(typeof r=='string')return czspOut(cat,t,c,r,P);
   if(r&&typeof r=='object'){r={...r};for(const q in r){if(q=='defs')continue;if(typeof r[q]=='string')r[q]=czspOut(cat,t,c+'.'+q,r[q],P);else if(q=='pf'&&typeof r.pf=='function'&&!CZSP_CAP){const g=r.pf;r.pf=function(){return czspOut(cat,t,c+'.pf',g.apply(this,arguments),P)}}}}return r};
  Object.assign(w,f);w.__sp=1;w.__czb=1;R[k]=w})}
function czspWrapAll(){if(typeof czbWrapAll=='function')czbWrapAll();const a0=a=>a[0];czspW(CZX_TOP,'T','top',a0);czspW(T4X,'M','top',a0);czspW(CZX_BOT,'B','bottom',a0);czspW(CZX_COL,'C','collar',a0);czspW(CZX_OUT,'O','outer',a0);czspW(CZX_SLV,'S','sleeve',a=>a[3]&&a[3].slp);
 Object.keys(CZX_DR).forEach(k=>{const R=CZX_DR[k];if(!R||!R.sk||R.sk.__sp)return;const T={[k]:R.sk};czspW(T,'D','dr',a=>{const P=a[0];return P&&P._dr?{...P,_dr:null}:P});R.sk=T[k]})}
czspWrapAll();
// sleeves without their own colours record still need their switches
{const f=modOutfit;modOutfit=function(cd,id,D,sk){if(!CZSP_CAP)CZSP_D=[D,sk];const O=f.apply(this,arguments);if(O&&cd&&cd.sleeve&&cd.sleeve.pt&&!O.slp&&O.sleeve==cd.sleeve.t)O.slp=cd.sleeve;return O}}
// ---- one part alone ---------------------------------------------------------------------------------------------------------------
const CZSP_MC=new Map();let CZSP_N=0;
// groups (clip to the body, length and volume of a skirt …) the finished outfit puts around a drawing
function czspIn(O,x){for(const k of['top','vestL','skirt','mid','outer','collar','back','over']){const F=O[k],i=typeof F=='string'?F.indexOf(x):-1;if(i<0)continue;const st=[];F.slice(0,i).replace(/<(\/?)g\b[^>]*>/g,(t,c)=>{if(c)st.pop();else if(!t.endsWith('/>'))st.push(t);return t});return st}return[]}
function czspPart(D,E,arm){const sp=D.sp,P=E.P,v=sp.vs[Math.min(P.v|0,sp.vs.length-1)],d=czspDef(sp.cat,sp.t,v),p=d&&d.parts[sp.id];if(!p)return'';
 const base={...czPiece(sp.t,'#ffffff','#ffffff','#f3c35c'),...((CZ_PHOTO[sp.cat]||{})[sp.t]||{}),t:sp.t,v};delete base.gc;if(P.b)for(const k in P.b)base[k]=P.b[k];
 ['c1','c2','c3'].forEach((k,i)=>{if(p.roles[i])base[p.roles[i]]=P[k]||base[p.roles[i]]});const c1=p.roles[0]=='c1',own=P.pat&&P.pat!='solid';
 if(c1)['pat','ps','pd','pr','gc','ga','gh','fab',...(p.roles.includes('pc')?[]:['pc']),...(p.roles.includes('dc')?[]:['dc'])].forEach(k=>{if(P[k]!=null)base[k]=P[k]});
 const key=JSON.stringify([D.key,base,arm?[arm[0],arm[4]]:0,arm?0:sp.cat=='top'||sp.cat=='outer'?CZSP_D[0]&&CZSP_D[0].id:0]);let M=CZSP_MC.get(key);
 if(!M){const keep=[CZSP_CAP,CZB_IN,CZB_CUR,CZL_CTX],C=CZSP_CAP={cat:sp.cat,t:sp.t,L:[]};CZL_CTX=null;let defs='',OO=null;
  try{const cd={top:{t:'none'},sleeve:{t:'none'},collar:{t:'none'},outer:{t:'none'},bottom:{t:'nobot'},over:{t:'none'},shoes:{t:'none'},legs:{t:'none'},x:{},a:{}};cd[sp.cat]=base;const O=modOutfit(cd,'sp'+(CZSP_N=(CZSP_N+1)%1e6),CZSP_D[0],CZSP_D[1]);OO=O;defs=O.defs||'';if(arm){C.L=[];if(!O.slp)O.slp=base;CZX_SLV[sp.t](arm[0],arm[1],arm[2],O,arm[4])}}
  finally{[CZSP_CAP,CZB_IN,CZB_CUR,CZL_CTX]=keep}
  const seen=new Set();let s='';C.L.forEach(([c,x])=>{if(seen.has(c)||c.endsWith('.pf'))return;seen.add(c);if(!p.ch[c]){if(/<(clipPath|pattern|mask|linearG|radialG)/.test(x))s=(x.match(/<(clipPath|pattern|mask|linearGradient|radialGradient)\b[\s\S]*?<\/\1>/g)||[]).join('')+s;return}const r=czspMap(x,(i,y)=>p.ch[c].has(i)?undefined:'');if(r.n!=d.n[c])return;const w=arm?[]:czspIn(OO,x);s+=w.join('')+r.s+'</g>'.repeat(w.length)});
  // shapes the part is clipped or filled with can be defined elsewhere in the garment
  if(s&&OO){const all=['top','vestL','skirt','mid','outer','collar','back','over'].map(k=>typeof OO[k]=='string'?OO[k]:'').join('');new Set((s.match(/url\(#[^)]+\)/g)||[]).map(x=>x.slice(5,-1))).forEach(id=>{if((s+defs).includes(`id="${id}"`))return;const m=all.match(new RegExp(`<(clipPath|pattern|mask|linearGradient|radialGradient) id="${id}"[\\s\\S]*?</\\1>`));if(m)defs+=m[0]})}
  M=s?{s:s.replace(/<g[^>]*><\/g>/g,''),defs,c:base[p.roles[0]]}:{s:''};if(CZSP_MC.size>400)CZSP_MC.delete(CZSP_MC.keys().next().value);CZSP_MC.set(key,M)}
 if(!M.s)return'';return(M.defs?`<defs>${M.defs}</defs>`:'')+(own&&!c1&&M.c?M.s.split(`fill="${M.c}"`).join(`fill="${E.f}"`):M.s)}
// ---- the parts as pieces of their own -----------------------------------------------------------------------------------------------
const CZSP_KIND={btn:['Buttons','กระดุม'],stud:['Studs','หมุด'],ring:['Metal rings','ห่วงโลหะ'],buckle:['Buckle','หัวเข็มขัด'],bow:['Bow','โบว์'],frill:['Ruffles','ระบาย'],tier:['Ruffle layers','ระบายซ้อนชั้น'],lace:['Lace','ลูกไม้'],sparkle:['Sequins & sparkle','เลื่อมและประกาย'],flower:['Flowers','ดอกไม้'],star:['Stars','ดาว'],heart:['Hearts','หัวใจ'],gem:['Gems','อัญมณี'],pearl:['Pearls & beads','มุกและลูกปัด'],chain:['Chains','โซ่'],fur:['Fur','ขนเฟอร์'],fringe:['Fringe & tassels','พู่ระย้า'],collar:['Collar & lapels','ปกเสื้อ'],shirt:['Inner shirt','เสื้อตัวใน'],cuff:['Cuffs','ข้อมือเสื้อ'],pocket:['Pockets','กระเป๋า'],belt:['Belt','เข็มขัด'],waistband:['Waistband','ขอบเอว'],epaulette:['Epaulettes','อินทรธนู'],hood:['Hood','ฮู้ด'],cord:['Cords & lacing','เชือกและสายร้อย'],braid:['Braid & piping','เส้นขลิบ'],rib:['Ribbed edge','ขอบผ้ายืด'],print:['Pattern motif','ลวดลาย'],strap:['Straps','สายคาด'],patch:['Patches','ผ้าปะ'],leaf:['Leaves','ใบไม้'],tail:['Tails','ชายยาว'],trim:['Trim lines','เส้นแต่ง'],detail:['Small details','รายละเอียดเล็ก'],body:['Outer layer','ตัวเสื้อชั้นนอก'],panel:['Panel','แผ่นผ้าตกแต่ง'],flap:['Flaps & tabs','แถบและฝาปิด'],hem:['Hem band','ขอบชาย']};
const CZSP_GC=[['pzpan','Panels & inner shirts','แผ่นผ้าและเสื้อตัวใน',['body','panel','shirt','flap','pocket','tail','patch','hood']],['pzfrl','Ruffles, lace & hems','ระบาย ลูกไม้ ชายผ้า',['frill','tier','lace','hem','fur','fringe']],['pztrm','Trim lines & cords','เส้นขลิบและเชือก',['trim','braid','cord','rib','strap','cuff']],['pzblt','Belts & waistbands (parts)','เข็มขัดและขอบเอว',['belt','waistband','buckle']],['pzdec','Motifs & sparkle','ลวดลายและประกาย',['print','sparkle','star','heart','flower','leaf','gem','pearl','chain','detail']],['pzcol','Collars & lapels (parts)','ปกและปกเทเลอร์',['collar','epaulette']],['pzbow','Bows (parts)','โบว์จากชุด',['bow']],['pzbtn','Buttons & studs','กระดุมและหมุด',['btn','stud','ring']]];
const CZSP_SL=['pzslv','Sleeve parts','ชิ้นส่วนแขนเสื้อ'],czspKey=(cat,t,id)=>`pz_${cat}_${t}_${id}`;
(function(){const K={};CZSP_GC.forEach(([c,n,,ks])=>{czxCat(c,n,'パーツ');ks.forEach(k=>K[k]=c)});czxCat(CZSP_SL[0],CZSP_SL[1],'パーツ');const nmT=k=>(I18N_TH[k]||k),add={};
 Object.keys(CZSP).forEach(ck=>{const i=ck.indexOf('.'),cat=ck.slice(0,i),t=ck.slice(i+1),C=CZ_CATS.find(c=>c.k==cat),it=C&&C.items.find(x=>x[0]==t);if(!it)return;const d=CZSP[ck],vn=(C.vars||{})[t]||[],n=Math.max(1,vn.length,Array.isArray(d)?d.length:1),seen={},cnt={};
  for(let v=0;v<n;v++){const D=czspDef(cat,t,v);if(!D)continue;for(const id in D.parts){const p=D.parts[id];if(!Object.keys(p.ch).some(c=>!c.endsWith('.pf')))continue;if(!seen[id]){seen[id]={p,vs:[]};cnt[p.kind]=(cnt[p.kind]||0)+1;seen[id].no=cnt[p.kind]}seen[id].vs.push(v)}}
  for(const id in seen){const{p,vs,no}=seen[id],[en,th]=CZSP_KIND[p.kind]||['Detail','รายละเอียด'],nx=no>1?' '+no:'',key=czspKey(cat,t,id),nm=`${en}${nx} · ${it[1]}`,gc=cat=='sleeve'?CZSP_SL[0]:K[p.kind]||'pzdec',back=Object.keys(p.ch).every(c=>c.endsWith('.back')),pd={...czPiece(t,'#ffffff','#ffffff','#f3c35c'),...((CZ_PHOTO[cat]||{})[t]||{})};
   const[ax,ay]=CZL_ANC[cat]||[50,56],D={z:cat=='sleeve'?'arm':back?'back':cat=='outer'?'front':'mid',ax,ay,sc:CZL_R.sc.slice(),mv:CZL_R.mv,rot:CZL_R.rot,col:[0,1,2].map(i=>pd[p.roles[i]]||['#ffffff','#ffffff','#f3c35c'][i]),sp:{cat,t,id,vs},dup:p.dup,key};if(cat!='sleeve')D.zs=['back','mid','front','over'];else{D.lr=1;D.sc=[1,1];D.mv=0;D.rot=0}
   if(vs.length>1&&vn.length>1)D.vars=vs.map(v=>vn[v]||'');if(cat=='sleeve')D.arm=(J,a,b,E,side)=>czspPart(D,E,[J,a,b,0,side]);else D.draw=E=>czspPart(D,E);czxAdd(gc,key,nm,D);I18N_TH[nm]=`${th}${nx} · ${nmT(it[1])}`}});
 [...CZSP_GC,CZSP_SL].forEach(([c,n,th])=>{const C=CZX_CAT.find(x=>x.k==c),vars={};C.items.forEach(([k])=>{if(CZX[k].vars)vars[k]=CZX[k].vars});CZ_CATS.push({...C,vars});I18N_TH[n]=th});
 if(typeof CZ_CROP!='undefined')[...CZSP_GC,CZSP_SL].forEach(([c])=>CZ_CROP[c]='18 36 64 64')})();
