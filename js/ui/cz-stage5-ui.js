// =====================================================================================
//  Ready-made looks, Thai names and random use of the clothes in js/art/cz-stage5.js
// =====================================================================================
const S5_LOOKS=(()=>{const N={t:'none'},L=[],W='#f8f7fb',K='#1c1b22',G='#7c7e88',NV='#1d2240';
 const one=(cat,t,c1,c2,c3,o)=>{const D=CZ_PHOTO[cat]&&CZ_PHOTO[cat][t]||{};return{...czPiece(t,c1||D.c1||'#ffffff',c2||D.c2||'#ffffff',c3||D.c3||'#f3c35c'),...Object.fromEntries(Object.entries(D).filter(([k])=>!/^c[123]$/.test(k))),...(o||{})}};
 const mul=(k,o)=>({...czPiece(k,...CZX[k].col),...(o||{})});
 const look=(n,th,s)=>{const cd={over:{...N},x:{},a:{}};['top','sleeve','collar','outer','bottom','shoes','legs'].forEach(k=>cd[k]=s[k]?one(k,...[].concat(s[k])):{...N});for(const k of['nck','belt','bk','shd','sjew','hd','hat','prop'])if(s[k]){cd[k]={};for(const j in s[k])cd[k][j]=mul(j,s[k][j])}L.push([n,th,cd])};
 // song 1: two designs, each in the two stage colours
 const DR={r:['#ee4a5c','#f7975c','#e8b75c','#c21f2f'],t:['#3fb2b4','#2b83b6','#2c9468','#2b2933']};
 const dr=(c,v,hd)=>{const[a,b,g,s]=DR[c];return{top:[v?'s5wrapd':'s5drape',a,b,g],sleeve:['s5wing',a,s,g,{v}],bottom:['s5petal',a,b,g,{v}],shoes:'s5gogo',belt:{s5sash:{c1:s}},...(v?{nck:{s5chok:{c1:s}}}:{}),hd:{[hd]:{c1:s}}}};
 look('Flowing drapes 1 · open front, red','ผ้าพลิ้ว แบบ 1 · ผ่าหน้า แดงส้ม',dr('r',0,'s5hside'));look('Flowing drapes 1 · open front, teal','ผ้าพลิ้ว แบบ 1 · ผ่าหน้า ฟ้าเขียว',dr('t',0,'s5hknot'));
 look('Flowing drapes 2 · bare shoulders, teal','ผ้าพลิ้ว แบบ 2 · เปิดไหล่ ฟ้าเขียว',dr('t',1,'s5hside'));look('Flowing drapes 2 · bare shoulders, red','ผ้าพลิ้ว แบบ 2 · เปิดไหล่ แดงส้ม',dr('r',1,'s5hknot'));
 // song 2
 look('Navy sailor uniform, white scarf','กะลาสีกรมท่า ผ้าผูกคอขาว',{top:'s5sail',sleeve:'s5slsail',collar:'s5scol',bottom:['pleated',NV,NV,NV,{v:1}],legs:['knee',NV],shoes:['loafers','#17161d'],nck:{s5scarf:{}}});
 // song 3
 const sh=o=>({top:['blouse',W,W,'#cfd4dc'],sleeve:['long',W,W],collar:['shirtc',W],...o}),out=o=>({...sh(o),top:['k2shirt',W,W,'#e9e4ee']}),BW=['s5lace',W,'#2a2933'],BK=['s5lace',K,'#4c4e58'];
 look('Monochrome band 1 · long pointed waistcoat','ขาวดำ 1 · กั๊กยาวชายแหลม',out({outer:'s5vest',bottom:'s5baggy',shoes:BK,nck:{s5slim:{v:1}}}));L[L.length-1][2].outer.v=1;
 look('Monochrome band 2 · all white','ขาวดำ 2 · ขาวล้วน แจ็กเก็ตสั้น',sh({outer:'s5wjkt',bottom:['s5baggy',W],shoes:BW,belt:{k2grom:{c1:'#d9d7e0',c2:'#8d8b99'}},nck:{s5slim:{c1:G,c2:'#5b5d68',v:1}}}));
 look('Monochrome band 3 · grey breeches','ขาวดำ 3 · กางเกงเทาพองครึ่งแข้ง',out({outer:'s5vest',bottom:['s5baggy',G,G,'#cfd4dc',{v:1}],shoes:BW,nck:{s5slim:{c1:'#8f919b',c2:'#5b5d68',v:2}}}));
 look('Monochrome band 4 · ruffled waistcoat','ขาวดำ 4 · กั๊กระบาย กระโปรงเทา',sh({outer:['s5vest',0,0,0,{v:2}],bottom:['pleated',G,G,G],shoes:BW,nck:{s5slim:{},bowtie:{c1:K,c2:K}}}));
 look('Monochrome band 5 · short sleeves & long tie','ขาวดำ 5 · แขนสั้น เนกไทยาว กระโปรงดำ',sh({sleeve:['k2roll',W,W],outer:['s5vest',0,0,0,{v:4}],bottom:['pleated',K,K,K],shoes:BK,nck:{s5slim:{}}}));
 look('Monochrome band 6 · grey ruffle skirt','ขาวดำ 6 · กระโปรงระบายเทา',sh({sleeve:['puff',W,W],outer:['s5vest',0,0,0,{v:3}],bottom:'s5rara',shoes:BW,nck:{s5thin:{}}}));
 look('Monochrome band 7 · grey waistcoat & shorts','ขาวดำ 7 · กั๊กเทา กางเกงขาสั้นดำ',out({outer:['s5vest',G,'#5b5d68'],bottom:['shorts',K,K,'#cfd4dc'],shoes:BW,nck:{s5thin:{}}}));
 look('Monochrome band 8 · buttoned waistcoat','ขาวดำ 8 · กั๊กเทาติดกระดุม',sh({sleeve:['puff',W,W],outer:'s5uvest',bottom:['pleated',K,K,K],shoes:BW,nck:{s5slim:{}}}));
 look('Monochrome band 9 · grey shorts & striped tie','ขาวดำ 9 · ขาสั้นเทา เนกไทลาย',out({outer:['s5vest',0,0,0,{v:3}],bottom:['shorts',G,G,'#cfd4dc',{ln:'l'}],shoes:BK,nck:{s5slim:{c1:'#8f919b',c2:'#2a2933',v:2}}}));
 // T-shirts & denim
 look('Red T-shirt & denim shorts','เสื้อยืดแดง ยีนส์ขาสั้น ผ้าใบแดง',{top:['s5tee','#dc2430'],bottom:'denimsh',shoes:'s5low'});
 look('Tucked white T-shirt & straight jeans','เสื้อยืดขาวใส่ในกางเกง ยีนส์ทรงตรง',{top:'s5teein',bottom:'s5jean',shoes:'s5high'});
 look('Black oversized T-shirt & ripped jeans','เสื้อยืดดำโอเวอร์ไซซ์ ยีนส์ขาด',{top:['s5tee','#26252d',0,0,{v:1}],bottom:['s5jean','#8fabcb',0,0,{v:3}],shoes:['s5high','#26252d']});
 look('Knotted T-shirt & rolled denim shorts','เสื้อยืดผูกชาย ยีนส์สั้นพับขา',{top:['s5tee','#f6c9d6',0,0,{v:4}],bottom:['denimsh','#5f82ad',0,0,{v:1}],shoes:['s5low','#f6f4f8','#ffffff']});
 return L})();
