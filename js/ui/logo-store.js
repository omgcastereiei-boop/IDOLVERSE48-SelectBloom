// =====================================================================================
//  Group logos — records in the save, versions, pictures (drawing: js/art/logo-art.js, editor: js/ui/logo-studio.js)
// -------------------------------------------------------------------------------------
//  S.lgo = {L:[{id, g: group, n: name, d: day, V:[{id, n, d, c:{pri, com?, ico?, mon?, tra?}}]}], off:{group:{l,v}},
//           hist:{group:[{d,l,v}]}, x:{version: record brought in with a shared costume}, md:{group: merchandise designs}}
//  · A version never changes after it was saved: saving in the editor adds a new one. Everything that shows a logo keeps
//    {g, l, v, k: variation, m: colour version}, so finished covers, costumes and goods stay as they were.
//  · A variation that was not edited on its own is worked out from the primary logo (lgDerive).
// =====================================================================================
const lgT=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const LG_MAX=40,LG_VMAX=60;
const lgNew=()=>({L:[],off:{},hist:{},x:{},md:{}});
const lgS0=()=>{if(!S)return lgNew();if(!S.lgo||typeof S.lgo!='object')S.lgo=lgNew();return S.lgo};
const lgUid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const lgLogos=gid=>lgS0().L.filter(L=>L.g==gid),lgLogo=id=>lgS0().L.find(L=>L.id==id),lgVer=(l,v)=>{const L=lgLogo(l);return L&&L.V.find(x=>x.id==v)};
const lgOff=gid=>{const o=lgS0().off[gid];if(!o)return null;const L=lgLogo(o.l),V=L&&L.V.find(x=>x.id==o.v);return V?{l:L.id,v:V.id,L,V}:null};
const lgOffAt=(gid,day)=>{const H=(lgS0().hist[gid]||[]).filter(h=>h.d<=day&&lgVer(h.l,h.v)).at(-1);return H||null};
const lgRef=(gid,k='pri',m)=>{const o=lgOff(gid);return o?{g:+gid,l:o.l,v:o.v,k,...(m?{m}:{})}:null};
function lgVarOf(c,k){if(c[k]){if(k=='tra'&&lgBgOn(c[k])){const R={...c[k]};delete R.bg;return R}return c[k]}return lgDerive(c.pri,k)}
function lgSetOff(gid,l,v){const D=lgS0();if(!lgVer(l,v))return false;D.off[gid]={l,v};const H=D.hist[gid]=D.hist[gid]||[],z=H.at(-1);if(z&&z.l==l&&z.v==v)return true;if(z&&z.d==S.day)Object.assign(z,{l,v});else H.push({d:S.day,l,v});return true}
// the composition behind a reference; null when it is not in this save
const LG_DC=new WeakMap();
function lgComp(R){if(!R)return null;const V=lgVer(R.l,R.v)||lgS0().x[R.v]||(R.c&&R.c.pri?R:null);if(!V)return null;const c=V.c,k=LGV.some(z=>z[0]==R.k)?R.k:'pri';let M=LG_DC.get(c);if(!M)LG_DC.set(c,M={});return M[k]=M[k]||lgVarOf(c,k)}
const LG_CV=[['','Original','สีเดิม'],['#ffffff','White','ขาว'],['#1f1b24','Black','ดำ'],['gold','Gold','ทอง'],['silver','Silver','เงิน']];
const lgM=m=>m&&(lgOwn(LG_FOIL,m)||/^#[0-9a-f]{6}$/i.test(m))?m:null;
const lgRefClean=q=>{if(!q||typeof q!='object')return null;const s=v=>/^[\w-]{1,24}$/.test(v||'')?v:'',o={g:+q.g||0,l:s(q.l),v:s(q.v),k:LGV.some(z=>z[0]==q.k)?q.k:'pri'};if(!o.v)return null;if(lgM(q.m))o.m=q.m;if(['emb','patch'].includes(q.ap))o.ap=q.ap;if(q.c&&q.c.pri){const c=lgCClean(q.c);if(c)o.c=c}return o};
function lgCClean(c){const o={};LGV.forEach(([k])=>{const z=c&&c[k]&&lgClean(c[k]);if(z)o[k]=z});return o.pri?o:null}
// ---- pictures as <img>: drawn once per composition ------------------------------------------------------------------------------
const LG_IMG=new Map();
function lgUri(C,o={}){const m=o.mono||'',key=JSON.stringify([C,m,o.nobg?1:0,o.sq?1:0]);let u=LG_IMG.get(key);if(u)return u;LG_WAIT=0;let s=lgSvg(C,{...o,id:'l'});if(o.sq)s=s.replace(/viewBox="([^"]+)"/,(z,v)=>{const[x,y,w,h]=v.split(' ').map(Number),q=Math.max(w,h);return`viewBox="${lgR(x-(q-w)/2)} ${lgR(y-(q-h)/2)} ${q} ${q}"`});
 const B=/viewBox="[^ ]+ [^ ]+ ([^ ]+) ([^"]+)"/.exec(s);s=s.replace('<svg ',`<svg width="${B[1]}" height="${B[2]}" `);u='data:image/svg+xml,'+encodeURIComponent(s);if(!LG_WAIT){LG_IMG.set(key,u);if(LG_IMG.size>400)LG_IMG.delete(LG_IMG.keys().next().value)}return u}
