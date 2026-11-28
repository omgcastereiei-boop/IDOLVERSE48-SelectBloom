// =====================================================================================
//  Costume Designer v3 — UI (an improved version of the same studio; same data, same screens)
//  · Character preview with Random Outfit / Undo / Redo beside it (real history of the draft:
//    pieces, colours, lengths, bows, show / hide; Random counts as one step).
//  · Clothing categories reorganised by body area (Tops, Bottoms, Outerwear, Sleeves, Collars, Waist,
//    Legwear, Footwear · Headwear · Accessories · Details). Storage keys never change.
//  · Equipped Components panel: every piece worn, with Edit / Show-Hide / Bow / Remove.
//  · Length chips (mini skirt, shorts), solid colours for plain T-shirts, complete-garment note.
//  · Compatibility rules: pieces that cannot be worn together are blocked or replaced (with a message);
//    nothing is ever equipped automatically.
// =====================================================================================
CZI.eye='<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>';
CZI.eyeOff='<path d="M2.5 12s3.5-6.5 9.5-6.5c2 0 3.7.7 5.1 1.6M21.5 12s-3.5 6.5-9.5 6.5c-2 0-3.7-.7-5.1-1.6"/><path d="M4 20 20 4"/>';
CZI.redo='<path d="M15 7l5 5-5 5"/><path d="M20 12H10a6 6 0 0 0 0 12"/>';
CZI.layers='<path d="M12 3 2.5 8 12 13l9.5-5z"/><path d="M2.5 12.5 12 17.5l9.5-5M2.5 16.5 12 21.5l9.5-5"/>';
CZZ_IC['Headwear']='hair';CZZ_IC['Accessories']='gem';

// ---- 1. categories: one clear set by body area (display only — storage keys are unchanged) --------------------------------------
(function(){const at=k=>CZT.findIndex(u=>u[0]==k),get=k=>CZT[at(k)];
 CZT_SEC.splice(0,CZT_SEC.length,['cloth','Clothing'],['head','Headwear'],['acc','Accessories'],['detail','Details'],['fes','Festival & seasonal'],['trad','Traditional ornaments']);
 const ren={u_top:'Tops',u_dr:'Dresses',u_bottom:'Bottoms',u_layer:'Skirt layers & overskirts',u_outer:'Outerwear',u_sleeve:'Sleeves & arm warmers',u_collar:'Collars & necklines',u_nck:'Neck & chest details',u_belt:'Waist',u_legs:'Legwear',u_shoes:'Footwear',u_head:'Hair accessories',u_hat:'Hats',u_hrb:'Hair ribbons (twin tails & ponytails)',u_jewel:'Jewellery',u_shd:'Gloves, arms & shoulders',u_flower:'Flowers & corsages',u_fan:'Wings & stage effects',u_bod:'Bodice details',u_bk:'Back details',u_trim:'Trims & lace',u_emb:'Embroidery'};
 Object.keys(ren).forEach(k=>{const u=get(k);if(u)u[1]=ren[k]});
 ['u_head','u_hat','u_hrb'].forEach(k=>{const u=get(k);if(u)u[2]='head'});
 ['u_shd'].forEach(k=>{const u=get(k);if(u)u[2]='acc'});
 // pieces that sat in the wrong place: summer pieces by body area, leg accessory with legwear, glasses with accessories
 const addC=(k,cats)=>{const u=get(k);if(u)cats.forEach(c=>{if(!u[3].includes(c))u[3].push(c)})};
 addC('u_outer',['scov']);addC('u_head',['shair','stro']);addC('u_hat',['shat']);addC('u_jewel',['sjew']);addC('u_bod',['sdet']);addC('u_trim',['slace']);
 const legs=get('u_legs');if(legs&&!legs[4].includes('a.legacc'))legs[4].push('a.legacc');const jw=get('u_jewel');if(jw)jw[4]=jw[4].filter(x=>x!='a.legacc');
 if(at('u_glass')<0)CZT.splice(at('u_shd')+1,0,['u_glass','Glasses & beach accessories','acc',['sbeach'],[]]);
 // order: clothing by body area, then headwear, accessories, details
 const order=['u_top','u_dr','u_bottom','u_layer','u_outer','u_sleeve','u_collar','u_nck','u_belt','u_legs','u_shoes','u_head','u_hat','u_hrb','u_jewel','u_shd','u_glass','u_flower','u_fan','u_bod','u_bk','u_trim','u_emb','u_fes','u_trad'];
 CZT.sort((a,b)=>{const i=order.indexOf(a[0]),j=order.indexOf(b[0]);return(i<0?99:i)-(j<0?99:j)})})();
