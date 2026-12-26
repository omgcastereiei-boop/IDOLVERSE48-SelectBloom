// =====================================================================================
//  More poses (80) and facial expressions (52)
// -------------------------------------------------------------------------------------
//  Pose ids 100-195 (the 16 original poses keep their ids, so saved covers and costume previews are unchanged).
//  A pose is written in figure units (0..100 x 0..200, hips at y 80, standing feet at y 174) as the picture looks:
//    L / R   arm on the left / right side of the picture: {e:elbow, h:hand} or {e, f:hand in head units (0..100 x 0..120)}
//            or [upper angle, forearm angle] (0 = down, + = to the right)
//    legs    0..5 (legJ) or [[knee,ankle],[knee,ankle]]          front: legs drawn before the clothes ('B', 'L', 'R')
//    rot     lean of the whole body (degrees, + = to the right)  tilt: angle of the head in the picture
//    turn    -1..1 three-quarter turn to the left / right        behind: arms behind the body
//    gL / gR what the hand does                                  mic: hand holding the microphone, ex: expression that suits it
//  Faces: ids 12-63 in EXS (0-11 are the original ones).
// =====================================================================================
const PSX={},PSX_CAT=[['base','Original','ท่าเดิม'],['stand','Standing','ท่ายืน'],['soft','Gentle','ท่านุ่มนวล'],['move','Side & dance','หันข้างและเต้น'],['sit','Sitting & kneeling','นั่งและคุกเข่า'],['lie','Lying down','ท่านอน']];
let PS_CUR=null;
const psAdd=(id,cat,en,th,o)=>{PSX[id]={id,cat,en,th,legs:0,...o}};
const psMx=p=>p&&[100-p[0],p[1]];
const psMirArm=a=>!a?a:Array.isArray(a)?a.map(v=>-v):{...a,e:psMx(a.e),h:psMx(a.h),f:psMx(a.f)};
function psMir(o){const r={...o};r.L=psMirArm(o.R);r.R=psMirArm(o.L);r.gL=o.gR;r.gR=o.gL;if(Array.isArray(o.legs))r.legs=[o.legs[1].map(psMx),o.legs[0].map(psMx)];if(o.hips)r.hips=[psMx(o.hips[1]),psMx(o.hips[0])];
 ['rot','tilt','turn','body'].forEach(k=>{if(o[k])r[k]=-o[k]});const sw=v=>v=='L'?'R':v=='R'?'L':v;r.front=sw(o.front);r.behind=sw(o.behind);r.top=sw(o.top);if(o.mic)r.mic=[sw(o.mic[0]),-o.mic[1]];if(o.dx)r.dx=-o.dx;return r}
{const rL=[-9,-4],rR=[9,4],oL=[-30,-20],oR=[30,20],hipL={e:[25,64],h:[39.5,73]},hipR={e:[75,64],h:[60.5,73]},heart={L:{e:[29,67],h:[46.6,59]},R:{e:[71,67],h:[53.4,59]},gL:'none',gR:'heart2'},A=psAdd;
 // ---- sheet 1: side, dance -------------------------------------------------------------------------------------------------
 const two=(id,cat,en,th,o)=>{A(id,cat,en+' (left)',th+'ซ้าย',o);A(id+1,cat,en+' (right)',th+'ขวา',psMir(o))};
 const sideLegs=[[[47,127],[46.4,174]],[[52,127],[52.4,174]]];
 two(100,'move','Side view','หันข้าง',{turn:-1,L:[-2,-6],R:[2,-2],behind:'L',hips:[[47.6,80],[52,80]],legs:sideLegs});
 two(102,'move','Walking','ก้าวเดิน',{turn:-1,L:[-34,-40],R:[26,14],behind:'L',hips:[[48,80],[52,80]],legs:[[[39,125],[27,169]],[[59,124],[74,164]]]});
 two(104,'move','Waving hand','โบกมือข้าง',{L:{e:[22,59],h:[19,40]},gL:'palm',R:[18,14],gR:'relax',ex:13});
 two(106,'move','Pointing aside','ชี้มือด้าน',{L:[-84,-88],gL:'point',R:hipR,tilt:-3,ex:21});
 two(108,'move','Hip pose','โพสสะโพก',{L:[-34,-22],gL:'relax',R:hipR,legs:1,tilt:-3,ex:22});
 two(110,'move','Knee-up dance','เต้นยกเข่า',{L:{e:[23,59],h:[20,41]},gL:'fist',R:[58,64],gR:'relax',legs:[[[27,95],[33,136]],[[54,127],[53,174]]],front:'L',ex:15});
 two(112,'move','Singing to the side','ร้องเพลงหัน',{turn:-1,L:{e:[30,66],h:[33,46]},R:{e:[56,68],h:[35,49]},mic:['L',24],hips:[[47.6,80],[52,80]],legs:sideLegs,ex:63});
 two(114,'move','Kneeling to the side','คุกเข่าหัน',{turn:-.55,L:{e:[28,66],h:[25,86]},R:hipR,legs:[[[23,92],[23,131]],[[57,125],[86,130]]],front:'L',ex:14});
 // ---- sheet 2: lying ---------------------------------------------------------------------------------------------------------
 const prone={rot:-64,tilt:-8,legs:[[[86,93],[99,55]],[[88,90],[90,53]]]};
 A(120,'lie','On the tummy, feet up','นอนคว่ำเตะขา',{...prone,L:{e:[3,86],f:[22,86]},gL:'cheek',R:{e:[34,84],h:[12,93]},ex:13});
 A(121,'lie','Lying back, peace sign','นอนหงายชูสองนิ้ว',{rot:52,tilt:10,L:{e:[56,38],h:[58,18]},gL:'peace',R:{e:[104,60],f:[88,70]},legs:[[[22,76],[4,111]],[[14,104],[-20,122]]],ex:15});
 const side={rot:62,tilt:8,L:{e:[60,62],h:[44,72]},R:{e:[93,95],h:[72,97]},legs:[[[12,87],[-28,92]],[[12,93],[-30,97]]]};
 A(122,'lie','Side-lying on the elbow (left)','นอนตะแคงเท้าศอกซ้าย',{...side,ex:14});A(123,'lie','Side-lying on the elbow (right)','นอนตะแคงเท้าศอกขวา',{...psMir(side),ex:14});
 const curl={rot:-28,tilt:-34,L:{e:[13,72],f:[24,92]},R:{e:[40,70],f:[36,98]},gL:'cheek',legs:[[[17,95],[41,128]],[[22,89],[49,124]]],front:'B',ex:29};
 A(124,'lie','Curled up asleep (left)','นอนคุดคู้ตะแคงซ้าย',curl);A(125,'lie','Curled up asleep (right)','นอนคุดคู้ตะแคงขวา',psMir(curl));
 A(126,'lie','Starfish','นอนแผ่แขนกางขา',{L:[-72,-76],R:[72,76],gL:'palm',gR:'palm',legs:[[[33,123],[18,165]],[[67,123],[82,165]]],ex:28});
 A(127,'lie','Asleep on the hands','นอนหลับหนุนมือ',{rot:-50,tilt:-46,L:{e:[2,74],f:[22,90]},gL:'cheek',R:{e:[32,76],f:[34,98]},legs:[[[52,116],[84,132]],[[60,112],[92,124]]],ex:29});
 A(128,'lie','On the tummy, chin on hands, wink','นอนคว่ำเท้าคางขยิบตา',{...prone,L:{e:[2,86],f:[20,86]},gL:'cheek',R:{e:[34,82],f:[80,86]},gR:'cheek',ex:17});
 A(129,'lie','Big stretch','นอนบิดขี้เกียจ',{rot:28,tilt:20,L:[172,150],R:[146,158],gL:'fist',gR:'fist',legs:[[[27,120],[6,160]],[[34,124],[18,167]]],ex:28});
 A(130,'lie','On the tummy, blowing a kiss','นอนคว่ำส่งจูบ',{...prone,L:{e:[0,84],f:[28,102]},gL:'kissm',R:{e:[34,84],h:[10,94]},ex:62});
 A(131,'lie','Lying down, singing','นอนถือไมค์ร้องเพลง',{rot:-42,tilt:-8,L:{e:[8,88],h:[24,99]},R:{e:[52,64],h:[38,52]},mic:['R',-62],legs:[[[86,95],[122,104]],[[76,66],[88,101]]],ex:49});
 A(132,'lie','On the back, legs up','นอนหงายยกขาขึ้นฟ้า',{rot:100,tilt:78,L:[176,184],R:[164,172],gL:'palm',gR:'palm',legs:[[[33,43],[4,24]],[[26,52],[-10,56]]],front:'B',ex:28});
 A(133,'lie','Lying straight, hand heart','นอนหงายทำมือหัวใจ',{...heart,ex:14});
 const prop={rot:-62,tilt:-16,L:{e:[2,93],f:[16,78]},gL:'cheek',R:{e:[46,66],h:[41,90]},legs:[[[88,89],[127,95]],[[86,94],[125,100]]],ex:44};
 A(134,'lie','Side-lying, head tilted (left)','นอนตะแคงซ้ายเอียงคอ',prop);A(135,'lie','Side-lying, head tilted (right)','นอนตะแคงขวาเอียงคอ',psMir(prop));
 // ---- sheet 3: sitting and kneeling --------------------------------------------------------------------------------------------
 const knees=[[[43.5,127],[35.5,121]],[[56.5,127],[64.5,121]]],hug={rot:6,L:{e:[25,70],h:[41,92]},R:{e:[69,72],h:[36,88]},top:'R',legs:[[[30,68],[25,112]],[[41,67],[37,115]]],front:'B'};
 A(140,'sit','On one knee','คุกเข่าชันเข่าข้างเดียว',{L:rL,R:{e:[73,65],h:[63,86]},legs:[[[43.5,127],[33,121]],[[62,92],[63,123]]],front:'R'});
 A(141,'sit','Sitting politely to the side','นั่งพับเพียบ',{L:{e:[31,68],h:[47,90]},R:{e:[67,68],h:[53,90]},gL:'none',gR:'clasp',legs:[[[36,112],[62,122]],[[48,115],[74,121]]],ex:14});
 A(142,'sit','Cross-legged','นั่งขัดสมาธิ',{L:{e:[25,68],h:[21,86]},R:{e:[75,68],h:[79,86]},legs:[[[21,94],[58,107]],[[79,94],[42,107]]],front:'B',ex:28});
 A(143,'sit','Hugging the knees','นั่งกอดเข่า',{...hug,ex:14});
 A(144,'sit','Leaning back, waving','นั่งเท้าแขนโบกมือ',{rot:-14,tilt:-4,L:{e:[17,72],h:[10,94]},R:{e:[68,60],h:[74,42]},gR:'palm',legs:[[[84,94],[117,106]],[[77,72],[106,101]]],front:'R',ex:13});
 A(145,'sit','Street squat','นั่งยอง ๆ สตรีท',{rot:4,L:{e:[27,68],h:[34,89]},R:{e:[66,72],h:[45,90]},gL:'relax',gR:'relax',legs:[[[34,79],[33,117]],[[53,80],[51,119]]],front:'B',ex:22});
 A(146,'sit','Sitting, chin on hand','นั่งเท้าคางสบาย ๆ',{rot:8,tilt:-6,L:{e:[31,70],f:[26,88]},gL:'cheek',R:{e:[69,70],h:[40,78]},legs:[[[30,76],[4,109]],[[42,78],[18,113]]],front:'B',ex:44});
 A(147,'sit','On both knees','คุกเข่าสองข้าง',{...heart,legs:knees,ex:14});
 A(148,'sit','Kneeling with a hand heart','คุกเข่าทำหัวใจ',{...heart,legs:knees,tilt:-5,ex:13});
 A(149,'sit','Legs stretched out','นั่งเหยียดขาไปข้างหน้า',{rot:8,tilt:0,L:{e:[36,70],h:[37,86]},R:{e:[78,70],h:[84,94]},legs:[[[20,92],[-14,104]],[[24,98],[-9,112]]],front:'B',ex:14});
 A(150,'sit','Sitting sideways, waving','นั่งเอียงข้างโบกมือ',{rot:-6,L:{e:[21,70],h:[13,93]},R:{e:[74,60],h:[79,42]},gR:'palm',legs:[[[56,106],[92,112]],[[70,98],[100,106]]],ex:13});
 A(151,'sit','Knee up with a microphone','นั่งชันเข่าถือไมค์',{rot:6,tilt:-2,L:{e:[27,66],h:[34,48]},mic:['L',24],R:{e:[78,70],h:[86,93]},legs:[[[25,76],[6,111]],[[20,98],[-15,113]]],front:'B',ex:14});
 A(152,'sit','Confident kneel','คุกเข่าโพสท่ามั่นใจ',{L:{e:[27,65],h:[29,84]},R:hipR,legs:[[[26,91],[25,123]],[[57,127],[73,124]]],front:'L',ex:22});
 A(153,'sit','Leaning back on the hands','นั่งพิงหลังเท้าแขน',{rot:-20,tilt:-6,L:{e:[10,74],h:[1,95]},R:{e:[60,66],h:[62,84]},legs:[[[82,96],[118,109]],[[76,80],[108,103]]],front:'B',ex:21});
 A(154,'sit','Hugging the knees, head tilted','นั่งกอดเข่าเอียงคอ',{...hug,tilt:-14,ex:14});
 A(155,'sit','Cross-legged, peace sign','นั่งขัดสมาธิชูสองนิ้ว',{L:{e:[23,61],h:[22,43]},gL:'peace',R:{e:[73,70],h:[60,88]},legs:[[[21,94],[58,107]],[[79,94],[42,107]]],front:'B',ex:14});
 // ---- sheet 4: standing ----------------------------------------------------------------------------------------------------------
 A(160,'stand','Proud, hands on the waist','ยืนอย่างมั่นใจ',{L:hipL,R:hipR,ex:14});
 A(161,'stand','Big wave','ยิ้มและโบกมือ',{L:oL,gL:'relax',R:{e:[79,42],h:[84,23]},gR:'palm',ex:13});
 A(162,'stand','Peace sign up','ชูสองนิ้วสูง',{L:oL,gL:'relax',R:{e:[76,60],h:[76,41]},gR:'peace',ex:13});
 A(163,'stand','Hand heart','ทำมือหัวใจ',{...heart,ex:14});
 A(164,'stand','Pointing at you (arm out)','ชี้มาที่คุณ (เหยียดแขน)',{L:oL,gL:'relax',R:[84,94],gR:'point',ex:22});
 A(165,'stand','Waist pose, legs apart','เท้าเอวมั่นใจ',{L:hipL,R:hipR,legs:1,tilt:3,ex:22});
 A(166,'stand','Hand up, hello','ยกมือทักทาย',{L:oL,gL:'relax',R:{e:[76,38],h:[75,19]},gR:'palm',ex:14});
 A(167,'stand','Cute head tilt','เอียงคอน่ารัก',{tilt:-11,L:{e:[30,67],h:[46,80]},R:{e:[70,67],h:[54,80]},gL:'none',gR:'clasp',legs:2,ex:13});
 A(168,'stand','Cool side pose','โพสท่าด้านข้างเท่ ๆ',{turn:.7,L:hipL,R:[6,2],behind:'R',hips:[[48,80],[53,80]],legs:[[[50,127],[56,173]],[[52,126],[45,170]]],ex:22});
 A(169,'stand','Looking over the shoulder','มองข้ามไหล่',{turn:.85,body:-1,L:[-6,4],R:[12,4],behind:'L',hips:[[47.6,80],[52.6,80]],legs:[[[45,127],[42,172]],[[54,126],[57,173]]],ex:16});
 A(170,'stand','Rock sign','ท่าร็อกสุดคูล',{L:oL,gL:'fist',R:{e:[77,60],h:[80,41]},gR:'rock',legs:1,tilt:3,ex:12});
 A(171,'stand','Cheek heart','ท่าหัวใจติดแก้ม',{L:{e:[20,53],f:[16,70]},gL:'cheekheart',R:oR,gR:'relax',tilt:-4,ex:17});
 A(172,'stand','Arms crossed','กอดอกสุดมั่น',{L:{e:[30,65],h:[59,60]},R:{e:[70,65],h:[41,63.5]},ex:22});
 A(173,'stand','Salute with a wink','วันทยหัตถ์ขยิบตา',{L:{e:[17,43],f:[14,44]},gL:'flat',R:oR,gR:'relax',ex:17});
 A(174,'stand','Singing, legs apart','ถือไมค์ร้องเพลง',{L:{e:[26,66],h:[37,47]},mic:['L',30],R:{e:[75,62],h:[72,45]},gR:'fist',legs:1,ex:49});
 A(175,'stand','Victory jump','กระโดดชัยชนะ',{rot:7,tilt:3,dy:-8,L:[-150,-168],gL:'fist',R:{e:[80,60],h:[84,42]},gR:'fist',legs:[[[46,124],[52,168]],[[59,118],[88,104]]],ex:12});
 // ---- sheet 5: gentle ----------------------------------------------------------------------------------------------------------------
 A(180,'soft','Standing calmly','ยืนตรงสงบนิ่ง',{L:rL,R:rR,ex:14});
 A(181,'soft','Head tilt, hello','เอียงคอทักทาย',{tilt:-8,L:oL,gL:'relax',R:{e:[77,62],h:[82,45]},gR:'palm',ex:13});
 A(182,'soft','Touching the cheek','แตะแก้มเบา ๆ',{L:{e:[23,58],f:[20,80]},gL:'cheek',R:oR,gR:'relax',ex:14});
 A(183,'soft','Touching the chin','แตะคางเบา ๆ',{L:{e:[34,67],f:[44,97]},gL:'chin',R:{e:[70,67],h:[38,67]},top:'L',ex:14});
 A(184,'soft','Presenting (left)','ผายมือซ้าย',{L:{e:[26,65],h:[9,57]},gL:'offer',R:oR,gR:'relax',ex:14});A(185,'soft','Presenting (right)','ผายมือขวา',{R:{e:[74,65],h:[91,57]},gR:'offer',L:oL,gL:'relax',ex:14});
 A(186,'soft','Touching the collar','แตะปกเสื้อ',{L:{e:[26,64],h:[43,54]},gL:'chin',R:oR,gR:'relax',ex:14});
 A(187,'soft','Hands together in front','ประสานมือด้านหน้า',{L:{e:[31,67],h:[47,82]},R:{e:[69,67],h:[53,82]},gL:'none',gR:'clasp',ex:14});
 A(188,'soft','Peace sign by the cheek','ชูสองนิ้วข้างแก้ม',{L:{e:[21,56],f:[4,76]},gL:'peace',R:oR,gR:'relax',ex:14});
 A(189,'soft','One hand on the waist','มือแตะเอวเบา ๆ',{L:hipL,R:oR,gR:'relax',ex:14});
 A(190,'soft','Sideways, looking back','หันข้างมองข้ามไหล่',{turn:.45,body:-.8,L:[-20,-10],R:[4,10],behind:'R',tilt:4,hips:[[48,80],[53,80]],legs:[[[47,127],[45,173]],[[58,124],[44,164]]],ex:44});
 A(191,'soft','Finger heart','ทำมินิฮาร์ท',{L:{e:[25,62],h:[26,44]},gL:'mini',R:oR,gR:'relax',ex:17});
 A(192,'soft','Hands behind the back','ประสานมือด้านหลัง',{L:{e:[29,66],h:[44,80]},R:{e:[71,66],h:[56,80]},behind:'B',ex:14});
 A(193,'soft','Holding the arm','แตะมือเบา ๆ',{L:{e:[31,66],h:[57,74]},R:{e:[67,67],h:[57,85]},top:'L',ex:33});
 A(194,'soft','Elegant lean','ยืนเอียงตัวสง่างาม',{rot:3,tilt:-3,turn:-.3,L:[-24,-12],R:[24,14],gL:'relax',gR:'relax',legs:[[[44,126],[40,170]],[[52,125],[47,172]]],ex:14});
 A(195,'soft','Touching the hair','แตะผมเบา ๆ',{R:{e:[80,46],f:[88,58]},gR:'cheek',L:oL,gL:'relax',tilt:3,ex:14})}