S5_LOOKS.forEach(([n,th,cd])=>{CZ_PRESETS.push([n,cd]);CZ_PRESET_STYLE[CZ_PRESETS.length-1]='Photo';K2_LOOKS.push([n,th,cd]);I18N_TH[n]=th});
Object.assign(I18N_TH,{'Frayed hem':'ชายรุ่ย','Rolled hem':'พับชาย','Clean hem':'ชายเย็บเรียบ','Frayed & ripped':'ชายรุ่ยและขาด','Jeans':'กางเกงยีนส์','Straight':'ทรงตรง','Skinny':'ทรงรัดรูป','Flared':'ขาบาน','Ripped knees':'เข่าขาด','Turned-up hems':'พับปลายขา',
'T-shirt with creases, worn loose':'เสื้อยืดมีรอยยับ ปล่อยชาย','T-shirt with creases, tucked in':'เสื้อยืดมีรอยยับ ใส่ในกางเกง','Natural folds':'ยับธรรมชาติ','Oversized, long':'โอเวอร์ไซซ์ตัวยาว','Boxy, short':'ทรงกล่องตัวสั้น','Twisted by movement':'ยับเฉียงตามการขยับ','Knotted at the side':'ผูกชายด้านข้าง','Bloused over the waist':'ยัดชายแล้วดึงพอง','Smooth & fitted':'เรียบเข้ารูป','Front tucked, sides out':'ยัดเฉพาะด้านหน้า','T-shirt sleeves with creases':'แขนเสื้อยืดมีรอยยับ','Plain hem':'ปลายเรียบ','Elbow length':'ยาวถึงศอก',
'Canvas sneakers':'รองเท้าผ้าใบ','High-top canvas sneakers':'รองเท้าผ้าใบหุ้มข้อ','White heeled boots, stitched top':'บูตขาวส้นสูงขอบปักสี','Lace-up combat boots':'บูตผูกเชือก',
'Drape bodice, open front over a second colour':'เสื้อผ้าพลิ้วผ่าหน้าเห็นผ้าชั้นใน','Crossed drape bodice, bare shoulders':'เสื้อผ้าพลิ้วอกไขว้เปิดไหล่','Puff & long hanging drape sleeves':'แขนพองต่อผ้าพลิ้วยาว','Puff from the shoulder':'พองจากหัวไหล่','Bare shoulder':'เปิดไหล่','Drape skirt':'กระโปรงผ้าพลิ้ว','Open front over tulle':'ผ่าหน้าทับผ้าโปร่ง','Uneven double tiers':'สองชั้นชายไม่เท่ากัน','Wide ruched sash':'ผ้าคาดเอวย่น','Ruched ribbon choker':'โช้กเกอร์ผ้าย่น','Cloth headband, long ribbon at the side':'ผ้าคาดผมผูกริบบิ้นยาวด้านข้าง','Cloth headband, knotted on top':'ผ้าคาดผมผูกปมด้านบน',
'Sailor blouse with ribbed hem':'เสื้อกะลาสีชายจั๊ม','Sailor sleeves, striped cuffs':'แขนกะลาสีปลายแขนแถบขาว','Sailor collar, three fine stripes & dickey':'ปกกะลาสีสามเส้นมีผ้าปิดอก','Sailor scarf through a monogram loop':'ผ้าผูกคอกะลาสีสอดห่วงปักอักษร',
'Open waistcoat':'เสื้อกั๊กเปิดหน้า','Short, square front':'สั้น ชายตรง','Long pointed front':'ยาว ชายแหลม','Ruffled edge':'ขอบระบาย','Long & narrow':'ยาวแคบ','Tailored with buttons':'เข้ารูปมีกระดุม','Buttoned waistcoat, deep U neck':'เสื้อกั๊กติดกระดุมคอยูลึก','Short white jacket, worn open':'แจ็กเก็ตขาวตัวสั้นเปิดหน้า','Slim necktie':'เนกไทเส้นเล็ก','Loosened, swung aside':'คลายปม เบี่ยงข้าง','Striped':'ลายทาง','Thin ribbon bow, long ends':'โบว์ริบบิ้นเส้นเล็กปลายยาว','Loose trousers gathered into boots':'กางเกงทรงหลวมรวบในบูต','Long, into the boots':'ขายาวใส่ในบูต','Knee-length breeches':'ยาวถึงเข่า','Tiered ruffle mini skirt':'กระโปรงสั้นระบายเป็นชั้น'});
try{const add=(k,o)=>CZO_T.filter(T=>T.k==k).forEach(T=>{for(const f in o)(T[f]=T[f]||[]).push(...o[f])});
 CZO_T.filter(T=>(T.b||[]).includes('denimsh')).forEach(T=>{(T.t=T.t||[]).push('s5tee','s5teein');T.b.push('s5jean');(T.sh=T.sh||[]).push('s5low','s5high')});add('cute',{sh:['s5gogo']})}catch(e){console.error(e)}
