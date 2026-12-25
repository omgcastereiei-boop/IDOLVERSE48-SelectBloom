// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Hairstyle Collection 2 (new styles only)
// -------------------------------------------------------------------------------------
//  Adds a large set of NEW hairstyles after every existing one (existing styles and their numbers are untouched).
//  Each new style is its own back-hair design (silhouette, length, volume, texture, layers, tails, buns, braids)
//  and many of them have substantial FRONT sections: hair falling over one or both shoulders onto the chest,
//  braids hanging in front, curls resting on the costume. Front sections are drawn in the "over" layer of the
//  head, which the figure draws after the body, the clothing and the costume's top layer, so they always lie
//  over the clothes; the rest of the hair stays behind the character.
//  Options saved on the appearance (old saves simply do not have them):
//   · a.hfs  front hair: 'b' both sides (default) · 'l' character's left only · 'r' character's right only · 'n' none
//            (a section that is not in front falls behind the shoulder instead)
//   · a.hps  side ponytail / asymmetric styles: 'l' character's left (default) · 'r' character's right
//  The character's own left is the viewer's right (x > 50 in the head drawing).
// =====================================================================================
const HX_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
let HX_A=null;            // appearance being drawn (set around headParts)
const HXS={};              // index -> {n,th,g,f,fr,ps}
const HX_LIST=[];
// ---- helpers ---------------------------------------------------------------------------------------------------------
// X mirrors for the right-side variant; tails are built for the character's LEFT (x > 50) by default
const hxM=(P,mir)=>mir?P.map(([x,y])=>[100-x,y]):P;
const hxTl=(P,W,o,mir)=>tl(hxM(P,mir),W,o);
// a substantial front section falling over the shoulder (left side of the character = x>50)
//  len: end y · W width · o tail options · st: start point · bow: how far it swings out over the shoulder
function hxFront(len,W,o={},st=[77,66],bow=7,mir=false){const x=Math.max(st[0],79),y=Math.max(st[1],76),P=[[x+3.5,y-22],[x+3,y-8],[x+bow*.55,y+14],[x+bow*.8,y+38],[x+bow*.6,(y+38+len)/2],[x+bow*.25,len]];return hxTl(P,W,{...o,f:1,fr:1,lk:1},mir)}
const hxFrontBoth=(len,W,o,st,bow)=>[hxFront(len,W,o,st,bow,false),hxFront(len,W,o,st,bow,true)];
// a short side ponytail high on the head, hanging behind the shoulder
const hxSideTail=(len,W,o={},hy=30,mir=false)=>hxTl([[82,hy],[96,hy+6],[101,hy+34],[98,len*.62],[93,len]],W,{...o,ps:1},mir);
// side ponytail tied low and brought over the shoulder to the front
const hxSideFront=(len,W,o={},mir=false)=>hxTl([[84,62],[84,76],[86,94],[88,112],[86,(112+len)/2],[83,len]],W,{...o,f:1,fr:1,ps:1},mir);
const hxHi=(len,W,o={},hy=6)=>tl([[52,hy],[66,hy-10],[84,6],[92,40],[92,len*.6],[88,len]],W,o);         // high ponytail (behind)
const hxLo=(len,W,o={})=>tl([[50,74],[50,88],[51,110],[50,len*.7],[50,len]],W,{...o,back:1});              // low ponytail straight down the back
const hxHead=BH_HEAD,hxHead2=BH_HEAD2;
const hxAdd=(n,th,g,f,meta={})=>HX_LIST.push({n,th,g,f,...meta});
// ---- the collection -------------------------------------------------------------------------------------------------
// builder (s seed, mir right-side variant) -> back-hair object (b silhouette, lay layers, vt tails, parts buns, tie, sk side locks, s length)
// ===== Long =====
hxAdd('Extra-long straight','ยาวพิเศษตรงสลวย','Long · new',(s)=>({b:bhMass({L:200,n:9,dp:3,cv:4},s),sk:1,s:150}));
hxAdd('Long hair over both shoulders','ผมยาวพาดไหล่สองข้าง','Long · new',(s)=>({b:bhMass({L:170,n:8,dp:4,cv:5},s),vt:hxFrontBoth(150,20,{n:4}),sk:3,s:140}),{fr:1});
hxAdd('Long hair over one shoulder','ผมยาวรวบพาดไหล่ข้างเดียว','Long · new',(s,mir)=>({b:bhMass({L:150,La:118,n:8,dp:5},s),vt:[hxFront(168,26,{n:6,wave:1.4},[74,64],9,mir)],sk:1,s:130}),{fr:1,ps:1});
hxAdd('Thick wavy side sweep','ผมหยักศกหนาปัดข้าง','Long · new',(s,mir)=>({b:bhMass({L:156,n:8,dp:6,fl:5,wave:3},s),vt:[hxFront(162,28,{n:6,wave:4,loose:1},[73,62],11,mir)],sk:2,s:132}),{fr:1,ps:1});
hxAdd('Long soft waves','ลอนยาวนุ่มฟู','Long · new',(s)=>({b:bhMass({L:172,n:8,dp:7,fl:7,wave:4.5},s),lay:[bhMass({L:132,n:8,dp:6,fl:4,wave:3.5},s+1)],sk:2,s:140}));
hxAdd('Large soft curls','ลอนใหญ่ปลายม้วน','Long · new',(s)=>({b:bhMass({L:164,n:7,dp:5,fl:8,cur:10},s),vt:hxFrontBoth(150,20,{cur:1,n:4},[76,64],8),sk:2,s:132,curl:1}),{fr:1});
hxAdd('Spiral curls','ลอนเกลียวสปริง','Long · new',(s)=>({b:bhMass({L:150,n:7,dp:4,fl:9,cur:6},s),lay:[bhMass({L:120,n:7,dp:4,fl:6,cur:5},s+3)],sk:5,s:124,curl:1}));
hxAdd('Loose curls over the chest','ลอนหลวมพาดอก','Long · new',(s)=>({b:bhMass({L:158,n:8,dp:5,fl:6,wave:2,cur:7},s),vt:hxFrontBoth(142,24,{cur:1,loose:1,n:5},[75,66],10),sk:2,s:130}),{fr:1});
hxAdd('Hime cut, extra long','ฮิเมะคัตยาวพิเศษ','Long · new',(s)=>({b:bhMass({L:196,n:12,dp:1.4},s),vt:hxFrontBoth(112,13,{n:2},[80,58],2),sk:3,s:150}),{fr:1});
hxAdd('Butterfly cut','บัตเตอร์ฟลายคัต','Long · new',(s)=>({b:bhMass({L:162,n:9,dp:6,fl:4,out:5},s),lay:[bhMass({L:120,n:9,dp:7,out:6,top:1},s+1),bhMass({L:92,n:8,dp:6,out:5,top:-1},s+2)],vt:hxFrontBoth(120,17,{n:4,wave:1.4},[78,60],6),sk:4,s:134}),{fr:1});
hxAdd('Deep V-cut layers','ผมยาวทรงวีลึก','Long · new',(s)=>({b:bhMass({L:180,n:12,dp:6,v:46},s),lay:[bhMass({L:120,n:10,dp:6,v:20},s+1)],sk:1,s:140}));
hxAdd('Long hair, inward ends','ผมยาวปลายงุ้มเข้า','Long · new',(s)=>({b:bhMass({L:166,n:6,dp:2.4,cv:8,inw:9,fl:3},s),sk:1,s:136}));
hxAdd('Long uneven asymmetry','ผมยาวไม่เท่ากันสองข้าง','Long · new',(s,mir)=>({b:bhMass(mir?{L:122,La:180,n:9,dp:6}:{L:180,La:122,n:9,dp:6},s),vt:[hxFront(176,22,{n:5},[76,64],8,mir)],sk:4,s:136}),{fr:1,ps:1});
hxAdd('Feathered long wolf','วูล์ฟคัตยาวซอยขนนก','Long · new',(s)=>({b:bhMass({L:120,n:11,dp:12,fl:5},s),vt:[tl([[20,74],[11,108],[9,150],[13,186]],13,{back:1,n:4}),tl([[80,74],[89,108],[91,150],[87,186]],13,{back:1,n:4})],lay:[bhMass({L:90,n:10,dp:11,top:2},s+1)],sk:4,s:126}));
// ===== Medium & short =====
hxAdd('French bob','เฟรนช์บ็อบ','Short · new',(s)=>({b:bhMass({L:70,n:5,dp:1.8,cv:2,fl:4,inw:4,top:2},s),sk:5,s:66,ears:0}));
hxAdd('Layered bob, flipped ends','บ็อบซอยชั้นปลายเชิด','Short · new',(s)=>({b:bhMass({L:90,n:7,dp:4,out:9,fl:4},s),lay:[bhMass({L:74,n:7,dp:5,out:6},s+1)],sk:0,s:84}));
hxAdd('Shaggy bob','แชกกี้บ็อบ','Short · new',(s)=>({b:bhMass({L:88,n:11,dp:9,fl:5,wave:1.6},s),lay:[bhMass({L:70,n:10,dp:8,fl:3,top:1},s+2)],sk:4,s:84}));
hxAdd('Long bob (lob)','ลอบ (บ็อบยาว)','Medium · new',(s)=>({b:bhMass({L:100,n:8,dp:2,cv:3},s),sk:3,s:96}));
hxAdd('Lob over the shoulders','ลอบพาดไหล่หน้า','Medium · new',(s)=>({b:bhMass({L:92,n:8,dp:3,cv:2},s),vt:hxFrontBoth(110,18,{n:4,inw:1},[77,62],5),sk:3,s:96}),{fr:1});
hxAdd('Shoulder-length curls','ลอนประบ่า','Medium · new',(s)=>({b:bhMass({L:104,n:7,dp:4,fl:7,wave:2.2},s),vt:[tl([[85,56],[90,72],[92,90],[90,106]],13,{cur:1,n:3}),tl([[15,56],[10,72],[8,90],[10,106]],13,{cur:1,n:3})],sk:5,s:100}));
hxAdd('Shoulder flip-out','ประบ่าปลายเชิดออก','Medium · new',(s)=>({b:bhMass({L:102,n:6,dp:2,out:12,fl:2},s),vt:[tl([[16,92],[8,100],[4,104]],9,{n:2}),tl([[84,92],[92,100],[96,104]],9,{n:2})],sk:1,s:98}));
hxAdd('Medium inward curl','ประบ่าปลายงุ้มเข้า','Medium · new',(s)=>({b:bhMass({L:116,n:6,dp:2,cv:5,inw:10,top:2},s),sk:3,s:106}));
hxAdd('Wolf cut over the shoulders','วูล์ฟคัตพาดไหล่','Medium · new',(s)=>({b:bhMass({L:94,n:10,dp:11,fl:4},s),vt:hxFrontBoth(126,15,{n:4,loose:1},[78,60],8),sk:4,s:104}),{fr:1});
hxAdd('Short layered pixie','พิกซี่ซอยสั้น','Short · new',(s)=>({b:bhMass({L:62,n:10,dp:6,top:1},s),sk:5,s:60,ears:1}));
hxAdd('Asymmetrical cut','ผมสั้นยาวไม่เท่ากัน','Medium · new',(s,mir)=>({b:bhMass(mir?{L:70,La:116,n:9,dp:4}:{L:116,La:70,n:9,dp:4},s),vt:[hxFront(116,18,{n:4},[76,62],5,mir)],sk:4,s:96}),{fr:1,ps:1});
hxAdd('Korean C-curl','ผมลอนซีเกาหลี','Medium · new',(s)=>({b:bhMass({L:120,n:8,dp:3,cv:4,inw:8,fl:4,wave:1.2},s),vt:hxFrontBoth(122,19,{n:4,cur:1},[77,62],5),sk:3,s:110}),{fr:1});
hxAdd('Korean S-wave','ผมลอนเอสเกาหลี','Long · new',(s)=>({b:bhMass({L:150,n:8,dp:5,fl:5,wave:5},s),vt:hxFrontBoth(146,21,{n:5,wave:5},[76,62],7),sk:2,s:130}),{fr:1});
// ===== Ponytails =====
hxAdd('High straight ponytail','หางม้าสูงตรง','Ponytails · new',(s)=>({b:hxHead,vt:[hxHi(176,17,{n:4})],tie:[[53,7]],sk:0,s:76,ears:1}));
hxAdd('Bubble ponytail','หางม้าบับเบิ้ล','Ponytails · new',(s)=>({b:hxHead,vt:[hxHi(170,15,{n:3})],parts:[{k:'bun',bub:1,x:92,y:54,r:8.5,back:1},{k:'bun',bub:1,x:92,y:88,r:9,back:1},{k:'bun',bub:1,x:91.5,y:122,r:8.5,back:1}],tie:[[53,7]],sk:0,s:76,ears:1}));
hxAdd('Wrapped low ponytail','หางม้าต่ำพันโคน','Ponytails · new',(s)=>({b:hxHead2,vt:[hxLo(170,16,{n:4})],parts:[{k:'bun',x:50,y:80,r:5,back:1,braid:1}],sk:0,s:78}));
hxAdd('Side ponytail, high','หางม้าข้างสูง','Ponytails · new',(s,mir)=>({b:hxHead2,vt:[hxSideTail(160,17,{n:4,wave:1.5},28,mir)],tie:[[mir?18:82,29]],sk:1,s:94}),{ps:1});
hxAdd('Side ponytail over the shoulder','หางม้าข้างพาดไหล่','Ponytails · new',(s,mir)=>({b:hxHead2,vt:[hxSideFront(170,22,{n:5,wave:2},mir)],tie:[[mir?19:81,82]],sk:0,s:80}),{fr:1,ps:1});
hxAdd('Curly side ponytail','หางม้าข้างลอนดัด','Ponytails · new',(s,mir)=>({b:hxHead2,vt:[hxSideFront(160,24,{cur:1,n:5,loose:1},mir)],tie:[[mir?19:81,82]],sk:5,s:80}),{fr:1,ps:1});
hxAdd('Loose low ponytail with front locks','หางม้าต่ำหลวมมีปอยหน้า','Ponytails · new',(s)=>({b:hxHead2,vt:[hxLo(160,20,{n:5,loose:1,wave:2}),...hxFrontBoth(112,9,{n:2},[80,58],3)],sk:0,s:80}),{fr:1});
hxAdd('Half-up ponytail, long waves','ครึ่งหัวหางม้าลอนยาว','Half-up · new',(s)=>({b:bhMass({L:164,n:8,dp:6,fl:5,wave:3.5},s),vt:[tl([[54,8],[70,-4],[84,8],[88,34],[85,60]],15,{wave:2})],tie:[[55,9]],sk:2,s:136}));
// ===== Twin tails =====
hxAdd('High twin tails, extra long','ทวินเทลสูงยาวพิเศษ','Twin tails · new',(s)=>({b:hxHead2,vt:TW_HI(214,18,{n:5},12),tie:[[20,13],[80,13]],sk:1,s:96}));
hxAdd('Low twin tails over the chest','ทวินเทลต่ำพาดอก','Twin tails · new',(s)=>({b:hxHead2,vt:hxFrontBoth(166,20,{n:5,wave:1.5},[74,72],9),tie:[[26,73],[74,73]],sk:0,s:84}),{fr:1});
hxAdd('Curly twin tails, ringlets','ทวินเทลลอนเกลียว','Twin tails · new',(s)=>({b:hxHead2,vt:TW_HI(170,22,{cur:1,n:5,loose:1}),tie:[[19,26],[81,26]],sk:5,s:96}));
hxAdd('Bubble twin tails','ทวินเทลบับเบิ้ล','Twin tails · new',(s)=>({b:hxHead2,vt:TW_HI(150,14,{n:3}),parts:[[4.4,56],[5,88],[6,120]].flatMap(([x,y])=>[{k:'bun',bub:1,x,y,r:7,back:1},{k:'bun',bub:1,x:100-x,y,r:7,back:1}]),tie:[[19,26],[81,26]],sk:1,s:96}));
// ===== Buns & updos =====
hxAdd('High bun','มวยสูง','Buns · new',(s)=>({b:hxHead,parts:[{k:'bun',x:50,y:3,r:12}],sk:0,s:74,ears:1}));
hxAdd('Double buns with tails','ดับเบิ้ลมวยมีหาง','Buns · new',(s)=>({b:hxHead2,parts:[{k:'bun',x:24,y:10,r:9.5},{k:'bun',x:76,y:10,r:9.5}],vt:[tl([[20,16],[8,24],[5,52],[7,90]],12,{n:3}),tl([[80,16],[92,24],[95,52],[93,90]],12,{n:3})],sk:1,s:92}));
hxAdd('Half-up bun, long hair','ครึ่งหัวมวยผมยาว','Half-up · new',(s)=>({b:bhMass({L:158,n:8,dp:4,cv:4,fl:3},s),parts:[{k:'bun',x:50,y:8,r:9,messy:1}],sk:1,s:132}));
hxAdd('Elegant low chignon','ชิญงต่ำหรูหรา','Buns · new',(s)=>({b:hxHead,parts:[{k:'bun',x:44,y:76,r:10,back:1},{k:'bun',x:56,y:77,r:9,back:1,braid:1}],sk:3,s:74,ears:1}));
hxAdd('Messy side bun with locks','มวยข้างยุ่งๆมีปอยผม','Buns · new',(s,mir)=>({b:hxHead2,parts:[{k:'bun',x:mir?22:78,y:66,r:10.5,back:1,messy:1}],vt:hxFrontBoth(104,8,{n:2},[80,58],2),sk:0,s:80}),{fr:1,ps:1});
hxAdd('Idol odango with ribbons','โอดังโงะสไตล์ไอดอล','Buns · new',(s)=>({b:hxHead2,parts:[{k:'bun',x:22,y:16,r:10,braid:1},{k:'bun',x:78,y:16,r:10,braid:1}],vt:hxFrontBoth(118,12,{n:3},[79,60],4),sk:1,s:96}),{fr:1});
// ===== Braids =====
hxAdd('Side fishtail braid','เปียก้างปลาข้าง','Braids · new',(s,mir)=>({b:hxHead2,vt:[hxTl([[86,58],[86,76],[87,98],[87,122],[84,148],[81,174]],15,{br:1,f:1,fr:1,ps:1},mir)],tie:[[mir?22:78,172]],sk:0,s:80}),{fr:1,ps:1});
hxAdd('Double braids over the chest','เปียคู่พาดอก','Braids · new',(s)=>({b:hxHead2,vt:hxFrontBoth(160,12,{br:1},[74,72],6),tie:[[29,160],[71,160]],sk:0,s:80}),{fr:1});
hxAdd('Crown braid, long hair','เปียมงกุฎผมยาว','Braids · new',(s)=>({b:bhMass({L:166,n:8,dp:4,cv:5,wave:1.5},s),cbraid:1,sk:1,s:136}));
hxAdd('Dutch braid down the back','เปียดัตช์กลางหลัง','Braids · new',(s)=>({b:hxHead,vt:[tl([[50,6],[50,40],[50,80],[50,130],[50,178]],15,{br:1,back:1})],sk:0,s:76,ears:1}));
hxAdd('Braided ponytail, high','หางม้าถักเปียสูง','Braids · new',(s)=>({b:hxHead,vt:[hxHi(180,13,{br:1})],tie:[[53,7]],sk:0,s:76,ears:1}));
hxAdd('Half-up braids, loose waves','ครึ่งหัวถักเปียลอนปล่อย','Half-up · new',(s)=>({b:bhMass({L:152,n:8,dp:6,fl:4,wave:3},s),cbraid:1,sk:2,s:130}));
hxAdd('Loose hair with small braids','ผมปล่อยแซมเปียเล็ก','Long · new',(s)=>({b:bhMass({L:160,n:8,dp:4,cv:4,fl:2},s),vt:hxFrontBoth(150,7,{br:1},[80,58],4).concat(hxFrontBoth(158,20,{n:4},[75,66],8)),sk:3,s:136}),{fr:1});
hxAdd('Braided headband, bob','บ็อบคาดเปีย','Braids · new',(s)=>({b:bhMass({L:84,n:6,dp:3,cv:3,inw:3},s),cbraid:1,sk:0,s:80}));
// ===== Half-up =====
hxAdd('Half-up twin tails, long','ครึ่งหัวทวินเทลผมยาว','Half-up · new',(s)=>({b:bhMass({L:160,n:8,dp:5,fl:3},s),vt:[tl([[24,18],[14,22],[9,40],[10,70]],12,{n:3}),tl([[76,18],[86,22],[91,40],[90,70]],12,{n:3})],tie:[[24,19],[76,19]],sk:1,s:132}));
hxAdd('Half-up curls, front sections','ครึ่งหัวลอนมีช่อด้านหน้า','Half-up · new',(s)=>({b:bhMass({L:150,n:7,dp:5,fl:6,cur:8},s),top:1,vt:hxFrontBoth(140,22,{cur:1,n:5},[75,64],9),sk:2,s:126,curl:1}),{fr:1});
hxAdd('Half-up ribbon, straight','ครึ่งหัวผูกโบว์ผมตรง','Half-up · new',(s)=>({b:bhMass({L:176,n:10,dp:2,cv:3},s),tie:[[50,20]],top:1,sk:3,s:144}));
hxAdd('Half-up side twist','ครึ่งหัวบิดเกลียวข้าง','Half-up · new',(s,mir)=>({b:bhMass({L:150,n:8,dp:4,cv:3,wave:2},s),top:1,vt:[hxFront(150,22,{n:5,wave:2},[76,64],8,mir)],sk:2,s:128}),{fr:1,ps:1});
// ---- front lock renderer: a full-width section of hair over the shoulder (no gathered root), several strands that
//      separate towards the tips; it starts tucked behind the side lock so the top edge is hidden
function hxLock(T,C,seed){const W=T.W,N=22,n=T.n||(W<12?2:W<18?3:W<24?4:5),S=limbPts(T.P,()=>0,N),out=[];
 for(let j=0;j<n;j++){const k=n==1?0:-1+2*j/(n-1),len=.86+bhJ(seed,j*5+1)*.14,ph=bhJ(seed,j*3)*6.28,wa=(T.wave||0)*(.6+bhJ(seed,j+11)*.6),cur=T.cur?W*.12:0,pts=[];
  for(let i=0;i<=N;i++){const t=i/N;if(t>len)break;const spread=k*W*.26*(.2+Math.min(1,t*3)*.55+(T.loose?.8:.45)*t),wav=Math.sin(t*Math.PI*(cur?5:2.4)+ph)*(wa+cur)*Math.min(1,t*3);pts.push(bhOffset(S,i,spread+wav))}
  if(pts.length<3)continue;if(T.cur){const e=pts[pts.length-1],d=k<0?-1:1;pts.push([e[0]+d*W*.14,e[1]+W*.08],[e[0]+d*W*.18,e[1]-W*.05])}
  const w=W*(n>3?.46:.56)*(1-Math.abs(k)*.1),prof=t=>w*(.45+.55*Math.min(1,t*4))*(1-Math.pow(t,1.7))+.35;out.push({k,d:limbPath(limbPts(pts,prof,16),0,1,0,.9),pts,w})}
 // one solid mass under the strands, so the section reads as thick hair that only splits towards the ends
 const root=t=>.42+.58*Math.min(1,t*4.5),wv=(T.wave||0)*.5,core=S.map((q,i)=>{const t=i/N;return bhOffset(S,i,Math.sin(t*Math.PI*2.4+seed%7)*wv*Math.min(1,t*3))});
 let s=`<path d="${limbPath(limbPts(core,t=>W*.5*root(t)*(1-.6*Math.pow(t,1.25))+.4,18),0,1,0,.9)}" fill="${C.HD}" stroke="${C.hl}" stroke-width=".55"/>`;out.sort((a,b)=>Math.abs(b.k)-Math.abs(a.k)).forEach(o=>{const outer=Math.abs(o.k)>.6;s+=`<path d="${o.d}" fill="${outer?C.HD:C.HB}" stroke="${C.hl}" stroke-width=".55" stroke-linejoin="round"/>`;
  const q=o.pts,a=Math.max(1,Math.round(q.length*.1)),b=Math.max(a+2,Math.round(q.length*.6));if(!outer)s+=`<path d="${crPath(q.slice(a,b).map(([x,y])=>[x-o.w*.1,y]))}" fill="none" stroke="${C.hlite}" stroke-width="${N2(Math.max(.7,o.w*.15))}" opacity=".38" stroke-linecap="round"/>`});
 return s}
