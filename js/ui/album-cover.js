// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Album covers are portrait 3:4 (singles stay 1:1)
// -------------------------------------------------------------------------------------
//  · A cover design with d.ar=='3:4' is drawn on a 512×683 canvas (coverSvg / bgSvg /
//    exportCov read cvHt(d)). Every cover of an album plan gets ar='3:4' the first time it
//    is opened, randomised or saved; its layers are moved down proportionally so the layout
//    fills the taller cover. Albums released before this update keep their square covers.
// =====================================================================================
const cvIsAlbPlan=ed=>{try{return ui.cvCtx!='album'&&S.pj&&plAlb(S.pj)&&S.pj.types.some(t=>t.name==ed||t.name+' Limited'==ed)}catch(e){return false}};
function cvArFix(d){if(!d||d.ar=='3:4')return d;const k=683/512;(d.layers||[]).forEach(l=>{if(typeof l.y=='number')l.y=Math.round(l.y*k)});d.ar='3:4';return d}
function cvArUnfix(d){if(!d||d.ar!='3:4')return d;const k=512/683;(d.layers||[]).forEach(l=>{if(typeof l.y=='number')l.y=Math.round(l.y*k)});delete d.ar;return d}
// a design follows its plan: album plans 3:4, single plans square (also after switching the kind of the plan)
const cvPlanCtx=()=>ui.cvCtx!='album'&&!!S.pj&&!(typeof RVCV!='undefined'&&RVCV)&&!(typeof RCCV!='undefined'&&RCCV);
function cvArMatch(d,ed){if(!d||!cvPlanCtx()||ed=='Album Cover')return d;if(plAlb(S.pj)){if(cvIsAlbPlan(ed))cvArFix(d)}else cvArUnfix(d);
 (d.layers||[]).forEach(l=>{if(l.t=='x'&&l.name=='Release Number'){const m=/^(Single|Album) #\d+$/.exec(l.txt||'');if(m&&(m[1]=='Album')!=!!plAlb(S.pj))l.txt=cvRelNo()}});return d}
// text of the "Release Number" layer
function cvRelNo(){try{const R=typeof RVCV!='undefined'&&RVCV;if(R)return R.x.kind=='album'?'Album'+(R.x.num?' #'+R.x.num:''):R.x.num?'Single #'+R.x.num:'Single';if(cvPlanCtx())return(plAlb(S.pj)?'Album #':'Single #')+S.pj.num}catch(e){}return ui.cvCtx=='album'?'Album':'Single #'+(S.singles.length+1)}
{const f=initCov;initCov=function(ed){const r=f.apply(this,arguments);try{cvArMatch(ui.cd,ed);cvArMatch(S.cov[ed],ed);if(typeof RVCV!='undefined'&&RVCV&&RVCV.x.kind=='album'&&!S.cov[ed])cvArFix(ui.cd)}catch(e){console.error(e)}return r}}
{const f=syncEds;syncEds=function(){const r=f.apply(this,arguments);try{if(cvPlanCtx()&&S.cov){Object.keys(S.cov).forEach(k=>cvArMatch(S.cov[k],k));if(ui.cd)cvArMatch(ui.cd,ui.ed)}}catch(e){console.error(e)}return r}}
{const f=newDesign;newDesign=function(){try{if(cvPlanCtx())syncSaved()}catch(e){}const d=f.apply(this,arguments);try{const l=d.layers.find(l=>l.name=='Release Number');if(l)l.txt=cvRelNo()}catch(e){}return d}}
{const f=resetCov;resetCov=function(){const ar=ui.cd&&ui.cd.ar,r=render;let v;render=()=>{};try{v=f.apply(this,arguments)}finally{render=r}if(ar=='3:4')cvArFix(ui.cd);render();return v}}
// Arranging tools place things on a 512-high square. On a 3:4 cover they run on that square; afterwards only what they moved or
// added is placed proportionally on the taller cover. Untouched and locked objects keep their exact place, Undo keeps the 3:4 design.
function cvArRun(d,fn){if(!d||d.ar!='3:4'||cvArRun.on)return fn();const K=683/512,J=JSON.stringify(d),was=new Map(),sn=snap,rd=render;let draw=0;
 d.layers.forEach(l=>{if(typeof l.y=='number'){const t=l.y/K+1e-5;was.set(l,[t,l.y]);l.y=t}});cvArRun.on=1;
 snap=function(){const r=sn.apply(this,arguments);if(ui.cd===d&&ui.hu.length)ui.hu[ui.hu.length-1]=J;return r};render=()=>{draw=1};
 try{return fn()}finally{snap=sn;render=rd;cvArRun.on=0;d.layers.forEach(l=>{const w=was.get(l);if(typeof l.y!='number')return;l.y=w&&w[0]===l.y?w[1]:Math.round(l.y*K)});if(draw)render()}}
{const f=cvTextRand;cvTextRand=function(d){return cvArRun(d,()=>f.apply(this,arguments))}}
{const w=f=>function(){return cvArRun(ui.cd,()=>f.apply(this,arguments))};cvRandPos=w(cvRandPos);layout=w(layout);autoArr=w(autoArr);incAll=w(incAll);addM=w(addM);addS=w(addS);addT=w(addT)}
// layouts fill up with the Senbatsu of the release that is being edited
{const f=layout;layout=function(){const old=S.saved;try{const L=cvPoolIds();if(cvPlanCtx())syncSaved();else S.saved={slots:L,center:L[0]};return f.apply(this,arguments)}finally{S.saved=old}}}
{const f=addT;addT=function(k){if(k!='Release Number'&&k!='Subtitle')return f.apply(this,arguments);const rd=render;render=()=>{};try{f.apply(this,arguments)}finally{render=rd}const l=SEL();if(l&&l.t=='x'){if(k=='Release Number')l.txt=cvRelNo();else if(cvIsAlbPlan(ui.ed)||(typeof RVCV!='undefined'&&RVCV&&RVCV.x.kind=='album'))l.txt='New Album'}render()}}
// "All Senbatsu members" on a (nearly) empty cover also puts them in their formation instead of all on one spot
{const f=incAll;incAll=function(){const N=()=>ui.cd?ui.cd.layers.filter(l=>l.t=='m').length:0,n=N(),r=f.apply(this,arguments);if(n<2&&N()>2){const hu=ui.hu.length;autoArr();if(ui.hu.length>hu)ui.hu.pop()}return r}}
