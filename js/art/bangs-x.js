// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Bangs collection 2 (open & partial forehead, idol, elegant)
// -------------------------------------------------------------------------------------
//  New bangs added AFTER every existing style (old numbers, designs and saves unchanged). Each style is a hand-made
//  fringe edge in the same soft-silhouette format as the existing bangs (right temple -> left temple, 't' = a hanging
//  tip, other points = where the hair line rises). Most of the collection shows the forehead: centre parts, side parts,
//  curtain bangs, swept-back and tucked styles; the rest are partial-forehead, cute idol and elegant styles.
//  Hair colour, gradient, shading, ahoge and side locks work exactly as with the existing bangs.
//  Arrangement: styles of one family (soft / long) can be switched between open forehead, centre part, left / right
//  side part, curtain, partial opening and traditional bangs — each is a different design (same family length/feel).
// =====================================================================================
const BXT=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
// symmetric edge from the right half (temple -> centre); the left half is its mirror image
const bxSym=R=>[...R,...R.slice().reverse().map(([x,y,t])=>t?[100-x,y,t]:[100-x,y])];
const bxT=(x,y)=>[x,y,'t'];
const BX_LIST=[];
const bxAdd=(n,th,g,e,o={})=>BX_LIST.push({n,th,g,e,...o});
// ===== Open forehead ===========================================================================
const BXG1='Open forehead · new',BXG2='Partial forehead · new',BXG3='Cute idol bangs · new',BXG4='Elegant bangs · new';
bxAdd('Full forehead, middle part','หน้าผากเต็ม แสกกลาง',BXG1,bxSym([bxT(85,68),[81.6,46],bxT(78.6,58),[77,47],bxT(74.6,50),[72.4,36],[66,27.6],[58,23.4],[51.4,22]]),{part:1,fam:'s',arr:'open'});
bxAdd('Center part, swept to both sides','แสกกลาง ปัดสองข้าง',BXG1,bxSym([bxT(85,68),[81.4,46],bxT(77.6,60),[75.4,48],bxT(73,52),[70,37],[63,28],[56,24],[51.4,23]]),{part:1,fam:'s',arr:'center'});
bxAdd('Deep side part','แสกข้างลึก',BXG1,[bxT(85,66),[81,44],[76,32],[69,26.4],[64.6,24],[57,28],[47,33.4],[39,38.4],bxT(30,45),[24.6,36],[19,44],bxT(15,66)],{ax:64,fam:'s',arr:'left'});
bxAdd('Side-swept away from the forehead','ปัดข้างเปิดหน้าผาก',BXG1,[bxT(85,66),[81,44],[76,31],[68,25],[62,22.6],[54,24.4],[44,27],[36,30.4],bxT(26.6,40),[22.6,34],[19,44],bxT(15,66)],{ax:62});
bxAdd('Soft curtain bangs, wide opening','ม่านนุ่ม เปิดกว้าง',BXG1,bxSym([bxT(85,68),[81,46],bxT(73.4,52),[67,36],[58.6,27],[51.4,22.4]]),{part:1,fam:'s',arr:'curtain'});
bxAdd('Long curtain bangs','ม่านยาว',BXG1,bxSym([bxT(85,70),[81,46],bxT(72.4,61),[66,40],[57.6,29],[51.4,22.6]]),{part:1,fam:'l',arr:'curtain'});
bxAdd('Wispy curtain bangs','ม่านบางพลิ้ว',BXG1,bxSym([bxT(85,68),[81,46],bxT(76.4,58),[74,46],bxT(70.4,52.6),[66.4,38],bxT(63,43),[58.4,29],[51.4,23]]),{part:1});
bxAdd('Korean open forehead (C-curl)','เปิดหน้าผากแบบเกาหลี ลอนซี',BXG1,bxSym([bxT(85,68),[81,46],bxT(73.6,55.6),[70.6,50.6],[65,35],[57.4,26.4],[51.3,22.6]]),{part:1});
bxAdd('Idol swept-back bangs','เสยหลังสไตล์ไอดอล',BXG1,bxSym([bxT(85,66),[81.4,45],bxT(79.4,55),[77.4,38],[71,27],[62,22],[55,20.6],[51,20.4]]),{ax:50,slick:1,fam:'l',arr:'open'});
bxAdd('Voluminous side sweep','ปัดข้างพองฟู',BXG1,[bxT(85,68),[82,48],bxT(78.4,56.4),[72,40],[62,31.6],[50,27],[42,24.8],[36.4,24],[30,27],[24.4,33],[19,44],bxT(15,66)],{ax:37});
bxAdd('Asymmetrical open forehead','เปิดหน้าผากไม่สมมาตร',BXG1,[bxT(85,66),[81,44],[76,31],[68,25],[58,22],[50.6,21.6],[44,24.4],bxT(33.4,46),[27.6,36],[19,44],bxT(15,66)],{ax:51});
bxAdd('Slicked-back front hair','เสยเรียบไปด้านหลัง',BXG1,bxSym([bxT(84,62),[80.4,42],[75.4,30],[66.6,24],[56.6,21.4],[50.6,21]]),{ax:50,slick:1});
bxAdd('Tucked behind one ear','ทัดหูข้างเดียว',BXG1,[bxT(86,53),[83,42],[79,35],bxT(75.6,43),[73,33],[65,25.6],[57,22.6],[51.2,22],[48.8,22],[42,25],[35,32],bxT(27.4,56),[24,40],[19,44],bxT(15,66)],{part:1});
bxAdd('Tucked behind both ears','ทัดหูสองข้าง',BXG1,bxSym([bxT(86,53),[83,42],[79,35],bxT(75.6,43),[73,33],[65,25.6],[57,22.6],[51.2,22]]),{part:1});
bxAdd('Soft diagonal fringe','หน้าม้าเฉียงนุ่ม',BXG1,[bxT(85,66),[81,44],[76,31],[68,25],[63,23.4],[56,27],bxT(50,33),[47,29],bxT(40,37.6),[36,32],bxT(29,42.6),[25,35],[19,44],bxT(15,66)],{ax:63});
bxAdd('Slightly parted bangs, wide centre','หน้าม้าแหวกกลางกว้าง',BXG1,bxSym([bxT(85,66),[81,44],bxT(76,50),[72,38],bxT(67,46.4),[63,32],bxT(59,38),[55,26],[51,23]]),{part:1,fam:'s',arr:'partial'});
bxAdd('Long side-part, open','แสกข้างยาว เปิดหน้าผาก',BXG1,[bxT(85,70),[81,46],[76,33],[69,27],[65,24.6],[58,30],[49,37],[41,44],bxT(32,58),[26,42],[19,44],bxT(15,68)],{ax:65,fam:'l',arr:'left'});
bxAdd('Long centre part','แสกกลางผมยาว',BXG1,bxSym([bxT(85,70),[81,46],bxT(77,64),[74,40],[66,29],[58,24],[51.2,22]]),{part:1,fam:'l',arr:'center'});
// ===== Partial forehead ==========================================================================
bxAdd('Airy see-through bangs','หน้าม้าซีทรูโปร่ง',BXG2,bxSym([bxT(85,64),[81,44],bxT(77,50),[74,32],bxT(71,46),[67,29],bxT(63,45),[59,27],bxT(55,44),[51,25]]),{});
bxAdd('Split bangs, forehead gap','หน้าม้าแยก เห็นหน้าผาก',BXG2,bxSym([bxT(85,66),[81,44],bxT(75,52),[70,36],bxT(64,49),[59.4,34],bxT(56,45),[52.4,24]]),{part:1});
bxAdd('Long parted bangs','หน้าม้ายาวแหวก',BXG2,bxSym([bxT(85,68),[81,46],bxT(73,62),[67,40],bxT(61,56),[56,30],[51.3,23]]),{part:1,fam:'l',arr:'partial'});
bxAdd('Side-parted wispy fringe','หน้าม้าบางแสกข้าง',BXG2,[bxT(85,66),[81,44],bxT(77,50),[74,34],[69,27],[64,24],[58,30],bxT(54,44),[51,32],bxT(46,47),[43,34],bxT(38,48),[35,35],bxT(30,49),[27,38],[20,44],bxT(15,66)],{ax:64});
bxAdd('Uneven parted bangs','หน้าม้าแหวกไม่เท่ากัน',BXG2,[bxT(85,66),[81,44],bxT(76,53),[72,38],bxT(68,44),[64,30],bxT(60,40),[56,27],[50.4,23],[46,30],bxT(42,49),[38,34],bxT(33,52),[29,38],[20,44],bxT(15,66)],{part:1});
bxAdd('Soft curved fringe, open centre','หน้าม้าโค้งนุ่ม กลางเปิด',BXG2,bxSym([bxT(85,66),[81,44],bxT(76,54),[72,40],bxT(67,49),[63,36],bxT(58.4,42),[54.4,30],bxT(51.4,34.6)]),{});
bxAdd('Feathered side bangs','หน้าม้าข้างเฟเธอร์',BXG2,bxSym([bxT(85,66),[81,44],bxT(78,56),[75,44],bxT(72,52),[68,36],bxT(64,42),[60,28],[55,24.6],[50.8,23.4]]),{part:1});
bxAdd('Long face-framing bangs','หน้าม้ายาวกรอบหน้า',BXG2,bxSym([bxT(85,72),[81,46],bxT(76,72),[71,38],[63,28],[56,23.6],[51.2,22]]),{part:1});
bxAdd('Asymmetrical fringe','หน้าม้าไม่สมมาตร',BXG2,[bxT(85,66),[81,44],[76,31],[69,26],[63,23.6],[59,31],bxT(55,46),[51,34],bxT(46,50),[42,36],bxT(37,52),[33,38],bxT(28,54),[24,40],[20,44],bxT(15,66)],{ax:62});
bxAdd('Loose bangs, irregular openings','หน้าม้าหลวม ช่องไม่เป็นระเบียบ',BXG2,[bxT(85,66),[81,44],bxT(77,52),[74,30],bxT(70,40),[67,34],bxT(63,48),[59,26],[54,24.4],bxT(50,44),[47,30],bxT(42,47),[38,26],[34,28],bxT(29,49),[25,36],[20,44],bxT(15,66)],{});
// ===== Cute idol ==================================================================================
bxAdd('Rounded idol bangs','หน้าม้าไอดอลทรงกลม',BXG3,bxSym([bxT(85,66),[81,44],bxT(77,51),[73,40],bxT(68,48.4),[64,38],bxT(59,46),[55,37],bxT(51.2,44.6)]),{fam:'s',arr:'trad'});
bxAdd('Soft fluffy bangs, open centre','หน้าม้าฟูนุ่ม กลางเปิด',BXG3,bxSym([bxT(85,66),[80,42],bxT(74,51),[68,35],bxT(62,47),[57,31],[51.4,26.6]]),{});
bxAdd('Light see-through idol bangs','หน้าม้าซีทรูไอดอลบางเบา',BXG3,bxSym([bxT(85,64),[81,44],bxT(77.4,49),[75,36],bxT(72.4,47),[69.6,35],bxT(66.6,46.4),[63.6,34],bxT(60.6,46),[57.6,33.6],bxT(54.6,45.6),[51,34]]),{});
bxAdd('Slightly curved bangs','หน้าม้าโค้งเล็กน้อย',BXG3,bxSym([bxT(85,66),[81,44],bxT(76,50),[71,42],bxT(66,48),[61,41],bxT(56,47.4),[51,41]]),{});
bxAdd('Side-swept cute bangs','หน้าม้าปัดข้างน่ารัก',BXG3,[bxT(85,66),[81,44],bxT(78,50),[75,40],bxT(72,48),[68,36],bxT(64,47),[60,33],bxT(55,46),[50,31],bxT(45,44),[40,30],bxT(35,41),[30,30],bxT(26,38),[22,36],[19,44],bxT(15,66)],{ax:62});
bxAdd('Short airy bangs','หน้าม้าสั้นโปร่ง',BXG3,bxSym([bxT(85,62),[81,42],bxT(77,40),[73,30],bxT(69,37.4),[65,28],bxT(61,37),[57,27],bxT(53.4,36),[51,28]]),{});
bxAdd('Wispy uneven bangs','หน้าม้าบางไม่เท่ากัน',BXG3,[bxT(85,64),[81,44],bxT(78,52),[75,40],bxT(72,46),[69,36],bxT(66,50),[63,38],bxT(60,44),[57,34],bxT(54,49),[51,36],bxT(48,45),[45,34],bxT(42,50),[39,37],bxT(36,44),[33,35],bxT(30,51),[27,40],bxT(24,47),[20,44],bxT(15,64)],{});
bxAdd('Split idol bangs','หน้าม้าไอดอลแยกกลาง',BXG3,bxSym([bxT(85,66),[81,44],bxT(76,52),[72,40],bxT(67,49),[63,38],bxT(58,47),[54,33],[51,27]]),{part:1});
bxAdd('Layered idol fringe','หน้าม้าไอดอลซอยชั้น',BXG3,bxSym([bxT(85,66),[81,44],bxT(77,54),[74,44],bxT(71,48),[68,38],bxT(64,52),[61,42],bxT(57,46),[54,37],bxT(51.2,50)]),{});
bxAdd('Korean-Japanese soft curtain','ม่านนุ่มเกาหลี-ญี่ปุ่น',BXG3,bxSym([bxT(85,66),[81,44],bxT(75,55),[70,40],bxT(65,49),[61,36],bxT(57.4,41),[54,30],[51.2,27]]),{part:1});
// ===== Mature & elegant ===========================================================================
bxAdd('Deep side-swept fringe','หน้าม้าปัดข้างลึก',BXG4,[bxT(85,64),[81,42],[76,30],[69,25.4],[65,23.6],[60,28],bxT(56,36),[53,31],[46,37],[39,43],bxT(30,56),[25,42],[19,44],bxT(15,66)],{ax:65});
bxAdd('Long elegant curtain','ม่านยาวสง่า',BXG4,bxSym([bxT(85,72),[81,48],bxT(74.6,66),[69,46],[63,33],[56.4,25.6],[51.3,22.2]]),{part:1});
bxAdd('Swept-back with volume','เสยหลังพองฟู',BXG4,bxSym([bxT(85,70),[81.6,48],bxT(78,62),[76,44],[73,32],[66,25],[58,22],[51,21.6]]),{ax:50,slick:1});
bxAdd('Voluminous side part','แสกข้างพองฟูสง่า',BXG4,[bxT(85,68),[82,48],bxT(79,58),[75,42],[71,32],[66.4,26],[64.4,23.4],[58,26],[48,30],[39,35],bxT(31,46),[26,38],[19,44],bxT(15,68)],{ax:64});
bxAdd('Face-framing layers','เลเยอร์กรอบหน้า',BXG4,bxSym([bxT(85,72),[81,46],bxT(77,68),[74,44],bxT(70,56),[66,36],[59,27],[51.3,22.4]]),{part:1});
bxAdd('Long diagonal fringe','หน้าม้าเฉียงยาว',BXG4,[bxT(85,66),[81,44],[76,31],[69,26],[64,24],[57,29],[48,36],[40,43.6],bxT(31,54),[27,44],bxT(23,60),[20,44],bxT(15,66)],{ax:64});
bxAdd('Softly tucked front hair','ผมหน้าทัดหูนุ่มๆ',BXG4,[bxT(86,54),[82.6,40],[76,30],[68,25],[60,22.6],[54,22],[46,25],[37,31],bxT(28,58),[24,40],[19,44],bxT(15,66)],{ax:55});
bxAdd('Elegant middle part','แสกกลางสง่า',BXG4,bxSym([bxT(85,70),[81,46],bxT(77.6,62),[74.6,38],[67,27.6],[58.6,23.2],[51.2,21.8]]),{part:1});
bxAdd('Long traditional bangs','หน้าม้ายาวแบบดั้งเดิม',BXG4,bxSym([bxT(85,68),[81,46],bxT(76,56),[72,46.6],bxT(67,55),[62,46],bxT(57,54.6),[52,46],bxT(51.2,54)]),{fam:'l',arr:'trad'});
// ---- register after every existing bangs style ---------------------------------------------------------
const BX0=BANGS.length;
BX_LIST.forEach(x=>{BANGS.push({e:x.e,part:x.part?1:0,ax:x.ax??50,flip:x.flip?1:0,bx:x});FTN.push(x.n)});
// right side part = the left side part drawn mirrored (part on the idol's right)
['s','l'].forEach(fam=>{const i=BX_LIST.findIndex(x=>x.fam==fam&&x.arr=='left');if(i<0)return;const x=BX_LIST[i],r={...x,n:x.n.replace(/$/,' (right)'),th:x.th+' (ขวา)',arr:'right',flip:1};BX_LIST.push(r);BANGS.push({e:x.e,part:0,ax:x.ax??50,flip:1,bx:r});FTN.push(r.n)});
try{Object.assign(I18N_TH,Object.fromEntries(BX_LIST.map(x=>[x.n,x.th])),{[BXG1]:'เปิดหน้าผาก · ใหม่',[BXG2]:'เห็นหน้าผากบางส่วน · ใหม่',[BXG3]:'หน้าม้าไอดอลน่ารัก · ใหม่',[BXG4]:'หน้าม้าสง่า · ใหม่'})}catch(e){}
const bxIdx=x=>BX0+BX_LIST.indexOf(x);
// ---- arrangement options (families) -----------------------------------------------------------------------
const BX_ARR=[['open','Full open forehead','เปิดหน้าผากเต็ม'],['center','Center part','แสกกลาง'],['left','Left side part','แสกซ้าย'],['right','Right side part','แสกขวา'],['curtain','Curtain bangs','หน้าม้าม่าน'],['partial','Partial opening','เปิดบางส่วน'],['trad','Traditional bangs','หน้าม้าแบบดั้งเดิม']];
function bxArrHtml(d){const F=BANGS[d&&d.ft],x=F&&F.bx;if(!x||!x.fam)return'';const fam=BX_LIST.filter(z=>z.fam==x.fam);
 return`<div class="c hxopt"><b>${BXT('Front-hair arrangement','การจัดผมด้านหน้า')}</b><div class="row">${BX_ARR.map(([k,en,th])=>{const z=fam.find(q=>q.arr==k);return z?`<button class="b s ${z===x?'p':''}" onclick="apPick('ft',${bxIdx(z)})">${BXT(en,th)}</button>`:''}).join('')}</div><p class="st">${BXT("Left / right are the idol's own left and right.",'ซ้าย/ขวา คือซ้ายขวาของตัวไอดอลเอง')}</p></div>`}