try{Object.assign(I18N_TH,{'Headwear':'เครื่องประดับศีรษะ','Bottoms':'ท่อนล่าง','Skirt layers & overskirts':'ชั้นกระโปรงและกระโปรงทับ','Outerwear':'เสื้อคลุม','Sleeves & arm warmers':'แขนเสื้อและปลอกแขน','Collars & necklines':'ปกเสื้อและคอเสื้อ','Waist':'เอว','Footwear':'รองเท้า','Hair accessories':'เครื่องประดับผม','Jewellery':'เครื่องประดับ','Gloves, arms & shoulders':'ถุงมือ แขน และไหล่','Glasses & beach accessories':'แว่นตาและของใช้ชายหาด','Trims & lace':'ขอบแต่งและลูกไม้','Plain T-shirt (regular fit)':'เสื้อยืดเรียบ (ทรงปกติ)','Plain T-shirt (slim fit)':'เสื้อยืดเรียบ (ทรงเข้ารูป)','Plain T-shirt (oversized)':'เสื้อยืดเรียบ (ทรงโอเวอร์ไซซ์)'})}catch(e){}

// ---- 2. compatibility -------------------------------------------------------------------------------------------------------------
const CZ3_STRAPLESS=new Set(['tube','offshoulder','bardot','oneshtop','bikini','ruffbikini']);
const CZ3_SLV_OK=new Set(['none','osl']);
const CZ3_PANTS=new Set(['shorts','pants','wide','denimsh','athshorts','bikeshorts','joggers','sweatpants','leggings','flareleg','baggy','cargo','trackpants','trousers','bikinib','hwbikini','nobot']);
const cz3IsHat=path=>path=='a.hat'||path=='a.mortar'||/^(hat|shat)\./.test(path)||/^hd\.(santahat|witchhat|miniwitch)$/.test(path);
const cz3Name=path=>{try{const[c,k]=path.split('.'),C=CZ_CATS.find(x=>x.k==c);if(k)return czSlotName(path);const P=ui.czE&&ui.czE.p&&ui.czE.p[c];const it=C&&P&&C.items.find(i=>i[0]==P.t);return it?(c=='sleeve'?cz3Slv(it[1]):it[1]):(C?C.n:path)}catch(e){return path}};
const cz3Slv=n=>{if(typeof UIP!='undefined'&&UIP.lang=='th'){const t=cz3Tr(n);return/แขน/.test(t)?t:'แขน'+t}return/sleeve/i.test(n)?n:n+' sleeves'};
const cz3Tr=s=>{try{return(typeof UIP!='undefined'&&UIP.lang=='th'&&I18N_TH[s])||s}catch(e){return s}};
const cz3On=(p,path)=>{const P=czGetSlot(p,path);return!!(P&&P.t&&P.t!='none')};
// what happens when piece (cat,key) is put on: {block:message} or {rm:[paths to take off]}
function cz3Check(p,cat,key){const C=CZ_CATS.find(x=>x.k==cat);if(!C||key=='none'||!p)return{rm:[]};const path=C.multi?cat+'.'+key:cat,rm=[];const T=p.top||{};
 if(cat=='top'&&CZ3_STRAPLESS.has(key)){if(cz3On(p,'collar'))rm.push('collar');if(cz3On(p,'sleeve')&&!CZ3_SLV_OK.has(p.sleeve.t))rm.push('sleeve')}
 if(cat=='collar'&&CZ3_STRAPLESS.has(T.t)&&!(p.dr&&p.dr.t&&p.dr.t!='none'))return{block:CZ3_T('A collar cannot sit on a strapless or off-shoulder top. Choose another top first.','ปกเสื้อใส่กับเสื้อเกาะอกหรือเปิดไหล่ไม่ได้ เปลี่ยนเสื้อก่อน')};
 if(cat=='sleeve'&&!CZ3_SLV_OK.has(key)&&CZ3_STRAPLESS.has(T.t)&&!(p.dr&&p.dr.t&&p.dr.t!='none'))return{block:CZ3_T('These sleeves need shoulders to hang from: a strapless top only takes off-shoulder sleeves (or detached sleeves from Sleeves & arm warmers).','แขนเสื้อแบบนี้ต้องมีไหล่เสื้อ เสื้อเกาะอกใส่ได้เฉพาะแขนเปิดไหล่ (หรือแขนแยกในหมวดแขนเสื้อและปลอกแขน)')};
 if(cat=='collar')CZ3_NCOL.forEach(k=>{if(cz3On(p,'ncol.'+k))rm.push('ncol.'+k)});
 if(cat=='ncol'&&CZ3_NCOL.includes(key)&&cz3On(p,'collar'))rm.push('collar');
 if(cz3IsHat(path)){const A=['a.hat','a.mortar'];Object.keys(p.hat||{}).forEach(k=>A.push('hat.'+k));Object.keys(p.shat||{}).forEach(k=>A.push('shat.'+k));['santahat','witchhat','miniwitch'].forEach(k=>A.push('hd.'+k));A.forEach(q=>{if(q!=path&&cz3On(p,q))rm.push(q)})}
 if(cat=='over'&&key=='frillhem'&&p.bottom&&CZ3_PANTS.has(p.bottom.t)&&!(T.t=='dress'))return{block:CZ3_T('A frill hem is sewn onto a skirt: choose a skirt first.','ระบายชายกระโปรงต้องเย็บกับกระโปรง เลือกกระโปรงก่อน')};
 if(cat=='bottom'&&CZ3_PANTS.has(key)&&p.over&&p.over.t=='frillhem')rm.push('over');
 return{rm:[...new Set(rm)]}}
