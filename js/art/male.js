// =====================================================================================
//  Male character base — same 2D anime renderer, same customization assets
//  ap.gd = 'm' draws the male body base: broader shoulders, a straight chest and waist, narrower hips, slimmer
//  thighs, a stronger neck, and male facial features (calmer eyes without heavy lashes, fuller straighter brows,
//  less blush). Every hairstyle, hair colour, eye shape / colour, eyebrow, accessory and outfit piece is shared:
//  clothes are cut to the body outline, so the same tops, shirts, jackets and trousers fit the male torso
//  (they are drawn on the male silhouette, not stretched).
//  ap.gd missing or 'f' = the existing female base (every old character draws exactly as before).
// =====================================================================================
const ML_TORSO_F=torsoD,ML_LEG_F=legProf,ML_SH_F=[SHL.slice(),SHR.slice()];
const ML_TORSO_L=[[47.2,44.6],[42.4,45.4],[37.8,46.6],[35.2,48.6],[34.8,51.6],[36.6,55.4],[37.8,59.6],[39.4,63.6],[40.6,67.8],[40.8,71.4],[40.6,75.4],[40.4,79.4],[41.2,83.4]];
const ML_TORSO=symShape(ML_TORSO_L.map(([x,y])=>[50+(x-50)*1.16,y]));
const ML_LEG=t=>t<.45?11.1-t*10.4:t<.52?6.4:t<.66?6.4+(t-.52)*6.6:t<.92?7.3-(t-.66)*12:4.2;
const ML_SH=[[35.2,49.8],[64.8,49.8]];const ML_ARM=t=>(t<.5?5.4-t*2.6:t<.85?4.1-(t-.5)*1.4:3.6-(t-.85)*3.4)+.55;
const mlIs=a=>!!(a&&a.gd=='m');
function mlWith(on,fn){if(!on)return fn();const t0=torsoD,l0=legProf,a0=armProf,s0=SHL.slice(),s1=SHR.slice();torsoD=ML_TORSO;legProf=ML_LEG;armProf=ML_ARM;SHL[0]=ML_SH[0][0];SHL[1]=ML_SH[0][1];SHR[0]=ML_SH[1][0];SHR[1]=ML_SH[1][1];
 try{return fn()}finally{torsoD=t0;legProf=l0;armProf=a0;SHL[0]=s0[0];SHL[1]=s0[1];SHR[0]=s1[0];SHR[1]=s1[1]}}
