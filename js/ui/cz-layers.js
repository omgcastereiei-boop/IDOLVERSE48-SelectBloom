// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Costume Studio: layers, duplicate pieces, free placement
// -------------------------------------------------------------------------------------
//  1. iPhone / iPad thumbnails: on WebKit the figure is already an <image href="blob:..">; a picture inside an
//     SVG used as an <img> may not load anything, so the item boxes were empty. Thumbnails are now drawn from the
//     plain SVG, and every thumbnail is framed on the piece itself (small ornaments and one-shoulder pieces were
//     lost in a full upper-body view). Pieces shown on a bare slot get a colour that differs from the top.
//  2. Layers: the "Equipped" list is the layer stack (front at the top). Each piece can move up / down, including
//     past the arms. Stored as design.LY = [piece path, ...] (back → front, '@arms' marks the arms).
//  3. Several pieces of the same category: "Duplicate" adds a copy stored in design.XL = {id: {c: category,
//     t: type, ...piece}}. A copy has its own colours, size, position and rotation.
//  4. Free placement: every body piece and accessory has size 30–250 %, ±40 left/right and up/down and ±180°.
//     Stored on the piece as s / dx / dy / r (expansion pieces already used these fields).
//  5. The Festival and Traditional categories are removed: each of their pieces is listed in the category of
//     what it is (panels → bodice details, brooches → jewellery, wings → wings, …). Storage is unchanged.
//  Designs without LY / XL / placement draw exactly as before; old saves keep working.
// =====================================================================================
const CZL_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
let CZL_CTX=null;
const czlArr=v=>Array.isArray(v)?v:(v&&typeof v=='object'?Object.values(v):[]);
const CZL_BODY=['top','dr','bottom','over','outer','collar'];          // single pieces drawn on the body
const CZL_LIMB=new Set(['sleeve','shoes','legs']);                      // drawn with the arms / legs
const CZL_NECK=new Set(['choker','necklace']);
const CZL_ANC={top:[50,52],dr:[50,70],bottom:[50,82],over:[50,84],outer:[50,56],collar:[50,46],x:[50,60],a:[50,46]};
const CZL_R={sc:[.3,2.5],mv:40,rot:180};
const czlHasTf=P=>!!P&&typeof P=='object'&&((P.s!=null&&+P.s!=1)||+P.dx||+P.dy||+P.r);

// ---- free ranges for every expansion piece and original accessory --------------------------------------------------------
Object.values(CZX).forEach(D=>{D.sc=[Math.min((D.sc||[1])[0],CZL_R.sc[0]),Math.max((D.sc||[1,1])[1],CZL_R.sc[1])];D.mv=Math.max(+D.mv||0,CZL_R.mv);D.rot=CZL_R.rot;delete D.miny});
if(typeof CZA_DEF!='undefined')Object.values(CZA_DEF).forEach(D=>{D.sc=CZL_R.sc.slice();D.mv=CZL_R.mv;D.rot=CZL_R.rot});
// original head accessories: rotation (size / position were already supported)
if(typeof czHeadAcc=='function'&&typeof CZA_DEF!='undefined'){const f=czHeadAcc;czHeadAcc=function(cd){const A=cd&&cd.a;if(!A)return f.apply(this,arguments);
 try{const rot=Object.keys(CZA_DEF).filter(k=>!CZA_DEF[k].neck&&k!='earrings'&&A[k]&&+A[k].r);if(!rot.length)return f.apply(this,arguments);
  const rest={...A};rot.forEach(k=>delete rest[k]);let s=f.call(this,{...cd,a:rest});
  rot.forEach(k=>{const P=A[k],D=CZA_DEF[k],cx=N2(D.ax+(czxC(P.dx,-D.mv,D.mv))),cy=N2(D.ay+(czxC(P.dy,-D.mv,D.mv)));s+=`<g transform="rotate(${N2(czxC(P.r,-180,180))} ${cx} ${cy})">${f.call(this,{a:{[k]:P}})}</g>`});return s}catch(e){console.error(e);return f.apply(this,arguments)}}}