function cz3Take(p,path){const[c,k]=path.split('.');if(k)czSetSlot(p,path,null);else p[c]={t:'none'}}
// keep a random / imported design wearable: same rules, the later piece wins
function cz3Resolve(p){if(!p)return p;try{const T=p.top||{};if(CZ3_STRAPLESS.has(T.t)){if(cz3On(p,'collar'))p.collar={t:'none'};if(cz3On(p,'sleeve')&&!CZ3_SLV_OK.has(p.sleeve.t))p.sleeve={t:'none'}}
  if(cz3On(p,'collar'))CZ3_NCOL.forEach(k=>{if(p.ncol&&p.ncol[k])delete p.ncol[k]});
  const hats=[];if(cz3On(p,'a.hat'))hats.push('a.hat');if(cz3On(p,'a.mortar'))hats.push('a.mortar');['hat','shat'].forEach(c=>Object.keys(p[c]||{}).forEach(k=>{if(p[c][k])hats.push(c+'.'+k)}));hats.slice(1).forEach(q=>cz3Take(p,q));
  if(p.over&&p.over.t=='frillhem'&&p.bottom&&CZ3_PANTS.has(p.bottom.t)&&T.t!='dress')p.over={t:'none'};
  if(T.t&&CZ3_IG[T.t]&&!CZ3_STRAPLESS.has(T.t))T.ig=1}catch(e){console.error(e)}return p}
{const f=czRandom;czRandom=function(){return cz3Resolve(f.apply(this,arguments))}}

// ---- 3. putting a piece on: rules first, then one render (one undo step) ---------------------------------------------------------
function cz3Quiet(fn){const R=render;render=function(){};try{return fn()}finally{render=R}}
{const f=czItem;czItem=function(cat,t){const E=ui.czE,a=arguments,self=this;if(!E||!E.p||(typeof czCanEdit=='function'&&!czCanEdit()))return f.apply(self,a);
 const C=CZ_CATS.find(x=>x.k==cat),path=C&&C.multi?cat+'.'+t:cat,already=C&&C.multi?!!czGetSlot(E.p,path):((E.p[cat]||{}).t==t);let msg='';
 if(!already&&t!='none'){const r=cz3Check(E.p,cat,t);if(r.block){toast(r.block,'err');return}
  if(r.rm.length){const nm=r.rm.map(q=>cz3Name(q));r.rm.forEach(q=>cz3Take(E.p,q));msg=CZ3_T(`Taken off (cannot be worn together): ${nm.join(', ')}.`,`ถอดออกแล้ว (ใส่ร่วมกันไม่ได้): ${nm.map(cz3Tr).join(', ')}`)}}
 const prev=C&&!C.multi&&E.p[cat]&&E.p[cat].t==t?{...E.p[cat]}:null;const out=cz3Quiet(()=>f.apply(self,a));
 try{const N=E.p[cat];if(prev&&N&&N.t==t){['v','ln','nb','ig'].forEach(k=>{if(prev[k]!=null)N[k]=prev[k]});delete N.hid}}catch(e){}
 try{const T=E.p.top;if(cat=='top'&&T&&T.t==t&&CZ3_IG[t]&&!CZ3_STRAPLESS.has(t)){T.ig=1;const G=CZ3_IG[t];/* the garment's own sleeves / neckline: a separate piece of the same kind merges into it */if(G.sl&&E.p.sleeve&&E.p.sleeve.t==G.sl){E.p.sleeve={t:'none'}}if(G.col&&E.p.collar&&E.p.collar.t==G.col){E.p.collar={t:'none'}}}if(cat=='top'&&T&&T.t==t&&CZ3_PTEE.has(t)&&!already){T.pat='solid'}}catch(e){}
 if(msg)toast(msg);render();return out}}
