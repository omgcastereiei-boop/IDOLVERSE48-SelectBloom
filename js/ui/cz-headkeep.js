// =====================================================================================
//  IDOLVERSE48: Select Bloom! — "Keep the headgear" when a member puts on a chosen costume
// -------------------------------------------------------------------------------------
//  With the box ticked (ui.hk, until the game is closed) every costume taken from a song, the library, a preset or
//  another member changes the clothes only: hats, ribbons, crowns, clips and hair flowers stay the ones this member
//  wears now, with their size, place and layer. Somebody without a costume yet gets the chosen costume as it is.
//  The saved design, the preset and the other song are never changed: only the member's own copy is mixed.
// =====================================================================================
const HK_T=(en,th)=>typeof UIP!='undefined'&&UIP.lang=='th'?th:en,hkOn=()=>!!ui.hk;
const hkSet=(()=>{let R=null;return()=>{if(!R){R={c:new Set(),p:new Set(['sbeach.hairscarf'])};CZT.filter(u=>u[2]=='head').forEach(u=>{u[3].forEach(k=>R.c.add(k));u[4].forEach(k=>R.p.add(k))});R.p.delete('stro.corsage')}return R}})();
// pieces saved under an older category name count by the category they belong to now
const hkIs=path=>{const H=hkSet(),[c0,k]=String(path).split('.'),D=c0!='a'&&k&&CZX[k],c=D&&D.cat||c0;return k!='corsage'&&(H.p.has(c+'.'+k)||H.c.has(c))};
function hkPaths(p){const L=[];if(p&&typeof p=='object')Object.keys(p).forEach(c=>{if(c=='XL'||c=='LY'||!p[c]||typeof p[c]!='object'||'t'in p[c])return;Object.keys(p[c]).forEach(k=>{if(p[c][k]&&hkIs(c+'.'+k))L.push(c+'.'+k)})});return L}
// clothes of `n` with the headgear of `o` (o empty: the whole costume n)
function hkMix(n,o){if(!n||!o)return n&&czClone(n);const q=czClone(n),w=czClone(o),xl=P=>P&&hkIs(P.c+'.'+P.t),arr=x=>Array.isArray(x)?x:[];
 hkPaths(q).forEach(x=>{const[c,k]=x.split('.');delete q[c][k]});hkPaths(w).forEach(x=>{const[c,k]=x.split('.');(q[c]=q[c]||{})[k]=w[c][k]});
 const X=q.XL&&typeof q.XL=='object'?q.XL:{},Y=w.XL&&typeof w.XL=='object'?w.XL:{},gone=new Set(),nm={};Object.keys(X).forEach(k=>{if(xl(X[k])){delete X[k];gone.add('XL.'+k)}});
 Object.keys(Y).forEach(k=>{if(!xl(Y[k]))return;let i=1;while(X['x'+i])i++;X['x'+i]=Y[k];nm['XL.'+k]='XL.x'+i});if(Object.keys(X).length)q.XL=X;else delete q.XL;
 if(arr(q.LY).length||arr(w.LY).length){const a=arr(q.LY).filter(x=>x.startsWith('XL.')?!gone.has(x):!hkIs(x)),b=arr(w.LY).filter(x=>nm[x]||(!x.startsWith('XL.')&&hkIs(x))).map(x=>nm[x]||x);if(a.length||b.length)q.LY=[...a,...b];else delete q.LY}return q}