// ---- picker: existing grid unchanged, new styles grouped below it ------------------------------------------------
function bxGrid(){const d=ui.draft,cur=d.ft,gs=[BXG1,BXG2,BXG3,BXG4];
 return gs.map(g=>`<h4 class="bhg">${BXT(g,I18N_TH[g]||g)}</h4><div class="th apth">${BX_LIST.filter(x=>x.g==g).map(x=>{const i=bxIdx(x);return`<button class="tb ${cur===i?'on':''}" onclick="apPick('ft',${i})">${pt(apPM({ft:i}),64,0,'8 -4 84 78')}<small>${BXT(x.n,x.th)}</small></button>`}).join('')}</div>`).join('')}
{const f=apBody;apBody=function(cat){if(cat!='bangs')return f.apply(this,arguments);
 try{const d=ui.draft;return`<div class="c"><b>Bangs / Front Hair</b><p class="st">Chosen independently of the back hair.</p>${bxArrHtml(d)}${apGrid('ft',FTN.slice(0,BX0),'8 -4 84 78')}${bxGrid()}</div>`}catch(e){console.error(e);return f.apply(this,arguments)}}}
// ---- drawing for the new styles: smooth hairline between tips, shading kept inside the hair ------------------------
//  Runs of rising points (no tip) form one smooth hairline curve instead of the scalloped clump edge, and the strand
//  lines / tip shading / crown shine are clipped to the fringe, so an open forehead stays clean skin.
// crSeg over 4 points gives 3 segments; keep only the middle one (P -> Q) with neighbour-aware tangents
function bxMid(p0,P,Q,p3){const c1=[P[0]+(Q[0]-p0[0])/6,P[1]+(Q[1]-p0[1])/6],c2=[Q[0]-(p3[0]-P[0])/6,Q[1]-(p3[1]-P[1])/6];return`C${N2(c1[0])} ${N2(c1[1])} ${N2(c2[0])} ${N2(c2[1])} ${N2(Q[0])} ${N2(Q[1])}`}
function bxEdge2(e){let d='';for(let i=1;i<e.length;i++){const P=e[i-1],Q=e[i];if(P[2]=='t'||Q[2]=='t'){d+=clumpEdge([P,Q]);continue}
  const p0=e[i-2]&&e[i-2][2]!='t'?e[i-2]:P,p3=e[i+1]&&e[i+1][2]!='t'?e[i+1]:Q;d+=bxMid(p0,P,Q,p3)}return d}
{const f=bangD;bangD=F=>F&&F.bx?CROWN+bxEdge2(F.e)+'C13.6 60 12.6 54 12.4 46C11.4 21 27 6.6 50 6.6Z':f(F)}
// hair-lock rendering for the new styles: locks radiate from the parting over the skull to the fringe edge; each lock
// has a tapered division line, a soft light edge and a shine streak (together they form the angel ring), the hairline
// gets a soft inner shadow and the parting a clear line. Everything is clipped to the hair.
function bxCub(a,b,c,d,t){const u=1-t;return[u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]}
function bxTargets(F){const e=F.e,out=[];for(let i=0;i<e.length;i++){const P=e[i];if(P[1]>=19)out.push([P[0],P[1],P[2]=='t']);const Q=e[i+1];if(!Q)continue;const d=Math.hypot(Q[0]-P[0],Q[1]-P[1]),k=Math.floor(d/6.5);for(let j=1;j<=k;j++){const t=j/(k+1);out.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t,0])}}return out.filter(([x,y])=>x>13&&x<87&&y>=19)}
function bxLockCurve(F,x,y){const px=F.ax??50,slick=F.bx&&F.bx.slick,d=x>=px?1:-1,rx=slick?50+(x-50)*.5:px+d*1.1,ry=bgTopY(rx)+2.6,r=[rx,ry],
  c1=slick?[rx+(x-rx)*.2,ry+(y-ry)*.3]:[rx+d*Math.abs(x-px)*.55,ry+1.2],c2=[x+d*(y>40?1.8:.8),y-(y-ry)*.42],q=[x,y];return t=>bxCub(r,c1,c2,q,t)}