const psIs=q=>!!PSX[q|0];
const psWide=l=>{const p=l&&PSX[l.pose|0];return!!(p&&(p.cat=='lie'||p.cat=='sit'))};
// the area a pose fills: [x,y,w,h] (previews)
function psBox(q){const p=PSX[q];if(!p)return[-12,0,124,200];if(p.vb)return p.vb;const c=[50,80],R=p.rot||0,xs=[],ys=[],add=(x,y,r)=>{xs.push(x-r,x+r);ys.push(y-r,y+r)},T=(x,y)=>psRot(x,y,R,c),nk=T(50,40),t=(p.tilt||0)*Math.PI/180;
 add(nk[0]+17*Math.sin(t),nk[1]-17*Math.cos(t),25);[p.L,p.R].forEach((a,i)=>{if(!a)return;if(Array.isArray(a)){const s=T(i?63:37,49),e=ep(s[0],s[1],18.6,a[0]),h=ep(e[0],e[1],17,a[1]);add(...h,7);return}add(...a.e,4);if(a.h)add(...a.h,7)});
 (Array.isArray(p.legs)?p.legs:[[[46,127],[42,174]],[[54,127],[58,174]]]).forEach(g=>g.forEach((k,j)=>add(k[0],k[1]+(j?3:0),j?10:6)));add(...T(50,80),14);
 const x0=Math.min(...xs)-2,x1=Math.max(...xs)+2,y0=Math.min(...ys)-2,y1=Math.max(...ys)+2,dy=p.dy||0;return p.vb=[x0,y0+dy,x1-x0,y1-y0].map(v=>+v.toFixed(1))}
