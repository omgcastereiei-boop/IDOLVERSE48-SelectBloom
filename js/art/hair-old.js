// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Existing hairstyles made distinct
// -------------------------------------------------------------------------------------
//  Figures are drawn from the front, so most of the back hair is hidden by the body and many loose styles looked
//  the same (a plain sheet showing as thin slivers beside the arms). Every existing loose style now has its own
//  side & end design in the part that is actually visible — beside the shoulders, arms and hips — with its own
//  length, volume (how far it stands out), texture and end shape:
//    str straight · hime blunt straight · blunt short blunt · soft slight wave · wave clear waves · curl curls ·
//    layer stepped layers · flip flipped-out ends · inw inward-curled ends · feather feathered tips ·
//    shag choppy shaggy edges · vtip long pointed V ends · wavinw waves with inward ends.
//  The side pieces are back hair (behind the body) drawn over the main back silhouette, in the hair colour and
//  shading. Style numbers, saves and hair colours are unchanged; bangs and side locks are not touched.
//  A few tied styles that looked alike get their own proportions (slim / long twin tails, layered / fluffy tails).
// =====================================================================================
// side piece for the character's left (x > 50), mirrored for the other side
//  o: k kind · L end y · fl how far it stands out · a wave amplitude · n tips · y0 top
function hoSide(o,seed){const k=o.k,L=o.L,fl=o.fl??4,y0=o.y0??58,xi=73,amp=o.a??(k=='wave'||k=='wavinw'?3.6:k=='soft'?1.4:0),J=i=>bhJ(seed,i);
 const ox=y=>{const t=Math.min(1,Math.max(0,(y-y0)/34));let x=86+fl*Math.sin(t*Math.PI/2);if(amp)x+=Math.sin((y-y0)/(o.per||13)+seed%3)*amp*Math.min(1,(y-y0)/18);if(k=='shag')x+=(J(Math.round(y))-.5)*5;return x};
 const steps=Math.max(5,Math.round((L-y0)/8)),O=[];for(let i=0;i<=steps;i++){const y=y0+(L-y0-6)*i/steps;O.push([ox(y),y])}
 let d='',e=O[O.length-1];
 if(k=='inw'||k=='wavinw'){ // rounded end curling in towards the body
  const xo=e[0],yb=L;d=crPath(O)+`C${N2(xo+1)} ${N2(yb)} ${N2(xo-6)} ${N2(yb+5)} ${N2(xo-12)} ${N2(yb+2)}C${N2(xo-15)} ${N2(yb)} ${N2(xi+2)} ${N2(yb-2)} ${xi} ${N2(yb-4)}`}
 else if(k=='flip'){ // the end kicks outwards
  const xo=e[0],yb=L;d=crPath(O)+`C${N2(xo+3)} ${N2(yb-2)} ${N2(xo+9)} ${N2(yb-3)} ${N2(xo+12)} ${N2(yb-8)}C${N2(xo+8)} ${N2(yb+3)} ${N2(xo-2)} ${N2(yb+4)} ${N2(xo-6)} ${N2(yb+1)}L${xi} ${N2(yb)}`}
 else if(k=='hime'||k=='blunt'){ // straight blunt line
  d=crPath(O)+`L${N2(e[0])} ${N2(L)}L${xi} ${N2(L)}`}
 else{ // tips
  const n=o.n||(k=='feather'||k=='shag'?5:k=='curl'?3:k=='vtip'?3:4),dp=o.dp||(k=='vtip'?14:k=='feather'?9:k=='shag'?8:k=='curl'?3:5),T=[];
  for(let i=1;i<=n;i++){const t=i/(n+.0001),x=e[0]+(xi-e[0])*t,yy=L+(k=='vtip'?-(1-t)*10:0);const tip=[x+(e[0]-xi)/n*.5,yy+dp*(.6+J(i+40)*.6)];const vall=[x,yy-dp*(.25+J(i+50)*.3)];T.push(tip,vall)}
  d=crPath(O)+T.map(([x,y])=>`L${N2(x)} ${N2(y)}`).join('')}
 d+=`L${xi} ${N2(y0)}Z`;
 // texture inside the outline (cut-outs read as separate locks): feathered and shaggy pieces get notches along the edge
 if(k=='feather'||k=='shag'){for(let i=0;i<(k=='feather'?5:4);i++){const y=y0+20+(L-y0-26)*(i+.5)/(k=='feather'?5:4),x=ox(y);d+=`M${N2(x+.4)} ${N2(y-4)}L${N2(x+5+J(i)*3)} ${N2(y+3)}L${N2(x-1.5)} ${N2(y+1)}Z`}}
 // curls: loops along the outer edge and at the end
 if(k=='curl'){const r=o.r||5.2;for(let y=y0+12;y<L-2;y+=r*1.6){const x=ox(y)+r*.25;d+=`M${N2(x+r)} ${N2(y)}a${r} ${r} 0 1 0 0 .1Z`}for(let i=0;i<3;i++){const x=e[0]-i*r*1.5,y=L+(i%2)*2;d+=`M${N2(x+r)} ${N2(y)}a${r} ${r} 0 1 0 0 .1Z`}}
 return d}