// thumbnails of tops show complete garments with their own sleeves and neckline
let CZ3_THIG=0;
{const f=czThumb;czThumb=function(cat){CZ3_THIG=cat=='top'?1:0;try{return f.apply(this,arguments)}finally{CZ3_THIG=0}}}
{const f=fig;fig=function(m,l){if(CZ3_THIG&&l&&l.cd&&l.cd.top&&CZ3_IG[l.cd.top.t]&&!l.cd.top.ig&&!CZ3_STRAPLESS.has(l.cd.top.t))l={...l,cd:{...l.cd,top:{...l.cd.top,ig:1}}};return f.apply(this,[m,l].concat([].slice.call(arguments,2)))}}

// ---- 4. history (undo / redo) -----------------------------------------------------------------------------------------------------
function cz3Sig(E){return view+'|'+(E.did||'')+'|'+(E.mid==null?'':E.mid)+'|'+(E.song||'')+'|'+(E.scz?1:0)}
function cz3Rec(){const E=ui.czE;if(!E||!E.p)return;let s;try{s=JSON.stringify({p:E.p,st:E.style||''})}catch(e){return}const g=cz3Sig(E),H=ui.cz3H;
 if(!H||H.E!==E||H.g!==g){ui.cz3H={E,g,cur:s,u:[],r:[]};return}
 if(s!==H.cur){H.u.push(H.cur);if(H.u.length>80)H.u.shift();H.r=[];H.cur=s}}
const cz3H=()=>{const H=ui.cz3H,E=ui.czE;return H&&E&&H.E===E&&H.g===cz3Sig(E)?H:null};
function cz3FixSel(E){try{const C=CZ_CATS.find(x=>x.k==E.cat);if(C&&C.multi&&!czGetSlot(E.p,E.sel)){const on=Object.keys(E.p[E.cat]||{}).find(x=>E.p[E.cat][x]);E.sel=on?E.cat+'.'+on:E.cat+'.'+C.items[0][0]}}catch(e){}}
function cz3Go(dir){const H=cz3H(),E=ui.czE;if(!H)return;const from=dir<0?H.u:H.r,to=dir<0?H.r:H.u;if(!from.length)return;to.push(H.cur);H.cur=from.pop();const o=JSON.parse(H.cur);E.p=o.p;E.style=o.st;
 let d=null;try{d=!E.scz&&typeof czEditing=='function'?czEditing():null}catch(e){}E.dirty=d&&d.p&&JSON.stringify(d.p)==JSON.stringify(E.p)&&(d.style||'')==(E.style||'')?0:1;cz3FixSel(E);render()}
const cz3Undo=()=>cz3Go(-1),cz3Redo=()=>cz3Go(1);
function cz3Rand(){const E=ui.czE;if(!E||!E.p)return;if(typeof czCanEdit=='function'&&!czCanEdit())return toast(CZ3_T('This costume cannot be edited here.','แก้ไขชุดนี้ที่หน้านี้ไม่ได้'),'err');
 E.p=czRandom();E.dirty=1;cz3FixSel(E);toast(CZ3_T('Random outfit — Undo brings the previous one back. Nothing is saved until you press Save.','สุ่มชุดแล้ว กด ย้อนกลับ เพื่อกลับไปชุดเดิม ยังไม่บันทึกจนกว่าจะกดบันทึก'));render()}
{const f=render;render=function(){try{cz3Rec()}catch(e){}return f.apply(this,arguments)}}
document.addEventListener('keydown',e=>{if(!ui.czE||!(e.ctrlKey||e.metaKey))return;const el=document.activeElement;if(el&&/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))return;if(!document.querySelector('#czstage'))return;
 const k=e.key.toLowerCase();if(k=='z'&&!e.shiftKey){e.preventDefault();cz3Undo()}else if(k=='y'||(k=='z'&&e.shiftKey)){e.preventDefault();cz3Redo()}});