// ---- geometry -------------------------------------------------------------------------------------------------------------------------
function psRot(x,y,deg,c){const r=deg*Math.PI/180,dx=x-c[0],dy=y-c[1];return[c[0]+dx*Math.cos(r)-dy*Math.sin(r),c[1]+dx*Math.sin(r)+dy*Math.cos(r)]}
const PS_P=[50,80];
const psB=(p,P)=>psRot(p[0],p[1],-(P.rot||0),PS_P);                               // picture -> body
const psHd=(f,P)=>psRot(HTX+f[0]*HK+(P.turn||0)*2,HTY+f[1]*HK,(P.tilt||0)-(P.rot||0),[50,40]);  // head -> body
const psAng=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1])*180/Math.PI;
function psArm(a,sh,P,sd){if(!a)a=sd?[9,4]:[-9,-4];if(Array.isArray(a)){const r=P.rot||0;return{a:[a[0]+r,a[1]+r],s:[1,1]}}
 const e=psB(a.e,P),h=a.f?psHd(a.f,P):psB(a.h,P),d1=Math.hypot(e[0]-sh[0],e[1]-sh[1]),d2=Math.hypot(h[0]-e[0],h[1]-e[1]);return{a:[psAng(sh,e),psAng(e,h)],s:[Math.max(.3,d1/18.6),Math.max(.3,(d2-1.4)/17)]}}
class PsLegs extends Array{toString(){return'px'}}
LEG_AP.px=[.4,.5,.4,.4,.5,.4];
{const f=legJ;legJ=function(st,lf){if(!(st instanceof PsLegs))return f.apply(this,arguments);const k=(p,h)=>[h[0]+(p[0]-h[0])*lf,h[1]+(p[1]-h[1])*lf],P=st.P,H=P.hips||[[45.8,80],[54.2,80]];
 return st.map((g,i)=>[H[i],...g.map(p=>psB(P.rot?k(p,PS_P):[p[0],80+(p[1]-80)*lf],P))])}}
