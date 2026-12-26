// =====================================================================================
//  96 women's hairstyles from the player's reference sheets (8 groups of 12).
//  Bangs and back hair are chosen separately: each style is a back hair and its fringe a bangs style. Drawing: outline, hair behind the head and neck, three shades,
//  strand lines and two shines, so it follows every hair colour. Hair above the shoulders is drawn with the head;
//  the part below also lies over the costume and arms. ap.bk and ap.ft are stored as usual.
//  Shapes: fem-hair-photo-data.js (FH_D, FH_W).
// =====================================================================================
const FH_BK=BKN.length,FH_G=[['Long · Collection 2','ผมยาว · คอลเลกชัน 2',`Voluminous long waves|ลอนยาวฟูวอลลุ่ม;Loose noodle waves|ลอนมาม่าคลาย;Long straight slide layers|ยาวตรงสไลด์เลเยอร์;Korean wave|ลอนคลื่นเกาหลี;Hippie small curls|ลอนเล็กสไตล์ฮิปปี้;Thick volume slide cut|สไลด์วอลลุ่มหนา;Big curls, flared ends|ดัดลอนใหญ่ปลายบาน;Centre part, deep waves|แสกกลางลอนลึก;Airy long slide cut|ลอนพริ้วสไลด์ยาว;Light loose long perm|ยาวดัดลอนคลายเบา;Glamorous side-part waves|แสกข้างลอนหรู;Natural fluffy waves|ลอนธรรมชาติพองฟู`],
['Short · Collection 2','ผมสั้น · คอลเลกชัน 2',`Volume short bob|สั้นบ๊อบวอลลุ่ม;Korean short crop|ซอยสั้นเกาหลี;Loose-curl bob|บ๊อบลอนคลาย;Short slide layers|สั้นสไลด์เลเยอร์;Straight-cut volume bob|บ๊อบตัดตรงวอลลุ่ม;Short tucked cut|สั้นทัคคัท;Short noodle curls|ลอนมาม่าสั้น;Short centre part, volume|สั้นแสกกลางมีวอลลุ่ม;Chic pixie cut|พิกซี่คัทสุดชิค;Fluffy short perm|สั้นดัดลอนพอง;Short side-part bob|บ๊อบสั้นแสกข้าง;Wispy layered bob|บ๊อบทุยเลเยอร์`],
['Medium · Collection 2','ผมประบ่า · คอลเลกชัน 2',`Shoulder volume, curved in|ประบ่าวอลลุ่มงุ้ม;Loose shoulder curls|ลอนประบ่าคลาย;Shoulder slide wolf|ประบ่าสไลด์วูล์ฟ;Sweet shoulder mullet|ประบ่ามัลเล็ตหวาน;Shoulder noodle curls|ลอนมาม่าประบ่า;Centre part, wavy|แสกกลางลอนคลื่น;Shoulder length, flipped ends|ประบ่าปลายสวอน;Shoulder slide layers|สไลด์เลเยอร์ประบ่า;Elegant shoulder side part|ประบ่าแสกข้างหรู;Fluffy shoulder perm|ดัดลอนพองประบ่า;Natural straight shoulder cut|ประบ่าตรงธรรมชาติ;Airy short slide cut|ลอนพริ้วสไลด์สั้น`],
['Braids · Collection 2','ผมเปีย · คอลเลกชัน 2',`Single braid over the shoulder|เปียเดี่ยวพาดไหล่;Princess double braids|เปียคู่เจ้าหญิง;Crown braid with curls|เปียมงกุฎลอน;Double fishtail braids|เปียก้างปลาคู่;Half-up braided headband|เปียคาดผมครึ่งหัว;Volume single back braid|เปียเดียวหลังวอลลุ่ม;Double cornrow braids|เปียแกละสองข้าง;Half-up braid, waves|เปียลอนคลื่นครึ่งหัว;Diagonal braided headband|เปียเดี่ยวคาดเฉียง;Four-strand braid ponytail|เปียสี่เส้นหางม้า;Low double braided buns|มวยเปียคู่ต่ำ;Modern twisted braids|เปียเกลียวโมเดิร์น`],
['Twin tails · Collection 2','ทวินเทล · คอลเลกชัน 2',`High bouncy twin tails|ทวินเทลสูงลอนเด้ง;Low loose-curl twin tails|ทวินเทลต่ำลอนคลาย;Mid airy twin tails|ทวินเทลกลางพริ้ว;Twisted braid twin tails|ทวินเทลเปียเกลียว;Fluffy volume twin tails|ทวินเทลลอนฟูวอลลุ่ม;Half-up curly twin tails|ทวินเทลครึ่งหัวลอน;Short curled twin tails|ทวินเทลสั้นลอนม้วน;Centre-part curly twin tails|ทวินเทลแสกกลางลอน;Low zigzag twin tails|ทวินเทลซิกแซกต่ำ;Ringlet twin tails|ทวินเทลลอนเกลียว;Layered double twin tails|ทวินเทลช้อนเลเยอร์;Hippie twin tails|ทวินเทลสไตล์ฮิปปี้`],
['Straight · Collection 2','ผมตรง · คอลเลกชัน 2',`Long straight, framing slide|ตรงยาวสไลด์เฟรม;Model centre part, straight|ตรงแสกกลางโมเดล;Sleek straight bob|บ๊อบตรงเฉี่ยว;Runway hime cut|ฮิเมะคัทแคทวอล์ค;Long straight, soft layers|ตรงยาวสไลด์เลเยอร์;Sleek side part, straight|ตรงแสกข้างเฉี่ยว;Sharp straight shoulder cut|ประบ่าตรงตัดคม;Waist-length straight|ตรงยาวระดับเอว;Modern straight wolf cut|วูล์ฟคัทตรงโมเดิร์น;Diagonal slide, airy ends|สไลด์เฉลียงปลายพริ้ว;Sharp centre-part shoulder cut|ประบ่าแสกกลางคม;Runway graduated bob|บ๊อบเทสั้นแคทวอล์ค`],
['Ponytails · Collection 2','หางม้า · คอลเลกชัน 2',`High bouncy ponytail|หางม้าสูงลอนเด้ง;Side ponytail, loose curls|หางม้าเอียงลอนคลาย;Half-up double ponytails|หางม้าคู่ครึ่งหัว;Low curled ponytail|หางม้าต่ำดัดลอน;High long slide ponytail|หางม้าสูงสไลด์ยาว;Elegant wavy ponytail|หางม้าลอนคลื่นหรู;Half-up airy ponytail|หางม้าครึ่งหัวลอนพริ้ว;Braided headband ponytail|หางม้าเปียคาดสวย;High sleek ponytail|หางม้าสูงตรงเฉี่ยว;Street ponytail|หางม้าสไตล์สตรีท;Cool centre-part ponytail|หางม้าแสกกลางเท่;Cool mullet ponytail|หางม้ามัลเล็ตเท่`],
['Fantasy · Collection 2','แฟนตาซี · คอลเลกชัน 2',`Princess ringlets|ลอนเกลียวเจ้าหญิง;Magnificent swan wings|ปีกหงส์อลังการ;Divine hanging braids|เปียระย้าระดับเทพ;Cloud twin tails|ทวินเทลเมฆาฟู;Swan bun updo|เกล้ามวยหงส์ฟ้า;Fantasy waterfall curls|ลอนน้ำตกแฟนตาซี;Swinging drill twin tails|ทวินเกลียวสว่าน;Empress braid|เปียจักรพรรดินี;Shimmering waves|ลอนคลื่นระยับตา;Goddess double braids|เปียคู่เทพธิดา;Fancy half-up|มัดครึ่งหัวแฟนซี;Magical melody curls|ลอนดนตรีเวทมนตร์`]];
const FH_N=FH_G.flatMap(g=>g[2].split(';').map(s=>s.split('|')));
const fhOf=bk=>bk>=FH_BK&&bk<FH_BK+FH_N.length?bk-FH_BK:-1;
const FH_C={},FH_WG={85:[6,3],88:[3,1]}; // styles with feather wings: offset
const fhGet=i=>{if(FH_C[i])return FH_C[i];const D=FH_D[i],un=s=>s.replace(/-?\d+/g,n=>(n/10)+' ');return FH_C[i]={m:un(D[0]),b:un(D[1]),D}};
FH_N.forEach(([n,th],i)=>{if(BKN.includes(n))n=FH_N[i][0]=n+' 2';BKN.push(n);I18N_TH[n]=th;HXS[FH_BK+i]={n,th,g:FH_G[i/12|0][0],f:()=>({b:fhGet(i).b,sk:99,s:FH_D[i][7],ears:1})}});
BH_GROUPS.unshift(...FH_G.map(([g,th],k)=>{I18N_TH[g]=th;return[g,Array.from({length:12},(_,j)=>FH_BK+k*12+j)]}));
// ---- bangs: every style's fringe is also a bangs style of its own, usable with any back hair ----------------------
const FH_FT=BANGS.length;FH_N.forEach(([n],i)=>{BANGS.push({fh:i,e:[]});FTN.push(n)});
let FH_FR=-1; // the back hair being drawn (index of these styles, -1 = another library)
const fhUn=(L,k,q)=>L[k]||(L[k]=L.D[q].replace(/-?\d+/g,n=>(n/10)+' ')),fhFrame=i=>fhUn(fhGet(i),'f',8),fhCap=i=>fhUn(fhGet(i),'c',9);
// ---- drawing ------------------------------------------------------------------------------------------------------
// the style's own fringe on its own back hair = the complete drawing; otherwise frame + chosen bangs, or the fringe alone
{const f=bangD;bangD=F=>F&&F.fh!=null?(F.fh===FH_FR?fhGet(F.fh).m:fhCap(F.fh)):f(F)}
const fhShades=(D,hb)=>{const k=mixc(hb[2],'#22121e',.4),p=(d,c,o)=>d?`<path d="${d}" fill="${c}" opacity="${o}"/>`:'';return`<g transform="scale(.1)">${p(D[2],mixc(hb[1],hb[2],.85),.55)}${p(D[3],mixc(hb[2],k,.35),.6)}${p(D[4],k,.62)}${p(D[5],mixc(hb[1],'#ffffff',.42),.4)}${p(D[6],mixc(hb[1],'#ffffff',.7),.45)}</g>`};
function fhWing(i,hb){const w=FH_WG[i];if(!w||!FH_W[0])return'';const c=mixc(mixc(hb[1],'#fff3e0',.68),'#ffffff',.1),l=mixc(hb[2],hb[1],.35),g=`<g transform="translate(${w[0]} ${w[1]}) scale(.1)"><path d="${FH_W[0]}" fill="${c}" stroke="${l}" stroke-width="6" stroke-linejoin="round"/><path d="${FH_W[1]}" fill="${l}" opacity=".8"/></g>`;return g+`<g transform="translate(100 0) scale(-1 1)">${g}</g>`}
const fhPiece=(d,D,cid,fill,hb)=>`<path d="${d}" fill="${fill}" stroke="${mixc(hb[2],'#22121e',.4)}" stroke-width=".6" stroke-linejoin="round"/><g clip-path="url(#${cid})">${fhShades(D,hb)}</g>`;
const fhAhoge=(F,a,D,id,hb)=>{const k=a.ah!=null?a.ah:D.ahoge,h=`url(#${id}hf)`;if(!k)return'';const s=bgAhogeSvg(k,F||{},{HU:h,HD:h,hl:mixc(hb[2],'#22121e',.4),hlite:mixc(hb[1],'#ffffff',.6)},id);return F&&F.flip?mir(s):s};
// the fringe alone
{const f=bgSoftBangs;bgSoftBangs=function(F,a,D,id,hb){if(!F||F.fh==null)return f.apply(this,arguments);const d=fhCap(F.fh);
 return sxSoft(a,id,hb)+`<clipPath id="${id}fhk"><path d="${d}"/></clipPath>`+fhPiece(d,fhGet(F.fh).D,id+'fhk',`url(#${id}hf)`,hb)+fhAhoge(F,a,D,id,hb)}}