// ---- layer model ----------------------------------------------------------------------------------------------------------------
const czlOnT=v=>v&&v.t&&v.t!='none';
function czlOn(cd){if(!cd||typeof cd!='object')return false;if(czlArr(cd.LY).length)return true;if(cd.XL&&typeof cd.XL=='object'&&Object.keys(cd.XL).length)return true;
 if(CZL_BODY.some(k=>czlOnT(cd[k])&&czlHasTf(cd[k])))return true;for(const k of['x','a']){const M=cd[k];if(M&&typeof M=='object')for(const j in M)if((k=='x'||CZL_NECK.has(j))&&czlHasTf(M[j]))return true}return false}
const czlCat=path=>path.startsWith('XL.')?null:path.split('.')[0];
function czlPiece(cd,path){return czGetSlot(cd,path)}
// kind of a path: 'body' (layered on the body), 'head' (ordered among head pieces), 'limb' (drawn with arms / legs)
function czlKind(cd,path){const P=czlPiece(cd,path);if(!P)return null;let c,t;if(path.startsWith('XL.')){c=P.c;t=P.t}else{const s=path.split('.');c=s[0];t=s[1]||P.t}
 const D=CZX[t];if(D&&D.cat==c){if(D.z=='head')return'head';if(D.z=='arm'||(D.armAr&&D.armAr.includes(P.ar||(D.ar?D.ar[0][0]:null))))return'limb';return'body'}
 if(CZL_LIMB.has(c))return'limb';if(c=='a')return CZL_NECK.has(t)?'body':(typeof CZA_DEF!='undefined'&&CZA_DEF[t]?'head':'limb');if(c=='g')return'body';return'body'}
function czlZone(cd,path){const P=czlPiece(cd,path),t=path.startsWith('XL.')?P.t:(path.split('.')[1]||P.t),D=CZX[t];return D?czxLayer(P,D):(path.startsWith('over')?'skirt':'front')}
// natural order (back → front) of everything worn, as drawn without layers
function czlNat(cd,cover){const L=[],dr=czlOnT(cd.dr);const X=[];
 CZ_CATS.forEach(C=>{const v=cd[C.k];if(!v||typeof v!='object'||!C.multi)return;Object.keys(v).forEach(k=>{if(v[k]&&v[k].t!='none')X.push(C.k+'.'+k)})});
 const XL=cd.XL&&typeof cd.XL=='object'?Object.keys(cd.XL).filter(k=>cd.XL[k]&&cd.XL[k].t).map(k=>'XL.'+k):[];
 const bodyX=X.concat(XL).filter(p=>czlKind(cd,p)=='body'),z=zz=>bodyX.filter(p=>!/^(x|a|g)\./.test(p)&&czlZone(cd,p)==zz);
 L.push(...z('back'));
 (dr?['dr']:cover?['bottom','top']:['top','bottom']).forEach(k=>{if(czlOnT(cd[k]))L.push(k)});
 if(czlOnT(cd.over))L.push('over');L.push(...z('mid'));if(czlOnT(cd.outer))L.push('outer');if(czlOnT(cd.collar))L.push('collar');
 L.push(...bodyX.filter(p=>/^(x|a|g)\./.test(p)),...z('front'),...z('collar'));
 L.push(...bodyX.filter(p=>!L.includes(p)&&czlZone(cd,p)!='over'));
 L.push('@arms',...bodyX.filter(p=>!L.includes(p)));
 L.push(...X.concat(XL).filter(p=>czlKind(cd,p)=='head'));return L}
// order in use: the stored order, with pieces added later placed where they would naturally be
function czlOrder(cd,cover){const nat=czlNat(cd,cover),ly=czlArr(cd.LY).filter(p=>nat.includes(p));if(!ly.length)return nat;
 const out=ly.slice();nat.forEach((p,i)=>{if(out.includes(p))return;let j=-1;for(let q=i-1;q>=0;q--){const k=out.indexOf(nat[q]);if(k>=0){j=k;break}}out.splice(j+1,0,p)});if(!out.includes('@arms'))out.splice(out.length,0,'@arms');return out}
