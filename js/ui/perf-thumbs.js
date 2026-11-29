// =====================================================================================
//  Performance: costume thumbnails as cached images
//  The Costume Studio drew every library design and every piece thumbnail as a full inline character
//  SVG (≈250 elements each), so one screen held ~65,000 elements and took seconds to open on phones.
//  The same SVG is now shown through an <img> (one element) whose blob URL is cached by content, so a
//  thumbnail is converted once and reused. Look and size stay the same.
// =====================================================================================
const PT_URL=new Map();
// short content key (length + FNV-1a hash) instead of keeping every SVG string in memory
function ptKey(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return s.length+':'+(h>>>0).toString(36)}
function ptImg(svg,cls,w,h){try{if(typeof svg!='string'||svg.indexOf('<svg')!=0||typeof Blob=='undefined')return svg;const k=ptKey(svg);let u=PT_URL.get(k);
 if(u){PT_URL.delete(k);PT_URL.set(k,u)}else{let s=svg;if(!/xmlns=/.test(s.slice(0,200)))s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');u='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);PT_URL.set(k,u);
  // a data: URL (not a blob URL): phones drop decoded images that are off screen and load them again when scrolled
  // back — a released blob URL then showed an empty box. A data: URL can always be loaded again; the cache only
  // forgets old entries (images on screen keep their own copy).
  while(PT_URL.size>800){PT_URL.delete(PT_URL.keys().next().value)}}
 return`<img class="${cls}" src="${u}" alt="" draggable="false" decoding="async"${w?` width="${w}"`:''}${h?` height="${h}"`:''}>`}catch(e){return svg}}
{const f=czDesignThumb;czDesignThumb=function(d,m,w=70){const s=f.apply(this,arguments);return ptImg(s,'ptth',w,Math.round((w||70)*2.5))}}
{const f=czThumb;czThumb=function(){const s=f.apply(this,arguments);return ptImg(s,'ptth ptsq')}}
// a screen name that no longer exists (old saved navigation, removed page) opens the home screen instead of failing
{const f=render;render=function(){try{if(typeof S!='undefined'&&S&&!ui.t&&typeof view=='string'&&typeof V[view]!='function'){view=V.dash?'dash':Object.keys(V)[0]}}catch(e){}return f.apply(this,arguments)}}
// concert report pictures: the big stage illustration (~1.5 MB of SVG per performance) is shown as a cached image
function ptOuterSvg(h,start){let i=start,d=0;const re=/<svg\b|<\/svg>/g;re.lastIndex=start;let m;while((m=re.exec(h))){if(m[0]=='</svg>'){d--;if(d==0)return re.lastIndex}else d++}return-1}
{const f=ccPicHtml;ccPicHtml=function(){const h=f.apply(this,arguments);try{const a=h.indexOf('<svg class="ccart"');if(a<0)return h;const e=ptOuterSvg(h,a);if(e<0)return h;return h.slice(0,a)+ptImg(h.slice(a,e),'ptth ccart')+h.slice(e)}catch(e){return h}}}
