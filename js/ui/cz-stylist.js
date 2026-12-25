// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Random Outfit v2: the idol stylist
// -------------------------------------------------------------------------------------
//  Replaces the old "one random item per category" generator behind czRandom() (every screen's Random button uses it).
//  1. pick a fashion template (never the same as last time), 2. build a harmonious palette for it,
//  3. choose pieces only from that template's pools (all from the existing costume library), 4. colour them by role,
//  5. add a small, budgeted set of matching accessories, 6. run the wear-together rules, 7. quality-check and retry.
//  Undo/Redo, saving and manual editing are the existing studio features — nothing is saved by randomising.
// =====================================================================================
const CZO_R=a=>a[Math.floor(Math.random()*a.length)],czoP=x=>Math.random()<x;
function czoHex(h,s,l){h=((h%360)+360)%360;s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return'#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')}
const czoJ=(a,b)=>a+Math.random()*(b-a);
// ---- palettes: m main · s second · a accent · n neutral · t metal/trim -------------------------------------------
const CZO_PAL={
 pastel:()=>{const h=czoJ(0,360),d=CZO_R([30,-30,180,0]);return{m:czoHex(h,czoJ(55,80),czoJ(82,88)),s:CZO_R(['#ffffff','#fff6ee',czoHex(h+d,czoJ(50,70),czoJ(84,90))]),a:czoHex(h+(d||20),czoJ(50,70),czoJ(62,70)),n:CZO_R(['#ffffff','#fff8f0']),t:CZO_R(['#f3d38a','#ffffff','#f0e6f6'])}},
 bright:()=>{const h=czoJ(0,360);return{m:czoHex(h,czoJ(68,85),czoJ(52,60)),s:CZO_R(['#ffffff','#ffffff',czoHex(h,40,92)]),a:czoHex(h+CZO_R([150,180,210,120]),czoJ(65,80),czoJ(55,65)),n:CZO_R(['#ffffff','#2b2436']),t:CZO_R(['#f3c35c','#ffffff'])}},
 bold:()=>{const h=czoJ(0,360);return{m:czoHex(h,czoJ(70,90),czoJ(42,52)),s:CZO_R(['#1e1a28','#ffffff',czoHex(h,30,18)]),a:CZO_R([czoHex(h+180,70,60),czoHex(h,85,70)]),n:CZO_R(['#1e1a28','#ffffff']),t:CZO_R(['#f3c35c','#e8eaf2'])}},
 dark:()=>{const h=czoJ(0,360);return{m:CZO_R(['#1e1a28','#241c2c',czoHex(h,30,16)]),s:czoHex(h,25,30),a:CZO_R([czoHex(h,70,48),'#b3233f','#ffffff','#8a62c9']),n:CZO_R(['#1e1a28','#ffffff']),t:CZO_R(['#d9dde6','#c9a24a'])}},
 mono:()=>{const h=czoJ(0,360),s=czoJ(35,65);return{m:czoHex(h,s,czoJ(45,58)),s:czoHex(h,s,czoJ(78,86)),a:czoHex(h,s,czoJ(26,34)),n:'#ffffff',t:CZO_R(['#ffffff','#f3c35c'])}},
 elegant:()=>{const h=czoJ(0,360);return{m:czoHex(h,czoJ(30,48),czoJ(36,62)),s:CZO_R(['#efe3cf','#f6f0e6',czoHex(h,20,82)]),a:czoHex(h+CZO_R([0,30,-30]),czoJ(25,40),czoJ(25,35)),n:CZO_R(['#f6f0e6','#2b2436']),t:CZO_R(['#d8b468','#e8eaf2','#f4efe6'])}},
 school:()=>({m:'#ffffff',s:CZO_R(['#27304f','#2f2c3a','#3b4a6b','#8a6e55','#5a3140']),a:CZO_R(['#c2334d','#2f6b4f','#7a1f3d','#3c4a78','#e2a23b']),n:CZO_R(['#27304f','#1e1a28','#ffffff']),t:'#f3c35c'}),
 natural:()=>({m:CZO_R(['#ffffff','#f4ece0','#e9dccb','#d9cbb3']),s:CZO_R(['#5b7aa8','#3f5677','#8a7058','#6f7a55','#2f2c3a']),a:CZO_R(['#c77b5a','#e0a3a0','#6b8f71','#d8b468']),n:CZO_R(['#ffffff','#f4ece0','#3a3340']),t:'#d8b468'}),
 winter:()=>{const h=czoJ(0,360);return{m:CZO_R([czoHex(h,czoJ(30,50),czoJ(28,40)),'#f4ece0','#ffffff']),s:czoHex(h+CZO_R([0,180]),czoJ(30,50),czoJ(70,82)),a:CZO_R(['#b3233f','#2f6b4f','#ffffff',czoHex(h,50,45)]),n:CZO_R(['#2b2436','#ffffff']),t:'#e8eaf2'}}
};
// ---- templates ----------------------------------------------------------------------------------------------------
// t: tops · d: dresses (prob dp) · b: bottoms · sl/co/ou(op)/ov/lg/sh pools · x: [cat,pool,prob] extras · acc: max extras
// pal: palettes · pat: patterns allowed on the main piece (pp prob) · fab: fabrics · cm: which palette role each core piece uses
const CZO_T=[
 {k:'idol',n:'Japanese Idol',th:'ไอดอลญี่ปุ่น',w:3,pal:['pastel','bright','mono'],t:['stagebod','perftop','unitop','blouse','smockblouse'],b:['pleated','fluffy','triple','layered','boxstage','tulle','dblhem'],sl:['puff','short','lpuff','none'],co:['sailor','frill','bigsailor','unicollar','scallop','bigpeter','dblcollar'],ou:['idoljacket','cropblazer','bolero'],op:.3,ov:['none','none','peplum','frillhem'],lg:['knee','thigh','socks'],sh:['stageboots','kneeplat','mary','frillplat','ribbonshoe','maryplat'],
  x:[['trim',['dpipe','mpipe','pearltrim','ruffletrim'],.7],['nck',['stbow','chestbow','bowtie','layrib'],.55],['hd',['topbow','layerbow','ribrosette','minibows','dbltopbow'],.5],['orn',['brooch','gememb','heartorn'],.3],['shd',['epaul','armbow'],.2],['a',['gloves','earrings'],.2]],acc:4,pat:['dots','check','hearts','stars','gingham'],pp:.2,fab:['satin','cotton','tulle']},
 {k:'idold',n:'Idol Stage Dress',th:'เดรสเวทีไอดอล',w:2,pal:['pastel','bright','mono'],d:['puffdress','babydoll','fitflare','tiered','ruffle','tulleparty','princess','aline'],dp:1,sl:['puff','flutter','lpuff','none'],co:['none','frill','scallop','bigpeter'],ou:['bolero'],op:.15,lg:['knee','stockings','thigh'],sh:['mary','maryplat','ribbonshoe','heels','frillplat'],
  x:[['trim',['pearltrim','ruffletrim','laceapp','dpipe'],.6],['nck',['chestbow','stbow'],.4],['hd',['topbow','minicrown','layerbow','pearlhp','ribrosette'],.55],['bk',['bigbow','dblbow','ribtails'],.3],['a',['gloves','earrings','necklace'],.25]],acc:4,pat:['dots','sparkle','stars'],pp:.15,fab:['satin','tulle','organza','chiffon']},
 {k:'cute',n:'Cute & Girly',th:'น่ารักหวาน',w:3,pal:['pastel','pastel','bright'],t:['blouse','smockblouse','sweettop','peasant','offshoulder','bardot'],b:['flared','mini','pleated','ruffles','bowskirt','tiersum','fluffy'],sl:['puff','short','flutter','lpuff'],co:['frill','bigpeter','round','scallop','none'],ou:['cardigan','bolero'],op:.2,ov:['none','none','frillhem'],lg:['socks','knee','none'],sh:['mary','ribbonshoe','loafers','marydbl','maryplat'],
  x:[['hd',['topbow','minibows','bflyclip','laceband','ribbonband','fabflower'],.6],['nck',['stbow','chestbow'],.4],['a',['earrings','necklace','clip'],.3],['sdet',['bowdet','rufflay','ribdet'],.25]],acc:3,pat:['dots','gingham','hearts','floral','check','ribbons'],pp:.4,fab:['cotton','chiffon','lace']},
 {k:'elegant',n:'Elegant & Feminine',th:'สง่างามแบบผู้หญิง',w:2,pal:['elegant','mono','pastel'],d:['sheath','wrap','mermaid','aline','empire','highlow','maxisun','halter','trumpet','oneshoulder'],dp:.7,t:['blouse','cami','oneshtop','bardot'],b:['midiflow','wrapsk','flared','layered'],sl:['none','flutter','lace','bell'],co:['none','vneck','boat','none'],lg:['none','none','stockings'],sh:['heels','tstrap','ankle'],
  x:[['a',['necklace','earrings'],.55],['hd',['pearlhp','jewelcomb','sideorn','pearlstrand'],.35],['orn',['pendant','brooch','pearlsh'],.25],['slace',['laceedge','sheerlace'],.15]],acc:2,pat:['lace','florallace','roses'],pp:.15,fab:['satin','chiffon','lace','voile']},
 {k:'cool',n:'Cool & Chic',th:'เท่และชิค',w:2,pal:['dark','mono','bold'],t:['crop','sleeveless','tube','haltop','asymtop','oneshtop','teeover','cami'],b:['pants','trousers','mini','wide','flareleg','leggings','denimsh'],sl:['none','none','long'],co:['none','high','vneck'],ou:['jacket','cropblazer','coat'],op:.6,lg:['none','thigh','stockings'],sh:['boots','ankle','thighboots','platform','bootie','stageboots'],
  x:[['a',['choker','earrings'],.5],['x',['belt'],.4],['bod',['harness','crisscross'],.2],['orn',['buckle'],.15]],acc:2,pat:['solid'],pp:0,fab:['leather','denim','satin','metallic']},
 {k:'street',n:'Kawaii Street',th:'สตรีทคาวาอี้',w:2,pal:['bright','pastel','bold'],t:['hoodie','crophoodie','graphictee','croptee','teeringer','teeraglan','sweatshirt','teeknot'],b:['mini','pleated','shorts','denimsh','cargo','baggy','bowskirt'],sl:['none'],co:['none'],ou:['jacket'],op:.15,lg:['socks','knee','thigh'],sh:['sneakers','platform','maryplat'],
  x:[['hat',['bucket','newsboy','beret2'],.3],['a',['hbow','clip','headband','choker'],.4],['hd',['minibows','catears','bflyclip'],.2]],acc:2,pat:['stars','hearts','check','plaid','stripe'],pp:.3,fab:['cotton','denim','knit']},
 {k:'casual',n:'Casual Everyday',th:'ลำลองประจำวัน',w:2,pal:['natural','natural','pastel'],t:['tee','ptee','pteeslim','shirt','knotcrop','teeknot','cami','peasant'],b:['pants','shorts','denimsh','wide','midiflow','flared','trousers'],sl:['none','short'],co:['none','shirtc','round'],ou:['cardigan','vest'],op:.25,lg:['none','socks'],sh:['sneakers','loafers','ankle','tstrap'],
  x:[['a',['necklace','earrings'],.3],['hd',['bflyclip','ribbonband'],.15],['hat',['bucket','boater'],.1]],acc:1,pat:['stripe','gingham','check'],pp:.3,fab:['cotton','denim','linen','knit']},
 {k:'school',n:'School Uniform',th:'ชุดนักเรียน',w:2,pal:['school'],t:['middy','shirt','blouse'],b:['pleated','pleated','mini'],sl:['short','long','puff'],co:['sailor','bigsailor','shirtc','jpcollar'],ou:['cardigan','vest','cropblazer'],op:.45,lg:['knee','socks','stockings'],sh:['loafers','mary'],cm:{top:'m',bottom:'s',collar:'s',outer:'s',legs:'n',shoes:'n'},
  x:[['nck',['stbow','necktie','bowtie','chestbow'],.9],['hd',['ribbonband','topbow'],.2]],acc:2,pat:['plaid','check'],pp:.5,patOn:'bottom',fab:['cotton','knit']},
 {k:'romantic',n:'Romantic & Soft',th:'โรแมนติกนุ่มนวล',w:2,pal:['pastel','elegant'],d:['sundress','babydoll','tiered','empire','maxisun','ruffle'],dp:.5,t:['peasant','offshoulder','bardot','smockblouse','sweettop'],b:['tiersum','midiflow','layered','tulle','flared'],sl:['flutter','puff','lpuff','none'],co:['none','frill','scallop'],lg:['none','socks'],sh:['mary','tstrap','ribbonshoe','heels'],
  x:[['hd',['floralcrown','fabflower','rose','laceband','floraclip'],.5],['slace',['laceedge','scallop','lacefloral'],.25],['a',['necklace','earrings'],.3]],acc:2,pat:['floral','lace','roses','florallace','lilies'],pp:.45,fab:['chiffon','lace','voile']},
 {k:'mature',n:'Mature & Sophisticated',th:'ผู้ใหญ่ดูดี',w:2,pal:['elegant','mono','dark'],d:['sheath','shirtdress','wrap','trumpet'],dp:.4,t:['blouse','shirt','layertop','oneshtop'],b:['trousers','wrapsk','midiflow','pants'],sl:['long','none','short'],co:['none','shirtc','vneck','longpoint'],ou:['coat','jacket','cropblazer'],op:.45,lg:['none','stockings'],sh:['heels','loafers','ankle'],
  x:[['a',['earrings','necklace'],.5],['x',['belt'],.3],['orn',['brooch'],.15]],acc:2,pat:['solid'],pp:0,fab:['satin','linen','knit','chiffon']},
 {k:'stage',n:'Stage Performance',th:'ชุดโชว์บนเวที',w:3,pal:['bold','bright','dark'],t:['stagebod','perftop','tube','haltop','unitop'],b:['boxstage','triple','sidepanel','pickup','uneven','dblhem','mini','layered'],sl:['none','puff','short'],co:['none','high','unicollar'],ou:['idoljacket','cropblazer'],op:.35,lg:['thigh','stockings','knee'],sh:['stageboots','kneeplat','thighboots','platform'],
  x:[['shd',['epaul','royalplate','streamers','capelet'],.5],['trim',['metemb','bfringe','cfringe','pearltrim','dpipe'],.6],['orn',['crystal','starburst','gememb','medallion'],.4],['bk',['ribtails','twintails','splitcape'],.25],['a',['gloves','earrings'],.25],['hd',['minicrown','sideorn','asymcluster'],.25]],acc:4,pat:['sparkle','stars'],pp:.25,fab:['sequin','metallic','glitter','satin']},
 {k:'princess',n:'Royal Princess',th:'เจ้าหญิง',w:1,pal:['pastel','elegant'],d:['ballgown','princess','puffdress','tulleparty'],dp:1,sl:['puff','lpuff','osl','none'],co:['none','frill','boat'],lg:['stockings','none'],sh:['heels','marydbl','ribbonshoe'],
  x:[['hd',['minicrown','hearttiara','princesshp','pearlhp'],.75],['a',['gloves','necklace','earrings'],.5],['orn',['pearlsh','brooch'],.3],['bk',['bigbow','royalcape'],.3],['trim',['pearltrim','laceapp'],.4]],acc:3,pat:['sparkle','lace'],pp:.15,fab:['satin','tulle','organza']},
 {k:'summer',n:'Summer Season',th:'แฟชั่นหน้าร้อน',w:2,pal:['bright','pastel','natural'],d:['sundress','maxisun','tropdress','beachdress'],dp:.4,t:['cami','resort','knotcrop','offshoulder','peasant','croptee'],b:['shorts','denimsh','midiflow','tiersum','flared'],sl:['none','flutter','short'],co:['none','none','round'],lg:['none'],sh:['sneakers','tstrap','mary'],
  x:[['shat',['strawsun','beachhat','sumcap'],.3],['shair',['hibclip','sumribbon','florband'],.3],['sjew',['shellneck','beadbr','anklet','starear'],.3],['stro',['corsage','lemonclip'],.1]],acc:2,pat:['tropleaf','hibiscus','gingham','watermelon','lemon','sunflower','seashell','stripe'],pp:.45,fab:['cotton','linen','chiffon']},
 {k:'winter',n:'Winter Season',th:'แฟชั่นหน้าหนาว',w:2,pal:['winter','natural'],t:['sweatshirt','hoodie','blouse','shirt'],b:['pleated','flared','pants','trousers','mini'],sl:['long'],co:['none','round','high','frill'],ou:['coat','cardigan'],op:.7,lg:['thigh','stockings','knee'],sh:['boots','ankle','thighboots','bootie'],
  x:[['wrap',['knitscarf'],.45],['hat',['beret2','newsboy'],.3],['ncol',['furcollar'],.2],['cuff',['furcuff'],.15],['a',['earrings'],.15]],acc:2,pat:['plaid','check','snowflakes'],pp:.35,fab:['knit','velvet','cotton']},
 {k:'gothic',n:'Gothic Lolita',th:'โกธิคโลลิต้า',w:1,pal:['dark'],d:['gothlolita','babydoll'],dp:.6,t:['blouse','smockblouse'],b:['fluffy','tiersum','layered','ruffles'],sl:['puff','lpuff','long'],co:['frill','ruff','layfrill','high'],lg:['stockings','knee','thigh'],sh:['platform','maryplat','frillplat','boots'],
  x:[['hd',['lacehveil','layerbow','minibows'],.6],['ncol',['gothcollar'],.3],['slace',['laceedge','laceruf'],.3],['a',['choker','gloves'],.35]],acc:3,pat:['lace','roses'],pp:.25,fab:['velvet','lace','satin']},
 {k:'sporty',n:'Sporty Idol',th:'ไอดอลสปอร์ต',w:1,pal:['bright','bold'],t:['jersey','trackjkt','zipup','athtop','croptee','teeraglan'],b:['athshorts','bikeshorts','joggers','trackpants','leggings','pleated'],sl:['none'],co:['none'],lg:['socks','none'],sh:['sneakers','platform'],
  x:[['hd',['wideband','ribbonband'],.35],['a',['armband','headband'],.25]],acc:1,pat:['stripe'],pp:.25,fab:['cotton','swimlycra']}
];
// ---- building ----------------------------------------------------------------------------------------------------
const czoCat=k=>CZ_CATS.find(c=>c.k==k);
const czoHas=(k,t)=>{const C=czoCat(k);return!!C&&C.items.some(i=>i[0]==t)};
const czoPool=(k,a)=>(a||[]).filter(t=>t=='none'||czoHas(k,t));
function czoPiece(k,t,c1,P,o={}){const C=czoCat(k),vv=C&&C.vars&&C.vars[t];return czPiece(t,c1,o.c2||P.a,o.c3||P.t,{pat:'solid',pc:P.n==c1?P.a:P.n,dc:P.a,fab:o.fab||'cotton',v:vv?Math.floor(Math.random()*vv.length):0,ps:1,...o})}
function czoBuild(T){const P=CZO_PAL[CZO_R(T.pal)]();if(czoP(.3)&&T.k!='school'){const m=P.m;P.m=P.s;P.s=m}
 const cm=T.cm||{},col=r=>P[r]||r;
 const fab=()=>czoP(.7)?CZO_R(T.fab||['cotton']):'cotton',p={x:{},a:{}};
 const dress=T.d&&czoP(T.dp||0)&&czoPool('dr',T.d).length;
 const tops=czoPool('top',T.t||['blouse']),bots=czoPool('bottom',T.b||['pleated']);
 const patK=czoP(T.pp||0)?CZO_R(T.pat.filter(x=>CZ_PATS.some(q=>q[0]==x))||['solid'])||'solid':'solid',patOn=T.patOn||(dress?'dr':CZO_R(['top','bottom']));
 const opt=k=>k==patOn&&patK!='solid'?{pat:patK,pc:P.n==col(cm[k]||'m')?P.a:P.n,ps:+czoJ(.8,1.3).toFixed(1),fab:fab()}:{fab:fab()};
 p.top=czoPiece('top',CZO_R(tops.length?tops:['blouse']),col(cm.top||'m'),P,opt('top'));
 p.bottom=czoPiece('bottom',CZO_R(bots.length?bots:['pleated']),col(cm.bottom||(T.d?'m':'s')),P,opt('bottom'));
 p.dr=dress?czoPiece('dr',CZO_R(czoPool('dr',T.d)),col(cm.dr||'m'),P,opt('dr')):{t:'none'};
 const one=(k,pool,role,pr=1)=>{const L=czoPool(k,pool);const t=L.length&&czoP(pr)?CZO_R(L):'none';p[k]=t=='none'?{t:'none'}:czoPiece(k,t,col(role),P,{fab:fab()})};
 one('sleeve',T.sl||['none'],cm.sleeve||(dress?'m':'m'));one('collar',T.co||['none'],cm.collar||CZO_R(['n','s','a']));
 one('outer',T.ou,cm.outer||CZO_R(['s','n','a']),T.op||0);one('over',T.ov||['none'],cm.over||'n');
 one('legs',T.lg||['none'],cm.legs||CZO_R(['n','n','n','s']));one('shoes',T.sh,cm.shoes||CZO_R(['n','n','m','s','m','a']));
 if(p.shoes.t=='none')p.shoes=czoPiece('shoes',czoPool('shoes',['mary','sneakers','heels'])[0]||'mary',P.n,P);
 // accessories: random order, each rolls its chance, stop at the budget
 let n=0;(T.x||[]).slice().sort(()=>Math.random()-.5).forEach(([k,pool,pr])=>{if(n>=(T.acc||2)||!czoP(pr))return;const L=czoPool(k,pool);if(!L.length)return;const C=czoCat(k);if(!C||!C.multi)return;const t=CZO_R(L);
  let r={rm:[]};try{r=cz3Check(p,k,t)}catch(e){}if(r.block||(r.rm||[]).some(q=>/^(top|bottom|dr|shoes)/.test(q)))return;(r.rm||[]).forEach(q=>{try{cz3Take(p,q)}catch(e){}});
  (p[k]=p[k]||{})[t]=czoPiece(k,t,CZO_R([P.a,P.a,P.t,P.n]),P,{fab:k=='a'||k=='orn'||k=='trim'?'cotton':fab()});n++});
 p._sty=T.k;return p}