// a design holding only one piece (everything else switched off)
function czlSub(cd,path){const P=czlPiece(cd,path);if(!P)return null;const c={top:{t:'none'},sleeve:{t:'none'},collar:{t:'none'},outer:{t:'none'},bottom:{t:'nobot'},over:{t:'none'},shoes:{t:'none'},legs:{t:'none'},x:{},a:{}};
 let k,t;if(path.startsWith('XL.')){k=P.c;t=P.t}else{const s=path.split('.');k=s[0];t=s[1]}const C=CZ_CATS.find(x=>x.k==k);if(!C)return null;
 if(C.multi)c[k]={[t||P.t]:P};else c[k]=P;return c}
function czlTfOf(path,P,cd){let c=path.startsWith('XL.')?P.c:path.split('.')[0],t=path.startsWith('XL.')?P.t:(path.split('.')[1]||P.t);if(CZX[t]&&CZX[t].cat==c)return null; // expansion pieces place themselves
 if(!czlHasTf(P))return null;const[ax,ay]=CZL_ANC[c]||[50,60],s=czxC(P.s??1,CZL_R.sc[0],CZL_R.sc[1]),dx=czxC(P.dx,-CZL_R.mv,CZL_R.mv),dy=czxC(P.dy,-CZL_R.mv,CZL_R.mv),r=czxC(P.r,-180,180);
 return svg=>svg?`<g transform="translate(${N2(dx+ax)} ${N2(dy+ay)}) rotate(${N2(r)}) scale(${N2(s)}) translate(${-ax} ${-ay})">${svg}</g>`:''}
// expansion pieces in a one-piece design use the full outfit's hem / skirt line
{const f=czxApply;czxApply=function(cd,id,O,sk){if(!CZL_CTX)return f.apply(this,arguments);const keep={topHem:O.topHem,hemY:O.hemY,skB:O.skB,bot:O.bot};
 Object.assign(O,{topHem:CZL_CTX.topHem,hemY:CZL_CTX.hemY,skB:CZL_CTX.skB,bot:CZL_CTX.bot});try{return f.apply(this,arguments)}finally{Object.assign(O,keep)}}}
// head / arm pieces: stored order, and copies (copies of body pieces are drawn by the layer composer)
{const f=czxPieces;czxPieces=function(cd){let L=f.apply(this,arguments);try{if(!cd||typeof cd!='object')return L;const ly=czlArr(cd.LY);
 if(ly.length){const ix=x=>{const i=ly.indexOf(x[1].cat+'.'+x[2]);return i<0?1e4:i};L=L.map((x,i)=>[x,i]).sort((a,b)=>(ix(a[0])-ix(b[0]))||a[1]-b[1]).map(x=>x[0])}
 const X=cd.XL;if(X&&typeof X=='object'){const add=[];for(const k in X){const P=X[k],D=P&&CZX[P.t];if(P&&!P.hid&&D&&D.cat==P.c&&(D.z=='head'||D.z=='arm'))add.push([P,D,P.t+'_'+k,'XL.'+k])}
  if(ly.length)add.sort((a,b)=>{const i=ly.indexOf(a[3]),j=ly.indexOf(b[3]);return(i<0?1e4:i)-(j<0?1e4:j)});L=L.concat(add.map(x=>x.slice(0,3)))}}catch(e){console.error(e)}return L}}
// the composer: each body piece is drawn on its own and stacked in layer order
{const f=bodyParts;bodyParts=function(m,a,pose,id,D,sk){const B=f.apply(this,arguments);const cd=a&&a.cd;if(!czlOn(cd))return B;
 try{const ord=czlOrder(cd,B.O&&B.O.cover);let back='',defs='',pre='',post='',arms=0;CZL_CTX=B.O;
  try{ord.forEach((p,i)=>{if(p=='@arms'){arms=1;return}if(czlKind(cd,p)!='body')return;const P=czlPiece(cd,p);if(!P||P.hid)return;const sub=czlSub(cd,p);if(!sub)return;
   const O=modOutfit(sub,id+'L'+i,D,sk);defs+=O.defs||'';const c=p.startsWith('XL.')?P.c:p.split('.')[0],tp=c=='top'||c=='dr'?(O.top||'')+(O.vestL||''):'',skr=c=='bottom'||c=='dr'||c=='over'?(O.skirt||''):'';let fr=(O.cover?skr+tp:tp+skr)+(O.mid||'')+(O.outer||'')+(O.collar||''),bk=O.back||'',ov=O.over||'';
   const tf=czlTfOf(p,P,cd);if(tf){fr=tf(fr);bk=tf(bk);ov=tf(ov)}back+=bk;if(arms)post+=fr+ov;else{pre+=fr;post+=ov}})}finally{CZL_CTX=null}
  const sk0=B.torso.indexOf('/>');B.torso=(sk0>0?B.torso.slice(0,sk0+2):'')+pre;B.collar='';
  B.back=(B.O&&B.O.defs?`<defs>${B.O.defs}</defs>`:'')+(defs?`<defs>${defs}</defs>`:'')+back;B.O={...B.O,over:post}}catch(e){console.error(e)}return B}}

