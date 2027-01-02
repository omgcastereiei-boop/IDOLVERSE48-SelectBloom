// =====================================================================================
//  Edit the covers of released singles, albums and special releases (mode in the Discography)
//  · The normal Cover Studio opens on a copy of the released covers. Save / Confirm / Back write them to the release,
//    "Discard" drops the changes, "Original cover" brings back the cover the release came out with (x.cov0).
//  · While it is open, S.cov / S.al are borrowed (as in Studio Recording covers): the running project is untouched and a
//    save made meanwhile holds the project's own covers. Members look as on the release day; graduates are included.
// =====================================================================================
const RV_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
let RVCV=null;
const RV_AC='Album Cover'; // the cover of an album shown in every list
const rvId=x=>x&&(x.rid||x.id);
function rvRecs(rid){const L=[...(S.singles||[]),...(S.albums||[])];try{((srxS()||{}).list||[]).forEach(p=>{if(p.rec)L.push(p.rec)})}catch(e){}return[...new Set(L)].filter(x=>x&&(x.rid==rid||x.id==rid))}
function rvKeys(x){const K=Object.keys(x.covers||{});return K.length?K:[x.kind=='album'||!x.num?'Album Cover':'Type A']}
// the studio fills in the default framing of the background; that alone is not a change
const rvKey=d=>{const g={bz:1,bx:0,by:0,...(d.bg||{})};return JSON.stringify([Object.keys(g).sort().map(k=>[k,g[k]]),d.layers,d.ar,d.fx||0,d.pc||0])},rvSame=(a,b)=>!!a&&!!b&&rvKey(a)==rvKey(b);
function rvClean(d,keep){const c=JSON.parse(JSON.stringify(d));(c.layers||[]).forEach(l=>{if(keep){if(l.t=='m')l.rvm=l.mid}else delete l.rvm});return c}
function rvOpen(rid,ed){const x=rvRecs(rid)[0];if(!x)return;if(RVCV)rvExit(1);if(typeof RCCV!='undefined'&&RCCV)rcCvExit(0);const K=rvKeys(x);
 RVCV={S,rid,x,keys:K,bak:{cov:S.cov,al:S.al,wip:S.cvWip,ctx:ui.cvCtx,ed:ui.ed,view,get,at:HX_AT}};
 S.cov={};K.forEach(k=>{if(x.covers&&x.covers[k])S.cov[k]=rvClean(x.covers[k],1)});S.al={...(S.al||{}),title:String(x.title||'').replace(/^Album: /,'')};delete S.cvWip;
 get=hxAny;HX++;HX_AT={rid:x.rid||x.id,day:x.relDay??x.day??S.day};
 ui.mod=null;ui.cvCtx='album';syncEds();initCov(K.includes(ed)?ed:K[0]);view='cover';render();try{window.scrollTo(0,0)}catch(e){}}
// write every changed edition to the release; the first change keeps the original
function rvCommit(){const R=RVCV;if(!R)return 0;if(ui.cd&&R.keys.includes(ui.ed))S.cov[ui.ed]=JSON.parse(JSON.stringify(ui.cd));let n=0;
 // an album's main cover is a copy of one Type's cover: as long as the two are the same picture, it follows the Type
 const K=[...R.keys].sort((a,b)=>(b==RV_AC)-(a==RV_AC)),M=!K.includes(RV_AC)||!S.cov[RV_AC]||rvRecs(R.rid).every(x=>!x.covers||!x.covers[RV_AC]||rvSame(x.covers[RV_AC],rvClean(S.cov[RV_AC])));
 K.forEach(k=>{if(!S.cov[k])return;const c=rvClean(S.cov[k]);c.status='confirmed';let hit=0;rvRecs(R.rid).forEach(x=>{const o=x.covers&&x.covers[k];if(rvSame(o,c))return;if(o){x.cov0=x.cov0||{};if(!x.cov0[k])x.cov0[k]=o;else if(rvSame(x.cov0[k],c))delete x.cov0[k]}x.covers=x.covers||{};x.covers[k]=JSON.parse(JSON.stringify(c));if(M&&o&&k!=RV_AC&&x.covers[RV_AC]&&rvSame(x.covers[RV_AC],o)){x.cov0=x.cov0||{};if(!x.cov0[RV_AC])x.cov0[RV_AC]=x.covers[RV_AC];else if(rvSame(x.cov0[RV_AC],c))delete x.cov0[RV_AC];x.covers[RV_AC]=JSON.parse(JSON.stringify(c));S.cov[RV_AC]=rvClean(c,1);if(ui.ed==RV_AC&&ui.cd)ui.cd=rvClean(c,1)}hit=1});n+=hit});
 if(n)try{[...DC_IMG.keys()].filter(k=>/^cv:/.test(k)).forEach(k=>DC_IMG.delete(k))}catch(e){}return n}
