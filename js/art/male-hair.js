// =====================================================================================
//  Male visual pass 2 — body types, male face shapes, male eye shapes, male idol hairstyles
//  · ap.bt (male base only) = 0 Slim / Delicate · 1 Slim Athletic · 2 Average · 3 Athletic · 4 Broad
//    (shoulder-to-waist ratio, arms, legs and neck change; same 2D anime style, never bulky).
//  · Male hairstyles are complete styles (crown + fringe + sides + back) built for a smaller male head volume.
//    They live in the shared hairstyle list (BKN), so anyone can use them; each one brings its own fringe.
//    The five earlier short styles are kept at their old indices (saves keep working) and redrawn.
//  · 12 new eye shapes and 2 jaw shapes in the shared eye / face lists.
//  Loaded after every other art file so earlier list indices never move.
// =====================================================================================
// ---- body types -------------------------------------------------------------------------------------------------------------
const MB_N=[['Slim / Delicate','ผอมบาง'],['Slim Athletic','ผอมกระชับ'],['Average','ปานกลาง'],['Athletic','นักกีฬา'],['Broad','ไหล่กว้าง']];
const MB_K=[[1.14,1.00,1.03,.93,0,2.8],[1.24,1.00,1.05,.97,.3,3],[1.29,1.06,1.09,1,.5,3.1],[1.36,1.04,1.09,1.04,.8,3.3],[1.44,1.11,1.13,1.08,1.1,3.6]];
const MB_T=MB_K.map(([sh,wa,hp])=>{const k=y=>y<=50?sh:y<=67?sh+(wa-sh)*(y-50)/17:y<=77?wa+(hp-wa)*(y-67)/10:hp;return symShape(ML_TORSO_L.map(([x,y])=>[50+(x-50)*k(y),y]))});
let ML_BT=2;
let mbBt=a=>{const v=a&&a.bt;return v>=0&&v<=4?v|0:2};
mlWith=function(on,fn){if(!on)return fn();const K=MB_K[ML_BT]||MB_K[2],t0=torsoD,l0=legProf,a0=armProf,s0=SHL.slice(),s1=SHR.slice(),sx=50-(14.8*K[0]-2.6);
 torsoD=MB_T[ML_BT]||ML_TORSO;legProf=t=>ML_LEG(t)*K[3];armProf=t=>ML_ARM(t)+K[4]+(t>.86?.35:0);SHL[0]=sx;SHL[1]=49.8;SHR[0]=100-sx;SHR[1]=49.8;
 try{return fn()}finally{torsoD=t0;legProf=l0;armProf=a0;SHL[0]=s0[0];SHL[1]=s0[1];SHR[0]=s1[0];SHR[1]=s1[1]}};
// male figures: head drawn 7% smaller (chin stays on the neck) for adult idol proportions
const mbNeck=(s,bt)=>{const h=MB_K[bt][5],H=h+.9;return s.replace('M46.9 34L53.1 34L54 46.4L46 46.4Z',`M${N2(50-h)} 34L${N2(50+h)} 34L${N2(50+H)} 46.4L${N2(50-H)} 46.4Z`)};
{const f=figBuild;figBuild=function(m,l,id){const a={...ap(m),...(l&&l.cd?{cd:l.cd}:{})};if(!mlIs(a))return f.apply(this,arguments);const b0=ML_BT;ML_BT=mbBt(a);try{return mbNeck(f.apply(this,arguments),ML_BT).split('translate(29 3) scale(0.42)').join('translate(30.4 5.1) scale(0.392)')}finally{ML_BT=b0}}}
{const f=ptBuild;ptBuild=function(m){const a=ap(m);if(!mlIs(a))return f.apply(this,arguments);const b0=ML_BT;ML_BT=mbBt(a);try{return mbNeck(f.apply(this,arguments),ML_BT)}finally{ML_BT=b0}}}
// ---- jaw shapes & eyes (shared lists) ---------------------------------------------------------------------------------------
const MF0=FACES.length;FACES.push([61,13.6,86.6],[59.4,10.6,87.4]);AP_FCN.push('Defined jaw','Sharp V jaw');
const ME0=EYG.length;
EYG.push([11.97,8.33,-2.6,0.9,0.3,0.8,0,0,0.92],[11.34,10.2,-1,0.95,0.1,1,0],[11.55,8.84,1,0.95,0,1,0,0,0.74],[11.13,10.2,2.8,1,0,1,0,0.6],[11.34,9.69,-3.4,0.95,0.2,0.9,0],[10.92,11.56,2,1.02,0,1.05,0,0.4],
 [11.76,9.01,-1.8,0.9,0.4,0.85,0,0,0.9],[11.97,9.35,-1.2,0.88,0.3,0.9,1,0,0.9],[11.13,11.22,-1.4,1,0,1,0],[12.18,7.99,-3,0.84,0.5,0.75,0,0,0.86],[10.71,12.07,0.6,1.05,0,1.05,0],[11.55,10.2,-0.8,0.95,0.25,0.95,1,0,0.95]);