// ---- editing ---------------------------------------------------------------------------------------------------------------------
const czlEd=()=>typeof czCanEdit!='function'||czCanEdit();
function czlCover(E){try{const m=czPrevMember(),a=ap(m),D=dz(m);return!!modOutfit(E.p,'czlq',D,apSkinC(a,D)).cover}catch(e){return false}}
function czlMove(path,dir){const E=ui.czE;if(!E||!E.p||!czlEd())return;const ord=czlOrder(E.p,czlCover(E)),i=ord.indexOf(path);if(i<0)return;
 // skip pieces of another kind (head pieces only move among head pieces)
 const kind=p=>p=='@arms'?'body':czlKind(E.p,p),k=kind(path);let j=i+dir;while(j>=0&&j<ord.length&&kind(ord[j])!=k)j+=dir;if(j<0||j>=ord.length)return;
 ord.splice(i,1);ord.splice(j,0,path);E.p.LY=ord;E.dirty=1;render()}
function czlCanDup(path){const E=ui.czE,P=E&&E.p&&czlPiece(E.p,path);if(!P)return false;const c=path.startsWith('XL.')?P.c:path.split('.')[0];
 if(CZL_LIMB.has(c)||c=='a'||c=='g'||c=='x')return false;const t=path.startsWith('XL.')?P.t:(path.split('.')[1]||P.t),D=CZX[t];if(D&&D.z=='arm')return false;return true}
function czlDup(path){const E=ui.czE;if(!E||!E.p||!czlEd()||!czlCanDup(path))return;const P=czlPiece(E.p,path),c=path.startsWith('XL.')?P.c:path.split('.')[0],t=path.startsWith('XL.')?P.t:(path.split('.')[1]||P.t);
 const ord=czlOrder(E.p,czlCover(E));E.p.XL=E.p.XL&&typeof E.p.XL=='object'?E.p.XL:{};let n=1;while(E.p.XL['x'+n])n++;const id='x'+n;
 const Q=JSON.parse(JSON.stringify(P));delete Q.hid;E.p.XL[id]={...Q,c,t,dx:N2((+Q.dx||0)+3)};const i=ord.indexOf(path);ord.splice(i<0?ord.length:i+1,0,'XL.'+id);E.p.LY=ord;ui.czlA='XL.'+id;E.dirty=1;
 toast(CZL_T('Copy added on top of the original — move, resize or recolour it below.','เพิ่มชิ้นซ้ำทับชิ้นเดิมแล้ว ปรับตำแหน่ง ขนาด หรือสีได้ด้านล่าง'));render()}
