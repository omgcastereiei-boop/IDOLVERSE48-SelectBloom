// =====================================================================================
//  IDOLVERSE48: Select Bloom! — "Fairy party" hairstyles (6 complete looks drawn from a reference picture)
// -------------------------------------------------------------------------------------
//  Each look = a back hairstyle (BKN / HXS, so side options, layers and song hairstyles keep working) + its own
//  front hair (BANGS / FTN). Picking the look sets both; front hair, colour and side locks can be changed after.
//  Coordinates are head space (x 15–85 is the skull, chin at about y 87).
//   · a.hac  hair accessory of the look (headband, ties, bow): '#rrggbb' own colour · 'none' hidden · unset = default
//  Loaded after every other hairstyle file so no earlier number moves.
// =====================================================================================
const HP_G='Fairy party looks · new';
// smooth lock: root -> tip through the points; w widest part, r root share, k where it starts to taper
const hpSm=P=>{const o=[],n=P.length;for(let i=0;i<n-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;for(let j=0;j<6;j++){const t=j/6,t2=t*t,t3=t2*t;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}o.push(P[n-1]);return o};
const hpMx=P=>P.map(([x,y])=>[100-x,y]);
function hpLk(P,w,C,o={}){const Q=hpSm(P),r=o.r??.5,k=o.k??1.7,S=limbPts(Q,t=>w*(r+(1-r)*Math.sin(Math.min(1,t/.35)*Math.PI/2))*(1-Math.pow(t,k))+.35,20),fill=o.fill||C.HB,sh=o.lite||C.hlite,n=Q.length;
 const ln=(a,b,dx,c,sw,op)=>`<path d="${crPath(Q.slice(Math.round(n*a),Math.max(Math.round(n*a)+3,Math.round(n*b))).map(([x,y])=>[x+dx,y]))}" fill="none" stroke="${c}" stroke-width="${N2(sw)}" opacity="${op}" stroke-linecap="round"/>`;
 return`<path d="${limbPath(S,0,1,0,.9)}" fill="${fill}" stroke="${C.hl}" stroke-width=".65" stroke-linejoin="round"/>`+(w>4?ln(.12,.5,-w*.16,sh,Math.max(.7,w*.11),.5)+ln(.2,.86,w*.12,C.hl,.5,.4):'')}
const hpBoth=(P,w,C,o)=>hpLk(P,w,C,o)+hpLk(hpMx(P),w,C,o);
const hpTie=(x,y,rx,ry,an,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${an} ${x} ${y})" fill="${c}" stroke="${mixc(c,'#2a0f1c',.45)}" stroke-width=".6"/><path d="M${N2(x-rx*.5)} ${N2(y-ry*.3)}h${N2(rx*.8)}" transform="rotate(${an} ${x} ${y})" stroke="${mixc(c,'#ffffff',.6)}" stroke-width=".8" stroke-linecap="round" opacity=".8"/>`;
// fringe edge helper: symmetric edge from the right half
const HP=[
 // 1 ---- short asymmetric crop, one long side
 {n:'Asymmetric swept crop',th:'ซอยสั้นปัดข้าง ยาวข้างเดียว',hc:['#cf469f','#8d2476'],
  f:()=>({b:'M50 7C71 7 85.4 20 85.4 41C85.4 53 84 60 80.6 66C78 69.6 73 70 70 68L24 68C18 62 14.6 54 14.6 41C14.6 20 29 7 50 7Z',sk:99,s:60,ears:1}),
  e:[[84.6,63,'t'],[81.6,50],[79,43],[75.4,34],[70,27],[63,32],[54,38.6],[44,45],[35,52],[28,61],[24.4,73],[21,86],[14.6,101,'t']],ax:69,
  fr:C=>hpLk([[69,14],[52,25],[34,38],[22,57],[17.4,78],[17,97]],9,C,{fill:C.HF,r:.05})+hpLk([[70,14],[78,23],[83,35],[84.4,47],[82.4,59]],8,C,{fill:C.HF,r:.05})},
 // 2 ---- very long straight hair behind a wide headband
 {n:'Headband, extra-long straight',th:'คาดผม ผมตรงยาวพิเศษ',hc:['#ffd42e','#d99a10'],ac:'#e2531f',
  f:s=>({b:bhMass({L:222,n:9,dp:4,cv:6,fl:5},s),lay:[],sk:99,s:150}),
  raw:1,e:[[85,64,'t'],[81,49],[76,56,'t'],[71,42],[63.6,30],[60,42],[52.6,55,'t'],[49.6,43.6],[39,56.4,'t'],[36,44.6],[25.6,59,'t'],[21.6,49],[15,64,'t']],ax:63,
  dome:C=>`<path d="M13.4 40C9 10 27 -5.4 50 -5.4C73 -5.4 91 10 86.6 40Z" fill="${C.HF}" stroke="${C.hl}" stroke-width=".7"/><path d="M27 8Q37 -1.4 50 -1.6Q61 -1.6 69 4" fill="none" stroke="${C.hlite}" stroke-width="2.2" opacity=".55" stroke-linecap="round"/>`,
  acc:c=>{const d=mixc(c,'#2a0f1c',.42);return`<path d="M12.8 48C9.6 18 27 3.4 50 3.4C73 3.4 90.4 18 87.2 48L82.6 47C83.4 25 70 13.4 50 13.4C30 13.4 16.6 25 17.4 47Z" fill="${c}" stroke="${d}" stroke-width=".8" stroke-linejoin="round"/><path d="M18.4 30Q26 10.4 50 9.6" fill="none" stroke="${mixc(c,'#ffffff',.55)}" stroke-width="2" opacity=".6" stroke-linecap="round"/><path d="M15.6 44C15 23 29 11.8 50 11.8C71 11.8 85 23 84.4 44" fill="none" stroke="${d}" stroke-width=".6" opacity=".5"/>`},
  over:C=>hpBoth([[83.4,50],[82.4,64],[82.6,84],[84.8,112],[82.6,140],[83.6,170]],5.4,C,{k:3,r:.25})},
 // 3 ---- high puffy pigtails with a blunt fringe
 {n:'High puffy pigtails',th:'มัดจุกสองข้างฟู หน้าม้าตรง',hc:['#33409f','#151a55'],ac:'#ee4b52',
  f:()=>({b:'M50 5.6C72 5.6 85.6 21 85.6 43C85.6 54 82.6 62 77 67L23 67C17.4 62 14.4 54 14.4 43C14.4 21 28 5.6 50 5.6Z',sk:99,s:60}),
  raw:1,e:[[87,76,'t'],[81.4,63],[78.4,66,'t'],[74.6,54.4,'t'],[66,53],[65,50.4],[63.6,52.8,'t'],[52,52],[50.6,47.6],[49.4,52,'t'],[38,52.8],[36.6,49.4],[35,53,'t'],[25.4,54.4,'t'],[21.6,66,'t'],[18.6,63],[13,76,'t']],ax:50,
  fr:C=>hpBoth([[80,44],[84.6,54],[89,62],[96,67]],3.4,C,{fill:C.HF}),
  pre:C=>{const x=82,y=15,L=[[[x,y],[90,-3],[99,-9],[107,-8]],[[x,y],[94,1],[107,-2],[116,4]],[[x,y],[97,8],[112,9],[120,20]],[[x,y],[96,16],[108,24],[113,38]],[[x,y],[92,22],[99,34],[100,47]],[[x,y],[96,5],[110,3],[119,11]],[[x,y],[96,12],[110,17],[117,30]]],w=[9,11,12.6,12,9.6,11,12];
   return L.map((P,i)=>hpBoth(P,w[i],C,{r:.42,k:2.6,fill:i<5?C.HD:C.HB})).join('')},
  acc:c=>hpTie(83.4,16.4,2.8,6.2,-24,c)+hpTie(16.6,16.4,2.8,6.2,24,c)},
 // 4 ---- big curls, open forehead, tied front locks
 {n:'Half-up curls, tied front locks',th:'ลอนใหญ่ครึ่งหัว ปอยหน้ามัดปลาย',hc:['#8a2f22','#47120f'],ac:'#f07fb4',
  f:s=>({b:bhMass({L:204,n:7,dp:8,fl:13,wave:6,cv:6},s),lay:[bhMass({L:150,n:7,dp:8,fl:8,wave:5},s+2)],sk:99,s:150}),
  e:[[85,72,'t'],[80.4,54],[77,42],[71,32.6],[63.6,26.6],[56,23.6],[50.6,22.6],[49.4,22.6],[44,23.6],[36.4,26.6],[29,32.6],[23,42],[19.6,54],[15,72,'t']],part:1,ax:50,
  dome:C=>`<path d="M17 30C14 6 27 -5 40 -4.4C45 -4.2 48 -2.4 50 .6C52 -2.4 55 -4.2 60 -4.4C73 -5 86 6 83 30Z" fill="${C.HF}" stroke="${C.hl}" stroke-width=".7"/><path d="M27 5Q32 -.6 40 -.8M60 -.8Q67 -.6 72 4" fill="none" stroke="${C.hlite}" stroke-width="1.8" opacity=".5" stroke-linecap="round"/>`,
  fr:C=>hpBoth([[51.6,8],[62,10],[72,19],[79,33],[82,47]],7,C,{fill:C.HF,r:.12,k:3})+hpBoth([[51.6,16],[62,18.6],[70,26],[77,38],[81,54]],5.4,C,{fill:C.HF,r:.1,k:3}),
  over:(C,c)=>{const curl=hpBoth([[84,111],[90,118],[89,128],[81,131],[77,125],[81,121]],7,C,{r:.6,k:2.4})+hpBoth([[83,111],[79,119],[81,130],[88,138],[86,146]],6,C,{r:.6});
   return hpBoth([[79.6,38],[83,56],[81.6,76],[85.6,94],[84,111]],9,C,{k:6,r:.08})+curl+(c?hpTie(84,110,4.4,2.6,-8,c)+hpTie(16,110,4.4,2.6,8,c):'')},
  pre:C=>hpBoth([[84,70],[101,100],[97,130],[110,158],[103,184],[91,186]],17,C,{r:.6,k:2.2,fill:C.HD})+hpBoth([[80,120],[94,150],[90,176],[104,200],[96,212],[88,204]],15,C,{r:.6,k:2.4,fill:C.HD})},
 // 5 ---- centre part with chin-length curved face locks, very long
 {n:'Curved face locks, long and loose',th:'แสกกลาง ปอยโค้งรับคาง ผมยาวสยาย',hc:['#f2601c','#b32d0c'],
  f:s=>({b:bhMass({L:214,n:8,dp:7,fl:9,wave:3,cv:7},s),lay:[bhMass({L:166,n:9,dp:8,fl:4,wave:2},s+1)],sk:99,s:150}),
  e:[[86,74,'t'],[80,58],[75,46],[69,37],[64,46],[57.6,57,'t'],[56.4,42],[51.4,25],[48.6,25],[45,37],[37.6,49,'t'],[34,38],[27,42],[22,55],[14,74,'t']],part:1,ax:50,
  fr:C=>hpBoth([[51.4,10],[66,17],[80,37],[85.4,60],[81.4,81],[70.4,96]],14,C,{fill:C.HF,r:.05,k:2.6})+hpBoth([[84,46],[91,56],[93,67],[99,73]],3.4,C,{fill:C.HF})+hpLk([[50,9],[52.6,2],[49,-3],[45.4,-2]],2.8,C,{fill:C.HF})+hpLk([[50.6,9],[56,4],[59,-1.4]],2.4,C,{fill:C.HF}),
  pre:C=>hpBoth([[84,90],[99,120],[95,160],[104,196]],11,C,{r:.6,k:2.2})+[1,-1].map(q=>{const X=x=>q>0?x:100-x;return`<path d="M${X(90)} 96C${X(114)} 104 ${X(112)} 132 ${X(97)} 128C${X(90)} 124 ${X(98)} 112 ${X(104)} 118M${X(92)} 150C${X(112)} 158 ${X(112)} 182 ${X(100)} 182" fill="none" stroke="${C.hl}" stroke-width="2.4" stroke-linecap="round"/><path d="M${X(90)} 96C${X(114)} 104 ${X(112)} 132 ${X(97)} 128C${X(90)} 124 ${X(98)} 112 ${X(104)} 118M${X(92)} 150C${X(112)} 158 ${X(112)} 182 ${X(100)} 182" fill="none" stroke="${C.HF}" stroke-width="1.3" stroke-linecap="round"/>`}).join('')},
 // 6 ---- long waves with light front streaks and a side bow
 {n:'Light front streaks, long waves and bow',th:'ปอยหน้าไฮไลต์ ผมยาวลอนอ่อน ติดโบว์',hc:['#a8733a','#6b4120'],ac:'#c964c8',
  f:s=>({b:bhMass({L:210,n:7,dp:8,fl:8,wave:4.5,cv:7},s),lay:[bhMass({L:160,n:8,dp:7,fl:5,wave:3.5},s+1)],sk:99,s:150}),
  e:[[85.4,72,'t'],[81,54],[77,43],[70.6,34],[62.6,28],[54,24],[47,22.4],[41,28],[34,36.6],[27,47],[21.6,58],[14.6,74,'t']],part:1,ax:46,
  fr:C=>{const g={fill:C.LT,lite:'#ffffff'};return hpLk([[48,9],[64,13],[78,27],[86,46],[89,62],[97,70]],9,C,{fill:C.HF,r:.08})+hpLk([[44,9],[28,16],[15,33],[9,50],[8,63],[1.6,70]],9,C,{fill:C.HF,r:.08})+hpLk([[47,17],[62,24],[75,40],[81.6,60],[79,82],[70,104]],8.8,C,{...g,r:.08,k:2.2})+hpLk([[45.4,17],[33,28],[23,46],[18.6,66],[22,86],[31,103]],8.8,C,{...g,r:.08,k:2.2})},
  pre:(C,c)=>hpBoth([[82,130],[98,156],[94,186],[106,200],[112,190],[105,184]],12,C,{r:.6,k:2.4,fill:C.HD})+(c?hpBow(94,25,c):'')}];
// big soft bow at the back of the head (character's left)
function hpBow(x,y,c){const d=mixc(c,'#2a0f2c',.45),l=mixc(c,'#ffffff',.45),dk=mixc(c,'#2a0f2c',.2);return`<g transform="translate(${x} ${y}) rotate(18)" stroke="${d}" stroke-width=".7" stroke-linejoin="round"><path d="M0 2C6 12 5 24 10 32L15 25L21 27C15 16 10 8 3 0Z" fill="${dk}"/><path d="M-2 2C-4 12 -8 20 -8 29L-3 24L3 28C4 16 4 8 2 0Z" fill="${dk}"/><path d="M0 0C-7 -16 -17 -23 -22 -16C-25 -9 -20 5 -14 7C-9 8 -4 4 0 0Z" fill="${c}"/><path d="M0 0C5 -17 17 -25 23 -17C27 -10 22 5 15 8C9 9 4 5 0 0Z" fill="${c}"/><path d="M-3 -3C-9 -8 -14 -10 -18 -9M4 -3C10 -9 15 -11 19 -10" fill="none" stroke="${l}" stroke-width="1.3" stroke-linecap="round"/><ellipse rx="4" ry="4.8" fill="${c}"/></g>`}
// ---- register ------------------------------------------------------------------------------------------------------------
const HP_BK=BKN.length,HP_FT=BANGS.length;
HP.forEach((x,i)=>{BKN.push(x.n);HXS[HP_BK+i]={n:x.n,th:x.th,g:HP_G,f:x.f};BANGS.push({e:x.e,part:x.part?1:0,ax:x.ax,flip:0,bx:{n:x.n,e:x.e},hp:x});if(x.raw)x.e.raw=1;FTN.push(x.n)});
BH_GROUPS.unshift([HP_G,HP.map((x,i)=>HP_BK+i)]);
const hpOf=bk=>HP[bk-HP_BK]||null;
try{Object.assign(I18N_TH,{[HP_G]:'ลุคแฟรี่ปาร์ตี้ · ใหม่'},Object.fromEntries(HP.map(x=>[x.n,x.th])))}catch(e){}
try{HZK.push('hac')}catch(e){}
// pointed / blunt cut edges: straight cuts between the points instead of rounded clumps
{const f=bxEdge2;bxEdge2=function(e){if(!e.raw)return f.apply(this,arguments);let d='';for(let i=1;i<e.length;i++){const P=e[i-1],Q=e[i],b=(Q[0]-P[0])*.06;d+=`Q${N2((P[0]+Q[0])/2-b)} ${N2((P[1]+Q[1])/2+Math.abs(b)*1.4)} ${N2(Q[0])} ${N2(Q[1])}`}return d}}
// ---- rendering -------------------------------------------------------------------------------------------------------------
{const f=sideLocks;sideLocks=function(k){return k==99?'':f.apply(this,arguments)}}
const hpC=(id,hb)=>({...bhC(id,hb),LT:mixc(mixc(hb[1],'#ffe27a',.62),'#ffffff',.12)});
const hpAc=(x,a)=>!x.ac||a.hac=='none'?null:apOkHex(a.hac)?a.hac:x.ac;
{const f=bgSoftBangs;bgSoftBangs=function(F,a,D,id,hb){const s=f.apply(this,arguments);return F&&F.hp&&F.hp.fr?s+F.hp.fr(hpC(id,hb)):s}}
{const f=headParts;headParts=function(){const r=f.apply(this,arguments);try{const a=r&&r.a,x=a&&hpOf(a.bk);if(!x)return r;const hb=apHairC(a),id=(/id="([^"]*)hf"/.exec(r.defs)||[])[1];if(id==null)return r;const C=hpC(id,hb),c=hpAc(x,a);
 r.back=(x.dome?x.dome(C):'')+(x.pre?x.pre(C,c):'')+r.back;if(x.over)r.over=x.over(C,c)+r.over;if(x.acc&&c)r.bangs+=x.acc(c)}catch(e){console.error(e)}return r}}
