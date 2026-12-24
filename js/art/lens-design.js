// =====================================================================================
//  Contact Lenses = iris DESIGNS (not colours). The colour always comes from the existing Eye Color system
//  (apEyeC); a design draws its own pattern / texture / pupil inside the iris of every eye shape, clipped to the eye,
//  following eye size / position / left-right adjustments. Stored per character:
//   lensD design (CL_DES) · lensPu pupil (CL_PU, 0 = normal) · lensPI pattern intensity · lensDV iris detail
//   visibility · lensFX decorative effect intensity (−5..5) · lensS iris size (face-adj.js).
//  Older keys (lens = colour lens, lensP = old pattern) still render for saves that have them.
// =====================================================================================
const CL_DES=[
 ['Natural Detailed Iris','ม่านตาธรรมชาติละเอียด','n'],['Double Iris Ring','วงม่านตาคู่','n'],['Thick Limbal Ring','ขอบม่านตาหนา','n'],['Thin Limbal Ring','ขอบม่านตาบาง','n'],['Radial Iris Pattern','ลายรัศมี','n'],
 ['Sunburst Iris','ลายแสงอาทิตย์','n'],['Concentric Circle Iris','วงซ้อน','n'],['Gradient Iris Texture','ไล่เฉดมีลาย','n'],['Detailed Multi-Ring Iris','หลายวงละเอียด','n'],
 ['Star Iris','ม่านตาดาว','f'],['Heart Iris','ม่านตาหัวใจ','f'],['Galaxy Iris','ม่านตากาแล็กซี','f'],['Crystal Iris','ม่านตาคริสตัล','f'],['Diamond Iris','ม่านตาเพชร','f'],
 ['Flower Iris','ม่านตาดอกไม้','f'],['Snowflake Iris','ม่านตาเกล็ดหิมะ','f'],['Butterfly Iris','ม่านตาผีเสื้อ','f'],['Moon Iris','ม่านตาพระจันทร์','f'],['Glitter Iris','ม่านตากลิตเตอร์','f'],
 ['Twinkle Iris','ม่านตาระยิบระยับ','i'],['Jewel Iris','ม่านตาอัญมณี','i'],['Holographic Iris','ม่านตาโฮโลแกรม','i'],['Prism Iris','ม่านตาปริซึม','i'],['Shimmer Iris','ม่านตาชิมเมอร์','i'],
 ['Magical Girl Iris','ม่านตาสาวน้อยเวทมนตร์','i'],['Sparkling Idol Iris','ม่านตาไอดอลประกาย','i'],['Dreamy Iris','ม่านตาฝันหวาน','i']];
const CL_PU=[['Normal pupil','รูม่านตาปกติ'],['Star-shaped pupil','รูม่านตารูปดาว'],['Heart-shaped pupil','รูม่านตารูปหัวใจ'],['Diamond-shaped pupil','รูม่านตารูปเพชร'],['Cross-shaped pupil','รูม่านตารูปกากบาท'],
 ['Flower-shaped pupil','รูม่านตารูปดอกไม้'],['Crescent-shaped pupil','รูม่านตารูปพระจันทร์เสี้ยว'],['Slit pupil','รูม่านตาแนวตั้ง'],['Double-ring pupil','รูม่านตาวงคู่']];