function czlRm(path){const E=ui.czE;if(!E||!E.p||!czlEd())return;if(path.startsWith('XL.')){delete E.p.XL[path.slice(3)];if(!Object.keys(E.p.XL).length)delete E.p.XL;if(E.p.LY)E.p.LY=czlArr(E.p.LY).filter(p=>p!=path);if(ui.czlA==path)ui.czlA=null;E.dirty=1;render()}else cz3Rm(path)}
function czlAdjTog(path){ui.czlA=ui.czlA==path?null:path;render()}
function czlCanAdj(path){const E=ui.czE;const k=E&&E.p&&czlKind(E.p,path);if(!k||k=='limb')return false;const P=czlPiece(E.p,path),c=path.startsWith('XL.')?P.c:path.split('.')[0];if(c=='a'){const t=path.split('.')[1];return CZL_NECK.has(t)||(typeof CZA_DEF!='undefined'&&!!CZA_DEF[t]&&t!='earrings')}return true}
function czlSet(path,f,v,live){const E=ui.czE,P=E&&E.p&&czlPiece(E.p,path);if(!P||!czlEd())return;if(['c1','c2','c3'].includes(f))P[f]=v;else{v=+v;if((f=='s'&&v==1)||(f!='s'&&!v))delete P[f];else P[f]=v}E.dirty=1;if(live)czLive();else render()}
function czlReset(path){const E=ui.czE,P=E&&E.p&&czlPiece(E.p,path);if(!P||!czlEd())return;['s','dx','dy','r'].forEach(k=>delete P[k]);E.dirty=1;render()}
function czlAdjHtml(path,P){const ed=czlEd()?'':'disabled',fm=(f,v)=>f=='s'?Math.round(v*100)+'%':f=='r'?Math.round(v)+'°':N2(v),
 rg=(f,n,a,b,st,v)=>`<label class="czlrg"><span>${n}</span><input type="range" min="${a}" max="${b}" step="${st}" value="${v}" ${ed} oninput="czlSet('${path}','${f}',this.value,1);this.nextElementSibling.textContent=${f=='s'?"Math.round(this.value*100)+'%'":f=='r'?"Math.round(this.value)+'°'":"(+this.value).toFixed(1)"}" onchange="render()"><b>${fm(f,v)}</b></label>`;
 let h=`<div class="czladj">`+rg('s',CZL_T('Size','ขนาด'),CZL_R.sc[0],CZL_R.sc[1],.01,P.s??1)+rg('dx',CZL_T('Left ↔ right','ซ้าย ↔ ขวา'),-CZL_R.mv,CZL_R.mv,.5,P.dx||0)+rg('dy',CZL_T('Up ↕ down','บน ↕ ล่าง'),-CZL_R.mv,CZL_R.mv,.5,P.dy||0)+rg('r',CZL_T('Rotate','หมุน'),-180,180,1,P.r||0);
 if(path.startsWith('XL.'))h+=`<div class="czlcol"><span>${CZL_T('Colours','สี')}</span>${['c1','c2','c3'].map(k=>`<input type="color" value="${/^#[0-9a-f]{6}$/i.test(P[k]||'')?P[k]:'#ffffff'}" ${ed} onchange="czlSet('${path}','${k}',this.value)">`).join('')}</div>`;
 return h+`<button class="b s" ${ed} onclick="czlReset('${path}')">${CZL_T('Reset placement','รีเซ็ตตำแหน่ง')}</button></div>`}
