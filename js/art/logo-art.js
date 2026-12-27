// =====================================================================================
//  Group Logo Studio — drawing part (no game data here)
// -------------------------------------------------------------------------------------
//  A logo composition is plain data: {p:{P,S,A,T,O,B}, bg, els:[…]} (back → front).
//   p    palette: Primary, Secondary, Accent, Text, Outline, Background
//   bg   {on, k rect|round|circle, w, h, c, c2, cl: cut the logo at its edge}
//   el   {i, t:'x' text | 's' symbol / shape, …, x, y, s size, sx, sy, r, o, c, c2, c3, fl, ow, oc, sh, gl, …, ro role}
//  Everything (letters too, see ztxLayout in cz-text.js) is turned into outlines. So a logo stays sharp at any size,
//  looks the same inside pictures, and can follow a body or a piece of clothing: see lgPaint(comp, map).
// =====================================================================================
const LGA=100; // symbols are drawn in a box of 100 × 100 around the middle
const lgR=n=>Math.round(n*1000)/1000,lgD=Math.PI/180;
// ---- extra typefaces for logos (used through the same font code as clothing texts) -----------------------------------
const LG_FX=[
 ['line48','48 Line','เส้นบาง 48',['Jost','Kanit','Zen Kaku Gothic New'],['Jost:wght@200;500','Kanit:wght@200;500','Zen+Kaku+Gothic+New:wght@300;500'],200],
 ['jost','Geometric Thin','เรขาคณิตบาง',['Jost','Kanit','Zen Kaku Gothic New'],['Jost:wght@300;600','Kanit:wght@300;600','Zen+Kaku+Gothic+New:wght@300;700'],300],
 ['wide','Wide Modern','กว้างโมเดิร์น',['Unbounded','Kanit','RocknRoll One'],['Unbounded:wght@500;800','Kanit:wght@500;800','RocknRoll+One'],500],
 ['tech','Tech','เทค',['Orbitron','Chakra Petch','DotGothic16'],['Orbitron:wght@600;900','Chakra+Petch:wght@600;700','DotGothic16'],600],
 ['roman','Roman Capitals','โรมันสง่า',['Cinzel','Trirong','Shippori Mincho'],['Cinzel:wght@500;800','Trirong:wght@500;800','Shippori+Mincho:wght@500;800'],500],
 ['fine','Fine Serif','เซริฟบาง',['Cormorant Garamond','Trirong','Zen Antique'],['Cormorant+Garamond:wght@400;700','Trirong:wght@400;700','Zen+Antique'],400],
 ['deco','Art Deco','อาร์ตเดโค',['Limelight','Chonburi','Kaisei Decol'],['Limelight','Chonburi','Kaisei+Decol:wght@700'],400],
 ['poiret','Deco Line','เดโคเส้นบาง',['Poiret One','Kodchasan','Zen Maru Gothic'],['Poiret+One','Kodchasan:wght@300;600','Zen+Maru+Gothic:wght@400;700'],400],
 ['vibes','Calligraphy','คัดลายมือ',['Great Vibes','Charm','Yuji Syuku'],['Great+Vibes','Charm:wght@400;700','Yuji+Syuku'],400],
 ['pop','Pop Bubble','ป๊อปบับเบิล',['Cherry Bomb One','Itim','Mochiy Pop One'],['Cherry+Bomb+One','Itim','Mochiy+Pop+One'],400],
 ['retro','Retro Slant','เรโทรเอียง',['Shrikhand','Pattaya','Potta One'],['Shrikhand','Pattaya','Potta+One'],400],
 ['neon','Neon Lines','เส้นนีออน',['Monoton','Pattaya','Train One'],['Monoton','Pattaya','Train+One'],400],
 ['slab','Block','บล็อกหนา',['Titan One','Kanit','Dela Gothic One'],['Titan+One','Kanit:wght@800','Dela+Gothic+One'],400],
 ['jpdeco','Japanese Deco','เดโคญี่ปุ่น',['Potta One','Pattaya'],['Potta+One','Pattaya'],400]];
// ---- small path language → points: M L Q C Z and O cx cy rx ry a0 a1 (arc, degrees) ------------------------------------
const LG_PC=new Map();
function lgPath(d){let R=LG_PC.get(d);if(R)return R;const T=d.match(/[MLQCZO]|-?\d*\.?\d+/g)||[],out=[];let P=null,i=0,c='';const n=()=>+T[i++];
 while(i<T.length){if(/[A-Z]/.test(T[i]))c=T[i++];if(c=='M'){P=[[n(),n()]];out.push(P);c='L'}else if(c=='L')P.push([n(),n()]);else if(c=='Z'){P.z=1;P=null}
  else if(c=='O'){const cx=n(),cy=n(),rx=n(),ry=n(),a=n(),b=n(),k=Math.max(6,Math.ceil(Math.abs(b-a)/9));if(!P){P=[];out.push(P)}for(let j=0;j<=k;j++){const t=(a+(b-a)*j/k)*lgD;P.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)])}if(Math.abs(b-a)>=360){P.z=1;P=null}}
  else{const[x0,y0]=P[P.length-1],q=c=='Q'?[n(),n(),n(),n()]:[n(),n(),n(),n(),n(),n()],k=8;for(let j=1;j<=k;j++){const t=j/k,u=1-t;P.push(c=='Q'?[u*u*x0+2*u*t*q[0]+t*t*q[2],u*u*y0+2*u*t*q[1]+t*t*q[3]]:[u*u*u*x0+3*u*u*t*q[0]+3*u*t*t*q[2]+t*t*t*q[4],u*u*u*y0+3*u*u*t*q[1]+3*u*t*t*q[3]+t*t*t*q[5]])}}}
 LG_PC.set(d,out);return out}
