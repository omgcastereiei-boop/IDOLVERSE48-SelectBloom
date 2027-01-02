// =====================================================================================
//  Smart Unique Idol Appearance Generator
// -------------------------------------------------------------------------------------
//  Builds a whole facial identity from the parameters the renderer already supports (face outline, eye shape / size /
//  spacing / height, eyebrows, mouth) and compares it with every character of the game before it is accepted.
//   · fgVec    what is really drawn: widths of the outline at six heights, chin, eye opening, tilt, lashes, brows,
//              mouth, and the character's fixed traits (nose, mole, eye size and spacing from her ID)
//   · fgDist   weighted difference of two faces; hair and colours never count
//   · fgBeauty harmony check 0..100 (eyes inside the face, eye / brow / mouth / chin spacing, matching angles…)
//   · fgFace   draws candidates for the chosen styles, drops the unbalanced ones, keeps the one farthest from
//              everybody: members, graduates, applicants, trainees, BLOOM contestants, rival groups, this batch
//  Used for new applicants, new BLOOM contestants, new rival members and the Character Creator ("Smart Generator").
//  Appearance only. Existing characters are compared with, never changed. Player's choices: S.fgp {st,hc,aud}.
// =====================================================================================
const FG_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const fgRn=(a,b)=>a+Math.random()*(b-a),fgRi=(a,b)=>Math.round(fgRn(a,b)),fgSum=L=>L.reduce((a,b)=>a+b,0);
const fgPickW=(L,w)=>{const W=L.map(w),T=fgSum(W);let v=Math.random()*T;for(let i=0;i<L.length;i++){v-=W[i];if(v<=0)return L[i]}return L[L.length-1]};
// ---- beauty styles: wanted outline (J width at the jaw, C chin height), eyes (H opening, T tilt), brows, mouths, adjustments ----
const FG_ST=[
 ['classic','Classic Japanese Idol','ไอดอลญี่ปุ่นคลาสสิก',{J:[19.5,2],C:[85.5,1.1],H:[15,1.8],T:[-.4,1.8],br:[0,1,12,19,20],mt:[0,2,3,12],S:[-1,3],P:[-1,2],Y:[-1,2],k:['long','medium','pony','half']}],
 ['kawaii','Kawaii','คาวาอี้',{J:[21.3,1.3],C:[83.9,.8],H:[16.4,1.2],T:[.6,1.6],br:[6,10,23,27,1],mt:[7,0,4,11,6,3],S:[1,5],P:[0,4],Y:[0,3],k:['twin','half','bun','medium']}],
 ['elegant','Elegant Beauty','สวยสง่า',{J:[17.6,1.4],C:[86.5,.9],H:[12.4,1.1],T:[-2,1],br:[2,20,21,11,28],mt:[12,2,0],S:[-2,2],P:[-1,2],Y:[-2,1],k:['long','bun','half','braid']}],
 ['cool','Cool Beauty','สวยเท่',{J:[17,2],C:[87,.9],H:[10.9,1.3],T:[-3,1],br:[7,3,24,9,26],mt:[5,13,12,8],S:[-2,2],P:[-3,1],Y:[-3,0],k:['short','long','pony']}],
 ['girly','Girly','สาวหวาน',{J:[18.4,1.6],C:[85.3,.9],H:[15,1.3],T:[1.2,1.3],br:[1,6,20,8],mt:[0,4,7,3],S:[0,4],P:[-1,3],Y:[0,3],k:['long','half','twin','braid']}],
 ['natural','Natural Beauty','สวยธรรมชาติ',{J:[20.3,1.5],C:[85.3,.9],H:[11.8,1.7],T:[.2,1.3],br:[12,19,0,5,18],mt:[5,0,2,1],S:[-3,1],P:[-1,2],Y:[-1,1],k:['short','medium','pony']}],
 ['mature','Mature Beauty','สวยผู้ใหญ่',{J:[19.8,1.4],C:[86.8,1],H:[11.5,1.2],T:[-1.2,1.1],br:[11,28,22,2,7],mt:[12,5,8,13],S:[-2,1],P:[-1,2],Y:[-4,-1],k:['long','medium','bun']}],
 ['doll','Doll-like Beauty','สวยเหมือนตุ๊กตา',{J:[16.5,1.2],C:[85.8,1.1],H:[17.3,.9],T:[-.2,1.1],br:[10,27,4,17,6],mt:[6,8,0,11],S:[2,6],P:[1,4],Y:[0,3],mw:[-5,-1],k:['long','twin','half']}],
 ['fresh','Fresh and Innocent','สดใสไร้เดียงสา',{J:[21,1.4],C:[84.3,.9],H:[14.6,1.7],T:[1.2,1.3],br:[19,12,5,18,0],mt:[1,3,2,0],S:[-1,3],P:[0,3],Y:[0,3],k:['short','medium','pony','braid']}],
 ['chic','Chic and Sophisticated','ชิคมีระดับ',{J:[18,2.2],C:[86.7,.8],H:[11.8,1.2],T:[-2.7,.9],br:[24,3,28,22,4],mt:[13,5,12,8],S:[-2,2],P:[-2,1],Y:[-3,0],k:['short','long','bun']}],
 ['unique','Unique Idol','ไอดอลมีเอกลักษณ์',{J:[19,5],C:[86,3],H:[13,5],T:[0,4],br:[13,9,26,25,18,10,21],mt:[7,13,8,11,1],S:[-5,5],P:[-4,5],Y:[-3,3],k:['short','twin','braid','bun'],u:1}]];