Object.assign(CZI,{up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',adj:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'});
// the equipped list = the layer stack (front first)
cz3EqHtml=function(E){const p=E&&E.p;if(!p)return'';const ed=czlEd(),ic=czIco,L=cz3List(p),cover=czlCover(E),ord=czlOrder(p,cover);
 const info={};L.forEach(x=>info[x.path]=x);const XL=p.XL&&typeof p.XL=='object'?p.XL:{};
 Object.keys(XL).forEach(k=>{const P=XL[k],C=CZ_CATS.find(c=>c.k==P.c);if(P&&C)info['XL.'+k]={path:'XL.'+k,P,C,copy:1}});
 const nm=x=>{if(x.copy){const it=x.C.items.find(i=>i[0]==x.P.t);return(it?it[1]:x.P.t)}return cz3ItemName(x)};
 const stack=ord.filter(q=>q=='@arms'||info[q]).reverse(),rest=Object.keys(info).filter(q=>!ord.includes(q)||czlKind(p,q)=='limb');
 const row=(q,i,arr)=>{if(q=='@arms')return`<div class="cz3row czlarms"><span class="cz3nm"><span class="cz3sw czlsk"></span><span><b>${CZL_T('Arms & hands','แขนและมือ')}</b><small>${CZL_T('pieces above are drawn over the arms','ชิ้นที่อยู่เหนือแถวนี้จะทับแขน')}</small></span></span><span class="cz3acts">${czlArrows(q,i,arr,ed)}</span></div>`;
  const x=info[q],P=x.P,req=CZ3_REQ.has(q),bow=!x.copy&&cz3BowHas(q,P),sel=x.C.multi?E.sel==q:E.sel==q&&E.cat==q,kind=czlKind(p,q),adj=czlCanAdj(q),dup=czlCanDup(q);
  const ex=[];if(x.copy)ex.push(CZL_T('copy','ชิ้นซ้ำ'));if(P.hid)ex.push(CZ3_T('hidden','ซ่อนอยู่'));if(czlHasTf(P))ex.push(CZL_T('moved','ปรับตำแหน่งแล้ว'));
  const sw=`<span class="cz3sw" style="background:${/^#[0-9a-f]{6}$/i.test(P.c1||'')?P.c1:'#ffffff'}"></span>`,edit=x.copy?`czlAdjTog('${q}')`:`cz3Edit('${q}')`;
  return`<div class="cz3row ${sel||ui.czlA==q?'on':''} ${P.hid?'hid':''}"><button class="cz3nm" onclick="${edit}">${sw}<span><b>${esc(nm(x))}</b><small>${esc(cz3Tr(x.C.n))}${ex.length?' · '+esc(ex.join(' · ')):''}</small></span></button>
   <span class="cz3acts">${kind=='limb'?'':czlArrows(q,i,arr,ed)}${adj?`<button class="cz3b ${ui.czlA==q?'on':''}" ${ed?'':'disabled'} onclick="czlAdjTog('${q}')" title="${CZL_T('Size, position, rotation','ขนาด ตำแหน่ง หมุน')}">${ic('adj')}</button>`:''}${dup?`<button class="cz3b" ${ed?'':'disabled'} onclick="czlDup('${q}')" title="${CZL_T('Wear another one','ใส่ซ้ำอีกชิ้น')}">${ic('copy')}</button>`:''}${req?'':`<button class="cz3b ${P.hid?'off':''}" ${ed?'':'disabled'} onclick="cz3Hide('${q}')" title="${P.hid?CZ3_T('Show','แสดง'):CZ3_T('Hide','ซ่อน')}">${ic(P.hid?'eyeOff':'eye')}</button>`}${bow?`<button class="cz3b ${P.nb?'off':'on'}" ${ed?'':'disabled'} onclick="cz3Bow('${q}',${P.nb?1:0})" title="${CZ3_T('Bow on / off','เปิด/ปิดโบว์')}">${ic('bow')}</button>`:''}${req?'':`<button class="cz3b rm" ${ed?'':'disabled'} onclick="czlRm('${q}')" title="${CZ3_T('Remove','ถอดออก')}">${ic('x')}</button>`}</span></div>${ui.czlA==q&&adj?czlAdjHtml(q,P):''}`};
 const rows=stack.map(row).join(''),rows2=rest.map((q,i,a)=>row(q,i,a)).join('');
 return`<div class="cz3eq c"><div class="cz3eqh"><b>${ic('layers')} ${CZL_T('Equipped · layers','ชิ้นที่สวมอยู่ · เลเยอร์')}</b><span class="tag">${Object.keys(info).length}</span></div>${rows||`<p class="st">${CZ3_T('Nothing is worn yet.','ยังไม่ได้สวมอะไร')}</p>`}${rows2?`<div class="czlsub">${CZL_T('Drawn with the arms, legs or feet (no layer order)','วาดไปกับแขน ขา หรือเท้า (ไม่มีลำดับเลเยอร์)')}</div>${rows2}`:''}
  <p class="st cz3hint">${CZL_T('Top of the list = front. Arrows move a piece up or down a layer · sliders icon = size, position and rotation · copy icon = wear another one of the same piece · eye = hide.','บนสุดของรายการ = อยู่หน้าสุด · ลูกศร = เลื่อนเลเยอร์ขึ้น/ลง · ไอคอนปรับ = ขนาด ตำแหน่ง หมุน · ไอคอนสำเนา = ใส่ชิ้นเดียวกันซ้ำอีกชิ้น · ไอคอนตา = ซ่อน')}</p></div>`};
