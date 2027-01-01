// =====================================================================================
//  General Election, phase 2 — campaign posters and appeal videos: making and keeping them
// -------------------------------------------------------------------------------------
//  When the candidate list is closed every candidate gets, once and for all:
//    e.cm.c[id] = {nm, tm        name and "group + team" on that day
//                  a             her appearance on that day
//                  o             the campaign outfit (ONE design; poster and video both read it)
//                  p             poster concept (drawn by js/art/ge-poster-art.js)
//                  v}            video concept: set, desk, approach, lines, camera (played by ge-camp-ui.js)
//  Every new concept is compared with all others of the election and with the member's earlier elections
//  (gkcSimP / gkcSimV); a concept that is too close is thrown away and made again.
//  The last GKC_KEEP elections keep everything, older ones keep only the concept keys (e.cm.k) for the comparison.
// =====================================================================================
const GKC_KEEP=3,GKC_T=(en,th)=>geaT(en,th),gkcR=a=>a[Math.floor(Math.random()*a.length)],gkcJ=(a,b)=>a+Math.random()*(b-a);
const gkcShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// least used first, so a big election goes through everything before anything comes back
const gkcLeast=(pool,use,key)=>{let b=1e9,o=[];pool.forEach(x=>{const n=use[key?key(x):x]||0;if(n<b){b=n;o=[x]}else if(n==b)o.push(x)});return gkcR(o)};
// ---- the outfit -------------------------------------------------------------------------------------------------------------------------
const GKC_CORE=['top','bottom','dr','sleeve','collar','outer','over','legs','shoes'],GKC_DEF={v:0,pat:'solid',ps:1,pd:.75,fab:'cotton'};
function gkcPack(p){const w=o=>{if(!o||typeof o!='object'||Array.isArray(o))return o;if(typeof o.t=='string'){const r={...o};for(const k in GKC_DEF)if(r[k]===GKC_DEF[k])delete r[k];if(r.pc===r.c2)delete r.pc;if(r.dc===r.c2)delete r.dc;return r}const r={};for(const k in o){const v=o[k];if(v&&typeof v=='object'&&!Array.isArray(v)&&(v.t=='none'||!Object.keys(v).length))continue;r[k]=w(v)}return r};return w(p)}
function gkcOpen(p){const w=o=>{if(!o||typeof o!='object'||Array.isArray(o))return o;if(typeof o.t=='string'){const r={...GKC_DEF,...o};if(r.pc===undefined&&r.c2!==undefined)r.pc=r.c2;if(r.dc===undefined&&r.c2!==undefined)r.dc=r.c2;return r}const r={};for(const k in o)r[k]=w(o[k]);return r};const r=w(JSON.parse(JSON.stringify(p||{})));GKC_CORE.forEach(k=>{if(!r[k])r[k]={t:'none'}});r.x=r.x||{};r.a=r.a||{};return r}
const GKC_MEN={cool:3,casual:2,mature:3,street:2,sporty:2,school:2,winter:2,stage:2,summer:1},GKC_TRS=['pants','trousers','wide','pants','trousers','cargo','baggy'];
// personality and appeal decide how likely a fashion direction is; what was already used in this election comes later
const GKC_TASTE={Genki:['sporty','street','cute','idol','summer','stage'],Cool:['cool','street','stage','gothic','mature'],Shy:['romantic','casual','cute','school','winter'],Elegant:['elegant','princess','mature','romantic','idold'],Airhead:['cute','street','summer','princess','idol'],Serious:['mature','school','elegant','cool','winter']};
function gkcCut(p){const d=p.dr&&p.dr.t!='none';return d?'d:'+p.dr.t:p.top.t+'+'+p.bottom.t+(p.outer&&p.outer.t!='none'?'+'+p.outer.t:'')}
const gkcHue=h=>{const[r,g,b]=gkpRgb(h),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;if(d<.1)return M>.8?'w':M<.3?'k':'n';const H=(M==r?((g-b)/d+6)%6:M==g?(b-r)/d+2:(r-g)/d+4)*60;return String(Math.floor(((H+15)%360)/30))};
const gkcMain=p=>p.dr&&p.dr.t!='none'?p.dr.c1:p.top.c1;
function gkcOutfit(m,X,old){const man=m.gender=='m',T=CZO_T.filter(t=>!man||GKC_MEN[t.k]),use={};T.forEach(t=>use[t.k]=(X.sty[t.k]||0)*2+(old.has('s:'+t.k)?1.500:0)-((GKC_TASTE[m.pers]||[]).includes(t.k)?1:0)+Math.random()*1.200);
 const L=T.slice().sort((a,b)=>use[a.k]-use[b.k]);let best=null;
 for(let i=0;i<46;i++){const t=L[Math.min(L.length-1,Math.floor(i/6))];let p;try{p=czoBuild(t)}catch(e){continue}
  if(man){p.dr={t:'none'};if(!p.top||p.top.t=='none'||['tube','haltop','offshoulder','bardot','cami','asymtop','oneshtop','sweettop','stagebod','perftop','unitop','knotcrop','crop','croptee','crophoodie','teeknot','peasant','smockblouse','blouse'].includes(p.top.t))p.top={...(p.top||{}),t:gkcR(['shirt','tee','shirt','sweatshirt']),v:0};const b=p.bottom&&p.bottom.c1?p.bottom:czPiece('pants',gkcR(['#27304f','#2f2c3a','#efe3cf','#5b7aa8']),p.top.c1,p.top.c2,{});p.bottom={...b,t:gkcR(GKC_TRS),v:0,pat:'solid'};
   ['hd','bk','sdet','shair','nck','slace','trim'].forEach(k=>delete p[k]);if(p.sleeve&&['puff','lpuff','flutter','osl'].includes(p.sleeve.t))p.sleeve={t:'none'};if(p.collar&&!['shirtc','high','vneck','round'].includes(p.collar.t))p.collar={t:'none'};if(p.legs)p.legs={t:'none'};if(p.shoes&&!['sneakers','loafers','boots','ankle'].includes(p.shoes.t))p.shoes={...p.shoes,t:gkcR(['sneakers','loafers','ankle']),v:0};if(p.a){['hbow','clip','headband','choker','necklace'].forEach(k=>delete p.a[k])}}
  try{p=cz3Resolve(p)||p}catch(e){}delete p._sty;let bad=0;if(!man)try{bad=czoQC(p,t)}catch(e){}if(bad&&bad!='repeat')continue;
  const cut=gkcCut(p),hue=gkcHue(gkcMain(p)||'#ffffff'),n=(X.cut[cut]||0)*3+(X.cuth[cut+hue]||0)*9+(old.has('c:'+cut)?4:0)+(X.hue[hue]||0)*.05+Math.floor(i/6)*.3;if(!best||n<best.n)best={n,p,k:t.k,cut,hue};if(n<.9)break}
 if(!best){const p=czRandom();best={p,k:'idol',cut:gkcCut(p),hue:'w'}}
 X.sty[best.k]=(X.sty[best.k]||0)+1;X.cut[best.cut]=(X.cut[best.cut]||0)+1;X.cuth[best.cut+best.hue]=1;X.hue[best.hue]=(X.hue[best.hue]||0)+1;return best}
