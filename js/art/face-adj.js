// =====================================================================================
//  Facial adjustment (eyes / eyebrows / mouth position & scale) + Contact Lenses
//  Stored per character on the appearance (all optional, missing = 0 = the asset as drawn, so every old character
//  and save looks exactly the same):
//   eyes   feS size · feX horizontal · feY vertical · feSp spacing · feD depth (1 = drawn over the front hair)
//          feLX/feLY/feRX/feRY optional independent left / right offsets
//   brows  fbS size · fbX horizontal · fbY vertical · fbSp spacing · fbA angle (mirrored, so it stays symmetric)
//   mouth  fmS size · fmX horizontal · fmY vertical · fmW width · fmH height
//   lens   lens index (CL_LIST) · lensB brightness · lensI intensity · lensS iris size · lensP pattern (CL_PAT)
//  The values move / scale / re-space the actual eye, brow and mouth geometry (eye size and spacing are fed into
//  the eye drawing itself; the iris size is fed into the eye geometry), not a filter on top.
// =====================================================================================
const FA_K={eyes:['feS','feX','feY','feSp','feD','feLX','feLY','feRX','feRY'],brows:['fbS','fbX','fbY','fbSp','fbA'],mouth:['fmS','fmX','fmY','fmW','fmH'],lens:['lens','lensB','lensI','lensS','lensP']};
const faV=(a,k,lo=-10,hi=10)=>{const v=+(a&&a[k]);return Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):0};
let FA_CUR=null;
// ---- contact lenses -----------------------------------------------------------------------------------------------------------
const CL_LIST=[
 ['Dark Brown','น้ำตาลเข้ม','#4a2a18','#a8784e','n'],['Light Brown','น้ำตาลอ่อน','#8a5a32','#e0b07e','n'],['Hazel','เฮเซล','#6e5a2a','#c8b46a','n'],['Amber','อำพัน','#a8641a','#ffc46a','n'],
 ['Honey','น้ำผึ้ง','#b07a2a','#ffd890','n'],['Dark Gray','เทาเข้ม','#3e434c','#9aa2ae','n'],['Light Gray','เทาอ่อน','#7d8794','#e1e6ec','n'],['Blue','ฟ้า','#2f62b8','#9ccaff','n'],['Green','เขียว','#2e7d4e','#9fe0b6','n'],
 ['Violet','ม่วงไวโอเล็ต','#5b2fb0','#c6a4ff','i'],['Lavender','ลาเวนเดอร์','#8a6ad0','#e6d6ff','i'],['Pink','ชมพู','#d0508a','#ffc0dc','i'],['Rose','โรส','#b0385a','#ff9fb8','i'],
 ['Aqua','อควา','#1f9fb8','#a6f2ff','i'],['Turquoise','เทอร์ควอยซ์','#14a08a','#8ff0dc','i'],['Emerald','มรกต','#0e8a52','#7ef0b0','i'],['Sapphire','ไพลิน','#1b3fa8','#7fa6ff','i'],
 ['Silver','เงิน','#8a93a0','#f4f7fb','i'],['Gold','ทอง','#b08a1a','#ffe680','i']];