function czlArrows(q,i,arr,ed){const top=i==0,bot=i==arr.length-1;return`<button class="cz3b" ${ed&&!top?'':'disabled'} onclick="czlMove('${q}',1)" title="${CZL_T('Layer up (to the front)','เลื่อนเลเยอร์ขึ้น (ไปข้างหน้า)')}">${czIco('up')}</button><button class="cz3b" ${ed&&!bot?'':'disabled'} onclick="czlMove('${q}',-1)" title="${CZL_T('Layer down (to the back)','เลื่อนเลเยอร์ลง (ไปข้างหลัง)')}">${czIco('down')}</button>`}
// placement controls for original body pieces in the piece editor too
{const f=czGridHtml;czGridHtml=function(E){let h=f.apply(this,arguments);try{if(!E||!E.p)return h;const path=E.sel;if(!path||!CZL_BODY.includes(path)&&!/^x\./.test(path))return h;const P=czlPiece(E.p,path);if(!P||!P.t||P.t=='none')return h;
 const i=h.indexOf('<div class="czsub">Pattern</div>');if(i>=0)h=h.slice(0,i)+`<div class="czsub">${CZL_T('Placement','ตำแหน่ง')}</div>`+czlAdjHtml(path,P)+h.slice(i)}catch(e){console.error(e)}return h}}

// ---- thumbnails ------------------------------------------------------------------------------------------------------------------
const CZL_BB=new Map();
function czlBBox(cat,t){const k=cat+'.'+t;if(CZL_BB.has(k))return CZL_BB.get(k);let r=null;
 try{const D=CZX[t];if(D&&D.cat==cat&&D.draw&&D.z!='head'&&D.z!='arm'){const P=czPiece(t,(D.col||[])[0]||'#f7a8c8',(D.col||[])[1]||'#ffffff',(D.col||[])[2]||'#f3c35c'),defs=[],E=czxE(P,D,'czlbb',t,defs);
   const G={hem:71,sk:86,hw:24,skin:'#f6d6c4',bot:'pleated'},one=D.draw(E,G);if(one){const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg');s.setAttribute('style','position:absolute;left:-9999px;top:0;width:100px;height:200px');s.setAttribute('viewBox','0 0 100 200');
    s.innerHTML=`<defs>${defs.join('')}</defs><g>${one}</g>`;document.body.appendChild(s);const b=s.lastChild.getBBox();s.remove();
    if(b&&b.width>.2&&b.height>.2){let x0=b.x,x1=b.x+b.width;if(D.lr&&!D.one){x0=Math.min(x0,100-x1);x1=Math.max(x1,100-b.x)}r=[x0,b.y,x1,b.y+b.height]}}}}catch(e){r=null}
 CZL_BB.set(k,r);return r}
