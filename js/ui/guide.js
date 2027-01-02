// =====================================================================================
//  Guide / Help Center — opens over the game (nothing in the game changes while it is open).
//  Home: search, tutorial chapters, categories, recently viewed · Category list · System page
//  (screenshot of the real interface, what it does, where, steps, rules, tips, related, "Open it").
//  Content: guide-data.js (GD, GD_CATS) · screenshots: js/guide/guide-img.js (GD_IMG, real captures).
// =====================================================================================
const GD_T=(a)=>Array.isArray(a)?((typeof UIP!='undefined'&&UIP.lang=='th')?a[1]:a[0]):String(a||'');
const GD_L=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
let GDS=null; // {pg:'home'|'cat'|'page'|'search', c, id, q, back:[]}
// the screenshots (2.8 MB) are downloaded when the Guide is opened, not when the game starts
const gdShots=()=>{if(GDS&&document.getElementById('gdov'))gdDraw(0,1)};
let GD_LD=0;function gdLater(){const e=document.querySelector('script[data-later]');if(GD_LD||!e||!e.dataset.later)return;GD_LD=1;const s=document.createElement('script');s.src=e.dataset.later;s.onload=()=>gdShots();s.onerror=e=>{GD_LD=0;s.remove();try{window.__ivMiss.pop()}catch(x){}};document.head.appendChild(s)}
const gdImg=k=>{if(typeof GD_IMG=='undefined'){gdLater();return''}const th=typeof UIP!='undefined'&&UIP.lang=='th';return(th&&GD_IMG[k+'_th'])||GD_IMG[k]||''};
const gdPage=id=>GD.find(p=>p.id==id);
function gdOpen(id){GDS={pg:id?'page':'home',id,back:[]};if(id)gdRecent(id);gdDraw()}
function gdClose(){GDS=null;const o=document.getElementById('gdov');if(o)o.remove();document.body.classList.remove('gdopen')}
function gdGo(pg,arg){if(!GDS)GDS={back:[]};GDS.back.push({pg:GDS.pg,c:GDS.c,id:GDS.id,q:GDS.q});GDS.pg=pg;if(pg=='cat')GDS.c=arg;if(pg=='page'){GDS.id=arg;gdRecent(arg)}gdDraw(1)}
function gdBack(){const b=GDS&&GDS.back.pop();if(!b){GDS.pg='home';return gdDraw(1)}Object.assign(GDS,b);gdDraw(1)}
function gdRecent(id){try{const L=(UIP.gdr||[]).filter(x=>x!=id);L.unshift(id);UIP.gdr=L.slice(0,6);localStorage.setItem('iv48ui',JSON.stringify(UIP))}catch(e){}}
function gdOpenView(v){gdClose();try{if(typeof TU!='undefined'&&TU)tuSkip()}catch(e){}ui.mod=null;view=v;render();try{window.scrollTo(0,0)}catch(e){}}
function gdSearch(q){GDS.q=String(q||'');GDS.pg=GDS.q.trim()?'search':'home';gdDraw(0,1)}
function gdMatch(p,q){q=q.toLowerCase();const txt=[p.n,p.i,p.w,p.a,...(p.s||[]),...(p.r||[]),...(p.t||[])].map(x=>Array.isArray(x)?x.join(' '):'').join(' ').toLowerCase();return q.split(/\s+/).filter(Boolean).every(w=>txt.includes(w))}
function gdCatOf(c){return GD_CATS.find(x=>x[0]==c)}
function gdCard(p){const im=gdImg(p.img);return`<button class="gdcard" onclick="gdGo('page','${p.id}')">${im?`<img src="${im}" alt="" loading="lazy">`:''}<span><b>${esc(GD_T(p.n))}</b><small>${esc(GD_T(p.i))}</small></span></button>`}
function gdHome(){const q=GDS.q||'',R=(UIP.gdr||[]).map(gdPage).filter(Boolean),T=typeof tuS=='function'&&S?tuS():null;
 return`<div class="gdhero"><small>IDOLVERSE48 · PRODUCER HANDBOOK</small><h2>${GD_L('Guide','คู่มือ')}</h2><p>${GD_L('Everything about running your idol company. Search a system or browse by category.','ทุกอย่างเกี่ยวกับการบริหารบริษัทไอดอล ค้นหาระบบที่ต้องการหรือเลือกตามหมวด')}</p></div>
 <div class="gdsearch"><input id="gdq" value="${esc(q)}" placeholder="${GD_L('Search: audition, Senbatsu, theater…','ค้นหา: ออดิชัน เซ็มบัตสึ เธียเตอร์…')}" oninput="gdSearch(this.value)"></div>
 ${R.length?`<h3 class="gdh">${GD_L('Recently viewed','ดูล่าสุด')}</h3><div class="gdchips">${R.map(p=>`<button onclick="gdGo('page','${p.id}')">${esc(GD_T(p.n))}</button>`).join('')}</div>`:''}
 ${S?`<h3 class="gdh">${GD_L('Interactive tutorial','บทสอนแบบโต้ตอบ')}</h3><div class="gdtut">${TU_CH.map((c,i)=>`<button onclick="gdClose();tuStart(${i})"><i>${i+1}</i><b>${esc(GD_L(c.en,c.th))}</b>${T&&T.done.includes(c.id)?`<small>${GD_L('done','เรียนแล้ว')}</small>`:''}</button>`).join('')}</div>`:''}
 <h3 class="gdh">${GD_L('Categories','หมวดหมู่')}</h3><div class="gdcats">${GD_CATS.map(([k,n,ic])=>{const P=GD.filter(p=>p.c==k),im=P[0]&&gdImg(P[0].img);return`<button class="gdcat" onclick="gdGo('cat','${k}')" style="${im?`background-image:url('${im}')`:''}"><span><i>${ico(ic)}</i><b>${esc(GD_T(n))}</b><small>${P.length} ${GD_L('topics','หัวข้อ')}</small></span></button>`}).join('')}</div>`}
