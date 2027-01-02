// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Random Outfit v3: every random outfit is put together piece by piece
// -------------------------------------------------------------------------------------
//  Random never takes, copies or recolours a ready-made costume (CZ_PRESETS): the presets are only for choosing by hand.
//  1. a style template gives the pieces that go together (women: cz-stylist.js templates + the newer pieces below; men: CZR3_MT);
//  2. one calm palette dresses the whole outfit by role (main, second, accent, neutral, metal);
//  3. the studio's wear-together rules and the quality check run on every outfit; the last combinations are not repeated.
//  "Random for every member" gives one style and one palette, a different outfit each.
//  Nothing is saved by randomising; every Random button goes through czRandom().
// =====================================================================================
const czr3P=x=>Math.random()<x,czr3R=a=>a[Math.floor(Math.random()*a.length)];
const czr3On=(p,k)=>!!(p&&p[k]&&p[k].t&&p[k].t!='none');
// ---- the stylist's templates, calmer ----------------------------------------------------------------------------------------------
const CZR3_HUE=[340,350,8,45,165,192,210,222,264,322],czr3Hue=()=>czr3R(CZR3_HUE)+czoJ(-7,7);
Object.assign(CZO_PAL,{
 pastel:()=>{const h=czr3Hue();return{m:czoHex(h,czoJ(50,76),czoJ(83,88)),s:CZO_R(['#ffffff','#fff6ee',czoHex(h,czoJ(40,60),93)]),a:czoHex(h+CZO_R([0,0,18,-18]),czoJ(48,64),czoJ(64,71)),n:CZO_R(['#ffffff','#fff8f0']),t:CZO_R(['#f3d38a','#ffffff'])}},
 bright:()=>{const h=czr3Hue();return{m:czoHex(h,czoJ(60,76),czoJ(56,64)),s:CZO_R(['#ffffff','#ffffff',czoHex(h,55,92)]),a:CZO_R([czoHex(h,60,40),czoHex(h+22,66,72),'#2b2f4c','#f3c35c']),n:'#ffffff',t:CZO_R(['#f3c35c','#ffffff'])}},
 bold:()=>{const h=CZO_R([345,355,215,228,262,285,172,330])+czoJ(-6,6);return{m:czoHex(h,czoJ(56,74),czoJ(36,46)),s:CZO_R(['#1e1a28','#ffffff',czoHex(h,34,20)]),a:CZO_R(['#ffffff','#f3c35c',czoHex(h,60,70)]),n:CZO_R(['#1e1a28','#ffffff']),t:CZO_R(['#f3c35c','#e8eaf2'])}},
 dark:()=>{const h=czr3Hue();return{m:CZO_R(['#1e1a28','#241c2c',czoHex(h,30,16)]),s:czoHex(h,24,28),a:CZO_R([czoHex(h,52,46),'#9c2340','#ffffff']),n:CZO_R(['#1e1a28','#ffffff']),t:CZO_R(['#d9dde6','#c9a24a'])}},
 mono:()=>{const h=czr3Hue(),s=czoJ(34,56);return{m:czoHex(h,s,czoJ(48,60)),s:czoHex(h,s,czoJ(82,89)),a:czoHex(h,s,czoJ(26,34)),n:'#ffffff',t:CZO_R(['#ffffff','#f3c35c'])}},
 elegant:()=>{const h=czr3Hue();return{m:czoHex(h,czoJ(28,44),czoJ(36,58)),s:CZO_R(['#efe3cf','#f6f0e6',czoHex(h,24,86)]),a:czoHex(h,czoJ(26,38),czoJ(24,32)),n:CZO_R(['#f6f0e6','#2b2436']),t:CZO_R(['#d8b468','#e8eaf2'])}},
 winter:()=>{const h=czr3Hue();return{m:CZO_R([czoHex(h,czoJ(28,44),czoJ(28,38)),'#f4ece0','#ffffff']),s:czoHex(h,czoJ(26,40),czoJ(74,84)),a:CZO_R(['#a8283f','#2f5f4b','#ffffff',czoHex(h,44,42)]),n:CZO_R(['#2b2436','#ffffff']),t:'#e8eaf2'}}});
// hats as wide as the shoulders, whole-head flowers and pool-party extras hide the face; wide trousers hide the shoes
CZO_T.forEach(T=>{const no=new Set(['bucket','newsboy','beachhat','strawsun','floralcrown','rose','florband','royalplate','streamers','catears','asymcluster','lacehveil','lemonclip','corsage','boater','ftshade','ftfrill','ftstarc','fwhat','gthead1','gthead2','gthead3','mkwide']),odd=new Set(['ftstarb','ftheartb','ftbowb']);
 T.x=(T.x||[]).map(([k,L,pr])=>[k,L.filter(t=>!no.has(t)),pr]).filter(x=>x[1].length);T.sh=(T.sh||[]).filter(t=>!odd.has(t));if(T.ou)T.ou=T.ou.filter(t=>t!='fwcoat');if(T.b)T.b=T.b.filter(t=>!['wide','baggy','flareleg'].includes(t));
 T.w={idol:4,idold:3,cute:3,stage:3,school:2,street:1,casual:.5,summer:.7,winter:.8,mature:.6,gothic:.6,sporty:.5,cool:1,elegant:1,romantic:1.5,princess:.8}[T.k]??T.w});