const hkP=(n,o)=>hkOn()?hkMix(n,o):n;
// ---- the box ---------------------------------------------------------------------------------------------------------------
let HK_RE=null;
const hkBox=()=>`<label class="hkb" data-notr><input type="checkbox" ${hkOn()?'checked':''} onchange="hkTog(this.checked)"><span><b>${HK_T('Keep the headgear','ไม่เปลี่ยนเครื่องหัว')}</b><small>${HK_T('Only the clothes change; each member keeps the headgear she wears now','เปลี่ยนเฉพาะชุด แต่ละคนใส่เครื่องหัวเดิมของตัวเอง')}</small></span></label>`;
function hkTog(v){ui.hk=v?1:0;try{if(ui.mod&&ui.mod.t=='html'&&HK_RE&&/class="hkb"/.test(ui.mod.h||''))return HK_RE()}catch(e){console.error(e)}render()}
const hkIn=h=>h&&h.includes('</h2>')?h.replace('</h2>','</h2>'+hkBox()):h;
{const f=czPsOpen;czPsOpen=function(i,g){cz3Quiet(()=>f.apply(this,arguments));if(ui.mod&&/czPsPick\(/.test(ui.mod.h||'')){ui.mod.h=hkIn(ui.mod.h);HK_RE=()=>czPsOpen(i,g)}render()}}
['czPickHtml','ccDrLibHtml','ccDzHtml','ccCzPickHtml','thCzCopyHtml','plCzCopyHtml'].forEach(n=>{const f=window[n];if(typeof f!='function')return;window[n]=function(){const h=f.apply(this,arguments);if(h)HK_RE=()=>{ui.mod.h=window[n]();render()};return hkIn(h)}});
// next to the preset button of every costume editor (and above the songs of the Stage costume tab)
{const f=render;render=function(){const r=f.apply(this,arguments);try{if(!document.querySelector('.hkb.pg')){const a=[...document.querySelectorAll('.czpsb,select[onchange*="pdcFrom("],select[onchange*="gczFrom("],select[onchange*="pczFrom("]')].find(x=>!x.closest('.mod'));if(a){const d=document.createElement('div');d.innerHTML=hkBox();const l=d.firstChild;l.classList.add('pg');a.after(l)}}}catch(e){}return r}}
{const f=thCzTab;thCzTab=function(s){const h=f.apply(this,arguments);return h.includes('thCzFromQ(')?hkBox().replace('"hkb"','"hkb pg"')+h:h}}
// ---- one member in the editor: the headgear on screen stays -------------------------------------------------------------------
function hkEdit(fn){const E=ui.czE,o=E&&E.p?czClone(E.p):null,m0=ui.mod,r=cz3Quiet(fn);if(o&&ui.czE===E&&E.p&&csHr(E.p)!=csHr(o))E.p=hkMix(E.p,o);const M=ui.mod;if(M&&M!==m0&&M.t=='cf'&&M.fn){const g=M.fn;M.fn=()=>hkEdit(g)}render();return r}
['czPsPick','plCzLib','ccDrLib','pdcFrom','gczFrom','pczFrom','thCzLib'].forEach(n=>{const f=window[n];if(typeof f=='function')window[n]=function(a,b){if(!hkOn()||(n=='pdcFrom'&&a=='new')||(n=='pczFrom'&&a=='new')||(n=='thCzLib'&&b))return f.apply(this,arguments);return hkEdit(()=>f.apply(this,arguments))}});
// ---- several members: each keeps her own ---------------------------------------------------------------------------------------
let HK_ALL=0;
// thSetOwn (theater2.js) reads HK_ALL
function hkMany(fn){const m0=ui.mod,H=ui.scz&&view=='songcz'?plCzHost(ui.scz.song):null,Z=H&&H.o?czSongZ(H.o).mem:null,B={},E=ui.czE;if(Z)H.mem.forEach(m=>{const w=Z[m.id];const p=w&&w.own&&w.ok?w.own.p:czFor(H.o,m.id);if(p)B[m.id]=[p,czClone(p)]});
 let r;HK_ALL++;try{r=cz3Quiet(fn)}finally{HK_ALL--}
 if(Z){let n=0;for(const id in B){const w=Z[id];if(w&&w.own&&w.own.p&&w.own.p!==B[id][0]){w.own.p=hkMix(w.own.p,B[id][1]);n++}}if(n){if(!H.single)czSync(H.o);if(ui.czE!==E)plCzLoad();CS_SYT=0}}
 const M=ui.mod;if(M&&M!==m0&&M.t=='cf'&&M.fn){const g=M.fn;M.fn=()=>hkMany(g)}render();return r}
['thCzFrom','thCzFromQ','thCpGo','plCzCpGo'].forEach(n=>{const f=window[n];if(typeof f=='function')window[n]=function(){return hkOn()?hkMany(()=>f.apply(this,arguments)):f.apply(this,arguments)}});
{const f=thCzLib;thCzLib=function(d,all){return hkOn()&&all?hkMany(()=>f.apply(this,arguments)):f.apply(this,arguments)}}
{const f=czPickUse;czPickUse=function(k,id,all){if(!hkOn())return f.apply(this,arguments);const X=ui.czpk&&ui.czpk.ctx=='th'?thCzCtx():null;return(all||(X&&X.tr)?hkMany:hkEdit)(()=>f.apply(this,arguments))}}
// "wear this song's costumes": seen in the preview, so it is mixed there
const HK_CUR={song:(a,id)=>{const o=S.songs[a],w=((o.cdz||{}).mem||{})[id];return w&&w.own&&w.ok?w.own.p:czFor(o,id)},th:(a,id)=>{const X=thCzCtx();return X&&thCzOf(X.it,id)},cc:(a,id)=>{const C=ccCur(),r=C&&ccItem(C,a);return r&&ccCzFor(C,r.s,r.s.items.indexOf(r.it),id)}};let HK_TG=null;
Object.keys(HK_CUR).forEach(k=>{const f=csTg[k];csTg[k]=function(a){const T=f.apply(this,arguments);if(T)HK_TG=id=>HK_CUR[k](a,id);return T}});
{const f=csPlan;csPlan=function(){const L=f.apply(this,arguments);return hkOn()&&HK_TG?L.map(x=>({...x,p:hkMix(x.p,HK_TG(x.id))})):L}}
{const f=csWear;csWear=function(sc,key,arg){const m0=ui.mod;cz3Quiet(()=>f.apply(this,arguments));if(ui.mod&&ui.mod!==m0&&/csWearGo\(/.test(ui.mod.h||'')){ui.mod.h=hkIn(ui.mod.h);HK_RE=()=>csWear(sc,key,arg)}render()}}
// concerts
{const f=ccCzMemSet;ccCzMemSet=function(i){const C=ccCur(),P=ui.cczp,r=C&&P&&ccItem(C,P.iid);if(!hkOn()||!(i>=0)||!r)return f.apply(this,arguments);const o=ccCzFor(C,r.s,r.s.items.indexOf(r.it),P.mid),b=o&&czClone(o),e=(P.list||[])[i],mid=P.mid;const v=cz3Quiet(()=>f.apply(this,arguments)),z=r.it.cz;if(e&&!ui.mod&&z&&z.memP&&z.memP[mid]){z.memP[mid]=hkMix(e.p,b);if(view=='cccz')ccDrLoad()}render();return v}}
{const f=ccDzPick;ccDzPick=function(did){const C=ccCur(),P=ui.ccdz,r=C&&P&&ccItem(C,P.iid),d=czD(did);if(!hkOn()||!r||!d)return f.apply(this,arguments);const p=CC_SETOK;CC_SETOK=1;try{if(!ccEdit(C))return;const X={C,s:r.s,it:r.it,idx:r.s.items.indexOf(r.it),M:ccPerf(r.it)},L=X.M.map(id=>[id,hkMix(d.p,ccCzFor(C,X.s,X.idx,id))]);if(!L.length)return f.apply(this,arguments);L.forEach(([id,q])=>ccDrSet(X,id,q))}finally{CC_SETOK=p}ui.mod=null;toast(HK_T(`“${d.name}” for every member, with their own headgear.`,`ทุกคนใส่ “${d.name}” โดยใช้เครื่องหัวเดิม`));render()}}