// bubble sections: the tail itself swells into a rounded section, banded where it narrows (no spiral)
{const f=bhBun;bhBun=function(p,C){if(!p||!p.bub)return f.apply(this,arguments);const{x,y}=p,rx=p.r*.95,ry=p.r*1.45;return`<ellipse cx="${x}" cy="${y}" rx="${N2(rx)}" ry="${N2(ry)}" fill="${C.HB}" stroke="${C.hl}" stroke-width=".6"/><path d="M${N2(x-rx*.35)} ${N2(y-ry*.6)}Q${N2(x-rx*.55)} ${y} ${N2(x-rx*.3)} ${N2(y+ry*.6)}" fill="none" stroke="${C.hlite}" stroke-width="1" opacity=".45" stroke-linecap="round"/><path d="M${N2(x-rx*.45)} ${N2(y+ry+.6)}h${N2(rx*.9)}" stroke="${C.hl}" stroke-width="1.3" stroke-linecap="round"/>`}}
{const f=bhTail;bhTail=function(T,C,seed){if(T&&T.lk&&!T.br)return hxLock(T,C,seed);return f.apply(this,arguments)}}
// ---- register after every existing style ----------------------------------------------------------------------------
const HX0=BKN.length;
HX_LIST.forEach((x,i)=>{BKN.push(x.n);HXS[HX0+i]=x});
try{Object.assign(I18N_TH,Object.fromEntries(HX_LIST.map(x=>[x.n,x.th])))}catch(e){}
try{const gs=[];HX_LIST.forEach((x,i)=>{let g=gs.find(z=>z[0]==x.g);if(!g){g=[x.g,[]];gs.push(g)}g[1].push(HX0+i)});BH_GROUPS.push(...gs);
 Object.assign(I18N_TH,{'Long · new':'ยาว · ใหม่','Short · new':'สั้น · ใหม่','Medium · new':'ประบ่า · ใหม่','Ponytails · new':'หางม้า · ใหม่','Twin tails · new':'ทวินเทล · ใหม่','Buns · new':'มวย · ใหม่','Braids · new':'เปีย · ใหม่','Half-up · new':'ครึ่งหัว · ใหม่'})}catch(e){console.error(e)}