function rvExit(keep){const R=RVCV;if(!R)return 0;let n=0;if(R.S===S&&keep)try{n=rvCommit()}catch(e){console.error(e)}
 RVCV=null;const b=R.bak;if(R.S===S){S.cov=b.cov;S.al=b.al;if(b.wip)S.cvWip=b.wip;else delete S.cvWip}HX=Math.max(0,HX-1);HX_AT=b.at;get=b.get;ui.cvCtx=b.ctx;ui.ed=b.ed;ui.cd=null;EDS.length=0;return n}
const rvMsg=n=>toast(n?RV_T('The released cover was updated everywhere.','เปลี่ยนปกที่วางจำหน่ายแล้วเรียบร้อย ทุกหน้าใช้ปกใหม่'):RV_T('Nothing was changed.','ไม่มีอะไรเปลี่ยน'));
function rvBack(keep){if(!RVCV)return;const v=RVCV.bak.view,n=rvExit(keep);view=v&&v!='cover'?v:'music';if(keep)rvMsg(n);else toast(RV_T('Changes discarded.','ยกเลิกการแก้ไขแล้ว'));render()}
function rvDiscard(){ask(RV_T('Discard the changes made since the last save?','ยกเลิกการแก้ไขที่ยังไม่ได้บันทึก?'),()=>{ui.mod=null;rvBack(0)},RV_T('Discard','ยกเลิกการแก้ไข'))}
function rvOrig(){const o=RVCV&&rvRecs(RVCV.rid).map(x=>x.cov0&&x.cov0[ui.ed]).find(Boolean);if(!o)return;snap();ui.cd=rvClean(o,1);ui.sel='bg';toast(RV_T('Original cover is back. Save to use it.','นำปกเดิมกลับมาแล้ว กดบันทึกเพื่อใช้'));render()}
{const f=syncEds;syncEds=function(){if(!RVCV)return f.apply(this,arguments);EDS.length=0;EDS.push(...RVCV.keys);if(ui.cd&&!EDS.includes(ui.ed))ui.cd=null}}
{const f=render;render=function(){if(RVCV&&((view!='cover'&&view!='covcz')||RVCV.S!==S)){const n=rvExit(1);if(n)rvMsg(n)}return f.apply(this,arguments)}}
{const f=tick;tick=function(){if(RVCV){const v=RVCV.bak.view;rvExit(1);if(view=='cover')view=v&&v!='cover'?v:'music'}return f.apply(this,arguments)}}
{const f=save;save=function(){if(!RVCV||RVCV.S!==S)return f.apply(this,arguments);const c={cov:S.cov,al:S.al,w:S.cvWip};try{rvCommit()}catch(e){console.error(e)}S.cov=RVCV.bak.cov;S.al=RVCV.bak.al;if(RVCV.bak.wip)S.cvWip=RVCV.bak.wip;else delete S.cvWip;try{return f.apply(this,arguments)}finally{S.cov=c.cov;S.al=c.al;if(c.w)S.cvWip=c.w;else delete S.cvWip}}}
{const g=()=>{const n=rvCommit();ui.cd.status='confirmed';rvMsg(n);render()},a=saveDraft,b=confirmCov,c=cvBackProd;
 saveDraft=function(){return RVCV?g():a.apply(this,arguments)};confirmCov=function(){return RVCV?g():b.apply(this,arguments)};cvBackProd=function(){return RVCV?rvBack(1):c.apply(this,arguments)}}
{const f=newDesign;newDesign=function(){const d=f.apply(this,arguments);if(RVCV){const x=RVCV.x,l=d.layers.find(l=>l.name=='Release Number');if(l&&x.num&&x.kind!='album')l.txt='Single #'+x.num}return d}}
// the members of the release (graduates too); everybody when the release has no lineup record
{const f=cvPool;cvPool=function(){if(!RVCV)return f.apply(this,arguments);const R=RVCV;if(!R.list){const M=[...S.members,...(S.alumni||[])],on=(m,s)=>(m.hist||[]).some(h=>h.rid==R.rid&&(s==null||h.song==s));let L=M.filter(m=>on(m,R.x.mainId));if(!L.length)L=M.filter(m=>on(m));R.list=(L.length?L:M).map(m=>m.id)}
  return{ok:true,has:()=>true,tag:()=>'',msg:'',list:R.list.slice(),map:null}}}