// ---- 5. piece actions -----------------------------------------------------------------------------------------------------------
const CZ3_REQ=new Set(['top','bottom','shoes']);
function cz3Edit(path){const E=ui.czE;if(!E)return;const[c,k]=path.split('.');const C=CZ_CATS.find(x=>x.k==c);if(!C)return;E.cat=c;E.sel=C.multi?path:c;
 try{const P=czGetSlot(E.p,path),key=k||(P&&P.t),u=cztList().find(u=>u.items.some(([cc,kk])=>cc==c&&kk==key));ui.czUC=u?u.k:null}catch(e){ui.czUC=null}
 ui.czzT='items';ui.czzG=null;render();setTimeout(()=>{const el=document.querySelector('.czedit');if(el&&!document.querySelector('.czz'))el.scrollIntoView({block:'nearest',behavior:'smooth'})},60)}
function cz3Rm(path){const E=ui.czE;if(!E||!E.p||(typeof czCanEdit=='function'&&!czCanEdit()))return;const c=path.split('.')[0];if(CZ3_REQ.has(path))return toast(CZ3_T('Every outfit needs this piece: choose another one instead of removing it.','ชุดต้องมีชิ้นนี้ เลือกชิ้นอื่นแทนการถอดออก'),'err');
 cz3Take(E.p,path);if(E.cat==c)cz3FixSel(E);E.dirty=1;render()}
function cz3Hide(path){const E=ui.czE,P=E&&E.p&&czGetSlot(E.p,path);if(!P||(typeof czCanEdit=='function'&&!czCanEdit()))return;if(CZ3_REQ.has(path))return;if(P.hid)delete P.hid;else P.hid=1;E.dirty=1;render()}
function cz3Bow(path,on){const E=ui.czE,P=E&&E.p&&czGetSlot(E.p,path);if(!P||(typeof czCanEdit=='function'&&!czCanEdit()))return;if(on)delete P.nb;else P.nb=1;E.dirty=1;render()}
function cz3Len(v){const E=ui.czE,P=E&&E.p&&czGetSlot(E.p,E.sel);if(!P||(typeof czCanEdit=='function'&&!czCanEdit()))return;if(v)P.ln=v;else delete P.ln;E.dirty=1;render()}
function cz3Solid(c){const E=ui.czE,P=E&&E.p&&czGetSlot(E.p,E.sel);if(!P||(typeof czCanEdit=='function'&&!czCanEdit()))return;P.c1=c;P.pat='solid';P.fab='cotton';E.dirty=1;try{czRecent(c)}catch(e){}render()}
const CZ3_SOLID=[['#ffffff','White','ขาว'],['#1f1b24','Black','ดำ'],['#9a96a3','Grey','เทา'],['#f4ecd8','Beige','เบจ'],['#26324f','Navy','กรมท่า'],['#9fd3ff','Sky blue','ฟ้า'],['#3c9a6c','Green','เขียว'],['#9fe0c0','Mint','มิ้นต์'],['#ffd34d','Yellow','เหลือง'],['#ffb46e','Orange','ส้ม'],['#e2455f','Red','แดง'],['#f7a8c8','Pink','ชมพู'],['#c9b6ff','Lavender','ลาเวนเดอร์'],['#7a1f3d','Wine','แดงไวน์']];

// ---- 6. equipped components ---------------------------------------------------------------------------------------------------
function cz3List(p){const L=[];if(!p)return L;let U=[];try{U=cztList()}catch(e){}const ord=(c,k)=>{const i=U.findIndex(u=>u.items.some(([cc,kk])=>cc==c&&kk==k));return i<0?99:i};
 CZ_CATS.forEach(C=>{const v=p[C.k];if(!v||typeof v!='object')return;if(C.multi){Object.keys(v).forEach(k=>{if(v[k]&&v[k].t!='none')L.push({path:C.k+'.'+k,P:v[k],C,o:ord(C.k,k)})})}else if(v.t&&v.t!='none')L.push({path:C.k,P:v,C,o:ord(C.k,v.t)})});
 const dr=p.dr&&p.dr.t&&p.dr.t!='none';return L.filter(x=>!(dr&&(x.path=='top'||x.path=='bottom'))).sort((a,b)=>a.o-b.o)}
