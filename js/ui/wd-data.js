// =====================================================================================
//  Personal Wardrobe — the catalogue: categories, colours, styles and ready-made outfits (data only, see wardrobe.js)
// -------------------------------------------------------------------------------------
//  Everyday clothes only. The drawings are the everyday pieces of the costume library; stage costumes are not touched or listed.
//  Lists are append-only: a saved outfit keeps the key of the piece, the key of the colour and the letter of the pattern.
//   WD_SUB[sub] = [group, English, Thai, 'key warmth who styles extras;…']   warmth 0 hot · 1 mild · 2 cool · 3 cold, who f | m | u
//   extras: sl=sleeve piece that belongs to it · p=patterns it may have · big (sleeves too wide for a jacket) · q (practice) · sb (boots) · sd (sandals)
// =====================================================================================
const WD_GR=[['tops','Tops','ท่อนบน','top'],['bottoms','Bottoms','ท่อนล่าง','bottom'],['full','Full body','ชุดเต็มตัว','full'],['outer','Outerwear','เสื้อคลุม','outer'],['shoes','Shoes','รองเท้า','shoes'],['socks','Socks','ถุงเท้า','legs'],['acc','Accessories','เครื่องประดับ','acc']];
const WD_SUB={
 tshirt:['tops','T-shirts','เสื้อยืด','pvTee 1 u cc.ks.jc.mi.vi.y2.sp.bo.tr.sg p=sd q;pvBig 1 u ks.bo.tr.sp p=s q;pvRin 1 u re.vi.tr.cc p=s;pvRag 1 u sp.re.bo;pvLng 2 u mi.ks.bo.jc.da p=s;pvLcr 1 f tr.y2.ks.ch p=s;pvHen 2 u vi.bo.jc;pvLay 2 u ks.tr.bo.y2 p=s;pvOff 1 f fe.y2.gi.tr;pvJer 1 u sp.ks.bo.re q'],
 shirt:['tops','Shirts','เสื้อเชิ้ต','pvSht 2 u pr.da.mi.ch.bo.jc p=Pp;pvShs 1 u pr.jc.re.vi.cc p=pfP;pvPol 1 u pr.sp.re;cmShr 1 u pr.da.mi sl=short p=pP;pvWst 2 u ch.da.el.bo.fa p=Pp'],
 blouse:['tops','Blouses','เสื้อเบลาส์','pvBls 1 f fe.gi.sg.el.cc p=fd big;blouse 2 f pr.el.fe.da.lu sl=tyslv p=dfP big;peasant 0 f fe.vi.sg sl=puff p=f big;pvBby 0 f cc.gi.sg.jc p=fd;pvLac 1 f ch.el.fa.lu;pvWrp 1 f ch.mi.fe.fa p=s'],
 crop:['tops','Crop tops','เสื้อครอป','pvCrp 0 f tr.y2.ks.cc.sg p=sd;croptee 0 u sp.tr q;pvTub 0 f y2.tr.fa p=fl;pvCmc 0 f vi.fe.y2.gi p=fg;pvCor 1 f fa.ch.y2.lu;pvTnc 0 f ks.tr.mi.sp p=s q'],
 sweater:['tops','Sweaters','เสื้อสเวตเตอร์','pvSwt 2 u ks.sp.bo.cc.mi.jc q;sweatshirt 2 u sp.mi.jc sl=k2wide q;pvVkn 2 f pr.tr.da.sg'],
 knit:['tops','Knitwear','เสื้อไหมพรม','pvKnt 3 u jc.da.sg.vi.mi.el.cc p=sar;pvTrt 2 u el.mi.ch.da.lu;k2cvest 2 u pr.da.jc.re under=pvSht;pvVkg 2 u pr.da.jc.cc under=pvSht'],
 hoodie:['tops','Hoodies','เสื้อฮู้ด','pvHdd 2 u ks.sp.bo.tr.cc q;hoodie 2 u ks.sp.tr sl=k2wide q'],
 tank:['tops','Tank tops','เสื้อกล้ามและสายเดี่ยว','pvTnk 0 u mi.sp.y2.ks.ch p=s q;pvCam 0 f y2.fe.mi.sg.tr p=fd;cami 0 f fe.sg.y2 p=fd;pracTank 0 u sp q;athtop 0 f sp q;haltop 0 f fa.ch.y2 p=f'],
 tcard:['tops','Cardigans','คาร์ดิแกน','k2knit 2 f sg.jc.vi.fe as=pvCar under=pvCam;tcard2 2 f pr.cc.gi as=cardigan under=pvTee;tcard3 2 u pr.da.re as=ysCard under=pvSht'],
 jeans:['bottoms','Jeans','กางเกงยีนส์','pvJen 2 u ks.bo.tr.vi.re.y2;pvStr 2 u mi.jc.cc.ch.pr.sg.vi;pvFla 2 f re.y2.vi.fa;s5jean 2 u mi.cc.jc;k2wide 2 u ks.tr.bo'],
 trouser:['bottoms','Trousers','กางเกงขายาว','pvSlm 2 u ch.mi.pr.da p=P;pvTro 2 u mi.el.ch.ks.da.lu.fa p=Pt;pvPra 1 u ks.tr.y2 q;pvCuf 1 u jc.mi.pr.cc.vi p=pP;pvCgo 2 u ks.bo.y2.tr;pvSwe 2 u sp.ks.cc q;s6p18 2 u ch.fa.re;s6p24 2 u el.lu.mi.da;baggy 1 u ks.sp q;joggers 2 u sp q;trackpants 2 u sp.re q;leggings 1 f sp q;flareleg 1 f sp.y2 q'],
 short:['bottoms','Shorts','กางเกงขาสั้น','pvDsh 0 f tr.y2.cc.vi.ks;pvSrt 0 f sp.cc.jc.sg p=pf q;pvBer 0 u pr.jc.mi.bo.ch p=Pp;pvJrt 0 u ks.bo.re.tr;pvBks 0 f sp.tr q;athshorts 0 u sp q;bikeshorts 0 f sp q;k2culotte 1 f el.jc.mi;s6p03 1 f lu.pr.ch'],
 mini:['bottoms','Mini skirts','กระโปรงสั้น','pvMin 1 f ks.y2.ch.tr.re p=pl;pvPlt 1 f pr.ks.cc.sg.da p=pt;pvRuf 1 f gi.sg.cc p=fd;pvBub 1 f fa.gi.tr;pvFlr 1 f cc.fe.jc.vi p=fp;pleated 1 f pr.da p=pt;flared 1 f fe.cc.re p=fd'],
 midi:['bottoms','Midi skirts','กระโปรงยาวปานกลาง','pvPll 2 f el.da.jc.mi.fe p=pt;midiflr 1 f fe.vi.sg.jc.el as=pvFlr av=1 p=fpd'],
 long:['bottoms','Long skirts','กระโปรงยาว','pvTll 2 f fe.sg.gi.fa.el;longplt 2 f vi.el.mi.lu as=pvPll p=f'],
 dress:['full','Dresses','เดรส','sundress 0 f fe.sg.cc.jc p=fgd;shirtdress 1 f pr.mi.ch.jc p=Pp;babydoll 1 f gi.sg.cc p=fd;fitflare 1 f fe.el.re.cc p=dfp;puffdress 1 f gi.sg.fe p=fg big;wrap 1 f el.fe.ch.lu p=f;tiered 1 f sg.vi.fe.gi p=fg;offdress 0 f fe.fa.gi p=f big;maxisun 0 f vi.fe.el p=fs;sheath 1 f el.lu.ch.mi;aline 1 f re.pr.el p=dt;empire 1 f fe.el p=f;halter 0 f fa.ch.lu p=f;beachdress 0 f jc.mi.cc;mermaid 1 f lu.el.fa'],
 jump:['full','Jumpsuits','จัมป์สูท','js_util 2 u bo.ks.mi.re set;js_wide 1 f ch.el.fa.lu set;js_romp 0 f cc.tr.y2.sp set p=f;js_sport 2 u sp.re set q'],
 overall:['full','Overalls','เอี๊ยม','ov_wide 1 u cc.jc.bo.vi.re set;ov_knee 0 u cc.tr.jc.sg set;ov_long 2 u cc.jc.vi.sg set;ov_stripe 2 u cc.re.tr set'],
 onep:['full','One-piece outfits','ชุดเข้าเซ็ต','op_knit 3 f sg.el.mi.fe set;op_pina 2 f da.pr.re.vi set;op_tweed 2 f lu.el.pr.ch set;op_suit 2 u ch.lu.el.fa set p=P;op_lounge 2 u mi.sp.cc.ks set q;op_yuk 0 f fe.jc.el set p=kfh;op_yukm 0 m jc.el.mi set p=Ph'],
 night:['full','Pajamas and homewear','ชุดนอนและชุดอยู่บ้าน','pj_long 2 u mi.sg.cc.el set pj p=Ppsfh;pj_short 0 u cc.jc.mi set pj p=Ppsfh;pj_fluff 3 f sg.gi.cc set pj;pj_tee 1 u mi.cc.sp set pj;pj_lace 1 f sg.fe.gi set pj p=fd;pj_hood 3 u ks.cc.sp set pj'],
 jacket:['outer','Jackets','แจ็กเก็ต','pvDen 2 u cc.ks.vi.bo.tr.jc;pvBik 2 u bo.ks.ch.fa;pvLth 2 u ch.ks.bo;pvVar 2 u pr.ks.re.sp.tr;pvHar 2 u mi.re.bo;jacket 2 f fa.y2.tr;pvZip 2 u ks.sp.bo.cc q;pvDrp 2 f y2.tr.fa;pvVes 2 u bo.ks.sp;k2tweed 2 f lu.el.pr.ch;pvSho 1 u jc.bo.vi.mi p=pP;pvShh 0 u re.bo.jc.vi p=fph;k2oshirt 1 u ks.vi.bo p=p'],
 blazer:['outer','Blazers','เบลเซอร์','pvBlz 2 u ch.mi.el.da.lu.fa p=Pt;cropblazer 2 f pr.fa.ch p=t;paBlazer 2 f fa.lu.pr;ysBlz 2 u pr.da'],
 card:['outer','Cardigans','คาร์ดิแกน','pvCar 2 u sg.jc.vi.cc.fe.da;cardigan 2 u pr.cc.gi.mi;ysCard 2 u pr.re.da'],
 coat:['outer','Coats','โค้ต','k2lcoat 3 u el.mi.ch.da.lu.jc.pr p=t;pvPuf 3 u ks.sp.cc.tr.bo;pvPar 3 u bo.ks.jc.re.sp;pvFur 3 f lu.fa.y2.gi.sg;pvFcl 3 f vi.fa.re.ch;fwcoat 3 f el.lu.gi.fe'],
 wind:['outer','Windbreakers','เสื้อกันลม','pvTrk 2 u sp.re.ks.y2 q;k2trackj 2 u sp.re.ks q;k2sweatz 2 u sp.cc.mi q'],
 sneak:['shoes','Sneakers','รองเท้าผ้าใบ','pvSnk 1 u * q;pvHi 1 u cc.re.ks.bo.jc.vi;pvRun 1 u sp.ks.tr.y2 q;pvSkt 1 u bo.ks.re.sp q;pvChk 1 f ks.y2.tr.cc q'],
 boot:['shoes','Boots','บู๊ต','pvDoc 3 u ks.da.bo.fa.vi sb;pvKne 3 f ch.el.lu.ks.y2 sb;pvLab 3 f vi.da.fa sb;pvSlb 3 f y2.fa.ch sb;pvUgg 3 u sg.cc.y2.jc sb;pvEng 3 u bo.fa.ks sb;pvWrk 3 u bo.vi.ks sb;pvPlb 3 f fa.y2.tr sb;pvLcb 3 f bo.fa.ks sb;k2chel 2 u ch.mi.lu sb'],
 loafer:['shoes','Loafers','โลฟเฟอร์','pvLof 1 u pr.da.jc.mi.ch.vi;loafers 1 u pr.da.el.mi'],
 sandal:['shoes','Sandals','รองเท้าแตะ','pvClg 0 f y2.tr.cc.re sd;s6c37 0 u mi.ks.jc sd;s6ncWdg 0 f vi.fe.re sd;s6sc1 0 f fa.ch.lu sd;s6fmSan 0 f el.lu.fe sd'],
 flat:['shoes','Flats','รองเท้าส้นเตี้ย','pvMj 1 f cc.gi.pr.sg.jc.re;pvMjp 1 f y2.pr.da.gi.tr;s6b16 1 f fe.sg.gi.el.lu;s6b15 1 f fe.y2.fa'],
 heel:['shoes','Heels','ส้นสูง','pvHel 1 f el.fe.ch.re;pvPmp 1 f el.lu.ch.fa.fe;heels 1 f lu.el.fa'],
 anksock:['socks','Ankle','ข้อสั้น','socks 0 u *;k2ssock 1 u sp.ks q'],
 crewsock:['socks','Crew','ครึ่งแข้ง','pvSok 1 u * q;sok2 1 u sp.re.pr as=pvSok av=1 q;sokslo 2 f y2.cc.jc as=pvSok av=7;a2Sok 2 u jc.da.mi'],
 kneesock:['socks','Knee-high','ยาวถึงเข่า','knee 2 f pr.da.cc.re;sokkn 2 f pr.gi.jc as=pvSok av=2;sokwar 3 f y2.sg.sp as=pvSok av=8;thigh 2 f gi.y2.ks'],
 stocking:['socks','Stockings','ถุงน่อง','stockings 2 f el.fe.lu.ch;soklac 2 f fa.ch.gi as=pvSok av=10;sokshr 1 f el.lu.ch as=pvSok av=3'],
 tights:['socks','Tights','ไทตส์','acTgt 3 f da.el.sg.vi.mi.fe;soktig 3 f ch.el.ks as=pvSok av=4'],
 hat:['acc','Hats','หมวก','pvCap 1 u sp.ks.bo.tr;pvCpb 1 u re.bo.y2.ks;pvBen 3 u ks.jc.cc.bo.mi;pvCat 3 f cc.y2.gi;pvNew 2 u vi.da.re.ks;beret2 2 f da.fe.el.vi.ch.sg;bucket 0 u jc.re.ks.tr;boater 0 f vi.fe.el;widebrim 0 f el.lu.fe;pvScf 0 f re.vi.tr;newsboy 2 u vi.da'],
 hairacc:['acc','Hair accessories','เครื่องประดับผม','pvClp 0 f y2.cc.tr;pvHbd 0 u sp.re q;pvHbc 1 f pr.re.fe.el;pvBw2 1 f gi.cc.sg;hnBow 1 f gi.fe.sg.pr;ncBnd 1 f sg.fe.el;bflyclip 1 f y2.fe.gi;ysClip 1 f cc.y2;cmBnd 1 f el.pr.ch;pvHph 1 u ks.tr.bo.sp'],
 earr:['acc','Earrings','ต่างหู','pearlear 1 f el.fe.lu.sg;k2earst 1 f y2.tr.fa;ngEar 1 f lu.el.mi;wnEar 1 f gi.sg;mbEar 1 f fa.ch.ks;fmEar 1 f fe.lu;nsEar 1 f ch.re.fa;kdEar 1 f re.y2;aiEar 1 f el.lu'],
 neck:['acc','Necklaces','สร้อยคอ','pvNec 1 u mi.ch.ks.fe.lu.jc.vi;ncNec 1 f el.lu.fe;kpPrl 1 f lu.pr.el;pvChq 1 f y2.fa.ks;pvHpn 1 u ks.tr.bo.sp;shellneck 0 f sg.vi'],
 brace:['acc','Bracelets','กำไล','pvBrc 1 u vi.bo.y2.tr;beadbr 0 f y2.cc.tr;k2brace 1 u fa.ch.ks;scbang 1 f vi.re.el;tywatch 1 u mi.pr.bo.ch'],
 ring:['acc','Rings','แหวน','k2rings 1 u fa.ks.ch.y2.lu'],
 glass:['acc','Glasses','แว่นตา','pvGlk 1 u da.jc.ks.re;pvGlw 1 u da.mi.vi.jc;pvGlr 1 u vi.da.fa;pvGlp 0 f y2.tr.fa;pvSun 0 u y2.fa.ch.ks;pvSuo 0 u re.vi.ks;pvSub 0 f lu.el.fa.ch'],
 bag:['acc','Bags','กระเป๋า','pvBgs 1 u mi.ch.el.pr.vi.cc.fe.jc;pvBgx 1 u jc.ks.bo.vi.cc;pvBgh 1 f lu.el.ch.fa.gi;pvBgb 1 u pr.bo.ks.cc.sp.jc;pvCmr 1 u jc.vi.re'],
 scarf:['acc','Scarves and ties','ผ้าพันคอและเนกไท','knitscarf 3 u jc.cc.da.mi.sg.el;pvSca 1 f re.ch.y2.fa.vi;pvTie 1 u pr.da.y2.ks;pvSwt2 2 u pr.re.lu.ch'],
 belt:['acc','Belts and arm warmers','เข็มขัดและปลอกแขน','pvBlt 1 u *;pvTsh 1 u ks.re.tr.bo;pvArm 2 f y2.ks.tr.cc']};
