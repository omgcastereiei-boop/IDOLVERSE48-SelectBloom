// =====================================================================================
//  Body type pictures & "take the shirt off"
//  · Every place that chooses a body type (Character Creator, member profile, producer) shows a full figure and a
//    close-up of the muscles for each type instead of a list of names. ap.bt and its numbers are unchanged.
//  · Costume Studio › Tops: a "Take the shirt off / Put the shirt back on" button above the list for men aged 18 or
//    over, and "No shirt" / "Shirt worn open" as the first two pieces. Same pieces as before (top `mmnone`, `mmopen`).
//  Under 18 every picture wears a tank top.
// =====================================================================================
const BPK_MEM=new Map();
const bpkCd=()=>{const P=czPiece,N={t:'none'};return{top:P('mmnone','#f8f7fb','#ffffff','#cfd4dc'),sleeve:N,collar:N,outer:N,bottom:P('shorts','#4a4763','#ffffff','#cfd4dc'),over:N,shoes:P('sneakers','#ffffff','#cfd4dc'),legs:N,x:{},a:{}}};
const bpkAdult=m=>(+(m&&m.age)||0)>=18;
// one picture: k = 'f' whole figure, 't' torso
function bpkPic(bt,m,a,k){const A={...a,gd:'m',bt};delete A.cd;const ad=bpkAdult(m),key=k+bt+(ad?'a':'y')+(m.hue||0)+JSON.stringify(A);if(BPK_MEM.has(key))return BPK_MEM.get(key);let s='';const raw=PT_RAW;
 try{PT_RAW=1;if(k=='t'&&ad)s=mmCard(bt,A,dz({...m,_x:1,ap:A}),120);
  else{const cd=bpkCd(),x={...m,_x:1,ap:{...A,cd}};s=`<svg viewBox="${k=='t'?'26 35.5 48 41':'14 -4 72 204'}" xmlns="http://www.w3.org/2000/svg">${fig(x,{pose:0,of:a.of,oh:a.oh,ex:2,cd})}</svg>`}
  s=ptImg(s,'bpkimg')}catch(e){console.error(e);s=''}finally{PT_RAW=raw}
 if(BPK_MEM.size>160)BPK_MEM.delete(BPK_MEM.keys().next().value);BPK_MEM.set(key,s);return s}
const bpkName=i=>GDR_T(MB_N[i][0],MB_N[i][1]);
// picture cards in two groups; on(i) = the code a card runs
function bpkCards(m,a,on){const cur=mbBt(a),card=i=>`<button class="bpkc ${cur==i?'on':''}" aria-pressed="${cur==i}" onclick="${on(i)}"><span class="bpkp"><span class="bpkf">${bpkPic(i,m,a,'f')}</span><span class="bpkt">${bpkPic(i,m,a,'t')}</span></span><small>${esc(bpkName(i))}</small></button>`,N=MB_N.map((_,i)=>i);
 return`<div data-notr><b>${GDR_T('Basic builds','รูปร่างพื้นฐาน')}</b><div class="bpkg">${N.filter(i=>i<MM0).map(card).join('')}</div><b>${GDR_T('Muscle types','ลักษณะกล้ามเนื้อ')}</b><div class="bpkg">${N.filter(i=>i>=MM0).map(card).join('')}</div></div>`}
// large pictures of the chosen type
const bpkBig=(m,a)=>`<div class="bpkbig" data-notr><span class="bpkf">${bpkPic(mbBt(a),m,a,'f')}</span><span class="bpkt">${bpkPic(mbBt(a),m,a,'t')}<b>${esc(bpkName(mbBt(a)))}</b></span></div>`;
// ---- Character Creator page ------------------------------------------------------------------------------------------------------
{const f=apBody;apBody=function(cat){if(cat!='body')return f.apply(this,arguments);const d=ui.draft,m=get(ui.cm);if(!d||!m||!mlIs(d))return'';
 return`<div class="c">${bpkBig(m,d)}<p class="st" data-notr>${bpkAdult(m)?GDR_T('The body shape changes every outfit. Muscle lines show where the clothes leave the skin open. To take the shirt off: Costume Studio › Tops.','รูปร่างมีผลกับทุกชุด ส่วนเส้นกล้ามเนื้อจะเห็นตรงที่ชุดเปิดผิว ถ้าอยากถอดเสื้อ ไปที่สตูดิโอชุด › เสื้อ'):GDR_T('The body shape changes every outfit. Members under 18 are shown in a tank top.','รูปร่างมีผลกับทุกชุด สมาชิกอายุต่ำกว่า 18 จะแสดงในเสื้อกล้าม')}</p>${bpkAdult(m)&&typeof pczOpen=='function'?`<button class="b s" data-notr onclick="pczOpen(${m.id});ui.czUC='u_top';render()">${GDR_T('Open Tops in the Costume Studio','เปิดหมวดเสื้อในสตูดิโอชุด')}</button>`:''}</div><div class="c">${bpkCards(m,d,i=>`apPick('bt',${i})`)}</div>`}}