function bxTaper(C,t0,t1,w,n=8){const P=[];for(let i=0;i<=n;i++)P.push(C(t0+(t1-t0)*i/n));const S=limbPts(P,t=>w*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,t))),.7)+.05,12);return limbPath(S,0,1,0,.9)}
{const f=bgSoftBangs;bgSoftBangs=function(F,a,D,id,hb){if(!F||!F.bx)return f.apply(this,arguments);
 const hl=mixc(hb[2],'#22121e',.4),hlite=mixc(hb[1],'#ffffff',.6),dk=mixc(hb[2],'#1a0d18',.25),HF=`url(#${id}hf)`,hs=`stroke="${hl}" stroke-width=".7" stroke-linejoin="round"`,bd=bangD(F),cid=id+'bxc';
 const T=bxTargets(F),C=T.map(([x,y])=>bxLockCurve(F,x,y)),px=F.ax??50;
 let s=sxSoft(a,id,hb)+`<clipPath id="${cid}"><path d="${bd}"/></clipPath><path d="${bd}" fill="${HF}" ${hs}/><g clip-path="url(#${cid})">`;
 // soft shadow along the fringe edge and the hairline (depth where the hair lifts off the forehead)
 s+=`<path d="M85 66${bxEdge2(F.e)}" fill="none" stroke="${dk}" stroke-width="3.6" opacity=".2" stroke-linejoin="round"/>`;
 // broad soft shine band following the skull
 s+=`<path d="M19 30Q24 14 50 12.4Q76 14 81 30" fill="none" stroke="${hlite}" stroke-width="4.2" opacity=".14" stroke-linecap="round"/>`;
 // lock divisions + their light edges
 s+=`<g fill="${hl}" opacity=".5">${C.map(c=>`<path d="${bxTaper(c,.06,.9,.36)}"/>`).join('')}</g>`;
 s+=`<g fill="${hlite}" opacity=".26">${C.map((c,i)=>{const d=T[i][0]>=px?-1:1;return`<path d="${bxTaper(t=>{const q=c(t);return[q[0]+d*1.05,q[1]]},.12,.58,.32)}"/>`}).join('')}</g>`;
 // shine streaks between neighbouring lock lines (the angel ring)
 const mids=[];for(let i=0;i<T.length-1;i++){if(Math.abs(T[i][0]-T[i+1][0])>16)continue;mids.push(bxLockCurve(F,(T[i][0]+T[i+1][0])/2,(T[i][1]+T[i+1][1])/2))}
 s+=`<g fill="${hlite}" opacity=".55">${mids.map((c,i)=>`<path d="${bxTaper(c,.2+(i%3)*.03,.4+(i%2)*.05,.62)}"/>`).join('')}</g>`;
 // darker inner tips of hanging locks
 s+=`<g fill="${mixc(hb[1],hb[2],.4)}" opacity=".4">${F.e.filter(p=>p[2]=='t'&&p[0]>18&&p[0]<82).map(([x,y])=>`<path d="M${N2(x-2.4)} ${N2(y-10)}Q${N2(x)} ${N2(y-3)} ${N2(x)} ${N2(y-.6)}Q${N2(x+.6)} ${N2(y-4)} ${N2(x+2.4)} ${N2(y-10)}Z"/>`).join('')}</g>`;
 // parting line
 if(F.part||px!=50){const top=bgTopY(px)+1.4,bot=F.part?bgCapY(px)+.6:top+9;s+=`<path d="M${N2(px)} ${N2(top)}Q${N2(px+.3)} ${N2((top+bot)/2)} ${N2(px)} ${N2(bot)}" fill="none" stroke="${dk}" stroke-width=".7" opacity=".55" stroke-linecap="round"/>`}
 s+=`</g>`;
 const ahk=a.ah!=null?a.ah:D.ahoge;if(ahk)s+=bgAhogeSvg(ahk,F,{HU:HF,HD:HF,hl,hlite},id);
 return F.flip?mir(s):s}}
// softer forehead shadow under the new fringes (the hair sits close to the forehead: no wide offset band)
{const f=headParts;headParts=function(){const r=f.apply(this,arguments);try{const F=r&&r.a&&BANGS[r.a.ft];if(F&&F.bx&&r.face)r.face=r.face.replace(/transform="translate\(0 2\.4\)([^"]*)" fill="([^"]+)" opacity="\.9"/,'transform="translate(0 1.2)$1" fill="$2" opacity=".5"')}catch(e){}return r}}