EYN.push('Sharp narrow','Soft almond','Slim sleepy','Soft downturned','Cool upturned','Gentle puppy','Cool & confident','Elegant mature (slim)','Playful expressive','Slightly fierce','Youthful innocent','Refined prince');
{const f=dz;dz=function(m){const D=f.apply(this,arguments);try{if(mlIs(m&&m.ap))return{...D,es:D.es/.82*.85,ahoge:m.ap.ah!=null?D.ahoge:0}}catch(e){}return D}}

// ---- hairstyles --------------------------------------------------------------------------------------------------------------
// silhouettes: t crown top, w crown side (x), y where the side hair meets the face, back = back-hair shape, sk side locks, s lock length
const MH_SIL={
 short:{t:9,w:17,y:50,back:'short',sk:9,s:58,ears:1}, block:{t:6,w:18.8,y:46,back:'block',sk:9,s:54,ears:1},
 medium:{t:7.6,w:15.4,y:58,back:'med',sk:10,s:70}, fluffy:{t:5,w:14.4,y:58,back:'med',sk:10,s:70},
 wolf:{t:7,w:15,y:58,back:'wolf',sk:11,s:80}, mwolf:{t:6.6,w:14.6,y:60,back:'mwolf',sk:11,s:92}, mullet:{t:8,w:16.4,y:52,back:'mullet',sk:9,s:60,ears:1},
 shoulder:{t:7.4,w:15,y:60,back:'shoulder',sk:10,s:98}, long:{t:7.4,w:14.8,y:60,back:'long',sk:10,s:114}, volume:{t:3.6,w:13.8,y:56,back:'med',sk:10,s:66}};
// fringes: right temple -> left temple; 't' = lock tip
const MH_FR={
 clean:{e:[[76,50,'t'],[70,37],[66,51,'t'],[60,35],[56,52,'t'],[50,34],[45,52,'t'],[39,35],[34,51,'t'],[29,37],[24,49,'t']]},
 short:{e:[[76,45,'t'],[71,37],[67,46,'t'],[62,36],[58,47,'t'],[53,36],[49,47,'t'],[44,36],[40,47,'t'],[35,37],[31,46,'t'],[27,38],[24,45,'t']]},
 textured:{e:[[76,46,'t'],[72,36],[68,45,'t'],[64,33],[59,46,'t'],[55,32],[50,44,'t'],[46,32],[41,46,'t'],[36,33],[32,45,'t'],[28,35],[24,45,'t']]},
 spiky:{e:[[77,44,'t'],[72,32],[69,42,'t'],[63,28],[60,41,'t'],[54,27],[51,40,'t'],[45,27],[42,41,'t'],[36,28],[33,42,'t'],[28,32],[23,44,'t']]},
 messy:{e:[[77,48,'t'],[73,38],[70,52,'t'],[65,36],[60,47,'t'],[57,38],[53,54,'t'],[49,33],[43,49,'t'],[40,38],[35,53,'t'],[30,36],[25,47,'t']]},
 airy:{e:[[77,52,'t'],[74,40],[71,54,'t'],[67,38],[63,53,'t'],[59,37],[55,55,'t'],[52,38],[48,55,'t'],[44,37],[40,53,'t'],[36,38],[32,54,'t'],[28,40],[24,51,'t']]},
 middle:{e:[[77,58,'t'],[73,44],[68,52,'t'],[60,36],[55,46,'t'],[50.6,26],[49.4,26],[45,46,'t'],[40,36],[32,52,'t'],[27,44],[23,58,'t']],part:1},
 curtain:{e:[[78,64,'t'],[74,48],[69,56,'t'],[62,38],[56,48,'t'],[50.6,24],[49.4,24],[44,48,'t'],[38,38],[31,56,'t'],[26,48],[22,64,'t']],part:1},
 comma:{e:[[77,52,'t'],[72,38],[66,54,'t'],[61,36],[54,56,'t'],[51,42],[46,50,'t'],[43,38],[40,27],[34,39,'t'],[30,32],[25,45,'t']],part:1},
 side:{e:[[77,50,'t'],[72,38],[67,47,'t'],[61,33],[56,42,'t'],[49,29],[44,36,'t'],[38,24],[32,33,'t'],[27,30],[23,40,'t']],part:1},
 longside:{e:[[78,62,'t'],[73,46],[67,58,'t'],[60,38],[53,52,'t'],[46,32],[41,40,'t'],[37,24],[31,36,'t'],[26,32],[22,44,'t']],part:1},
 swept:{e:[[78,40],[73,30],[64,25],[57,24],[55,40,'t'],[53,25],[45,24],[36,26],[28,31],[22,40]],part:1},
 wet:{e:[[78,42],[72,30],[63,26],[59,44,'t'],[57,27],[50,25],[45,40,'t'],[43,26],[35,27],[27,32],[22,42]],part:1},
 airymid:{e:[[77,56,'t'],[74,42],[70,54,'t'],[64,38],[60,52,'t'],[55,36],[52,46,'t'],[50,30],[48,46,'t'],[45,36],[40,52,'t'],[36,38],[30,54,'t'],[26,42],[23,56,'t']]}};
