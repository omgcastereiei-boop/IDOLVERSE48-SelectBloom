// =====================================================================================
// night.js — Night mode and Plain background (Settings > Display). Stored with the other display options (UIP), never in the save.
//  Plain background (UIP.bgp): one calm colour behind the pages in place of the drawn scenery; the scenery is not drawn at all.
//  Night mode (UIP.night): the game's own style sheets are read once and every colour is turned into its night colour (light surfaces dark,
//  dark text light, same hue), then added as one style sheet in the same order, so each rule keeps its place. Pictures and characters are never changed.
//  A new style sheet therefore needs no night version of its own. Small corrections by hand: NGT_X.
// =====================================================================================
const NGT={on:0,el:null,mo:null,ck:new Map()};
const ngtT=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
// colour <-> OKLCH
function ngtParse(c){let m=/^#([0-9a-f]{3,8})$/i.exec(c),r,a=1;if(m){let h=m[1];if(h.length<5)h=[...h].map(x=>x+x).join('');r=[0,2,4].map(i=>parseInt(h.substr(i,2),16));if(h.length==8)a=parseInt(h.substr(6,2),16)/255}
 else if(m=/^(rgba?|hsla?)\(([^)]*)\)$/i.exec(c)){const p=m[2].split(/[\s,/]+/).filter(Boolean);if(p.length<3)return null;const v=p.map(parseFloat);if(v.some(isNaN))return null;if(p[3]!=null)a=/%/.test(p[3])?v[3]/100:v[3];if(/^rgb/i.test(m[1]))r=v.slice(0,3).map((x,i)=>/%/.test(p[i])?x*2.55:x);else{const[h,s,l]=[v[0],v[1]/100,v[2]/100],f=n=>{const k=(n+h/30)%12;return l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1))};r=[f(0)*255,f(8)*255,f(4)*255]}}
 else if(/^white$/i.test(c))r=[255,255,255];else if(/^black$/i.test(c))r=[0,0,0];else return null;
 const[R,G,B]=r.map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4}),l=Math.cbrt(.4122214708*R+.5363325363*G+.0514459929*B),k=Math.cbrt(.2119034982*R+.6806995451*G+.1073969566*B),s=Math.cbrt(.0883024619*R+.2817188376*G+.6299787005*B),L=.2104542553*l+.793617785*k-.0040720468*s,A=1.9779984951*l-2.428592205*k+.4505937099*s,Bb=.0259040371*l+.7827717662*k-.808675766*s;
 return{L,C:Math.hypot(A,Bb),h:Math.atan2(Bb,A),a}}
function ngtOut(L,C,h,a){const A=C*Math.cos(h),B=C*Math.sin(h),l=(L+.3963377774*A+.2158037573*B)**3,k=(L-.1055613458*A-.0638541728*B)**3,s=(L-.0894841775*A-1.291485548*B)**3,v=[4.0767416621*l-3.3077115913*k+.2309699292*s,-1.2684380046*l+2.6097574011*k-.3413193965*s,-.0041960863*l-.7034186147*k+1.707614701*s].map(x=>Math.round(255*Math.max(0,Math.min(1,x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055))));return a>=.999?`rgb(${v})`:`rgba(${v},${+a.toFixed(3)})`}
const NGT_H=5.15; // violet of the night
// k: b surface · t text · d line · s shadow · f drawn icon
function ngtCol(c,k){const q=k+c;let o=NGT.ck.get(q);if(o!=null)return o;const z=ngtParse(c);o=c;if(z&&z.a>.02){let{L,C,h,a}=z;
  if(k=='b'&&L>.56&&!(L>.9&&C<.05&&a<.26)){const pale=L>.88&&C<.045;const n=L>.9?.235+(L-.9)*.5:.5-(L-.56)*(.265/.34);if(pale){h=NGT_H;C=.032}else C=Math.min(.115,C*(L>.88?1.15:.9));o=ngtOut(n,C,h,a>.55?Math.max(a,.9):a)}
  else if(k=='t'&&L<.74)o=ngtOut(.955-.27*L,Math.min(C,.1)*(L<.45?.55:.95),h,Math.max(a,.72));
  else if(k=='d'&&L>.62)o=ngtOut(.6-(L-.62)*.55,Math.max(.03,Math.min(C,.09)),C<.02?NGT_H:h,a);
  else if(k=='d'&&L<.45)o=ngtOut(.58,Math.min(C,.1),h,a);
  else if(k=='s'&&L>.72&&a>.26)o=ngtOut(.3,Math.min(C,.08),h,a*.8);
  else if(k=='f'&&L<.5)o=ngtOut(.84,Math.min(C,.08),h,a)}
 NGT.ck.set(q,o);return o}