// ---- colours of a picture: a base, b deep base, c second, d strong accent, w light, k dark -------------------------------------------------------------------
const GKC_PAL={
 pastel:h=>({a:gkpH(h,gkcJ(55,80),86),b:gkpH(h+gkcR([0,20,-25]),55,76),c:gkpH(h+gkcR([30,-35,60,180]),65,80),d:gkpH(h+gkcR([0,150,-30,40]),62,52),w:'#ffffff',k:gkpH(h,34,20)}),
 vivid:h=>({a:gkpH(h,gkcJ(76,92),gkcJ(56,64)),b:gkpH(h,70,44),c:gkpH(h+gkcR([35,-40,160,200]),85,68),d:gkpH(h+gkcR([180,150,210]),78,42),w:'#ffffff',k:gkpH(h,45,12)}),
 dark:h=>({a:gkpH(h,gkcJ(25,50),32),b:gkpH(h,40,15),c:gkpH(h+gkcR([30,-40,180]),48,44),d:gkpH(h+gkcR([20,-20,160]),68,48),w:gkpH(h,40,93),k:gkpH(h,45,8)}),
 cream:h=>({a:'#f1e8da',b:'#d8c8b2',c:gkpH(h,32,78),d:gkpH(h,48,40),w:'#fffdf8',k:'#33291f'}),
 grey:h=>({a:gkpH(h,8,gkcJ(74,88)),b:gkpH(h,8,58),c:gkpH(h,10,90),d:gkpH(h,gkcJ(50,80),42),w:'#ffffff',k:'#1d1b22'}),
 duo:h=>{const q=gkcR([[0,200],[330,190],[210,45],[265,55],[150,330],[20,220]]);return{a:gkpH(q[0],70,60),b:gkpH(q[0],66,40),c:gkpH(q[1],72,66),d:gkpH(q[1],70,36),w:'#fffaf0',k:gkpH(q[0],50,14)}},
 dusk:h=>({a:gkpH(h,60,70),b:gkpH(h+60,50,40),c:gkpH(h+30,75,76),d:gkpH(h+80,55,36),w:'#fff3e6',k:gkpH(h+70,45,13)}),
 jewel:h=>({a:gkpH(h,58,40),b:gkpH(h,62,24),c:gkpH(h+gkcR([40,-40]),54,52),d:gkpH(h+gkcR([0,30]),66,34),w:'#fbf1dc',k:gkpH(h,55,9)})};
