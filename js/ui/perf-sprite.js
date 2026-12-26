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
// the first two pictures of a screen update are shown at once (an editor preview must not blink); only crowds wait
let PT_BURST=0;
const ptHold=(url,box,tint)=>{if(!PT_AND)return{url};if(!PT_BURST)setTimeout(()=>{PT_BURST=0},0);if(PT_BURST++<2)return{url};return{src:url,url:URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box[2]} ${box[3]}">${tint?`<rect width="${box[2]}" height="${box[3]}" fill="#fbe6f0"/>`:''}</svg>`],{type:'image/svg+xml'}))}};
const PT_WK=(()=>{try{const u=navigator.userAgent||'',ios=/iPad|iPhone|iPod/.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),saf=/^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(u);return ios||saf||PT_AND||/[?&]ptimg=1/.test(location.search)}catch(e){return false}})();
// PT_RAW: draw plain SVG (for pictures that are themselves turned into an image file: an SVG shown as an image cannot load
// the blob images used on WebKit, so its figures would be missing)
let PT_RAW=0;
const PT_IMG=new Map(),FIG_IMG=new Map();
// the image caches are trimmed while the browser is idle, oldest first, and only pictures that are NOT on screen (or in a
// pop-up kept for "Back") are released. (The caches used to be emptied all at once at 300 / 600 pictures: on screens with
// many pictures — e.g. the Costume Studio with its design library — every picture on screen broke and showed "?".)
let PT_EV=0;
function ptEvictSoon(){if(PT_EV)return;PT_EV=1;setTimeout(ptEvict,400)}
function ptEvict(){PT_EV=0;try{if(PT_IMG.size<=600&&FIG_IMG.size<=300)return;const used=new Set();document.querySelectorAll('image').forEach(i=>used.add(i.getAttribute('href')));
 try{[ui&&ui.mod&&ui.mod.h,ui&&ui.modNext&&ui.modNext.h,...((typeof MB!='undefined'&&MB.stack)||[]).map(z=>z&&z.m&&z.m.h)].forEach(h=>{if(typeof h!='string')return;const re=/href="(blob:[^"]+)"/g;let m;while((m=re.exec(h)))used.add(m[1])})}catch(e){}
 const trim=(M,cap)=>{if(M.size<=cap)return;let n=M.size-Math.round(cap*.8);for(const[k,y]of M){if(n<=0)break;if(used.has(y.url)||used.has(y.u0))continue;M.delete(k);y.dead=1;n--;const a=y.url,b=y.u0;setTimeout(()=>{try{URL.revokeObjectURL(a)}catch(e){}try{if(b&&b!=a)URL.revokeObjectURL(b)}catch(e){}},1000)}};
 trim(PT_IMG,600);trim(FIG_IMG,300)}catch(e){console.error(e)}}
// pictures kept in stored html (pop-ups opened again, result notes) may still point at the SVG image that was replaced by
// its PNG: such an image switches to the PNG instead of failing to load
const PT_REPL=new Map();
window.addEventListener('error',e=>{const t=e.target;if(!t||!t.tagName||!/^image$/i.test(t.tagName))return;const h=t.getAttribute('href');let n=PT_REPL.get(h),k=0;while(n&&PT_REPL.has(n)&&k++<4)n=PT_REPL.get(n);if(n)t.setAttribute('href',n)},true);
// then the SVG image is turned into a PNG once (in the background): the page keeps one small bitmap per member
// instead of a live SVG document per portrait; every portrait on screen switches to the PNG
// conversions run two at a time (iPhone / iPad: many pictures decoded at once — e.g. right after a single release, when every
// member's profile costume changes — could exhaust the tab's memory and close the page)
const PT_Q=[];let PT_QN=0;
function ptPng(y,vb){PT_Q.push([y,vb]);ptPngNext()}
// pictures the player is looking at are converted first (long pickers and a page opened right after another one queue hundreds)
let PT_VS=null,PT_VT=0;
function ptQTake(){try{if(PT_Q.length>4){const t=performance.now();if(!PT_VS||t-PT_VT>250){PT_VT=t;PT_VS=new Set();const H=innerHeight;document.querySelectorAll('image').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.bottom>-60&&r.top<H+60)PT_VS.add(e.getAttribute('href'))})}
 const i=PT_Q.findIndex(q=>PT_VS.has(q[0].url));if(i>0)return PT_Q.splice(i,1)[0]}}catch(e){}return PT_Q.shift()}