function cz3ItemName(x){const C=x.C;if(C.multi)return czSlotName(x.path);const it=C.items.find(i=>i[0]==x.P.t);const n=it?it[1]:C.n;return C.k=='sleeve'?cz3Slv(n):n}
// a brand-new design starts from a plain T-shirt (complete garment), shorts and sneakers
const CZ3_STARTER0=czStarter;
// BLOOM contestant outfits keep their original look (T-shirt print in the grade colour)
if(typeof blCd=='function'){const f=blCd;blCd=function(){const s=czStarter;czStarter=CZ3_STARTER0;try{return f.apply(this,arguments)}finally{czStarter=s}}}
czStarter=function(){const P=czPiece;return{top:P('ptee','#ffffff','#f7a8c8','#f3c35c',{ig:1}),sleeve:{t:'none'},collar:{t:'none'},outer:{t:'none'},bottom:P('shorts','#7f9fcf','#ffffff','#f3c35c'),over:{t:'none'},shoes:P('sneakers','#ffffff','#f7a8c8'),legs:{t:'none'},x:{},a:{}}};
function cz3EqHtml(E){const p=E&&E.p;if(!p)return'';const L=cz3List(p),ed=typeof czCanEdit!='function'||czCanEdit(),ic=czIco;
 const rows=L.map(x=>{const P=x.P,nm=cz3ItemName(x),bow=cz3BowHas(x.path,P),req=CZ3_REQ.has(x.path),sel=(x.C.multi?E.sel==x.path:E.sel==x.path&&E.cat==x.path);
  const extra=[];if(CZ3_LEN[P.t]){const o=CZ3_LEN[P.t].find(z=>z[0]==(P.ln||''));if(o)extra.push(CZ3_T(o[1],o[2]))}
  if(x.path=='top'&&cz3IsIg(P)){const bi=cz3Builtin(p);const inc=[bi.sleeve&&cz3Slv(czSlotName('sleeve.'+bi.sleeve.t)),bi.collar&&czSlotName('collar.'+bi.collar.t)].filter(Boolean);if(inc.length)extra.push(CZ3_T('includes ','รวม ')+inc.map(cz3Tr).join(' · '))}
  if(P.hid)extra.push(CZ3_T('hidden','ซ่อนอยู่'));if(bow&&P.nb)extra.push(CZ3_T('bow off','ปิดโบว์'));
  const sw=`<span class="cz3sw" style="background:${/^#[0-9a-f]{6}$/i.test(P.c1||'')?P.c1:'#ffffff'}"></span>`;
  return`<div class="cz3row ${sel?'on':''} ${P.hid?'hid':''}"><button class="cz3nm" onclick="cz3Edit('${x.path}')" title="${CZ3_T('Edit','แก้ไข')}">${sw}<span><b>${esc(nm)}</b><small>${esc(cz3Tr(x.C.n))}${extra.length?' · '+esc(extra.join(' · ')):''}</small></span></button>
   <span class="cz3acts"><button class="cz3b" onclick="cz3Edit('${x.path}')" aria-label="${CZ3_T('Edit','แก้ไข')}" title="${CZ3_T('Edit','แก้ไข')}">${ic('edit')}</button>${req?'':`<button class="cz3b ${P.hid?'off':''}" ${ed?'':'disabled'} onclick="cz3Hide('${x.path}')" aria-label="${P.hid?CZ3_T('Show','แสดง'):CZ3_T('Hide','ซ่อน')}" title="${P.hid?CZ3_T('Show','แสดง'):CZ3_T('Hide','ซ่อน')}">${ic(P.hid?'eyeOff':'eye')}</button>`}${bow?`<button class="cz3b ${P.nb?'off':'on'}" ${ed?'':'disabled'} onclick="cz3Bow('${x.path}',${P.nb?1:0})" aria-label="${CZ3_T('Bow on / off','เปิด/ปิดโบว์')}" title="${P.nb?CZ3_T('Bow: OFF — tap to show it','โบว์: ปิด แตะเพื่อแสดง'):CZ3_T('Bow: ON — tap to remove it','โบว์: เปิด แตะเพื่อเอาออก')}">${ic('bow')}</button>`:''}${req?'':`<button class="cz3b rm" ${ed?'':'disabled'} onclick="cz3Rm('${x.path}')" aria-label="${CZ3_T('Remove','ถอดออก')}" title="${CZ3_T('Remove','ถอดออก')}">${ic('x')}</button>`}</span></div>`}).join('');
 return`<div class="cz3eq c"><div class="cz3eqh"><b>${ic('layers')} ${CZ3_T('Equipped components','ชิ้นที่สวมอยู่')}</b><span class="tag">${L.length}</span></div>${rows||`<p class="st">${CZ3_T('Nothing is worn yet.','ยังไม่ได้สวมอะไร')}</p>`}<p class="st cz3hint">${CZ3_T('Edit opens the piece · the eye hides it without removing it · the bow switch keeps or removes its bow.','แก้ไข = เปิดชิ้นนั้น · ไอคอนตา = ซ่อนโดยไม่ถอด · ไอคอนโบว์ = เปิด/ปิดโบว์ของชิ้นนั้น')}</p></div>`}