const CL_PAT=[['None','ไม่มี'],['Gradient Iris','ไล่สี'],['Two-Tone Iris','สองโทน'],['Star Pattern','ลายดาว'],['Heart Pattern','ลายหัวใจ'],['Galaxy Pattern','ลายกาแล็กซี'],['Crystal Pattern','ลายคริสตัล'],['Ring Pattern','ลายวงแหวน'],['Multiple Color Effects','หลายสี']];
function clCols(a){const L=CL_LIST[a.lens|0];if(a.lens==null||!L)return null;let c1=L[2],c2=L[3];const b=faV(a,'lensB',-5,5),i=faV(a,'lensI',-5,5);
 if(b>0){c1=mixc(c1,'#ffffff',b*.08);c2=mixc(c2,'#ffffff',b*.08)}else if(b<0){c1=mixc(c1,'#0a0610',-b*.1);c2=mixc(c2,'#0a0610',-b*.08)}
 if(i<0){c1=mixc(c1,'#8a8a90',-i*.12);c2=mixc(c2,'#c8c8cc',-i*.12)}else if(i>0){c1=mixc(c1,L[2],0);c2=mixc(c2,L[2],i*.05)}return[L[0],c1,c2]}
{const f=apEyeC;apEyeC=function(a){try{const c=a&&clCols(a);if(c)return c}catch(e){}return f.apply(this,arguments)}}
function clPattern(p,cx,cy,rx,ry,ec,id,k){const c1=ec[1],c2=ec[2],lt=mixc(c2,'#ffffff',.5),q=N2;let s='';
 switch(p){
  case 1:s=`<linearGradient id="${id}lg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mixc(c1,'#120818',.4)}"/><stop offset=".55" stop-color="${c1}" stop-opacity=".2"/><stop offset="1" stop-color="${lt}"/></linearGradient><ellipse cx="${q(cx)}" cy="${q(cy)}" rx="${q(rx)}" ry="${q(ry)}" fill="url(#${id}lg${k})" opacity=".75"/>`;break;
  case 2:s=`<path d="M${q(cx-rx)} ${q(cy)}A${q(rx)} ${q(ry)} 0 0 0 ${q(cx+rx)} ${q(cy)}Z" fill="${mixc(c2,'#ff9ec8',.35)}" opacity=".55"/>`;break;
  case 3:{const r=rx*.42;s=`<path d="${[0,1,2,3,4,5,6,7,8,9].map(i=>{const t=-Math.PI/2+i*Math.PI/5,R=i%2?r*.42:r;return(i?'L':'M')+q(cx+Math.cos(t)*R)+' '+q(cy+Math.sin(t)*R*ry/rx)}).join('')}Z" fill="${lt}" opacity=".92"/>`;break}
  case 4:{const r=rx*.36;s=`<path d="M${q(cx)} ${q(cy+r*.9)}C${q(cx-r*1.6)} ${q(cy-r*.1)} ${q(cx-r*.7)} ${q(cy-r*1.2)} ${q(cx)} ${q(cy-r*.4)}C${q(cx+r*.7)} ${q(cy-r*1.2)} ${q(cx+r*1.6)} ${q(cy-r*.1)} ${q(cx)} ${q(cy+r*.9)}Z" fill="${mixc(lt,'#ff8fbf',.4)}" opacity=".92"/>`;break}
  case 5:s=`<ellipse cx="${q(cx)}" cy="${q(cy)}" rx="${q(rx)}" ry="${q(ry)}" fill="#3a1d6e" opacity=".35"/><path d="M${q(cx-rx*.6)} ${q(cy+ry*.2)}Q${q(cx)} ${q(cy-ry*.6)} ${q(cx+rx*.6)} ${q(cy-ry*.1)}" stroke="${lt}" stroke-width="${q(rx*.12)}" fill="none" opacity=".5"/>`+[[-.5,.35],[.45,.4],[-.2,-.5],[.3,-.25],[.05,.6],[-.6,-.1]].map(([u,v])=>`<circle cx="${q(cx+u*rx)}" cy="${q(cy+v*ry)}" r="${q(rx*.06)}" fill="#fff" opacity=".9"/>`).join('');break;
  case 6:s=`<path d="M${q(cx)} ${q(cy-ry*.8)}L${q(cx+rx*.7)} ${q(cy)}L${q(cx)} ${q(cy+ry*.8)}L${q(cx-rx*.7)} ${q(cy)}ZM${q(cx-rx*.7)} ${q(cy)}H${q(cx+rx*.7)}M${q(cx)} ${q(cy-ry*.8)}V${q(cy+ry*.8)}" stroke="${lt}" stroke-width="${q(rx*.05)}" fill="${lt}" fill-opacity=".12" opacity=".85"/>`;break;
  case 7:s=`<ellipse cx="${q(cx)}" cy="${q(cy)}" rx="${q(rx*.94)}" ry="${q(ry*.94)}" fill="none" stroke="${mixc(c1,'#120818',.6)}" stroke-width="${q(rx*.12)}"/><ellipse cx="${q(cx)}" cy="${q(cy)}" rx="${q(rx*.62)}" ry="${q(ry*.62)}" fill="none" stroke="${lt}" stroke-width="${q(rx*.07)}" opacity=".8"/>`;break;
  case 8:s=[['#ff8fc8',0],['#8fd8ff',2.1],['#ffe08a',4.2]].map(([c,t])=>`<path d="M${q(cx)} ${q(cy)}L${q(cx+Math.cos(t)*rx)} ${q(cy+Math.sin(t)*ry)}A${q(rx)} ${q(ry)} 0 0 1 ${q(cx+Math.cos(t+2.1)*rx)} ${q(cy+Math.sin(t+2.1)*ry)}Z" fill="${c}" opacity=".38"/>`).join('');break}
 if(!s)return'';return s+`<ellipse cx="${q(cx-rx*.36)}" cy="${q(cy-ry*.42)}" rx="${q(rx*.26)}" ry="${q(ry*.2)}" fill="#fff" opacity=".9"/>`}