function psPz(P){const L=psArm(P.L,SHL,P,0),R=psArm(P.R,SHR,P,1);PS_ST=[L.s,R.s];let st=P.legs;if(Array.isArray(st)){st=PsLegs.from(P.legs);st.P=P}return[(P.tilt||0)-(P.rot||0),L.a,R.a,st,'',0]}
for(const k in PSX)NPOSE[k]=()=>psPz(PSX[k]);
NPOSE[199]=()=>PS_CUR?psPz(PS_CUR):NPOSE[0];
// trousers and shorts drawn as one garment (cz-bottom6.js): with a leg lifted, the seat, the left and the right leg are separate parts;
// a lifted leg is drawn hanging straight and then turned at the hip, so folds, pockets and hems follow the thigh
function psTrs(full,LJ,id,base,fill,to){if(!PS_CUR)return'';const A=LJ.map(J=>[psAng(J[0],J[1]),psAng(J[1],J[2])]),up=A.map(([a,b])=>Math.abs(a)>=30||Math.abs(((b-a+540)%360)-180)>55);if(!PS_CUR.front&&!up[0]&&!up[1])return'';
 const nm=(s,k)=>s.split(id+'s6').join(id+'s6'+k),len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]),pair=(i,J)=>i?[base[0],J]:[J,base[1]],
  // thigh and shin are cut from one straight leg: the thigh turns at the hip, the shin at the knee
  leg=i=>{const J=LJ[i],[a,b]=A[i];if(!up[i])return nm(full(pair(i,J),i),'n'+i);const[x,y]=J[0],t1=Math.max(8,len(J[0],J[1])),t2=Math.max(8,len(J[1],J[2])),k=y+t1,g=n=>nm(full(pair(i,[[x,y],[x,k],[x,k+t2]]),i),n+i),c=id+'s6q'+i,q=n=>N2(n);
   const th=`<clipPath id="${c}"><rect x="-120" y="76.5" width="340" height="${q(k-76.5+(to<.45?4:1))}"/></clipPath><g transform="rotate(${q(-a)} ${q(x)} ${q(y)})"><g clip-path="url(#${c})">${g('t')}</g></g>`;if(to<.45)return th;
   return`<clipPath id="${c}s"><rect x="-120" y="${q(k-.5)}" width="340" height="200"/></clipPath><circle cx="${q(J[1][0])}" cy="${q(J[1][1])}" r="${q(legProf(.5)/2+1.7)}" fill="${fill}"/><g transform="translate(${q(J[1][0])} ${q(J[1][1])}) rotate(${q(-b)}) translate(${q(-x)} ${q(-k)})"><g clip-path="url(#${c}s)">${g('v')}</g></g>${th}`};
 return`<clipPath id="${id}s6u"><rect x="0" y="60" width="100" height="25"/></clipPath><g clip-path="url(#${id}s6u)">${nm(full(base),'b')}</g><!--s6a-->${leg(0)}<!--s6b-->${leg(1)}<!--s6c-->`}
// ---- hands ------------------------------------------------------------------------------------------------------------------------------
const psHeart=(x,y,r,f,st,sw=.5)=>`<path d="M${N2(x)} ${N2(y+r*.95)}C${N2(x-r*1.5)} ${N2(y-r*.05)} ${N2(x-r*.95)} ${N2(y-r*1.15)} ${N2(x)} ${N2(y-r*.42)}C${N2(x+r*.95)} ${N2(y-r*1.15)} ${N2(x+r*1.5)} ${N2(y-r*.05)} ${N2(x)} ${N2(y+r*.95)}Z" fill="${f}"${st?` stroke="${st}" stroke-width="${sw}"`:''}/>`;
function psHand(t,h,ang,c,ln,sg){if(!t||t=='none')return'';if(t=='shush')ang=180;const F=(P,w=1.15)=>{const d=P.map(([a,b,x,y])=>`M${a} ${b}L${x} ${y}`).join('');return`<path d="${d}" stroke="${ln}" stroke-width="${w+.5}" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`},pm=(r=2)=>`<ellipse cy="1.7" rx="${r}" ry="2.1" fill="${c}" stroke="${ln}" stroke-width=".28"/><ellipse cy="1.5" rx="${r-.3}" ry="1.9" fill="${c}"/>`;let s='',o='';
 // local frame: +y = away from the arm, thumb on the side sg
 const m=P=>P.map(([a,b,x,y])=>[N2(a*sg),b,N2(x*sg),y]);
 if(t=='palm')s=F(m([[1.6,.8,4.4,3.6],[1.25,3,2.7,7.9],[.4,3.2,.9,8.7],[-.5,3.2,-1.1,8.4],[-1.3,2.8,-3,7]]))+pm();
 else if(t=='relax')s=F(m([[1.4,.8,2.7,3.6],[.9,2.8,1.3,6.2],[.1,3,.2,6.7],[-.8,2.8,-1.1,6]]))+pm(1.8);
 else if(t=='flat')s=F(m([[1,2.6,1,6.2],[.1,2.8,.1,6.7],[-.8,2.6,-.8,6],[1.4,.8,2.4,2.6]]))+pm(1.8);
 else if(t=='offer')s=F(m([[1.2,2.6,2.3,7],[.3,3,.7,7.8],[-.6,2.9,-.8,7.4],[1.4,.6,3.8,2.2]]))+pm(1.9);
 else if(t=='cheek')s=F(m([[.9,2.4,1.3,5],[0,2.6,.2,5.6],[-.9,2.4,-.9,5]]),1.1)+pm(1.8);
 else if(t=='chin')s=F(m([[.7,2.2,1.5,4.3],[-.4,2.2,.1,4]]),1.15)+pm(1.9);
 else if(t=='point')s=F(m([[.6,2.2,.6,7]]),1.25)+pm(1.9)+`<path d="M${N2(-1.2*sg)} 2.9l${N2(1.5*sg)} .3M${N2(-1.4*sg)} 2l${N2(1.5*sg)} .3" stroke="${ln}" stroke-width=".3"/>`;
 else if(t=='shush')s=F([[0,2.2,0,8]],1.25)+pm(1.9);
 else if(t=='peace')s=F([[-.6,2.4,-2.3,8.4],[.6,2.4,2.1,8.4]],1.25)+pm(1.95)+`<path d="M-1 2.7q1 .7 2 0" stroke="${ln}" stroke-width=".3" fill="none"/>`;
 else if(t=='rock')s=F(m([[1.1,2.4,1.9,8],[-1.2,2.4,-2.2,7.2],[1.5,1,4,2.8]]),1.2)+pm(2)+`<path d="M-.6 2.6v1M.3 2.6v1" stroke="${ln}" stroke-width=".3"/>`;
 else if(t=='fist')s=`<rect x="-2.3" y="-.5" width="4.6" height="4.5" rx="1.8" fill="${c}" stroke="${ln}" stroke-width=".3"/><path d="M-1 2.4v1.3M0 2.5v1.3M1 2.4v1.3M-1.7 1.4q1.7 .9 3.2 0" stroke="${ln}" stroke-width=".28" fill="none"/>`;
 else if(t=='mini'){s=F(m([[.7,2.2,-.3,5],[-.8,2.2,.5,5]]),1.2)+pm(1.9);o='mini'}
 else if(t=='kissm'){s=F(m([[.9,2.4,1.3,5.2],[0,2.6,.1,5.7],[-.9,2.4,-1.1,5]]),1.1)+pm(1.8);o='kiss'}
 else if(t=='cheekheart'){s=F(m([[.9,2.4,1.6,4.8],[0,2.6,.6,5.3],[-.9,2.4,-.4,5]]),1.1)+pm(1.8);o='ch'}
 return`<g transform="translate(${N2(h[0])} ${N2(h[1])}) rotate(${N2(ang)}) scale(1.08)">${s}</g>`+(o?`<!--o:${o}-->`:'')}