// a member put on the cover now wears the costume of the release's main song
function rvDress(){if(!RVCV||!ui.cd)return;const o=S.songs[RVCV.x.mainId];ui.cd.layers.forEach(l=>{if(l.t!='m'||l.rvm===l.mid)return;l.rvm=l.mid;if(l.czSrc)return;let c=null;try{c=o&&czMain(o)?czFor(o,l.mid):null}catch(e){}if(c)l.cd=JSON.parse(JSON.stringify(c));else delete l.cd})}
{const f=cvStudioRand;cvStudioRand=function(){if(!RVCV)return f.apply(this,arguments);if(!ui.cd)return;const old=JSON.stringify(ui.cd),hu=(ui.hu||[]).slice(),t=toast,r=render,hx=()=>'#'+[0,0,0].map(()=>rnd(70,240).toString(16).padStart(2,'0')).join('');
  try{toast=()=>{};render=()=>{};ui.cd.bg={type:BGT[rnd(0,BGT.length-1)],c1:hx(),c2:hx(),pc:'#ffffff',int:.45,seed:rnd(1,9999)};if(!ui.cd.layers.some(l=>l.t=='m')){const id=cvPool().list[0];if(id!=null)ui.cd.layers.unshift(mkM(id))}[cvRandMem,cvRandPos,cvRandPose,cvRandText].forEach(g=>g())}catch(e){console.error(e)}finally{toast=t;render=r}
  ui.hu=[...hu,old].slice(-60);ui.hr=[];toast(RV_T('Random cover created. Undo brings back your previous design.','สุ่มปกใหม่แล้ว กดย้อนกลับเพื่อกลับไปใช้แบบเดิมได้'));render()}}
{const f=cv3Tools;cv3Tools=function(){const h=f.apply(this,arguments);if(!RVCV)return h;const o=rvRecs(RVCV.rid).some(x=>x.cov0&&x.cov0[ui.ed]),b=`<button class="cvchip rcvx" data-notr onclick="rvDiscard()">✕ ${RV_T('Discard changes','ยกเลิกการแก้ไข')}</button>${o?`<button class="cvchip" data-notr onclick="rvOrig()">↺ ${RV_T('Original cover','ปกเดิม')}</button>`:''}`;return h?h.replace('<div class="cv3tools">',()=>'<div class="cv3tools">'+b):`<div class="cv3tools">${b}</div>`}}
{const f=V.cover;V.cover=function(){if(!RVCV)return f.apply(this,arguments);if(ui.cd)rvDress();let h=f.apply(this,arguments);const x=RVCV.x;
  return h.replace(/<h2 class="ht">[^<]*<\/h2>/,()=>`<h2 class="ht" data-notr>${RV_T('Edit a released cover','แก้ไขปกย้อนหลัง')} · ${esc(String(x.title||'').replace(/^Album: /,''))}</h2>`).split('Back to Production').join(RV_T('Save and go back','บันทึกและกลับ'))}}