// no style chosen: the idol looks come up more often than the sharp, grown-up ones
const FG_STW={classic:3,kawaii:3,girly:3,doll:2.4,fresh:2.6,natural:2.2,elegant:1.3,cool:.9,mature:.6,chic:.7,unique:.5};
const fgSt=k=>FG_ST.find(x=>x[0]==k);
// ---- hair colours the player can ask for --------------------------------------------------------------------------------
const FG_HC=[['n','Natural Colors','สีธรรมชาติ',[['black','Black','ดำ','#26242e'],['dbrown','Dark Brown','น้ำตาลเข้ม','#4a3026'],['brown','Brown','น้ำตาล','#6e4630'],['lbrown','Light Brown','น้ำตาลอ่อน','#a87650'],['abrown','Ash Brown','น้ำตาลหม่น','#857568'],['chest','Chestnut','เกาลัด','#8a4a34'],['nblonde','Natural Blonde','บลอนด์ธรรมชาติ','#e3c27c']]],
 ['p','Pastel Colors','สีพาสเทล',[['ppink','Pastel Pink','ชมพูพาสเทล','#f6a9c6'],['bpink','Baby Pink','เบบี้พิงก์','#fbcddc'],['lav','Lavender','ลาเวนเดอร์','#cdb9f0'],['ppurple','Pastel Purple','ม่วงพาสเทล','#b79ae6'],['mint','Mint Green','เขียวมิ้นต์','#a5e3c8'],['pblue','Pastel Blue','ฟ้าพาสเทล','#9cc4f2'],['bblue','Baby Blue','เบบี้บลู','#c3e2f8'],['peach','Peach','พีช','#fbc3a2'],['coral','Pastel Coral','คอรัลพาสเทล','#f8a598'],['pyellow','Pastel Yellow','เหลืองพาสเทล','#f6e59c'],['silver','Silver','เงิน','#cfd3de']]],
 ['f','Fantasy Colors','สีแฟนตาซี',[['hpink','Bright Pink','ชมพูสด','#f0529a'],['red','Red','แดง','#d23a46'],['blue','Blue','น้ำเงิน','#3a78dc'],['purple','Purple','ม่วง','#8148cc'],['green','Green','เขียว','#37a869'],['orange','Orange','ส้ม','#f0853a'],['plat','Platinum Blonde','แพลตินัมบลอนด์','#f1e6c4'],['wsilver','White Silver','ขาวเงิน','#eef0f6']]]];
const FG_RC=[['rn','Random Natural Color','สุ่มสีธรรมชาติ'],['rp','Random Pastel Color','สุ่มสีพาสเทล'],['rf','Random Fantasy Color','สุ่มสีแฟนตาซี'],['any','Any Color','สีไหนก็ได้']];
// how often each colour is drawn inside its group: idols are mostly dark and brown haired, strong colours are the exception
const FG_HCW={black:3.2,dbrown:3,brown:2.4,lbrown:1.5,abrown:1,chest:1.3,nblonde:.6,ppink:1.6,bpink:1.3,lav:1.2,mint:.5,pyellow:.5,coral:.7,peach:.9,hpink:1.3,red:1,plat:1.3,wsilver:.8,green:.3,orange:.5};
function fgHairCol(sel){const G=k=>FG_HC.find(g=>g[0]==k)[3],L=[];(sel||[]).forEach(k=>{if(k=='rn')L.push(G('n'));else if(k=='rp')L.push(G('p'));else if(k=='rf')L.push(G('f'));else FG_HC.forEach(g=>g[3].forEach(c=>{if(c[0]==k)L.push([c])}))});
 const g=L.length?L[Math.floor(Math.random()*L.length)]:G(fgPickW(['n','p','f'],k=>({n:.76,p:.16,f:.08})[k])),c=fgPickW(g,c=>FG_HCW[c[0]]||1);
 // a small personal shade inside the chosen colour
 const t=Math.random();return mixc(c[3],t<.5?'#ffffff':'#2a1420',Math.abs(t-.5)*.16)}
// ---- what is drawn ------------------------------------------------------------------------------------------------------
const FG_Y=[56,62,68,74,78,82],FG_OM=new Map();
function fgOutline(d){let R=FG_OM.get(d);if(R)return R;const P=[];let x=0,y=0;(d.match(/[MCQLZ][^MCQLZ]*/g)||[]).forEach(s=>{const n=(s.match(/-?[\d.]+/g)||[]).map(Number),c=s[0],st=c=='C'?6:c=='Q'?4:2;if(c=='Z')return;
  for(let i=0;i+st<=n.length;i+=st){const q=n.slice(i,i+st);for(let j=1;j<=16;j++){const t=j/16,u=1-t;P.push(c=='C'?[u*u*u*x+3*u*u*t*q[0]+3*u*t*t*q[2]+t*t*t*q[4],u*u*u*y+3*u*u*t*q[1]+3*u*t*t*q[3]+t*t*t*q[5]]:c=='Q'?[u*u*x+2*u*t*q[0]+t*t*q[2],u*u*y+2*u*t*q[1]+t*t*q[3]]:[x*(c=='M'?0:u)+q[0]*(c=='M'?1:t),y*(c=='M'?0:u)+q[1]*(c=='M'?1:t)])}x=q[st-2];y=q[st-1]}});
 const w=FG_Y.map(v=>{let m=0;for(let j=1;j<P.length;j++){const a=P[j-1],b=P[j];if((a[1]-v)*(b[1]-v)<=0&&a[1]!=b[1]){const k=a[0]+(b[0]-a[0])*(v-a[1])/(b[1]-a[1]);m=Math.max(m,Math.abs(k-50))}}return m});
 R={w,c:Math.max(...P.map(p=>p[1]))};FG_OM.set(d,R);return R}
