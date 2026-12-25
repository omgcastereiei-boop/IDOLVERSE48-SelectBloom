// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Contact Lenses v2: complete eye artworks
// -------------------------------------------------------------------------------------
//  A lens is now a whole different anime eye ARTWORK drawn inside the character's own eye outline: its own white of
//  the eye, iris size, layer structure, ring arrangement, texture, pupil, shading depth and highlight set. Nothing of
//  the base iris shows through. The outline, eye shape, size, position and face adjustments stay the character's own
//  (the art is clipped to the eye opening and follows the eye-adjustment transforms).
//  Colour comes only from the Eye Color system (apEyeC) — changing the lens never changes the colour and vice versa.
//  Stored per character as m.ap.lensE (index in CL_EYE). Old saves keep lensD/lensPu (pattern lenses) and still
//  render them; choosing a new lens design clears those.
// =====================================================================================
const CL_EYE=[];
const ceAdd=(n,th,f)=>CL_EYE.push({n,th,f});
const ceQ=n=>+(+n).toFixed(3);
// ---- shared pieces (unit space: iris radius 1, origin = iris centre, y down) ------------------------------------
const ceRG=(id,stops,cx=0,cy=0,r=1,fx,fy)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"${fx!=null?` fx="${fx}" fy="${fy}"`:''} gradientUnits="userSpaceOnUse">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</radialGradient>`;
const ceLG=(id,stops,y1=-1,y2=1,x1=0,x2=0)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" gradientUnits="userSpaceOnUse">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</linearGradient>`;
const ceRays=(n,r0,r1,w,c,o,ph=0,jit=0)=>`<path d="${Array.from({length:n},(_,i)=>{const t=ph+i*2*Math.PI/n,j=jit?(Math.sin(i*7.3)*.5+.5)*jit:0;return`M${ceQ(Math.cos(t)*r0)} ${ceQ(Math.sin(t)*r0)}L${ceQ(Math.cos(t)*(r1-j))} ${ceQ(Math.sin(t)*(r1-j))}`}).join('')}" stroke="${c}" stroke-width="${w}" opacity="${o}" stroke-linecap="round" fill="none"/>`;
const ceRing=(r,w,c,o=1)=>`<circle r="${r}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
const ceDisc=(r,f,o=1,cx=0,cy=0)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" opacity="${o}"/>`;
const ceEll=(cx,cy,rx,ry,f,o=1,rot=0)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}" opacity="${o}"${rot?` transform="rotate(${rot} ${cx} ${cy})"`:''}/>`;
const ceStar4=(x,y,r,k=.24)=>'M'+Array.from({length:8},(_,i)=>{const t=-Math.PI/2+i*Math.PI/4,q=i%2?r*k:r;return ceQ(x+Math.cos(t)*q)+' '+ceQ(y+Math.sin(t)*q)}).join('L')+'Z';
// white of the eye + upper-lid shadow (drawn first, covers the whole eye opening)
const ceSclera=(u,tint)=>`<defs>${ceLG(u+'s',[[0,mixc(tint,'#c9c0d8',.55)],[.35,'#f4f1f8'],[1,'#ffffff']],-1.6,.6)}</defs><rect x="-4" y="-4" width="8" height="8" fill="url(#${u}s)"/>`;
const ceLid=(u,dk,o=.55,to=-.15)=>`<defs>${ceLG(u+'l',[[0,dk,o],[1,dk,0]],-1.25,to)}</defs><rect x="-4" y="-4" width="8" height="${ceQ(4+to)}" fill="url(#${u}l)"/>`;
// iris disc clipped to a slightly squashed circle so the lid shadow can sit over it
const ceIris=(u,inner,r=1)=>`<defs><clipPath id="${u}i"><circle r="${r}"/></clipPath></defs><g clip-path="url(#${u}i)">${inner}</g>`;
// ---- the eye artworks: f(c,u) → svg; c = {b base, l light, d dark, p pupil, w white tint}; returns iris scale too -------
// each returns {s: scale of the iris (1 = normal), body: iris + pupil + shading, hl: highlights}
ceAdd('Large Detailed Iris','ม่านตาใหญ่ละเอียด',(c,u)=>({s:1.14,body:`<defs>${ceRG(u+'a',[[0,c.l],[.55,c.b],[1,c.d]],0,.25,1.1)}</defs>`+ceIris(u,ceDisc(1,`url(#${u}a)`)+ceRays(40,.38,.95,.028,c.d,.42,0,.12)+ceRays(20,.42,.8,.04,c.l,.5,.08)+ceDisc(.42,c.p)+ceRing(.97,.1,c.d,.9)),
 hl:ceEll(-.4,-.45,.3,.22,'#fff',.95,-20)+ceDisc(.1,'#fff',.85,.42,.42)}));
