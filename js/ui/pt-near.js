// =====================================================================================
//  IDOLVERSE48: Select Bloom! — appearance editor on phones: only the styles near the screen are drawn
// -------------------------------------------------------------------------------------
//  A hairstyle page shows more than 300 pictures of the member. The first ones are drawn at once; the others are an
//  empty frame that asks for its picture when the player scrolls near it. Pictures already drawn are shown directly.
// =====================================================================================
if(PT_WK&&PT_LAZY&&typeof IntersectionObserver!='undefined'){
 const J=new Map();let n=0,burst=0,scan=0;
 const io=new IntersectionObserver(L=>L.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const i=e.target.querySelector('image[data-lz]'),j=i&&J.get(i.dataset.lz);if(!j)return;
  try{const h=j.f(j.m,JSON.parse(j.t)[3],j.nb,j.vb,j.ex);e.target.innerHTML=h.slice(h.indexOf('>')+1,h.lastIndexOf('</svg>'));ptFitSoon()}catch(x){console.error(x)}}),{rootMargin:'500px 0px'});
 const look=()=>{scan=0;document.querySelectorAll('image[data-lz]').forEach(i=>{const s=i.closest('svg');if(s&&!s.dataset.lzo){s.dataset.lzo=1;io.observe(s)}})};
 const f=PT_LAZY;PT_LAZY=function(m,a,nb,vb,ex){if(!m._x)return f.apply(this,arguments);if(!burst)setTimeout(()=>{burst=0},0);if(++burst<=14)return f.apply(this,arguments);
  const t=JSON.stringify(['p5',m.id|0,m.hue|0,a,m.bgc||0,nb?1:0,vb||0,ex==null?'':ex,m.gender||0]);if(PT_IMG.has(t))return f.apply(this,arguments);
  const k='n'+(++n),B=(vb||'0 0 100 120').split(/\s+/).map(Number);J.set(k,{f,m,t,nb,vb,ex});while(J.size>1500)J.delete(J.keys().next().value);
  return`<svg viewBox="${B.join(' ')}" overflow="hidden" xmlns="http://www.w3.org/2000/svg"><rect x="${B[0]}" y="${B[1]}" width="${B[2]}" height="${B[3]}" fill="#fbe6f0"/><image data-lz="${k}" x="${B[0]}" y="${B[1]}" width="${B[2]}" height="${B[3]}"/></svg>`};
 new MutationObserver(()=>{if(!scan){scan=1;requestAnimationFrame(look)}}).observe(document.documentElement,{childList:true,subtree:true})}
