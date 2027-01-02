// =====================================================================================
//  60 men's hairstyles from the player's reference sheets (idol cuts, men's bangs, popular cuts).
//  Each style is one complete drawing: outline with its own fringe, back fill, strand shading, shine.
//  Colours, gradients, forehead shadow, hats and song hair work as for every other hairstyle, and only
//  ap.bk is stored. Shapes: male-hair-photo-data.js (M6_D, M6_N).
// =====================================================================================
const M6_BK=BKN.length,M6_GN=[["Men's · Idol cuts",'ผมผู้ชาย · ทรงไอดอล'],["Men's · Bangs",'ผมผู้ชาย · หน้าม้า'],["Men's · Popular cuts",'ผมผู้ชาย · ทรงฮิต']];
const m6Of=bk=>bk>=M6_BK&&bk<M6_BK+M6_N.length?bk-M6_BK:-1;
// styles with shaved sides: where the faded skin starts, how strong it is
const M6_FADE={44:[36.5,.72],45:[33.5,.8],50:[40.5,.6]};
const M6_C={};
function m6Get(i){if(M6_C[i])return M6_C[i];const D=typeof M6_D[i]=='number'?M6_D[M6_D[i]]:M6_D[i],un=s=>s.replace(/-?\d+/g,n=>(n/10)+' ');return M6_C[i]={m:un(D[0]),b:un(D[1]),d:D[2],l:D[3]}}
const M6_LEN=i=>{const L=m6Get(i);if(L.len==null){let y=0,mx=0;L.b.replace(/([Mclz])([^Mclz]*)/g,(q,c,n)=>{const v=(n.match(/-?[\d.]+/g)||[]).map(Number);if(c=='M')y=v[1];else if(c=='l')for(let k=1;k<v.length;k+=2)y+=v[k];else if(c=='c')y+=v[5]||0;mx=Math.max(mx,y)});L.len=mx}return L.len};
M6_N.forEach(([n,th],i)=>{BKN.push(n);I18N_TH[n]=th;MH_ALL.push(M6_BK+i);
 HXS[M6_BK+i]={n,th,g:M6_GN[i/20|0][0],f:()=>({b:m6Get(i).b,sk:99,s:M6_LEN(i),ears:1})}});
const M6_GROUPS=M6_GN.map(([g,th],k)=>{I18N_TH[g]=th;return[g,M6_N.map((x,i)=>i).filter(i=>(i/20|0)==k).map(i=>M6_BK+i)]});
// men's groups first on male characters (the newest at the very top), last on the others
MH_GROUPS.unshift(...M6_GROUPS);BH_GROUPS.unshift(...M6_GROUPS);
// ---- drawing ------------------------------------------------------------------------------------------------------
{const f=bangD;bangD=F=>F&&F.m6!=null?m6Get(F.m6).m:f(F)}
function m6Front(i,a,D,id,hb){const L=m6Get(i),hl=mixc(hb[2],'#22121e',.4),HF=`url(#${id}hf)`;let s='';
 // shaved sides: skin down to the ear, shaded from the hair colour to bare skin
 const q=M6_FADE[i];if(q){const g=id+'m6f',c=mixc(hb[1],hb[2],.7),sk=apSkinC(a,D),y=q[0]-3,o=`M18 ${y}C17.6 ${y+7} 18 51 19.6 56.6`,p=o+`L23.4 58C25 52 27 ${y+9} 29 ${y}Z`,e=`<path d="${o}L24 58L32 ${y}Z" fill="${sk[0]}"/><path d="${o}" fill="none" stroke="${sk[2]}" stroke-width=".7" stroke-linecap="round"/><path d="${p}" fill="url(#${g})"/>`;
  s+=`<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="${y+2}" x2="0" y2="57"><stop offset="0" stop-color="${c}" stop-opacity="${Math.min(1,q[1]+.15)}"/><stop offset=".5" stop-color="${c}" stop-opacity="${N2(q[1]*.6)}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>${e}<g transform="translate(100 0) scale(-1 1)">${e}</g>`}
 s+=`<path d="${L.m}" fill="${HF}" stroke="${hl}" stroke-width=".8" stroke-linejoin="round"/><g transform="scale(.1)"><path d="${L.d}" fill="${mixc(hb[2],'#22121e',.18)}" opacity=".62"/><path d="${L.l}" fill="${mixc(hb[1],'#ffffff',.6)}" opacity=".28"/></g>`;
 return s}
{const f=bgSoftBangs;bgSoftBangs=function(F,a,D,id,hb){if(!F||F.m6==null)return f.apply(this,arguments);const h=`url(#${id}hf)`;
 return sxSoft(a,id,hb)+m6Front(F.m6,a,D,id,hb)+(a.ah?bgAhogeSvg(a.ah,F,{HU:h,HD:h,hl:mixc(hb[2],'#22121e',.4),hlite:mixc(hb[1],'#ffffff',.6)},id):'')}}