const clQ=n=>+(+n).toFixed(3);
const clStar=(x,y,R,r,n=5,rot=-Math.PI/2)=>'M'+Array.from({length:n*2},(_,i)=>{const t=rot+i*Math.PI/n,q=i%2?r:R;return clQ(x+Math.cos(t)*q)+' '+clQ(y+Math.sin(t)*q)}).join('L')+'Z';
const clHeart=(x,y,s)=>`M${clQ(x)} ${clQ(y+s*.9)}C${clQ(x-s*1.6)} ${clQ(y-s*.1)} ${clQ(x-s*.7)} ${clQ(y-s*1.2)} ${clQ(x)} ${clQ(y-s*.4)}C${clQ(x+s*.7)} ${clQ(y-s*1.2)} ${clQ(x+s*1.6)} ${clQ(y-s*.1)} ${clQ(x)} ${clQ(y+s*.9)}Z`;
const clRh=(x,y,w,h)=>`M${clQ(x)} ${clQ(y-h)}L${clQ(x+w)} ${clQ(y)}L${clQ(x)} ${clQ(y+h)}L${clQ(x-w)} ${clQ(y)}Z`;
const clSpk=(x,y,r)=>clStar(x,y,r,r*.28,4);
const clRing=(r,w,c,o)=>`<circle r="${r}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
const clRays=(n,r0,r1,w,c,o,ph=0)=>`<path d="${Array.from({length:n},(_,i)=>{const t=ph+i*2*Math.PI/n;return`M${clQ(Math.cos(t)*r0)} ${clQ(Math.sin(t)*r0)}L${clQ(Math.cos(t)*r1)} ${clQ(Math.sin(t)*r1)}`}).join('')}" stroke="${c}" stroke-width="${w}" opacity="${o}" stroke-linecap="round"/>`;
const clAround=(n,r,fn,ph=-Math.PI/2)=>Array.from({length:n},(_,i)=>{const t=ph+i*2*Math.PI/n;return fn(Math.cos(t)*r,Math.sin(t)*r,i,t)}).join('');
const clSeed=i=>{const x=Math.sin(i*12.9898+4.1)*43758.5453;return x-Math.floor(x)};
// unit-circle artwork (iris radius 1). P = pattern layer, X = decorative sparkle layer
function clArt(d,c1,c2,uid){const dk=mixc(c1,'#120818',.55),lt=mixc(c2,'#ffffff',.45),W='#fff',P=[],X=[];
 switch(d){
  case 0:P.push(clRays(30,.36,.96,.03,dk,.45),clRays(15,.42,.86,.05,lt,.45,.1),clRing(.95,.08,dk,.75));break;
  case 1:P.push(clRing(.93,.1,dk,.85),clRing(.6,.09,dk,.8),clRing(.77,.05,lt,.7));break;
  case 2:P.push(clRing(.86,.28,dk,.92));break;
  case 3:P.push(clRing(.96,.06,dk,.95),clRing(.88,.025,lt,.6));break;
  case 4:P.push(clRays(40,.3,.97,.035,lt,.7),clRays(20,.3,.8,.03,dk,.4,.08));break;
  case 5:P.push(`<path d="${clStar(0,0,.97,.55,16)}" fill="${lt}" opacity=".55"/>`,`<path d="${clStar(0,0,.75,.45,16,0)}" fill="${dk}" opacity=".35"/>`);break;
  case 6:[.32,.48,.64,.8,.95].forEach((r,i)=>P.push(clRing(r,.06,i%2?lt:dk,.75)));break;
  case 7:P.push(`<defs><linearGradient id="${uid}g" x1="0" y1="-1" x2="0" y2="1" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${dk}"/><stop offset=".55" stop-color="${c1}" stop-opacity="0"/><stop offset="1" stop-color="${lt}"/></linearGradient></defs><circle r="1" fill="url(#${uid}g)" opacity=".85"/>`,clRays(24,.4,.9,.02,lt,.5));break;
  case 8:[.4,.5,.6,.7,.8,.9].forEach((r,i)=>P.push(clRing(r,.025,i%2?lt:dk,.7)));P.push(clAround(12,.75,(x,y)=>`<circle cx="${clQ(x)}" cy="${clQ(y)}" r=".04" fill="${lt}"/>`));break;
  case 9:P.push(clAround(5,.68,(x,y)=>`<path d="${clStar(x,y,.24,.1)}" fill="${lt}"/>`));X.push(`<path d="${clStar(.45,-.45,.22,.09)}" fill="${W}"/>`);break;
  case 10:P.push(clAround(6,.68,(x,y)=>`<path d="${clHeart(x,y,.16)}" fill="${mixc(lt,'#ff7fb4',.45)}"/>`));break;
  case 11:P.push(`<circle r="1" fill="#2a1450" opacity=".5"/>`,`<path d="M-.75 .2Q0 -.8 .75 -.15M-.6 .55Q.1 .1 .7 .35" stroke="${lt}" stroke-width=".14" fill="none" opacity=".6"/>`,`<path d="M-.5 -.3Q0 .3 .55 .55" stroke="#ff9ad6" stroke-width=".1" fill="none" opacity=".45"/>`);
   X.push(Array.from({length:12},(_,i)=>{const t=clSeed(i)*6.28,r=.25+clSeed(i+40)*.7;return`<circle cx="${clQ(Math.cos(t)*r)}" cy="${clQ(Math.sin(t)*r)}" r="${clQ(.03+clSeed(i+80)*.04)}" fill="#fff"/>`}).join(''));break;
  case 12:P.push(clAround(8,.97,(x,y,i,t)=>{const x2=Math.cos(t+Math.PI/4)*.97,y2=Math.sin(t+Math.PI/4)*.97;return`<path d="M0 0L${clQ(x)} ${clQ(y)}L${clQ(x2)} ${clQ(y2)}Z" fill="${i%2?lt:W}" opacity="${i%2?.35:.18}" stroke="${lt}" stroke-width=".03"/>`}),`<path d="${clRh(0,0,.6,.6)}" fill="none" stroke="${W}" stroke-width=".04" opacity=".7"/>`);break;
  case 13:P.push(`<path d="${clRh(0,0,.85,.85)}" fill="none" stroke="${lt}" stroke-width=".06"/>`,clAround(4,.68,(x,y)=>`<path d="${clRh(x,y,.13,.2)}" fill="${W}" opacity=".85"/>`,-Math.PI/4));break;
  case 14:P.push(clAround(6,.55,(x,y,i,t)=>`<ellipse cx="${clQ(x)}" cy="${clQ(y)}" rx=".36" ry=".2" transform="rotate(${clQ(t*57.3)} ${clQ(x)} ${clQ(y)})" fill="${mixc(lt,'#ffb0d4',.3)}" opacity=".7"/>`),`<circle r=".3" fill="${mixc(c2,'#ffe08a',.5)}" opacity=".7"/>`);break;
  case 15:P.push(clAround(6,0,(x,y,i,t)=>{const c=Math.cos(t),s=Math.sin(t),pt=(r,o)=>`${clQ(c*r-s*o)} ${clQ(s*r+c*o)}`;return`<path d="M${pt(.3,0)}L${pt(.92,0)}M${pt(.6,0)}L${pt(.76,.14)}M${pt(.6,0)}L${pt(.76,-.14)}" stroke="${W}" stroke-width=".06" stroke-linecap="round" opacity=".85"/>`}));break;
  case 16:P.push([-1,1].map(sg=>`<path d="M${sg*.12} .55C${sg*.75} .05 ${sg*.95} .5 ${sg*.55} .78C${sg*.85} .95 ${sg*.4} 1.05 ${sg*.12} .62Z" fill="${mixc(lt,'#c9a2ff',.35)}" opacity=".8"/>`).join(''),`<path d="M0 .5V.85" stroke="${dk}" stroke-width=".06"/>`,
   [-1,1].map(sg=>`<path d="M${sg*.1} -.6C${sg*.6} -.95 ${sg*.85} -.6 ${sg*.45} -.42C${sg*.7} -.25 ${sg*.35} -.15 ${sg*.1} -.45Z" fill="${mixc(lt,'#c9a2ff',.35)}" opacity=".7"/>`).join(''));break;
  case 17:P.push(`<path d="M.15 -.9A.85 .85 0 1 0 .9 .2A.62 .62 0 1 1 .15 -.9Z" fill="${mixc(lt,'#ffe9a0',.4)}" opacity=".8"/>`);X.push(`<path d="${clStar(.55,-.45,.14,.06)}" fill="${W}"/><path d="${clStar(.62,.5,.09,.04)}" fill="${W}"/>`);break;
  case 18:X.push(Array.from({length:22},(_,i)=>{const t=clSeed(i+3)*6.28,r=.2+clSeed(i+50)*.75;return`<circle cx="${clQ(Math.cos(t)*r)}" cy="${clQ(Math.sin(t)*r)}" r="${clQ(.025+clSeed(i+9)*.05)}" fill="${i%3?W:lt}"/>`}).join(''));P.push(clRing(.95,.05,dk,.6));break;
  case 19:X.push(`<path d="${clSpk(-.4,-.4,.38)}" fill="${W}"/><path d="${clSpk(.5,.35,.24)}" fill="${W}"/><path d="${clSpk(.45,-.55,.14)}" fill="${W}"/><path d="${clSpk(-.55,.5,.12)}" fill="${W}"/>`);break;
  case 20:{const oct=r=>'M'+Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4;return clQ(Math.cos(t)*r)+' '+clQ(Math.sin(t)*r)}).join('L')+'Z';P.push(`<path d="${oct(.95)}" fill="${dk}" opacity=".35"/><path d="${oct(.7)}" fill="${lt}" opacity=".4"/><path d="${oct(.45)}" fill="${W}" opacity=".25"/>`,clRays(8,.45,.95,.03,W,.6,Math.PI/8));break}
  case 21:P.push([['#ff8fd0',-.2],['#8fe8ff',.2],['#fff08a',.6]].map(([c,o])=>`<ellipse cx="${o-.2}" cy="${-o*.4}" rx=".9" ry=".45" transform="rotate(-30)" fill="none" stroke="${c}" stroke-width=".18" opacity=".55"/>`).join(''),clRing(.9,.05,W,.7));break;
  case 22:P.push(clAround(6,.97,(x,y,i,t)=>{const x2=Math.cos(t+Math.PI/3)*.97,y2=Math.sin(t+Math.PI/3)*.97;return`<path d="M0 0L${clQ(x)} ${clQ(y)}L${clQ(x2)} ${clQ(y2)}Z" fill="${['#ff8fa0','#ffd68a','#a8ff9a','#8fe0ff','#a89aff','#ff9ae8'][i]}" opacity=".35" stroke="#fff" stroke-width=".03"/>`}));break;
  case 23:X.push(clRays(48,.3,.95,.015,W,.55),Array.from({length:14},(_,i)=>{const t=clSeed(i+21)*6.28,r=.3+clSeed(i+7)*.6;return`<circle cx="${clQ(Math.cos(t)*r)}" cy="${clQ(Math.sin(t)*r)}" r=".035" fill="#fff"/>`}).join(''));break;
  case 24:P.push(clRing(.68,.05,lt,.9),clRing(.95,.06,dk,.7),clAround(8,.82,(x,y,i)=>i%2?`<path d="${clHeart(x,y,.09)}" fill="${mixc(lt,'#ff8fc0',.5)}"/>`:`<path d="${clStar(x,y,.12,.05)}" fill="${W}"/>`));X.push(`<path d="${clSpk(0,.5,.2)}" fill="${W}"/>`);break;
  case 25:P.push(clRing(.94,.08,dk,.85),clRing(.7,.06,lt,.8));X.push(`<path d="${clSpk(-.42,-.42,.5)}" fill="${W}"/><path d="${clSpk(.5,.42,.2)}" fill="${W}"/><circle cx=".55" cy="-.4" r=".07" fill="#fff"/>`);break;
  case 26:P.push(`<ellipse cx="-.2" cy=".3" rx=".8" ry=".55" fill="${mixc(lt,'#ffc8e8',.4)}" opacity=".35"/><ellipse cx=".25" cy="-.25" rx=".6" ry=".4" fill="${mixc(lt,'#c8e0ff',.4)}" opacity=".3"/>`,clRing(.88,.08,mixc(lt,'#ffd0f0',.4),.5));X.push(`<circle cx="-.5" cy=".5" r=".12" fill="none" stroke="#fff" stroke-width=".04"/><circle cx=".55" cy=".35" r=".07" fill="none" stroke="#fff" stroke-width=".03"/>`);break}
 return{P:P.join(''),X:X.join('')}}