const psMic=(h,r)=>`<g transform="translate(${N2(h[0])} ${N2(h[1])}) rotate(${N2(r)})"><path d="M-1.1 5.6L-1.35 -7.4H1.35L1.1 5.6Q0 6.6 -1.1 5.6Z" fill="#3b3346" stroke="#1d1824" stroke-width=".25"/><path d="M-.6 -5V4.6" stroke="#fff" stroke-width=".3" opacity=".35"/><circle cy="-9.4" r="2.8" fill="#d6dbe4" stroke="#8a8f9a" stroke-width=".45"/><path d="M-2 -10.4h4M-2.5 -9h5M-2 -7.8h4" stroke="#a7acb6" stroke-width=".35"/></g>`;
const psGrip=(h,ang,c,ln)=>`<g transform="translate(${N2(h[0])} ${N2(h[1])}) rotate(${N2(ang)})"><path d="M-1.9 1.2q2 1.5 3.8 0M-1.8 2.3q1.9 1.4 3.6 0M-1.5 3.3q1.6 1.1 3 0" stroke="${ln}" stroke-width="1.35" fill="none" stroke-linecap="round"/><path d="M-1.9 1.2q2 1.5 3.8 0M-1.8 2.3q1.9 1.4 3.6 0M-1.5 3.3q1.6 1.1 3 0" stroke="${c}" stroke-width=".95" fill="none" stroke-linecap="round"/></g>`;
// ---- body: legs in front with the skirt over the lap, arms behind, turned torso, hands ------------------------------------------------------
{const f=bodyParts;bodyParts=function(m,a,pose,id,D,sk){const B=f.apply(this,arguments),P=PS_CUR;if(!P||(pose|0)<100)return B;
 try{const O=B.O||{},Pz=B.Pz,gl=O.glove&&/^#/.test(O.glove)?O.glove:null,c=gl||sk[0],ln=gl?mixc(gl,'#3a2a4a',.35):sk[2],W=(k,s)=>s?`<g transform="translate(${k} 0)">${s}</g>`:'';
  const hand=(sh,q)=>{const e=ep(sh[0],sh[1],18.6,q[0]),h=ep(e[0],e[1],17,q[1]),r=q[1]*Math.PI/180;return{h:[h[0]+Math.sin(r)*1.4,h[1]+Math.cos(r)*1.4],a:-q[1]}},HL=hand(SHL,Pz[1]),HR=hand(SHR,Pz[2]);
  // a turned body is narrower; both arms follow the shoulders
  const bt=P.body!=null?P.body:P.turn||0,sx=1-Math.abs(bt)*.26,dL=N2((50-SHL[0])*(1-sx)),dR=N2(-(SHR[0]-50)*(1-sx)),X=s=>s&&sx<1?`<g transform="translate(50 0) scale(${N2(sx)} 1) translate(-50 0)">${s}</g>`:s;
  if(P.front){const lj=legApart(legJ(Pz[3],D.lf),Pz[3],O.pantsFn&&!O.hemY),full=(O.skirt||'').indexOf('<g class="s6pt">')>=0;
   if(!full){const on=P.front=='B'?[0,1]:P.front=='L'?[0]:[1],pf=J=>O.pantsFn?O.pantsFn(J):'';let bk='',fr='';
    // each front leg: skin, socks and trousers over the clothes, then the skirt laid over the thigh
    lj.forEach((J,i)=>{const g=legBuild(J,sk,O,i?0:1);if(!on.includes(i)){bk+=g;return}
     const T=Math.hypot(J[1][0]-J[0][0],J[1][1]-J[0][1]),an=psAng(J[0],J[1]),cid=id+'lp'+i,lap=!O.pantsFn&&O.skirt?`<clipPath id="${cid}"><path d="M10 ${76}H90V${N2(Math.min(80+T+3,150))}H10Z"/></clipPath><g transform="translate(${N2(J[0][0])} ${N2(J[0][1])}) rotate(${N2(-an)}) scale(.46 1) translate(-50 -80)"><g clip-path="url(#${cid})">${O.skirt}</g></g>`:'';fr+=g+lap});
    if(O.pantsFn){const P2=O.pantsFn(lj);fr+=P2}
    B.legs=bk;B.torso=X(B.torso)+fr}else{
    // trousers in one piece: the parts of the front legs move in front together with the leg
    const on=P.front=='B'?[0,1]:P.front=='L'?[0]:[1],M=['<!--s6a-->','<!--s6b-->','<!--s6c-->'];let t=B.torso,fr='',bk='';lj.forEach((J,i)=>{const g=legBuild(J,sk,O,i?0:1);if(!on.includes(i)){bk+=g;return}fr+=g;const a=t.indexOf(M[i]),b=t.indexOf(M[i+1],a);if(a>=0&&b>a){fr+=t.slice(a+M[i].length,b);t=t.slice(0,a+M[i].length)+t.slice(b)}});B.legs=bk;B.torso=X(t)+fr}}
  else{B.torso=X(B.torso);if(sx<1&&(O.skirt||'').indexOf('<g class="s6pt">')>=0)B.legs=X(B.legs)}
  B.collar=X(B.collar);if(sx<1&&B.back){const i=B.back.lastIndexOf('</defs>');B.back=i<0?X(B.back):B.back.slice(0,i+7)+X(B.back.slice(i+7))}
  if(sx<1){B.aL=W(dL,B.aL);B.aR=W(dR,B.aR);HL.h[0]+=dL;HR.h[0]+=dR;if(B.O&&B.O.over)B.O={...B.O,over:X(B.O.over)}}
  const bh=P.behind,mic=PS_MIC&&P.mic,hL=mic&&mic[0]=='L'?psMic(HL.h,mic[1]-(P.rot||0))+psGrip(HL.h,HL.a,c,ln):psHand(P.gL,HL.h,HL.a,c,ln,1),hR=mic&&mic[0]=='R'?psMic(HR.h,mic[1]-(P.rot||0))+psGrip(HR.h,HR.a,c,ln):psHand(P.gR=='heart2'||P.gR=='clasp'?'':P.gR,HR.h,HR.a,c,ln,-1);
  if(bh=='L'||bh=='B'){B.back+=B.aL;B.aL=''}if(bh=='R'||bh=='B'){B.back+=B.aR;B.aR=''}
  // the hand belongs to its arm, so an arm on top also covers the other hand
  const l0=B.aL&&B.aL+hL,r0=B.aR&&B.aR+hR;B.arms=P.top=='L'?r0+l0:l0+r0;B.aL=l0;B.aR=r0;let g='';
  if(P.gR=='heart2'){const x=(HL.h[0]+HR.h[0])/2,y=HL.h[1]-3.4;g+=`<path d="M${N2(x)} ${N2(y+4.6)}C${N2(x-6.6)} ${N2(y)} ${N2(x-4.6)} ${N2(y-6)} ${N2(x)} ${N2(y-2)}C${N2(x+4.6)} ${N2(y-6)} ${N2(x+6.6)} ${N2(y)} ${N2(x)} ${N2(y+4.6)}Z" fill="none" stroke="${ln}" stroke-width="2.3" stroke-linejoin="round"/><path d="M${N2(x)} ${N2(y+4.6)}C${N2(x-6.6)} ${N2(y)} ${N2(x-4.6)} ${N2(y-6)} ${N2(x)} ${N2(y-2)}C${N2(x+4.6)} ${N2(y-6)} ${N2(x+6.6)} ${N2(y)} ${N2(x)} ${N2(y+4.6)}Z" fill="none" stroke="${c}" stroke-width="1.7" stroke-linejoin="round"/>`+psHeart(x,y+.3,2.1,'#ff7eaa','#fff',.4)}
  if(P.gR=='clasp'){const x=(HL.h[0]+HR.h[0])/2,y=(HL.h[1]+HR.h[1])/2+1;g+=`<g transform="translate(${N2(x)} ${N2(y)}) rotate(${N2(-(P.rot||0))})"><ellipse rx="3" ry="2.6" fill="${c}" stroke="${ln}" stroke-width=".3"/><path d="M-2 -1.2L1.2 1.6M-1 -2L2.1 .6M-2.6 .1L0 2.3" stroke="${ln}" stroke-width=".28"/></g>`}
  if(P.gR=='pray'){const x=(HL.h[0]+HR.h[0])/2,y=(HL.h[1]+HR.h[1])/2;g+=`<path d="M${N2(x-2.2)} ${N2(y+3)}Q${N2(x-2.4)} ${N2(y-4)} ${N2(x)} ${N2(y-8)}Q${N2(x+2.4)} ${N2(y-4)} ${N2(x+2.2)} ${N2(y+3)}Z" fill="${c}" stroke="${ln}" stroke-width=".35"/><path d="M${N2(x)} ${N2(y-8)}V${N2(y+3)}" stroke="${ln}" stroke-width=".3"/>`}
  [[P.gL,HL,-1],[P.gR,HR,1]].forEach(([t,H,s])=>{const[x,y]=H.h,r=P.rot||0,wrap=q=>`<g transform="rotate(${N2(-r)} ${N2(x)} ${N2(y)})">${q}</g>`;if(t=='mini')g+=wrap(psHeart(x,y-7.6,1.9,'#ff5f8f','#fff',.4));if(t=='kissm')g+=wrap(psHeart(x-7,y-4,1.9,'#ff7eaa','#fff',.35)+psHeart(x-11,y-9,1.3,'#ffb3cd'));if(t=='cheekheart')g+=wrap(psHeart(x+s*5,y-6,2.1,'#ff5f8f','#fff',.4));if(t=='palm'&&!r)g+=`<path d="M${N2(x+s*5.6)} ${N2(y-5)}q${s*1.6} 1.6 0 3.6M${N2(x+s*7.6)} ${N2(y-6)}q${s*2} 2.4 0 5.4" stroke="#f58fb5" stroke-width=".6" fill="none" stroke-linecap="round" opacity=".8"/>`});
  B.g=g;B.hR=HR.h;return B}catch(e){console.error(e);return B}}}