// newer pieces of the library that can be worn with anything (single pieces, not their collections)
{const ADD={idol:{t:['paShirt','ysShirt','prShirt','nsShr','gbBlouse','acBls','tnTop'],b:['paSkirt','ysPld','prSkt','smMini','jsPlt','hiSkt','gbSkirt','bcLin'],sh:['s6rbBoot','s6h2gb','s6sc1','s6hiLof'],ou:['paBlazer','ysVst']},
 cute:{t:['gbBlouse','tnTop','rbSquare','acBls'],b:['gbSkirt','tnSkirt','nsSkt','s5petal','rbPuff'],sh:['s6sc1','s6a71','s6hiLof'],ou:['ysCard']},
 stage:{t:['smCami','rbTube','aiTop','rbVest','gkTop','h2rom','hiJkt'],b:['rbWrap','aiSkt','snYoke','bcZig','bcGor','prSkt','h2wsk'],sh:['s6jsB1','s6saBt','s6snBt','s6h2bs','s6jdBt','s6o4pg']},
 cool:{t:['gkTop','bcJer','rbVest','jsCam'],b:['smShort','jsPlt'],sh:['s6h2bs','s6o4gb','s6jdBt']},
 street:{t:['bcJer','smTie','jsCam'],b:['smShort','jsPlt','smMini'],sh:['s5high','s5low']},
 school:{t:['paShirt','ysShirt'],b:['ysPld','paSkirt','jsPlt'],sh:['s6hiLof'],ou:['paBlazer','ysVst','ysCard']},
 romantic:{t:['dkShr','aiTop','gbBlouse'],b:['s5petal','tnSkirt','ppskirt'],sh:['s6aiPmp','s6a71']},
 summer:{t:['smCami','rbTube','smTie','jsCam'],b:['smMini','rbWrap','smShort'],sh:['s6a71','s5low']}};
 CZO_T.forEach(T=>{const A=ADD[T.k];if(A)for(const k in A)T[k]=[...new Set([...(T[k]||[]),...A[k]])]})}
// ---- men: shirts, jackets and trousers ----------------------------------------------------------------------------------------------
Object.assign(CZO_PAL,{
 boystage:()=>{const h=CZO_R([345,355,215,225,235,262,160,200])+czoJ(-6,6),c=czoHex(h,czoJ(34,56),czoJ(26,38));return{m:CZO_R([c,c,'#1f2030','#f4f1ea']),s:CZO_R(['#1f2030','#23202c',c,'#f1efe9']),a:CZO_R([czoHex(h,46,46),'#a8283f','#d8b468','#2b3357']),n:CZO_R(['#ffffff','#ffffff','#f4ece0','#1e1a28']),t:CZO_R(['#d8b468','#e8eaf2'])}},
 boycasual:()=>{const h=CZO_R([10,35,150,200,212,222,262,345])+czoJ(-6,6);return{m:CZO_R([czoHex(h,czoJ(26,44),czoJ(44,62)),'#2b2f4c','#3a3340','#e9dccb']),s:CZO_R(['#3f5677','#2f2c3a','#8a7058','#e6dfd2','#1e1a28']),a:CZO_R([czoHex(h,40,42),'#a8283f','#2f5f4b','#d8b468']),n:CZO_R(['#ffffff','#f4ece0','#1e1a28']),t:CZO_R(['#e8eaf2','#d8b468'])}}});
