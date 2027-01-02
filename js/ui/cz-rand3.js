// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Random Outfit v3: knows the whole costume library
// -------------------------------------------------------------------------------------
//  The library grew far beyond the pieces the stylist (cz-stylist.js) was written for, and newer pieces are drawn as sets. So:
//  1. most of the time it starts from a finished designer look (CZ_PRESETS) — whole collections are equally likely, however many
//     versions they have — may swap one or two pieces with a sister look of the same collection, and may turn all its colours
//     together (every colour relation the designer made stays; white, black, skin, metal and denim stay);
//  2. otherwise the stylist builds one from its templates, with calmer colours and without oversized hats;
//  3. male members get the men's looks. "Random for every member" gives one theme and one palette, a different outfit each.
//  Nothing is saved by randomising; every Random button goes through czRandom().
// =====================================================================================
const czr3P=x=>Math.random()<x,czr3R=a=>a[Math.floor(Math.random()*a.length)];
// not for a random stage outfit: practice and ceremony wear, swimwear, national dress, costumes with a prop in the hand, joke costumes, private clothes
const CZR3_NO=/^(Practice|Graduation|Honorary|Thai —|China —|Japan —|Dress —|Casual|Wedding|Toy box|Skeleton|Gothic roses|Musketeer|Summer · (One-piece|Sporty Swim|Kimono|Tropical|Resort|Beach)|Sexy|Traditional|Guitarist|Acoustic|Bassist|Drummer|Keyboardist|Lead vocal|Business|Tuxedo|White fur coat|Nageki|Vinyl Guitar|Painted leather)|Piano|Swimsuit|bunny/i;
const CZR3_MALE=/^(Shirt & trousers|Sweater & cardigan|Denim jacket|Matching group uniform|Military stage|School blazer idol|Prince costume|Prince ·|Waistcoat stage|Black & silver|White & gold elegance|Rock stage|Dance performance|Colourful pop|Three-piece|Cable-knit|Grey sweats|Tweed jacket|Blue uniform|Racer jacket|Black long coat|Crochet denim|Star denim|White stage, sheer|Red tailcoat|Pink track suit|Monochrome band [12359])/;
let CZR3_F=null;
function czr3Fams(){if(CZR3_F&&CZR3_F.n==CZ_PRESETS.length)return CZR3_F;const F={f:new Map(),m:new Map(),n:CZ_PRESETS.length};
 CZ_PRESETS.forEach((x,i)=>{const n=String(x[0]||''),d=x[1];if(!d||!d.shoes||CZR3_NO.test(n)||JSON.stringify(d).includes('"t":"mm'))return;
  const boys=/^Boys/.test((typeof CZ_PRESET_STYLE!='undefined'&&CZ_PRESET_STYLE[i])||''),male=boys||CZR3_MALE.test(n),k=n.split(' · ')[0].replace(/\s*\(.*\)$/,'').replace(/ \d+$/,'').replace(/ (AKB48|BNK48|CGM48|Single|Stage) Ver\.$/,'').replace(/ (Pink|Yellow|Blue|Purple|Dancer)$/,''),M=male?F.m:F.f;
  if(!M.has(k))M.set(k,[]);M.get(k).push(i)});return CZR3_F=F}