const FG_D0={face:0,es:1.01,sp:0,mw:1.01,lash:1,nose:0,mole:0,fr:false};
const fgDz=(m,a)=>{if(!m||m.id==null)return FG_D0;try{return dz({id:m.id,hue:m.hue,ap:a})}catch(e){return FG_D0}};
// mouths that look alike share a family
const FG_MF=[0,1,1,2,3,4,5,6,7,8,2,3,1,9];
Object.assign(FG_MF,{15:0,16:1,50:4,53:1,54:1,62:3,78:0,84:1,93:4,97:2,99:1,103:0});
// the newer mouths and the looks they belong to
[[['classic','girly','fresh','natural'],[15,16,53,78,84,103]],[['kawaii','doll'],[15,54,62,78,97,103]],[['elegant','mature','chic','cool'],[50,53,93,99,62]],[['unique'],[54,62,97]]].forEach(([k,m])=>FG_ST.forEach(x=>{if(k.includes(x[0]))x[3].mt=x[3].mt.concat(m)}));
function fgVec(a,D){const O=fgOutline(apFaceD(a,D)),g=EYG[a.ey]||EYG[0],es=D.es*(1+faV(a,'feS')*.03),B=APBR[a.br]||APBR[0],bs=1+faV(a,'fbS')*.035,ln=(FB_LN[a.bln==null?1:a.bln]||1)*bs,mt=a.mt!=null?a.mt:-1,ms=1+faV(a,'fmS')*.04;
 return{w:O.w,c:O.c,W:g[0]*es,H:g[1]*es*(g[8]||1),T:g[2],pk:g[4]||0,lo:g[5]||1,ls:g[6]!=null?g[6]:D.lash,ir:g[3],dr:g[7]||0,sp:D.sp+faV(a,'feSp')*.32,y:faV(a,'feY')*.3,
  ba:B.arch*bs,bh:B.th*(FB_TH[a.bth==null?2:a.bth]||1)*bs,bt:B.tilt-(a.bag||0)*.55-faV(a,'fbA')*.2,bl:(B.li+B.lo)*ln,by:45.6-g[1]*.08-(a.bhy||0)*.7+faV(a,'fbY')*.3,bs:(a.bsp||0)*.6+faV(a,'fbSp')*.3,
  b:a.br,m:mt,mf:FG_MF[mt]!=null?FG_MF[mt]:-1,mw:D.mw*ms*(1+faV(a,'fmW')*.04),my:faV(a,'fmY')*.3,n:D.nose,mo:D.mole,fr:D.fr?1:0}}
function fgDist(p,q){const s=(a,b,u)=>{const d=(a-b)/u;return d*d};let t=0;for(let i=0;i<6;i++)t+=s(p.w[i],q.w[i],4.4);
 t+=s(p.c,q.c,1.9)+s(p.W,q.W,1.7)+s(p.H,q.H,1.5)+s(p.T,q.T,1.8)+s(p.sp,q.sp,1.5)+s(p.y,q.y,1.8)+s(p.pk,q.pk,1.2)+s(p.lo,q.lo,.5)+s(p.dr,q.dr,2)+s(p.ir,q.ir,.25);
 t+=s(p.ba,q.ba,2.6)+s(p.bh,q.bh,.9)+s(p.bt,q.bt,2.2)+s(p.bl,q.bl,4.5)+s(p.by,q.by,2.6)+s(p.bs,q.bs,2.4);
 t+=(p.ls!=q.ls?.1:0)+(p.mf!=q.mf?.7:p.m!=q.m?.15:0)+s(p.mw,q.mw,.5)+s(p.my,q.my,2.4)+(p.n!=q.n?.06:0)+(p.mo!=q.mo?.15:0)+(p.fr!=q.fr?.1:0);return Math.sqrt(t)}
// below this two characters read as the same person
const FG_MIN=1.6;
// ---- harmony ------------------------------------------------------------------------------------------------------------
let FG_MALE=0;
// how well a face follows the chosen styles, 0..1 (several styles: the average)
const fgFit=(v,P)=>fgSum(P.map(p=>(fgG(v.w[3],p.J)+fgG(v.c,p.C)+1.6*fgG(v.H,[p.H[0],p.H[1]*1.1])+1.6*fgG(v.T,p.T)+(p.br.includes(v.b)?.6:0)+(p.mt.includes(v.m)?.6:0))/6.4))/P.length;
function fgBeauty(v){let s=100;const out=(x,a,b,k)=>{if(x<a)s-=(a-x)*k;else if(x>b)s-=(x-b)*k},eb=61.5+v.y+v.H*.56;
 out(14.6+v.sp+v.W-v.w[1],-9,2.4,9);               // the eyes sit inside the face
 out(2*(14.6+v.sp-.86*v.W),8.2,13.8,6);            // distance between the eyes
 out(v.H,8.6,19.6,7);                              // opening
 out(76+v.my-eb,4.2,12.5,8);                       // eyes to mouth
 out(v.c-76-v.my,6.3,13.6,7);                      // mouth to chin
 out(61.5+v.y-v.H*.56-v.by,4.2,12,5);              // eyebrows to eyes
 out(v.mw,.78,1.32,40);
 out(v.bh,.4,1.9,14);
 if(v.T*v.bt<0)s-=Math.max(0,Math.min(Math.abs(v.T),Math.abs(v.bt))-1)*7;   // eye and eyebrow angles that fight
 if(v.w[4]>20&&v.H>15.5)s-=(v.H-15.5)*4;           // strong jaw with baby eyes
 if(v.w[3]<17&&v.bh>1.5)s-=10;                     // heavy brows on a delicate face
 if(v.w[3]>22&&v.H<9.6)s-=10;
 out(v.w[5],6,FG_MALE?30:15,6);                    // a flat, blocky chin
 if(v.c>88.5&&v.y<-.6)s-=8;                        // long face with high eyes
 return Math.max(0,Math.min(100,Math.round(s)))}