// [name, Thai, silhouette, fringe, extra]
const MH_LIST=[
 ['Clean Idol Cut','ทรงไอดอลเรียบ','short','clean'],['Korean Two-Block','ทูบล็อกเกาหลี','block','clean'],['Fluffy Layered Hair','ผมซอยฟูเลเยอร์','fluffy','airy'],['Messy Short Hair','ผมสั้นยุ่ง','short','messy'],['Soft Short Layer','ผมสั้นซอยนุ่ม','short','airy'],
 ['Textured Crop','เท็กซ์เจอร์ครอป','short','textured'],['Classic Side Part','แสกข้างคลาสสิก','short','side'],['Short Fringe','หน้าม้าสั้น','short','short'],['Spiky Layered Hair','ผมเลเยอร์ชี้','block','spiky'],
 ['Korean Middle Part','แสกกลางเกาหลี','medium','middle'],['Comma Hair','ทรงคอมม่า','medium','comma'],['Soft Wolf Cut','วูล์ฟคัตนุ่ม','wolf','airymid'],['Curtain Hair','ผมม่านแหวกกลาง','medium','curtain'],['Airy Fringe','หน้าม้าโปร่ง','medium','airy'],
 ['Shaggy Layered Hair','ผมแชกกี้เลเยอร์','wolf','messy'],['Messy Perm','ดัดยุ่ง','fluffy','messy',{wave:1}],['Natural Wavy Hair','ผมลอนธรรมชาติ','medium','side',{wave:1}],['Side-Swept Layers','เลเยอร์ปัดข้าง','medium','longside'],
 ['Medium Wolf Cut','วูล์ฟคัตยาวปานกลาง','mwolf','middle'],['Long Layered Hair','ผมยาวเลเยอร์','long','curtain'],['Soft Mullet','มัลเล็ตนุ่ม','mullet','clean'],['Shoulder-Length Layers','เลเยอร์ประบ่า','shoulder','curtain'],
 ['Long Side Part','แสกข้างยาว','shoulder','longside'],['Half-Up Hairstyle (M)','ครึ่งรวบ (ชาย)','shoulder','middle',{knot:1}],['Low Ponytail (M)','หางม้าต่ำ (ชาย)','medium','curtain',{pony:1}],
 ['Voluminous Idol Hair','ผมไอดอลพองฟู','volume','airy'],['Styled Middle Part','แสกกลางจัดทรง','volume','middle'],['Wet-Look Hair','ผมเปียกเงา','block','wet'],['Textured Spiky Hair','ผมชี้เท็กซ์เจอร์','volume','spiky'],
 ['Elegant Swept-Back','เสยหลังหรู','medium','swept'],['Dramatic Layered Hair','เลเยอร์ดราม่า','mwolf','longside'],['Styled Wavy Hair','ผมลอนจัดทรง','volume','comma',{wave:1}]];