// sets that are drawn from two or more pieces; they are one thing in the wardrobe: a top and a bottom cannot be added to them
const WD_SET={
 js_util:['Utility jumpsuit','จัมป์สูทช่าง',q=>({top:['pvSht',q.c1,q.c2,q.c3],bottom:['pvCuf',q.c1,q.c2,q.c3],belt:['pvBlt',q.c2]})],
 js_wide:['Wide-leg sleeveless jumpsuit','จัมป์สูทแขนกุดขากว้าง',q=>({top:['pvCmc',q.c1,q.c2,q.c3,2],bottom:['pvTro',q.c1,q.c2,q.c3],belt:['pvBlt',q.c2]})],
 js_romp:['Short romper','จัมป์สูทขาสั้น',q=>({top:['pvCam',q.c1,q.c2,q.c3],bottom:['pvSrt',q.c1,q.c2,q.c3,1]})],
 js_sport:['Track one-piece','ชุดวอร์มต่อกัน',q=>({top:['pvRag',q.c1,q.c2,q.c3],bottom:['pvSwe',q.c1,q.c2,q.c2,1]})],
 ov_wide:['Dungarees over a tee','เอี๊ยมขายาวกับเสื้อยืด',q=>({top:['pvTee',q.c2,q.c3,q.c3],bottom:['pvDng',q.c1,q.c3,'sv',0]})],
 ov_knee:['Knee-length dungarees','เอี๊ยมขาสั้น',q=>({top:['pvTee',q.c2,q.c3,q.c3],bottom:['pvDng',q.c1,q.c3,'sv',1]})],
 ov_long:['Dungarees over a long sleeve','เอี๊ยมกับเสื้อแขนยาว',q=>({top:['pvKnt',q.c2,q.c3,q.c3],bottom:['pvDng',q.c1,q.c3,'sv',0]})],
 ov_stripe:['Dungarees over a striped tee','เอี๊ยมกับเสื้อลายขวาง',q=>({top:['pvLng',q.c2,q.c3,q.c3,0,'s'],bottom:['pvDng',q.c1,q.c3,'sv',0]})],
 op_knit:['Matching knit set','ชุดไหมพรมเข้าเซ็ต',q=>({top:['pvKnt',q.c1,q.c2,q.c3],bottom:['pvPll',q.c1,q.c2,q.c3]})],
 op_pina:['Pinafore over a shirt','ชุดเอี๊ยมกระโปรงกับเสื้อเชิ้ต',q=>({top:['pvDrs',q.c1,q.c2,q.c3],bottom:['pvFlr',q.c1,q.c1,q.c3,0]})],
 op_tweed:['Tweed two-piece','ชุดทวีดสองชิ้น',q=>({top:['pvTnk',q.c2,q.c2,q.c3],bottom:['pvMin',q.c1,q.c2,q.c3,0,'w'],outer:['k2tweed',q.c1,q.c2,q.c3]})],
 op_suit:['Trouser suit','ชุดสูทกางเกง',q=>({top:['pvTnk',q.c2,q.c2,q.c3],bottom:['pvTro',q.c1,q.c2,q.c3,1],outer:['pvBlz',q.c1,q.c2,q.c3]})],
 pj_long:['Button-up pajamas','ชุดนอนเชิ้ตขายาว',q=>({top:['pvSht',q.c1,q.c2,q.c3,0,q.pat],bottom:['pvPra',q.c1,q.c2,q.c3,0,q.pat]})],
 pj_short:['Short pajamas','ชุดนอนแขนสั้นขาสั้น',q=>({top:['pvShs',q.c1,q.c2,q.c3,0,q.pat],bottom:['pvBer',q.c1,q.c2,q.c3,0,q.pat]})],
 pj_fluff:['Fluffy striped homewear','ชุดอยู่บ้านขนนุ่มลายขวาง',q=>({top:['pvKnt',q.c1,q.c2,q.c3,0,'s'],bottom:['pvSrt',q.c1,q.c2,q.c3]})],
 pj_tee:['Big T-shirt and soft trousers','เสื้อยืดตัวใหญ่กับกางเกงนุ่ม',q=>({top:['pvBig',q.c1,q.c2,q.c3],bottom:['pvSwe',q.c2||q.c1,q.c1,q.c3]})],
 pj_lace:['Ruffled pajamas','ชุดนอนระบาย',q=>({top:['pvBby',q.c1,q.c2,q.c3,0,q.pat],bottom:['pvSrt',q.c1,q.c2,q.c3,0,q.pat]})],
 pj_hood:['Hooded lounge set','ชุดฮู้ดอยู่บ้าน',q=>({top:['pvHdd',q.c1,q.c2,q.c3],bottom:['pvSwe',q.c1,q.c2,q.c3]})],
 op_lounge:['Sweat set','ชุดเสื้อสเวตกับกางเกงเข้าเซ็ต',q=>({top:['pvSwt',q.c1,q.c2,q.c3],bottom:['pvSwe',q.c1,q.c2,q.c3]})],
 op_yuk:['Summer yukata','ยูกาตะหน้าร้อน',q=>({top:['kimono',q.c1,q.c2,q.c3,0,q.pat],sleeve:['kimono',q.c1,q.c2,q.c3,0,q.pat],collar:['jpcollar',q.c1,q.c2,q.c3],bottom:['kimonosk',q.c1,q.c2,q.c3,0,q.pat],trad:['obi',q.c2,q.c3,q.c3],fes:['heko',q.c3,q.c2,q.c2]})],
 op_yukm:['Men’s yukata','ยูกาตะผู้ชาย',q=>({top:['kimono',q.c1,q.c2,q.c3,0,q.pat],sleeve:['kimono',q.c1,q.c2,q.c3,0,q.pat],collar:['jpcollar',q.c1,q.c2,q.c3],bottom:['kimonosk',q.c1,q.c2,q.c3,0,q.pat],trad:['obi',q.c2,q.c3,q.c3]})]};
