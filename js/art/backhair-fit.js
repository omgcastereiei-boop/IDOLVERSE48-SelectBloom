// =====================================================================================
//  Back hair fits the head: the back-hair silhouette used to rise above the crown and stick out at the
//  temples like a helmet ring. Its upper part is now tucked under the crown (a dome just outside the
//  front hair) and it widens smoothly below the temples to its own width; the outline is redrawn along
//  the new edge. Only the main back-hair silhouette changes — tails, buns, braids and extra layers are
//  drawn as before.
// =====================================================================================
const BHF_CLIP='M50 5.6C67 5.6 84.8 16 84.8 34C84.8 40 85.4 45 86.8 49.4C90 54 96 58 104 62L104 260L-4 260L-4 62C4 58 10 54 13.2 49.4C14.6 45 15.2 40 15.2 34C15.2 16 33 5.6 50 5.6Z';
const BHF_EDGE='M15.2 30C15.2 40 14.6 45 13.2 49.4C10 54 4 58 -4 62M84.8 30C84.8 40 85.4 45 86.8 49.4C90 54 96 58 104 62';
{const f=headParts;headParts=function(m,ex,id,opt){const r=f.apply(this,arguments);try{const a=r&&r.a;if(!a||!r.back)return r;
 const B=backHair(a.bk,r.D,((m.id|0)+1)*131);if(!B||!B.b)return r;const key='<path d="'+B.b+'"',i=r.back.indexOf(key);if(i<0)return r;
 const end=r.back.indexOf('/>',i);if(end<0)return r;const el=r.back.slice(i,end+2),st=(/stroke="([^"]+)"/.exec(el)||[])[1]||'#6a4a5a',cid=id+'bhf',bid=id+'bhb';
 const rep=`<clipPath id="${cid}"><path d="${BHF_CLIP}"/></clipPath><clipPath id="${bid}"><path d="${B.b}"/></clipPath><g clip-path="url(#${cid})">${el}</g><path d="${BHF_EDGE}" fill="none" stroke="${st}" stroke-width=".7" stroke-linecap="round" clip-path="url(#${bid})"/>`;
 r.back=r.back.slice(0,i)+rep+r.back.slice(end+2);
 // extra layered silhouettes of the newer styles get the same tuck
 (B.lay||[]).forEach((d,k)=>{const kk='<path d="'+d+'"',j=r.back.indexOf(kk);if(j<0)return;const e2=r.back.indexOf('/>',j);if(e2<0)return;const el2=r.back.slice(j,e2+2),lid=id+'bhl'+k;
  r.back=r.back.slice(0,j)+`<clipPath id="${lid}"><path d="${d}"/></clipPath><g clip-path="url(#${cid})">${el2}</g><path d="${BHF_EDGE}" fill="none" stroke="${st}" stroke-width=".65" stroke-linecap="round" clip-path="url(#${lid})"/>`+r.back.slice(e2+2)})}catch(e){console.error(e)}return r}}