const MH_IDX={};
MH_LIST.slice(0,5).forEach((x,i)=>{BKN[ML_BK0+i]=x[0];MH_IDX[ML_BK0+i]=x});
const MH0=BKN.length;MH_LIST.slice(5).forEach((x,i)=>{BKN.push(x[0]);MH_IDX[MH0+i]=x});
const MH_ALL=Object.keys(MH_IDX).map(Number);
try{const T={};MH_LIST.forEach(x=>T[x[0]]=x[1]);MB_N.forEach(x=>T[x[0]]=x[1]);Object.assign(T,{'Defined jaw':'กรามชัด','Sharp V jaw':'หน้าวีเรียว','Sharp narrow':'ตาเรียวคม','Soft almond':'ตาอัลมอนด์นุ่ม','Slim sleepy':'ตาเรียวง่วง','Soft downturned':'ตาตกนุ่ม','Cool upturned':'ตาชี้ขึ้นเท่','Gentle puppy':'ตาลูกหมา','Cool & confident':'ตาเท่มั่นใจ','Elegant mature (slim)':'ตาผู้ใหญ่สง่า','Playful expressive':'ตาขี้เล่น','Slightly fierce':'ตาดุนิดๆ','Youthful innocent':'ตาใสซื่อ','Refined prince':'ตาเจ้าชาย','Body type':'รูปร่าง'});Object.assign(I18N_TH,T)}catch(e){}

const mhSil=x=>MH_SIL[x[2]];
function mhFront(x){const S=mhSil(x),F=MH_FR[x[3]],R=100-S.w,L=S.w,ty=x[3]=='swept'||x[3]=='wet'?40:39;
 const ix=S.y>52?4.6:1.6,E=[[R-ix,S.y],[78.6,ty],...F.e,[21.4,ty],[L+ix,S.y]];
 const d=`M50 ${S.t}C${50+22} ${S.t} ${R} ${S.t+12} ${R} ${S.t+34}C${R} ${S.y-10} ${R-ix*.4} ${S.y-4} ${R-ix} ${S.y}`+clumpEdge(E)+`C${L+ix*.4} ${S.y-4} ${L} ${S.y-10} ${L} ${S.t+34}C${L} ${S.t+12} ${50-22} ${S.t} 50 ${S.t}Z`;
 return{e:F.e,d,part:F.part}}
function mhBack(x,seed){const S=mhSil(x),X=x[4]||{},cv=X.wave?3.2:2,tp=(a,b,y,n,dp)=>clumpEdge(tipsRow(a,b,y,n,dp,seed,cv));let b;
 switch(S.back){
  case'short':b='M50 8C71 8 85 20 85 40C85 52 83 58 80 62L20 62C17 58 15 52 15 40C15 20 29 8 50 8Z';break;
  case'block':b='M50 5.6C71 5.6 83.8 18 83.8 38C83.8 49 82.4 55 79.6 58L20.4 58C17.6 55 16.2 49 16.2 38C16.2 18 29 5.6 50 5.6Z';break;
  case'med':b=`M50 ${S.t-.4}C72 ${S.t-.4} 86 20 86 42C86 56 84.8 66 81.4 74`+tp(81.4,18.6,74,6,3.6)+`C15.2 66 14 56 14 42C14 20 28 ${S.t-.4} 50 ${S.t-.4}Z`;break;
  case'wolf':b='M50 6.6C72 6.6 86 20 86 42C86 58 85 70 80 80'+clumpEdge([[80,80],[74,92,'t'],[68,88],[64,102,'t'],[58,95],[54,106,'t'],[50,97],[46,106,'t'],[42,95],[36,102,'t'],[32,88],[26,92,'t'],[20,80]])+'C15 70 14 58 14 42C14 20 28 6.6 50 6.6Z';break;
  case'mwolf':b='M50 6.2C72 6.2 86.4 20 86.4 42C86.4 62 86 78 81 90'+clumpEdge([[81,90],[75,104,'t'],[69,98],[65,114,'t'],[59,106],[55,118,'t'],[50,108],[45,118,'t'],[41,106],[35,114,'t'],[31,98],[25,104,'t'],[19,90]])+'C14 78 13.6 62 13.6 42C13.6 20 28 6.2 50 6.2Z';break;
  case'mullet':b='M50 8C71 8 85 20 85 40C85 52 83 60 78 66'+clumpEdge([[78,66],[71,92,'t'],[66,84],[61,108,'t'],[55,96],[50,110,'t'],[45,96],[39,108,'t'],[34,84],[29,92,'t'],[22,66]])+'C17 60 15 52 15 40C15 20 29 8 50 8Z';break;
  case'shoulder':b='M50 7C72 7 86 20 86 42C86 62 87.4 86 84.6 104'+tp(84.6,15.4,104,7,5)+'C12.6 86 14 62 14 42C14 20 28 7 50 7Z';break;
  default:b='M50 7C72 7 86 20 86 42C86 66 88 100 85.4 122'+tp(85.4,14.6,122,8,6)+'C12 100 14 66 14 42C14 20 28 7 50 7Z'}
 if(X.knot)b+='M50 -4.4C55.4 -4.4 58.6 -1 58.6 3.4C58.6 7.8 55.4 10.6 50 10.6C44.6 10.6 41.4 7.8 41.4 3.4C41.4 -1 44.6 -4.4 50 -4.4Z';
 const o={b,sk:S.sk==9?9:S.sk==11?11:10,s:S.s,ears:S.ears||0};if(X.pony)o.ftails=[[[80,70],[84,86],[84.4,104],[81,118],5.6,1.4]];return o}
{const f=backHair;backHair=function(bk,D,seed){const x=MH_IDX[bk];return x?mhBack(x,seed):f.apply(this,arguments)}}
{const f=sideLocks;sideLocks=function(kind,len,seed){if(kind!=9&&kind!=10&&kind!=11)return f.apply(this,arguments);const lk=(P,w0,w1)=>{const d=limbPath(limbPts(P,t=>w0+(w1-w0)*Math.pow(t,1.1),12),0,1,0,.6);return`<path d="${d}"/>`+mir(`<path d="${d}"/>`)};
 if(kind==9)return lk([[20.8,40],[21.4,49],[22.4,56]],4.6,.8);
 if(kind==10)return lk([[21.4,42],[19.8,(42+len)/2],[21.6,len]],5,.8);
 return lk([[18.4,48],[15.8,60],[16.4,len-8]],3.6,.6)+lk([[21.2,42],[18.8,58],[20.2,len]],5.6,.8)}}