// ---- the figure: pose, lean, and the hands that belong to an expression ---------------------------------------------------------------------
let PS_MIC=0;
{const f=figBuild;figBuild=function(m,l,id){const q=l.pose|0,cd=ppCd(m,l);let P=PSX[q]||null;
 if(!P&&q==0||q==180){const X=EXS[l.ex==null||l.ex===''?-1:+l.ex];if(X&&X.arm)P={legs:0,tilt:0,...X.arm}}
 if(!P||ppInst(cd))return f.call(this,m,l,id);
 const c0=PS_CUR,s0=PS_ST,m0=PS_MIC,held=ppHand(cd);PS_CUR=P;PS_MIC=!ppMic(cd)&&!(held&&P.mic&&P.mic[0]=='R')&&l.prop!=2;
 try{const L={...l,pose:P.id||199};if(P.mic&&(l.prop|0)==1)L.prop=0;const s=f.call(this,m,L,id),r=P.rot||0,dx=P.dx||0,dy=P.dy||0;
  if(!r&&!dx&&!dy)return s;const i=s.indexOf('</defs>')+7;return s.slice(0,i)+`<g transform="translate(${dx} ${dy}) rotate(${r} 50 80)">${s.slice(i)}</g>`}finally{PS_CUR=c0;PS_ST=s0;PS_MIC=m0}}}
// ---- the head: three-quarter turn, and the marks around the face -------------------------------------------------------------------------------
{const f=headParts;headParts=function(m,ex,id,opt){const r=f.apply(this,arguments);try{const X=EXS[exOf(m,ex)];if(X&&X.y&&r){r.feat+=psMarks(X.y.filter(k=>PS_IN.has(k)),r.D,r.sk);r.top=(r.top||'')+psMarks(X.y.filter(k=>!PS_IN.has(k)),r.D,r.sk)}const t=PS_CUR&&PS_CUR.turn;if(!t||!r)return r;
  const G=(s,x,k)=>s?`<g transform="matrix(${N2(1-Math.abs(t)*k)} 0 0 1 ${N2(50*Math.abs(t)*k+t*x)} 0)">${s}</g>`:s;
  r.feat=G(r.feat,7.6,.13);r.brow=G(r.brow,7.6,.13);r.bangs=G(r.bangs.replace(/<!--fe-->[\s\S]*?<!--\/fe-->/g,s=>G(s,5,.1)),2.6,.02);
  // the chin follows the look
  r.face=`<g transform="matrix(1 0 ${N2(t*.07)} 1 ${N2(-t*.07*46)} 0)">${r.face}</g>`}catch(e){console.error(e)}return r}}
// marks on the skin stay under the hair, the others float beside the head
const PS_IN=new Set(['blush','tears','nose','puff','heart1','sweat']);
const psStar=(x,y,r,f='#ffd96a')=>`<path d="M${N2(x)} ${N2(y-r)}Q${N2(x+r*.14)} ${N2(y-r*.14)} ${N2(x+r)} ${y}Q${N2(x+r*.14)} ${N2(y+r*.14)} ${N2(x)} ${N2(y+r)}Q${N2(x-r*.14)} ${N2(y+r*.14)} ${N2(x-r)} ${y}Q${N2(x-r*.14)} ${N2(y-r*.14)} ${N2(x)} ${N2(y-r)}Z" fill="${f}" stroke="#fff" stroke-width=".4"/>`;
function psMarks(L,D,sk){const dr=(x,y,k=1)=>`<path d="M${x} ${y}q${-2.2*k} ${3.8*k} 0 ${5.2*k}q${2.2*k} ${-1.4*k} 0 ${-5.2*k}z" fill="#d6edff" stroke="#8cc8ef" stroke-width=".45"/>`;
 const M={star:()=>psStar(97,24,7)+psStar(3,33,5,'#ffb7d3')+psStar(103,38,3.6,'#a9d4ff'),star1:()=>psStar(97,30,7.4)+psStar(104,45,3.8),dream:()=>psStar(2,24,5.6,'#a9d4ff')+psStar(98,22,6.4,'#ffb7d3')+psStar(104,40,4,'#ffd96a')+psStar(-3,44,3.6,'#d9c2ff'),
  hearts:()=>psHeart(98,24,5.6,'#ff7eaa','#fff',.6)+psHeart(2,32,4,'#ffa9c5','#fff',.5),heart1:()=>psHeart(75+D.sp,77,3.2,'#f4607f','#fff',.6),sweat:()=>dr(82,56)+dr(19,60,.8),sweat1:()=>dr(94,28,1.5),
  blush:()=>`<path d="M31 70.4Q50 65.6 69 70.4Q69 76 50 74.4Q31 76 31 70.4Z" fill="#ff8eaa" opacity=".32"/>`+[25,28,31,34,46.5,50,53.5,66,69,72,75].map(x=>`<path d="M${x+.6} ${x>40&&x<60?66.4:68.6}l-1.2 2.6" stroke="#ef8aa2" stroke-width=".55" stroke-linecap="round" opacity=".85"/>`).join(''),
  tears:()=>[-1,1].map(d=>{const x=50+d*(14.6+D.sp);return`<path d="M${N2(x-7)} 69.4Q${N2(x)} 74.4 ${N2(x+7)} 69.4Q${N2(x+5)} 74.8 ${N2(x)} 74.6Q${N2(x-5)} 74.8 ${N2(x-7)} 69.4Z" fill="#e3f4ff" stroke="#8cc8ef" stroke-width=".45"/>`}).join('')+dr(74+D.sp,71,.9),
  anger:()=>`<g transform="translate(92 22) scale(1.35)" fill="none" stroke="#ee4f66" stroke-width="1.5" stroke-linecap="round"><path d="M-1.4 -4.6Q-1.2 -1.2 -4.6 -1.4M1.4 -4.6Q1.2 -1.2 4.6 -1.4M-1.4 4.6Q-1.2 1.2 -4.6 1.4M1.4 4.6Q1.2 1.2 4.6 1.4"/></g>`,
  zzz:()=>`<g fill="none" stroke="#8f9be0" stroke-linecap="round" stroke-linejoin="round"><path d="M94 26h6l-6 7h6" stroke-width="1.3"/><path d="M103 14h5l-5 6h5" stroke-width="1.1"/></g>`,dots:()=>[92,98,104].map(x=>`<circle cx="${x}" cy="24" r="1.8" fill="#9aa3c8"/>`).join(''),dizzy:()=>`<path d="M94 24c6 -7 14 1 8 6.400c-4 3 -7.600 -1.200 -4.400 -4" stroke="#8f98c4" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
  wow:()=>`<path d="M92 12l-3 8M100 18l-6.5 6M103 28l-8 2" stroke="#ff6f8e" stroke-width="1.5" stroke-linecap="round"/>`,gloom:()=>[88,92.5,97].map((x,i)=>`<path d="M${x} ${14+i*3}v${13-i*3}" stroke="#8f96bd" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>`).join(''),
  nose:()=>`<path d="M48 65.6q2 -1.4 4 0M48.6 67.4q1.4 -.9 2.8 0" stroke="${sk[2]}" stroke-width=".55" fill="none" stroke-linecap="round"/>`,puff:()=>`<path d="M23 73Q20.4 77 23.4 80M77 73Q79.6 77 76.6 80" stroke="#ef8aa2" stroke-width=".8" fill="none" stroke-linecap="round"/>`};
 return L.map(k=>M[k]?M[k]():'').join('')}
// ---- mouths ------------------------------------------------------------------------------------------------------------------------------------
function psMouth(X,L,y,lc,fill,tg){const S=(d,w=1.05)=>`<path d="${d}" stroke="${lc}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;switch(X.mo){
 case'soft':return S(`M${L(47.4)} ${y-.4}Q50 ${y+1.6} ${L(52.6)} ${y-.4}`,1);
 case'part':return`<path d="M${L(47)} ${y-.6}Q50 ${y-.2} ${L(53)} ${y-.6}Q50 ${y+3} ${L(47)} ${y-.6}Z" fill="${fill}" stroke="${lc}" stroke-width=".5"/>`;
 case'sing':return`<path d="M${L(44.4)} ${y-2.2}Q50 ${y-4} ${L(55.6)} ${y-2.2}Q${L(56)} ${y+8.6} 50 ${y+8.8}Q${L(44)} ${y+8.6} ${L(44.4)} ${y-2.2}Z" fill="${fill}" stroke="${lc}" stroke-width=".6"/><path d="M${L(45.4)} ${y-2}Q50 ${y-3.4} ${L(54.6)} ${y-2}L${L(54.2)} ${y-.4}Q50 ${y-1.4} ${L(45.8)} ${y-.4}Z" fill="#fff"/><path d="M${L(46)} ${y+5.6}Q50 ${y+2.6} ${L(54)} ${y+5.6}Q${L(53)} ${y+8.6} 50 ${y+8.6}Q${L(47)} ${y+8.6} ${L(46)} ${y+5.6}Z" fill="${tg}"/>`;
 case'grin':return`<path d="M${L(44)} ${y-2}Q50 ${y-.4} ${L(56)} ${y-2}Q${L(55)} ${y+4} 50 ${y+4.2}Q${L(45)} ${y+4} ${L(44)} ${y-2}Z" fill="#fff" stroke="${lc}" stroke-width=".75"/><path d="M${L(45)} ${y+1}Q50 ${y+2.2} ${L(55)} ${y+1}" stroke="${lc}" stroke-width=".3" fill="none" opacity=".6"/>`;
 case'sly':return`<path d="M${L(45)} ${y+.6}Q${L(51)} ${y+.8} ${L(56.6)} ${y-3}Q${L(56)} ${y+3.6} ${L(50.6)} ${y+3.8}Q${L(46.6)} ${y+3.4} ${L(45)} ${y+.6}Z" fill="#fff" stroke="${lc}" stroke-width=".75"/><path d="M${L(46.6)} ${y+1.9}Q${L(51.6)} ${y+2.2} ${L(56)} ${y}" stroke="${lc}" stroke-width=".3" fill="none" opacity=".6"/>`;
 case'bite':return`<path d="M${L(46.4)} ${y}Q50 ${y-1.5} ${L(53.6)} ${y}Q50 ${y+2.6} ${L(46.4)} ${y}Z" fill="#ee8098" stroke="${lc}" stroke-width=".5"/><path d="M${L(47.8)} ${y-.3}h${N2(4.4*(L(54)-L(46))/8)}l-.3 1.5h-${N2(3.8*(L(54)-L(46))/8)}z" fill="#fff" stroke="${lc}" stroke-width=".3"/>`+S(`M${L(53.6)} ${y}l1.6 -.8`,.9);
 case'kiss':return`<path d="M50 ${y-2.2}q2.6 -.4 2.4 1.2q-.2 1 -1.4 1.2q1.6 .2 1.5 1.4q-.2 1.6 -2.5 1.2q-2.3 .4 -2.5 -1.2q-.1 -1.2 1.5 -1.4q-1.2 -.2 -1.4 -1.2q-.2 -1.6 2.4 -1.2z" fill="#ee6f8d" stroke="${lc}" stroke-width=".5"/>`;
 case'frown':return S(`M${L(48.4)} ${y+1.4}Q50 ${y-1.2} ${L(51.6)} ${y+1.4}`,1.05);
 case'puffm':return S(`M${L(48.4)} ${y-.6}q1.6 1.7 0 3.2M${L(49.2)} ${y+1}q1.6 .6 2.8 -.6`,1);
 case'aghast':return`<path d="M${L(46.4)} ${y+1.4}Q${L(46.8)} ${y-3.4} 50 ${y-3.4}Q${L(53.2)} ${y-3.4} ${L(53.6)} ${y+1.4}Q${L(53.8)} ${y+6.6} 50 ${y+6.6}Q${L(46.2)} ${y+6.6} ${L(46.4)} ${y+1.4}Z" fill="${fill}" stroke="${lc}" stroke-width=".6"/><path d="M${L(47.4)} ${y+4.4}Q50 ${y+2.6} ${L(52.6)} ${y+4.4}Q50 ${y+7.2} ${L(47.4)} ${y+4.4}Z" fill="${tg}"/>`}return''}