const lgTr=(L,x=0,y=0,k=1,r=0,ky=k)=>{const c=Math.cos(r*lgD),s=Math.sin(r*lgD);return L.map(P=>{const Q=P.map(([a,b])=>[x+(a*c*k-b*s*k),y+(a*s*ky+b*c*ky)]);if(P.z)Q.z=1;return Q})};
const lgRep=(d,n,f)=>[...Array(n)].flatMap((_,i)=>{const L=typeof d=='string'?lgPath(d):d;const[x,y,k,r]=f(i);return lgTr(L,x,y,k,r)});
const lgRot=(d,n,a0=0)=>lgRep(d,n,i=>[0,0,1,a0+i*360/n]);
const lgStar=(n,R,r,a0=-90)=>{const P=[];for(let i=0;i<n*2;i++){const a=(a0+i*180/n)*lgD,q=i%2?r:R;P.push([q*Math.cos(a),q*Math.sin(a)])}P.z=1;return[P]};
const lgPoly=(n,R,a0=-90)=>{const P=[];for(let i=0;i<n;i++){const a=(a0+i*360/n)*lgD;P.push([R*Math.cos(a),R*Math.sin(a)])}P.z=1;return[P]};
const lgPolar=(f,n=120)=>{const P=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=f(a);P.push([r*Math.cos(a-Math.PI/2),r*Math.sin(a-Math.PI/2)])}P.z=1;return[P]};
const lgRing=(R,r)=>[...lgPath(`O 0 0 ${R} ${R} 0 360`),...lgPath(`O 0 0 ${r} ${r} 360 0`)];
const lgBox=(w,h,rx=0)=>rx?lgPath(`M${-w+rx} ${-h}L${w-rx} ${-h}O${w-rx} ${-h+rx} ${rx} ${rx} -90 0L${w} ${h-rx}O${w-rx} ${h-rx} ${rx} ${rx} 0 90L${-w+rx} ${h}O${-w+rx} ${h-rx} ${rx} ${rx} 90 180L${-w} ${-h+rx}O${-w+rx} ${-h+rx} ${rx} ${rx} 180 270Z`):lgPath(`M${-w} ${-h}L${w} ${-h}L${w} ${h}L${-w} ${h}Z`);
const LG_HEART='M0 44C-34 20 -50 2 -50 -18C-50 -36 -36 -46 -24 -46C-12 -46 -4 -38 0 -28C4 -38 12 -46 24 -46C36 -46 50 -36 50 -18C50 2 34 20 0 44Z',LG_SAK='M0 0C-19 -13 -22 -36 -9 -48L0 -40L9 -48C22 -36 19 -13 0 0Z',LG_WING='M4 34C-2 8 -18 -16 -46 -34C-44 -22 -40 -14 -34 -8L-42 -9C-38 2 -32 8 -25 12L-33 12C-28 20 -21 24 -14 25L-20 27C-14 32 -5 35 4 34Z';
// ---- symbols: key → [English, Thai, category, parts]; part = [outlines, colour 0-2, stroke width for open lines] ----------
const LGS={};
const LGS_CAT=[['flower','Flowers','ดอกไม้'],['star','Stars','ดาว'],['heart','Hearts','หัวใจ'],['ribbon','Ribbons & bows','ริบบิ้นและโบว์'],['crown','Crowns','มงกุฎ'],['fly','Butterflies & wings','ผีเสื้อและปีก'],['gem','Diamonds','เพชร'],['music','Music','ดนตรี'],['leaf','Leaves','ใบไม้'],['geo','Geometric','เรขาคณิต'],['abs','Abstract','แอบสแตรกต์'],['shape','Shapes & lines','รูปทรงและเส้น'],['frame','Frames & badges','กรอบและตรา']];
(()=>{const S=(k,en,th,c,...p)=>LGS[k]=[en,th,c,p.map(q=>[typeof q[0]=='string'?lgPath(q[0]):q[0],q[1]||0,q[2]||0])],dots=(n,R,r,a0=0)=>lgRep(`O 0 0 ${r} ${r} 0 360`,n,i=>{const a=(a0+i*360/n)*lgD;return[R*Math.cos(a),R*Math.sin(a),1,0]}),mir=L=>L.concat(L.map(P=>{const Q=P.map(([x,y])=>[-x,y]);if(P.z)Q.z=1;return Q})),ph=L=>typeof L=='string'?lgPath(L):L;
 // flowers
 S('sakura','Sakura','ซากุระ','flower',[lgRot(LG_SAK,5)],[lgRot('M0 -6L0 -22',5),1,2],[dots(5,24,2.6,-90),1],[lgPath('O 0 0 5 5 0 360'),1]);
 S('sakuraL','Sakura outline','ซากุระลายเส้น','flower',[lgRot('M0 -5C-17 -15 -20 -35 -8 -46L0 -39L8 -46C20 -35 17 -15 0 -5',5),0,3.4],[lgPath('O 0 0 4 4 0 360'),1]);
 S('plum','Plum blossom','ดอกบ๊วย','flower',[lgRot('O 0 -27 20 20 0 360',5)],[lgPath('O 0 0 9 9 0 360'),1],[dots(10,17,2.2),1]);
 S('daisy','Daisy','เดซี่','flower',[lgRot('M0 -10C-9 -20 -8 -44 0 -48C8 -44 9 -20 0 -10Z',12)],[lgPath('O 0 0 13 13 0 360'),1]);
 S('lily','Lily','ลิลลี่','flower',[lgRot('M0 0C-16 -14 -15 -34 0 -50C15 -34 16 -14 0 0Z',6)],[lgRot('M0 -6L0 -34',6),1,2],[lgPath('O 0 0 6 6 0 360'),2]);
 S('rose','Rose','กุหลาบ','flower',[lgPolar(a=>43+4.5*Math.cos(a*5))],['M-3 2C-2 -8 12 -7 11 4C10 16 -9 17 -13 4C-17 -12 2 -23 15 -14C29 -4 24 20 6 25C-15 30 -30 14 -27 -6C-24 -28 2 -38 20 -29',1,3.4],[lgRot('M20 -32C34 -26 38 -8 34 4',5),1,2.6]);
 S('tulip','Tulip','ทิวลิป','flower',['M0 4C-26 4 -28 -18 -24 -46C-16 -42 -12 -36 -10 -30C-8 -40 -4 -46 0 -50C4 -46 8 -40 10 -30C12 -36 16 -42 24 -46C28 -18 26 4 0 4Z'],['M0 4L0 50',1,4],['M0 44C-22 44 -30 28 -30 14C-14 16 -2 26 0 44ZM0 38C18 38 26 24 26 10C12 12 2 22 0 38Z',1]);
 S('lotus','Lotus','ดอกบัว','flower',['M0 34C-16 20 -18 -14 0 -40C18 -14 16 20 0 34Z'],[mir(ph('M-6 34C-28 26 -36 2 -30 -24C-14 -14 -8 4 -6 34Z')),0],[mir(ph('M-10 36C-36 36 -48 20 -50 2C-32 4 -18 16 -10 36Z')),1]);
 S('bloom','Bloom','ดอกเบ่งบาน','flower',[lgRot('M0 0C-24 -10 -24 -40 0 -50C24 -40 24 -10 0 0Z',8),0,3]);
 S('petals','Falling petals','กลีบดอกปลิว','flower',[lgRep('M0 20C-18 6 -16 -14 -6 -20L0 -13L6 -20C16 -14 18 6 0 20Z',3,i=>[[-26,20,.9,-40],[8,-20,1.1,25],[30,24,.7,80]][i])]);
 S('rosette','Double bloom','ดอกซ้อน','flower',[lgPolar(a=>38+10*Math.abs(Math.cos(a*4)))],[lgPolar(a=>22+7*Math.abs(Math.cos(a*4+.8))),1],[lgPath('O 0 0 8 8 0 360'),2]);
 // stars
 S('star','Star','ดาว','star',[lgStar(5,50,21)]);S('star4','Sparkle','ประกาย','star',['M0 -50Q6 -6 50 0Q6 6 0 50Q-6 6 -50 0Q-6 -6 0 -50Z']);
 S('starF','Faceted star','ดาวเหลี่ยมเจียระไน','star',[lgStar(5,50,21)],[(()=>{const P=lgStar(5,50,21)[0];return[...Array(5)].map((_,i)=>{const Q=[[0,0],P[i*2],P[i*2+1]];Q.z=1;return Q})})(),1]);
 S('starL','Star outline','ดาวลายเส้น','star',[lgStar(5,46,19),0,4]);S('star6','Six-point star','ดาวหกแฉก','star',[lgStar(6,50,26)]);S('starR','Round star','ดาวมน','star',[lgPolar(a=>33+12*Math.cos(a*5)+2*Math.cos(a*10))]);
 S('stars3','Three stars','ดาวสามดวง','star',[lgTr(lgStar(5,24,10),0,-14)],[lgTr(lgStar(5,15,6.300),-32,14),1],[lgTr(lgStar(5,15,6.300),32,14),1]);
 S('shoot','Shooting star','ดาวตก','star',[lgTr(lgStar(5,24,10),-24,14,1,-12)],['M-2 -2C14 -18 30 -28 50 -34C34 -20 20 -8 6 8ZM4 14C20 4 34 -4 48 -8C34 6 22 16 8 24Z',1]);
 S('twinkle','Twinkles','ประกายหลายดวง','star',[lgTr(ph('M0 -50Q6 -6 50 0Q6 6 0 50Q-6 6 -50 0Q-6 -6 0 -50Z'),-10,8,.72)],[lgTr(ph('M0 -50Q6 -6 50 0Q6 6 0 50Q-6 6 -50 0Q-6 -6 0 -50Z'),32,-30,.36),1],[lgTr(ph('M0 -50Q6 -6 50 0Q6 6 0 50Q-6 6 -50 0Q-6 -6 0 -50Z'),34,34,.24),2]);
 S('burst','Star burst','ดาวระเบิด','star',[lgStar(16,50,32)]);
 // hearts
 S('heart','Heart','หัวใจ','heart',[LG_HEART]);S('heartL','Heart outline','หัวใจลายเส้น','heart',[LG_HEART,0,5]);
 S('heart2','Two hearts','หัวใจคู่','heart',[lgTr(ph(LG_HEART),-14,-6,.68,-14)],[lgTr(ph(LG_HEART),24,16,.48,14),1]);
 S('heartS','Heart and star','หัวใจกับดาว','heart',[LG_HEART],[lgTr(lgStar(5,24,10),0,-6),1]);
 S('heartW','Winged heart','หัวใจมีปีก','heart',[mir(lgTr(ph(LG_WING),-14,0,.78)),1],[lgTr(ph(LG_HEART),0,2,.5),0]);
 S('heartG','Gem heart','หัวใจอัญมณี','heart',[LG_HEART],['M-50 -18L-24 -14L0 -28L24 -14L50 -18M-24 -14L0 44L24 -14ZM-24 -46L-24 -14M24 -46L24 -14',1,2]);
 S('heartC','Heart chain','สายหัวใจ','heart',[lgRep(LG_HEART,5,i=>[-40+i*20,Math.abs(i-2)*-6+6,.2+(2-Math.abs(i-2))*.05,0])]);
 // ribbons and bows
 S('bow','Bow','โบว์','ribbon',[mir(ph('M-5 0C-16 -20 -38 -30 -48 -24C-52 -10 -50 12 -46 22C-34 26 -14 14 -5 4Z'))],[mir(ph('M-3 6C-10 20 -20 34 -30 46L-19 42L-14 50C-6 36 0 20 2 6Z')),1],[lgBox(8,9,4),2]);
 S('bowL','Bow outline','โบว์ลายเส้น','ribbon',[mir(ph('M-6 -3C-18 -20 -38 -28 -46 -22C-50 -10 -48 10 -44 18C-34 22 -16 12 -6 5')),0,3.6],[lgBox(7,8,3),0,3.6],[mir(ph('M-4 8C-10 22 -18 34 -28 44')),0,3.6]);
 S('banner','Ribbon banner','ป้ายริบบิ้น','ribbon',[mir(ph('M-36 -4L-50 -4L-44 8L-50 20L-30 20L-30 10Z')),1],[mir(ph('M-36 10L-30 20L-30 10Z')),2],['M-36 -12Q0 -20 36 -12L36 10Q0 2 -36 10Z']);
 S('ribbonS','Flowing ribbon','ริบบิ้นพลิ้ว','ribbon',['M-50 6C-34 -20 -16 -18 0 0C16 18 34 20 50 -6L50 8C34 34 14 30 -2 12C-16 -4 -34 -4 -50 20Z'],['M-50 6C-34 -20 -16 -18 0 0L-2 12C-16 -4 -34 -4 -50 20Z',1]);
 S('ribbonK','Ribbon loop','ริบบิ้นไขว้','ribbon',['M-22 50C-8 22 8 -4 14 -26C17 -40 8 -50 0 -50C-8 -50 -17 -40 -14 -26C-8 -4 8 22 22 50L30 36C16 14 6 -8 2 -26C1 -32 -1 -32 -2 -26C-6 -8 -16 14 -30 36Z']);
 S('medal','Rosette','โบว์รางวัล','ribbon',[mir(ph('M-4 10L-24 50L-14 46L-8 52L6 16Z')),1],[lgTr(lgStar(14,32,26),0,-14)],[lgTr(ph('O 0 0 18 18 0 360'),0,-14),2]);
 // crowns
 S('crown','Crown','มงกุฎ','crown',['M-44 28L-50 -22L-24 2L0 -36L24 2L50 -22L44 28Z'],['M-44 34L44 34L44 44L-44 44Z',1],[[...lgPath('O -50 -27 5 5 0 360'),...lgPath('O 0 -42 6 6 0 360'),...lgPath('O 50 -27 5 5 0 360')],1]);
 S('crownL','Crown outline','มงกุฎลายเส้น','crown',['M-40 36L-46 -18L-22 6L0 -32L22 6L46 -18L40 36Z',0,4],['M-38 24L38 24',0,3]);
 S('crown5','Royal crown','มงกุฎหลวง','crown',['M-40 30C-50 10 -48 -14 -30 -18C-14 -20 -4 -8 0 6C4 -8 14 -20 30 -18C48 -14 50 10 40 30Z'],['M-7 30C-12 6 -8 -20 0 -34C8 -20 12 6 7 30Z',1],['M-42 34L42 34L42 46L-42 46Z',1],['M-3 -50L3 -50L3 -45L8 -45L8 -39L3 -39L3 -32L-3 -32L-3 -39L-8 -39L-8 -45L-3 -45Z',2]);
 S('tiara','Tiara','เทียร่า','crown',['M-50 26C-40 0 -22 -8 -14 -8L0 -36L14 -8C22 -8 40 0 50 26C36 16 18 12 0 12C-18 12 -36 16 -50 26Z'],[lgTr(ph('M0 -14L8 0L0 14L-8 0Z'),0,-6),1],[mir(ph('O -26 6 4 4 0 360')),1]);
 // butterflies and wings
 S('fly','Butterfly','ผีเสื้อ','fly',[mir(ph('M-3 -4C-8 -30 -30 -46 -48 -40C-52 -20 -40 0 -8 4C-30 6 -38 20 -30 38C-16 44 -4 26 -3 8Z'))],[mir(ph('M-12 -8C-18 -22 -28 -30 -38 -30C-38 -18 -28 -8 -12 -8ZM-12 10C-22 12 -26 20 -23 30C-15 30 -11 20 -12 10Z')),1],['M0 -16C4 -10 4 22 0 32C-4 22 -4 -10 0 -16Z',2],[mir(ph('M-1 -14C-4 -26 -10 -32 -16 -34')),2,2]);
 S('flyL','Butterfly outline','ผีเสื้อลายเส้น','fly',[mir(ph('M-1 -2C-8 -28 -30 -44 -46 -38C-50 -20 -38 0 -4 4C-28 6 -36 20 -28 36C-16 42 -4 26 -1 8')),0,3],['M0 -14L0 30',0,3]);
 S('wings','Wings','ปีกคู่','fly',[mir(lgTr(ph(LG_WING),-4,0,1))]);S('wing','Single wing','ปีกเดี่ยว','fly',[lgTr(ph(LG_WING),22,0,1.2)]);
 S('feather','Feather','ขนนก','fly',['M-30 46C-34 10 -14 -34 34 -50C38 -8 14 28 -22 36Z'],['M-36 50C-20 20 0 -10 24 -36',1,3]);
 // diamonds
 S('gem','Diamond','เพชร','gem',['M-30 -36L30 -36L50 -10L0 46L-50 -10Z'],['M-50 -10L50 -10M-30 -36L-16 -10L0 46L16 -10L30 -36M-16 -10L0 -36L16 -10',1,2.4]);
 S('gem2','Cut diamond','เพชรเจียระไน','gem',['M-30 -36L30 -36L50 -10L0 46L-50 -10Z'],['M-30 -36L0 -36L-16 -10ZM30 -36L50 -10L16 -10ZM-16 -10L16 -10L0 46Z',1],['M0 -36L16 -10L-16 -10Z',2]);
 S('rhomb','Rhombus','ข้าวหลามตัด','gem',['M0 -50L30 0L0 50L-30 0Z']);S('rhomb4','Diamond cluster','ข้าวหลามตัดสี่ชิ้น','gem',[lgRep('M0 -20L14 0L0 20L-14 0Z',4,i=>[[0,-27,1,0],[0,27,1,0],[-24,0,1,0],[24,0,1,0]][i])]);
 S('gemL','Diamond outline','เพชรลายเส้น','gem',['M-28 -34L28 -34L46 -10L0 42L-46 -10ZM-46 -10L46 -10M-15 -10L0 42L15 -10L0 -34Z',0,3]);
 // music
 S('note','Music note','โน้ตดนตรี','music',['M-2 -50L6 -50C8 -34 28 -30 26 -6C22 -18 14 -22 6 -22L6 30C6 42 -6 50 -18 48C-28 46 -30 34 -22 26C-16 20 -8 20 -2 22Z']);
 S('note2','Double note','โน้ตคู่','music',['M-24 -40L36 -50L36 26C36 36 26 42 16 41C6 40 4 30 11 24C16 19 24 18 28 20L28 -26L-16 -18L-16 36C-16 46 -26 52 -36 51C-46 50 -48 40 -41 34C-36 29 -28 28 -24 30Z']);
 S('clef','Treble clef','กุญแจซอล','music',['M4 44C-4 54 -18 46 -12 36M4 44C10 30 0 -8 0 -30C0 -46 10 -52 13 -40C16 -22 -24 -8 -24 14C-24 34 20 34 20 14C20 -4 -8 -4 -8 12C-8 20 -2 23 3 23',0,5]);
 S('mic','Microphone','ไมโครโฟน','music',['O 0 -26 19 22 0 360'],['M-19 -20L19 -20L16 -10L-16 -10Z',1],['M-12 -7L12 -7L6 50L-6 50Z',1]);
 S('eq','Sound bars','แท่งเสียง','music',[[-40,-24,-8,8,24,40].flatMap((x,i)=>lgTr(lgBox(5,[14,30,44,26,38,18][i],3),x,0))]);
 S('phones','Headphones','หูฟัง','music',['M-40 14L-40 -4C-40 -54 40 -54 40 -4L40 14',0,6],[mir(ph('M-48 6L-34 6L-28 12L-28 38L-34 44L-48 44Z')),1]);
 // leaves
 S('leaf','Leaf','ใบไม้','leaf',['M-34 44C-50 -6 -10 -46 42 -46C46 6 14 50 -34 44Z'],['M-40 50C-20 22 4 -6 30 -32',1,3]);
 S('laurel','Laurel wreath','ช่อมะกอก','leaf',[mir([...Array(7)].flatMap((_,i)=>{const a=(100+i*20)*lgD,x=42*Math.cos(a),y=42*Math.sin(a);return[...lgTr(ph('M0 10C-7 2 -6 -8 0 -13C6 -8 7 2 0 10Z'),x*1.02,y*1.02,.9,100+i*20-10),...lgTr(ph('M0 9C-6 2 -5 -7 0 -11C5 -7 6 2 0 9Z'),x*.8,y*.8,.75,100+i*20+34)]}))],[mir(ph('O 0 0 39 39 96 230')),0,2]);
 S('clover','Four-leaf clover','โคลเวอร์สี่แฉก','leaf',[lgRot('M0 -2C-14 -10 -26 -22 -22 -36C-18 -46 -6 -46 0 -36C6 -46 18 -46 22 -36C26 -22 14 -10 0 -2Z',4,45)],['M0 4C4 24 10 38 20 48',1,4]);
 S('sprig','Sprig','กิ่งไม้','leaf',['M0 50C2 20 -2 -10 0 -44',1,3],[[...Array(4)].flatMap((_,i)=>[...lgTr(ph('M0 0C-6 -12 -22 -16 -32 -12C-28 0 -14 6 0 0Z'),0,34-i*20,1-i*.12),...lgTr(ph('M0 0C6 -12 22 -16 32 -12C28 0 14 6 0 0Z'),0,28-i*20,1-i*.12)])],[lgTr(ph('M0 0C-7 -8 -6 -18 0 -24C6 -18 7 -8 0 0Z'),0,-32),0]);
 // geometric
 S('tri','Triangle','สามเหลี่ยม','geo',[lgPoly(3,50)]);S('triL','Triangle outline','สามเหลี่ยมลายเส้น','geo',[lgPoly(3,46),0,5]);S('hex','Hexagon','หกเหลี่ยม','geo',[lgPoly(6,50)]);S('hexL','Hexagon outline','หกเหลี่ยมลายเส้น','geo',[lgPoly(6,47),0,4]);
 S('prism','Prism','ปริซึม','geo',['M0 -46L-44 36L0 16Z'],['M0 -46L44 36L0 16Z',1],['M-44 36L44 36L0 16Z',2]);
 S('cubes','Cube','ลูกบาศก์','geo',['M0 -48L42 -24L0 0L-42 -24Z'],['M-42 -24L0 0L0 48L-42 24Z',1],['M42 -24L0 0L0 48L42 24Z',2]);
 S('tiles','Mosaic','โมเสก','geo',[[[-25,-25],[25,25]].flatMap(([x,y])=>lgTr(lgBox(22,22),x,y))],[[[25,-25],[-25,25]].flatMap(([x,y])=>lgTr(ph('O 0 0 22 22 0 360'),x,y)),1]);
 S('rays','Rays','รัศมี','geo',[lgRot('M-3 -20L3 -20L6 -50L-6 -50Z',12)]);
 // abstract
 S('swirl','Swirl','เกลียวหมุน','abs',[lgRot('M0 0C-4 -22 12 -46 36 -44C22 -38 14 -20 0 0Z',5)]);
 S('orbit','Orbit','วงโคจร','abs',[lgTr(ph('O 0 0 50 17 0 360'),0,0,1,-28),0,3],[lgTr(ph('O 0 0 50 17 0 360'),0,0,1,28),1,3],[lgPath('O 0 0 11 11 0 360'),2]);
 S('inf','Infinity','อินฟินิตี้','abs',['M0 0C-14 -26 -48 -26 -48 0C-48 26 -14 26 0 0C14 -26 48 -26 48 0C48 26 14 26 0 0Z',0,8]);
 S('wave3','Waves','คลื่น','abs',[[-22,0,22].flatMap(y=>lgTr(ph('M-50 6C-34 -14 -18 -14 0 0C18 14 34 14 50 -6L50 3C34 22 16 22 -2 9C-18 -4 -34 -4 -50 15Z'),0,y))]);
 S('knot','Bloom knot','ปมดอกไม้','abs',[lgRot('O 0 -20 20 28 0 360',4,45),0,4]);S('petal4','Four petals','สี่กลีบ','abs',[lgRot('M0 0C-28 -6 -28 -44 0 -50C28 -44 28 -6 0 0Z',2)],[lgRot('M0 0C-28 -6 -28 -44 0 -50C28 -44 28 -6 0 0Z',2,90),1]);
 S('flame','Flame','เปลวไฟ','abs',['M0 50C-30 50 -36 22 -22 0C-12 -16 -10 -32 -2 -50C14 -34 14 -22 14 -14C18 -18 20 -24 20 -28C36 -6 38 50 0 50Z'],['M0 44C-14 44 -18 28 -8 14C-2 6 0 0 2 -8C14 6 18 44 0 44Z',1]);
 S('moon','Crescent moon','พระจันทร์เสี้ยว','abs',['M14 -48C-20 -48 -44 -26 -44 2C-44 30 -20 50 10 48C36 46 48 28 48 18C38 30 8 30 -4 8C-14 -12 -4 -36 14 -48Z'],[lgTr(lgStar(5,14,6),26,-18),1]);
 S('sun','Sun','ดวงอาทิตย์','abs',[lgPath('O 0 0 22 22 0 360')],[lgRot('M-5 -29L5 -29L0 -50Z',12),1]);S('snow','Snowflake','เกล็ดหิมะ','abs',[lgRot('M0 0L0 -48M0 -30L-12 -42M0 -30L12 -42M0 -16L-9 -25M0 -16L9 -25',6),0,3.6]);
 S('halo','Halo','วงแหวนแสง','abs',[lgRing(48,38)],[dots(12,30,2.4),1]);S('slash','Brush slash','ฝีแปรงเฉียง','abs',['M-50 22C-20 4 14 -12 50 -24C40 -10 30 -4 22 0L46 -4C14 14 -16 24 -50 30Z']);
 // shapes and lines
 S('circle','Circle','วงกลม','shape',['O 0 0 50 50 0 360']);S('ring','Ring','วงแหวน','shape',['O 0 0 47 47 0 360',0,5]);S('ringT','Thin ring','วงแหวนบาง','shape',['O 0 0 49 49 0 360',0,1.6]);S('oval','Oval','วงรี','shape',['O 0 0 50 32 0 360']);
 S('sq','Square','สี่เหลี่ยม','shape',[lgBox(50,50)]);S('sqR','Rounded square','สี่เหลี่ยมมน','shape',[lgBox(50,50,14)]);S('pill','Capsule','แคปซูล','shape',[lgBox(50,14,14)]);S('bar','Bar','แถบ','shape',[lgBox(50,7)]);S('skew','Slanted bar','แถบเอียง','shape',['M-44 -12L50 -12L44 12L-50 12Z']);
 S('line','Line','เส้น','shape',['M-50 0L50 0',0,3]);S('line2','Double line','เส้นคู่','shape',['M-50 -4L50 -4M-50 4L50 4',0,2]);S('lineD','Dotted line','เส้นจุด','shape',[lgRep('O 0 0 2.4 2.4 0 360',11,i=>[-50+i*10,0,1,0])]);
 S('lineO','Ornament line','เส้นประดับ','shape',['M-50 0L-12 0M12 0L50 0',0,2],['M0 -8L8 0L0 8L-8 0Z',1]);S('lineW','Wavy line','เส้นคลื่น','shape',['M-50 0Q-41.700 -11 -33.300 0Q-25 11 -16.700 0Q-8.300 -11 0 0Q8.300 11 16.700 0Q25 -11 33.300 0Q41.700 11 50 0',0,3.4]);
 S('arc','Arc','เส้นโค้ง','shape',['O 0 40 50 50 200 340',0,4]);S('arc2','Two arcs','เส้นโค้งคู่','shape',['O 0 0 48 48 200 340',0,3],['O 0 0 48 48 20 160',0,3]);S('chev','Chevrons','ลูกศรซ้อน','shape',['M-50 -10L0 12L50 -10M-50 4L0 26L50 4',0,4]);
 // frames, badges, borders
 S('frame','Frame','กรอบ','frame',[lgBox(48,34),0,3]);S('frame2','Double frame','กรอบสองชั้น','frame',[lgBox(49,35),0,3],[lgBox(44,30),1,1.4]);S('frameR','Rounded frame','กรอบมน','frame',[lgBox(48,34,10),0,3.4]);
 S('frameC','Corner frame','กรอบมุม','frame',[mir(ph('M-26 -34L-48 -34L-48 -14M-26 34L-48 34L-48 14')),0,3.4]);S('frameO','Oval frame','กรอบวงรี','frame',['O 0 0 49 35 0 360',0,2.6],['O 0 0 45 31 0 360',1,1.2]);
 S('frameD','Deco frame','กรอบเดโค','frame',['M-40 -34L40 -34L40 -28L48 -28L48 28L40 28L40 34L-40 34L-40 28L-48 28L-48 -28L-40 -28Z',0,2.6],['M-36 -29L36 -29L36 -23L43 -23L43 23L36 23L36 29L-36 29L-36 23L-43 23L-43 -23L-36 -23Z',1,1.2]);
 S('dotring','Dotted border','ขอบจุด','frame',[dots(28,46,2.2)]);S('scallop','Scalloped badge','ตราขอบหยัก','frame',[lgPolar(a=>46+4*Math.cos(a*16))],['O 0 0 39 39 0 360',1,1.6]);
 S('shield','Shield','โล่','frame',['M0 -50C14 -42 30 -38 44 -38C46 4 34 34 0 50C-34 34 -46 4 -44 -38C-30 -38 -14 -42 0 -50Z'],['M0 -42C12 -35 26 -32 37 -32C38 2 28 28 0 42C-28 28 -38 2 -37 -32C-26 -32 -12 -35 0 -42Z',1,1.8]);
 S('hexB','Hexagon badge','ตราหกเหลี่ยม','frame',[lgPoly(6,50)],[lgPoly(6,42),1,2]);S('seal','Seal','ตราประทับ','frame',[lgStar(24,50,44)],['O 0 0 37 37 0 360',1,2]);S('ticket','Ticket','ตั๋ว','frame',['M-50 -24L50 -24L50 -8O50 0 8 8 -90 -270L50 24L-50 24L-50 8O-50 0 8 8 90 -90L-50 -24Z']);
 S('stamp','Square seal','ตราสี่เหลี่ยม','frame',[lgBox(48,48,8)],[lgBox(41,41,5),1,2]);S('sunray','Sunburst','รัศมีพระอาทิตย์','frame',[lgRot('M0 0L-6 -50L6 -50Z',14)]);S('lace','Lace border','ขอบลูกไม้','frame',[lgPolar(a=>47+3*Math.abs(Math.sin(a*12))),0,2],[dots(24,42,1.5),0]);
})();
// ---- "48 line" letters: single thin lines like classic 48-style lettering ------------------------------------------------
const LG_L48={A:[84,'M0 100L42 0L84 100M11.8 72L72.2 72'],B:[62,'M0 0L0 100M0 0L36 0O36 23 23 23 -90 90L0 46M0 46L35 46O35 73 27 27 -90 90L0 100'],C:[84,'O50 50 50 50 -48 -312'],D:[74,'M0 0L0 100L24 100O24 50 50 50 90 -90L0 0'],E:[52,'M52 0L0 0L0 100L52 100M0 48L46 48'],F:[50,'M50 0L0 0L0 100M0 48L44 48'],G:[92,'O50 50 50 50 -48 -360L58 50'],H:[66,'M0 0L0 100M66 0L66 100M0 48L66 48'],I:[0,'M0 0L0 100'],J:[40,'M40 0L40 79O20 79 20 21 0 170'],K:[62,'M0 0L0 100M58 0L0 60M19 40L62 100'],L:[48,'M0 0L0 100L48 100'],M:[88,'M0 100L0 0L44 72L88 0L88 100'],N:[72,'M0 100L0 0L72 100L72 0'],O:[100,'O50 50 50 50 0 360'],P:[56,'M0 100L0 0L29 0O29 27 27 27 -90 90L0 54'],Q:[100,'O50 50 50 50 0 360M62 68L98 102'],R:[60,'M0 100L0 0L29 0O29 27 27 27 -90 90L0 54M26 54L60 100'],S:[56,'O28 24 24 24 -28 -270O28 74 27 26 -90 150'],T:[62,'M0 0L62 0M31 0L31 100'],U:[66,'M0 0L0 67O33 67 33 33 180 0L66 0'],V:[78,'M0 0L39 100L78 0'],W:[118,'M0 0L30 100L59 12L88 100L118 0'],X:[72,'M0 0L72 100M72 0L0 100'],Y:[70,'M0 0L35 50L70 0M35 50L35 100'],Z:[64,'M0 0L64 0L0 100L64 100'],
 0:[66,'O33 50 33 50 0 360'],1:[22,'M0 18L22 0L22 100'],2:[58,'O28 28 27 28 180 400L0 100L58 100'],3:[54,'O26 23 23 23 -150 90O26 73 28 27 -90 150'],4:[72,'M54 100L54 0L0 73L72 73'],5:[56,'M50 0L10 0L6 46O27 68 29 32 -132 150'],6:[60,'O30 69 30 31 0 360M46 0C18 16 0 42 0 69'],7:[56,'M0 0L56 0L18 100'],8:[62,'O31 23 23 23 0 360O31 73 31 27 0 360'],9:[60,'O30 31 30 31 0 360M14 100C42 84 60 58 60 31'],'-':[34,'M0 52L34 52'],'.':[4,'M0 97L4 97L4 100L0 100Z'],'!':[0,'M0 0L0 72M0 94L0 100'],'&':[70,'M70 100L16 34C4 18 14 0 28 0C44 0 52 20 34 34L18 46C-8 66 0 100 28 100C50 100 62 80 66 58'],"'":[0,'M0 0L0 16'],'+':[40,'M0 52L40 52M20 32L20 72'],' ':[34,'']};