const CZR3_MT=[
 {k:'mstage',w:4,pal:['boystage'],t:['shirt','k2shirt','blouse'],b:['trousers','k2breech','k2culotte','pants'],sl:['long'],co:['shirtc','high'],ou:['k2royalc','cropblazer','k2embc','k2tweed','vest','k2cvest'],op:.9,lg:['none'],sh:['stageboots','k2ride','k2derby','boots'],x:[['nck',['bowtie','necktie'],.35],['orn',['brooch','medallion'],.3],['shd',['epaul'],.2]],acc:2},
 {k:'msmart',w:3,pal:['boystage','boycasual'],t:['shirt','k2shirt','k2layer'],b:['trousers','k2wide','pants'],sl:['long'],co:['shirtc','longpoint'],ou:['k2tweed','vest','jacket','k2lcoat','k2cvest','cropblazer'],op:.75,lg:['none'],sh:['k2derby','loafers','k2chel'],x:[['nck',['necktie','bowtie'],.5]],acc:1},
 {k:'mstreet',w:3,pal:['boycasual'],t:['ptee','pteeover','pteeslim','hoodie','sweatshirt','k2ribtank'],b:['k2wide','cargo','s5baggy','pants','k2jean','joggers'],sl:['short'],co:['none'],ou:['k2bikerj','k2trackj','k2oshirt','s5vest','jacket'],op:.5,lg:['none','socks'],sh:['sneakers','k2chunky','s5lace','s5high'],x:[],acc:0},
 {k:'mschool',w:2,pal:['school'],t:['shirt'],b:['trousers'],sl:['long'],co:['shirtc'],ou:['vest','cardigan','cropblazer','k2sweatz'],op:.85,lg:['none'],sh:['loafers','k2derby'],cm:{top:'m',bottom:'s',outer:'s',collar:'m',sleeve:'m',shoes:'#2b2436'},x:[['nck',['necktie'],.9]],acc:1}
].map(T=>({pat:['solid'],pp:0,fab:['cotton'],cm:{top:'n',bottom:'s',outer:'m',collar:'n',sleeve:'n',shoes:czr3R(['#1e1a28','#2b2436'])},...T}));
CZR3_MT[2].cm={top:'n',bottom:'s',outer:'m',sleeve:'n',shoes:'#ffffff'};
// a combination that happens to be the same as a ready-made costume is thrown away
const czr3Core=p=>['top','bottom','dr','outer','shoes'].map(k=>(p[k]||{}).t||'none').join('|');let CZR3_PS=null;
function czr3IsPreset(p){if(!CZR3_PS||CZR3_PS.n!=CZ_PRESETS.length){CZR3_PS=new Set(CZ_PRESETS.map(x=>czr3Core(x[1]||{})));CZR3_PS.n=CZ_PRESETS.length}return CZR3_PS.has(czr3Core(p))}
function czr3Tpl(T0,P0,male){const pick=()=>{const L=(male?CZR3_MT:CZO_T).filter(T=>T.k!=czoLastT);let v=Math.random()*L.reduce((a,T)=>a+T.w,0);return L.find(T=>(v-=T.w)<=0)||L[0]};let best=null;
 for(let i=0;i<30;i++){const T=T0||pick(),sv=T.pal;let p;if(P0){const nm='__set';CZO_PAL[nm]=()=>({...P0});T.pal=[nm]}try{p=cz3Resolve(czoBuild(T))}finally{T.pal=sv;delete CZO_PAL.__set}
  const bad=czoQC(p,T)||(czr3IsPreset(p)?'preset':'');if(!best||!bad)best=[p,T];if(!bad)break}
 const[p,T]=best,dr=czr3On(p,'dr');czoLastT=T.k;CZO_HIST.push([T.k,dr?p.dr.t:p.top.t,dr?'':p.bottom.t].join('|'));if(CZO_HIST.length>12)CZO_HIST.shift();delete p._sty;return p}
// ---- who is it for? ----------------------------------------------------------------------------------------------------------------
const czr3Male=m=>{try{return!!m&&(mlIs(ap(m))||m.gender=='m')}catch(e){return false}};
function czr3Ctx(id){try{if(id!=null&&typeof id!='object')return czr3Male(get(id));const E=ui.czE||{};for(const q of[E.mid,E.m,E.id0])if(q!=null&&typeof q!='object'&&get(q))return czr3Male(get(q));const L=(S.members||[]).filter(m=>!m.grad);return L.length>0&&L.every(czr3Male)}catch(e){return false}}
function czr3One(male){return czr3Tpl(null,null,male)}
{const f=czRandom;czRandom=function(id){try{return czr3One(czr3Ctx(id))}catch(e){console.error('random costume',e);return f.apply(this,arguments)}}}
// every member a different outfit in one style and one palette
function czRandomSet(ids){const M=ids.filter(i=>czr3Ctx(i)),F=ids.filter(i=>!M.includes(i)),out={},used=new Set(),sig=p=>['top','bottom','dr','outer','shoes','collar','sleeve'].map(k=>(p[k]||{}).t).join('|');
 const run=(L,Ts)=>{if(!L.length)return;const T=czr3R(Ts),P=CZO_PAL[CZO_R(T.pal)]();L.forEach(id=>{let p;for(let i=0;i<8;i++){p=czr3Tpl(T,P,0);if(!used.has(sig(p)))break}used.add(sig(p));out[id]=p})};
 run(M,CZR3_MT);run(F,CZO_T.filter(t=>['idol','idold','cute','stage','romantic','school'].includes(t.k)));return out}