ceAdd('Small Detailed Iris','ม่านตาเล็กละเอียด',(c,u)=>({s:.74,body:`<defs>${ceRG(u+'a',[[0,c.l],[.6,c.b],[1,c.d]],0,.2,1)}</defs>`+ceIris(u,ceDisc(1,`url(#${u}a)`)+ceRays(28,.36,.92,.035,c.d,.5)+ceDisc(.3,c.p)+ceRing(.96,.12,c.d)),
 hl:ceDisc(.2,'#fff',.95,-.3,-.35)}));
ceAdd('Multi-Layered Iris','ม่านตาหลายชั้น',(c,u)=>({s:1.04,body:ceIris(u,ceDisc(1,c.d)+ceEll(0,.18,1,.86,c.b)+ceEll(0,.42,.9,.6,mixc(c.b,c.l,.5))+ceEll(0,.62,.72,.38,c.l)+ceEll(0,-.05,.3,.46,c.p)+`<path d="M-1 -.35Q0 -.62 1 -.35V-1.2H-1Z" fill="${c.d}" opacity=".75"/>`),
 hl:ceEll(-.38,-.4,.18,.26,'#fff',.95)+ceEll(.36,.5,.14,.08,'#fff',.7)}));
ceAdd('Double-Ring Iris','ม่านตาวงคู่',(c,u)=>({s:1.02,body:ceIris(u,ceDisc(1,c.b)+ceRing(.92,.16,c.d)+ceRing(.66,.1,c.l,.9)+ceRing(.5,.08,c.d,.85)+ceDisc(.34,c.p)+ceRing(.79,.03,c.l,.6)),
 hl:ceDisc(.16,'#fff',.95,-.42,-.42)+ceDisc(.07,'#fff',.85,.4,.32)}));
ceAdd('Concentric Iris','ม่านตาวงซ้อน',(c,u)=>({s:1.02,body:ceIris(u,[1,.82,.64,.48].map((r,i)=>ceDisc(r,[c.d,c.b,c.l,mixc(c.b,c.d,.4)][i])).join('')+ceDisc(.3,c.p)+[.91,.73,.56].map(r=>ceRing(r,.025,'#fff',.35)).join('')),
 hl:ceEll(-.35,-.5,.22,.14,'#fff',.95)}));
ceAdd('Radial Iris','ม่านตารัศมี',(c,u)=>({s:1.04,body:ceIris(u,ceDisc(1,c.b)+`<path d="${Array.from({length:24},(_,i)=>{const t=i*Math.PI/12,t2=t+Math.PI/24;return`M0 0L${ceQ(Math.cos(t))} ${ceQ(Math.sin(t))}L${ceQ(Math.cos(t2))} ${ceQ(Math.sin(t2))}Z`}).join('')}" fill="${c.l}" opacity=".55"/>`+ceRing(.96,.12,c.d)+ceDisc(.22,c.p)+ceRing(.3,.06,c.d,.7)),
 hl:ceDisc(.13,'#fff',.95,-.45,-.4)+ceDisc(.13,'#fff',.6,.45,.4)}));
ceAdd('Gradient Iris','ม่านตาไล่เฉด',(c,u)=>({s:1.06,body:`<defs>${ceLG(u+'a',[[0,c.d],[.45,c.b],[1,mixc(c.l,'#ffffff',.3)]])}</defs>`+ceIris(u,ceDisc(1,`url(#${u}a)`)+ceEll(0,-.05,.34,.4,c.p,.75)+ceEll(0,.62,.6,.28,'#fff',.25)),
 hl:ceEll(-.36,-.42,.24,.18,'#fff',.9)}));
