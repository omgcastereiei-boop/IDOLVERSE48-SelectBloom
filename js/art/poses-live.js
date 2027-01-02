// =====================================================================================
//  Livestream poses (ids 260-285, group "live"): waving, finger heart, blowing a kiss, reading the comments, eating, gaming, make-up …
//  Same description as poses-life.js; new things to hold are added to PSL_IT. The arms are described for a seated or standing upper body.
// =====================================================================================
{const L='#4a3a5c',S=`stroke="${L}" stroke-width=".3"`,R=(x,y,w,h,f,r=.5,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
Object.assign(PSL_IT,{
 chop:()=>`<path d="M-.8 3L-9 -10M.9 3L-7.400 -11" stroke="#a9774f" stroke-width=".8" stroke-linecap="round"/><path d="M-9 -10q-2.500 4-1.300 9M-8.200 -10.500q-1 5-.2 10M-7.400 -11q.6 5 .4 9" stroke="#f4cf8a" stroke-width=".9" fill="none" stroke-linecap="round"/>`,
 chip:()=>`<ellipse cx="0" cy="-5" rx="3.600" ry="2.700" fill="#f2c95a" ${S} transform="rotate(-20 0 -5)"/><path d="M-1.600 -5.400h.1M.8 -4.400h.1M1 -6.200h.1" stroke="#c9853a" stroke-width=".8" stroke-linecap="round"/>`,
 lip:()=>R(-1.300,-4,2.600,6.500,'#4a3f5c',.5,S)+R(-1.050,-6,2.100,2.200,'#e9c96a',.2)+`<path d="M-.9 -6V-8.500L.9 -9.800V-6Z" fill="#e0526f"/>`,
 brush:()=>R(-.7,-4,1.400,10,'#f2a6bd',.5,S)+R(-1.100,-6,2.200,2.200,'#e9c96a',.3)+`<path d="M-1.100 -6Q-3 -10 0 -12Q3 -10 1.100 -6Z" fill="#6a4a4a"/>`,
 iron:()=>R(-1.500,-2,3,9,'#f2a6bd',1,S)+R(-1,-15,2,13,'#d9dde6',.9,S),
 bear:()=>`<circle cy="-4" r="5" fill="#d9a877" ${S}/><circle cy="-11" r="4.300" fill="#d9a877" ${S}/><circle cx="-3.400" cy="-14.600" r="1.600" fill="#d9a877" ${S}/><circle cx="3.400" cy="-14.600" r="1.600" fill="#d9a877" ${S}/><ellipse cy="-9.800" rx="1.900" ry="1.400" fill="#fff0dc"/><circle cx="-1.500" cy="-12" r=".5" fill="#3a2a24"/><circle cx="1.500" cy="-12" r=".5" fill="#3a2a24"/>`,
 disc:()=>R(-6,-13,12,12,'#f58fb5',.6,S)+`<circle cy="-7" r="3.600" fill="#fff"/><circle cy="-7" r="1" fill="#f58fb5"/>`,
 pouch:()=>R(-5.500,-7,11,8,'#b9a4e6',1.600,S)+`<path d="M-5 -5H5" stroke="#fff" stroke-width=".6"/><circle cx="4.200" cy="-5" r=".8" fill="#ffe08a"/>`,
 letter:()=>R(-6,-9,12,8,'#fff8ec',.5,S)+`<path d="M-6 -9L0 -4.500L6 -9" stroke="#c99a7a" stroke-width=".4" fill="none"/><path d="M0 -3.400c1.200-1.400 2.800.2 0 2.200c-2.800-2-1.200-3.600 0-2.200z" fill="#f2708f"/>`,
 key:()=>`<circle cy="-3" r="1.800" fill="none" stroke="#c9a24a" stroke-width=".7"/><circle cy="-8" r="3.400" fill="#9fd0b0" ${S}/><path d="M-1.600 -8.600h.1M1.500 -8.600h.1M-1 -6.900q1 .8 2 0" stroke="#3a2a24" stroke-width=".6" fill="none" stroke-linecap="round"/>`,
 onigiri:()=>`<path d="M0 -10Q6 -3 5 0Q0 1.500 -5 0Q-6 -3 0 -10Z" fill="#fffdf8" ${S}/>`+R(-2,-4,4,4.600,'#33463a',.2)});
const PAD=(x,y)=>`<g transform="translate(${N2(x)} ${N2(y)})"><path d="M-11 4Q-13 -6 -7 -6.500H7Q13 -6 11 4Q8.500 6 5.500 2H-5.500Q-8.500 6 -11 4Z" fill="#fffaf6" stroke="#4a3a5c" stroke-width=".35"/><circle cx="6" cy="-3" r="1.100" fill="#ff8fb0"/><circle cx="8.400" cy="-1.200" r="1.100" fill="#8fc7f0"/><path d="M-7 -4.400v4M-9 -2.400h4" stroke="#7a7288" stroke-width="1"/><rect x="-2.600" y="-4.600" width="5.200" height="2.400" rx=".5" fill="#8fd0ff"/></g>`;
{const f=bodyParts;bodyParts=function(m,a,pose,id,D,sk){const B=f.apply(this,arguments),P=PS_CUR;try{if(P&&P.pad&&B)B.g=(B.g||'')+PAD(50,P.pad)}catch(e){}return B}}
PSX_CAT.push(['live','Livestream','ไลฟ์สตรีม']);I18N_TH['Livestream']='ไลฟ์สตรีม';
const A=(id,en,th,o)=>{psAdd(id,'live',en,th,o);NPOSE[id]=()=>psPz(PSX[id]);I18N_TH[en]=th},lap={e:[29,69],h:[42,82]},oL=[-16,-6],both={L:{e:[29,67],h:[43,69]},R:{e:[71,67],h:[57,69]}};
A(260,'Waving hello','โบกมือทักทาย',{tilt:-4,L:lap,R:{e:[77,61],h:[75,41]},gR:'palm',ex:1});
A(261,'Waving wide','โบกมือกว้าง ๆ',{tilt:4,L:lap,R:{e:[79,60],h:[86,43]},gR:'palm',ex:1});
A(262,'Finger heart','มินิฮาร์ท',{tilt:-7,L:lap,R:{e:[75,64],h:[69,49]},gR:'mini',ex:17});
A(263,'Two peace signs','ชูสองนิ้วสองมือ',{tilt:5,L:{e:[23,60],h:[23,43]},R:{e:[77,60],h:[77,43]},gL:'peace',gR:'peace',ex:1});
A(264,'Blowing a kiss','ส่งจูบ',{tilt:-6,L:lap,R:{e:[74,64],h:[59,42]},gR:'kissm',ex:36});
A(265,'Reading the comments','อ่านคอมเมนต์',{tilt:7,rot:3,L:{e:[30,68],h:[44,74]},R:{e:[71,68],h:[58,62]},gR:'point',ex:14});
A(266,'Tilting the head','เอียงคอ',{tilt:13,L:lap,R:{e:[72,68],h:[59,80]},ex:2});
A(267,'Eating with chopsticks','คีบกินด้วยตะเกียบ',{tilt:5,L:{e:[29,68],h:[43,76]},R:{e:[75,64],h:[66,49]},gR:'chop',ex:15});
A(268,'Eating a snack','กินขนม',{tilt:-5,L:lap,R:{e:[74,64],h:[60,45]},gR:'chip',ex:15});
A(269,'Playing a game','เล่นเกม',{tilt:3,pad:72,...both,gL:'none',gR:'none',ex:0});
A(270,'Holding the controller up high','ชูจอยเกม',{tilt:-6,rot:-4,pad:60,L:{e:[26,66],h:[43,58]},R:{e:[74,66],h:[57,58]},gL:'none',gR:'none',ex:3});
A(271,'Putting on lipstick','ทาลิปสติก',{tilt:4,L:{e:[29,66],h:[41,62]},gL:'flat',R:{e:[74,64],h:[61,43]},gR:'lip',ex:14});
A(272,'Brushing on blush','ปัดแก้ม',{tilt:-6,L:lap,R:{e:[76,62],h:[68,41]},gR:'brush',ex:14});
A(273,'Curling the hair','ม้วนผม',{tilt:8,L:{e:[24,58],h:[30,42]},gL:'cheek',R:{e:[79,58],h:[73,37]},gR:'iron',ex:14});
A(274,'Showing a plush toy','โชว์ตุ๊กตา',{tilt:-5,L:{e:[30,67],h:[45,68]},R:{e:[74,65],h:[67,56]},gR:'bear',ex:1});
A(275,'Hiding a yawn','ปิดปากหาว',{tilt:7,L:lap,R:{e:[74,64],f:[58,92]},gR:'flat',ex:42});
A(276,'Stretching the arms','บิดขี้เกียจ',{tilt:-6,rot:3,L:{e:[26,38],h:[40,18]},R:{e:[74,38],h:[56,16]},gL:'fist',gR:'fist',ex:36});
A(277,'Clapping','ปรบมือ',{tilt:3,L:{e:[28,66],h:[47,57]},R:{e:[72,66],h:[53,57]},gL:'flat',gR:'flat',ex:1});
A(278,'Hiding behind the hands','เอามือปิดหน้า',{tilt:8,L:{e:[29,62],f:[36,96]},R:{e:[71,62],f:[64,96]},gL:'cheek',gR:'cheek',ex:20});
A(279,'Pointing at the screen','ชี้ที่จอ',{tilt:-5,L:lap,R:{e:[76,64],h:[69,52]},gR:'point',ex:3});
A(280,'Hands together, please','พนมมือขอร้อง',{tilt:-5,L:{e:[30,66],h:[47,55]},R:{e:[70,66],h:[53,55]},gL:'flat',gR:'flat',ex:36});
A(281,'Showing a CD','โชว์แผ่นซีดี',{tilt:5,L:{e:[30,67],h:[45,66]},R:{e:[75,64],h:[69,54]},gR:'disc',ex:12});
A(282,'Showing a pouch','โชว์กระเป๋าใบเล็ก',{tilt:-5,L:lap,R:{e:[75,64],h:[68,54]},gR:'pouch',ex:1});
A(283,'Showing a letter','โชว์จดหมาย',{tilt:4,L:{e:[30,67],h:[45,66]},R:{e:[73,66],h:[60,61]},gR:'letter',ex:13});
A(284,'Showing a key ring','โชว์พวงกุญแจ',{tilt:-6,L:lap,R:{e:[76,62],h:[72,48]},gR:'key',ex:1});
A(285,'Eating a rice ball','กินโอนิกิริ',{tilt:5,L:{e:[30,67],h:[45,66]},R:{e:[74,65],h:[62,53]},gR:'onigiri',ex:15});
A(286,'Singing into a microphone','ร้องเพลงใส่ไมค์',{tilt:-4,L:lap,R:{e:[72,67],h:[57,52]},mic:['R',-14],ex:1});
A(287,'A finger on the lips','จุ๊ ความลับ',{tilt:6,L:lap,R:{e:[74,65],h:[51.5,42]},gR:'shush',ex:17})}