const FG_OK=90;
// ---- everybody who already has a face ---------------------------------------------------------------------------------------
let FG_NEW=[],FG_S=null;const FG_VC=new WeakMap();
const FG_FK=['fc','ey','br','mt','bth','bln','bhy','bag','bsp','feS','feX','feY','feSp','feD','feLX','feLY','feRX','feRY','fbS','fbX','fbY','fbSp','fbA','fmS','fmX','fmY','fmW','fmH'];
function fgVecOf(m,a){const k=(m&&m.id)+'|'+FG_FK.map(x=>a[x]==null?'':a[x]).join();let c=FG_VC.get(a);if(!c||c.k!=k){c={k,v:fgVec(a,fgDz(m,a))};FG_VC.set(a,c)}return c.v}
function fgAll(skip){const L=[],seen=new Set();if(typeof S=='undefined'||!S)return L;if(FG_S!==S){FG_S=S;FG_NEW=[]}
 const add=(m,a,nm)=>{if(!m||!a||typeof a!='object'||seen.has(a)||(skip!=null&&m.id===skip))return;seen.add(a);try{L.push({m,a,nm:nm||m.name||'',v:fgVecOf(m,a)})}catch(e){}};
 (S.members||[]).forEach(m=>add(m,ap(m)));(S.alumni||[]).forEach(m=>add(m,m.ap));(S.auds||[]).forEach(z=>(z.cands||[]).forEach(c=>c.m&&add(c.m,c.m.ap)));
 try{Object.values((S.bloom||{}).seasons||{}).forEach(Z=>(Z.cs||[]).forEach(c=>c.n&&add(c.n,c.n.ap)))}catch(e){}
 try{Object.values((S.ind||{}).A||{}).forEach(z=>(Array.isArray(z.mx)?z.mx:[]).forEach(r=>r&&add({id:r.pid,hue:(RV_HUE[z.id]??z.hue??330)|0,name:r.nm},r.ap)))}catch(e){}
 FG_NEW.forEach(x=>add(x.m||{},x.a));return L}
const fgNear=(v,L)=>{let b=null,d=1e9;for(const x of L){const k=fgDist(v,x.v);if(k<d){d=k;b=x}}return{d,x:b}};
// ---- one face -----------------------------------------------------------------------------------------------------------------
const FG_FCF=[0,1,2,3,5,6,7,8,9,11,12,13,14,17,21,23,25,26,27,28,29,30,31,32],FG_EYF=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,17,19,20,21,22,23,24,26,27,28,29,30,31,33,34,35,36,37,38,41,50,52,54,57,77],FG_BRF=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,17,18,19,20,21,22,23,24,25,26,27,28],FG_MTF=[0,1,2,3,4,5,6,7,8,11,12,13,15,16,50,53,54,62,78,84,93,97,99,103];
const fgG=(x,[t,s])=>Math.exp(-((x-t)*(x-t))/(2*s*s));
function fgFace(a0,o){const male=o.male,L=o.all||fgAll(o.skip),D=fgDz(o.m,a0),pool=male?(()=>{const P=gdrMalePools();return{fc:[...new Set(FB_POOL_M)],ey:[...new Set(P.ey),30,31,33,36,43,50,54,77],br:[FB_B0,FB_B0+1,FB_B0+2,FB_B0+5,FB_B0+7,FB_B0+9,FB_B0+11,14,15,16].filter(i=>APBR[i]),mt:[0,2,5,5,12,13,1,15,50,53,93,99]}})():{fc:FG_FCF,ey:FG_EYF,br:FG_BRF,mt:FG_MTF};
 // used less often = drawn more often
 const use=k=>{const n={};L.forEach(x=>{const q=x.a[k];n[q]=(n[q]||0)+1});const e=Math.max(1,L.length/pool[k].length);return i=>1/(.35+(n[i]||0)/e)},U={fc:use('fc'),ey:use('ey'),br:use('br'),mt:use('mt')};
 const chosen=(o.st||[]).map(fgSt).filter(Boolean);let best=null;
 for(let round=0;round<4;round++){for(let i=0;i<70;i++){
   const sts=chosen.length?chosen:[fgPickW(FG_ST,x=>FG_STW[x[0]]||1)],P=sts.map(x=>x[3]),one=()=>P[Math.floor(Math.random()*P.length)];
   // several styles: what suits all of them first, then what suits one of them
   const mixw=f=>{const w=P.map(f);return .02+fgSum(w)/w.length+1.5*Math.pow(w.reduce((x,y)=>x*y,1),1/w.length)},a={...a0};
   FG_FK.forEach(k=>delete a[k]);
   a.fc=fgPickW(pool.fc,k=>{const z=fgOutline(apFaceD({fc:k},D));return U.fc(k)*(male?1:mixw(p=>fgG(z.w[3],p.J)*fgG(z.c,p.C)))});
   a.ey=fgPickW(pool.ey,k=>{const g=EYG[k];return U.ey(k)*(male?mixw(p=>fgG(g[2],p.T)):mixw(p=>fgG(g[1]*(g[8]||1),p.H)*fgG(g[2],p.T)))});
   a.br=fgPickW(pool.br,k=>U.br(k)*(male?1:mixw(p=>p.br.includes(k)?1:.08)));a.mt=fgPickW(pool.mt,k=>U.mt(k)*mixw(p=>p.mt.includes(k)?1:.06));
   const w=round*.8,q=one(),R=r=>fgRi(r[0]-w,r[1]+w);
   a.feS=male?fgRi(-3,3):R(q.S);a.feSp=R(q.P);a.feY=R(q.Y);a.fmS=fgRi(-3,3);a.fmW=q.mw?R(q.mw):fgRi(-4,4);a.fmY=fgRi(-2,2);a.fbY=fgRi(-2,1);a.fbS=fgRi(-2,2);a.fbA=fgRi(-1,1);
   a.bth=male?fgPickW([1,2,3,4],k=>[0,1,3,3,1][k]):fgPickW([0,1,2,3],k=>[.6,1.4,1.6,.8][k]);a.bln=fgPickW([0,1,2],k=>k==1?2:1);a.bhy=fgPickW([-1,0,1],k=>k?1:2);a.bag=fgPickW([-1,0,1],k=>k?1:2);a.bsp=fgPickW([-1,0,1],k=>k?1:2);
   FG_FK.forEach(k=>{if(a[k]===0&&/^f[ebm][A-Z]/.test(k))delete a[k]});
   FG_MALE=male?1:0;const v=fgVec(a,D),b=fgBeauty(v);if(b<FG_OK&&!(best==null&&round==3&&i>60))continue;
   const n=fgNear(v,L),sc=Math.min(n.d,chosen.length?FG_MIN+.2:2.3)*1.5+(b-FG_OK)*.03+fgFit(v,P)*(chosen.length?2.2:1);if(!best||sc>best.sc)best={a,v,b,sc,d:n.d}}
  if(best&&best.d>=FG_MIN)break}
 return best}
