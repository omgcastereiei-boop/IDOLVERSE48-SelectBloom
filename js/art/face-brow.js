// =====================================================================================
//  Face shapes & eyebrows expansion
//  · 27 new face silhouettes (shared, male-leaning and female-leaning sets). Each one changes the real outline:
//    cheek bulge and its height, jaw width, jaw-corner height, chin width and chin length. The temples stay where
//    they were, so every hairstyle, ear and expression still fits.
//  · 12 new eyebrow shapes + independent adjustments stored on the appearance (both brows together, symmetric):
//    ap.bth thickness 0-4 (Very thin..Very thick, default 2), ap.bln length 0-2 (default 1),
//    ap.bhy height −3..3, ap.bag angle −3..3, ap.bsp spacing −3..3 (all default 0 = the shape as drawn).
//  Old characters have none of these keys and draw exactly as before.
// =====================================================================================
// [name, Thai, cheek bulge, bulge y, jaw half-width, jaw-corner y, chin half-width, chin y, set]
const FB_FACES=[
 ['Oval Face','หน้ารูปไข่',.4,56,18,74,4.6,85.5,'s'],['Round Face','หน้ากลม',1.6,60,21,75,6.5,84,'s'],['Soft V-Line Face','หน้าวีนุ่ม',.3,55,17,72,3.6,86.5,'s'],
 ['Sharp V-Line Face','หน้าวีคม',0,54,15.5,71,2.6,87.5,'s'],['Square Face','หน้าเหลี่ยม',.6,58,22.5,78.5,7.5,85,'s'],['Heart-Shaped Face','หน้ารูปหัวใจ',1.4,53,17.5,71,2.8,86,'s'],
 ['Long Face','หน้ายาว',.2,58,18,77,4.6,89.5,'s'],['Short Face','หน้าสั้น',1,56,20,72,5.4,82.5,'s'],['Slim Face','หน้าเรียว',-.6,56,16,74,4,86.5,'s'],
 ['Broad Face','หน้ากว้าง',2,58,23,76,7,85,'s'],['Defined Jawline','กรามชัดเจน',.3,56,21,79,5.5,86.5,'s'],['Soft Jawline','กรามนุ่ม',.8,58,19.5,76,5.8,85.5,'s'],
 ['Wider jawline','กรามกว้าง',.6,57,23,79,6.6,86.5,'m'],['More defined jaw','กรามคมชัด',.2,56,21.5,80,5,87,'m'],['Broader chin','คางกว้าง',.5,57,21,78,8,86.5,'m'],
 ['Narrow chin','คางแคบ',.3,56,19,76,3,87.5,'m'],['Longer proportions','สัดส่วนหน้ายาว',0,58,19,79,5,90,'m'],['Softer youthful face','หน้าเด็กนุ่ม',1.2,59,19.5,75,5.6,84.5,'m'],
 ['Mature angular face','หน้าผู้ใหญ่เหลี่ยมคม',0,55,21.5,80.5,5.8,88,'m'],['Delicate refined face','หน้าละมุนประณีต',0,56,17,75,3.6,87,'m'],
 ['Soft oval face','หน้ารูปไข่นุ่ม',.6,57,18,74,4.8,85,'f'],['Rounded youthful face','หน้ากลมเด็ก',1.8,61,20.5,75,6,83.5,'f'],['Slim V-line face','หน้าวีเรียว',0,55,16,72,3,86.5,'f'],
 ['Short face (soft)','หน้าสั้นนุ่ม',1.2,57,19.5,72,5,82.5,'f'],['Slightly angular face','หน้าเหลี่ยมนิดๆ',.3,56,19.5,77,4.8,85.5,'f'],['Defined cheekbones','โหนกแก้มชัด',1.8,52,17,72,4,86,'f'],
 ['Fuller cheeks','แก้มอิ่ม',2.4,64,19,75,5.4,84.5,'f']];