// closed eyes that rest downwards (asleep, calm): e:'c'; heart eyes are not drawn over a lens design
{const f=eyes;eyes=function(a,D,X,ec,id,hb){if(X.hrt&&a&&(a.lensD!=null||a.lensP||a.lensPu)){a={...a};delete a.lensD;delete a.lensP;delete a.lensPu}if(X.e!='c')return f.call(this,a,D,X,ec,id,hb);const lc=apOkHex(a.lcx)?a.lcx:mixc('#2b1a26',hb[2],.2),g=EYG[a.ey]||EYG[0],w=g[0]*D.es,h=g[1]*D.es,sp=D.sp;
 const one=(c,d)=>`<path d="M${N2(c-d*w*.86)} 62.4Q${N2(c+d*w*.1)} ${N2(62.4+h*.42)} ${N2(c+d*w*.95)} 61.6" stroke="${lc}" stroke-width="2.3" fill="none" stroke-linecap="round"/>`+[.3,.62,.9].map(t=>`<path d="M${N2(c+d*w*t)} ${N2(62+h*.2*(1.1-t))}l${N2(d*1.7)} ${N2(2.3-t)}" stroke="${lc}" stroke-width=".95" stroke-linecap="round"/>`).join('');return one(35.4-sp,-1)+one(64.6+sp,1)}}