// on one of these back hairs: the crown stays the style's own, the bangs start at the hairline
const FH_ARC='M-60 54H14C14 32 29 17 50 17C71 17 86 32 86 54H160V200H-60Z';
{const f=bgSoftBangs;bgSoftBangs=function(F,a,D,id,hb){const i=FH_FR;if(i<0)return f.apply(this,arguments);const L=fhGet(i),h=`url(#${id}fhg)`,own=F&&F.fh===i;
 const s=fhWing(i,hb)+(own?sxSoft(a,id,hb):'')+`<g id="${id}fh">${fhPiece(own?L.m:fhFrame(i),L.D,id+'fhc',h,hb)}</g>`;
 return s+(own?'':`<g clip-path="url(#${id}fha)">${f.call(this,F,{...a,ah:0},D,id,hb).split(`url(#${id}hf)`).join(h)}</g>`)+fhAhoge(F,a,D,id,hb)}}
{const f=headParts;headParts=function(m,ex,id,opt={}){const a=opt.a||apEff(m),i=a?fhOf(a.bk):-1,p=FH_FR;let r;FH_FR=i;try{r=f.apply(this,arguments)}finally{FH_FR=p}if(i<0||!r)return r;
 const L=fhGet(i),hb=apHairC(a),F=BANGS[a.ft]||BANGS[0],own=F.fh===i;
 r.defs+=`<linearGradient id="${id}fhg" gradientUnits="userSpaceOnUse" x1="0" y1="5" x2="0" y2="${Math.max(70,L.D[7])}"><stop offset="0" stop-color="${mixc(hb[1],'#fff',.18)}"/><stop offset=".35" stop-color="${hb[1]}"/><stop offset="1" stop-color="${mixc(hb[1],hb[2],.55)}"/></linearGradient><clipPath id="${id}fha"><path d="${FH_ARC}"/></clipPath><clipPath id="${id}fhc"><path d="${own?L.m:fhFrame(i)}"/></clipPath><clipPath id="${id}fhb"><path d="${L.b}"/></clipPath><clipPath id="${id}fho"><rect x="-60" y="94" width="220" height="200"/></clipPath>`;
 if(!(Array.isArray(a.bkx)&&a.bkx.length))r.back=`<path d="${L.b}" fill="${mixc(hb[1],hb[2],.72)}" stroke="${mixc(hb[2],'#22121e',.4)}" stroke-width=".6"/><g clip-path="url(#${id}fhb)">${fhShades(L.D,hb)}</g>`;
 // the blush stays on the cheeks
 if(r.feat)r.feat=r.feat.replace(/^(<ellipse[^>]*bl\)"[^>]*\/>){1,2}/,s=>`<g clip-path="url(#${id}fc)">${s}</g>`);
 if(L.D[7]>96)r.over=`<use href="#${id}fh" clip-path="url(#${id}fho)"/>`+(r.over||'');return r}}
// ---- picker: the fringes are listed under Bangs; under Back Hair one button puts on the matching fringe ------------
function fhMatch(){const d=ui.draft,i=d?fhOf(d.bk):-1;if(i<0)return;d.ft=FH_FT+i;render()}
{const f=bxGrid;bxGrid=function(){const d=ui.draft;return FH_G.map(([g,th],k)=>`<h4 class="bhg">${HX_T(g,th)}</h4><div class="th apth">${Array.from({length:12},(_,j)=>{const i=k*12+j;return`<button class="tb ${d.ft===FH_FT+i?'on':''}" onclick="apPick('ft',${FH_FT+i})">${pt(apPM({ft:FH_FT+i}),64,0,'8 -4 84 78')}<small>${esc(HX_T(...FH_N[i]))}</small></button>`}).join('')}</div>`).join('')+f.apply(this,arguments)}}
{const f=bhUiHtml;bhUiHtml=function(){const h=f.apply(this,arguments),d=ui.draft,i=d?fhOf(d.bk):-1;if(i<0)return h;
 const c=`<div class="c hxopt"><b>${esc(HX_T(...FH_N[i]))}</b><div class="row">${d.ft===FH_FT+i?'':`<button class="b s p" onclick="fhMatch()">${HX_T('Use the matching bangs','ใช้หน้าม้าที่เข้าชุดตามภาพ')}</button>`}<button class="b s" onclick="ui.apCat='bangs';render()">${HX_T('Choose other bangs','เลือกหน้าม้าแบบอื่น')}</button></div></div>`,k=h.indexOf('<h4 class="bhg">');return k<0?h+c:h.slice(0,k)+c+h.slice(k)}}
// ---- saves from before the split: these styles were always shown with their own fringe, so keep that look ----------
function fhSplit(){if(!S||S.fhs)return;const seen=new Set(),w=o=>{if(!o||typeof o!='object'||seen.has(o))return;seen.add(o);if(!Array.isArray(o)&&typeof o.bk=='number'&&fhOf(o.bk)>=0){o.ft=FH_FT+fhOf(o.bk);o.sx=0}for(const k in o)w(o[k])};w(S);S.fhs=1}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{fhSplit()}catch(e){console.error(e)}return r}}
{const f=newGame;newGame=function(){const r=f.apply(this,arguments);try{if(S)S.fhs=1}catch(e){}return r}}
// ---- random looks keep the shared library -------------------------------------------------------------------------
const fhFold=(a,fix)=>{if(a){if(fhOf(a.bk)>=0&&!(fix&&fix.bk!=null))a.bk=a.bk%ML_BK0;if(a.ft>=FH_FT&&!(fix&&fix.ft!=null))a.ft=a.ft%ML_FT0}return a};
{const f=rapp;rapp=function(){return fhFold(f.apply(this,arguments))}}
{const f=newAp;newAp=function(m,k,fix){return fhFold(f.apply(this,arguments),fix)}}
{const f=rvAp;rvAp=function(){const r=f.apply(this,arguments);fhFold(r&&r.ap);return r}}