const WD_NM={midiflr:['Flared midi skirt','กระโปรงบานยาวคลุมเข่า'],longplt:['Long flowing skirt','กระโปรงยาวพลิ้ว'],k2knit:['Knit cardigan over a camisole','คาร์ดิแกนไหมพรมทับสายเดี่ยว'],tcard2:['Cardigan over a tee','คาร์ดิแกนทับเสื้อยืด'],tcard3:['School cardigan over a shirt','คาร์ดิแกนนักเรียนทับเชิ้ต'],pvSok:['Crew socks','ถุงเท้าครึ่งแข้ง'],sok2:['Two-stripe crew socks','ถุงเท้าสองแถบ'],sokslo:['Slouchy socks','ถุงเท้าย่น'],sokkn:['Fine knee socks','ถุงเท้ายาวเนื้อบาง'],sokwar:['Leg warmers','ปลอกขา'],soklac:['Lace tights','ถุงน่องลูกไม้'],sokshr:['Sheer knee stockings','ถุงน่องบางถึงเข่า'],soktig:['Sheer tights','ถุงน่องบางเต็มขา']};
// colours: append only
const WD_PAL={wh:['#fbfaff','White','ขาว'],iv:['#fff6e6','Ivory','งาช้าง'],cr:['#f4e6cf','Cream','ครีม'],be:['#dcc5a0','Beige','เบจ'],ca:['#b98a5c','Camel','น้ำตาลอูฐ'],br:['#7a5138','Brown','น้ำตาล'],ch:['#4a2f26','Chocolate','ช็อกโกแลต'],kh:['#b0a070','Khaki','กากี'],ol:['#6f7747','Olive','เขียวมะกอก'],lg:['#d5d8df','Light grey','เทาอ่อน'],gy:['#8d919c','Grey','เทา'],cg:['#4a4d58','Charcoal','เทาเข้ม'],bk:['#26252d','Black','ดำ'],nv:['#242c4a','Navy','กรมท่า'],dn:['#33475f','Dark denim','ยีนส์เข้ม'],md:['#5b7fae','Denim blue','ยีนส์ฟ้า'],ld:['#9dbbe0','Light denim','ยีนส์อ่อน'],sk:['#b9dcf5','Sky blue','ฟ้าอ่อน'],bl:['#4f8fd9','Blue','ฟ้า'],rb:['#2f57b8','Royal blue','น้ำเงิน'],tq:['#58bfc0','Teal','เขียวน้ำทะเล'],mt:['#bfe6d3','Mint','มินต์'],sg:['#9db89a','Sage','เขียวเสจ'],gr:['#3f8f5f','Green','เขียว'],fg:['#1f5d45','Forest','เขียวเข้ม'],lm:['#cfe36a','Lime','เขียวมะนาว'],ly:['#fff0b0','Butter','เหลืองเนย'],yl:['#f4d65a','Yellow','เหลือง'],mu:['#d9a63c','Mustard','มัสตาร์ด'],or:['#f0914a','Orange','ส้ม'],pe:['#ffcfb4','Peach','พีช'],co:['#f58a78','Coral','ปะการัง'],rd:['#d8303f','Red','แดง'],wn:['#7a1f33','Wine','แดงไวน์'],bp:['#ffd6e3','Baby pink','ชมพูอ่อน'],pk:['#f7a8c8','Pink','ชมพู'],hp:['#e8498f','Hot pink','ชมพูเข้ม'],dr:['#d98aa0','Dusty rose','ชมพูกุหลาบ'],lv:['#d6c6f2','Lavender','ลาเวนเดอร์'],li:['#a98be0','Lilac','ม่วงอ่อน'],pu:['#6b4aa8','Purple','ม่วง'],pl:['#4f2a4f','Plum','ม่วงพลัม'],sv:['#cfd4dc','Silver','เงิน'],go:['#d9b04a','Gold','ทอง']};
// letters of the patterns: [pattern of the costume library, size, density, name, Thai]; colour 2 draws it, colour 3 is its second colour
const WD_PAT={s:['pvstr',1,1,'Stripes','ลายขวาง'],p:['plaid',1,.9,'Plaid','ลายสก็อต'],t:['k2tartan',1,.9,'Tartan','ลายทาร์ทัน'],f:['floral',.9,1,'Floral','ลายดอกไม้'],d:['dots',.8,1,'Polka dots','ลายจุด'],l:['pvleo',.8,1,'Leopard','ลายเสือดาว'],P:['k2pin',1,.9,'Pinstripe','ลายทางเส้นบาง'],g:['gingham',1,.9,'Gingham','ลายตารางกิงแฮม'],a:['k2argyle',1,.9,'Argyle','ลายอาร์ไกล์'],r:['k2cable',1,.8,'Cable knit','ลายเปีย'],w:['k2tweed',1,.9,'Tweed','ลายทวีด'],k:['kiku',1,.8,'Chrysanthemum','ลายดอกเบญจมาศ'],h:['seigaiha',1,.8,'Waves','ลายคลื่นญี่ปุ่น']};
// styles: [English, Thai, families it belongs to, colour schemes "main second neutral accent", …]
const WD_ST={cc:['Cute Casual','แคชวลน่ารัก','cute','bp wh ld pk|ly wh md co|sk iv ld yl|mt wh ld pk|wh bp md rd'],ks:['Korean Streetwear','สตรีทเกาหลี','cool trendsetter','bk lg gy wh|wh gy bk sk|cg wh bk lv|nv wh lg bl|ol bk wh be'],jc:['Japanese Casual','แคชวลญี่ปุ่น','cute','iv be br sg|wh nv be mu|sg cr ca wh|be wh dn ca|lg wh nv rd'],fe:['Feminine','หวานแบบผู้หญิง','feminine','bp iv be dr|lv wh lg li|iv pe be co|dr cr br wh|sk wh be lv'],el:['Elegant','หรูเรียบ','elegant','iv be ca go|bk wh cg sv|nv iv be go|wn cr bk go|cr br ch go'],mi:['Minimal','มินิมอล','elegant cool','wh be gy bk|bk wh gy sv|be iv br ca|lg wh cg bk|cr kh br wh'],vi:['Vintage','วินเทจ','feminine elegant','mu cr br wn|sg cr br dr|wn be ch cr|ca iv dn mu|pe cr ol br'],re:['Retro','ย้อนยุค','cool trendsetter','or cr br tq|rd wh dn yl|mu br cr or|tq wh br co|gr cr dn mu'],y2:['Y2K','Y2K','trendsetter','hp wh ld sv|lv bk sv li|sk wh ld hp|bk hp sv wh|lm wh dn sv'],pr:['Preppy','เพรปปี้','elegant cute','nv wh be rd|fg cr be go|wn wh nv go|sk wh nv yl|wh lg nv fg'],sp:['Sporty','สปอร์ต','sporty','wh bk lg rd|nv wh gy sk|bk wh gy lm|lg wh bk pk|rb wh lg yl'],ch:['Chic','ชิค','elegant cool','bk wh cg rd|be bk iv go|wn bk iv go|wh bk gy sv|ch cr be go'],gi:['Girly','สาวหวาน','cute feminine','pk wh bp rd|bp iv pk hp|wh bp lg pk|lv iv bp li|rd wh bk pk'],bo:['Boyish','บอยอิช','cool sporty','bk gy dn wh|ol be bk or|wh rd dn nv|gy bk dn yl|nv be br wh'],lu:['Luxury','หรูหรา','elegant','bk iv go go|iv ca go br|wn iv bk go|nv iv sv sv|cr bk go go'],fa:['Fashionista','แฟชั่นนิสต้า','trendsetter','bk hp wh sv|pu bk sv lm|rd bk wh go|be ch co go|tq bk iv hp'],sg:['Soft Girl','ซอฟต์เกิร์ล','cute feminine','lv iv ld bp|bp cr be lv|mt iv be bp|pe iv ld pk|iv bp lg sk'],da:['Dark Academia','ดาร์กอะคาเดเมีย','elegant cool','br cr ch mu|wn be ch cr|fg be br cr|cg iv bk wn|nv cr br ca'],tr:['Trendy Youth Fashion','แฟชั่นวัยรุ่น','trendsetter cute','wh lm dn bk|bk li wh sv|co wh ld sk|sk bk wh pk|ly wh dn gr']};
const WD_FAM={cute:['Cute','น่ารัก'],cool:['Cool','เท่'],feminine:['Feminine','หวาน'],sporty:['Sporty','สปอร์ต'],trendsetter:['Trendsetter','ผู้นำแฟชั่น'],elegant:['Elegant','สง่า']};
const WD_CAT={d:['Everyday','ทุกวัน'],p:['Practice','ซ้อม'],s:['Summer','หน้าร้อน'],w:['Winter','หน้าหนาว'],l:['Live Outfit','ชุดไลฟ์']};
// ready-made outfits. key.variant.c1.c2.c3.pattern, one string per outfit: style, who, category, name, Thai name, pieces
const WD_PRE=`cc f d Strawberry Milk|นมสตรอว์เบอร์รี|pvBby.1.bp.wh.rd pvStr.0.ld pvMj.0.wh pvSok.0.wh pvBw2.0.pk.wh pvBgs.0.iv.be
cc f d Picnic Day|วันปิกนิก|ov_knee.0.ld.ly.co pvHi.0.wh.wh socks.0.wh pvClp.0.yl.pk.sk pvBgx.0.ca.br
cc f s Lemon Soda|เลมอนโซดา|pvCrp.17.wh.rd.gr pvPlt.0.ly.wh pvSnk.0.wh pvSok.0.wh bucket.0.ly.wh
cc f w Snow Bear|หมีหิมะ|pvKnt.0.iv.be pvFlr.1.br.br acTgt.0.cr pvUgg.0.ca.iv pvPuf.0.bp.wh pvCat.0.be.wh
ks f d Seoul Weekend|สุดสัปดาห์ที่โซล|pvCrp.0.wh.bk pvJen.0.ld pvChk.0.wh pvBlt.0.bk pvBlz.0.cg.bk pvBgs.0.bk.cg
ks f d Hongdae Night|ค่ำคืนฮงแด|pvTnk.0.bk pvCgo.1.ol.bk pvRun.0.wh.lg pvZip.0.lg.wh pvCap.0.bk.wh
ks u d City Uniform|ยูนิฟอร์มในเมือง|pvBig.3.bk.wh.lg pvJen.0.dn pvSkt.0.wh.bk pvBgx.0.bk.cg k2rings.0.sv
ks u w Long Padding|แพดดิ้งตัวหนา|pvHdd.0.gy.wh pvSwe.0.bk pvPuf.0.bk.cg pvRun.0.wh.gy pvBen.0.cg
jc f d Shimokita Stroll|เดินเล่นชิโมคิตะ|pvLng.0.iv.nv.nv.s pvCuf.0.be pvHi.0.nv.wh pvSok.0.wh pvCar.0.sg.iv pvBgx.0.ca.br
jc f d Bakery Morning|เช้าวันที่ร้านขนมปัง|pvBls.0.iv pvPll.0.ca pvLof.0.br pvSok.0.cr beret2.0.br pvBgs.0.cr.ca
jc m d Kissaten Regular|ลูกค้าประจำคิสสะเต็น|pvSht.0.iv pvCuf.0.ol pvLof.0.br pvSok.0.cr pvCar.0.br.cr pvGlw.0.go
jc f s Yukata Evening|ยูกาตะยามเย็น|op_yuk.0.wh.bl.pk.k geta.0.ca.rd
fe f d Rose Letter|จดหมายกุหลาบ|pvWrp.0.dr pvTll.0.iv.wh s6b16.0.iv pvBgh.0.cr.be pvNec.0.go
fe f d Garden Tea|น้ำชาในสวน|wrap.0.lv.wh.li.f pvHel.0.iv pvBgs.0.iv.be pearlear.0.iv
fe f s Peach Sundress|ซันเดรสสีพีช|sundress.0.pe.wh.co.f s6ncWdg.0.ca boater.0.cr.co
el f d Gallery Visit|ไปแกลเลอรี|pvTrt.0.iv s6p24.0.ca pvPmp.0.bk k2lcoat.0.be pvBgh.0.bk ngEar.0.go
el f d Evening Navy|กรมท่ายามค่ำ|sheath.0.nv.iv.go pvHel.0.nv sokshr.0.bk ncNec.0.go pvBgh.0.nv
el f w Winter Ballet|บัลเลต์ฤดูหนาว|op_knit.0.iv.be acTgt.0.cr pvKne.0.br fwcoat.0.iv.wh
mi u d White and Beige|ขาวกับเบจ|pvTee.0.wh pvTro.1.be pvSnk.0.wh pvBlz.0.be pvBgs.0.ca
mi f d One Line|เส้นเดียว|pvTrt.0.bk pvTro.0.bk pvLof.0.bk pvNec.0.sv
mi u w Quiet Coat|โค้ตเรียบ|pvKnt.0.lg pvStr.0.bk pvDoc.0.bk k2lcoat.0.cg knitscarf.0.lg
vi f d Flea Market|ตลาดของเก่า|pvShs.0.mu.br.cr.f pvFla.0.dn s6ncWdg.0.br pvScf.0.wn.cr pvBgx.0.br
vi f d Old Cinema|โรงหนังเก่า|blouse.0.cr.br.br.d midiflr.0.wn pvLab.0.br pvBgh.0.br beret2.0.wn
vi m d Record Shop|ร้านแผ่นเสียง|pvHen.0.cr.br pvStr.3.dn pvWrk.0.ca.br pvDen.0.md pvNew.0.br
re f d Roller Disco|โรลเลอร์ดิสโก้|pvRin.2.cr.or.tq pvFla.0.md pvChk.0.or.wh pvSuo.0.br kdEar.0.or
re u d Diner Date|เดตที่ไดเนอร์|pvShh.0.rd.wh.yl pvTee.0.wh pvStr.2.dn pvHi.0.rd.wh
re u s Surf Radio|วิทยุริมทะเล|pvRin.2.yl.co.tq pvBer.1.tq.wh pvSkt.0.wh.co pvSok.1.wh.rd pvSuo.0.br
y2 f d Butterfly Pop|บัตเตอร์ฟลายป๊อป|pvCam.11.lv.pu.sv pvFla.4.ld pvClg.0.wh pvGlp.0.hp.pk bflyclip.0.li k2rings.0.sv
y2 f d Flip Phone|มือถือฝาพับ|pvLcr.5.hp.wh pvMin.3.ld sokslo.0.wh pvMjp.0.bk pvBgs.0.sv.lg pvArm.0.wh
y2 f w Fluffy Cyber|ไซเบอร์ขนฟู|pvLcr.0.bk.sv pvMin.0.lg sokwar.0.wh pvPlb.0.wh pvFur.0.lv.li
pr f d Campus Walk|เดินในแคมปัส|pvVkn.0.nv.wh.wh pvPlt.0.be.nv.rd.t knee.0.wh pvLof.0.br pvBgb.0.br
pr u d Rugby Club|ชมรมรักบี้|pvPol.0.fg.cr pvSlm.0.be pvSnk.0.wh pvSwt2.0.nv.cg
pr m d Library Card|บัตรห้องสมุด|pvSht.0.sk pvTro.1.nv pvLof.0.br pvVkg.0.cr pvTie.0.nv.rd
sp u p Warm-up|วอร์มอัป|pvTnk.0.bk pvSwe.1.bk.wh pvRun.0.wh.rd pvTrk.0.rd.wh
sp f p Studio Set|ชุดสตูดิโอ|athtop.0.li.wh leggings.0.cg pvRun.0.wh.li pvHbd.0.wh
sp u p Long Rehearsal|ซ้อมยาว|pvBig.0.lg baggy.0.bk pvSkt.0.wh.bk k2ssock.0.wh pvCpb.0.nv.wh
sp f d Tennis Court|คอร์ตเทนนิส|pvPol.0.wh.nv pvPlt.1.wh.nv pvRun.0.wh.nv pvSok.1.wh.nv pvCap.0.wh.nv
sp m p Court Shorts|กางเกงซ้อม|pvJer.0.rb.wh athshorts.0.bk pvRun.0.wh.bl pvSok.1.wh.rb
ch f d Left Bank|ริมฝั่งซ้าย|pvWrp.0.wh.bk.bk.s pvSlm.0.bk s6b16.0.bk beret2.0.rd pvBgs.0.bk
ch f d Boardroom|ห้องประชุม|op_suit.1.cg.iv.sv pvPmp.0.bk pvBgh.0.bk nsEar.0.go
ch f w Leather and Lace|หนังและลูกไม้|pvLac.0.bk pvMin.0.wn soktig.0.bk pvKne.0.bk pvLth.0.bk
gi f d Ribbon Diary|ไดอารีริบบิ้น|pvBls.2.bp.pk pvRuf.0.wh pvMj.0.pk sokkn.0.wh hnBow.0.pk pvBgh.0.bp
gi f d Cherry Kiss|เชอร์รีคิส|puffdress.0.wh.rd.gr.g pvMj.0.rd socks.0.wh pvBw2.0.rd.wh
gi f w Marshmallow|มาร์ชเมลโลว์|pvKnt.0.bp.wh pvRuf.0.bp acTgt.0.wh pvUgg.0.pk.wh pvFur.0.iv.bp
bo u d Skate Park|ลานสเก็ต|pvLay.4.bk.wh.gy pvJrt.1.dn pvSkt.0.bk.wh pvSok.0.wh pvCpb.0.rd.wh
bo u d Workshop|เวิร์กช็อป|js_util.0.ol.br pvWrk.0.ca pvCap.0.bk
bo u w Flannel Road|ถนนลายสก็อต|pvTee.0.wh pvCgo.0.kh pvSho.0.rd.bk.wh.p pvWrk.0.br pvBen.0.cg
lu f d Gold Button|กระดุมทอง|op_tweed.0.iv.bk.go sokshr.0.bk pvPmp.0.bk kpPrl.0.iv pvBgh.0.bk.cg.go
lu f d Champagne Lunch|มื้อกลางวันแชมเปญ|mermaid.0.cr.iv.go pvHel.0.go aiEar.0.iv pvBgh.0.cr.be.go
lu m d Private Lounge|เลานจ์ส่วนตัว|op_suit.1.nv.iv.go loafers.0.bk pvNec.0.go tywatch.0.bk.go
fa f d Front Row|แถวหน้าแฟชั่นโชว์|pvCor.0.bk.hp pvTro.0.hp pvPmp.0.bk paBlazer.0.bk.wh pvSub.0.bk
fa f d Colour Block|สีตัดกัน|pvOff.0.pu pvBub.0.lm pvSlb.0.bk mbEar.0.sv pvBgh.0.bk
fa u d Runway Denim|ยีนส์รันเวย์|pvWst.0.dn.md pvJen.3.dn pvEng.0.bk pvSun.0.bk k2rings.0.sv
sg f d Cloud Cardigan|คาร์ดิแกนก้อนเมฆ|k2knit.0.lv.iv.iv pvFlr.0.iv.lv pvChk.0.wh pvSok.0.wh pvNec.0.sv
sg f d Cotton Candy|สายไหม|pvVkn.0.sk.wh.wh midiflr.0.bp.wh.sk.f pvSnk.0.wh ncBnd.0.bp pvBgs.0.iv
sg f s Sea Breeze|ลมทะเล|tiered.0.wh.sk.bl.f s6c37.0.cr pvBgs.0.cr.ca shellneck.0.iv
da f d Lecture Hall|ห้องบรรยาย|pvSht.0.cr pleated.0.br.ch.mu.t knee.0.ch pvLof.0.ch pvVkg.0.fg pvGlw.0.go
da u d Rainy Library|ห้องสมุดวันฝนพรำ|pvTrt.0.wn pvTro.1.ch.br.br.P pvDoc.0.ch pvBlz.0.br pvBgs.0.br
da u w Poet's Coat|โค้ตกวี|pvKnt.0.cr.be.be.r s6p24.0.cg pvDoc.0.bk k2lcoat.0.br knitscarf.0.wn.cr
tr f d Lime Light|ไลม์ไลต์|pvTnc.0.lm pvPra.0.bk pvRun.0.wh.lm pvBgx.0.bk pvSun.0.bk
tr f s Festival Crop|ครอปไปเฟส|pvCrp.10.co.wh.yl pvDsh.0.ld pvChk.0.wh pvSok.0.wh pvClp.0.co.yl.sk pvTsh.0.lm
tr u d Group Chat|กลุ่มแชต|pvLay.12.sk.wh.bk pvJen.4.ld pvSkt.0.wh.sk pvHpn.0.wh.lg
cc m d Sunday Cat|แมววันอาทิตย์|pvSwt.12.ly.br pvStr.0.ld pvHi.0.wh pvBgb.0.nv
sp u d Morning Run|วิ่งตอนเช้า|op_lounge.0.lg.wh pvRun.0.wh.gy pvCap.0.nv.wh
mi m s Linen Shirt|เชิ้ตลินิน|pvShs.0.wh pvBer.0.be s6c37.0.br pvSuo.0.bk
jc m s Yukata for the Fireworks|ยูกาตะดูพลุ|op_yukm.0.nv.gy.wh.P geta.0.br.bk
vi f w Carol Night|คืนเพลงแครอล|fitflare.0.fg.wn.cr.t acTgt.0.bk pvMjp.0.bk pvFcl.0.ca.cr beret2.0.wn
el m w Winter Terrace|ระเบียงหน้าหนาว|pvTrt.0.cr pvTro.1.cg loafers.0.bk k2lcoat.0.ca knitscarf.0.cg`.split('\n').map(l=>{const[a,th,p]=l.split('|'),w=a.split(' ');return{s:w[0],g:w[1],c:w[2],n:w.slice(3).join(' '),th,p:p.split(' ')}});
WD_SUB.sandal[3]+=';geta 0 u jc.fe as=s6c37 sd yk';WD_NM.geta=['Wooden sandals','รองเท้าเกี๊ยะ'];