// ---- hairstyles ------------------------------------------------------------------------------------------------------------------
// ---- hairstyles: which back hair, and which fringe suits it ----------------------------------------------------------------------------
let FG_HL=null;
const FG_NB=328,FG_NBM=431;   // first newer women's style / first newer men's style
// loud or very special styles are only drawn now and then
const FG_RARE=/afro|crimped|copper|natural curls|two colours|streaks|spiky|palm|rollers|beehive|pompadour|box braids|ringlets|baroque|cloud of|cornrow|dread|dense narrow|extra-long|top knot|braid ring|chains|drill|empress|swan|zigzag|four-strand/i;
function fgHairs(){if(FG_HL)return FG_HL;const L=[],seen=new Set(),kind=(n,base)=>/twin|pigtail/i.test(n)?'twin':/\bbuns?\b|chignon|updo|odango|top knot|loose knot/i.test(n)?'bun':/half-up|half-down|half twin|puffed half/i.test(n)?'half':/braid/i.test(n)?'braid':/ponytail/i.test(n)?'pony':base,
  add=(i,base,fan)=>{const n=BKN[i]||'';if(seen.has(i)||!n||i==13||MH_IDX[i]||/bald|buzz/i.test(n))return;seen.add(i);L.push({i,k:kind(n,base),fan,rare:FG_RARE.test(n),curl:/curl|wav|perm|ringlet|ripple/i.test(n)})};
 BH_GROUPS.forEach(([g,ids])=>{if(/^Men/.test(g))return;const fan=/^(Fantasy|Fairy)/.test(g),base=/short/i.test(g)?'short':/medium/i.test(g)?'medium':'long';ids.forEach(i=>{const n=BKN[i]||'';add(i,/^Straight/.test(g)&&/bob|shoulder/i.test(n)?(/bob/i.test(n)?'short':'medium'):base,fan)})});
 for(let i=FG_NB;i<FG_NBM&&i<BKN.length;i++){const n=BKN[i];add(i,/bob|short/i.test(n)&&!/long/i.test(n)?'short':/shoulder|lob\b|lob,|hush cut, flip|asymmetric/i.test(n)?'medium':'long',false)}
 return FG_HL=L}
// fringes by how much of the forehead they show
const FG_FR={full:[1,2,3,4,6,7,8,11,12,15,16,17,18,19,20,22,24,25,27,28,29,54,64,66,67,70,72,82,193,194,197,199,200,216],part:[14,51,55,58,59,63,65,71,73,196,198],side:[13,38,50,57,60,62,68,74,201,202,203,215],curt:[41,42,187,188,189,209,213],open:[36,37,43,53,75,81,191,192,207],curl:[190,210,211,212]};
const FG_FK2=Object.keys(FG_FR),FG_HIME=195;
function fgFringe(h,P,nf){const has=q=>P.some(p=>q.includes((FG_ST.find(x=>x[3]===p)||[])[0])),n=BKN[h.i]||'';
 if(/hime/i.test(n)&&Math.random()<.6)return FG_HIME;
 const w={full:4.4,part:2.6,side:2.2,curt:3.2,open:.7,curl:h.curl?1.6:0};
 if(has(['elegant','mature','chic','cool'])){w.open*=3;w.curt*=1.5;w.side*=1.8;w.full*=.6}if(has(['kawaii','doll','fresh','classic'])){w.full*=1.7;w.open*=.3}
 if(/full fringe|blunt/i.test(n)){w.full*=6}else if(/centre part|center part|sleek|slick|parted|updo|chignon|crown braid|ballerina/i.test(n)){w.open*=3;w.curt*=2;w.full*=.5}
 if(/one side|one shoulder|side part|side-part|swept/i.test(n))w.side*=3;
 const k=fgPickW(FG_FK2,q=>w[q]);return fgPickW(FG_FR[k].filter(i=>FTN[i]!=null),i=>1/(1+2*(nf[i]||0)))}