ceAdd('Crystal-Like Iris','ม่านตาคริสตัล',(c,u)=>({s:1.04,body:ceIris(u,ceDisc(1,c.b)+Array.from({length:7},(_,i)=>{const t=i*2*Math.PI/7-.3,t2=t+2*Math.PI/7,m=(t+t2)/2;return`<path d="M${ceQ(Math.cos(m)*.32)} ${ceQ(Math.sin(m)*.32)}L${ceQ(Math.cos(t))} ${ceQ(Math.sin(t))}L${ceQ(Math.cos(t2))} ${ceQ(Math.sin(t2))}Z" fill="${[c.l,c.d,mixc(c.b,'#ffffff',.35)][i%3]}" opacity=".6" stroke="#fff" stroke-width=".035" stroke-opacity=".7"/>`}).join('')+`<path d="M0 -.34L.3 0L0 .34L-.3 0Z" fill="${c.p}"/>`),
 hl:`<path d="${ceStar4(-.42,-.42,.28)}" fill="#fff"/>`+ceDisc(.06,'#fff',.9,.45,.45)}));
ceAdd('Glass-Like Iris','ม่านตาแก้ว',(c,u)=>({s:1.04,body:`<defs>${ceRG(u+'a',[[0,mixc(c.l,'#ffffff',.4)],[.7,c.l],[1,c.b]],0,.3,1.05)}</defs>`+ceIris(u,ceDisc(1,`url(#${u}a)`)+ceRing(.97,.05,c.d,.8)+ceDisc(.3,c.p,.6)+`<path d="M-.75 .55Q0 .95 .75 .55" stroke="#fff" stroke-width=".07" fill="none" opacity=".6"/>`),
 hl:`<path d="M-.7 -.2Q-.62 -.72 -.1 -.78L-.12 -.55Q-.52 -.5 -.5 -.18Z" fill="#fff" opacity=".9"/><rect x=".15" y="-.62" width=".22" height=".3" rx=".05" fill="#fff" opacity=".8"/><rect x=".42" y="-.55" width=".14" height=".2" rx=".04" fill="#fff" opacity=".6"/>`}));
ceAdd('Jewel-Like Iris','ม่านตาอัญมณี',(c,u)=>({s:1.04,body:ceIris(u,ceDisc(1,c.d)+Array.from({length:8},(_,i)=>{const t=i*Math.PI/4+Math.PI/8,t2=t+Math.PI/4;return`<path d="M0 0L${ceQ(Math.cos(t))} ${ceQ(Math.sin(t))}L${ceQ(Math.cos(t2))} ${ceQ(Math.sin(t2))}Z" fill="${i%2?c.b:c.l}" opacity="${i%2?.9:.8}"/>`}).join('')+`<path d="${'M'+Array.from({length:8},(_,i)=>{const t=i*Math.PI/4+Math.PI/8;return ceQ(Math.cos(t)*.5)+' '+ceQ(Math.sin(t)*.5)}).join('L')}Z" fill="${c.d}" stroke="#fff" stroke-width=".04" stroke-opacity=".8"/>`+ceDisc(.2,c.p)),
 hl:`<path d="${ceStar4(-.45,-.45,.34,.18)}" fill="#fff"/><path d="${ceStar4(.42,.45,.16,.2)}" fill="#fff" opacity=".85"/>`}));
ceAdd('Highly Detailed Anime Iris','ม่านตาอนิเมะละเอียดสูง',(c,u)=>({s:1.08,body:`<defs>${ceRG(u+'a',[[0,c.l],[.5,c.b],[.85,c.d],[1,mixc(c.d,'#000000',.3)]],0,.35,1.15)}</defs>`+ceIris(u,ceDisc(1,`url(#${u}a)`)+ceRays(56,.42,.95,.018,c.d,.5,0,.15)+ceRays(28,.44,.78,.03,c.l,.55,.06)+`<path d="${Array.from({length:18},(_,i)=>{const t=i*Math.PI/9,r=i%2?.5:.58;return(i?'L':'M')+ceQ(Math.cos(t)*r)+' '+ceQ(Math.sin(t)*r)}).join('')}Z" fill="none" stroke="${c.l}" stroke-width=".04" opacity=".8"/>`+ceDisc(.38,c.p)+ceRing(.43,.04,mixc(c.b,c.l,.5),.8)+ceRing(.97,.09,c.d)+ceEll(0,.66,.62,.24,c.l,.45)),
 hl:ceEll(-.42,-.42,.28,.2,'#fff',.95,-25)+ceDisc(.11,'#fff',.9,.28,-.55)+ceDisc(.09,'#fff',.8,.45,.42)}));