// which decoration / light goes with which mood; everything else is free
const GKC_DECO={pastel:['petal','rose','flower','bubble','heart','bow','feather','butterfly','twinkle','berry','note','balloon'],vivid:['star','confetti','heart','geo','bolt','balloon','paint','note','flower','berry'],dark:['twinkle','feather','rose','butterfly','streak','firework','snow','petal'],cream:['leaf','flower','petal','feather','rose','berry'],grey:['geo','streak','twinkle','feather','paint'],duo:['geo','confetti','star','bolt','paint','streak','note'],dusk:['petal','leaf','twinkle','butterfly','firework','bubble'],jewel:['rose','twinkle','feather','butterfly','confetti','firework']};
const GKC_BGD=['drape','city','grid','smoke','beams','space','gobo','bokeh','folding','waves'],GKC_ALLBG=Object.keys(GKPB);
// shared library: places that work behind a portrait, and the graphic covers
let GKC_LOC=null;function gkcLocs(){if(GKC_LOC)return GKC_LOC;const no=/hospital|darkforest|hauntball|underground|subway|digital|hologram|railcross/;const L=BGLIB.list.filter(d=>d.kind=='loc'&&!no.test(d.id)).map(d=>d.id),G=BGLIB.list.filter(d=>d.kind!='loc'&&/^(ng|jk):/.test(d.id)&&!/typo|magazine|election|graduation|anniversary|newspaper|tokyomag|diploma|farewell|postcard|tarot|blueprint|swiss|cameo|filmstrip|film|polaroid|scrap|collage/.test(d.id)).map(d=>d.id);return GKC_LOC={L,G}}
const GKC_NY={solo:['bot','bot2','tilt','arc','vr','vl','side','cen','top'],photo:['bot','bot2','side'],photos:['bot','tilt','bot2'],bubbles:['bot','bot2','tilt','arc'],echo:['bot','bot2','tilt','vr','side'],pop:['bot','tilt','bot2'],panel:['bot','bot2','tilt','arc','vr','vl'],shade:['bot','bot2','side','vr','vl'],mirror:['bot','bot2','tilt'],strips:['bot','arc'],window:['bot','bot2','cen','arc'],petals:['bot','vr','vl','bot2','cen']};
const GKC_FR={echo:['waist','knee','bust'],pop:['bust','waist','knee'],photos:['bust','waist','low'],bubbles:['bust','waist','low'],strips:['bust','close','waist'],photo:['bust','close','waist','low']};
const GKC_EXP={Genki:['smile','smile','base','wow'],Cool:['cool','cool','base'],Shy:['shy','shy','smile'],Elegant:['smile','cool','shy'],Airhead:['smile','wow','shy','base'],Serious:['cool','base','smile']};
const GKC_NOEX=new Set([6,9,26,27,30,31,32,35,37,38,40,41,42,43,51,52,57,58]);
function gkcEx(m,use,any){const g=any||Math.random()<.3?null:gkcR(GKC_EXP[m.pers]||['smile','cool','shy']),L=Object.keys(EXS).map(Number).filter(i=>i<64&&!GKC_NOEX.has(i)&&!((i==47||i==62)&&(m.age||0)<18)&&(!g?!['sad','mad'].includes(EXS_GRP[i]):EXS_GRP[i]==g));return gkcLeast(L.length?L:[2,13,14,21],use)}
let GKC_KP=null;const gkcKeyPoses=()=>GKC_KP=GKC_KP||{full:Object.values(PSX).filter(p=>['stand','soft','move','sit'].includes(p.cat)&&!p.mic&&![145,149,153,150,144,175,114,115,140].includes(p.id)).map(p=>p.id),up:Object.values(PSX).filter(p=>p.cat=='jacket'||['soft','stand'].includes(p.cat)&&!p.mic&&p.id!=175).map(p=>p.id)};
function gkcPose(fr,use){const full=fr=='full'||fr=='knee',K=gkcKeyPoses(),t=Math.round(gkcJ(-9,9)),C=[];for(let i=0;i<9;i++){const q=Math.random();let s;
  if(q<(full?.62:.34))s={k:gkcR(full?K.full:K.up)};else if(q<.62)s={a:gkcR(Object.keys(GKPA_TWO).filter(k=>!['desk','hold','write','sip'].includes(k)))};else s={u:gkcR(Object.keys(GKPA_UP)),w:gkcR(Object.keys(GKPA_LO))};
  if(s.k==null){if(Math.random()<.5)s.m=1;if(Math.random()<.35)s.n=gkcR([-.5,.5,-.3,.3]);if(full)s.l=Math.floor(Math.random()*6)}C.push(s)}
 const k=s=>s.k!=null?'k'+s.k:s.a||s.u+'/'+s.w,s=gkcLeast(C,use,x=>k(x));return{...s,t:s.k!=null?Math.round(t/2):t,_:k(s)}}