// ---- 7. editor additions: length, bow, solid colours, complete-garment note ---------------------------------------------------
function cz3EditorAdd(E){const P=E&&E.p&&czGetSlot(E.p,E.sel);if(!P||!P.t||P.t=='none')return'';let h='';const ed=typeof czCanEdit!='function'||czCanEdit();
 if(CZ3_LEN[P.t]&&E.sel=='bottom')h+=`<div class="row cz3len"><b>${CZ3_T('Length','ความยาว')}</b>${CZ3_LEN[P.t].map(([v,en,th])=>`<button class="b s ${(P.ln||'')==v?'on':''}" ${ed?'':'disabled'} onclick="cz3Len('${v}')">${CZ3_T(en,th)}</button>`).join('')}</div>`;
 if(cz3BowHas(E.sel,P))h+=`<div class="row cz3bowr"><b>${CZ3_T('Bow','โบว์')}</b><button class="b s ${P.nb?'':'on'}" ${ed?'':'disabled'} onclick="cz3Bow('${E.sel}',1)">${CZ3_T('On','เปิด')}</button><button class="b s ${P.nb?'on':''}" ${ed?'':'disabled'} onclick="cz3Bow('${E.sel}',0)">${CZ3_T('Off','ปิด')}</button><span class="st">${CZ3_T('Saved with the costume.','บันทึกไปกับชุด')}</span></div>`;
 if(E.sel=='top'&&cz3IsIg(P)){const bi=cz3Builtin(E.p),G=CZ3_IG[P.t],inc=[G.sl&&cz3Slv(czSlotName('sleeve.'+G.sl)),G.col&&cz3Tr(czSlotName('collar.'+G.col))].filter(Boolean);
  if(inc.length)h+=`<p class="st cz3ig">${CZ3_T(`Complete garment: comes with its own ${inc.join(' and ').toLowerCase()}. Choosing a piece in Sleeves or Collars replaces the built-in one${bi.sleeve||bi.collar?'':' (replaced now)'}.`,`เสื้อสำเร็จรูป มี${inc.join(' และ ')}ในตัว ถ้าเลือกชิ้นในหมวดแขนเสื้อหรือปกเสื้อ จะใช้แทนของเดิม${bi.sleeve||bi.collar?'':' (ตอนนี้ถูกแทนแล้ว)'}`)}</p>`}
 if(E.sel=='top'&&CZ3_PTEE.has(P.t))h+=`<div class="cz3solid"><b>${CZ3_T('Solid colours','สีพื้น')}</b><div class="czpal">${CZ3_SOLID.map(([c,en,th])=>`<button style="background:${c}" class="${(P.c1||'').toLowerCase()==c?'on':''}" ${ed?'':'disabled'} onclick="cz3Solid('${c}')" aria-label="${CZ3_T(en,th)}" title="${CZ3_T(en,th)}"></button>`).join('')}</div><span class="st">${CZ3_T('Any other colour: use the colour picker below (plain, no print).','สีอื่น ๆ ใช้ตัวเลือกสีด้านล่างได้ (เสื้อเรียบ ไม่มีลาย)')}</span></div>`;
 return h}
