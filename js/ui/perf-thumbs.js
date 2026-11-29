// =====================================================================================
//  Performance: costume thumbnails as cached images
//  The Costume Studio drew every library design and every piece thumbnail as a full inline character
//  SVG (≈250 elements each), so one screen held ~65,000 elements and took seconds to open on phones.
//  The same SVG is now shown through an <img> (one element) whose blob URL is cached by content, so a
//  thumbnail is converted once and reused. Look and size stay the same.
// =====================================================================================
const PT_URL=new Map();
function ptImg(svg,cls,w,h){try{if(typeof svg!='string'||svg.indexOf('<svg')!=0||typeof Blob=='undefined')return svg;let u=PT_URL.get(svg);
 if(!u){let s=svg;if(!/xmlns=/.test(s.slice(0,200)))s=s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');u=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}));PT_URL.set(svg,u);
  if(PT_URL.size>900){const k=PT_URL.keys().next().value;try{URL.revokeObjectURL(PT_URL.get(k))}catch(e){}PT_URL.delete(k)}}
 return`<img class="${cls}" src="${u}" alt="" draggable="false" decoding="async"${w?` width="${w}"`:''}${h?` height="${h}"`:''}>`}catch(e){return svg}}
{const f=czDesignThumb;czDesignThumb=function(d,m,w=70){const s=f.apply(this,arguments);return ptImg(s,'ptth',w,Math.round((w||70)*2.5))}}
{const f=czThumb;czThumb=function(){const s=f.apply(this,arguments);return ptImg(s,'ptth ptsq')}}
// a screen name that no longer exists (old saved navigation, removed page) opens the home screen instead of failing
{const f=render;render=function(){try{if(typeof S!='undefined'&&S&&!ui.t&&typeof view=='string'&&typeof V[view]!='function'){view=V.dash?'dash':Object.keys(V)[0]}}catch(e){}return f.apply(this,arguments)}}
