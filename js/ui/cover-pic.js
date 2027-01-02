// =====================================================================================
//  IDOLVERSE48: Select Bloom! — covers shown as pictures (release list, Song Library, Studio Recordings)
//  An SVG shown through <img> can load neither the page's fonts nor the member pictures used on phones, so covers lost
//  their members (iOS) and the player's fonts (everywhere). Here a cover is a stack, in layer order:
//   · artwork (background, members, stickers) → one small PNG, drawn once from plain characters, one cover at a time;
//   · text layers → live SVG text on top, with the same fonts as the Cover Studio.
//  Pictures are only made for covers that are on the page; every screen update fills in the ones that are ready.
// =====================================================================================
const CVP_JOB=new Map(),CVP_URL=new Map();let CVP_BUSY=0,CVP_T=0;
function cvpHash(t){let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return(h>>>0).toString(36)+t.length.toString(36)}
function cvPic(d,o={}){if(!d)return'';const H=cvHt(d),w=o.w||0,px=w&&w<=70?210:w&&w<=130?400:/slbig|slart/.test(o.cls||'')?640:210;cvFontNeed(d);
 const key=cvpHash(JSON.stringify(d.fx?[d.bg,d.layers,H,d.fx]:[d.bg,d.layers,H])),runs=[];let run={art:1,L:[]};runs.push(run);
 (d.layers||[]).filter(l=>l&&!l.hide).forEach(l=>{const art=l.t!='x';if(!!run.art!=art){run={art,L:[]};runs.push(run)}run.L.push(l)});
 const body=runs.map((r,i)=>{if(!r.art)return coverSvg(d,{only:r.L,nobg:1}).replace(/id=""/,'');
  const k=key+'-'+i+'-'+px;CVP_JOB.set(k,{d,L:r.L,nobg:i>0,px,H});const u=CVP_URL.get(k);return`<img data-cvp="${k}" alt="" draggable="false"${u?` src="${u}"`:''}>`}).join('')+(d.fx&&cvFxTop(d)?coverSvg(d,{only:[],nobg:1,fxTop:1}).replace(/id=""/,''):'');
 if(CVP_JOB.size>3000)[...CVP_JOB.keys()].slice(0,1000).forEach(k=>CVP_JOB.delete(k));cvpSoon();
 return`<span class="cvpic ${o.cls||''}"${w?` style="width:${w}px;height:${Math.round(w*H/512)}px"`:''}><span class="cvpin" style="aspect-ratio:512/${H}">${body}</span></span>`}
function cvpSoon(){if(CVP_T)return;CVP_T=setTimeout(()=>{CVP_T=0;cvpScan()},0)}
function cvpFill(k,u){document.querySelectorAll(`img[data-cvp="${k}"]`).forEach(e=>{if(e.getAttribute('src')!=u)e.src=u})}
function cvpScan(){let next=null;document.querySelectorAll('img[data-cvp]:not([src])').forEach(e=>{const k=e.dataset.cvp,u=CVP_URL.get(k);if(u)e.src=u;else if(!next&&CVP_JOB.has(k))next=k});if(next&&!CVP_BUSY)cvpMake(next)}
function cvpMake(k){const j=CVP_JOB.get(k);CVP_BUSY=1;let src='',ended=false;
 const end=u=>{if(ended)return;ended=true;CVP_BUSY=0;CVP_URL.set(k,u);cvpFill(k,u);if(u!=src&&src)setTimeout(()=>URL.revokeObjectURL(src),3000);cvpTrim();setTimeout(cvpScan,PT_WK?20:0)};
 try{let svg;PT_RAW++;try{svg=coverSvg(j.d,{only:j.L,nobg:j.nobg,size:j.px})}finally{PT_RAW--}svg=svg.replace(/style="display:block[^"]*"/,'');
  src=URL.createObjectURL(new Blob([svgFix(svg)],{type:'image/svg+xml'}));const im=new Image(),t=setTimeout(()=>end(src),6000);
  im.onerror=()=>{clearTimeout(t);end(src)};
  im.onload=()=>{clearTimeout(t);try{const c=document.createElement('canvas');c.width=j.px;c.height=Math.round(j.px*j.H/512);c.getContext('2d',{willReadFrequently:PT_AND}).drawImage(im,0,0,c.width,c.height);c.toBlob(b=>end(b?URL.createObjectURL(b):src),'image/png')}catch(e){end(src)}};im.src=src}catch(e){console.error(e);end(src)}}
function cvpTrim(){if(CVP_URL.size<=500)return;const used=new Set([...document.querySelectorAll('img[data-cvp]')].map(e=>e.dataset.cvp));let n=100;for(const[k,u]of CVP_URL){if(n<=0)break;if(used.has(k))continue;CVP_URL.delete(k);n--;setTimeout(()=>URL.revokeObjectURL(u),1000);
  // html kept in an open pop-up may still name the released picture
  }}
document.addEventListener('error',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.cvp&&t.getAttribute('src')&&CVP_URL.get(t.dataset.cvp)!=t.getAttribute('src')){t.removeAttribute('src');cvpSoon()}},true);
{const f=render;render=function(){const r=f.apply(this,arguments);cvpSoon();return r}}
// Documentary scenes need ONE picture file per cover: the fonts are put inside it as soon as they are loaded
{const f=dcUrl;dcUrl=function(key,mk){if(!/^cv:/.test(key)||DC_IMG.has(key))return f.apply(this,arguments);let svg='';const u=f.call(this,key,()=>svg=mk());
 if(u&&/<text/.test(svg))(async()=>{try{const fams=[...new Set([...svg.matchAll(/font-family="'([^']+)'/g)].map(m=>m[1]))],css=await cvFontFaceCss(fams,svg.replace(/<[^>]+>/g,'')+' ');if(!css||DC_IMG.get(key)!=u)return;
  if(!/xmlns=/.test(svg.slice(0,300)))svg=svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');const n=URL.createObjectURL(new Blob([svg.replace(/<svg[^>]*>/,m=>m+`<defs><style>${css}</style></defs>`)],{type:'image/svg+xml'}));DC_IMG.set(key,n);
  document.querySelectorAll('img').forEach(e=>{if(e.src==u)e.src=n});document.querySelectorAll('image').forEach(e=>{if(e.getAttribute('href')==u)e.setAttribute('href',n)});document.querySelectorAll('[style*="blob:"]').forEach(e=>{const s=e.getAttribute('style');if(s.includes(u))e.setAttribute('style',s.split(u).join(n))})}catch(e){console.error(e)}})();return u}}