// ---- eyes -------------------------------------------------------------------------------------------------------------------------
{const f=eyes;eyes=function(a,D,X,ec,id,hb){const has=FA_K.eyes.some(k=>a&&a[k])||(a&&(a.lensS||a.lensP||a.lensD!=null||a.lensPu));if(!has)return f.apply(this,arguments);
 const es=D.es*(1+faV(a,'feS')*.03),sp=D.sp+faV(a,'feSp')*.32,D2={...D,es,sp},k=a.ey,g0=EYG[k]||EYG[0],ls=faV(a,'lensS',-5,5);
 if(ls&&EYG[k]){EYG[k]=g0.slice();EYG[k][3]=g0[3]*(1+ls*.04)}
 let s;try{s=f.call(this,a,D2,X,ec,id,hb)}finally{if(EYG[k]!==g0&&k!=null)EYG[k]=g0}
 const g=EYG[k]||EYG[0],w=g[0]*es,h=g[1]*es,ir=g[3]*(1+ls*.04),p=faV(a,'lensP',0,8),q=N2;
 const pat=(c,d,kk)=>(a.lensD!=null||a.lensPu)&&s.includes(`id="${id}c${kk}"`)?`<g clip-path="url(#${id}c${kk})">${clDesign(a,c+d*w*.04,61.5+h*.04,w*.8*ir,h*.66*ir,ec,id+'k'+kk)}</g>`:p&&s.includes(`id="${id}c${kk}"`)?`<g clip-path="url(#${id}c${kk})">${clPattern(p,c+d*w*.04,61.5+h*.04+(g[7]||0)*0,w*.8*ir,h*.66*ir,ec,id,kk)}</g>`:'';
 const gx=faV(a,'feX')*.3,gy=faV(a,'feY')*.3,cut=s.indexOf(`<clipPath id="${id}c1"`);
 let L=cut>0?s.slice(0,cut):s,R=cut>0?s.slice(cut):'';L+=pat(35.4-sp,-1,0);R+=R?pat(64.6+sp,1,1):'';
 const tr=(x,y)=>x||y?` transform="translate(${q(x)} ${q(y)})"`:'';
 return'<!--fe-->'+`<g${tr(gx+faV(a,'feLX')*.3,gy+faV(a,'feLY')*.3)}>${L}</g>`+(R?`<g${tr(gx+faV(a,'feRX')*.3,gy+faV(a,'feRY')*.3)}>${R}</g>`:'')+'<!--/fe-->'}}