const lgIs48=t=>[...String(t||'').toUpperCase()].every(c=>c=='\n'||LG_L48[c]);
function lgLay48(E){const G=String(E.tx||'').toUpperCase().split('\n').map(l=>[...l]),gap=((E.ls==null?.1:+E.ls)*100),lh=(+E.lh||1.1)*100,out=[];const W=G.map(l=>l.reduce((a,c,i)=>a+LG_L48[c][0]+(i?gap:0),0)),mx=Math.max(1,...W);
 G.forEach((l,li)=>{let x=E.al=='l'?-mx/2:E.al=='r'?mx/2-W[li]:-W[li]/2;const y=(li-(G.length-1)/2)*lh-50;l.forEach(c=>{lgPath(LG_L48[c][1]).forEach(P=>{const Q=P.map(([a,b])=>[(a+x)/100,(b+y)/100]);if(P.z)Q.z=1;out.push(Q)});x+=LG_L48[c][0]+gap})});return out}
// ---- one element → outlines in logo units ---------------------------------------------------------------------------------
const LG_TK=['f','b','it','ls','lh','cv','al','vt'];
let LG_WAIT=0; // set when a font was still loading while a logo was drawn
function lgEl(E){const x=+E.x||0,y=+E.y||0,s=+E.s||40,sx=+E.sx||1,sy=+E.sy||1,a=(+E.r||0)*lgD,ca=Math.cos(a),sa=Math.sin(a),out=[];
 const put=(P,k,z)=>{const Q=P.map(([u,v])=>{u*=k*sx;v*=k*sy;return[x+u*ca-v*sa,y+u*sa+v*ca]});if(z)Q.z=1;return Q};
 if(E.t=='x'){if(!String(E.tx||'').trim())return out;
  if(E.f=='line48'&&lgIs48(E.tx)&&!E.cv&&!E.vt){out.push({c:0,sw:(+E.lw||6),p:lgLay48(E).map(P=>put(P,s,P.z))});return out}
  const L=ztxLayout({t:E.tx,f:E.f||'sans',b:E.b,i:E.it,ls:E.ls==null&&E.f=='line48'?.04:E.ls,lh:E.lh,cv:E.cv,al:E.al=='l'||E.al=='r'?E.al:'',vt:E.vt});if(!L.ready)LG_WAIT=1;out.push({c:0,sw:0,p:L.p.map(P=>put(P,s,1))});return out}
 const D=LGS[E.k];if(!D)return out;const m=(Math.abs(sx)+Math.abs(sy))/2;D[3].forEach(([L,c,w])=>out.push({c,sw:w?w*s/100*Math.abs(m)*(+E.lw||1):0,p:L.map(P=>put(P,s/100,P.z||!w))}));return out}
