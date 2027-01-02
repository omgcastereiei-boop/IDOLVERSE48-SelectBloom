// =====================================================================================
//  Everyday poses (ids 220-259, group "life"): selfies, drinks, a book, a phone, sitting on a chair, arms around a friend …
//  Same description as poses-x.js, so they also work in the Cover Studio and the Costume Studio. New hands carry an object
//  ('phone','cup','mug','book' …): psHand draws the grip and the object stands upright whatever the arm does.
// =====================================================================================
const PSL_IT=(()=>{const L='#4a3a5c',R=(x,y,w,h,f,r=.5,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`,S=`stroke="${L}" stroke-width=".3"`;return{
 phone:()=>R(-3.3,-9.2,6.6,12.4,'#f6e6f0',1.3,S)+R(-2.6,-8.4,2.9,3.6,'#e9cfe0',.8,`stroke="${L}" stroke-width=".18"`)+`<circle cx="-1.7" cy="-7.4" r=".65" fill="#3c3348"/><circle cx="-.5" cy="-6" r=".65" fill="#3c3348"/>`+`<path d="M0 -1.6c1.2-1.4 2.8.2 0 2.2c-2.8-2-1.2-3.600 0-2.200z" fill="#f58fb5"/>`,
 text:()=>`<g transform="rotate(-12)">${R(-2.6,-7.4,5.2,9.6,'#4a4560',1,S)}${R(-2.1,-6.800,4.2,8,'#bfe0f8',.5)}</g>`,
 cup:()=>`<path d="M-2.900 -7.600H2.900L2.200 3H-2.200Z" fill="#fffaf3" ${S}/><path d="M-2.700 -4.400H2.700L2.400 .3H-2.400Z" fill="#d99a72"/>`+R(-3.3,-8.7,6.6,1.4,'#f2e6dc',.5,S),
 iced:()=>`<path d="M.6 -12.500L-.2 -6" stroke="#f07fa8" stroke-width=".8"/><path d="M-2.900 -8H2.900L2.200 3H-2.200Z" fill="#e9f5fb" fill-opacity=".9" ${S}/><path d="M-2.700 -5.400H2.700L2.150 2.600H-2.150Z" fill="#c98e63"/><path d="M-2.700 -5.400H2.700L2.500 -2.600H-2.500Z" fill="#f5e4cf"/><rect x="-1.700" y="-4.600" width="1.700" height="1.700" rx=".3" fill="#fff" opacity=".6"/><rect x=".4" y="-3.200" width="1.500" height="1.500" rx=".3" fill="#fff" opacity=".5"/>`,
 mug:()=>`<path d="M-3.300 -6H3.300V1.400q0 1.800-1.800 1.800H-1.500q-1.800 0-1.800-1.800Z" fill="#ffd9e6" ${S}/><path d="M0 -3.600c1.200-1.400 2.800.2 0 2.200c-2.800-2-1.200-3.600 0-2.200z" fill="#fff"/><path d="M-1.300 -7.500q-1-1.200 0-2.400t0-2.400M1.300 -7.500q-1-1.200 0-2.400t0-2.400" stroke="#fff" stroke-width=".6" fill="none" opacity=".85" stroke-linecap="round"/>`,
 ice:()=>`<path d="M-2 -4L0 4.500L2 -4Z" fill="#e3a866" ${S}/><circle cx="0" cy="-5.600" r="2.700" fill="#ffc4d8" ${S}/><circle cx="0" cy="-9" r="2.200" fill="#fff4dc" ${S}/><circle cx=".3" cy="-11.400" r=".8" fill="#e2456a"/>`,
 uchiwa:()=>`<path d="M-.5 -3L-.35 5H.35L.5 -3Z" fill="#d9b27a" ${S}/><ellipse cy="-8.500" rx="6.600" ry="6.200" fill="#fff2d8" ${S}/><path d="M-4.500 -7q2-3 4.500 0t4.500 0" stroke="#6fb4e0" stroke-width=".9" fill="none"/><circle cx="1.900" cy="-11" r="1.300" fill="#f2708f"/><circle cx="-2.300" cy="-5.600" r="1" fill="#f6b64a"/>`,
 umb:()=>`<g transform="rotate(-17)"><path d="M0 6V-58" stroke="#8a7a94" stroke-width=".9"/><g transform="translate(0 -13)"><path d="M-27 -30Q-22 -52 0 -52T27 -30Q20 -35 13.500 -30Q7 -35 0 -30Q-7 -35 -13.500 -30Q-20 -35 -27 -30Z" fill="#cfe6f6" fill-opacity=".92" ${S}/><path d="M0 -52Q-10 -44 -13.500 -30M0 -52Q10 -44 13.500 -30M0 -52V-30" stroke="#8fb6d6" stroke-width=".4" fill="none"/></g></g>`,
 bags:()=>`<path d="M-2 0q0-3 2-3t2 3" stroke="#a5758d" stroke-width=".6" fill="none"/>`+R(-5,0,10,12,'#ffd3e1',.6,S)+`<path d="M0 4.500c1.500-1.800 3.500.3 0 2.900c-3.500-2.600-1.500-4.700 0-2.900z" fill="#fff"/>`,
 fork:()=>`<path d="M0 4V-5M-.9 -5V-8M0 -5V-8M.9 -5V-8M-.9 -5H.9" stroke="#9a93a8" stroke-width=".55" fill="none"/><path d="M-1.700 -11.500h3.400v3h-3.400z" fill="#fff2dc" ${S}/><path d="M-1.700 -11.500h3.400v1h-3.400z" fill="#f38fb0"/>`,
 camera:()=>R(-5.5,-4,11,7.4,'#4c4658',1,S)+R(-2,-5.400,4,1.600,'#4c4658',.4)+R(-5.500,-4,11,2.300,'#d9cfc4',.8)+`<circle cy=".2" r="2.700" fill="#2c2836" stroke="#c9c2d4" stroke-width=".5"/><circle cx="-.7" cy="-.5" r=".7" fill="#9fc4e6"/>`,
 flower:()=>`<path d="M-3 -2L0 7L3 -2Z" fill="#f6ead8" ${S}/><path d="M-1.600 3.200h3.200" stroke="#f07fa8" stroke-width="1"/>${[[-3.300,-4.500,'#ffb3cb'],[3.300,-4.500,'#ffe08a'],[0,-6.600,'#ff9fbd'],[-1.700,-2.700,'#fff'],[1.900,-2.700,'#d9b8f0']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="2.200" fill="${c}" ${S}/><circle cx="${x}" cy="${y}" r=".7" fill="#f6b64a"/>`).join('')}`,
 taiyaki:()=>`<path d="M-4 -2.500q3-4 7-2.500l2.500-2.300v7.600L3 -1.900q-4 2.900-7-.6z" fill="#d9924c" ${S}/><circle cx="-2" cy="-3.300" r=".5" fill="#5b3a24"/><path d="M0 -4.500v3.400M1.400 -4.600v3.300" stroke="#a5642c" stroke-width=".3"/>`,
 candy:()=>`<path d="M0 5V-3" stroke="#d9b27a" stroke-width=".7"/><circle cy="-5.800" r="3.200" fill="#e2384f" ${S}/><path d="M-1.700 -7.400q1-1.200 2.300-.9" stroke="#fff" stroke-width=".7" fill="none" stroke-linecap="round"/>`,
 spark:()=>`<path d="M0 5V-7" stroke="#b9a08a" stroke-width=".5"/>${[...Array(10)].map((_,i)=>{const a=i*36*Math.PI/180;return`<path d="M0 -8L${N2(Math.cos(a)*6)} ${N2(-8+Math.sin(a)*6)}" stroke="${i%2?'#ffd76a':'#fff3c4'}" stroke-width=".6" stroke-linecap="round"/>`}).join('')}<circle cy="-8" r="1.300" fill="#fffbe6"/>`,
 gift:()=>R(-4.500,-6,9,8,'#e8556f',.5,S)+`<path d="M0 -6V2M-4.500 -2.500H4.500" stroke="#fff0c8" stroke-width="1.200"/><path d="M0 -6q-3.500-3.500-3.800-.9T0 -6q3.500-3.500 3.800-.9T0 -6" fill="#fff0c8" ${S}/>`,
 bottle:()=>R(-1.800,-7,3.600,10,'#cfe9f8',1,S)+R(-1.800,-4.500,3.600,3.500,'#6fb4e0',.2)+R(-1.100,-8.600,2.200,1.800,'#f2f6fa',.3,S),
 mic:()=>''}})();
const PSL_BOOK=(x,y)=>`<g transform="translate(${N2(x)} ${N2(y)})"><path d="M0 -5.500L-10 -7.500V4L0 6.300L10 4V-7.500Z" fill="#b9a4e6" stroke="#4a3a5c" stroke-width=".35"/><path d="M0 -5.500V6.300" stroke="#4a3a5c" stroke-width=".35"/><path d="M-7.500 -3.600L-2.500 -2.600M2.500 -2.600L7.500 -3.600" stroke="#fff" stroke-width=".7" opacity=".8"/></g>`;
{const f=psHand;psHand=function(t,h,ang,c,ln,sg){const o=PSL_IT[t];if(!o)return f.apply(this,arguments);const P=PS_CUR||{},r=-(P.rot||0),top=t=='bags';
  return`<g transform="translate(${N2(h[0])} ${N2(h[1]+(top?2:0))}) rotate(${N2(r)}) scale(${t=='umb'?1.05:1.38})">${o()}</g>`+psGrip(h,ang,c,ln)}}
{const f=bodyParts;bodyParts=function(m,a,pose,id,D,sk){const B=f.apply(this,arguments),P=PS_CUR;try{if(P&&P.book&&B)B.g=(B.g||'')+PSL_BOOK(50,P.book)}catch(e){}return B}}
PSX_CAT.push(['life','Everyday','ชีวิตประจำวัน']);I18N_TH['Everyday']='ชีวิตประจำวัน';
{const A=(id,en,th,o)=>{psAdd(id,'life',en,th,o);NPOSE[id]=()=>psPz(PSX[id]);I18N_TH[en]=th},two=(id,en,th,o)=>{A(id,en+' (left)',th+'ซ้าย',o);A(id+1,en+' (right)',th+'ขวา',psMir(o))},
 rel=[14,6],oL=[-16,-6],hipL={e:[25,64],h:[39.5,73]},pkL={e:[28,66],h:[38.500,84]},pkR={e:[72,66],h:[61.500,84]},seat=[[[41,97],[38,137]],[[57,98],[58,138]]],cross=[[[41,98],[43,138]],[[62,96],[39,113]]];
 A(220,'Mirror selfie','เซลฟี่หน้ากระจก',{tilt:-4,L:hipL,R:{e:[75,66],h:[69,52]},gR:'phone',legs:2,ex:14});
 A(221,'Mirror selfie with a peace sign','เซลฟี่หน้ากระจกชูสองนิ้ว',{tilt:5,L:{e:[22,60],h:[20,42]},gL:'peace',R:{e:[74,66],h:[66,53]},gR:'phone',ex:13});
 two(222,'Selfie, arm stretched out','ถือกล้องเซลฟี่',{tilt:6,rot:3,L:{e:[16,54],h:[-3,42]},gL:'none',R:{e:[77,58],f:[92,78]},gR:'peace',ex:13});
 two(224,'Selfie with a hand heart','เซลฟี่มินิฮาร์ท',{tilt:-6,L:{e:[16,54],h:[-3,42]},gL:'none',R:{e:[76,62],h:[75,46]},gR:'mini',ex:17});
 A(226,'Sipping coffee','จิบกาแฟ',{tilt:-3,L:{e:[30,68],h:[46,72]},R:{e:[72,64],f:[66,118]},gR:'cup',ex:30});
 A(227,'Warm mug in both hands','กุมแก้วอุ่น ๆ',{tilt:-6,L:{e:[30,67],h:[46,61]},R:{e:[70,67],h:[52,60]},gR:'mug',ex:14});
 A(228,'Takeaway drink, hand in the pocket','ถือแก้วล้วงกระเป๋า',{L:pkL,R:{e:[73,65],h:[70,55]},gR:'iced',legs:2,ex:16});
 A(229,'Reading','อ่านหนังสือ',{tilt:5,book:66,L:{e:[29,67],h:[40.500,68]},R:{e:[71,67],h:[59.500,68]},gL:'none',gR:'none',ex:44});
 A(230,'Hands in the pockets','ล้วงกระเป๋าสองข้าง',{L:pkL,R:pkR,tilt:3,ex:21});
 A(231,'Hand in the pocket, looking away','ล้วงกระเป๋ามองไปทางอื่น',{turn:.45,L:pkL,R:rel,gR:'relax',legs:2,ex:16});
 A(232,'Fixing the hair','จัดผม',{tilt:7,L:{e:[17,46],f:[6,56]},gL:'cheek',R:{e:[82,48],f:[92,64]},gR:'cheek',ex:14});
 A(233,'With an ice cream','ถือไอศกรีม',{tilt:-6,L:oL,gL:'relax',R:{e:[75,64],h:[70,48]},gR:'ice',ex:13});
 A(234,'With a summer fan','ถือพัดอุจิวะ',{tilt:5,L:hipL,R:{e:[76,63],h:[74,50]},gR:'uchiwa',ex:14});
 A(235,'Under an umbrella','กางร่ม',{tilt:-3,L:oL,gL:'relax',R:{e:[73,67],h:[69,58]},gR:'umb',ex:14});
 A(236,'With shopping bags','ถือถุงช้อปปิ้ง',{L:[-10,-3],gL:'bags',R:{e:[76,62],h:[78,44]},gR:'peace',legs:2,ex:13});
 A(237,'Looking at the phone','เล่นมือถือ',{tilt:4,L:pkL,R:{e:[71,67],h:[60,60]},gR:'text',ex:44});
 A(238,'Taking a photo','ถ่ายรูปด้วยกล้อง',{tilt:-4,L:{e:[30,66],h:[46,57]},R:{e:[70,66],h:[52,57]},gR:'camera',ex:14});
 A(239,'With a bouquet','ถือช่อดอกไม้',{tilt:-5,L:{e:[30,67],h:[46,66]},R:{e:[70,67],h:[51,64]},gR:'flower',ex:14});
 A(240,'Sitting on a chair','นั่งเก้าอี้',{L:{e:[28,69],h:[42,88]},R:{e:[72,69],h:[58,88]},gL:'none',gR:'none',legs:seat,front:'B',ex:14});
 A(241,'Sitting, legs crossed','นั่งไขว่ห้าง',{tilt:-5,L:{e:[28,69],h:[44,87]},R:{e:[72,67],h:[61,88]},top:'L',legs:cross,front:'B',ex:16});
 A(242,'Sitting, peace sign','นั่งชูสองนิ้ว',{tilt:6,L:{e:[28,69],h:[42,88]},R:{e:[77,60],h:[78,42]},gR:'peace',legs:seat,front:'B',ex:13});
 A(243,'Sitting with a warm mug','นั่งถือแก้วอุ่น ๆ',{tilt:-5,L:{e:[30,67],h:[46,63]},R:{e:[70,67],h:[52,62]},gR:'mug',legs:seat,front:'B',ex:14});
 A(244,'Sitting and reading','นั่งอ่านหนังสือ',{tilt:5,book:68,L:{e:[29,68],h:[40.500,70]},R:{e:[71,68],h:[59.500,70]},gL:'none',gR:'none',legs:cross,front:'B',ex:44});
 A(245,'Chin on both hands','เท้าคางสองมือ',{tilt:-4,L:{e:[30,71],f:[24,98]},R:{e:[70,71],f:[76,98]},gL:'cheek',gR:'cheek',ex:13});
 two(246,'Chin on one hand, looking away','เท้าคางมองออกไป',{tilt:-9,L:{e:[30,72],f:[24,94]},gL:'cheek',R:{e:[72,69],h:[52,76]},ex:16});
 A(248,'A bite of cake','กินเค้ก',{tilt:5,L:{e:[30,69],h:[44,76]},R:{e:[73,64],h:[66,54]},gR:'fork',ex:15});
 two(249,'Arm around a friend','โอบไหล่เพื่อน',{tilt:-6,L:{e:[20,57],h:[3,53]},gL:'flat',R:{e:[76,62],h:[78,44]},gR:'peace',ex:13});
 two(251,'Leaning on a friend','ซบเพื่อน',{rot:-7,tilt:-13,L:{e:[24,66],h:[18,82]},R:{e:[70,67],h:[40,70]},ex:14});
 A(253,'With a taiyaki','ถือไทยากิ',{tilt:-5,L:oL,gL:'relax',R:{e:[73,65],h:[66,55]},gR:'taiyaki',ex:15});
 A(254,'With a candy apple','ถือแอปเปิลเคลือบน้ำตาล',{tilt:6,L:hipL,R:{e:[75,64],h:[71,51]},gR:'candy',ex:17});
 A(255,'With a sparkler','ถือไฟเย็น',{tilt:-6,L:oL,gL:'relax',R:{e:[76,62],h:[77,48]},gR:'spark',ex:14});
 A(256,'With a present','ถือของขวัญ',{tilt:-5,L:{e:[30,67],h:[46,65]},R:{e:[70,67],h:[52,65]},gR:'gift',ex:13});
 A(257,'Water break','พักดื่มน้ำ',{tilt:3,L:hipL,R:{e:[75,64],h:[70,52]},gR:'bottle',ex:27});
 A(258,'Walking towards you','เดินเข้ามา',{tilt:-3,L:[-22,-4],gL:'relax',R:[16,22],gR:'relax',legs:[[[45,127],[44,173]],[[55,124],[55,160]]],ex:13});
 A(259,'Laughing behind a hand','ป้องปากหัวเราะ',{tilt:7,L:{e:[30,67],h:[55,70]},R:{e:[72,64],f:[60,106]},gR:'flat',ex:50})}