const lgImg=(C,css='',alt='',o={})=>`<img class="lgi" alt="${esc(alt)}" decoding="async" draggable="false" style="${css}" src="${lgUri(C,o)}">`;
// light lettering needs a dark tile behind it on the game's light pages
const LG_TN=new WeakMap();
function lgDark(C){if(LG_TN.has(C))return LG_TN.get(C);let d=false;if(!lgBgOn(C)&&!C.mono){const L=lgEls(C),c=E=>lgLum(lgCol(C.p,E.ow?E.oc||'O':E.c,E.t=='x'?C.p.T:C.p.P)),M=L.filter(E=>E.ro=='main'||E.ro=='sym'||E.ro=='shape');d=(M.length?M:L).length>0&&(M.length?M:L).every(E=>c(E)>.88&&!(E.ow&&lgLum(lgCol(C.p,E.c,C.p.T))<.85))}else if(C.mono)d=C.mono[0]=='#'&&lgLum(C.mono)>.85;LG_TN.set(C,d);return d}
// the group badge used all over the game: the official logo when there is one, the symbol badge otherwise
function lgBadge(C,sz,title){return`<span class="gslogo lgb ${lgDark(C)?'dk':''}" style="width:${sz}px;height:${sz}px" title="${esc(title||'')}">${lgImg(C,'',title,{sq:sz<40})}</span>`}
{const f=gsLogo;gsLogo=function(g,sz=40){try{if(g&&g.id!=null&&S&&S.lgo){const R=lgRef(g.id,sz<44?'ico':'pri');if(R){const C=lgComp(R);if(C)return lgBadge(C,sz,g.name)}}}catch(e){console.error(e)}return f.apply(this,arguments)}}
// a wide logo for headers and cards; '' when the group has none
const lgWide=(gid,h=44,k='tra',cls='')=>{try{const R=lgRef(gid,k),C=R&&lgComp(R);return C?`<span class="lgw ${cls} ${lgDark(C)?'dk':''}">${lgImg(C,`height:${h}px;max-width:100%`,(grp(gid)||{}).name)}</span>`:''}catch(e){console.error(e);return''}};
const lgRivalImg=(name,color,sz=26)=>{try{const C=lgDerive(lgRival(name,color),'ico');return lgBadge(C,sz,name)}catch(e){console.error(e);return''}};
// logo inside another drawing: fits into x, y, w, h (SVG group)
function lgIn2(R,x,y,w,h,id,o={}){const C=R&&(R.els?R:lgComp(R));if(!C)return'';const B=lgBoxOf(o.nobg?{...C,bg:null}:C),k=Math.min(w/(B[2]-B[0]),h/(B[3]-B[1]));return`<g transform="translate(${lgR(x+w/2-(B[0]+B[2])/2*k)} ${lgR(y+h/2-(B[1]+B[3])/2*k)}) scale(${Math.round(k*1e4)/1e4})"${o.op?` opacity="${o.op}"`:''}>${lgPaint(C,id,{mono:o.mono||lgM(R.m)||undefined,nobg:o.nobg})}</g>`}
// ---- old saves and broken data ----------------------------------------------------------------------------------------------------------
function lgMigrate(){if(!S)return;const D=lgS0();for(const k of['off','hist','x','md'])if(!D[k]||typeof D[k]!='object')D[k]={};D.L=(Array.isArray(D.L)?D.L:[]).filter(L=>L&&L.id&&Array.isArray(L.V));D.L.forEach(L=>{L.V=L.V.filter(V=>V&&V.id&&(V.c=lgCClean(V.c||{})));L.n=lgTxt(L.n,40)||'Logo'});D.L=D.L.filter(L=>L.V.length);
 for(const g in D.off)if(!lgVer(D.off[g].l,D.off[g].v))delete D.off[g];for(const g in D.hist)D.hist[g]=ztxArr(D.hist[g]);for(const v in D.x){const c=lgCClean((D.x[v]||{}).c||{});if(c)D.x[v]={c};else delete D.x[v]}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{lgMigrate()}catch(e){console.error(e)}return r}}
{const f=newGame;newGame=function(){const r=f.apply(this,arguments);try{lgMigrate()}catch(e){console.error(e)}return r}}
// is this version part of a finished design somewhere in the save?
function lgUsed(v){const D=S.lgo,pat='"v":"'+v+'"';let hit=false;if(JSON.stringify(D.md).includes(pat))return true;for(const k in S){if(k=='lgo')continue;try{const j=JSON.stringify(S[k]);if(j&&j.includes(pat)){hit=true;break}}catch(e){}}return hit||!!(ui.cd&&JSON.stringify(ui.cd).includes(pat))||!!(ui.czE&&JSON.stringify(ui.czE.p||{}).includes(pat))}
// ---- My Collection: a costume carries the logos printed on it ----------------------------------------------------------------------------
const lgStrip=p=>p&&Array.isArray(p.TX)&&p.TX.some(X=>X&&X.lg&&X.lg.c)?{...p,TX:p.TX.map(X=>X&&X.lg&&X.lg.c?{...X,lg:(({c,...r})=>r)(X.lg)}:X)}:p;
const lgCarry=p=>p&&Array.isArray(p.TX)&&p.TX.some(X=>X&&X.lg)?{...p,TX:p.TX.map(X=>{if(!X||!X.lg||X.lg.c)return X;const V=lgVer(X.lg.l,X.lg.v)||lgS0().x[X.lg.v];return V?{...X,lg:{...X.lg,c:lgClone(V.c)}}:X})}:p;
if(typeof mcolCzAdd=='function'){const f=mcolCzAdd;mcolCzAdd=function(n,p,...r){return f.call(this,n,lgCarry(p),...r)}}
if(typeof mcolCzUse=='function'){const f=mcolCzUse;mcolCzUse=function(ids){const L=czLib().ds,n=L.length,r=f.apply(this,arguments);try{let hit=0;L.slice(n).forEach(d=>ztxArr(d.p&&d.p.TX).forEach(X=>{if(X&&X.lg&&X.lg.c){if(!lgVer(X.lg.l,X.lg.v))lgS0().x[X.lg.v]={c:X.lg.c};delete X.lg.c;hit=1}}));if(hit)render()}catch(e){console.error(e)}return r}}