// ---- colour: turn the whole look ------------------------------------------------------------------------------------------------
function czr3Hsl(h){const n=parseInt(h.slice(1),16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255,X=Math.max(r,g,b),N=Math.min(r,g,b),d=X-N,l=(X+N)/2;return[d?(X==r?((g-b)/d+6)%6:X==g?(b-r)/d+2:(r-g)/d+4)*60:0,d?d/(1-Math.abs(2*l-1))*100:0,l*100]}
const CZR3_C=['c1','c2','c3','pc','dc','tc'],czr3Hex=c=>typeof c=='string'&&/^#[0-9a-f]{6}$/i.test(c);
function czr3Each(p,fn){const one=(k,o)=>{if(o&&typeof o=='object'&&o.t&&o.t!='none')fn(k,o)};Object.entries(p).forEach(([k,v])=>{if(!v||typeof v!='object'||Array.isArray(v))return;if('t'in v)one(k,v);else Object.values(v).forEach(o=>one(k,o))})}
const czr3Neutral=([h,s,l])=>s<14||l>95||l<9||(h>=12&&h<=52&&(l>78||s<48||(h>32&&l>45&&l<80&&s<85)));   // greys, skin, leather, gold
function czr3Turn(p){const W=[];czr3Each(p,(k,o)=>{const big=/^(top|bottom|dr|outer)$/.test(k)?4:1;if(czr3Hex(o.c1)){const c=czr3Hsl(o.c1);if(!czr3Neutral(c))W.push([c,big*3])}if(czr3Hex(o.c2)){const c=czr3Hsl(o.c2);if(!czr3Neutral(c))W.push([c,big])}});
 if(!W.length)return 0;const B=new Array(12).fill(0);let T=0;W.forEach(([c,w])=>{B[Math.round(c[0]/30)%12]+=w;T+=w});
 // rainbow looks keep the colours they are made of
 if(B.filter(x=>x/T>.15).length>2)return 0;const main=W.reduce((a,b)=>b[1]*b[0][1]>a[1]*a[0][1]?b:a)[0],to=(main[2]>62?[340,350,18,48,160,192,212,255,278,320]:main[2]>34?[342,354,10,172,205,222,262,285,325]:[345,355,160,215,228,265,290]).filter(h=>Math.abs(((h-main[0]+540)%360)-180)>24),d=czr3R(to)-main[0],seen={};
 czr3Each(p,(k,o)=>CZR3_C.forEach(q=>{const c=o[q];if(!czr3Hex(c))return;if(!seen[c]){const x=czr3Hsl(c);if(czr3Neutral(x))seen[c]=c;else{const h=((x[0]+d)%360+360)%360,ol=h>42&&h<105;seen[c]=czoHex(h,Math.min(x[1],ol?62:88),ol&&x[2]<50?Math.min(62,x[2]+14):x[2])}}o[q]=seen[c]}));return 1}
// ---- one look --------------------------------------------------------------------------------------------------------------------
const CZR3_H=[];
const czr3On=(p,k)=>!!(p&&p[k]&&p[k].t&&p[k].t!='none');
function czr3Swap(p,L,self){const S0=L.filter(i=>i!=self).map(i=>CZ_PRESETS[i][1]).filter(d=>czr3On(d,'dr')==czr3On(p,'dr')&&(d.top&&d.top.c1)==(p.top&&p.top.c1));if(!S0.length)return;
 let n=0;['bottom','sleeve','shoes','legs','outer','collar'].sort(()=>Math.random()-.5).forEach(k=>{if(n>=2||czr3P(.55))return;const d=czr3R(S0);if(!d[k]||!p[k]||czr3On(d,k)!=czr3On(p,k)||d[k].t==p[k].t)return;if(k=='bottom'&&CZ3_PANTS.has(d[k].t)!=CZ3_PANTS.has(p[k].t))return;p[k]=czClone(d[k]);n++})}
function czr3Look(male,o={}){const F=czr3Fams()[male?'m':'f'],K=[...F.keys()];let k=o.fam;if(!k){const C=K.filter(x=>!CZR3_H.includes(x)),L=C.length?C:K,w=L.map(x=>Math.sqrt(F.get(x).length)+.6);let v=Math.random()*w.reduce((a,b)=>a+b,0);k=L.find((x,i)=>(v-=w[i])<=0)||L[0]}
 CZR3_H.push(k);while(CZR3_H.length>Math.min(14,K.length>>1))CZR3_H.shift();
 const L=F.get(k),i=o.i!=null?L[o.i%L.length]:czr3R(L),p=czClone(CZ_PRESETS[i][1]);['x','a'].forEach(q=>{if(!p[q])p[q]={}});if(!o.keep){czr3Swap(p,L,i);if(czr3P(.42))czr3Turn(p)}return p}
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
 T.x=(T.x||[]).map(([k,L,pr])=>[k,L.filter(t=>!no.has(t)),pr]).filter(x=>x[1].length);T.sh=(T.sh||[]).filter(t=>!odd.has(t));if(T.b)T.b=T.b.filter(t=>!['wide','baggy','flareleg'].includes(t));
 T.w={idol:4,idold:3,cute:3,stage:3,school:2,street:1,casual:.5,summer:.7,winter:.8,mature:.6,gothic:.6,sporty:.5,cool:1,elegant:1,romantic:1.5,princess:.8}[T.k]??T.w});