const hoMir=d=>d.replace(/([MLC])([^MLCZa]*)/g,(m,c,args)=>{const n=args.trim().split(/[\s,]+/).filter(Boolean).map(Number);for(let i=0;i<n.length;i+=2)n[i]=100-n[i];return c+n.map(N2).join(' ')}).replace(/a(\S+) (\S+) 0 1 0 0 \.1Z/g,'a$1 $2 0 1 1 0 .1Z');
function hoPair(o,seed){const d=hoSide(o,seed);return d+hoMir(hoSide(o,seed+7))}
// layered: several pieces of different lengths, the longest at the back
function hoLayers(o,seed){const n=o.steps||3,out=[];for(let i=0;i<n;i++){const L=o.L-(o.L-(o.y0??58)-14)*i/n*.85;out.push(hoPair({...o,k:i==n-1?'str':'feather',L,fl:(o.fl??4)+i*2.4,n:3,dp:6},seed+i*5))}return out}
// style table: index -> side design
const HO_T={0:{k:'inw',L:86,fl:3},1:{k:'str',L:114,fl:3},2:{k:'str',L:168,fl:2,n:3,dp:3},3:{k:'wave',L:154,fl:7},4:{k:'curl',L:148,fl:6},11:{k:'soft',L:152,fl:4},12:{k:'hime',L:166,fl:1},
 13:{k:'shag',L:96,fl:8},14:{k:'layer',L:140,fl:5},15:{k:'layer',L:70,fl:3,steps:2},16:{k:'wave',L:84,fl:6,per:8},17:{k:'flip',L:102,fl:4},18:{k:'str',L:192,fl:5,n:5},19:{k:'shag',L:122,fl:6},20:{k:'soft',L:142,fl:5,a:2},24:{k:'wave',L:142,fl:13,a:2.4,per:18}};
// newer styles (BH0 + i), by name so the table is readable
const HO_N={'Rounded bob':{k:'inw',L:82,fl:4},'Layered bob':{k:'layer',L:86,fl:3,steps:2},'Asymmetrical bob':{k:'blunt',L:84,fl:2},'Short wolf cut':{k:'shag',L:80,fl:5},'Short shaggy hair':{k:'shag',L:82,fl:7},
 'Short fluffy hair':{k:'wave',L:82,fl:10,a:2,per:9},'Short curly hair':{k:'curl',L:84,fl:5,r:4.4},'Chin-length hair':{k:'blunt',L:76,fl:1},'Medium layered hair':{k:'layer',L:122,fl:4},'Medium wavy hair':{k:'wave',L:120,fl:6},
 'Medium wolf cut':{k:'shag',L:100,fl:6},'Medium shaggy hair':{k:'shag',L:118,fl:7},'Feathered hair':{k:'feather',L:118,fl:5},'Fluffy medium hair':{k:'wave',L:114,fl:11,a:2,per:16},'Inward-curled hair':{k:'inw',L:112,fl:4},
 'Flipped-out hair':{k:'flip',L:106,fl:3},'Long layered hair':{k:'layer',L:168,fl:4,steps:3},'Long curly hair':{k:'curl',L:162,fl:7,r:5.8},'Long fluffy hair':{k:'wave',L:158,fl:12,a:2.6,per:20},'Long feathered hair':{k:'feather',L:170,fl:5},
 'Long shaggy hair':{k:'shag',L:164,fl:7},'Long wolf cut':{k:'shag',L:116,fl:6},'Princess long hair':{k:'wavinw',L:166,fl:6,a:2.6},'V-shaped long hair':{k:'vtip',L:152,fl:3},'U-shaped long hair':{k:'inw',L:158,fl:3},
 'Half-up wavy hair':{k:'wave',L:148,fl:6,per:11},'Half-up curly hair':{k:'curl',L:144,fl:6,r:5}};
function hoDesign(bk){if(HO_T[bk])return HO_T[bk];if(bk>=BH0&&BHX[bk-BH0])return HO_N[BHX[bk-BH0].n]||null;return null}
// tied styles that looked alike: their own proportions
const HO_TIE={'Slim twin tails':B=>({...B,vt:TW_HI(118,11,{n:3},30),tie:[[19,31],[81,31]]}),'Long slim twin tails':B=>({...B,vt:TW_HI(204,12,{n:3,wave:.8}),tie:[[19,26],[81,26]]}),
 'Layered twin tails':B=>({...B,vt:[...TW_HI(170,18,{n:5}),...TW_HI(118,15,{n:4})]}),'Fluffy twin tails':B=>({...B,vt:TW_HI(128,26,{loose:1,n:6,wave:1.5})})};
{const f=backHair;backHair=function(bk,D,seed){let B=f.apply(this,arguments);try{if(!B||typeof bk!='number')return B;
  const X=bk>=BH0&&BHX[bk-BH0];if(X&&HO_TIE[X.n])B=HO_TIE[X.n](B);
  const o=hoDesign(bk);if(!o)return B;const s=(seed|0)+bk*17;const pieces=o.k=='layer'?hoLayers(o,s):[hoPair(o,s)];
  B={...B,lay:[...(B.lay||[]),...pieces]};
  // the plain strand lines of long hair no longer cover the new texture
  if(o.k=='curl')B.curl=0}catch(e){console.error(e)}return B}}