// depth: 1 = eyes drawn over the front hair (see-through fringe); default = under the fringe
{const f=headParts;headParts=function(m,ex,id,opt={}){const a=opt.a||apEff(m),c0=FA_CUR;FA_CUR=a;let H;try{H=f.apply(this,arguments)}finally{FA_CUR=c0}
 try{if(a&&faV(a,'feD',0,1)==1){const i0=H.feat.indexOf('<!--fe-->'),i1=H.feat.indexOf('<!--/fe-->');if(i0>=0&&i1>i0)H.bangs+=`<g opacity=".9">${H.feat.slice(i0+9,i1).split(`id="${id}c`).join(`id="${id}dc`).split(`#${id}c`).join(`#${id}dc`).split(`id="${id}lg`).join(`id="${id}dlg`).split(`#${id}lg`).join(`#${id}dlg`)}</g>`}}catch(e){}
 return H}}
// ---- eyebrows -------------------------------------------------------------------------------------------------------------------
{const f=brows;brows=function(a,D,X,bc){if(!FA_K.brows.some(k=>a&&a[k]))return f.apply(this,arguments);const sp=D.sp+faV(a,'fbSp')*.3,s=f.call(this,a,{...D,sp},X,bc),P=s.split('<path').filter(Boolean).map(x=>'<path'+x);if(P.length!=2)return s;
 const sc=1+faV(a,'fbS')*.035,an=faV(a,'fbA')*1.6,x=faV(a,'fbX')*.3,y=faV(a,'fbY')*.3,cy=45,q=N2;
 return[[35.4-sp,-1],[64.6+sp,1]].map(([c,d],i)=>`<g transform="translate(${q(c+x)} ${q(cy+y)}) rotate(${q(an*d)}) scale(${q(sc)}) translate(${q(-c)} ${-cy})">${P[i]}</g>`).join('')}}
// ---- mouth ------------------------------------------------------------------------------------------------------------------------
const faMouth=s=>{const a=FA_CUR;if(!a||!FA_K.mouth.some(k=>a[k]))return s;const sc=1+faV(a,'fmS')*.04,sx=sc*(1+faV(a,'fmW')*.04),sy=sc*(1+faV(a,'fmH')*.05),q=N2;
 return`<g transform="translate(${q(50+faV(a,'fmX')*.25)} ${q(76+faV(a,'fmY')*.3)}) scale(${q(sx)} ${q(sy)}) translate(-50 -76)">${s}</g>`};
{const f=mouthX;mouthX=function(){return faMouth(f.apply(this,arguments))}}
try{APMT.forEach(x=>{const f=x[1];x[1]=function(){return faMouth(f.apply(this,arguments))}})}catch(e){}

// ---- random applicants: small, natural variation + some lenses -------------------------------------------------------------------
const faR=(n)=>Math.round((Math.random()*2-1)*n);
function faRand(a){a.feS=faR(2);a.feSp=faR(2);a.feY=faR(1);a.fbS=faR(2);a.fbY=faR(1);a.fbA=faR(1);a.fmS=faR(2);a.fmW=faR(2);a.fmY=faR(1);
 const r=Math.random();if(r<.2)a.lensD=Math.floor(Math.random()*9);else if(r<.27)a.lensD=9+Math.floor(Math.random()*18);if(a.lensD>=9&&Math.random()<.25)a.lensPu=1+Math.floor(Math.random()*8);
 Object.keys(a).forEach(k=>{if(a[k]===0&&/^(fe|fb|fm)[A-Z]/.test(k))delete a[k]});return a}
{const f=rapp;rapp=function(){const a=f.apply(this,arguments);try{faRand(a)}catch(e){}return a}}
// ---- appearance editor: Eye / Brow / Mouth position & Contact Lenses ---------------------------------------------------------------
const FA_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const FA_SL={
 eyes:[['feS','Eye size','ขนาดตา'],['feX','Horizontal position','ตำแหน่งแนวนอน'],['feY','Vertical position','ตำแหน่งแนวตั้ง'],['feSp','Eye spacing','ระยะห่างตา']],
 eyesLR:[['feLX','Left eye ← →','ตาซ้าย ซ้าย-ขวา'],['feLY','Left eye ↑ ↓','ตาซ้าย ขึ้น-ลง'],['feRX','Right eye ← →','ตาขวา ซ้าย-ขวา'],['feRY','Right eye ↑ ↓','ตาขวา ขึ้น-ลง']],
 brows:[['fbS','Eyebrow size','ขนาดคิ้ว'],['fbX','Horizontal position','ตำแหน่งแนวนอน'],['fbY','Vertical position','ตำแหน่งแนวตั้ง'],['fbSp','Eyebrow spacing','ระยะห่างคิ้ว'],['fbA','Eyebrow angle','มุมคิ้ว']],
 mouth:[['fmS','Mouth size','ขนาดปาก'],['fmX','Horizontal position','ตำแหน่งแนวนอน'],['fmY','Vertical position','ตำแหน่งแนวตั้ง'],['fmW','Mouth width','ความกว้างปาก'],['fmH','Mouth height','ความสูงปาก']],
 lens:[['lensB','Iris brightness','ความสว่างม่านตา',-5,5],['lensI','Color intensity','ความเข้มสี',-5,5],['lensS','Iris size','ขนาดม่านตา',-5,5]]};
function faHist(){const H=ui.faH=ui.faH||{u:[],r:[]};H.u.push(JSON.stringify(ui.draft));if(H.u.length>60)H.u.shift();H.r=[]}
function faUndo(){const H=ui.faH;if(!H||!H.u.length||!ui.draft)return;H.r.push(JSON.stringify(ui.draft));ui.draft=JSON.parse(H.u.pop());render()}
function faRedo(){const H=ui.faH;if(!H||!H.r.length||!ui.draft)return;H.u.push(JSON.stringify(ui.draft));ui.draft=JSON.parse(H.r.pop());render()}
function faPrev(){try{const el=document.querySelector('.approw');if(el){const t=document.createElement('div');t.innerHTML=apPrevHtml();el.replaceWith(t.firstElementChild)}}catch(e){}}
function faLive(k,v){if(!ui.draft)return;if(!ui.faLiveK){faHist();ui.faLiveK=1}v=+v;if(v)ui.draft[k]=v;else delete ui.draft[k];const o=document.getElementById('fav_'+k);if(o)o.textContent=v;faPrev()}
function faDone(){ui.faLiveK=0;render()}
function faSet(k,v){if(!ui.draft)return;faHist();if(v==null||v==='')delete ui.draft[k];else ui.draft[k]=+v;render()}
function faReset(grp){if(!ui.draft)return;faHist();(grp=='all'?[].concat(...Object.values(FA_K)):FA_K[grp]).forEach(k=>delete ui.draft[k]);render()}
function faSliders(L){const d=ui.draft;return`<div class="fasl">${L.map(([k,en,th,lo=-10,hi=10])=>`<label><span>${FA_T(en,th)} <b id="fav_${k}">${d[k]||0}</b></span><input type="range" min="${lo}" max="${hi}" step="1" value="${d[k]||0}" oninput="faLive('${k}',this.value)" onchange="faDone()"></label>`).join('')}</div>`}
function faBar(grp){const H=ui.faH||{u:[],r:[]};return`<div class="row fabar"><button class="b s" ${H.u.length?'':'disabled'} onclick="faUndo()">${FA_T('Undo','ย้อนกลับ')}</button><button class="b s" ${H.r.length?'':'disabled'} onclick="faRedo()">${FA_T('Redo','ทำซ้ำ')}</button><button class="b s" onclick="faReset('${grp}')">${FA_T('Reset','รีเซ็ต')}</button><button class="b s" onclick="faReset('all')">${FA_T('Reset all','รีเซ็ตทั้งหมด')}</button></div>`}
function faLensHtml(){const d=ui.draft,cur=d.lens;const sw=(L,i)=>`<button class="tb ${cur===i?'on':''}" onclick="faSet('lens',${i})"><span class="fasw" style="background:radial-gradient(circle at 40% 35%,${L[3]},${L[2]} 70%)"></span><small>${FA_T(L[0],L[1])}</small></button>`;
 const grp=(t,f)=>`<div class="c"><b>${t}</b><div class="th apth">${CL_LIST.map((L,i)=>L[4]==f?sw(L,i):'').join('')}</div></div>`;
 return`${faBar('lens')}<div class="c"><b>${FA_T('Contact Lenses','คอนแทคเลนส์')}</b><p class="st">${FA_T('Changes the iris colour and pattern only — the eye shape stays as chosen. Works for every character.','เปลี่ยนเฉพาะสีและลายม่านตา รูปตายังเป็นแบบที่เลือกไว้ ใช้ได้กับทุกตัวละคร')}</p><button class="b s ${cur==null?'p':''}" onclick="faSet('lens',null)">${FA_T('No lenses (natural eye colour)','ไม่ใส่เลนส์ (สีตาเดิม)')}</button></div>
 ${grp(FA_T('Natural Colors','สีธรรมชาติ'),'n')}${grp(FA_T('Idol Colors','สีไอดอล'),'i')}
 <div class="c"><b>${FA_T('Special Designs','ลายพิเศษ')}</b><div class="th apth">${CL_PAT.map((P,i)=>`<button class="tb ${(d.lensP|0)==i?'on':''}" onclick="faSet('lensP',${i||'null'})">${pt(apPM({lens:cur==null?11:cur,lensP:i}),64,0,'18 40 64 36')}<small>${FA_T(P[0],P[1])}</small></button>`).join('')}</div><p class="st">${FA_T('Patterns combine with any lens colour (without a lens colour they use a pink lens).','ลายใช้ร่วมกับสีเลนส์ใดก็ได้ (ถ้าไม่เลือกสี จะใช้เลนส์สีชมพู)')}</p></div>
 <div class="c"><b>${FA_T('Lens settings','ปรับเลนส์')}</b>${faSliders(FA_SL.lens)}</div>`}
{const f=apBody;apBody=function(cat){try{const d=ui.draft;if(d){
 if(cat=='eyeadj')return`${faBar('eyes')}<div class="c"><b>${FA_T('Eye position & size','ตำแหน่งและขนาดตา')}</b><p class="st">${FA_T('Both eyes move together (symmetric) unless you use the left / right fine-tuning below.','ตาสองข้างขยับพร้อมกัน (สมมาตร) เว้นแต่ใช้การปรับแยกซ้าย/ขวาด้านล่าง')}</p>${faSliders(FA_SL.eyes)}<label class="row st"><input type="checkbox" ${d.feD==1?'checked':''} onchange="faSet('feD',this.checked?1:null)"> ${FA_T('Eye depth: draw the eyes over the front hair','ความลึกของตา: แสดงตาทับผมหน้า')}</label></div><div class="c"><b>${FA_T('Left / right fine-tuning (optional)','ปรับซ้าย/ขวาแยกกัน (ไม่บังคับ)')}</b>${faSliders(FA_SL.eyesLR)}</div>`;
 if(cat=='browadj')return`${faBar('brows')}<div class="c"><b>${FA_T('Eyebrow position & size','ตำแหน่งและขนาดคิ้ว')}</b><p class="st">${FA_T('Both eyebrows together; the angle is mirrored so the face stays symmetric.','คิ้วสองข้างพร้อมกัน มุมคิ้วจะสะท้อนกันเพื่อให้หน้าสมมาตร')}</p>${faSliders(FA_SL.brows)}</div>`;
 if(cat=='mouthadj')return`${faBar('mouth')}<div class="c"><b>${FA_T('Mouth position & size','ตำแหน่งและขนาดปาก')}</b>${faSliders(FA_SL.mouth)}</div>`;
 if(cat=='lens')return faLensHtml()}}catch(e){console.error(e)}return f.apply(this,arguments)}}
try{const i=AP_CATS.findIndex(c=>c[0]=='mouth');AP_CATS.splice(i+1,0,['eyeadj','Eye Position'],['browadj','Eyebrow Position'],['mouthadj','Mouth Position'],['lens','Contact Lenses'])}catch(e){}
try{const T={'Eye Position':'ตำแหน่งตา','Eyebrow Position':'ตำแหน่งคิ้ว','Mouth Position':'ตำแหน่งปาก','Contact Lenses':'คอนแทคเลนส์'};CL_LIST.forEach(x=>T[x[0]]=x[1]);CL_PAT.forEach(x=>T[x[0]]=x[1]);Object.assign(I18N_TH,T)}catch(e){}