function czr3Tpl(T0,P0){const pick=()=>{const L=CZO_T.filter(T=>T.k!=czoLastT);let v=Math.random()*L.reduce((a,T)=>a+T.w,0);return L.find(T=>(v-=T.w)<=0)||L[0]};let best=null;
 for(let i=0;i<30;i++){const T=T0||pick(),sv=T.pal;let p;if(P0){const nm='__set';CZO_PAL[nm]=()=>({...P0});T.pal=[nm]}try{p=cz3Resolve(czoBuild(T))}finally{T.pal=sv;delete CZO_PAL.__set}
  const bad=czoQC(p,T);if(!best||!bad)best=[p,T];if(!bad)break}
 const[p,T]=best,dr=czr3On(p,'dr');czoLastT=T.k;CZO_HIST.push([T.k,dr?p.dr.t:p.top.t,dr?'':p.bottom.t].join('|'));if(CZO_HIST.length>12)CZO_HIST.shift();delete p._sty;return p}
// ---- who is it for? ----------------------------------------------------------------------------------------------------------------
const czr3Male=m=>{try{return!!m&&(mlIs(ap(m))||m.gender=='m')}catch(e){return false}};
function czr3Ctx(id){try{if(id!=null&&typeof id!='object')return czr3Male(get(id));const E=ui.czE||{};for(const q of[E.mid,E.m,E.id0])if(q!=null&&typeof q!='object'&&get(q))return czr3Male(get(q));const L=(S.members||[]).filter(m=>!m.grad);return L.length>0&&L.every(czr3Male)}catch(e){return false}}
function czr3One(male){const p=male||czr3P(.68)?czr3Look(male):czr3Tpl();return cz3Resolve(p)}
{const f=czRandom;czRandom=function(id){try{return czr3One(czr3Ctx(id))}catch(e){console.error('random costume',e);return f.apply(this,arguments)}}}
// every member a different outfit, but one theme: sister looks of one collection, or one template in one palette
function czRandomSet(ids){const M=ids.filter(i=>czr3Ctx(i)),F=ids.filter(i=>!M.includes(i)),out={};
 const fam=(L,male)=>{const Q=czr3Fams()[male?'m':'f'],K=[...Q.keys()].filter(k=>Q.get(k).length>=Math.min(L.length,8)&&!CZR3_H.includes(k));if(!K.length)return 0;const k=czr3R(K),n=Q.get(k).length;if(n<L.length)return 0;const o=[...Array(n).keys()].sort(()=>Math.random()-.5);L.forEach((id,i)=>out[id]=cz3Resolve(czr3Look(male,{fam:k,i:o[i],keep:1})));return 1};
 if(M.length&&!fam(M,1))M.forEach(id=>out[id]=czr3One(true));
 if(F.length&&!(czr3P(.5)&&fam(F,0))){const T=czr3R(CZO_T.filter(t=>['idol','idold','cute','stage','romantic','school'].includes(t.k))),P=CZO_PAL[CZO_R(T.pal)]();F.forEach(id=>out[id]=czr3Tpl(T,P))}
 return out}