function ptPngNext(){while(PT_QN<(PT_AND?3:2)&&PT_Q.length){const [y,vb]=ptQTake();PT_QN++;let done=false;const fin=()=>{if(done)return;done=true;PT_QN--;setTimeout(ptPngNext,PT_AND?0:30)};setTimeout(fin,4000);ptPng1(y,vb,fin)}}
// every copy on screen (and stored html, through PT_REPL) switches to the finished picture
function ptShow(y,url){if(!url||y.dead||y.url==url)return;const old=y.url;y.u=y.u.replace(old,url);y.url=url;PT_REPL.set(old,url);document.querySelectorAll('image[href="'+old+'"]').forEach(e=>e.setAttribute('href',url));setTimeout(()=>{try{URL.revokeObjectURL(old)}catch(e){}},3000)}
function ptPng1(y,vb,fin){try{const im=new Image();im.onerror=()=>{fin();ptShow(y,y.src)};im.onload=()=>{try{const sc=3,c=document.createElement('canvas');c.width=Math.round(vb[2]*sc);c.height=Math.round(vb[3]*sc);const x=c.getContext('2d',{willReadFrequently:PT_AND});x.drawImage(im,0,0,c.width,c.height);
 c.toBlob(b=>{fin();if(!b)return ptShow(y,y.src);if(y.dead)return;const src=y.src;ptShow(y,URL.createObjectURL(b));if(src)setTimeout(()=>{try{URL.revokeObjectURL(src)}catch(e){}},3000)},'image/png')}catch(e){fin();ptShow(y,y.src)}};im.src=y.src||y.url}catch(e){fin()}}
if(PT_WK){const f0=ptUse;ptUse=function(k,t){if(PT_RAW)return f0.apply(this,arguments);let y=PT_IMG.get(k);if(y){PT_IMG.delete(k);PT_IMG.set(k,y)}if(!y){try{ptEvictSoon();const body=t.split('§').join('pi_'),mm=body.match(/^<svg([^>]*)>/);if(!mm)return f0.apply(this,arguments);
   const at=mm[1].replace(/\s(width|height)="[^"]*"/g,''),vbm=at.match(/viewBox="([^"]+)"/),vb=(vbm?vbm[1]:'0 0 100 120').split(/\s+/).map(Number),doc=body.replace(/^<svg([^>]*)>/,(x,a)=>`<svg${/xmlns=/.test(a)?a:a+' xmlns="http://www.w3.org/2000/svg"'}>`);
   const H=ptHold(URL.createObjectURL(new Blob([doc],{type:'image/svg+xml'})),vb,1),url=H.url;y={at:mm[1],...H,u:`<image href="${url}" x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" preserveAspectRatio="xMidYMid meet"/>`};PT_IMG.set(k,y);ptPng(y,vb)}catch(e){return f0.apply(this,arguments)}}
  return`<svg${y.at}>${y.u}</svg>`}}
// WebKit (iPhone / iPad / Safari): lighter rendering — the html element gets the class "wk" (see theme.css)
try{if(PT_WK)document.documentElement.classList.add('wk')}catch(e){}
// ---- WebKit: full-body figures as images too ----------------------------------------------------------------------------
//  Event pictures, ceremonies, stage photos and tournament screens draw many full-body characters. On WebKit each one is
//  drawn once into an image (then a PNG) and reused, instead of keeping thousands of live SVG elements in memory.
if(PT_WK){const VB0=[-25,-35,150,270];const hsh=t=>{let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return(h>>>0).toString(36)+t.length};
 const f0=fig;fig=function(m,l){if(PT_RAW)return f0.apply(this,arguments);const VB=typeof psWide=='function'&&psWide(l)?[-65,-35,230,270]:VB0;let k;try{k=hsh(JSON.stringify([m&&m.id,m&&m.hue,m?ap(m):0,l||0]))}catch(e){return f0.apply(this,arguments)}let y=FIG_IMG.get(k);if(y){FIG_IMG.delete(k);FIG_IMG.set(k,y);return y.u}const frag=f0.apply(this,arguments);try{if(typeof frag!='string'||frag.length<400)return frag;
  if(!y){ptEvictSoon()
   const doc=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${VB.join(' ')}" width="${VB[2]}" height="${VB[3]}">${frag}</svg>`;
   const H=ptHold(URL.createObjectURL(new Blob([doc],{type:'image/svg+xml'})),VB),url=H.url;y={...H,u:`<image href="${url}" x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" preserveAspectRatio="xMidYMid meet"/>`};FIG_IMG.set(k,y);ptPng(y,PT_AND?VB:[0,0,VB[2]*2/3,VB[3]*2/3])}
  return y.u}catch(e){return frag}}}
// a close-up of a figure (box = [x,y,w,h] in figure units) as svg content: on phones one sharp bitmap of just that area
function figCrop(m,l,box,px=640){if(!PT_WK||PT_RAW)return fig(m,l);let k;try{k='crop'+box.join('_')+'|'+px+'|'+JSON.stringify([m.id,m.hue,ap(m),l])}catch(e){return fig(m,l)}
 let y=FIG_IMG.get(k);if(y){FIG_IMG.delete(k);FIG_IMG.set(k,y);return y.u}
 ptEvictSoon();let frag;PT_RAW++;try{frag=fig(m,l)}finally{PT_RAW--}const[x,yy,w,h]=box,q=px/w;
 const H=ptHold(URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${box.join(' ')}" width="${w}" height="${h}">${frag}</svg>`],{type:'image/svg+xml'})),box);
 y={...H,u:`<image href="${H.url}" x="${x}" y="${yy}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`};FIG_IMG.set(k,y);ptPng(y,[0,0,w*q/3,h*q/3]);return y.u}
