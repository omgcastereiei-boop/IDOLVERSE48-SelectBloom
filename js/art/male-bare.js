// =====================================================================================
//  Bald head and buzz cut (shared hairstyle list, shown in the men's groups) and "no shirt" for men
//  · Both hairstyles are complete: fringe, side locks and ahoge are not drawn with them. Hats and headbands fit as usual.
//  · No shirt = a top in the costume library. It leaves the torso bare only on the male base of members aged 18 or
//    over (with the muscle type of js/art/male-muscle.js); everybody else wears a plain tank top instead.
//  Loaded after the other art files, so earlier hairstyle numbers never move.
// =====================================================================================
const MR_BK=BKN.length;BKN.push('Bald head','Buzz cut');
{const g=["Men's · Shaved",[MR_BK+1,MR_BK]];MH_GROUPS.unshift(g);BH_GROUPS.unshift(g)}
try{Object.assign(I18N_TH,{'Bald head':'หัวล้าน','Buzz cut':'หัวเกรียน',"Men's · Shaved":'ผมผู้ชาย · หัวล้านและหัวเกรียน','No shirt (tank top under 18)':'ถอดเสื้อ (ต่ำกว่า 18 ใส่เสื้อกล้าม)'})}catch(e){}
const mrOf=a=>a&&a.bk>=MR_BK&&a.bk<=MR_BK+1?a.bk-MR_BK:-1;
function mrScalp(k,a,sk,id){const arc='M21.600 48C19.200 22 31 7.400 50 7.400C69 7.400 80.800 22 78.400 48';
 let s=`<path d="${arc}Z" fill="${sk[0]}"/><path d="${arc}" fill="none" stroke="${sk[2]}" stroke-width=".7" stroke-linecap="round"/>`;
 if(k==0)return s+`<path d="M34 17Q42 11.500 52 12.500" stroke="#ffffff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/><path d="M29.500 23.500Q30 21.500 31 20.500" stroke="#ffffff" stroke-width="2.200" stroke-linecap="round" fill="none" opacity=".5"/><path d="M76.800 30C75 19 66 11 56 9.400C68 14 73.500 24 76.800 40Z" fill="${sk[1]}" opacity=".5"/>`;
 const hb=apHairC(a),c=hb[1],d=mixc(hb[2],'#22121e',.35),lt=mixc(c,'#ffffff',.45),cap='M20.800 49C17.600 21 30 6 50 6C70 6 82.400 21 79.200 49C78.200 49 77.600 47 77.400 44.500C77 38.500 74.600 34.800 71 32.800Q60.500 27.600 50 28.200Q39.500 27.600 29 32.800C25.400 34.800 23 38.500 22.600 44.500C22.400 47 21.800 49 20.800 49Z';
 let n='',h='';for(let r=0;r<9;r++){const y=9+r*2.7,w=Math.min(28.500,11+r*3.600),m=Math.round(w/1.7);for(let i=-m;i<=m;i++){const x=50+i*1.750+(r%2?.9:0),u=(x-50)/29;if(Math.abs(x-50)>w)continue;if(y>27.200+Math.abs(u)*0&&Math.abs(x-50)<21)continue;const q=`M${Q(x)} ${Q(y+u*u*3)}l${Q(u*.7)} .9`;if((i*7+r*5)%4==0)h+=q;else n+=q}}
 return s+`<path d="${cap}" fill="${c}" fill-opacity=".9" stroke="${d}" stroke-width=".6" stroke-linejoin="round"/><clipPath id="${id}bz"><path d="${cap}"/></clipPath><g clip-path="url(#${id}bz)"><path d="M20 50C24 30 36 31 50 31C64 31 76 30 80 50L84 20L16 20Z" fill="${d}" opacity=".12"/><path d="${n}" stroke="${d}" stroke-width=".42" stroke-linecap="round" opacity=".6"/><path d="${h}" stroke="${lt}" stroke-width=".42" stroke-linecap="round" opacity=".7"/><path d="M33 17Q41 11 52 11.500" stroke="${lt}" stroke-width="3.600" stroke-linecap="round" fill="none" opacity=".22"/></g>`}
{const f=headParts;headParts=function(m,ex,id,opt={}){const a=opt.a||apEff(m),k=mrOf(a);if(k<0||(a.cd&&a.cd.hair))return f.apply(this,arguments);
 const r=f.call(this,m,ex,id,{...opt,a:{...a,bk:ML_BK0,bkx:undefined,ft:0,sx:0,ah:0}});try{const i=r.face.indexOf('<clipPath'),inner=/<path d="M50 4C80 4 95 28[^>]*>/.exec(r.back||'');r.face=(i>0?r.face.slice(0,i):r.face)+mrScalp(k,a,r.sk,id);r.back=inner?inner[0]:'';r.bangs='';r.sl='';r.over='';r.ties=''}catch(e){console.error(e)}return r}}
{const f=backHair;backHair=function(bk){if(bk>=MR_BK&&bk<=MR_BK+1){const A=[].slice.call(arguments);A[0]=ML_BK0;return f.apply(this,A)}return f.apply(this,arguments)}}
// random looks never pick them
{const f=rapp;rapp=function(){const a=f.apply(this,arguments);if(mrOf(a)>=0)a.bk=rnd(0,ML_BK0-1);return a}}
{const f=newAp;newAp=function(m,k,fix){const a=f.apply(this,arguments);if(mrOf(a)>=0&&!(fix&&fix.bk!=null))a.bk=a.bk%ML_BK0;return a}}
// ---- no shirt ----------------------------------------------------------------------------------------------------------------------
k2Top('mmnone','No shirt (tank top under 18)','sleeveless','#f8f7fb','#ffffff','#cfd4dc',{},()=>'');
const mrBare=cd=>!!(MM_18&&cd&&cd.top&&cd.top.t=='mmnone'&&!(cd.dr&&cd.dr.t&&cd.dr.t!='none'));
{const f=modOutfit;modOutfit=function(cd,id,D,sk){if(!(cd&&cd.top&&cd.top.t=='mmnone'))return f.apply(this,arguments);const c={...cd,sleeve:{t:'none'},collar:{t:'none'}};if(!mrBare(cd))return f.call(this,c,id,D,sk);delete c.TX;
 const O=f.call(this,c,id,D,sk);O.top=(String(O.top||'').match(/<clipPath[\s\S]*?<\/clipPath>/g)||[]).join('');return O}}
// shoulders run into the arms without a seam while the arms hang down
{const f=bodyParts;bodyParts=function(m,a,pose,id,D,sk){const B=f.apply(this,arguments);try{if(mlIs(a)&&(+m.age||0)>=18&&a.cd&&a.cd.top&&a.cd.top.t=='mmnone'&&!(a.cd.outer&&a.cd.outer.t!='none')&&B.Pz){const p=[1,-1].map((k,i)=>Array.isArray(B.Pz[i+1])&&Math.abs(B.Pz[i+1][0])<=16?mmShoulder(k,sk):'');B.arms+=p.join('');if(B.aL!=null)B.aL+=p[0];if(B.aR!=null)B.aR+=p[1]}}catch(e){console.error(e)}return B}}
// random outfits keep a shirt on
if(typeof czRandom=='function'){const f=czRandom;czRandom=function(){const p=f.apply(this,arguments);if(p&&p.top&&(p.top.t=='mmnone'||p.top.t=='mmopen'))p.top={...p.top,t:'blouse',v:0};return p}}
// drawings are kept by their design: the design says whether the wearer may go without a shirt, so nobody gets somebody else's picture
const mrTag=(m,a,cd)=>cd&&cd.top&&(cd.top.t=='mmnone'||cd.top.t=='mmopen')?{...cd,top:{...cd.top,ad:mlIs(a)&&(+m.age||0)>=18?1:0}}:cd;
{const f=apEff;apEff=function(m){const a=f.apply(this,arguments);if(!a||!a.cd||!m)return a;const c=mrTag(m,a,a.cd);return c===a.cd?a:{...a,cd:c}}}
{const f=fig;fig=function(m,l){try{const a=ap(m),c0=l&&l.cd||a.cd,c=mrTag(m,a,c0);if(c!==c0)l={...l,cd:c}}catch(e){}return f.call(this,m,l)}}