function czlVB(cat,t,cur){const b=czlBBox(cat,t);if(!b)return cur&&cur!='undefined'?cur:'14 30 72 90';const cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2,sz=Math.max(18,Math.min(130,Math.max(b[2]-b[0],b[3]-b[1])*1.3+5));return[cx-sz/2,cy-sz/2,sz,sz].map(N2).join(' ')}
// contrast colour for a piece shown on an empty slot (white jackets on the white starter T-shirt were invisible)
const czlLum=h=>{const m=/^#?([0-9a-f]{6})$/i.exec(h||'');if(!m)return 1;const n=parseInt(m[1],16);return(.3*(n>>16)+.59*((n>>8)&255)+.11*(n&255))/255};
{const f=czThumb;czThumb=function(cat,t){const E=ui.czE,pi=ptImg,raw=PT_RAW;let tmp=null;
 try{const C=CZ_CATS.find(x=>x.k==cat);if(E&&E.p&&C&&!C.multi&&!['top','bottom','shoes','dr'].includes(cat)&&!czlOnT(E.p[cat])){const tc=(E.p.top||{}).c1;tmp=E.p[cat];E.p[cat]={t:'none',c1:czlLum(tc)>.6?'#8fb3ea':'#f7c6da'}}
  ptImg=s=>s;PT_RAW=1;let s=f.apply(this,arguments);ptImg=pi;PT_RAW=raw;
  if(typeof s=='string'&&s.indexOf('<svg')==0){const D=CZX[t];if((D&&D.cat==cat&&!D.crop&&D.z!='head'&&D.z!='arm')||/viewBox="undefined"/.test(s.slice(0,80)))s=s.replace(/viewBox="[^"]*"/,`viewBox="${czlVB(cat,t,(s.match(/viewBox="([^"]*)"/)||[])[1])}"`)}
  return ptImg(s,'ptth ptsq')}finally{ptImg=pi;PT_RAW=raw;if(tmp)E.p[cat]=tmp}}}
{const f=czDesignThumb;czDesignThumb=function(){const raw=PT_RAW;PT_RAW=1;try{return f.apply(this,arguments)}finally{PT_RAW=raw}}}
// any other cached picture whose figures are WebKit blob images is shown inline (an <img> cannot load them)
{const f=ptImg;ptImg=function(svg){if(typeof svg=='string'&&svg.indexOf('href="blob:')>=0)return svg;return f.apply(this,arguments)}}

// ---- categories: Festival and Traditional removed, every piece placed by what it is ---------------------------------------------
(function(){const get=k=>CZT.find(u=>u[0]==k);const MV={
 u_bod:['fes.snowpanel','fes.webpanel','fes.gothpanel','fes.heartpanel','fes.petalpanel','fes.floralpanel','fes.fanpanel','fes.goldpanel','trad.pankou','trad.tasuki'],
 u_fan:['fes.batwings','fes.cupid','fes.sensu'],u_bk:['fes.floraltails','fes.bunnytail'],u_shd:['fes.heartshoulder'],
 u_nck:['fes.xmasribbon','fes.hwribbon','fes.heartribbon'],u_flower:['fes.hollyorn','fes.summerflower','fes.plumflower','fes.leafgarland','fes.roseorn'],
 u_trim:['fes.blackfeather'],u_emb:['trad.dragon','trad.phoenixd'],u_belt:['trad.jinbu','trad.cnknot'],
 u_jewel:['fes.snowbrooch','fes.candycane','fes.bauble','fes.giftbox','fes.bells','fes.reindeer','fes.batorn','fes.pumpkin','fes.heartbrooch','fes.loveletter','fes.sakurabrooch','fes.mizuhiki','fes.rosette','fes.easteregg','fes.mapleleaf','trad.sangsawan','trad.jpfloralorn']};
 Object.entries(MV).forEach(([uk,L])=>{const u=get(uk)||get('u_jewel');if(u)L.forEach(x=>{if(!u[4].includes(x))u[4].push(x)})});
 ['u_fes','u_trad'].forEach(k=>{const i=CZT.findIndex(u=>u[0]==k);if(i>=0)CZT.splice(i,1)});
 ['fes','trad'].forEach(k=>{const i=CZT_SEC.findIndex(s=>s[0]==k);if(i>=0)CZT_SEC.splice(i,1)});
 const j=get('u_jewel');if(j)j[1]='Jewellery & ornaments';const w=get('u_fan');if(w)w[1]='Wings, props & stage effects'})();
// a piece in no display category goes to Jewellery & ornaments (the Festival fallback no longer exists)
cztList=function(){const ov={};CZT.forEach(u=>u[4].forEach(ck=>ov[ck]=u[0]));const M=new Map(CZT.map(u=>[u[0],{k:u[0],n:u[1],sec:u[2],items:[]}]));const fb=M.has('u_jewel')?'u_jewel':CZT[CZT.length-1][0];
 CZ_CATS.forEach(c=>(c.items||[]).forEach(([key,n])=>{let uk=ov[c.k+'.'+key];if(!uk||!M.has(uk)){const u=CZT.find(u=>u[3].includes(c.k));uk=u?u[0]:fb}M.get(uk).items.push([c.k,key,n])}));
 return[...M.values()].filter(u=>u.items.length)};
try{Object.assign(I18N_TH,{'Jewellery & ornaments':'เครื่องประดับและของตกแต่ง','Wings, props & stage effects':'ปีก พร็อพ และเอฟเฟกต์เวที'})}catch(e){}