ceAdd('Soft Shaded Iris','ม่านตาเฉดนุ่ม',(c,u)=>({s:1.02,body:ceIris(u,ceDisc(1,mixc(c.b,c.l,.35))+[.98,.88,.78].map((r,i)=>ceRing(r,.12,c.d,.12+i*.0)).join('')+ceEll(0,-.35,1,.7,c.d,.22)+ceEll(0,.5,.7,.35,c.l,.35)+ceDisc(.36,c.p,.65)+ceDisc(.26,c.p,.5)),
 hl:ceEll(-.34,-.38,.24,.2,'#fff',.75)+ceEll(.32,.42,.12,.1,'#fff',.45)}));
ceAdd('Deep Shaded Iris','ม่านตาเงาลึก',(c,u)=>({s:1.06,body:ceIris(u,ceDisc(1,c.b)+`<path d="M-1.1 .15Q0 -.15 1.1 .15V-1.2H-1.1Z" fill="${c.d}" opacity=".92"/>`+ceEll(0,.72,.75,.3,c.l,.9)+ceDisc(.44,mixc(c.p,'#000000',.3))+ceRing(.98,.1,mixc(c.d,'#000000',.35))),
 hl:ceEll(-.45,-.5,.2,.15,'#fff',.9)+ceDisc(.06,'#fff',.8,.38,.6)}));
ceAdd('High-Contrast Iris','ม่านตาคอนทราสต์สูง',(c,u)=>({s:1.04,body:ceIris(u,ceDisc(1,mixc(c.d,'#000000',.45))+`<path d="M-.95 .3Q0 1.2 .95 .3Q0 .75 -.95 .3Z" fill="${mixc(c.l,'#ffffff',.25)}"/>`+ceDisc(.4,'#000')+ceRing(.98,.05,'#000')),
 hl:ceDisc(.22,'#fff',1,-.42,-.42)+ceDisc(.1,'#fff',1,.3,-.55)}));
ceAdd('Minimal Iris','ม่านตามินิมอล',(c,u)=>({s:.96,body:ceIris(u,ceDisc(1,c.b)+ceDisc(.42,c.p)+ceRing(.98,.07,c.d)),hl:ceDisc(.16,'#fff',1,-.38,-.38)}));
ceAdd('Complex Reflective Iris','ม่านตาสะท้อนแสงซับซ้อน',(c,u)=>({s:1.06,body:`<defs>${ceRG(u+'a',[[0,c.b],[.8,c.d],[1,mixc(c.d,'#000000',.2)]],0,0,1)}</defs>`+ceIris(u,ceDisc(1,`url(#${u}a)`)+ceRays(32,.4,.9,.025,c.l,.45)+ceDisc(.34,c.p)+`<path d="M-.9 .35Q-.2 .7 .55 .55Q.1 .9 -.5 .78Z" fill="${c.l}" opacity=".7"/><path d="M.5 -.75Q.85 -.4 .82 .05" stroke="${mixc(c.l,'#ffffff',.4)}" stroke-width=".07" fill="none" opacity=".7"/>`),
 hl:`<path d="M-.72 -.3L-.5 -.72L-.22 -.66L-.45 -.25Z" fill="#fff" opacity=".95"/><path d="M-.18 -.64L-.05 -.86L.08 -.82L-.06 -.6Z" fill="#fff" opacity=".85"/>`+ceDisc(.07,'#fff',.9,.5,.3)}));
ceAdd('Multi-Dimensional Iris','ม่านตามิติลึก',(c,u)=>({s:1.06,body:ceIris(u,ceDisc(1,c.d)+ceEll(0,.12,.92,.9,c.b)+ceEll(0,.24,.74,.72,mixc(c.b,c.l,.4))+ceEll(0,.34,.54,.52,c.l)+ceEll(0,.12,.36,.38,c.p)+ceEll(0,.04,.22,.22,mixc(c.p,'#000000',.4))+ceRing(.98,.06,'#000',.5)),
 hl:ceEll(-.4,-.48,.26,.17,'#fff',.95,-15)+ceEll(.1,-.62,.08,.06,'#fff',.8)}));