// ---- the expressions --------------------------------------------------------------------------------------------------------------------------------
//  e eyes, op how far they are open, irs iris size, gx/gy gaze, bi/bo brows, mo mouth, bl blush, y marks, arm hands (used when the pose is a plain stand)
const EXS_CAT=[['base','Original','เดิม'],['smile','Smiles','ยิ้ม'],['shy','Shy & sweet','เขินและอ้อน'],['cool','Cool','เท่'],['sad','Sad & tired','เศร้าและเหนื่อย'],['mad','Upset','งอนและโกรธ'],['wow','Surprised','ตกใจ']],EXS_GRP={};
for(let i=0;i<12;i++)EXS_GRP[i]='base';
{const up=(e,f,g,o)=>({R:{e,f},gR:g,...o}),face={L:{e:[25,60],f:[27,88]},R:{e:[75,60],f:[73,88]}};
 [['Bright smile','ยิ้มสดใส','smile',{e:'o',bi:-1.6,bo:-1.4,mo:'big',bl:1,y:['star']}],
 ['Sweet smile','ยิ้มหวาน','smile',{e:'o',op:.9,bi:-1,bo:-.8,mo:'open',bl:1}],
 ['Faint smile','ยิ้มบาง ๆ','smile',{e:'o',op:.88,bi:-.4,bo:-.4,mo:'soft',bl:0}],
 ['Thrilled wink','ตื่นเต้น','smile',{e:'half',op:1.08,bi:-2.4,bo:-2,mo:'sing',bl:1,x:'wink',y:['star']}],
 ['Looking aside','มองข้าง','cool',{e:'o',op:.86,gx:4.2,bi:0,bo:0,mo:'flat',bl:0,arm:{turn:.5}}],
 ['Cute wink','สบตาแบบน่ารัก','smile',{e:'half',op:1,bi:-1,bo:-1,mo:'smile',bl:1,x:'wink',y:['star1']}],
 ['Thinking of you','คิดถึงนะ','shy',{e:'o',op:.84,bi:-1.4,bo:.4,mo:'open',bl:1,y:['hearts'],arm:{L:{e:[22,58],f:[20,82]},gL:'cheek',tilt:-7}}],
 ['A little shy','เขินนิด ๆ','shy',{e:'d',op:.74,gy:1,bi:-1.4,bo:1,mo:'soft',bl:2}],
 ['So shy','เขินมาก','shy',{e:'d',op:.7,gy:1,bi:-2.2,bo:1.8,mo:'shy',bl:2,y:['blush'],arm:{L:{e:[27,62],f:[42,84]},gL:'cheek'}}],
 ['Looking at you','มองกล้อง','cool',{e:'o',op:.95,bi:.2,bo:-.6,mo:'part',bl:0}],
 ['Cool','เท่ ๆ','cool',{e:'half',op:.72,bi:.4,bo:-1.4,mo:'part',bl:0,arm:{turn:.25,tilt:3}}],
 ['So handsome','หล่อมาก','cool',{e:'o',op:.8,bi:1.4,bo:-1.6,mo:'flat',bl:0}],
 ['Resting on the hand','พิงมือ','cool',{e:'half',op:.7,bi:0,bo:0,mo:'flat',bl:1,arm:{L:{e:[23,59],f:[24,86]},gL:'fist',tilt:-8}}],
 ['Heartbroken','เศร้า (เงียบ ๆ)','sad',{e:'sad',op:.8,gy:1.2,bi:-2.8,bo:2,mo:'frown',bl:0}],
 ['Lonely','เหงา ๆ','sad',{e:'half',op:.6,gy:1.6,bi:-2,bo:1.6,mo:'flat',bl:0,y:['gloom'],arm:{tilt:-7}}],
 ['Worn out','เหนื่อย','sad',{e:'c',bi:-1.8,bo:1.6,mo:'part',bl:0,y:['sweat1'],arm:{L:{e:[17,46],f:[24,46]},gL:'flat',tilt:-5}}],
 ['Beaming with joy','ดีใจมาก','smile',{e:'h',bi:-2,bo:-1.8,mo:'big',bl:1,y:['star']}],
 ['Asleep','ง่วงนอน (หลับ)','sad',{e:'c',bi:-.6,bo:.4,mo:'soft',bl:1,y:['zzz']}],
 ['Amazed','ประหลาดใจ','wow',{e:'s',irs:.86,bi:-3,bo:-2.6,mo:'part',bl:0,y:['wow']}],
 ['Shocked','ตกใจ','wow',{e:'s',op:1.16,irs:.6,bi:-3.8,bo:-3,mo:'aghast',bl:0,y:['wow'],arm:{L:{e:[26,62],f:[36,92]},gL:'cheek'}}],
 ['Hiding the face','อายมาก','shy',{e:'d',op:.62,bi:-2.6,bo:2.2,mo:'shy',bl:2,y:['blush'],arm:{L:{e:[26,60],f:[38,88]},R:{e:[74,60],f:[62,88]},gL:'cheek',gR:'cheek'}}],
 ['Shy glance aside','เขินข้าง ๆ','shy',{e:'d',op:.78,gx:-3.6,bi:-1.6,bo:1,mo:'soft',bl:2}],
 ['Sulking','งอน','mad',{e:'half',op:.6,gx:2.6,bi:1,bo:.4,mo:'frown',bl:1,y:['puff']}],
 ['Displeased','ไม่พอใจ','mad',{e:'half',op:.72,gx:3,bi:1.6,bo:-.4,mo:'sad',bl:0,arm:{R:{e:[77,59],f:[78,84]},gR:'fist',tilt:4}}],
 ['Thank you so much','ขอบคุณนะ','smile',{e:'c',bi:-1,bo:-.4,mo:'smile',bl:1}],
 ['Angry','โกรธ','mad',{e:'f',op:.74,bi:3.4,bo:-2,mo:'firm',bl:0,y:['anger']}],
 ['Sorry','ขอโทษนะ','sad',{e:'half',op:.6,gy:1.2,bi:-2.6,bo:2,mo:'sad',bl:0,arm:{L:{e:[30,64],h:[47,52]},R:{e:[70,64],h:[53,52]},gL:'none',gR:'pray'}}],
 ['Please!','ขอร้องล่ะ','shy',{e:'w',op:1.08,gy:-1.4,bi:-3,bo:1.6,mo:'shy',bl:1,arm:{L:{e:[30,64],h:[46.6,51]},R:{e:[70,64],h:[53.4,51]},gL:'none',gR:'clasp'}}],
 ['Deep in thought','คิดหนัก','cool',{e:'half',op:.7,gx:-2.6,gy:1,bi:1.4,bo:0,mo:'flat',bl:0,y:['dots'],arm:{L:{e:[33,66],f:[45,98]},gL:'chin'}}],
 ['In a daze','มึน ๆ','sad',{e:'o',gy:-3,gx:2,irs:.88,bi:-2,bo:-.4,mo:'part',bl:0,y:['dizzy']}],
 ['Weary','เพลีย ๆ','sad',{e:'half',op:.46,gy:1.6,bi:-1.4,bo:1.8,mo:'part',bl:0,y:['gloom']}],
 ['Slightly cross','โมโหเบา ๆ','mad',{e:'half',op:.66,bi:2.4,bo:-.8,mo:'frown',bl:0,y:['anger'],arm:{L:{e:[17,46],f:[26,42]},gL:'flat'}}],
 ['Gentle','อ่อนโยน','smile',{e:'o',op:.82,bi:-1,bo:.6,mo:'soft',bl:1}],
 ['Idol cool','เท่แบบไอดอล','cool',{e:'half',op:.76,bi:1,bo:-1.6,mo:'smirk',bl:0,arm:{L:{e:[32,65],f:[40,98]},gL:'chin',tilt:4}}],
 ['Glare','มองแรง','mad',{e:'f',op:.62,irs:.86,bi:3,bo:-2.4,mo:'flat',bl:0,arm:{L:{e:[18,50],f:[14,66]},gL:'cheek'}}],
 ['Mwah','จุ๊บ ๆ','shy',{e:'c',bi:-1.2,bo:-.6,mo:'kiss',bl:1,y:['hearts']}],
 ['Heart eyes','ตาเป็นรูปหัวใจ','shy',{e:'o',op:1.06,hrt:1,bi:-1.8,bo:-1.4,mo:'smile',bl:2}],
 ['Singing out loud','ร้องเพลงเต็มเสียง','smile',{e:'o',op:1.02,bi:-2,bo:-1.4,mo:'sing',bl:1}],
 ['Shh, a secret','จุ๊ ๆ แอบกระซิบ','smile',{e:'half',op:1,bi:-1,bo:-1,mo:'soft',bl:1,x:'wink',arm:{R:{e:[72,64],f:[52,97]},gR:'shush'}}],
 ['Biting the lip','กัดริมฝีปากเบา ๆ','cool',{e:'half',op:.8,bi:1,bo:-1,mo:'bite',bl:1,x:'wink'}],
 ['Shy scrunched nose','ย่นจมูกเขินอาย','shy',{e:'half',op:.62,bi:-.6,bo:1.8,mo:'wavy',bl:2,y:['blush','nose']}],
 ['Dreamy eyes','สายตาเพ้อฝัน','shy',{e:'w',op:.98,gy:-1.4,bi:-1.6,bo:-.4,mo:'soft',bl:1,y:['dream']}],
 ['Moved to tears','ซาบซึ้งตื้นตัน','sad',{e:'w',op:1,bi:-2.8,bo:1.8,mo:'shy',bl:2,y:['tears']}],
 ['Sly grin','ยิ้มเจ้าเล่ห์','cool',{e:'f',op:.74,bi:2.2,bo:-2,mo:'sly',bl:0}],
 ['Angel smile','ยิ้มออร่านางฟ้า','smile',{e:'h',bi:-1,bo:-.6,mo:'smile',bl:1,y:['dream']}],
 ['Oh no!','ตกใจอ้าปาก','wow',{e:'s',op:1.12,irs:.74,bi:-3.6,bo:-2.4,mo:'aghast',bl:1,arm:{...face,gL:'cheek',gR:'cheek'}}],
 ['Sleepy pout','ง่วงนอนอมลม','sad',{e:'half',op:.5,bi:-.4,bo:.8,mo:'puffm',bl:1,y:['puff']}],
 ['Flustered, looking away','เขินหันมองข้าง','shy',{e:'d',op:.9,gx:4,bi:-2,bo:1.4,mo:'soft',bl:2,y:['sweat','blush']}],
 ['Dazzling wink','วิงค์เจิดจรัส','smile',{e:'half',op:1.04,bi:-1.6,bo:-1.4,mo:'grin',bl:1,x:'wink',y:['star1']}],
 ['Proud','เชิดหน้าภูมิใจ','cool',{e:'c',bi:-1.2,bo:-1.4,mo:'smile',bl:1,arm:{tilt:4}}],
 ['Wink and kiss','ทำปากจุ๊บ','shy',{e:'half',op:1,bi:-1,bo:-.6,mo:'kiss',bl:1,x:'wink',y:['heart1']}],
 ['Wide thankful smile','ยิ้มกว้างขอบคุณ','smile',{e:'h',bi:-1.8,bo:-1.4,mo:'sing',bl:1}]].forEach(([en,th,g,X],i)=>{const id=12+i;EXS[id]=X;EXN[id]=en;EXS_GRP[id]=g;I18N_TH[en]=th})}
for(const k in PSX)I18N_TH[PSX[k].en]=PSX[k].th;
for(const[k,en,th]of[...PSX_CAT,...EXS_CAT])if(!I18N_TH[en])I18N_TH[en]=th;
// random poses also draw from the new standing gestures (no microphone, no sitting, no lying)
const PSX_RND=[104,105,107,108,109,161,162,163,166,167,168,170,171,173,181,182,184,185,186,187,188,189,191,195];
{const f=poseRnd;poseRnd=function(){return Math.random()<.5?PSX_RND[Math.floor(Math.random()*PSX_RND.length)]:f.apply(this,arguments)}}