// the men's newer cuts come as a back + the fringe drawn for it
const FG_MPAIR={431:217,432:218,433:219,434:220,435:221,437:223,438:224,439:225,441:227,442:228,443:230,444:231,445:232,447:235,448:237,449:236,450:234,452:228,453:217,454:231,455:229,456:217,457:234,458:229,459:218,461:217,468:242};
const FG_MRARE=new Set([437,439,441,445,450,454,457,458,459,461,468,179,186,187,189,214,215,220,224,227,228,229]),FG_MOLD=new Set([74,75,77,78,80,81,82,83]);
function fgHair(a,o){const L=o.all||fgAll(o.skip),cnt=(k)=>{const n={};L.forEach(x=>{const q=x.a[k];n[q]=(n[q]||0)+1});return n},nb=cnt('bk'),nf=cnt('ft');delete a.bkx;
 if(o.male){const P=gdrMalePools(),pool=[...new Set(P.bk)].filter(i=>!MH_IDX[i]||i>=170||FG_MOLD.has(i)).concat(Object.keys(FG_MPAIR).map(Number).filter(i=>BKN[i]!=null));
  a.bk=fgPickW(pool,i=>(FG_MRARE.has(i)?.25:FG_MOLD.has(i)?.5:1)/(1+4*(nb[i]||0)));a.ft=FG_MPAIR[a.bk]!=null?FG_MPAIR[a.bk]:fgPickW([...new Set(P.ft)],i=>1/(1+(nf[i]||0)));a.sx=0;a.ah=Math.random()<.9?0:1;return a}
 const H=fgHairs(),P=(o.st||[]).map(fgSt).filter(Boolean).map(x=>x[3]),kind={};H.forEach(h=>kind[h.i]=h.k);
 const nk={};L.forEach(x=>{const k=kind[x.a.bk];if(k)nk[k]=(nk[k]||0)+1});const KS=['short','medium','long','pony','twin','half','braid','bun'],W={short:1.3,medium:1.7,long:2.2,pony:.9,twin:.8,half:.9,braid:.5,bun:.45},tot=Math.max(1,fgSum(Object.values(nk)));
 const k=fgPickW(KS,q=>W[q]/(.3+(nk[q]||0)/tot*8)*(P.length?(P.some(p=>p.k.includes(q))?3:.5):1)),fan=P.some(p=>p.u||p===fgSt('doll')[3]),C=H.filter(h=>h.k==k&&(!h.fan||fan));
 const h=fgPickW(C,h=>(h.rare?.12:1)*(h.fan?.5:1)/(1+5*(nb[h.i]||0)));a.bk=h.i;const fh=fhOf(a.bk);
 // a collection style keeps the fringe drawn with it about half of the time
 a.ft=fh>=0&&Math.random()<.5?FH_FT+fh:fgFringe(h,P,nf);
 a.sx=Math.random()<.86||fh>=0||h.i>=FG_NB||a.ft>=187?0:fgPickW([1,2,3,4,5,6,7,9,10,11,12,13,14,16,17],()=>1);a.ah=Math.random()<.9?0:fgRi(1,AP_AHN.length-1);return a}
const FG_EK=['ec','ecx','lens','lensB','lensI','lensS','lensP','lensD','lensPu','lensE'];
// natural brown and hazel eyes first; then a soft coloured contact lens; then a tone taken from the hair
function fgEyeTone(h){const J=(a,b)=>a+Math.random()*(b-a),n=parseInt((h||'#333333').slice(1),16),r=n>>16,g=n>>8&255,b=n&255,X=Math.max(r,g,b),N=Math.min(r,g,b),sat=X?(X-N)/X:0,hu=X==N?0:(X==r?(g-b)/(X-N)*60+360:X==g?(b-r)/(X-N)*60+120:(r-g)/(X-N)*60+240)%360,nat=sat<.2||(hu<48||hu>350)&&X<215;
 const v=Math.random();if(!nat&&v<.4)return AC_HSL(hu+J(-12,12),J(38,58),J(40,52));
 if(v<.76)return fgPickW([0,1,2],k=>[3,2.4,1][k])==0?AC_HSL(J(18,28),J(38,55),J(22,30)):Math.random()<.7?AC_HSL(J(20,32),J(42,58),J(30,40)):AC_HSL(J(32,42),J(48,62),J(38,46));
 const c=fgPickW([[208,40,48],[222,30,50],[190,32,44],[150,28,40],[268,32,50],[334,40,54],[215,12,40],[30,60,48]],x=>x[0]==334||x[0]==150?.6:1);return AC_HSL(c[0]+J(-8,8),c[1]+J(-6,8),c[2]+J(-4,4))}