// ---- poster concept --------------------------------------------------------------------------------------------------------------------------
function gkcPoster(m,X,out){const md=gkcLeast(gkcShuf(Object.keys(GKC_PAL)),X.md),h=Math.round(gkcLeast(gkcShuf([0,1,2,3,4,5,6,7,8,9,10,11]),X.ph)*30+gkcJ(-12,12)),P=GKC_PAL[md]((h+360)%360),dark=md=='dark'||md=='jewel',L=gkcLocs();
 const q=Math.random();let b;if(q<.52){const A=GKC_ALLBG.filter(k=>dark?GKC_BGD.includes(k)||Math.random()<.4:!['smoke','space','beams'].includes(k));b={k:'g',id:gkcLeast(A,X.bg)}}
 else if(q<.86){const id=gkcLeast(L.L,X.bg),d=BGLIB.by[id];b={k:'l',id,v:Math.floor(Math.random()*d.vars.length),z:+gkcJ(1,1.600).toFixed(2),x:Math.round(gkcJ(-160,160))};if(d.tods)b.td=gkcR(d.tods);if(d.lts)b.lt=gkcR(d.lts);const z=Math.random();if(z<.5)b.bl=gkcR([2,4,7]);if(Math.random()<.3)b.w=.22}
 else{const id=gkcLeast(L.G,X.bg),d=BGLIB.by[id];b={k:'l',id,v:Math.floor(Math.random()*d.vars.length)};if(Math.random()<.4)b.w=.25}
 const cp=gkcLeast(gkcShuf(['solo','solo',...Object.keys(GKPC)]),X.cp),fr=gkcLeast(gkcShuf(GKC_FR[cp]||Object.keys(GKPF)),X.fr),ny=gkcLeast(gkcShuf(GKC_NY[cp]||['bot']),X.ny),mi=Math.random()<.5?1:0,c={md,P,b,cp,fr,m:mi,sd:Math.floor(Math.random()*1e6)};
 c.po=gkcPose(fr,X.po);c.ex=gkcEx(m,X.ex);if(['photo','photos','bubbles','echo','pop','mirror','strips'].includes(cp)){c.pa=[0,1,2].map(()=>{const s=gkcPose('bust',{});delete s._;return s});c.ea=[0,1,2].map(()=>gkcEx(m,{},1))}
 c.lt=gkcLeast(gkcShuf(Object.keys(GKPL).filter(k=>!(cp=='window'&&k=='cast')&&!(dark&&(k=='cast'||k=='moon')))),X.lt);c.tr=gkcLeast(gkcShuf(['none','none','none',...Object.keys(GKPT)]),X.tr,k=>k);if(cp=='pop'&&['duo','mono','sepia'].includes(c.tr))c.tr='none';if(c.tr=='none')X.trn=1;
 if(Math.random()<.78){c.dk=gkcLeast(gkcShuf(GKC_DECO[md]),X.dk);c.dp=gkcR(Object.keys(GKPD_PL));c.dn=Math.round(gkcJ(10,34));c.ds=+gkcJ(.8,1.700).toFixed(2)}
 if(Math.random()<.5)c.ov=gkcLeast(gkcShuf(Object.keys(GKPO)),X.ov);
 c.ny=ny;c.ns=gkcLeast(gkcShuf(Object.keys(GKPN)),X.ns);c.x=Math.round(ny=='vr'?gkcJ(-90,-60):ny=='vl'?gkcJ(60,90):ny=='side'?(mi?gkcJ(40,80):gkcJ(-80,-40)):cp=='photo'||cp=='bubbles'||cp=='photos'?(mi?gkcJ(60,100):gkcJ(-100,-60)):gkcJ(-45,45));c.r=Math.random()<.5?0:Math.round(gkcJ(-8,8));if(fr=='full')c.r=Math.round(c.r/2);
 c.k=[b.id+'.'+(b.v||0),cp,fr,c.po._,md+Math.floor(((h+360)%360)/30),c.tr,c.dk||'-',ny+'.'+c.ns,out.k,out.cut,c.lt,c.ex];delete c.po._;return c}