// ---- profile and producer: a picture button that opens the cards ----------------------------------------------------------------------
function bpkToggle(k){ui.bpkO=ui.bpkO==k?null:k;if(ui.mod&&ui.mod.prd&&S&&S.prdc)ui.mod.h=gdrPrdEdit(S.prdc,1);render()}
gdrBtSel=function(v,on,m,k){const a=m.ap,open=ui.bpkO==k;return`<div class="bpkrow" data-notr><button class="bpkbtn" aria-expanded="${open}" onclick="bpkToggle('${k}')"><span class="bpkf">${bpkPic(mbBt(a),m,a,'f')}</span><span class="bpkt">${bpkPic(mbBt(a),m,a,'t')}</span><span class="bpkn"><small>${GDR_T('Body type','รูปร่าง')}</small><b>${esc(bpkName(mbBt(a)))}</b><i>${open?GDR_T('Close','ปิด'):GDR_T('Change','เปลี่ยน')}</i></span></button>${open?`<div class="bpkpan">${bpkCards(m,a,i=>on.replace('this.value',i))}</div>`:''}</div>`};
// ---- Costume Studio › Tops --------------------------------------------------------------------------------------------------------------
const bpkMan=()=>{try{const m=czPrevMember();return!!(m&&mlIs(ap(m))&&bpkAdult(m))}catch(e){return false}};
{const f=cztList;cztList=function(){const L=f.apply(this,arguments);try{if(bpkMan()){const u=L.find(x=>x.k=='u_top');if(u){const at=k=>u.items.find(x=>x[0]=='top'&&x[1]==k),A=[at('mmnone'),at('mmopen')].filter(Boolean);
 u.items=[...A.map(x=>[x[0],x[1],x[1]=='mmnone'?'No shirt':'Shirt worn open']),...u.items.filter(x=>!A.includes(x))]}}}catch(e){}return L}}
const BPK_KEEP=['top','sleeve','collar','outer','dr'];
function bpkShirt(){const E=ui.czE;if(!E||!E.p||(typeof czCanEdit=='function'&&!czCanEdit()))return;const p=E.p,bare=p.top&&p.top.t=='mmnone';
 if(bare){const o=E.bpk||czStarter();cz3Quiet(()=>czItem('top',o.top&&o.top.t!='none'&&o.top.t!='mmnone'?o.top.t:'tee'));BPK_KEEP.forEach(k=>{if(o[k])E.p[k]=czClone(o[k]);else if(k=='dr')delete E.p[k]});delete E.bpk}
 else{const o={};BPK_KEEP.forEach(k=>{if(p[k])o[k]=czClone(p[k])});cz3Quiet(()=>czItem('top','mmnone'));['sleeve','collar','outer','dr'].forEach(k=>{if(E.p[k])E.p[k]={t:'none'}});E.bpk=o}
 E.dirty=1;E.cat='top';E.sel='top';render()}
{const f=cztItemsHtml;cztItemsHtml=function(E){const h=f.apply(this,arguments);try{if(!E||!E.p||cztCur(E,cztList())!='u_top'||!bpkMan())return h;const bare=E.p.top&&E.p.top.t=='mmnone'&&!(E.p.dr&&E.p.dr.t&&E.p.dr.t!='none');
 return`<div class="bpkoff" data-notr><button class="b ${bare?'':'p'}" onclick="bpkShirt()">${bare?GDR_T('Put the shirt back on','ใส่เสื้อกลับ'):GDR_T('Take the shirt off','ถอดเสื้อ')}</button><small>${bare?GDR_T('No shirt is worn. A jacket can still be added.','ตอนนี้ไม่ได้ใส่เสื้อ ใส่แจ็กเก็ตทับได้'):GDR_T('Also takes off sleeves, collar, jacket and dress.','ถอดแขนเสื้อ ปก แจ็กเก็ต และเดรสออกด้วย')}</small></div>`+h}catch(e){console.error(e)}return h}}
try{Object.assign(I18N_TH,{'No shirt':'ถอดเสื้อ','Shirt worn open':'เสื้อเปิดอก'})}catch(e){}