function fgEyeCol(a){FG_EK.forEach(k=>delete a[k]);a.ec=rnd(0,EC.length-1);a.ecx=fgEyeTone(a.hcx||(HC[a.hc]||HC[0])[1]);if(Math.random()<.08)a.lensD=Math.floor(Math.random()*9);return a}
// what: all · face · hair · hc · eyes ; lk = locks {face,hair,hc,ec}. Returns the changed appearance (a is not modified)
function fgMake(a0,what,o={}){const lk=o.lk||{},male=(o.male!=null?o.male:a0.gd=='m'),all=fgAll(o.skip),q={...o,male,all};let a={...a0},r=null;
 if((what=='all'||what=='face')&&!lk.face){r=fgFace(a,q);if(r)a=r.a;a.mo=fgPickW([0,2,3,4],k=>[5,0,3,1,1.5][k]);if(what=='all'&&o.skin){a.sk=fgPickW([0,1,2,3,4],k=>[3,3.4,2,.8,.5][k]);delete a.skx}}
 FG_MALE=male?1:0;if(what=='eyes'&&!lk.face){const fk=FG_FK.filter(k=>!['ey','feS','feSp','feY'].includes(k));let best=null;for(let i=0;i<4;i++){const c=fgFace(a,q);if(!c)continue;const t={...a,ey:c.a.ey};['feS','feSp','feY'].forEach(k=>{if(c.a[k])t[k]=c.a[k];else delete t[k]});const v=fgVec(t,fgDz(o.m,t)),b=fgBeauty(v),s=Math.min(3,fgNear(v,all).d)+b*.05+(t.ey!=a.ey?1:0);if(!best||s>best.s)best={s,a:t}}if(best)a=best.a}
 if((what=='all'||what=='hair')&&!lk.hair)fgHair(a,q);
 if((what=='all'||what=='hc')&&!lk.hc){a.hcx=fgHairCol(o.hc);delete a.hc2x}
 if((what=='all'||what=='eyes')&&!lk.ec)fgEyeCol(a);
 return a}
const fgKeep=(m,a)=>{FG_NEW.push({m,a});if(FG_NEW.length>400)FG_NEW.shift()};
// ---- new characters -----------------------------------------------------------------------------------------------------------------
const fgPref=()=>{const p=S&&S.fgp;return p&&p.aud?{st:p.st||[],hc:p.hc||[]}:null};
// looks made here are complete: the later catalogues must not fold their hair, eyes and mouth back to the old ones
const FG_MADE=new WeakSet();
let FG_OFF=0,FG_MK=null;
{const f=mk;mk=function(){return FG_MK=f.apply(this,arguments)}}
function fgNewAp(a,m){const P=fgPref(),r=fgMake(a,'all',{m,male:false,st:P?P.st:[],hc:P?P.hc:[]});FG_MADE.add(r);return r}
{const f=rapp;rapp=function(){const a=f.apply(this,arguments);if(FG_OFF||typeof S=='undefined'||!S)return a;try{const m=FG_MK&&FG_MK.id===S.nid&&!FG_MK.ap?FG_MK:null,r=fgNewAp(a,m);fgKeep(m,r);return r}catch(e){console.error('face gen',e);return a}}}
if(typeof blMkNpc=='function'){const f=blMkNpc;blMkNpc=function(){FG_OFF++;let n;try{n=f.apply(this,arguments)}finally{FG_OFF--}try{n.ap=fgNewAp(n.ap,n);fgKeep(n,n.ap)}catch(e){console.error('face gen',e)}return n}}
if(typeof rvMem=='function'){const f=rvMem;rvMem=function(a){const r=f.apply(this,arguments);try{const m={id:r.pid,hue:(RV_HUE[a.id]??a.hue??330)|0,name:r.nm},male=indSexOf(a)=='m';r.ap=fgMake(r.ap,'face',{m,male});fgKeep(m,r.ap)}catch(e){console.error('face gen',e)}return r}}
{const f=gdrMaleAp;gdrMaleAp=function(a0){const a=f.apply(this,arguments);if(FG_OFF||typeof S=='undefined'||!S)return a;try{FG_NEW=FG_NEW.filter(x=>x.a!==a0);let m=null;if(a0)(S.auds||[]).forEach(z=>(z.cands||[]).forEach(c=>{if(c.m&&c.m.ap===a0)m=c.m}));
  let r=fgMake(a,'face',{m,male:true,skip:m?m.id:null});r=fgHair(r,{male:true});r.mo=a.mo;if(a0&&!FG_OFF){r.hcx=fgHairCol([]);delete r.hc2x;fgEyeCol(r)}fgKeep(m,r);return r}catch(e){console.error('face gen',e);return a}}}
// the model of the costume pages is not a new character
if(typeof pdcModel=='function'){const f=pdcModel;pdcModel=function(){FG_OFF++;try{return f.apply(this,arguments)}finally{FG_OFF--}}}

// ---- Character Creator › Smart Generator ------------------------------------------------------------------------------------------------
const fgP=()=>{if(!S.fgp||typeof S.fgp!='object')S.fgp={st:[],hc:[]};const p=S.fgp;if(!Array.isArray(p.st))p.st=[];if(!Array.isArray(p.hc))p.hc=[];return p};
const fgLk=()=>ui.fgLk=ui.fgLk||{};
function fgTogSt(k){const p=fgP();p.st=p.st.includes(k)?p.st.filter(x=>x!=k):[...p.st,k];render()}
function fgTogHc(k){const p=fgP();p.hc=k=='any'?[]:p.hc.includes(k)?p.hc.filter(x=>x!=k):[...p.hc,k];render()}
function fgTogLk(k){const l=fgLk();l[k]=!l[k];render()}
function fgAud(v){fgP().aud=!!v;render()}
function fgRoll(what){const m=get(ui.cm);if(!m||!ui.draft)return;const p=fgP(),lk=fgLk(),L={all:['face','hair','hc','ec'],face:['face'],hair:['hair'],hc:['hc'],eyes:['face','ec']}[what];
 if(L.every(k=>lk[k]))return toast(FG_T('That part is locked. Unlock it first.','ส่วนนี้ล็อกอยู่ ปลดล็อกก่อนจึงจะสุ่มได้'),'err');
 const a=fgMake(ui.draft,what,{m,skip:m.id,st:p.st,hc:p.hc,lk,skin:1});faHist();ui.draft=a;render()}