// 0 = nothing in common, 1 = the same picture. key order: see c.k above
const GKC_W=[.2,.13,.09,.16,.1,.06,.06,.06,.06,.16,.03,.05];
const gkcSimP=(a,b)=>{let s=0;for(let i=0;i<GKC_W.length;i++)if(a[i]===b[i]&&!(i==5&&a[i]=='none')&&!(i==6&&a[i]=='-'))s+=GKC_W[i];if(a[0]===b[0])s+=.15;if(a[9]===b[9])s+=.12;return s};
// ---- facts a member can talk about --------------------------------------------------------------------------------------------------------------
const GKC_HOB={baking:['baking','อบขนม','cake'],anime:['anime','อนิเมะ','book'],fashion:['fashion','แฟชั่น','sketch'],photography:['photography','ถ่ายรูป','camera'],games:['games','เล่นเกม','pad'],'cafés':['cafés','คาเฟ่','cup'],karaoke:['karaoke','คาราโอเกะ','toymic'],reading:['reading','อ่านหนังสือ','book'],travel:['travel','ท่องเที่ยว','camera'],cooking:['cooking','ทำอาหาร','onigiri'],manga:['manga','มังงะ','book'],skincare:['skincare','สกินแคร์','jar'],'music production':['making music','ทำเพลง','pad'],sports:['sports','กีฬา','ball'],drawing:['drawing','วาดรูป','sketch']};
function gkcFacts(m,e){const R=(m.geRec||[]).filter(h=>h.eid!=e.id||h.name!=e.name).sort((a,b)=>(a.ed||0)-(b.ed||0)),l=R.at(-1),rk=R.filter(r=>r.rank),o=(e.ap&&e.ap.c||{})[m.id]||{},n=geaCount(m,e.id),d=Math.max(0,S.day-(m.joined||0)),W=m.wel||{},H=gkcR((m.rp&&m.rp.hob)||['karaoke']),sk=m.skl||{},top=Object.entries({da:sk.da||0,vo:sk.vo||0,va:sk.va||0}).sort((a,b)=>b[1]-a[1])[0][0];
 const F={n,l,rk:l&&l.rank||0,b:rk.length?Math.min(...rk.map(r=>r.rank)):0,prev:R.at(-2)?R.at(-2).rank||999:null,one:rk.some(r=>r.rank==1),fc:!!o.r,mh:W.mh??70,loy:m.loy??50,d,H:GKC_HOB[H]?H:'karaoke',sk:top,sen:(m.senRec&&m.senRec.sel)||0,cen:(m.senRec&&m.senRec.cen)||0,gen:m.gen||1,pop:X0(m)};
 const P=relOf(m.id).map(r=>[r.a==m.id?r.b:r.a,(r.x||[0,0])[0]+(r.x||[0,0])[1]]).filter(z=>z[1]>70).sort((a,b)=>b[1]-a[1]).slice(0,4).map(z=>get(z[0])).filter(z=>z&&z.status!='graduated');F.f=P.length?gkcR(P).id:null;return F;
 function X0(z){return z.pop||0}}
const gkcFirst=s=>{const a=String(s).trim().split(/\s+/);return gkpCJK(s)||a.length<2?s:a[0]};
// what is true for her now, strongest first
function gkcTopics(m,F,X){const L=[];const p=(k,w)=>L.push([k,w*gkcJ(.6,1.400)]);if(F.fc)p('forced',6);if(F.n==0)p('first',5);else if(!F.b&&F.l)p('unrank',5);if(F.l&&F.rk&&F.prev!=null&&F.prev<F.rk)p('fell',5);if(F.l&&F.rk&&(F.prev==null||F.prev>F.rk))p('rose',4);if(F.one)p('one',5);else if(F.b&&F.b<=16)p('top',3.500);
 if(F.pop<=X.lo)p('lowpop',2.600);if(F.pop>=X.hi)p('bigpop',2.200);if(F.mh<50||F.mh<66&&m.pers=='Shy')p('anx',3);if(F.loy>=80)p('loyal',1.400);if(F.d>=1095)p('vet',2);if(F.d<270)p('newb',2.800);if(F.cen)p('center',2.400);if(!F.sen)p('nosen',2);else p('sen',1.300);if(F.f)p('friend',2);
 p({da:'dance',vo:'sing',va:'talk'}[F.sk],1.700);p('fans',1.500);p('team',1.400);p('single',1);p('dream',1.500);return L.sort((a,b)=>b[1]-a[1]).map(z=>z[0])}