ceAdd('Large Highlight Iris','ม่านตาไฮไลต์ใหญ่',(c,u)=>({s:1.06,body:`<defs>${ceRG(u+'a',[[0,c.l],[.7,c.b],[1,c.d]],0,.3,1.05)}</defs>`+ceIris(u,ceDisc(1,`url(#${u}a)`)+ceDisc(.36,c.p)+ceRing(.97,.08,c.d)),
 hl:ceEll(-.3,-.32,.5,.42,'#fff',.95,-15)+ceDisc(.14,'#fff',.85,.45,.48)}));
ceAdd('Multiple Highlight Iris','ม่านตาไฮไลต์หลายจุด',(c,u)=>({s:1.04,body:`<defs>${ceRG(u+'a',[[0,c.l],[.6,c.b],[1,c.d]],0,.3,1.05)}</defs>`+ceIris(u,ceDisc(1,`url(#${u}a)`)+ceRays(24,.4,.9,.025,c.d,.35)+ceDisc(.34,c.p)+ceRing(.97,.08,c.d)),
 hl:[[-.5,-.4,.17],[-.18,-.62,.1],[.15,-.68,.07],[.5,.3,.11],[.28,.55,.06],[-.55,.3,.05]].map(([x,y,r])=>ceDisc(r,'#fff',.95,x,y)).join('')}));
ceAdd('Realistic Anime Iris','ม่านตาอนิเมะสมจริง',(c,u)=>({s:.92,body:`<defs>${ceRG(u+'a',[[0,mixc(c.l,c.b,.3)],[.45,c.b],[.9,mixc(c.b,c.d,.6)],[1,c.d]],0,0,1)}</defs>`+ceIris(u,ceDisc(1,`url(#${u}a)`)+ceRays(70,.3,.95,.012,c.d,.45,0,.2)+ceRays(35,.3,.6,.02,c.l,.5,.04)+ceDisc(.27,'#0c0710')+ceRing(.96,.12,c.d,.7)),
 hl:ceDisc(.12,'#fff',.9,-.35,-.38)+ceDisc(.05,'#fff',.6,.3,.25)}));
ceAdd('Starlit Ring Iris','ม่านตาวงแสงดาว',(c,u)=>({s:1.06,body:ceIris(u,ceDisc(1,c.d)+ceRing(.72,.22,c.l,.85)+ceRing(.72,.06,'#fff',.6)+ceDisc(.48,c.b)+ceDisc(.3,c.p)),
 hl:`<path d="${ceStar4(-.38,-.4,.3)}" fill="#fff"/>`+ceDisc(.07,'#fff',.9,.42,.4)}));
ceAdd('Sleepy Hooded Iris','ม่านตาง่วงงุน',(c,u)=>({s:1.08,body:ceIris(u,ceDisc(1,c.b)+ceRays(30,.4,.9,.03,c.d,.35)+ceDisc(.4,c.p)+`<path d="M-1.2 -.05Q0 -.3 1.2 -.05V-1.3H-1.2Z" fill="${c.d}" opacity=".85"/><path d="M-1.2 -.05Q0 -.3 1.2 -.05" stroke="${mixc(c.d,'#000000',.4)}" stroke-width=".08" fill="none"/>`),
 hl:ceEll(-.4,.12,.16,.1,'#fff',.9)}));
// ---- render: replace the inside of the eye ----------------------------------------------------------------------
function ceCols(ec){const b=ec[1],l=ec[2]||mixc(b,'#ffffff',.35);return{b,l:mixc(l,'#ffffff',.18),d:mixc(b,'#120818',.58),p:mixc(b,'#0a0410',.82),w:mixc(b,'#ffffff',.8)}}
function ceArt(k,ec,u){const E=CL_EYE[k];if(!E)return'';const c=ceCols(ec),A=E.f(c,u),s=A.s;
 return ceSclera(u,c.d)+`<g transform="scale(${s})">${A.body}</g>`+ceLid(u,c.d,.5,-.2)+`<g transform="scale(${s})">${A.hl}</g>`}