function clPupil(p,c1,c2){const dk=mixc(c1,'#0a0410',.8),s=.4;switch(p){
 case 1:return`<path d="${clStar(0,0,s*1.1,s*.45)}" fill="${dk}"/>`;case 2:return`<path d="${clHeart(0,0,s*.6)}" fill="${dk}"/>`;case 3:return`<path d="${clRh(0,0,s*.75,s*1.05)}" fill="${dk}"/>`;
 case 4:return`<path d="M-.1 -.45H.1V-.1H.45V.1H.1V.45H-.1V.1H-.45V-.1H-.1Z" fill="${dk}"/>`;case 5:return clAround(5,.18,(x,y)=>`<circle cx="${clQ(x)}" cy="${clQ(y)}" r=".17" fill="${dk}"/>`)+`<circle r=".15" fill="${dk}"/>`;
 case 6:return`<path d="M.05 -.42A.42 .42 0 1 0 .38 .2A.3 .3 0 1 1 .05 -.42Z" fill="${dk}"/>`;case 7:return`<ellipse rx=".1" ry=".52" fill="${dk}"/>`;case 8:return`<circle r=".4" fill="none" stroke="${dk}" stroke-width=".09"/><circle r=".17" fill="${dk}"/>`}
 return`<ellipse rx=".34" ry=".4" fill="${dk}"/>`}