function gkcAim(m,F,X){const G=(m.gt&&m.gt.z&&m.gt.z.a)||.9,c=(F.pop-X.lo)/Math.max(1,X.hi-X.lo)*50+(G-.9)*70+(m.pers=='Cool'||m.pers=='Genki'?10:m.pers=='Shy'?-16:0)+(F.b&&F.b<=7?26:F.b&&F.b<=16?10:0)+gkcJ(-16,16)-(F.fc?22:0);return c>56?'hi1':c>20?'mid':'low'}
// ---- video concept: set, desk, things on it, approach, lines, camera -----------------------------------------------------------------------------------------
const GKC_SETS=['white','paper','curtain','panel','shelf','window','flowers','stage','brick','wood','lights','stripe'],GKC_TAB=['cloth','wood','school','lectern','glass','round'],GKC_SIGN=['panel','banner','led','board','card'],GKC_MIC=['stand','boom','retro','duo'],GKC_OBJ=['jug','flowers','plush','books','candle','clock','fan','cards','daruma','frame','plant','tea'];
const GKC_IN=/^(cl:(classroom|corridor|studio|hall|garden|park|beach|rooftop)|mx:(library|musicroom|artroom|cafeteria|auditorium|sakurapark|flowergarden|jpgarden|tatami|teahouse|cafe|apartment|bedroom|living|restaurant|bakery|flowershop|bookstore|hotellobby|ballroom|gallery|museum|theaterstage|tvstudio|radio|recording|photostudio|aquarium|planetarium|chapel|observatory|pasteldream|sweetwonder|magicgarden|starrysky|cloudworld|candyhouse|dollhouse|marblehall|goldpalace|hotelsuite|royalgarden|retro80|diner|vintagecafe|recordshop|gothlib|popart|geometric|toyroom|instruroom|sakuragarden|springhouse|xmasliving|autumngarden|dancestudio|cyclorama|meadow|lake|nightsky|matsuri|engawa|jphouse|ryokan))$/;
let GKC_ENV=null;const gkcEnvs=()=>GKC_ENV=GKC_ENV||gkcLocs().L.filter(i=>GKC_IN.test(i));
function gkcVideo(m,e,X,old){const F=gkcFacts(m,e),pi=['Genki','Cool','Shy','Elegant','Airhead','Serious'].indexOf(m.pers),sc={};
 for(const k in GKCA){const A=GKCA[k];sc[k]=(X.app[k]||0)*1.600-((A.w[pi<0?0:pi])*.75)-(A.sk&&A.sk==F.sk?1:0)+(old.has('a:'+k)?6:0)+(F.fc&&['hide','stare','tongue','train','news','quiz'].includes(k)?3:0)+(F.mh<50&&['honest','letter'].includes(k)?-2:0)+(A.w[pi]==0?4:0)+Math.random()*1.800}
 const ap=Object.keys(GKCA).sort((a,b)=>sc[a]-sc[b])[0],A=GKCA[ap],plan=gkcLeast(gkcShuf(A.b.map((b,i)=>i)),X.pl,i=>ap+i),T=gkcTopics(m,F,X),aim=gkcAim(m,F,X),bt=[],done=new Set(),ln=X.ln;let ti=0;
 // the strongest facts first, one weaker topic mixed in so that two rookies do not tell the same story
 const own=T.slice(0,2).concat(gkcShuf(T.slice(2,8)));
 const line=(pool,o)=>{const L=GKCL[pool];let best=null;L.forEach((l,i)=>{const k=pool+'.'+i;if(done.has(k))return;if(!F.f&&/\{f\}/.test(l[0]))return;if(k=='mid.1'&&!F.l)return;const n=(ln[k]||0)*3+(old.has('l:'+k)?5:0)+Math.random()*2;if(!best||n<best.n)best={n,k}});if(!best)return;done.add(best.k);bt.push([best.k])};
 A.b[plan].forEach(b=>{if(b=='*'){const k=own[ti++];if(k)line(k)}else if(b=='#')line(aim);else line(b)});
 // camera: no cut repeats the last one; quiet people get longer, closer shots
 const calm=['Shy','Elegant','Serious'].includes(m.pers),pool=ap=='plain'?[1,0,2,1]:['whisper','honest','letter'].includes(ap)?[2,1,6,3,2]:['move','train','hide'].includes(ap)?[0,1,5,3,4,0]:[0,1,2,3,4,5,1];let last=-1;
 bt.forEach((b,i)=>{let s;do{s=gkcR(pool)}while(s==last&&pool.some(z=>z!=last));if(i&&calm&&Math.random()<.3)s=last;if(/^(duck|move2|train1)/.test(b[0]))s=gkcR([0,5]);last=s;b.push(s,Math.random()<.5?1:0)});
 const loc=Math.random()<.5,en=loc?{k:'l',id:gkcLeast(gkcEnvs(),X.en)}:{k:'s',id:gkcLeast(GKC_SETS,X.en,k=>k)};if(loc){const d=BGLIB.by[en.id];en.v=Math.floor(Math.random()*d.vars.length);if(d.tods)en.td=gkcR(d.tods.filter(t=>!/night|n$/.test(t)).concat(d.tods[0]));en.x=Math.round(gkcJ(-60,60))}else en.h=Math.round(gkcJ(0,359));
 const ob=gkcShuf(GKC_OBJ).sort((a,b)=>(X.ob[a]||0)-(X.ob[b]||0)).slice(0,gkcR([1,2,2,3]));if(ap=='drink'&&!ob.includes('jug'))ob[0]='jug';
 const v={en,tb:gkcLeast(GKC_TAB,X.tb),sg:gkcLeast(GKC_SIGN,X.sg),mc:gkcLeast(GKC_MIC,X.mc),ob,ap,pl:plan,bt,h:Math.round(gkcJ(0,359)),pi:+gkcJ(.86,1.240).toFixed(2),sp:+(({Genki:1.140,Airhead:.94,Shy:.9,Elegant:.92,Cool:.98,Serious:1}[m.pers]||1)*gkcJ(.95,1.060)).toFixed(2),mu:gkcR([0,1,2,3,4,5]),sd:Math.floor(Math.random()*1e6),
  f:{rk:F.rk,b:F.b,n:F.n,f:F.f,d:F.d,H:F.H,g:F.gen,fn:F.f!=null?gkcFirst(geaNm(get(F.f))):''}};if(A.pr)v.pr={1:gkcR(['plush','book','charm','camera','ball','frame','shoe','flower']),2:GKC_HOB[F.H][2],3:'paper',4:gkcR(['plush','cat','penguin']),5:'cup'}[A.pr];if(ap=='draw')v.pr='sketch';
 v.k=[en.id+(en.h!=null?'.'+Math.floor(en.h/60):'.'+en.v),ap+'.'+plan,v.tb+v.sg,ob[0],bt.slice(0,5).map(b=>b[1]).join(''),bt.map(b=>b[0])];return v}