// ---- the mode in the Discography ------------------------------------------------------------------------------------------------
const rvBtns=x=>rvKeys(x).map(k=>`<button class="b s" data-rv="${esc(k)}" onclick="event.stopPropagation();rvOpen('${rvId(x)}',this.dataset.rv)">✎ ${k==RV_AC&&rvKeys(x).length>1?RV_T('Main cover (shown in lists)','ปกหลัก (ที่แสดงในรายการ)'):esc(k)}</button>`).join('');
{const f=srxDiscHtml;srxDiscHtml=function(){const has=srxAllRel().length;if(!has)return f.apply(this,arguments);const on=ui.rvm,bar=`<div class="row rcvbar" data-notr><button class="b s ${on?'p':''}" onclick="ui.rvm=${on?0:1};render()">${on?'✔ '+RV_T('Done editing covers','ออกจากโหมดแก้ไขปก'):'✎ '+RV_T('Cover editing mode','โหมดแก้ไขปกย้อนหลัง')}</button></div>`;
  if(!on)return bar+f.apply(this,arguments);
  return bar+`<p class="st" data-notr>${RV_T('Choose the edition whose cover you want to change. Sales, fans and records stay the same.','เลือกเวอร์ชันที่ต้องการแก้ปก ยอดขาย แฟนคลับ และสถิติไม่เปลี่ยน')}</p>`+srxAllRel().map(({x,d})=>{const cv=x.covers&&(x.covers['Album Cover']||fc(x));return`<div class="row disc srxrow rcvrow">${cv?srxThumb(cv,64):`<span class="cover" style="width:64px;height:64px;background:${x.color||'#cdbdf5'}"></span>`}<span class="srxinf"><b data-notr>${esc(String(x.title||'').replace(/^Album: /,''))}</b><small>${d!=null?jd(d):''}</small><span class="row">${rvBtns(x)}</span></span></div>`}).join('')}}
{const add=x=>{if(x&&ui.mod&&ui.mod.t=='html'){ui.mod.h=ui.mod.h.replace('</h2>',()=>`</h2><div class="row"><span class="st" data-notr>${RV_T('Edit cover','แก้ไขปก')}:</span>${rvBtns(x)}</div>`);render()}},a=showEds,b=srxShow;
 showEds=function(i){const r=a.apply(this,arguments);try{add(S.singles[i])}catch(e){console.error(e)}return r};srxShow=function(id){const r=b.apply(this,arguments);try{const p=srxGet(id);if(p&&p.st=='released')add(p.rec)}catch(e){console.error(e)}return r}}
{const s=document.createElement('style');s.textContent='.rcvrow{cursor:default}.rcvrow .srxinf{min-width:0}.rcvrow .srxinf .row{flex-wrap:wrap;gap:6px;margin-top:4px}.rcvbar{margin-bottom:8px}.cvchip.rcvx{color:var(--err)}';document.head.appendChild(s)}
// albums edited before the main cover followed its Type: bring the main cover up to date once
function rvHeal(x){if(!x||!x.covers||!x.cov0||x.cvh)return 0;x.cvh=1;const m=x.covers[RV_AC];if(!m||x.cov0[RV_AC])return 0;const k=Object.keys(x.cov0).find(k=>k!=RV_AC&&x.covers[k]&&rvSame(x.cov0[k],m)&&!rvSame(x.covers[k],m));if(!k)return 0;x.cov0[RV_AC]=m;x.covers[RV_AC]=JSON.parse(JSON.stringify(x.covers[k]));return 1}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{S&&(S.groups||[]).forEach(g=>{const X=gsCtx(g.id,'srx');[...(gsCtx(g.id,'singles')||[]),...(gsCtx(g.id,'albums')||[]),...((X&&X.list)||[]).map(p=>p.rec)].forEach(rvHeal)})}catch(e){console.error('covers',e)}return r}}