// ap.fo=1: the player chose bangs for a men's style, so they replace the fringe the style brings
const mhOwnFt=a=>!!(a&&a.fo&&typeof a.ft=='number'&&BANGS[a.ft]);
{const f=bangD;bangD=F=>F&&F.d?F.d:f(F)}
{const f=headParts;headParts=function(m,ex,id,opt={}){const a=opt.a||apEff(m),x=MH_IDX[a&&a.bk];if(!x||mhOwnFt(a))return f.apply(this,arguments);BANGS.mx=mhFront(x);return f.call(this,m,ex,id,{...opt,a:{...a,ft:'mx'}})}}
// ---- picker: men's hairstyles get their own categories (first on male characters, last otherwise) ------------------------
const MH_GRP=[["Men's hairstyles · Short",['short','block','fluffy']],["Men's hairstyles · Medium",['medium','wolf','mwolf','mullet','volume']],["Men's hairstyles · Long",['shoulder','long']]];
const MH_GROUPS=MH_GRP.map(([g,sil])=>[g,MH_ALL.filter(i=>sil.includes(MH_IDX[i][2]))]).filter(g=>g[1].length);
try{const left=MH_ALL.filter(i=>!MH_GROUPS.some(g=>g[1].includes(i)));if(left.length)MH_GROUPS[1][1].push(...left);
 // drop them from any shared group so each style appears once
 BH_GROUPS.forEach(g=>{g[1]=g[1].filter(i=>!MH_IDX[i])});BH_GROUPS.push(...MH_GROUPS)}catch(e){console.error(e)}
try{Object.assign(I18N_TH,{"Men's hairstyles · Short":'ทรงผมผู้ชาย · สั้น',"Men's hairstyles · Medium":'ทรงผมผู้ชาย · กลาง',"Men's hairstyles · Long":'ทรงผมผู้ชาย · ยาว'})}catch(e){}
{const f=bhUiHtml;bhUiHtml=function(){const d=ui.draft,male=mlIs(d),w=g=>MH_GROUPS.includes(g)?(male?-1:1):0;
 const keep=BH_GROUPS.slice();BH_GROUPS.sort((a,b)=>w(a)-w(b));try{return f.apply(this,arguments)}finally{BH_GROUPS.splice(0,BH_GROUPS.length,...keep)}}}