rndAp=function(){fgRoll('all')};
// undo steps belong to one member
{const f=cmSel;cmSel=function(){ui.faH=null;return f.apply(this,arguments)}}
function fgInfo(){const m=get(ui.cm),d=ui.draft;FG_MALE=d.gd=='m'?1:0;const v=fgVec(d,fgDz(m,d)),b=fgBeauty(v),n=fgNear(v,fgAll(m.id)),sim=n.x?Math.max(0,Math.min(99,Math.round(100*Math.exp(-n.d*n.d/3.2)))):0,ok=!n.x||n.d>=FG_MIN;
 return`<div class="c fginfo"><div class="fgnum"><span>${FG_T('Facial harmony','ความสมดุลของใบหน้า')}</span><b>${b}/100</b></div>${n.x?`<div class="fgnum"><span>${FG_T('Most similar face','คนที่หน้าคล้ายที่สุด')}</span><b data-notr>${esc(n.x.nm||FG_T('another new character','ตัวละครใหม่อีกคน'))} · ${sim}%</b></div><div class="fgnear">${pt({...m,_x:1,ap:d},84,0,'8 -2 84 96')}${pt({...n.x.m,_x:1,ap:n.x.a},84,0,'8 -2 84 96')}</div>`:''}<p class="st">${ok?FG_T('This face is clearly different from everyone in the game.','ใบหน้านี้ต่างจากทุกคนในเกมอย่างชัดเจน'):FG_T('This face is close to someone else. Randomize the face for a more distinct one.','ใบหน้านี้ใกล้เคียงกับคนอื่น กดสุ่มใบหน้าเพื่อให้ต่างมากขึ้น')}</p></div>`}
function fgPanel(){const p=fgP(),lk=fgLk(),H=ui.faH||{u:[],r:[]},chip=(on,fn,l,c)=>`<button class="b s fgc ${on?'on p':''}" aria-pressed="${!!on}" onclick="${fn}">${c?`<i style="background:${c}"></i>`:''}${l}</button>`,bt=(k,en,th,c='')=>`<button class="b ${c}" onclick="fgRoll('${k}')">${FG_T(en,th)}</button>`,lb=(k,en,th)=>`<label class="fglk"><input type="checkbox" ${lk[k]?'checked':''} onchange="fgTogLk('${k}')"> ${FG_T(en,th)}</label>`;
 return`<div class="fgp" data-notr><div class="c"><b>${FG_T('Randomize','สุ่ม')}</b><div class="row fgb">${bt('all','Randomize All','สุ่มทั้งหมด','p')}${bt('face','Randomize Face','สุ่มใบหน้า')}${bt('hair','Randomize Hairstyle','สุ่มทรงผม')}${bt('hc','Randomize Hair Color','สุ่มสีผม')}${bt('eyes','Randomize Eyes','สุ่มดวงตา')}</div>
 <div class="fglks">${lb('face','Lock Face','ล็อกใบหน้า')}${lb('hair','Lock Hairstyle','ล็อกทรงผม')}${lb('hc','Lock Hair Color','ล็อกสีผม')}${lb('ec','Lock Eye Color','ล็อกสีตา')}</div><div class="row"><button class="b s" ${H.u.length?'':'disabled'} onclick="faUndo()">${FG_T('Undo','ย้อนกลับ')}</button><button class="b s" ${H.r.length?'':'disabled'} onclick="faRedo()">${FG_T('Redo','ทำซ้ำ')}</button></div>
 <p class="st">${FG_T('The outfit is kept. Nothing is saved until you press Confirm & Save.','ชุดไม่เปลี่ยน และยังไม่บันทึกจนกว่าจะกดยืนยันและบันทึก')}</p></div>${fgInfo()}
 <div class="c"><b>${FG_T('Appearance style','สไตล์ความสวย')}</b><p class="st">${FG_T('Changes the real face structure. Choose one or several; none = a different direction every time.','มีผลกับโครงหน้าจริง เลือกได้หลายแบบ ถ้าไม่เลือก จะได้แนวใหม่ทุกครั้ง')}</p><div class="fgcs">${FG_ST.map(x=>chip(p.st.includes(x[0]),`fgTogSt('${x[0]}')`,FG_T(x[1],x[2]))).join('')}</div></div>
 <div class="c"><b>${FG_T('Hair color','สีผม')}</b><div class="fgcs">${FG_RC.map(x=>chip(x[0]=='any'?!p.hc.length:p.hc.includes(x[0]),`fgTogHc('${x[0]}')`,FG_T(x[1],x[2]))).join('')}</div>${FG_HC.map(g=>`<div class="st fgh">${FG_T(g[1],g[2])}</div><div class="fgcs">${g[3].map(c=>chip(p.hc.includes(c[0]),`fgTogHc('${c[0]}')`,FG_T(c[1],c[2]),c[3])).join('')}</div>`).join('')}</div>
 <div class="c"><label class="fglk"><input type="checkbox" ${p.aud?'checked':''} onchange="fgAud(this.checked)"> ${FG_T('Use these styles and hair colors for new characters too','ใช้สไตล์และสีผมนี้กับตัวละครใหม่ด้วย')}</label><p class="st">${FG_T('Applies to the looks of female applicants and new BLOOM contestants created from now on. Off = every style and color.','มีผลกับหน้าตาผู้สมัครหญิงและผู้เข้าแข่งขัน BLOOM ที่สร้างหลังจากนี้ ถ้าปิดไว้จะสุ่มทุกสไตล์และทุกสี')}</p></div></div>`}
{const f=apBody;apBody=function(cat){if(cat=='gen'&&ui.draft)try{return fgPanel()}catch(e){console.error(e);return''}return f.apply(this,arguments)}}
AP_CATS.unshift(['gen','Smart Generator']);I18N_TH['Smart Generator']='สุ่มหน้าไม่ซ้ำ';
