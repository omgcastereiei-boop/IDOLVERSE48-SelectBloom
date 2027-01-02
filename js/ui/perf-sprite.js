// =====================================================================================
//  IDOLVERSE48: Select Bloom! — keep the portrait sprite small
// -------------------------------------------------------------------------------------
//  Portraits are drawn once into a hidden sprite (characters.js: ptUse) and reused. The sprite was
//  only cleared after 4000 faces, so in a long game it held thousands of SVG elements and every
//  screen update re-styled all of them ("Next day" and "+7" became slow). After each screen update,
//  while the browser is idle, faces that are no longer on screen are removed from the sprite
//  (they are simply drawn again when needed).
// =====================================================================================
let PT_PRUNE=0;
function ptPrune(){PT_PRUNE=0;try{const el=document.getElementById('ptspr');if(!el||PT_SPR.size<=40)return;const used=new Set();document.querySelectorAll('use[href^="#ps"]').forEach(u=>used.add(u.getAttribute('href').slice(1)));
 // pop-ups kept for "Back" (and the open pop-up's stored html) still need their faces
 try{const keep=[ui&&ui.mod&&ui.mod.h,ui&&ui.modNext&&ui.modNext.h,...((typeof MB!='undefined'&&MB.stack)||[]).map(z=>z&&z.m&&z.m.h)];keep.forEach(h=>{if(typeof h!='string')return;const re=/href="#(ps\d+)"/g;let m;while((m=re.exec(h)))used.add(m[1])})}catch(e){}
 for(const [k,y]of PT_SPR){const id=(y.u.match(/href="#([^"]+)"/)||[])[1];if(id&&!used.has(id)){PT_SPR.delete(k);const s=document.getElementById(id);if(s&&s.parentNode==el){try{if(typeof PT_GONE!='undefined')PT_GONE.set(id,{k,y,html:s.outerHTML})}catch(e){}s.remove()}}}}catch(e){console.error(e)}}
{const f=render;render=function(){const r=f.apply(this,arguments);if(!PT_PRUNE){PT_PRUNE=1;(window.requestIdleCallback||(c=>setTimeout(c,200)))(ptPrune,{timeout:1500})}return r}}
// ---- iPhone / iPad / Safari (WebKit): portraits as images ------------------------------------------------------------
//  WebKit re-creates every <use> reference of the sprite as live SVG (with its masks, clip paths and gradients), which
//  can exhaust memory on iOS when a screen shows many members (the tab then crashes: "A problem repeatedly occurred").
//  On WebKit each portrait is drawn ONCE into an SVG image (data URL) and every copy on screen is that image: the page
//  stays tiny and the browser keeps a cached bitmap instead of thousands of SVG elements. Looks the same.
// Android: on some phones the GPU cannot draw a screen full of live SVG portraits (whole rows of cards turn into noise).
//  Same image pipeline, but the live SVG is never put on screen: a plain placeholder is shown until the PNG is ready, and
//  the PNG is drawn by a software canvas (willReadFrequently), so the GPU only ever receives finished bitmaps.
const PT_AND=(()=>{try{return/Android/i.test(navigator.userAgent||'')||(/Linux/i.test(navigator.platform||'')&&navigator.maxTouchPoints>0)||/[?&]ptand=1/.test(location.search)}catch(e){return false}})();
const PT_WK=(()=>{try{const u=navigator.userAgent||'',ios=/iPad|iPhone|iPod/.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),saf=/^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(u);return ios||saf||PT_AND||/[?&]ptimg=1/.test(location.search)}catch(e){return false}})();
// the drawing context for a canvas that turns an SVG into a picture file. On Android it is a software one: the GPU of some
// phones leaves out everything filled with a gradient (black stage, member without face and clothes)
const cv2d=c=>c.getContext('2d',PT_AND?{willReadFrequently:true}:undefined);
// PT_RAW: draw plain SVG (for pictures that are themselves turned into an image file: an SVG shown as an image cannot load
// the blob images used on WebKit, so its figures would be missing)
let PT_RAW=0;
const PT_IMG=new Map(),FIG_IMG=new Map();
// the image caches are trimmed while the browser is idle, oldest first, and only pictures that are NOT on screen (or in a
// pop-up kept for "Back") are released. (The caches used to be emptied all at once at 300 / 600 pictures: on screens with
// many pictures — e.g. the Costume Studio with its design library — every picture on screen broke and showed "?".)
let PT_EV=0;
function ptEvictSoon(){if(PT_EV)return;PT_EV=1;setTimeout(ptEvict,400)}
function ptEvict(){PT_EV=0;try{if(PT_IMG.size<=600&&FIG_IMG.size<=400&&PT_BY.size<=1400)return;const used=new Set();document.querySelectorAll('image').forEach(i=>used.add(i.getAttribute('href')));
 try{[ui&&ui.mod&&ui.mod.h,ui&&ui.modNext&&ui.modNext.h,...((typeof MB!='undefined'&&MB.stack)||[]).map(z=>z&&z.m&&z.m.h)].forEach(h=>{if(typeof h!='string')return;const re=/href="(blob:[^"]+)"/g;let m;while((m=re.exec(h)))used.add(m[1])})}catch(e){}
 const drop=y=>{y.dead=1;PT_BY.delete(y.url);const a=y.url;setTimeout(()=>{try{URL.revokeObjectURL(a)}catch(e){}},1000)};
 const trim=(M,cap)=>{if(M.size<=cap)return;let n=M.size-Math.round(cap*.8);for(const[k,y]of M){if(n<=0)break;if(used.has(y.url))continue;M.delete(k);drop(y);n--}};
 trim(PT_IMG,600);trim(FIG_IMG,400);const live=new Set([...PT_IMG.values(),...FIG_IMG.values()]);for(const[u,y]of PT_BY)if(!live.has(y)&&!used.has(u)&&!y.st)drop(y)}catch(e){console.error(e)}}
// pictures kept in stored html (pop-ups opened again, result notes) may still point at the SVG image that was replaced by
// its PNG: such an image switches to the PNG instead of failing to load
const PT_REPL=new Map();
window.addEventListener('error',e=>{const t=e.target;if(!t||!t.tagName||!/^image$/i.test(t.tagName))return;const h=t.getAttribute('href');let n=PT_REPL.get(h),k=0;while(n&&PT_REPL.has(n)&&k++<4)n=PT_REPL.get(n);if(n)t.setAttribute('href',n)},true);
// Every picture is one record y = {url, u, k, vb, cb, mk, max, fix, pk, sc}:
//  mk() draws the SVG (only when its turn comes), cb = canvas size at scale 1, sc = scale of the finished PNG (0 = not ready).
//  · The first pictures of a screen update are shown at once as SVG (an editor preview must not blink); a crowd gets a plain
//    placeholder, so the page opens immediately and the pictures the player is looking at are drawn first.
//  · A picture is drawn in the size it is shown in, and again larger only when it is really shown larger.
//  · Finished pictures are kept on the device (IndexedDB "idolverse48-pics"), so opening the game again, or a game update that
//    does not change the character art, does not draw them again. ART_V (index.html, written by tools/build.js) = art version.
let PT_BURST=0;const PT_BY=new Map(),PT_STEP=[1,1.5,2,3];
// HTML forgives an attribute written twice or a control character, a picture file does not: one such piece would empty the whole picture
function svgFix(s){return String(s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replace(/<[a-zA-Z][^<>]*>/g,t=>{const A=t.match(/\s[\w:-]+="/g);if(!A||A.length<2||new Set(A.map(x=>x.trim())).size==A.length)return t;const H=new Set();return t.replace(/\s([\w:-]+)="[^"]*"/g,(m,k)=>H.has(k)?'':(H.add(k),m))})}
const ptU=svg=>URL.createObjectURL(new Blob([svgFix(svg)],{type:'image/svg+xml'}));
const ptImgTag=(url,vb)=>`<image href="${url}" x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" preserveAspectRatio="xMidYMid meet"/>`;
// the plain placeholder: one tiny bitmap per shape, shared by all pictures (an SVG file for each of the 300 pictures of a
// hairstyle page kept a phone busy for many seconds before the first picture could appear). The address stays its own.
const PT_BL=new Map();
function ptBlank(vb,tint){const q=40/Math.max(vb[2],vb[3]),w=Math.max(1,Math.round(vb[2]*q)),h=Math.max(1,Math.round(vb[3]*q)),k=w+'x'+h+(tint?'t':'');let b=PT_BL.get(k);
 if(!b){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});if(tint){x.fillStyle='#fbe6f0';x.fillRect(0,0,w,h)}const t=atob(c.toDataURL('image/png').split(',')[1]),a=new Uint8Array(t.length);for(let i=0;i<t.length;i++)a[i]=t.charCodeAt(i);b=new Blob([a],{type:'image/png'});PT_BL.set(k,b)}
 return URL.createObjectURL(b)}
function ptNew(vb,mk,o){if(!PT_BURST)setTimeout(()=>{PT_BURST=0},0);const y={vb,cb:o.cb||[vb[2],vb[3]],mk,max:o.max||3,fix:o.fix||0,pk:o.pk||null,sc:0,st:0};
 y.url=PT_BURST++<(PT_AND||ptwOn()?2:24)?ptU(mk()):ptBlank(vb,o.tint);
 y.u=ptImgTag(y.url,vb);PT_BY.set(y.url,y);if(y.pk&&PD.ix.has(y.pk))pdLoad(y);else ptPng(y);return y}
// ---- finished pictures on the device ---------------------------------------------------------------------------------------
const PD={db:null,ix:new Map(),bytes:0,get:[],put:[],cap:48e6};
const pdKey=t=>{let a=2166136261,b=5381;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b,33)^c}return(a>>>0).toString(36)+'_'+(b>>>0).toString(36)+'_'+t.length};
// clothing text is drawn with web fonts that may still be loading: never kept
const ptPk=(kind,t)=>/"TX":\[\{/.test(t)?null:kind+pdKey(t);
if(PT_WK)(()=>{try{const v=(document.querySelector('meta[name="art-v"]')||{}).content;if(!v)return;const r=indexedDB.open('idolverse48-pics',1);r.onupgradeneeded=()=>{r.result.createObjectStore('b');r.result.createObjectStore('x')};
 r.onsuccess=()=>{const db=r.result;db.onversionchange=()=>{PD.db=null;db.close()};const t=db.transaction(['b','x'],'readwrite'),x=t.objectStore('x'),q=x.get('_v');
  q.onsuccess=()=>{if(q.result!==v){t.objectStore('b').clear();x.clear();x.put(v,'_v');return}const K=x.getAllKeys(),A=x.getAll();A.onsuccess=()=>{const L=K.result.map((k,i)=>[k,A.result[i]]).filter(z=>z[0]!='_v'&&Array.isArray(z[1])).sort((p,q)=>q[1][2]-p[1][2]);let n=0;L.forEach(([k,z])=>{if(n+z[1]>PD.cap*.8){x.delete(k);t.objectStore('b').delete(k)}else{n+=z[1];PD.ix.set(k,z)}});PD.bytes=n}};
  t.oncomplete=()=>{PD.db=db};t.onabort=()=>{PD.ix.clear()}};r.onerror=e=>{e.preventDefault&&e.preventDefault()}}catch(e){}})();
function pdLoad(y){y.st=1;PD.get.push(y);if(PD.get.length>1)return;setTimeout(()=>{const L=PD.get;PD.get=[];const miss=y=>{if(y.sc||y.st!=1)return;PD.ix.delete(y.pk);y.st=0;ptPng(y)};
 try{const t=PD.db.transaction('b'),b=t.objectStore('b');L.forEach(y=>{const q=b.get(y.pk);q.onsuccess=()=>{const a=q.result,z=PD.ix.get(y.pk);if(!a||!z)return miss(y);if(y.dead)return;y.sc=z[0];y.st=0;ptShow(y,URL.createObjectURL(new Blob([a],{type:'image/png'})));ptFitSoon()};q.onerror=()=>miss(y)});t.onabort=()=>L.forEach(miss);
  const old=L.filter(y=>{const z=PD.ix.get(y.pk);return z&&Date.now()-z[2]>864e5});if(old.length){const x=PD.db.transaction('x','readwrite').objectStore('x');old.forEach(y=>{const z=PD.ix.get(y.pk);z[2]=Date.now();x.put(z,y.pk)})}}catch(e){L.forEach(miss)}},0)}
function pdSave(y,blob){if(!PD.db||!y.pk||PD.bytes>PD.cap)return;const sc=y.sc,k=y.pk;blob.arrayBuffer().then(a=>{PD.put.push([k,a,sc]);if(PD.put.length>1)return;setTimeout(()=>{const L=PD.put;PD.put=[];try{const t=PD.db.transaction(['b','x'],'readwrite');L.forEach(([k,a,sc])=>{const o=PD.ix.get(k);if(o&&o[0]>=sc)return;const z=[sc,a.byteLength,Date.now()];PD.bytes+=z[1]-(o?o[1]:0);PD.ix.set(k,z);t.objectStore('b').put(a,k);t.objectStore('x').put(z,k)});t.onabort=()=>{L.forEach(z=>PD.ix.delete(z[0]));PD.bytes=PD.cap+1}}catch(e){}},400)}).catch(()=>{})}
// ---- drawing queue -----------------------------------------------------------------------------------------------------------
// a few at a time (iPhone / iPad: many pictures decoded at once could exhaust the tab's memory and close the page)
const PT_Q=[];let PT_QN=0;
function ptPng(y){if(y.st)return;y.st=2;PT_Q.push(y);ptPngNext()}
// pictures the player is looking at come first, then the rest of the page, then pictures of pages already left
// PT_DS: picture → width on screen, PT_VS: pictures in view. The page is measured a few times a second at most.
let PT_VS=new Set(),PT_DS=new Map(),PT_VT=-1e9;
function ptScan(){PT_VS=new Set();PT_DS=new Map();const H=innerHeight;document.querySelectorAll('image').forEach(e=>{const h=e.getAttribute('href'),r=e.getBoundingClientRect();PT_DS.set(h,Math.max(PT_DS.get(h)||0,r.width));if(r.width&&r.bottom>-60&&r.top<H+60)PT_VS.add(h)});PT_VT=performance.now()}
function ptQTake(){try{if(performance.now()-PT_VT>400)ptScan();let i=PT_Q.findIndex(y=>PT_VS.has(y.url));if(i<0)i=PT_Q.findIndex(y=>PT_DS.has(y.url));if(i>=0)return PT_Q.splice(i,1)[0];const y=PT_Q.shift();y.bg=1;return y}catch(e){return PT_Q.shift()}}
// with the background threads (pt-worker.js) two pictures wait per thread, so none of them runs dry
const ptwOn=()=>typeof PTW!='undefined'&&PTW.ok,ptMax=()=>ptwOn()?PTW.W.length*2:PT_AND?3:2;
function ptPngNext(){while(PT_QN<ptMax()&&PT_Q.length){const y=ptQTake();if(y.dead)continue;PT_QN++;let done=false;const fin=()=>{if(done)return;done=true;y.st=0;PT_QN--;if(!PT_Q.length)ptFitSoon();setTimeout(ptPngNext,ptwOn()?0:y.bg?80:PT_AND?0:30)};setTimeout(fin,ptwOn()?16000:4000);ptPng1(y,fin)}}
// scale a picture needs for the size it is shown in
function ptNeed(y){if(y.fix)return y.max;const w=PT_DS.get(y.url)||0,n=w?w*(window.devicePixelRatio||1)/y.cb[0]:1.5;return Math.min(y.max,PT_STEP.find(s=>s>=n*.94)||3)}
// pictures now shown larger than they were drawn, or never finished: draw (again)
let PT_FT=0;
function ptFitSoon(){if(PT_FT)return;PT_FT=setTimeout(()=>{PT_FT=0;try{const H=innerHeight,D=window.devicePixelRatio||1;document.querySelectorAll('image').forEach(e=>{const y=PT_BY.get(e.getAttribute('href'));if(!y||y.st||y.bad||y.fix&&y.sc||y.sc>=y.max)return;const r=e.getBoundingClientRect();if(r.width&&r.bottom>-60&&r.top<H+60&&(!y.sc||r.width*D/y.cb[0]>y.sc*1.12))ptPng(y)})}catch(e){}},350)}
if(PT_WK){const f=render;render=function(){const r=f.apply(this,arguments);ptFitSoon();return r};window.addEventListener('scroll',ptFitSoon,{passive:true,capture:true})}
// every copy on screen (and stored html, through PT_REPL) switches to the finished picture
function ptShow(y,url){if(!url||y.dead||y.url==url)return;const old=y.url;y.u=y.u.replace(old,url);y.url=url;PT_BY.delete(old);PT_BY.set(url,y);PT_REPL.set(old,url);PT_SW.push(old);if(PT_SW.length==1)setTimeout(ptSwap,PT_Q.length?90:0)}
// finished pictures are put on the page together: every change repaints the whole stage picture around it
const PT_SW=[];function ptSwap(){const L=new Set(PT_SW.splice(0));document.querySelectorAll('image').forEach(e=>{const h=e.getAttribute('href');if(!L.has(h))return;let n=PT_REPL.get(h),k=0;while(PT_REPL.has(n)&&k++<4)n=PT_REPL.get(n);if(n)e.setAttribute('href',n)});setTimeout(()=>L.forEach(u=>{try{URL.revokeObjectURL(u)}catch(e){}}),3000)}
function ptPng1(y,fin){let src='';const end=()=>{fin();if(src)setTimeout(()=>{try{URL.revokeObjectURL(src)}catch(e){}},3000)},fail=()=>{y.bad=1;fin();if(!y.sc&&src)ptShow(y,src)};
 try{src=ptU(y.mk());const im=new Image();im.onerror=fail;im.onload=()=>{try{const sc=ptNeed(y),c=document.createElement('canvas');c.width=Math.round(y.cb[0]*sc);c.height=Math.round(y.cb[1]*sc);const x=c.getContext('2d',{willReadFrequently:PT_AND});x.drawImage(im,0,0,c.width,c.height);
 c.toBlob(b=>{if(!b)return fail();if(!y.dead){y.sc=sc;ptShow(y,URL.createObjectURL(b));pdSave(y,b)}end()},'image/png')}catch(e){fail()}};im.src=src}catch(e){console.error(e);fail()}}
// a copy of the member as she looks now: the picture may be drawn a little later
const ptSnap=(m,a)=>({...m,ap:JSON.parse(JSON.stringify(a))});
if(PT_WK){ART_MAX=80;PT_LAZY=function(m,a,nb,vb,ex){const t=JSON.stringify(['p5',m.id|0,m.hue|0,a,m.bgc||0,nb?1:0,vb||0,ex==null?'':ex,m.gender||0]);let y=PT_IMG.get(t);if(y){PT_IMG.delete(t);PT_IMG.set(t,y)}
  else{ptEvictSoon();const c={...ptSnap(m,a),_x:1},B=(vb||'0 0 100 120').split(/\s+/).map(Number);y=ptNew(B,()=>ptBuild(c,0,nb,vb,ex,'pi_'),{tint:1,pk:ptPk('p',t)});y.at=` viewBox="${B.join(' ')}" overflow="hidden" xmlns="http://www.w3.org/2000/svg"`;PT_IMG.set(t,y)}
  return`<svg${y.at}>${y.u}</svg>`}}
// WebKit (iPhone / iPad / Safari): lighter rendering — the html element gets the class "wk" (see theme.css)
try{if(PT_WK)document.documentElement.classList.add('wk')}catch(e){}
// ---- WebKit: full-body figures as images too ----------------------------------------------------------------------------
//  Event pictures, ceremonies, stage photos and tournament screens draw many full-body characters. On WebKit each one is
//  drawn once into an image (then a PNG) and reused, instead of keeping thousands of live SVG elements in memory.
const ptDoc=(box,frag)=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${box.join(' ')}" width="${box[2]}" height="${box[3]}">${frag}</svg>`;
if(PT_WK){const VB0=[-25,-35,150,270];
 const f0=fig;fig=function(m,l){if(PT_RAW||!m)return f0.apply(this,arguments);const VB=typeof psWide=='function'&&psWide(l)?[-65,-35,230,270]:VB0;let t;try{t=JSON.stringify([m.id,m.hue,ap(m),l||0,m.gender||0])}catch(e){return f0.apply(this,arguments)}const k=pdKey(t);let y=FIG_IMG.get(k);if(y){FIG_IMG.delete(k);FIG_IMG.set(k,y);return y.u}
  try{ptEvictSoon();const c=ptSnap(m,ap(m)),L=l?JSON.parse(JSON.stringify(l)):{};y=ptNew(VB,()=>{PT_RAW++;try{return ptDoc(VB,f0(c,L))}finally{PT_RAW--}},{max:PT_AND?3:2,pk:ptPk('f',t)});FIG_IMG.set(k,y);return y.u}catch(e){return f0.apply(this,arguments)}}}
// a close-up of a figure (box = [x,y,w,h] in figure units) as svg content: on phones one sharp bitmap of just that area
function figCrop(m,l,box,px=640){if(!PT_WK||PT_RAW)return fig(m,l);let k;try{k='crop'+box.join('_')+'|'+px+'|'+JSON.stringify([m.id,m.hue,ap(m),l,m.gender||0])}catch(e){return fig(m,l)}
 let y=FIG_IMG.get(k);if(y){FIG_IMG.delete(k);FIG_IMG.set(k,y);return y.u}
 ptEvictSoon();const c=ptSnap(m,ap(m)),L=JSON.parse(JSON.stringify(l||{})),q=px/box[2];
 y=ptNew(box,()=>{PT_RAW++;try{return ptDoc(box,fig(c,L))}finally{PT_RAW--}},{cb:[box[2]*q/3,box[3]*q/3],fix:1,pk:ptPk('c',k)});FIG_IMG.set(k,y);return y.u}