const mlNeck=s=>s.replace('M47.6 34L52.4 34L53 46L47 46Z','M46.9 34L53.1 34L54 46.4L46 46.4Z');
// male face: calmer eyes, lighter lashes, less blush
{const f=dz;dz=function(m){const D=f.apply(this,arguments);try{if(mlIs(m&&m.ap))return{...D,es:D.es*.82,lash:0,blush:D.blush*.3,mole:D.mole&&D.mole<2?D.mole:0}}catch(e){}return D}}
// eyes: no lash wing on the male base
{const f=eyes;eyes=function(a){const s=f.apply(this,arguments);if(!mlIs(a))return s;return s.replace(/<path d="M[\d.\- ]+l[\d.\-]+ [\d.\-]+l[\d.\-]+ 2\.8Z" fill="[^"]+"\/>/g,'')}}
// eyebrows shared by everyone, with fuller shapes that suit male faces too
APBR.push({li:6.4,lo:8.8,arch:-.6,th:1.5,tilt:-.4,pk:.55},{li:6.4,lo:8.8,arch:-1.2,th:1.4,tilt:-1.4,pk:.6},{li:6.2,lo:8.6,arch:-.3,th:1.25,tilt:.2,pk:.5});
BRN.push('Straight full','Angled full','Soft full');
{const f=figBuild;figBuild=function(m,l,id){const a={...ap(m),...(l&&l.cd?{cd:l.cd}:{})};if(!mlIs(a))return f.apply(this,arguments);return mlNeck(mlWith(true,()=>f.call(this,m,l,id)))}}
{const f=ptBuild;ptBuild=function(m){const a=ap(m);if(!mlIs(a))return f.apply(this,arguments);const args=arguments;return mlNeck(mlWith(true,()=>f.apply(this,args)))}}
// ---- short hairstyles (shared library: any character can use them) ---------------------------------------------------------
const ML_BK0=BKN.length;BKN.push('Short crop','Two-block','Fluffy short','Messy textured','Soft layered short');
{const f=backHair;backHair=function(bk,D,seed){const k=bk-ML_BK0;if(k<0||k>4)return f.apply(this,arguments);
 if(k==0)return{b:'M50 6C70 6 84 19 84 39C84 49 83 54 80.6 57.6L19.4 57.6C17 54 16 49 16 39C16 19 30 6 50 6Z',sk:9,s:58,ears:1};
 if(k==1)return{b:'M50 1.6C72 1.6 86.4 15.4 86.4 35C86.4 44 84 50 80.4 53L19.6 53C16 50 13.6 44 13.6 35C13.6 15.4 28 1.6 50 1.6Z',sk:9,s:54,ears:1};
 if(k==2)return{b:'M50 2.6C73 2.6 87.4 18.6 87.4 39C87.4 49 88 56 85.6 61.6'+clumpEdge(tipsRow(85.6,14.4,61.6,7,3,seed,3))+'C12 56 12.6 49 12.6 39C12.6 18.6 27 2.6 50 2.6Z',sk:9,s:62,ears:1};
 if(k==3)return{b:'M50 2C73 2 87 17 87 38C87 48 88.6 55 86.4 60.4'+clumpEdge(tipsRow(86.4,13.6,60.4,6,6,seed,3))+'C11.4 55 13 48 13 38C13 17 27 2 50 2Z',sk:9,s:62,ears:1};
 return{b:'M50 3.4C73 3.4 87.6 19.4 87.6 41C87.6 53 89.6 63 87 72'+clumpEdge(tipsRow(87,13,72,7,4.4,seed,3))+'C10.4 63 12.4 53 12.4 41C12.4 19.4 27 3.4 50 3.4Z',sk:9,s:72,ears:1}}}
try{Object.assign(I18N_TH,{'Short crop':'ผมสั้นเกรียน','Two-block':'ทูบล็อก','Fluffy short':'ผมสั้นฟูธรรมชาติ','Messy textured':'ผมยุ่งมีเท็กซ์เจอร์','Soft layered short':'ผมสั้นซอยนุ่ม','Straight full':'คิ้วตรงหนา','Angled full':'คิ้วเฉียงหนา','Soft full':'คิ้วโค้งหนา'})}catch(e){}
// short side hair (sideburn) for the short styles instead of long face-framing locks
{const f=sideLocks;sideLocks=function(kind,len,seed){if(kind!=9)return f.apply(this,arguments);const P=[[21,40],[19.4,50],[20,58]],d=limbPath(limbPts(P,t=>6.4-5.2*t,10),0,1,0,.6);return`<path d="${d}"/>`+mir(`<path d="${d}"/>`)}}
// ---- shorter fringes (shared library) ----------------------------------------------------------------------------------------
const ML_FT0=BANGS.length;BANGS.push(
 {e:[[84,54,'t'],[80,40],[72,30],[62,42,'t'],[56,28],[51,36,'t'],[50,24],[49,36,'t'],[44,28],[38,42,'t'],[28,30],[20,40],[16,54,'t']]},
 {e:[[85,54,'t'],[80,38],[76,48,'t'],[70,32],[66,46,'t'],[60,28],[56,44,'t'],[50,26],[44,44,'t'],[40,28],[34,46,'t'],[30,32],[24,48,'t'],[20,38],[15,54,'t']]},
 {e:[[85,54,'t'],[80,40],[76,50,'t'],[70,32],[64,30],[56,34],[48,40,'t'],[42,30],[34,44,'t'],[28,32],[22,44,'t'],[18,40],[15,54,'t']]},
 {e:[[85,54,'t'],[81,40],[74,30],[64,26],[56,30],[52,38,'t'],[47,27],[40,26],[30,30],[22,38],[15,54,'t']],part:1});
FTN.push('Soft middle part (short)','Spiky textured','Side part (short)','Swept back');
try{Object.assign(I18N_TH,{'Soft middle part (short)':'แสกกลางสั้นนุ่ม','Spiky textured':'หน้าม้าชี้มีเท็กซ์เจอร์','Side part (short)':'แสกข้างสั้น','Swept back':'เสยขึ้น'})}catch(e){}