const clV=(a,k)=>faV(a,k,-5,5);
// one iris (unit art scaled to the eye's iris ellipse)
function clDesign(a,cx,cy,rx,ry,ec,uid){const c1=ec[1],c2=ec[2],d=a.lensD,pu=a.lensPu|0,pi=Math.max(.15,Math.min(1.25,.85+clV(a,'lensPI')*.13)),fx=Math.max(0,Math.min(1.3,.9+clV(a,'lensFX')*.18)),dv=clV(a,'lensDV');
 const A=d!=null&&CL_DES[d]?clArt(d,c1,c2,uid):{P:'',X:''};let s='';
 if(dv<0)s+=`<circle r="1" fill="${mixc(c1,c2,.35)}" opacity="${clQ(-dv*.16)}"/>`;else if(dv>0)s+=clRays(32,.35,.95,.02,mixc(c1,'#120818',.5),clQ(dv*.09));
 s+=`<g opacity="${clQ(pi)}">${A.P}</g>`;if(pu)s+=`<circle r=".5" fill="${mixc(c1,c2,.45)}"/>`;s+=clPupil(pu,c1,c2);
 s+=`<g opacity="${clQ(fx)}">${A.X}<ellipse cx="-.38" cy="-.42" rx=".26" ry=".2" fill="#fff" opacity=".92"/><circle cx=".36" cy=".38" r=".09" fill="#fff" opacity=".8"/></g>`;
 return`<g transform="translate(${clQ(cx)} ${clQ(cy)}) scale(${clQ(rx)} ${clQ(ry)})">${s}</g>`}