function gkcSimV(a,b){let s=0;if(a[0]===b[0])s+=.3;else if(a[0].split('.')[0]==b[0].split('.')[0]&&!a[0].includes(':'))s+=.1;if(a[1]===b[1])s+=.22;else if(a[1].split('.')[0]==b[1].split('.')[0])s+=.14;if(a[2]===b[2])s+=.1;if(a[3]===b[3])s+=.05;if(a[4]===b[4])s+=.08;const B=new Set(b[5]),n=a[5].filter(x=>B.has(x)).length;s+=.5*n/Math.max(4,Math.min(a[5].length,b[5].length));if(a[5][0]==b[5][0]&&a[5][1]==b[5][1])s+=.3;if(a[5].at(-1)==b[5].at(-1)&&a[5].at(-2)==b[5].at(-2))s+=.3;return s}
// ---- making the campaign of an election ----------------------------------------------------------------------------------------------------------------
const gkcReady=e=>!!e&&(e.ap&&e.ap.st=='closed'||['voting','closed','scheduled','ceremony'].includes(e.st)),gkcHas=e=>!!(e&&e.cm&&e.cm.c&&Object.keys(e.cm.c).length);
const gkcKeys=(z)=>({p:z.p.k,v:z.v.k});
function gkcOld(id,e){const s=new Set();try{const L=geS().list.filter(z=>z!==e&&z.cm).slice(-GKC_KEEP-2);L.forEach(z=>{const r=z.cm.c&&z.cm.c[id]?gkcKeys(z.cm.c[id]):(z.cm.k||{})[id];if(!r)return;const p=r.p,v=r.v;s.add('s:'+p[8]);s.add('c:'+p[9]);s.add('b:'+p[0].split('.')[0]);s.add('o:'+p[1]);s.add('p:'+p[3]);s.add('a:'+v[1].split('.')[0]);s.add('e:'+v[0].split('.')[0]);v[5].forEach(l=>s.add('l:'+l))})}catch(x){}return s}
function gkcMake(e){if(!gkcReady(e))return 0;const C=e.cm=e.cm||{v:1,d:S.day,c:{}};if(!C.c)return 0;const ids=(e.parts||[]).filter(id=>!C.c[id]&&get(id));if(!ids.length)return 0;
 const P=ids.map(get).map(m=>m.pop||0).sort((a,b)=>a-b),X={lo:P[Math.floor(P.length*.25)]||0,hi:P[Math.floor(P.length*.82)]||99};['sty','cut','cuth','hue','md','ph','bg','cp','fr','ny','po','ex','lt','tr','dk','ov','ns','app','pl','en','tb','sg','mc','ob','ln'].forEach(k=>X[k]={});
 const inc=(k,v)=>{X[k][v]=(X[k][v]||0)+1},noteP=c=>{const k=c.k;inc('bg',c.b.id);inc('cp',c.cp);inc('fr',c.fr);inc('po',k[3]);inc('md',c.md);inc('ph',+k[4].replace(/\D/g,''));if(c.tr!='none')inc('tr',c.tr);else X.tr.none=Math.min(1e9,(X.tr.none||0)+.2);if(c.dk)inc('dk',c.dk);if(c.ov)inc('ov',c.ov);inc('ny',c.ny);inc('ns',c.ns);inc('lt',c.lt);inc('ex',c.ex)},noteV=v=>{inc('en',v.en.id);inc('app',v.ap);inc('pl',v.ap+v.pl);inc('tb',v.tb);inc('sg',v.sg);inc('mc',v.mc);v.ob.forEach(o=>inc('ob',o));v.bt.forEach(b=>inc('ln',b[0]))};
 const DP=[],DV=[];Object.values(C.c).forEach(z=>{noteP(z.p);noteV(z.v);DP.push(z.p.k);DV.push(z.v.k);inc('sty',z.p.k[8]);inc('cut',z.p.k[9])});let redo=0;
 gkcShuf(ids).forEach(id=>{const m=get(id);try{const old=gkcOld(id,e),o=gkcOutfit(m,X,old);let p=null,pb=9,v=null,vb=9;
   for(let i=0;i<26;i++){const q=gkcPoster(m,X,o),k=q.k;let s=0;DP.forEach(d=>{const z=gkcSimP(k,d);if(z>s)s=z});if(old.has('b:'+k[0].split('.')[0]))s+=.35;if(old.has('o:'+k[1]))s+=.15;if(old.has('p:'+k[3]))s+=.2;if(s<pb){pb=s;p=q}if(s<.36)break;redo++}
   for(let i=0;i<26;i++){const q=gkcVideo(m,e,X,old);let s=0;DV.forEach(d=>{const z=gkcSimV(q.k,d);if(z>s)s=z});if(old.has('e:'+q.k[0].split('.')[0]))s+=.3;if(s<vb){vb=s;v=q}if(s<.36)break;redo++}
   noteP(p);noteV(v);DP.push(p.k);DV.push(v.k);const t=teamOf(m);C.c[id]={nm:geaNm(m),tm:`${gsName()} ${t?t.name:TL()}`.trim(),a:JSON.parse(JSON.stringify(ap(m))),o:gkcPack(o.p),p,v}}catch(x){console.error('campaign',id,x)}});
 if(e.ap)C.es=e.ap.es;C.redo=redo;gkcTrim();return ids.length}