// the style brings its own fringe
{const f=headParts;headParts=function(m,ex,id,opt={}){const a=opt.a||apEff(m),i=a?m6Of(a.bk):-1;if(i<0)return f.apply(this,arguments);BANGS.m6={m6:i,e:[]};const r=mhOwnFt(a)?f.apply(this,arguments):f.call(this,m,ex,id,{...opt,a:{...a,ft:'m6'}});
 // one plain back shape (the generic tuck line and long-hair lines are for the shared silhouettes)
 if(r&&!(Array.isArray(a.bkx)&&a.bkx.length))r.back=`<path d="${m6Get(i).b}" fill="url(#${id}hb)"/>`;return r}}
// ---- random looks: women keep the shared library ------------------------------------------------------------------
{const f=rapp;rapp=function(){const a=f.apply(this,arguments);if(m6Of(a.bk)>=0)a.bk=rnd(0,ML_BK0-1);return a}}
{const f=newAp;newAp=function(m,k,fix){const a=f.apply(this,arguments);if(m6Of(a.bk)>=0&&!(fix&&fix.bk!=null))a.bk=a.bk%ML_BK0;return a}}
// ---- picker: bangs can be chosen for these styles too; a new back hair comes with its own fringe again -------------------
const mhFull=bk=>!!MH_IDX[bk]||m6Of(bk)>=0;
{const f=apPick;apPick=function(k,v){const d=ui.draft;if(d){if(k=='ft'){if(v!=null&&mhFull(d.bk))d.fo=1;else delete d.fo}else if(k=='bk')delete d.fo;else if(k=='of')delete d.cd}return f.apply(this,arguments)}}
{const f=apPM;apPM=function(o){const m=f.apply(this,arguments);if(o&&typeof o.ft=='number'&&o.ft>0&&mhFull(m.ap.bk))m.ap.fo=1;else if(o&&o.bk!=null)delete m.ap.fo;if(o&&o.of!=null)delete m.ap.cd;return m}}
// an outfit or outfit colour chosen from the basic list is shown, even if a designed costume was on
{const f=setAp;setAp=function(k,v){if((k=='of'||k=='oh')&&ui.draft)delete ui.draft.cd;return f.apply(this,arguments)}}
function mhOwnBack(){if(!ui.draft)return;delete ui.draft.fo;render()}
{const f=apBody;apBody=function(cat){const h=f.apply(this,arguments);if(cat!='bangs'||!ui.draft||!mhFull(ui.draft.bk))return h;const T=(a,b)=>UIP.lang=='th'?b:a;
 return`<div class="c hxopt" data-notr><p class="st">${ui.draft.fo?T('These bangs replace the ones that come with the hairstyle.','กำลังใช้หน้าม้าที่เลือกเอง แทนหน้าม้าของทรงผม'):T('This hairstyle is showing its own bangs. Choose below to replace them.','ตอนนี้ใช้หน้าม้าที่มากับทรงผม เลือกแบบด้านล่างเพื่อเปลี่ยนได้')}</p>${ui.draft.fo?`<button class="b s p" onclick="mhOwnBack()">${T('Use the bangs of the hairstyle','กลับไปใช้หน้าม้าของทรงผม')}</button>`:''}</div>${h}`}}