// names of colours that the game sets on single elements (group colour and so on) stay as they are
const NGT_IN=new Set('gc tc c lc b s r n gd w v h gi cvmain bh x u a l gu gt gmb1 gmb2 gmb3 g2 ft env dx dcgrain d cw czzst cols atp ath atc pa'.split(' '));
const NGT_RE=/url\((?:"[^"]*"|'[^']*'|[^)]*)\)|#[0-9a-f]{3,8}\b|(?:rgb|hsl)a?\([^()]*\)|\b(?:white|black)\b|var\(--([\w-]+)/gi;
const ngtVal=(v,k,V)=>v.replace(NGT_RE,(m,n)=>{if(m[0]=='u'||m[0]=='U')return m;if(n!=null)return V.has(n)?`var(--${n}--${k}`:m;return ngtCol(m,k)});
const ngtKind=p=>/^(-webkit-)?text-stroke|^color$|text-fill|caret|text-decoration|^accent/.test(p)?'t':/shadow|^filter/.test(p)?'s':/^(border|outline|column-rule)/.test(p)?'d':p=='fill'||p=='stroke'?'f':'b';
const NGT_P=/^(--[\w-]+|color|-webkit-text-(fill-color|stroke(-color)?)|caret-color|accent-color|text-decoration(-color)?|background(-.+)?|border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-(color|style|width|image(-.+)?))?|outline(-.+)?|column-rule(-.+)?|(box|text)-shadow|filter|fill|stroke)$/;
// declarations of a rule as text: "a:b;c:d"
function ngtDecl(t){const o=[];let d=0,q='',s=0;for(let i=0;i<=t.length;i++){const c=t[i];if(q){if(c=='\\')i++;else if(c==q)q='';continue}if(c=='"'||c=="'")q=c;else if(c=='(')d++;else if(c==')')d--;else if(c==null||c==';'&&!d){const x=t.slice(s,i).trim(),j=x.indexOf(':');if(j>0)o.push([x.slice(0,j).trim(),x.slice(j+1).trim()]);s=i+1}}return o}
function ngtRule(r,V,out){if(r.type==1){const t=r.cssText,a=t.indexOf('{'),D=ngtDecl(t.slice(a+1,t.lastIndexOf('}'))),clip=/background-clip:\s*text/.test(t);let s='';for(const[p,v]of D){if(!NGT_P.test(p))continue;if(p.startsWith('--')){const n=p.slice(2);if(V.has(n))s+=['b','t','d','s','f'].map(k=>`${p}--${k}:${ngtVal(v,k,V)};`).join('')+`${p}:${ngtVal(v,NGT_TX.has(n)?'t':'b',V)};`;continue}
   const k=clip&&/^background/.test(p)?'t':ngtKind(p);if(k=='t'&&/^var\(--(gc|tc|c|lc)\b[^)]*\)$/.test(v.replace(/\s*!important/,'')))s+=`${p}:color-mix(in srgb,${v.replace(/\s*!important/,'')} 58%,#fff)${/!important/.test(v)?'!important':''};`;else s+=`${p}:${ngtVal(v,k,V)};`}
  if(NGT_RAW.test(r.selectorText))s=D.filter(x=>NGT_P.test(x[0])).map(x=>x[0]+':'+x[1]).join(';');
  if(s)out.push(`${r.selectorText}{${s}}`)}
 else if(r.type==7){if(/#|rgb|hsl|var\(/.test(r.cssText))out.push(`@keyframes ${r.name}{${[...r.cssRules].map(z=>{const t=z.cssText,a=t.indexOf('{');return`${z.keyText}{${ngtDecl(t.slice(a+1,t.lastIndexOf('}'))).map(([p,v])=>`${p}:${NGT_P.test(p)?ngtVal(v,ngtKind(p),V):v}`).join(';')}}`}).join('')}}`)}
 else if(r.cssRules&&(r.type==4||r.type==12||r.conditionText!=null)){const o=[];for(const z of r.cssRules)ngtRule(z,V,o);if(o.length)out.push(r.cssText.slice(0,r.cssText.indexOf('{'))+'{'+o.join('')+'}')}}
// screens that are dark shows already keep their own colours
const NGT_RAW=/\.gls|\.gch|\.bepet|\.ttfx|\.ttpt|\.ttsp|petal|confetti/;
const NGT_TX=new Set(['ink','mut','err','ok','royal','deep','gold']);
// corrections by hand
const NGT_X=`:root{color-scheme:dark}html,body,body.lite,body.plain{background:#17111f!important}#scene{background:#17111f}#scene::after,body.soft #scene::after,body.soft.envdk #scene::after{background:rgba(20,13,30,.85)!important}
.geabg{opacity:.15}.locb .lt{background:linear-gradient(90deg,rgba(23,15,34,.86),rgba(23,15,34,.5)),var(--env,none) 50% 46%/cover no-repeat,#241a30}
svg.gechart text,svg.prchart text,svg.fbchart text,svg.chsvg text{fill:#dccff0}input::placeholder,textarea::placeholder{color:#a99bbd}.mzl{color:#4a3350}`;
function ngtCss(){const R=[];for(const s of document.styleSheets){if(s.ownerNode===NGT.el||s.disabled)continue;let L=null;try{L=s.cssRules}catch(e){}if(L)R.push([s,L])}
 const V=new Set(),scan=L=>{for(const r of L){if(r.type==1){if(r.cssText.includes('--'))for(const[p,v]of ngtDecl(r.cssText.slice(r.cssText.indexOf('{')+1,r.cssText.lastIndexOf('}'))))if(p.startsWith('--')&&!NGT_IN.has(p.slice(2))&&/#[0-9a-f]{3}|rgb|hsl|gradient/i.test(v))V.add(p.slice(2))}else if(r.cssRules&&r.type!=7)scan(r.cssRules)}};R.forEach(x=>scan(x[1]));
 return R.map(([s,L])=>{const o=[];for(const r of L)try{ngtRule(r,V,o)}catch(e){}const m=s.media&&s.media.mediaText;return m?`@media ${m}{${o.join('\n')}}`:o.join('\n')}).join('\n')+NGT_X}
// colours written directly on an element (not on swatches, which have no text, and not in drawings)
function ngtInl(el){if(el.nodeType!=1)return;const f=x=>{const t=x.getAttribute('style');if(!t||!/(^|;)\s*(color|background(-color)?|border[\w-]*)\s*:/.test(t)||!/#|rgb/.test(t)||x.closest('svg,canvas,[contenteditable]'))return;const txt=!!x.textContent.trim(),sw=x.matches('button,label')&&/colou?r|sw|pal|dot/i.test(x.className);if(sw)return;x.setAttribute('style',ngtDecl(t).map(([p,v])=>`${p}:${p=='color'?ngtVal(v,'t',new Set()):txt&&/^background(-color)?$/.test(p)?ngtVal(v,'b',new Set()):v}`).join(';'))};if(el.hasAttribute('style'))f(el);if(el.querySelectorAll)el.querySelectorAll('[style*="#"],[style*="rgb"]').forEach(f)}
function ngtSet(on){on=!!on;document.documentElement.classList.toggle('night',on);if(!on){if(NGT.el){NGT.el.remove();NGT.el=null}if(NGT.mo){NGT.mo.disconnect();NGT.mo=null}NGT.on=0}
 else if(!NGT.on){const s=document.createElement('style');s.id='night-css';s.textContent=ngtCss();document.head.appendChild(s);NGT.el=s;NGT.on=1;NGT.mo=new MutationObserver(L=>{for(const m of L)for(const n of m.addedNodes)if(n.nodeType==1&&!n.ownerSVGElement)ngtInl(n)});NGT.mo.observe(document.body,{childList:true,subtree:true})}
 document.querySelectorAll('meta[name=theme-color]').forEach(m=>{m.dataset.d=m.dataset.d||m.content;m.content=on?'#17111f':m.dataset.d})}
// plain background
function bgpSet(on){const el=document.getElementById('scene');document.body.classList.toggle('plain',!!on);if(on&&el)[...el.children].forEach(x=>x.remove())}
{const f=setScene;setScene=function(k){if(!UIP.bgp)return f.apply(this,arguments);if(k!='title'&&typeof _beKey!='undefined'){const a=document.documentElement;if(!a.style.getPropertyValue('--env')){f.apply(this,arguments);bgpSet(1)}_beKey=null}}}
{const f=applyPrefs;applyPrefs=function(){const r=f.apply(this,arguments);try{const was=document.body.classList.contains('plain');bgpSet(UIP.bgp);if(was&&!UIP.bgp&&typeof _scKey!='undefined'){const k=_scKey;_scKey=null;_beKey=null;setScene(k)}if(!!UIP.night!=!!NGT.on)ngtSet(UIP.night)}catch(e){console.error(e)}return r}}
const ngtRows=()=>{const b=(k,v,on,t)=>`<button class="b s ${on?'on':''}" aria-pressed="${!!on}" onclick="uiPref('${k}',${v})">${t}</button>`;return`<div data-notr><div class="row"><span class="lbl">${ngtT('Colours','โหมดสี')}</span>${b('night',0,!UIP.night,ngtT('Day','กลางวัน'))}${b('night',1,UIP.night,ngtT('Night','กลางคืน'))}</div><div class="row"><span class="lbl">${ngtT('Background','พื้นหลัง')}</span>${b('bgp',0,!UIP.bgp,ngtT('Scenery','ภาพฉาก'))}${b('bgp',1,UIP.bgp,ngtT('Plain','เรียบ'))}</div></div>`};
{const f=V.manage;V.manage=function(){return f.apply(this,arguments).replace('<div class="row"><span class="lbl">Scenery</span>',m=>ngtRows()+m)}}
try{applyPrefs()}catch(e){console.error(e)}