// thumbnail: a single iris disc in the character's current eye colour
function clThumb(o,uid){const ec=apEyeC({...ui.draft,lens:null}),c1=ec[1],c2=ec[2];return`<svg viewBox="-1.2 -1.2 2.4 2.4" width="52" height="52"><circle r="1.15" fill="#fff"/><circle r="1" fill="${c1}"/><circle r=".72" fill="${mixc(c1,c2,.55)}" opacity=".7"/>${clDesign({...ui.draft,...o},0,0,1,1,ec,uid)}</svg>`}
faLensHtml=function(){const d=ui.draft,T=FA_T;const tile=(lab,on,act,o,uid)=>`<button class="tb ${on?'on':''}" onclick="${act}">${clThumb(o,uid)}<small>${lab}</small></button>`;
 const grp=(t,f)=>`<div class="c"><b>${t}</b><div class="th apth cldes">${CL_DES.map((x,i)=>x[2]==f?tile(T(x[0],x[1]),d.lensD===i,`faSet('lensD',${i})`,{lensD:i},'cld'+i):'').join('')}</div></div>`;
 return`${faBar('lens')}<div class="c"><b>${T('Contact Lenses','คอนแทคเลนส์')}</b><p class="st">${T('Lenses change the iris design, pattern and pupil. The colour comes from the Eye Color tab, so changing one never resets the other.','เลนส์เปลี่ยนลวดลาย เท็กซ์เจอร์ และรูม่านตา ส่วนสีใช้จากแท็บสีตา เปลี่ยนอย่างหนึ่งจะไม่รีเซ็ตอีกอย่าง')}</p>
 <div class="row"><button class="b s ${d.lensD==null?'p':''}" onclick="faSet('lensD',null)">${T('No lens design','ไม่ใส่ลายเลนส์')}</button><button class="b s" onclick="ui.apCat='eyecol';render()">${T('Eye Color…','สีตา…')}</button></div></div>
 ${grp(T('Natural Iris Designs','ลายม่านตาธรรมชาติ'),'n')}${grp(T('Fantasy & Decorative Designs','ลายแฟนตาซีและตกแต่ง'),'f')}${grp(T('Special Idol Designs','ลายไอดอลพิเศษ'),'i')}
 <div class="c"><b>${T('Pupil Design','รูปทรงรูม่านตา')}</b><div class="th apth cldes">${CL_PU.map((x,i)=>tile(T(x[0],x[1]),(d.lensPu|0)==i,`faSet('lensPu',${i||'null'})`,{lensPu:i},'clp'+i)).join('')}</div><p class="st">${T('Works with or without an iris design.','ใช้ได้ทั้งแบบมีหรือไม่มีลายม่านตา')}</p></div>
 <div class="c"><b>${T('Lens settings','ปรับเลนส์')}</b>${faSliders([['lensPI','Pattern intensity','ความชัดของลาย',-5,5],['lensDV','Iris detail visibility','รายละเอียดม่านตา',-5,5],['lensFX','Decorative effect intensity','ความเข้มเอฟเฟกต์ประกาย',-5,5],['lensS','Iris size','ขนาดม่านตา',-5,5]])}</div>`};