// hook into the iris overlay of the eye renderer (face-adj.js): a lensE design replaces the whole inside of the eye
{const f=clDesign;clDesign=function(a,cx,cy,rx,ry,ec,uid){if(!a||a.lensE==null||!CL_EYE[a.lensE])return f.apply(this,arguments);
 return`<g transform="translate(${ceQ(cx)} ${ceQ(cy)}) scale(${ceQ(rx)} ${ceQ(ry)})">${ceArt(a.lensE,ec,uid)}</g>`}}
// make the eye renderer take the lens path when only lensE is set
{const f=eyes;eyes=function(a,D,X,ec,id,hb){if(a&&a.lensE!=null&&CL_EYE[a.lensE]&&a.lensD==null&&!a.lensPu)a={...a,lensD:-1};return f.call(this,a,D,X,ec,id,hb)}}
// ---- Contact Lenses UI: the new eye artworks (old pattern lenses kept below for existing saves) ------------------------
function ceThumb(k,uid){const ec=apEyeC({...ui.draft,lens:null});return`<svg viewBox="-1.5 -1.05 3 2.1" width="72" height="50"><defs><clipPath id="${uid}e"><path d="M-1.4 .1Q-1 -.95 0 -.98Q1 -.95 1.42 -.2Q1.1 .9 0 .95Q-1.1 .9 -1.4 .1Z"/></clipPath></defs><g clip-path="url(#${uid}e)"><g transform="scale(.92 .88)">${ceArt(k,ec,uid)}</g></g><path d="M-1.45 .05Q-1 -1 0 -1.02Q1 -1 1.46 -.25" fill="none" stroke="#2b1a26" stroke-width=".14" stroke-linecap="round"/></svg>`}
function ceSet(k){const d=ui.draft;if(!d)return;if(k==null)delete d.lensE;else{d.lensE=k;delete d.lensD;delete d.lensPu}render()}
{const f=faLensHtml;faLensHtml=function(){const d=ui.draft,T=FA_T;try{
 const tiles=CL_EYE.map((E,i)=>`<button class="tb ${d.lensE===i?'on':''}" onclick="ceSet(${i})">${ceThumb(i,'ce'+i)}<small>${T(E.n,E.th)}</small></button>`).join('');
 const old=d.lensD!=null||d.lensPu?`<div class="c"><p class="st">${T('This character wears an older pattern lens.','ตัวละครนี้ใส่เลนส์ลายแบบเก่าอยู่')}</p><button class="b s" onclick="faSet('lensD',null);faSet('lensPu',null)">${T('Remove pattern lens','ถอดเลนส์ลายแบบเก่า')}</button></div>`:'';
 return`${faBar('lens')}<div class="c"><b>${T('Contact Lenses','คอนแทคเลนส์')}</b><p class="st">${T("Each lens is a complete, different eye artwork — iris size, layers, rings, texture, pupil, shading and highlights. The eye shape, size and position stay the character's own; the colour comes from the Eye Color tab.",'เลนส์แต่ละแบบคือดวงตาคนละแบบทั้งดวง ทั้งขนาดม่านตา ชั้น วง ลาย รูม่านตา เงา และไฮไลต์ รูปตา ขนาด และตำแหน่งยังเป็นของตัวละครเดิม สีใช้จากแท็บสีตา')}</p>
 <div class="row"><button class="b s ${d.lensE==null?'p':''}" onclick="ceSet(null)">${T('No lens (original eyes)','ไม่ใส่เลนส์ (ตาเดิม)')}</button><button class="b s" onclick="ui.apCat='eyecol';render()">${T('Eye Color…','สีตา…')}</button></div></div>${old}
 <div class="c"><b>${T('Eye designs','แบบดวงตา')}</b><div class="th apth cldes">${tiles}</div></div>
 <div class="c"><b>${T('Lens settings','ปรับเลนส์')}</b>${faSliders([['lensS','Iris size','ขนาดม่านตา',-5,5]])}</div>`}catch(e){console.error(e);return f.apply(this,arguments)}}}
try{FA_K.lens.push('lensE')}catch(e){}
try{Object.assign(I18N_TH,Object.fromEntries(CL_EYE.map(E=>[E.n,E.th])))}catch(e){}