function gdCat(){const C=gdCatOf(GDS.c),P=GD.filter(p=>p.c==GDS.c);return`<div class="gdhero sm"><small>${GD_L('Category','หมวด')}</small><h2>${esc(GD_T(C?C[1]:''))}</h2></div><div class="gdlist">${P.map(gdCard).join('')}</div>`}
function gdSearchHtml(){const q=GDS.q||'',P=GD.filter(p=>gdMatch(p,q));return`<div class="gdsearch"><input id="gdq" value="${esc(q)}" oninput="gdSearch(this.value)" placeholder="${GD_L('Search…','ค้นหา…')}"></div><p class="st">${P.length} ${GD_L('result(s)','ผลลัพธ์')}</p><div class="gdlist">${P.map(gdCard).join('')||`<p class="st">${GD_L('Nothing found. Try another word.','ไม่พบ ลองคำอื่น')}</p>`}</div>`}
function gdPageHtml(){const p=gdPage(GDS.id);if(!p)return gdHome();const C=gdCatOf(p.c),im=gdImg(p.img),L=(k,a,cls)=>a&&a.length?`<section class="gdsec ${cls||''}"><h4>${k}</h4>${cls=='steps'?`<ol>${a.map(x=>`<li>${esc(GD_T(x))}</li>`).join('')}</ol>`:`<ul>${a.map(x=>`<li>${esc(GD_T(x))}</li>`).join('')}</ul>`}</section>`:'';
 return`<article class="gdpage"><div class="gdph"><small>${esc(GD_T(C?C[1]:''))}</small><h2>${esc(GD_T(p.n))}</h2><p>${esc(GD_T(p.i))}</p></div>
 ${im?`<figure class="gdshot"><img src="${im}" alt="${esc(GD_T(p.n))}"><figcaption>${GD_L('In the game','ภาพจากในเกม')} · ${esc(GD_T(p.a))}</figcaption></figure>`:''}
 <section class="gdsec"><h4>${GD_L('What it does','ระบบนี้ทำอะไร')}</h4><p>${esc(GD_T(p.w))}</p></section>
 <section class="gdsec where"><h4>${GD_L('Where to find it','อยู่ตรงไหน')}</h4><p>${esc(GD_T(p.a))}</p>${S&&p.go&&typeof V[p.go]=='function'?`<button class="b p s" onclick="gdOpenView('${p.go}')">${GD_L('Open this page','เปิดหน้านี้')} ▶</button>`:''}</section>
 ${L(GD_L('Step by step','ทีละขั้น'),p.s,'steps')}${L(GD_L('Rules & limits','กฎและข้อจำกัด'),p.r,'rules')}${L(GD_L('Tips','เคล็ดลับ'),p.t,'tips')}
 ${(p.rel||[]).length?`<section class="gdsec"><h4>${GD_L('Related','ระบบที่เกี่ยวข้อง')}</h4><div class="gdchips">${p.rel.map(gdPage).filter(Boolean).map(r=>`<button onclick="gdGo('page','${r.id}')">${esc(GD_T(r.n))}</button>`).join('')}</div></section>`:''}</article>`}
function gdDraw(top,keepFocus){if(!GDS)return;let o=document.getElementById('gdov');if(!o){o=document.createElement('div');o.id='gdov';o.setAttribute('role','dialog');document.body.appendChild(o)}document.body.classList.add('gdopen');
 const pos=keepFocus?(document.getElementById('gdq')||{}).selectionStart:null;const body=GDS.pg=='cat'?gdCat():GDS.pg=='page'?gdPageHtml():GDS.pg=='search'?gdSearchHtml():gdHome();
 o.innerHTML=`<div class="gdwrap"><div class="gdbar">${GDS.pg!='home'?`<button class="b s" onclick="gdBack()">◀ ${GD_L('Back','กลับ')}</button>`:'<span></span>'}<b>${GD_L('Guide','คู่มือ')}</b><button class="b s" onclick="gdClose()" aria-label="close">✕</button></div><div class="gdbody">${body}</div></div>`;
 if(top){const b=o.querySelector('.gdbody');if(b)b.scrollTop=0}if(keepFocus){const q=document.getElementById('gdq');if(q){q.focus();try{q.setSelectionRange(pos,pos)}catch(e){}}}}
// permanent Guide button in the header (next to Next day)
{const f=chrome;chrome=function(){let h=f.apply(this,arguments);try{h=h.replace('<div class="hdb">',`<div class="hdb"><button class="b s gdbtn" onclick="gdOpen()" title="${GD_L('Guide','คู่มือ')}" aria-label="${GD_L('Guide','คู่มือ')}">?</button>`)}catch(e){}return h}}
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&GDS)gdClose()});