function cz3ToolHtml(){const H=cz3H(),u=H?H.u.length:0,r=H?H.r.length:0,ed=typeof czCanEdit!='function'||czCanEdit();
 return`<div class="cz3tool" role="toolbar" aria-label="${CZ3_T('Outfit tools','เครื่องมือชุด')}"><button class="cz3t" ${ed?'':'disabled'} onclick="cz3Rand()" title="${CZ3_T('Random outfit','สุ่มชุด')}">${czIco('dice')}<small>${CZ3_T('Random','สุ่ม')}</small></button><button class="cz3t" ${u?'':'disabled'} onclick="cz3Undo()" title="${CZ3_T('Undo','ย้อนกลับ')} (Ctrl+Z)">${czIco('undo')}<small>${CZ3_T('Undo','ย้อน')}</small></button><button class="cz3t" ${r?'':'disabled'} onclick="cz3Redo()" title="${CZ3_T('Redo','ทำซ้ำ')} (Ctrl+Y)">${czIco('redo')}<small>${CZ3_T('Redo','ทำซ้ำ')}</small></button></div>`}
// grid: pieces that cannot be put on right now are marked (tap still explains why)
function cz3MarkGrid(h,E){try{return h.replace(/<button class="czitem ([^"]*)" onclick="cztItem\('([\w-]+)','([\w-]+)'\)"/g,(m,cls,c,k)=>{if(/\bon\b/.test(cls))return m;const r=cz3Check(E.p,c,k);if(r.block)return`<button class="czitem ${cls} cz3no" onclick="cztItem('${c}','${k}')"`;if(r.rm&&r.rm.length)return`<button class="czitem ${cls} cz3rep" data-sw="${esc(r.rm.map(q=>cz3Name(q)).join(', '))}" onclick="cztItem('${c}','${k}')"`;return m})}catch(e){return h}}

{const f=czGridHtml;czGridHtml=function(E){let h=f.apply(this,arguments);try{if(!E||!E.p)return h;
  // tools beside the preview
  const s=h.indexOf('<div id="czstage" class="czstage">');if(s>=0){const e=h.indexOf('</div>',s);if(e>0)h=h.slice(0,e+6)+cz3ToolHtml()+h.slice(e+6)}
  // equipped components (desktop: under the preview; phones: its own tab, moved by the workspace)
  const pi=h.indexOf('<div class="czpanel c">');if(pi>6&&h.slice(pi-6,pi)=='</div>')h=h.slice(0,pi-6)+cz3EqHtml(E)+h.slice(pi-6);
  // editor additions right under the piece title
  const add=cz3EditorAdd(E);if(add){const k=h.indexOf('<div class="czsub">Pattern</div>');if(k>=0)h=h.slice(0,k)+add+h.slice(k)}
  h=cz3MarkGrid(h,E)}catch(e){console.error(e)}return h}}

// ---- 8. phones / fullscreen workspace: tools on the preview, an "Equipped" tab -----------------------------------------------------
{const f=czzBuild;czzBuild=function(){const g=document.querySelector('.czgrid');if(!g||!czzMob()||g.closest('.czz'))return f.apply(this,arguments);
 const tl=g.querySelector('.cz3tool'),eq=g.querySelector('.cz3eq');if(tl)tl.remove();if(eq)eq.remove();const r=f.apply(this,arguments);
 try{const z=document.querySelector('.czz');if(r&&z){const st=z.querySelector('.czzst');if(st&&tl)st.appendChild(tl);
   if(eq){const pn=z.querySelector('.czzpanel'),tab=document.createElement('div');tab.dataset.tab='equip';tab.appendChild(eq);if(pn)pn.appendChild(tab);
    const gr=z.querySelector('.czzgr');if(gr){const n=(eq.querySelector('.cz3eqh .tag')||{}).textContent||'';const b=document.createElement('button');b.className='czzx';b.dataset.t='equip';b.setAttribute('onclick',"czzTab('equip')");b.innerHTML=`<span class="czzic">${czIco('layers')}</span><small>${CZ3_T('Equipped','ที่สวมอยู่')}</small>${n?`<i>${n}</i>`:''}`;
     const cl=gr.querySelector('.czzx[data-t="closet"]');const firstG=gr.querySelector('.czzg');if(firstG)gr.insertBefore(b,firstG);else if(cl)gr.insertBefore(b,cl);else gr.appendChild(b)}}}
   else if(!r){if(tl&&!g.querySelector('.cz3tool')){const s=g.querySelector('#czstage');if(s)s.after(tl)}if(eq&&!g.querySelector('.cz3eq')){const w=g.querySelector('.czstagewrap');if(w)w.appendChild(eq)}}}catch(e){console.error(e)}
 return r}}