FA_K.lens.push('lensD','lensPu','lensPI','lensDV','lensFX');
// Eye categories: Eye Shape → Eye Adjustment → Eye Color → Contact Lenses
{const f=apBody;apBody=function(cat){try{if(ui.draft){if(cat=='eyes'){const h=f.apply(this,arguments),p=apPicker('ecx');return h.replace(p,'')}
 if(cat=='eyecol'){const d=ui.draft;let note='';if(d.lens!=null)note=`<div class="c"><p class="st">${FA_T('This character wears an old colour lens that overrides the eye colour.','ตัวละครนี้ใส่เลนส์สีแบบเก่าที่ทับสีตาอยู่')}</p><button class="b s" onclick="faSet('lens',null)">${FA_T('Remove colour lens','ถอดเลนส์สี')}</button></div>`;
  return note+`<div class="c"><b>${FA_T('Eye Color','สีตา')}</b></div>${apPicker('ecx')}${ui.apEyeK=='lcx'?apPicker('lcx'):`<button class="b s" onclick="ui.apEyeK='lcx';render()">${FA_T('Eyelash color…','สีขนตา…')}</button>`}`}}}catch(e){console.error(e)}return f.apply(this,arguments)}}
try{const take=k=>{const i=AP_CATS.findIndex(c=>c[0]==k);return i>=0?AP_CATS.splice(i,1)[0]:null};const ey=take('eyes'),ea=take('eyeadj'),ln=take('lens');let i=AP_CATS.findIndex(c=>c[0]=='brows');if(i<0)i=AP_CATS.length-1;
 AP_CATS.splice(i+1,0,['eyes','Eye Shape'],['eyeadj','Eye Adjustment'],['eyecol','Eye Color'],['lens','Contact Lenses'])}catch(e){}
try{const T={'Eye Shape':'รูปตา','Eye Adjustment':'ปรับตา','Eye Color':'สีตา'};CL_DES.forEach(x=>T[x[0]]=x[1]);CL_PU.forEach(x=>T[x[0]]=x[1]);Object.assign(I18N_TH,T)}catch(e){}