// ---- quality control ------------------------------------------------------------------------------------------------
const CZO_HIST=[];let czoLastT='';
function czoLum(h){const n=parseInt((h||'#888888').slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255}
function czoQC(p,T){const on=k=>p[k]&&p[k].t&&p[k].t!='none',dress=on('dr');
 if(!on('shoes'))return'shoes';if(!dress&&(!on('top')||!on('bottom')))return'core';
 // one patterned major piece at most
 if(['top','bottom','dr','outer'].filter(k=>on(k)&&p[k].pat&&p[k].pat!='solid').length>1)return'pattern';
 // no more than 4 distinct colours on the major pieces
 const cs=new Set(['top','bottom','dr','outer','shoes','legs','collar'].filter(k=>on(k)&&!(dress&&(k=='top'||k=='bottom'))).map(k=>p[k].c1));if(cs.size>4)return'colours';
 // top and bottom need some separation unless it is a mono look (or a dress)
 if(!dress&&p.top.c1!=p.bottom.c1&&Math.abs(czoLum(p.top.c1)-czoLum(p.bottom.c1))<.04&&p.top.c1.slice(1,3)!=p.bottom.c1.slice(1,3))return'muddy';
 // accessory crowding: count every multi slot
 let acc=0;CZ_CATS.forEach(c=>{if(c.multi&&p[c.k])acc+=Object.values(p[c.k]).filter(Boolean).length});if(acc>(T.acc||2)+1)return'crowded';
 // repetition
 const sig=[T.k,dress?p.dr.t:p.top.t,dress?'':p.bottom.t].join('|');if(CZO_HIST.includes(sig))return'repeat';return''}
function czoGen(){const W=[];CZO_T.forEach(T=>{if(T.k!=czoLastT)for(let i=0;i<(T.w||1);i++)W.push(T)});
 let best=null;for(let i=0;i<30;i++){const T=CZO_R(W);let p=czoBuild(T);try{p=cz3Resolve(p)}catch(e){}const bad=czoQC(p,T);if(!bad){best=[p,T];break}if(!best||bad=='repeat')best=best||[p,T]}
 const [p,T]=best;czoLastT=T.k;CZO_HIST.push([T.k,p.dr&&p.dr.t!='none'?p.dr.t:p.top.t,p.dr&&p.dr.t!='none'?'':p.bottom.t].join('|'));if(CZO_HIST.length>12)CZO_HIST.shift();delete p._sty;return p}
{const f=czRandom;czRandom=function(){try{return czoGen()}catch(e){console.error(e);return f.apply(this,arguments)}}}