const lgCol=(p,c,d)=>/^#[0-9a-f]{6}$/i.test(c||'')?c:({P:p.P,S:p.S,A:p.A,T:p.T,O:p.O,B:p.B,W:'#ffffff',K:'#1f1b24'})[c]||d||p.P;
const lgLum=c=>{const n=parseInt(c.slice(1),16);return((n>>16)*.299+(n>>8&255)*.587+(n&255)*.114)/255};
function lgBBox(G,pad=0){let a=1e9,b=1e9,c=-1e9,d=-1e9;G.forEach(q=>q.p.forEach(P=>P.forEach(([x,y])=>{const w=q.sw/2;if(x-w<a)a=x-w;if(x+w>c)c=x+w;if(y-w<b)b=y-w;if(y+w>d)d=y+w})));return a>c?null:[a-pad,b-pad,c+pad,d+pad]}
const lgPad=E=>Math.max((+E.ow||0)+(+E.o2w||0),E.gl?(+E.gs||8)*.8:0,E.sh?Math.max(Math.abs(E.hx==null?3:+E.hx),Math.abs(E.hy==null?3:+E.hy))+(+E.ow||0):0,E.em?1.2:0);
const lgEls=C=>(C&&Array.isArray(C.els)?C.els:[]).filter(E=>E&&!E.hid);
function lgBox0(C){let B=null;lgEls(C).forEach(E=>{const b=lgBBox(lgEl(E),lgPad(E));if(b)B=B?[Math.min(B[0],b[0]),Math.min(B[1],b[1]),Math.max(B[2],b[2]),Math.max(B[3],b[3])]:b});return B||[-60,-40,60,40]}
const lgBgOn=C=>!!(C.bg&&C.bg.on);
function lgBoxOf(C){if(lgBgOn(C)){const w=(+C.bg.w||360)/2,h=(C.bg.k=='circle'?(+C.bg.w||360):(+C.bg.h||260))/2;return[-w,-h,w,h]}return lgBox0(C)}
// ---- painting ------------------------------------------------------------------------------------------------------------------
// map(x, y) → place in the picture; u = how large one logo unit is there. mono = one colour, with cut-outs kept readable
const LG_FOIL={gold:['#fff3c4','#d9ab4a','#8f6420','#ffe9a8','#c8963a','#f6dc94'],silver:['#ffffff','#b9bfcc','#7d8596','#f4f6fa','#a4abba','#e3e7ee']};
function lgD2(q,map){return q.p.map(P=>{let d='';if(map){const Q=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[i+1]||(P.z||!q.sw?P[0]:null);Q.push(a);if(b){const n=Math.min(12,Math.floor(Math.hypot(a[0]-b[0],a[1]-b[1])/22));for(let j=1;j<=n;j++)Q.push([a[0]+(b[0]-a[0])*j/(n+1),a[1]+(b[1]-a[1])*j/(n+1)])}}if(P.z)Q.z=1;P=Q}for(let i=0;i<P.length;i++){const m=map?map(P[i][0],P[i][1]):P[i];d+=(i?'L':'M')+lgR(m[0])+' '+lgR(m[1])}return d+(P.z||!q.sw?'Z':'')}).join('')}
const lgMetal=c=>[[0,mixc(c,'#ffffff',.62)],[.28,c],[.47,mixc(c,'#2a1808',.34)],[.53,mixc(c,'#ffffff',.72)],[.78,c],[1,mixc(c,'#2a1808',.3)]];
function lgFill(E,c,c2,id,defs){const m=E.fl||'solid';if(m=='none')return'none';if(m=='solid'||!m)return c;const a=(E.ga==null?90:+E.ga)*lgD,x=Math.cos(a)/2,y=Math.sin(a)/2,st=m=='metal'?lgMetal(c):m=='two'?[[0,c],[.5,c],[.5,c2],[1,c2]]:[[0,c],[1,c2]];
 defs.push(`<linearGradient id="${id}" x1="${lgR(.5-x)}" y1="${lgR(.5-y)}" x2="${lgR(.5+x)}" y2="${lgR(.5+y)}">${st.map(([o,q])=>`<stop offset="${o}" stop-color="${q}"/>`).join('')}</linearGradient>`);return`url(#${id})`}