const FB_F0=FACES.length;
FB_FACES.forEach(x=>{FACES.push({fb:x});AP_FCN.push(x[0])});
function fbFacePath(x){const[, ,cb,cy,jw,jy,cw,ch]=x,L=50-jw,R=50+jw;
 return`M21.6 46C${N2(21.4-cb)} ${cy} ${N2(L-1.6)} ${N2(jy-5)} ${N2(L)} ${N2(jy)}C${N2(L+1.2)} ${N2(jy+3.2)} ${N2(50-cw-2.2)} ${N2(ch-1.4)} ${N2(50-cw)} ${N2(ch-.8)}Q50 ${N2(ch+.9)} ${N2(50+cw)} ${N2(ch-.8)}C${N2(50+cw+2.2)} ${N2(ch-1.4)} ${N2(R-1.2)} ${N2(jy+3.2)} ${N2(R)} ${N2(jy)}C${N2(R+1.6)} ${N2(jy-5)} ${N2(78.6+cb)} ${cy} 78.4 46C78.4 27 66 18 50 18C34 18 21.6 27 21.6 46Z`}
{const f=apFaceD;apFaceD=function(a,D){const k=a&&a.fc!=null?a.fc:null,F=k!=null&&FACES[k];if(F&&F.fb)return fbFacePath(F.fb);return f.apply(this,arguments)}}
const FB_POOL=s=>FB_FACES.map((x,i)=>x[8]==s||x[8]=='s'?FB_F0+i:-1).filter(i=>i>=0);
const FB_POOL_F=[0,1,2,3,...FB_POOL('f').filter(i=>!/Square|Broad|Defined Jaw/.test(AP_FCN[i]))];
const FB_POOL_M=[...FB_POOL('m'),MF0,MF0+1].filter(i=>!/Round Face|Heart/.test(AP_FCN[i]));

// ---- eyebrows ---------------------------------------------------------------------------------------------------------------
const FB_B0=APBR.length;
APBR.push({li:5.6,lo:7.8,arch:-.3,th:.7,tilt:0,pk:.5},{li:6,lo:8.4,arch:-.4,th:1.7,tilt:-.2,pk:.5},{li:5.8,lo:8,arch:-.6,th:1.15,tilt:.2,pk:.55},
 {li:5.6,lo:8,arch:-1.6,th:1,tilt:.4,pk:.55},{li:5.4,lo:8,arch:-2.8,th:.95,tilt:.6,pk:.6},{li:5.8,lo:8.2,arch:-1,th:1.05,tilt:.6,pk:.65},
 {li:5.4,lo:7.8,arch:-2.2,th:1.05,tilt:1.2,pk:.5},{li:6,lo:8.4,arch:-1.8,th:1.2,tilt:-1,pk:.72},{li:5.6,lo:8,arch:-.8,th:1,tilt:2,pk:.35},
 {li:5.8,lo:8.2,arch:-1,th:1.05,tilt:-2,pk:.6},{li:4,lo:5.6,arch:-.8,th:1.05,tilt:.2,pk:.5},{li:6.6,lo:9.6,arch:-1,th:1,tilt:.6,pk:.55});
const FB_BRN=[['Thin Straight','คิ้วตรงบาง'],['Thick Straight','คิ้วตรงหนา (ใหม่)'],['Natural Straight','คิ้วตรงธรรมชาติ'],['Soft Arched','คิ้วโค่งนุ่ม'],['High Arched','คิ้วโก่งสูง'],['Low Arched','คิ้วโก่งต่ำ'],
 ['Rounded','คิ้วโค้งมน'],['Sharp Angled','คิ้วหักมุมคม'],['Downturned','คิ้วตก'],['Upturned','คิ้วชี้ขึ้น'],['Short Eyebrows','คิ้วสั้น'],['Long Eyebrows','คิ้วยาว']];
FB_BRN.forEach(x=>BRN.push(x[0]));
const FB_TH=[.55,.75,1,1.3,1.6],FB_LN=[.82,1,1.18];
const FB_THN=[['Very thin','บางมาก'],['Thin','บาง'],['Medium','กลาง'],['Thick','หนา'],['Very thick','หนามาก']],FB_LNN=[['Short','สั้น'],['Medium','กลาง'],['Long','ยาว']];
const fbrC=(v,a,b,d)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,v)):d};
brows=function(a,D,X,bc){const by=45.6-(EYG[a.ey]||EYG[0])[1]*.08-fbrC(a.bhy,-3,3,0)*.7,sp=D.sp+fbrC(a.bsp,-3,3,0)*.6,S0=APBR[a.br]||APBR[0],tk=FB_TH[fbrC(a.bth,0,4,2)|0],ln=FB_LN[fbrC(a.bln,0,2,1)|0],ag=fbrC(a.bag,-3,3,0)*.55;
 const S={...S0,li:S0.li*ln,lo:S0.lo*ln,th:S0.th*tk,tilt:S0.tilt-ag};
 const b=(c,d)=>{const i=c-d*S.li,u=c+d*S.lo,yi=by+X.bi,yo=by+X.bo+S.tilt,arch=S.arch,th=S.th,mx=i+(u-i)*S.pk;
  return`<path d="M${N2(i)} ${N2(yi)}Q${N2(mx)} ${N2(Math.min(yi,yo)+arch)} ${N2(u)} ${N2(yo+.9)}Q${N2(mx)} ${N2(Math.min(yi,yo)+arch+th)} ${N2(i)} ${N2(yi+th)}Z" fill="${bc}"/>`};
 return b(35.4-sp,-1)+b(64.6+sp,1)};