// older elections keep the keys only
function gkcTrim(){const L=geS().list.filter(z=>z.cm&&z.cm.c);L.slice(0,-GKC_KEEP).forEach(z=>{if(z.st!='done')return;const k={};for(const id in z.cm.c)k[id]=gkcKeys(z.cm.c[id]);z.cm={v:1,k}})}
function gkcAuto(){(S.groups||[]).forEach(g=>{if(!g||g.dis)return;const G=gsCtx(g.id,'ge'),L=G&&G.list;if(!L||!L.some(e=>gkcReady(e)&&(e.parts||[]).some(id=>!(e.cm&&(e.cm.k||e.cm.c&&e.cm.c[id])))))return;gsWith(g.id,()=>{try{geS().list.forEach(e=>{if(gkcReady(e))gkcMake(e)})}catch(x){console.error('campaign',x)}})})}
{const f=geaClose;geaClose=function(e){const r=f.apply(this,arguments);try{if(r)gkcMake(e)}catch(x){console.error('campaign',x)}return r}}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{gkcAuto()}catch(x){console.error('campaign',x)}return r}}
// title of the event in the pattern "AKB48 18th SINGLE SENBATSU GENERAL ELECTION"
const gkcHead=e=>{const n=(e.cm&&e.cm.es)||(e.ap&&e.ap.es);return{g:gsName(),s:n?`${ordN(n)} SINGLE`:'',t:'SENBATSU GENERAL ELECTION'}},gkcHeadT=e=>{const h=gkcHead(e);return`${h.g} ${h.s?h.s+' ':''}${h.t}`},gkcCol=()=>{const g=grp(gsAg());return g&&/^#[0-9a-f]{6}$/i.test(g.color||'')?g.color:'#7a6ad8'};
// one line of a video in the language of the game
function gkcLine(e,id,b,en){const z=e.cm.c[id],v=z.v,F=v.f,m=get(+id)||(S.alumni||[]).find(x=>x.id==id),[k,i]=b.split('.'),l=(GKCL[k]||[])[+i];if(!l)return'';const th=!en&&geaT(0,1),y=Math.floor(F.d/365),mo=Math.max(1,Math.floor(F.d/30)),es=e.cm.es||(e.ap&&e.ap.es),M={n:gkcFirst(z.nm),g:gsName(),t:z.tm.slice(gsName().length).trim()||gsName(),gen:F.g,f:F.fn,r:th?F.rk:ordN(F.rk),b:th?F.b:ordN(F.b||1),h:(GKC_HOB[F.H]||['karaoke','คาราโอเกะ'])[th?1:0],y:th?(y?y+' ปี':mo+' เดือน'):(y?y+(y>1?' years':' year'):mo+(mo>1?' months':' month')),c:th?F.n+' ครั้ง':F.n==1?'once':F.n+' times',s:th?(es?`ซิงเกิลที่ ${es}`:'ซิงเกิลหน้า'):(es?ordN(es)+' single':'next single')};
 let s=l[th?1:0].replace(/\{(\w+)\}/g,(a,x)=>M[x]??'');if(!th)s=s.replace(/^./,c=>c.toUpperCase());return th&&m&&m.gender=='m'?thMan(s,[M.n,M.f,M.g,M.t].filter(Boolean)):s}