const lgIn=(p,L)=>{let w=0;L.forEach(P=>{for(let i=0,j=P.length-1;i<P.length;j=i++){const[x1,y1]=P[j],[x2,y2]=P[i];if((y1<=p[1])!=(y2<=p[1])&&p[0]<(x2-x1)*(p[1]-y1)/(y2-y1)+x1)w+=y2>y1?1:-1}});return w!=0};
function lgPaint(C,id,o={}){const p=C.p||{},map=o.map,u=o.u||1,defs=[],n=v=>lgR(v*u),J='stroke-linejoin="round" stroke-linecap="round"',els=lgEls(C);let s='';
 const pathOf=(q,fill,extra='')=>q.sw?`<path d="${q.d}" fill="none" stroke="${fill}" stroke-width="${n(q.sw)}" ${J}${extra}/>`:`<path d="${q.d}" fill="${fill}"${extra}/>`,edge=(q,c,w,extra='')=>`<path d="${q.d}" fill="${q.sw?'none':c}" stroke="${c}" stroke-width="${n(q.sw+w*2)}" ${J}${extra}/>`;
 const mono=o.mono||C.mono;if(mono){// what lies on a filled surface is cut out of it, so badges and frames keep their lettering
  const S=[];let m='',bgv=0;if(lgBgOn(C)&&!o.nobg)bgv=1;els.forEach(E=>{const G=lgEl(E);let base=null;G.forEach((q,gi)=>{q.d=lgD2(q,map);const pts=q.p.slice(0,6).flatMap(P=>[P[0],P[P.length>>1]]);let v=bgv?0:1;
    if(E.t=='x'||gi==0||G.length>1){for(let i=S.length-1;i>=0;i--){const z=S[i],k=pts.filter(t=>lgIn(t,z.p)).length;if(k>pts.length*.55){v=z.v?0:1;break}}}
    if(E.fl=='none'&&!q.sw){if(+E.ow)m+=`<path d="${q.d}" fill="none" stroke="${v?'#fff':'#000'}" stroke-width="${n(Math.max(1.5,+E.ow*1.4))}" ${J}/>`;return}
    if(base==null)base=v;if(+E.ow&&gi==0)m+=edge(q,v?'#000':'#fff',Math.min(3,+E.ow*.6+.6));m+=pathOf(q,v?'#fff':'#000');if(!q.sw)S.push({p:q.p,v})})});
  const B=(o.box||lgBoxOf(C)),c=[[B[0],B[1]],[B[2],B[1]],[B[2],B[3]],[B[0],B[3]]].map(([x,y])=>map?map(x,y,1):[x,y]),X=c.map(z=>z[0]),Y=c.map(z=>z[1]),pd=6*u,x0=lgR(Math.min(...X)-pd),y0=lgR(Math.min(...Y)-pd),w=lgR(Math.max(...X)-x0+pd),h=lgR(Math.max(...Y)-y0+pd),r=`x="${x0}" y="${y0}" width="${w}" height="${h}"`;
  const bg=bgv?lgBgPath(C,map):'';return`<mask id="${id}m" maskUnits="userSpaceOnUse" ${r}><rect ${r} fill="#000"/>${bg?`<path d="${bg}" fill="#fff"/>`:''}${m}</mask>${LG_FOIL[mono]?`<linearGradient id="${id}f" x1="0" y1="0" x2=".25" y2="1">${LG_FOIL[mono].map((c,i,L)=>`<stop offset="${lgR(i/(L.length-1))}" stop-color="${c}"/>`).join('')}</linearGradient>`:''}<rect ${r} fill="${LG_FOIL[mono]?`url(#${id}f)`:mono}" mask="url(#${id}m)"/>`}
 let bg='',cl='';if(lgBgOn(C)&&!o.nobg){const d=lgBgPath(C,map),c=lgCol(p,C.bg.c||'B'),c2=lgCol(p,C.bg.c2||'S'),f=C.bg.g?lgFill({fl:'lin',ga:C.bg.ga},c,c2,id+'bg',defs):c;bg=`<path d="${d}" fill="${f}"/>`;if(C.bg.cl){defs.push(`<clipPath id="${id}bc"><path d="${d}"/></clipPath>`);cl=`clip-path="url(#${id}bc)"`}}
 els.forEach((E,ei)=>{const G=lgEl(E);if(!G.length)return;const e=id+'e'+ei,cs=[lgCol(p,E.c,E.t=='x'?p.T:p.P),lgCol(p,E.c2,p.S),lgCol(p,E.c3,p.A)],oc=lgCol(p,E.oc,p.O),o2=lgCol(p,E.o2c,p.P),ow=+E.ow||0,o2w=+E.o2w||0;G.forEach(q=>q.d=lgD2(q,map));let g='';
  if(E.gl){const gw=(+E.gs||8),c=lgCol(p,E.gc,cs[0]);[[1,.12],[.66,.2],[.33,.32]].forEach(([k,a])=>G.forEach(q=>g+=edge(q,c,ow+o2w+gw*k*.8,` opacity="${a}"`)))}
  if(E.sh){const c=lgCol(p,E.hc,'#2a1a34'),f=` transform="translate(${n(E.hx==null?3:+E.hx)} ${n(E.hy==null?3:+E.hy)})" opacity="${E.ho==null?.35:+E.ho}"`;g+=`<g${f}>${G.map(q=>edge(q,c,ow+o2w)).join('')}</g>`}
  if(o2w)G.forEach(q=>g+=edge(q,o2,ow+o2w));if(ow)G.forEach(q=>g+=E.fl=='none'?`<path d="${q.d}" fill="none" stroke="${oc}" stroke-width="${n((q.sw||0)+ow*2)}" ${J}/>`:edge(q,oc,ow));
  if(E.em){const c=cs[0],k=+E.es||1.3;G.forEach(q=>{g+=`<g transform="translate(${n(-k)} ${n(-k)})">${pathOf(q,mixc(c,'#ffffff',.6))}</g><g transform="translate(${n(k)} ${n(k)})">${pathOf(q,mixc(c,'#1a1020',.45))}</g>`})}
  G.forEach((q,i)=>{let c=cs[q.c],f=c;if(E.fl=='metal')f=q.sw&&!q.p.some(P=>P.length>4)?c:lgFill(E,c,c,e+'g'+i,defs);else if(E.t=='x'&&E.fl)f=lgFill(E,c,cs[1],e+'g'+i,defs);else if(E.fl=='lin'&&q.c==0)f=lgFill(E,c,lgCol(p,E.g2,mixc(c,'#ffffff',.55)),e+'g'+i,defs);else if(E.fl=='two'&&q.c==0)f=lgFill(E,c,lgCol(p,E.g2,mixc(c,'#1a1020',.2)),e+'g'+i,defs);else if(E.fl=='none')return;g+=pathOf(q,f)});
  if(E.gs2&&E.fl!='none'){const f=e+'gl';defs.push(`<linearGradient id="${f}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".46" stop-color="#fff" stop-opacity=".22"/><stop offset=".47" stop-color="#fff" stop-opacity="0"/></linearGradient>`);G.forEach(q=>{if(!q.sw)g+=`<path d="${q.d}" fill="url(#${f})"/>`})}
  if(E.gt&&E.fl!='none'){const f=e+'gt',z=n(26),pr=[[3,4,1.300],[13,9,.8],[21,3,1],[8,16,.7],[18,20,1.400],[4,23,.9],[24,13,.7]];defs.push(`<pattern id="${f}" width="${z}" height="${z}" patternUnits="userSpaceOnUse">${pr.map(([x,y,r],i)=>`<path d="M${n(x)} ${n(y-r*1.8)}L${n(x+r*.5)} ${n(y-r*.5)}L${n(x+r*1.8)} ${n(y)}L${n(x+r*.5)} ${n(y+r*.5)}L${n(x)} ${n(y+r*1.8)}L${n(x-r*.5)} ${n(y+r*.5)}L${n(x-r*1.8)} ${n(y)}L${n(x-r*.5)} ${n(y-r*.5)}Z" fill="#fff" opacity="${i%2?.75:.95}"/>`).join('')}</pattern>`);G.forEach(q=>g+=pathOf(q,`url(#${f})`))}
  const op=E.o==null?1:+E.o;s+=op<1?`<g opacity="${op}">${g}</g>`:g});
 return(defs.length?`<defs>${defs.join('')}</defs>`:'')+bg+(cl?`<g ${cl}>${s}</g>`:s)}
function lgBgPath(C,map){const B=lgBoxOf(C),w=B[2],h=B[3],k=C.bg.k||'rect';return lgD2({sw:0,p:k=='circle'?lgPath(`O 0 0 ${w} ${w} 0 360`):lgBox(w,h,k=='round'?Math.min(w,h)*.16:0)},map)}
// a complete picture; opt: w, h, mono, nobg, pad
function lgSvg(C,o={}){const id=o.id||'lg'+(++PTC[0]),B=lgBoxOf(o.nobg?{...C,bg:null}:C),pd=o.pad==null?(lgBgOn(C)&&!o.nobg?0:4):o.pad,w=B[2]-B[0]+pd*2,h=B[3]-B[1]+pd*2;
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${lgR(B[0]-pd)} ${lgR(B[1]-pd)} ${lgR(w)} ${lgR(h)}"${o.w?` width="${o.w}"`:''}${o.h?` height="${o.h}"`:''}${o.cls?` class="${o.cls}"`:''} preserveAspectRatio="xMidYMid meet">${lgPaint(C,id,o)}</svg>`}

// ---- a safe copy of a stored or imported composition: only known fields and values --------------------------------------------------
const LG_NUM={x:[-600,600],y:[-600,600],s:[4,900],sx:[-8,8],sy:[-8,8],r:[-180,180],o:[.03,1],ow:[0,30],o2w:[0,30],gs:[1,40],hx:[-40,40],hy:[-40,40],ho:[0,1],es:[.3,5],ls:[-.3,2],lh:[.5,3],cv:[-330,330],lw:[.2,20],ga:[0,360]},LG_FLAG=['b','it','vt','gl','sh','em','gs2','gt','hid','lk'],LG_COLK=['c','c2','c3','oc','o2c','gc','hc','g2'],LG_EMAX=48,LG_TMAX=60;
const lgTxt=(s,n)=>[...String(s==null?'':s).replace(/[\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/g,'')].slice(0,n).join(''),lgOkC=c=>typeof c=='string'&&/^([PSATOBWK]|#[0-9a-f]{6})$/i.test(c),lgOwn=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function lgClean(C){if(!C||typeof C!='object')return null;const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),R={p:{},els:[]},D={P:'#e2557f',S:'#ffc4da',A:'#f0b84a',T:'#3b3346',O:'#ffffff',B:'#ffffff'},ids=new Set();for(const k in D)R.p[k]=/^#[0-9a-f]{6}$/i.test((C.p||{})[k]||'')?C.p[k].toLowerCase():D[k];
 if(C.bg&&typeof C.bg=='object'&&C.bg.on)R.bg={on:1,k:['rect','round','circle'].includes(C.bg.k)?C.bg.k:'rect',w:cl(+C.bg.w||360,60,900),h:cl(+C.bg.h||260,60,900),c:lgOkC(C.bg.c)?C.bg.c:'B',...(C.bg.g?{g:1,c2:lgOkC(C.bg.c2)?C.bg.c2:'S',ga:cl(+C.bg.ga||0,0,360)}:{}),...(C.bg.cl?{cl:1}:{})};
 if(lgOwn(LG_FOIL,C.mono)||/^#[0-9a-f]{6}$/i.test(C.mono||''))R.mono=C.mono;
 (Array.isArray(C.els)?C.els:Object.values(C.els||{})).slice(0,LG_EMAX).forEach((e,i)=>{if(!e||typeof e!='object')return;const o={i:/^[\w-]{1,16}$/.test(e.i||'')&&!ids.has(e.i)?e.i:'n'+i};while(ids.has(o.i))o.i+='_';ids.add(o.i);if(e.t=='x'){o.t='x';o.tx=lgTxt(e.tx,LG_TMAX);o.f=ztxFont(e.f)[0];if(e.al=='l'||e.al=='r')o.al=e.al}else{if(!lgOwn(LGS,e.k))return;o.t='s';o.k=e.k}
  for(const k in LG_NUM)if(e[k]!=null&&isFinite(+e[k]))o[k]=cl(+e[k],...LG_NUM[k]);LG_FLAG.forEach(k=>{if(e[k])o[k]=1});LG_COLK.forEach(k=>{if(lgOkC(e[k]))o[k]=e[k]});if(['lin','two','metal','none'].includes(e.fl))o.fl=e.fl;if(['main','num','sub','sym','dec','shape'].includes(e.ro))o.ro=e.ro;if(e.n)o.n=lgTxt(e.n,24);R.els.push(o)});return R}