const hxIs=bk=>!!HXS[bk];
// ---- render: build the new style, apply the side options --------------------------------------------------------------
function hxBuild(bk,seed,a){const X=HXS[bk];const hps=a&&a.hps=='r'?'r':'l',hfs=a&&['l','r','n'].includes(a.hfs)?a.hfs:'b';
 let B={...X.f(seed,X.ps&&hps=='r')};
 if(B.vt)B.vt=B.vt.map(T=>{if(!T.fr)return T;const sideL=T.P[0][0]>50,keep=hfs=='b'||(hfs=='l'&&sideL)||(hfs=='r'&&!sideL);return keep?T:{...T,f:0,back:1}});
 return B}
{const f=backHair;backHair=function(bk,D,seed){if(HXS[bk])return hxBuild(bk,seed,HX_A);return f.apply(this,arguments)}}
{const f=headParts;headParts=function(m,ex,id,opt){const prev=HX_A;try{HX_A=(opt&&opt.a)||(typeof apEff=='function'?apEff(m):m&&m.ap)||null}catch(e){HX_A=null}try{return f.apply(this,arguments)}finally{HX_A=prev}}}
{const f=headParts;headParts=function(){const r=f.apply(this,arguments);try{if(r&&r.a&&HXS[r.a.bk]&&r.over&&r.sl){r.over=r.over+r.sl;r.sl=''}}catch(e){}return r}}
// ---- character creator: options for the selected style ------------------------------------------------------------------
function hxSetOpt(k,v){const d=ui.draft;if(!d)return;if(k=='hfs'){if(v=='b')delete d.hfs;else d.hfs=v}else if(k=='hps'){if(v=='l')delete d.hps;else d.hps=v}render()}
function hxOptHtml(d){const X=d&&HXS[d.bk];if(!X||(!X.fr&&!X.ps))return'';const b=(k,v,lab,cur)=>`<button class="b s ${cur==v?'p':''}" onclick="hxSetOpt('${k}','${v}')">${lab}</button>`;
 const fs=d.hfs||'b',ps=d.hps||'l';
 return`<div class="c hxopt">${X.fr?`<div class="row"><b>${HX_T('Front hair','ผมด้านหน้า')}</b>${b('hfs','b',HX_T('Both sides','สองข้าง'),fs)}${b('hfs','l',HX_T('Left side only','ซ้ายอย่างเดียว'),fs)}${b('hfs','r',HX_T('Right side only','ขวาอย่างเดียว'),fs)}${b('hfs','n',HX_T('No front hair','ไม่มีผมด้านหน้า'),fs)}</div>`:''}
 ${X.ps?`<div class="row"><b>${HX_T('Side','ข้าง')}</b>${b('hps','l',HX_T('Left side','ด้านซ้าย'),ps)}${b('hps','r',HX_T('Right side','ด้านขวา'),ps)}</div>`:''}
 <p class="st">${HX_T("Left / right are the idol's own left and right. Front hair always lies over the costume.",'ซ้าย/ขวา คือซ้ายขวาของตัวไอดอลเอง ผมด้านหน้าจะอยู่ทับชุดเสมอ')}</p></div>`}
{const f=bhUiHtml;bhUiHtml=function(){let h=f.apply(this,arguments);try{const o=hxOptHtml(ui.draft);if(o){const i=h.indexOf('<h4 class="bhg">');h=i>=0?h.slice(0,i)+o+h.slice(i):h+o}}catch(e){console.error(e)}return h}}