// random face + brow for generated applicants (female pools here; the male pools are applied in gender.js)
const fbrPick=L=>L[Math.floor(Math.random()*L.length)];
function fbRandFace(a,male){a.fc=fbrPick(male?FB_POOL_M:FB_POOL_F);
 a.br=male?fbrPick([FB_B0,FB_B0+1,FB_B0+1,FB_B0+2,FB_B0+2,FB_B0+7,FB_B0+9,FB_B0+11,FB_B0+5,APBR.length-15,APBR.length-14,APBR.length-13].filter(i=>i>=0&&i<APBR.length)):fbrPick([0,1,2,3,FB_B0,FB_B0+2,FB_B0+3,FB_B0+4,FB_B0+5,FB_B0+6,FB_B0+8,FB_B0+10]);
 a.bth=male?fbrPick([2,2,3,3,4,1]):fbrPick([0,1,1,2,2,3]);a.bln=fbrPick([0,1,1,1,2]);a.bhy=fbrPick([-1,0,0,0,1]);a.bag=fbrPick([-1,0,0,0,1]);a.bsp=fbrPick([-1,0,0,1]);return a}
{const f=rapp;rapp=function(){const a=f.apply(this,arguments);try{fbRandFace(a,false)}catch(e){}return a}}
try{const T={};FB_FACES.forEach(x=>T[x[0]]=x[1]);FB_BRN.forEach(x=>T[x[0]]=x[1]);FB_THN.concat(FB_LNN).forEach(x=>T[x[0]]=x[1]);Object.assign(T,{'Eyebrow thickness':'ความหนาคิ้ว','Eyebrow length':'ความยาวคิ้ว','Eyebrow height':'ความสูงคิ้ว','Eyebrow angle':'มุมคิ้ว','Eyebrow spacing':'ระยะห่างคิ้ว'});Object.assign(I18N_TH,T)}catch(e){}
// ---- appearance editor: eyebrow adjustments (both brows together) -------------------------------------------------------------
const FBR_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
function fbAdj(k,v){if(!ui.draft)return;ui.draft[k]=+v;render()}
function fbAdjHtml(d){const sel=(k,L,def,lab)=>`<label class="st">${FBR_T(...lab)}<select onchange="fbAdj('${k}',this.value)">${L.map((n,i)=>`<option value="${i}" ${(d[k]!=null?d[k]:def)==i?'selected':''}>${FBR_T(...n)}</option>`).join('')}</select></label>`;
 const rng=(k,lab)=>`<label class="st">${FBR_T(...lab)} <b>${d[k]||0}</b><input type="range" min="-3" max="3" step="1" value="${d[k]||0}" onchange="fbAdj('${k}',this.value)"></label>`;
 return`<div class="c fbadj"><b>${FBR_T('Eyebrow adjustments','ปรับคิ้ว')}</b><p class="st">${FBR_T('Applied to both eyebrows together so the face stays symmetric.','ปรับคิ้วทั้งสองข้างพร้อมกันเพื่อให้หน้าสมมาตร')}</p><div class="fbadjg">${sel('bth',FB_THN,2,['Eyebrow thickness','ความหนาคิ้ว'])}${sel('bln',FB_LNN,1,['Eyebrow length','ความยาวคิ้ว'])}${rng('bhy',['Eyebrow height','ความสูงคิ้ว'])}${rng('bag',['Eyebrow angle','มุมคิ้ว'])}${rng('bsp',['Eyebrow spacing','ระยะห่างคิ้ว'])}</div></div>`}
if(typeof apBody=='function'){const f=apBody;apBody=function(cat){const h=f.apply(this,arguments);try{if(cat=='brows'&&ui.draft)return fbAdjHtml(ui.draft)+h}catch(e){console.error(e)}return h}}
