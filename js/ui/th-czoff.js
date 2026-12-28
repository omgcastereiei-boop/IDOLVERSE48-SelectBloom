// =====================================================================================
//  Theater · Stage costumes, two tools
// -------------------------------------------------------------------------------------
//  1. "Same as a song, take pieces off": the costumes of another song of the Stage without the chosen pieces
//     (M02 = M01 without the jacket). Every member gets an independent copy saved under this song, so both songs
//     keep their own costume in the Stage, in the library and in the performance records.
//     it.czv = {src, off:[path], h:[hash]} only remembers how it was made (label + reopening with the same choice).
//  2. Copy to members: dance-position order, each member drawn in the costume she wears in that song.
// =====================================================================================
const TCO_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
// main clothes always stay on
const TCO_KEEP=new Set(['top','bottom','dr']);
const tcoOn=P=>!!(P&&typeof P=='object'&&P.t!='none');
// pieces of a design that can be taken off: [{path,cat,name}]; copies of a piece go together with the original
function tcoPieces(p){const L=[];if(!p)return L;CZ_CATS.forEach(c=>{const nm=t=>(c.items.find(i=>i[0]==t)||[0,t])[1],v=p[c.k];if(!v||typeof v!='object')return;
  if(c.multi)Object.keys(v).forEach(t=>{if(tcoOn(v[t]))L.push({path:c.k+'.'+t,cat:c.k,cn:c.n,name:nm(t)})});else if(!TCO_KEEP.has(c.k)&&tcoOn(v))L.push({path:c.k,cat:c.k,cn:c.n,name:nm(v.t)})});return L}
// single slots (jacket, collar, shoes …) are one choice even when members wear different kinds
function tcoStrip(p,off){const q=czClone(p),S1=new Set(off);off.forEach(path=>{const s=path.split('.');if(s.length>1){if(q[s[0]])delete q[s[0]][s[1]]}else if(!TCO_KEEP.has(s[0])&&q[s[0]])q[s[0]]={t:'none'}});
 if(q.XL&&typeof q.XL=='object'){Object.keys(q.XL).forEach(k=>{const P=q.XL[k];if(P&&(S1.has(P.c)||S1.has(P.c+'.'+P.t)))delete q.XL[k]});if(!Object.keys(q.XL).length)delete q.XL}
 if(Array.isArray(q.LY))q.LY=q.LY.filter(x=>x=='@arms'||(x.startsWith('XL.')?q.XL&&q.XL[x.slice(3)]:!S1.has(x)));return q}
const tcoSrcs=(s,it)=>thAll(s).filter(x=>x.id!=it.id&&thCzAny(x));
const tcoTitle=(s,x)=>`${thLbl(s,x)} ${(S.songs[x.song]||{}).title||''}`.trim();
const tcoOrder=(s,it)=>thCzDone(s,it).map(d=>d[0]);
// what every member of `it` would wear
function tcoPlan(s,it,src,off){const first=thCzAny(src);return first?tcoOrder(s,it).map(id=>({id,p:hkP(tcoStrip(thCzOf(src,id)||first,off),thCzOf(it,id)),own:!!thCzOf(src,id)})):[]}
function tcoAll(s,src){const M=new Map(),seen=new Set(),add=p=>{if(!p)return;const h=csH(p);if(seen.has(h))return;seen.add(h);tcoPieces(p).forEach(x=>{const e=M.get(x.path);if(!e)M.set(x.path,{...x,names:[x.name]});else if(!e.names.includes(x.name))e.names.push(x.name)})};
 const L=thMem(s,src).map(id=>thCzOf(src,id)).filter(Boolean);(L.length?L:[thCzAny(src)]).forEach(add);return[...M.values()].filter(x=>!hkOn()||!hkIs(x.path))}
function tcoOpen(id){const s=thEd(),it=thItem(id);if(!s||!it||!thGuardEdit(s))return;const L=tcoSrcs(s,it);if(!thMem(s,it).length)return toast('This song has no performers yet.','err');
 if(!L.length)return toast(TCO_T('Dress another song of this Stage first.','ต้องแต่งชุดให้เพลงอื่นในสเตจนี้ก่อน'),'err');
 const go=()=>{const A=thAll(s),i=A.findIndex(x=>x.id==it.id),prev=A.slice(0,i).reverse().find(x=>thCzAny(x)),v=it.czv,src=(v&&L.find(x=>x.id==v.src))||prev||L[0];ui.tco={id,src:src.id,off:v&&v.src==src.id?v.off.slice():[]};ui.mod={t:'html',h:tcoHtml()};render()};
 if(view=='thcz'&&ui.czE&&ui.czE.dirty)czConfirmLeave(()=>{thCzLoad();go()});else go()}
function tcoCtx(){const c=ui.tco,s=thEd();if(!c||!s)return null;const it=thItem(c.id),src=thAll(s).find(x=>x.id==c.src);return it&&src?{c,s,it,src}:null}
const tcoFig=(m,p)=>{const a=ap(m);let g='';try{g=fig(m,{pose:0,of:a.of,oh:a.oh,ac:a.ac,ex:2,...(p?{cd:p}:{})})}catch(e){console.error(e)}return`<svg class="ccdcf" viewBox="10 -4 80 204" width="64" height="150">${g}</svg>`};
function tcoGrid(X){return tcoPlan(X.s,X.it,X.src,X.c.off).map((x,i)=>{const m=get(x.id);return m?`<div class="ccm3 ccdcm">${tcoFig(m,x.p)}<b>${esc(m.name)}</b><small>#${i+1}${x.own?'':' · '+TCO_T('not in that song: first costume','ไม่ได้อยู่ในเพลงนั้น ใช้ชุดแรก')}</small></div>`:''}).join('')}
const tcoGoTxt=c=>c.off.length?TCO_T(`Save as this song's costume (${c.off.length} off)`,`บันทึกเป็นชุดของเพลงนี้ (ถอด ${c.off.length} ชิ้น)`):hkOn()?TCO_T("Save as this song's costume",'บันทึกเป็นชุดของเพลงนี้'):TCO_T('Choose a piece to take off','เลือกชิ้นที่จะถอดก่อน');
function tcoHtml(){const X=tcoCtx();if(!X)return'';HK_RE=()=>{ui.mod.h=tcoHtml();render()};const{c,s,it,src}=X,P=tcoAll(s,src),B=new Map(),has=thCzDone(s,it).filter(d=>d[1]).length;c.off=c.off.filter(o=>P.some(x=>x.path==o));P.forEach(x=>{if(!B.has(x.cn))B.set(x.cn,[]);B.get(x.cn).push(x)});
 return`<h2 class="ht">${TCO_T('Costume like another song, some pieces off','ชุดเหมือนเพลงอื่น แต่ถอดบางชิ้น')}</h2>${hkBox()}<p class="st">${TCO_T(`For ${esc(tcoTitle(s,it))}. It is saved as this song's own costume: later changes to either song never affect the other.`,`สำหรับ ${esc(tcoTitle(s,it))} เกมบันทึกเป็นชุดของเพลงนี้แยกต่างหาก แก้ชุดเพลงไหนทีหลังก็ไม่กระทบอีกเพลง`)}${has?' '+TCO_T(`The ${has} costume(s) this song has now are replaced.`,`ชุดเดิมของเพลงนี้ ${has} คนจะถูกแทนที่`):''}</p>
 <div class="row"><label class="st">${TCO_T('Same as','เหมือนเพลง')} <select onchange="tcoSrc(this.value)">${tcoSrcs(s,it).map(x=>`<option value="${x.id}" ${x.id==src.id?'selected':''}>${esc(tcoTitle(s,x))}</option>`).join('')}</select></label></div>
 <div class="tcop"><b>${TCO_T('Take off','ถอดออก')}</b>${[...B].map(([n,L])=>`<div class="row"><small class="st">${esc(n)}</small>${L.map(x=>`<button type="button" class="b s ${c.off.includes(x.path)?'p':''}" aria-pressed="${c.off.includes(x.path)}" onclick="tcoTog(this,'${x.path}')">${x.names.map(esc).join(' / ')}</button>`).join('')}</div>`).join('')||`<p class="st">${TCO_T('This costume only has main clothes; there is nothing to take off.','ชุดนี้มีแต่เสื้อผ้าหลัก ไม่มีชิ้นที่ถอดได้')}</p>`}</div>
 <div class="ccmg3 ccdcg" id="tcog">${tcoGrid(X)}</div><div class="row"><button class="b p" id="tcogo" ${c.off.length||hkOn()?'':'disabled'} onclick="tcoGo()">${tcoGoTxt(c)}</button><button class="b" onclick="ui.mod=null;ui.tco=null;render()">${TCO_T('Cancel','ยกเลิก')}</button></div>`}
function tcoSrc(id){if(!ui.tco)return;ui.tco.src=id;ui.tco.off=[];ui.mod.h=tcoHtml();render()}
function tcoTog(b,path){const X=tcoCtx();if(!X)return;const o=X.c.off,i=o.indexOf(path);if(i>=0)o.splice(i,1);else o.push(path);b.classList.toggle('p',i<0);b.setAttribute('aria-pressed',i<0);ui.mod.h=tcoHtml();
 const g=document.getElementById('tcog'),go=document.getElementById('tcogo');if(!g||!go)return render();g.innerHTML=tcoGrid(X);go.disabled=!o.length&&!hkOn();go.textContent=tcoGoTxt(X.c)}
function tcoGo(){const X=tcoCtx();if(!X||!(X.c.off.length||hkOn())||!thGuardEdit(X.s))return;const{c,s,it,src}=X,L=tcoPlan(s,it,src,c.off);if(!L.length)return;L.forEach(x=>thSetOwn(it,x.id,x.p));
 it.czv={src:src.id,off:c.off.slice(),...(hkOn()?{hk:1}:{}),h:[...new Set(L.map(x=>csH(thCzOf(it,x.id))))]};ui.mod=null;ui.tco=null;if(view=='thcz')thCzLoad();
 toast(TCO_T(`${thLbl(s,it)} has its own costume: ${thLbl(s,src)} with ${c.off.length} piece(s) off (${L.length} members).`,`บันทึกชุดของ ${thLbl(s,it)} แล้ว: เหมือน ${thLbl(s,src)}${c.off.length?` ถอดออก ${c.off.length} ชิ้น`:''}${hkOn()?' ใช้เครื่องหัวเดิม':''} (${L.length} คน)`));render()}
// "M01 without …" — shown while somebody still wears a costume made that way
function tcoTag(s,it){const v=it.czv,src=v&&thAll(s).find(x=>x.id==v.src);if(!src||!thMem(s,it).some(id=>{const p=thCzOf(it,id);return p&&v.h.includes(csH(p))}))return'';
 const nm=v.off.map(o=>{const[k,t]=o.split('.'),C=CZ_CATS.find(x=>x.k==k);if(!C)return o;const n=t?(C.items.find(i=>i[0]==t)||[0,t])[1]:C.n;return TCO_T(n,typeof tr=='function'?tr(n):n)});
 return`<span class="tag">${v.off.length?TCO_T(`${thLbl(s,src)} without: `,`เหมือน ${thLbl(s,src)} ถอด: `)+nm.map(esc).join(', '):TCO_T(`Same as ${thLbl(s,src)}`,`เหมือน ${thLbl(s,src)}`)}${v.hk?' · '+TCO_T('own headgear','เครื่องหัวเดิม'):''}</span>`}
const tcoBtn=id=>`<button class="b s" onclick="tcoOpen('${id}')">${TCO_T('Same as a song: pieces off / own headgear…','เหมือนเพลงอื่น แต่ถอดบางชิ้น / ไม่เปลี่ยนเครื่องหัว…')}</button>`;
{const f=thCzTab;thCzTab=function(s,tr0){let h=f.apply(this,arguments);try{if(s.status=='retired'||s.status=='archived')return h;thAll(s).forEach(it=>{if(!tcoSrcs(s,it).length||!thMem(s,it).length)return;h=h.replace(`<select onchange="if(this.value)thCzFromQ('${it.id}'`,m=>tcoBtn(it.id)+tcoTag(s,it)+m)})}catch(e){console.error(e)}return h}}
{const f=V.thcz;V.thcz=function(){let h=f.apply(this,arguments);try{const X=thCzCtx();if(X&&h.includes('<select onchange="if(this.value)thCzFrom('))h=h.replace('<select onchange="if(this.value)thCzFrom(',m=>tcoBtn(X.it.id)+tcoTag(X.s,X.it)+m)}catch(e){console.error(e)}return h}}

// ---- 2. copy to members -------------------------------------------------------------------------------------------------
const tcpDst=(X,c)=>thAll(X.s).find(x=>x.id==c.song)||X.it;
const tcpIds=(X,c,d)=>tcoOrder(X.s,d).map((id,i)=>({id,i})).filter(x=>!(x.id==c.from&&d.id==c.fromSong)&&get(x.id));
const tcpGoTxt=n=>TCO_T(`Copy to ${n} member(s)`,`คัดลอกให้ ${n} คน`);
thCzCopyHtml=function(){const X=thCzCtx(),c=ui.thcp;if(!X||!c)return'';const d=tcpDst(X,c),src=get(c.from),n=tcoOrder(X.s,d).length,cs=new Set([thCen(X.s,d),thCen2(X.s,d)].filter(x=>x!=null&&n>2));
 const card=({id,i})=>{const m=get(id),cur=thCzOf(d,id),on=c.sel.includes(id);return`<button type="button" class="ccm3 ccdcm ${on?'on':''}" data-mid="${id}" aria-pressed="${on}" onclick="thCpTog(${id})">${tcoFig(m,cur)}${on?'<i class="ccm3k">✓</i>':''}<b>${esc(m.name)}</b><small>#${i+1}${cs.has(id)?' · '+TCO_T('Center','เซ็นเตอร์'):''}${cur?'':' · '+TCO_T('no costume yet','ยังไม่มีชุด')}</small></button>`};
 return`<h2 class="ht">${TCO_T(`Copy ${esc(src?src.name:'')}'s costume`,`คัดลอกชุดของ ${esc(src?src.name:'')}`)}</h2><div class="row thcpsrc">${src?thFigCd(src,c.p,56):''}<p class="st">${TCO_T('Members are in dance-position order, shown in the costume they wear in the chosen song.','เรียงสมาชิกตามตำแหน่งเต้น และแสดงชุดที่ใส่อยู่ในเพลงที่เลือก')}</p></div>
 <div class="row"><label class="st">${TCO_T('Song','เพลง')} <select onchange="ui.thcp.song=this.value;ui.thcp.sel=[];ui.mod.h=thCzCopyHtml();render()">${thAll(X.s).map(x=>`<option value="${x.id}" ${x.id==d.id?'selected':''}>${esc(tcoTitle(X.s,x))}</option>`).join('')}</select></label><button class="b s" onclick="thCpSet('none')">${TCO_T('Members without a costume','คนที่ยังไม่มีชุด')}</button><button class="b s" onclick="thCpSet('all')">${TCO_T('All members','ทุกคน')}</button><button class="b s" onclick="thCpSet('clear')">${TCO_T('Clear','ล้าง')}</button></div>
 <div class="ccmg3 ccdcg" id="tcpg">${tcpIds(X,c,d).map(card).join('')||`<p class="st">${TCO_T('No other member performs this song.','ไม่มีสมาชิกคนอื่นในเพลงนี้')}</p>`}</div>
 <div class="row"><button class="b p" id="tcpgo" ${c.sel.length?'':'disabled'} onclick="thCpGo()">${tcpGoTxt(c.sel.length)}</button><button class="b" onclick="ui.mod=null;ui.thcp=null;render()">${TCO_T('Cancel','ยกเลิก')}</button></div>`};
// ticking only touches the cards (no redraw of the page)
function tcpMark(){const c=ui.thcp,g=document.getElementById('tcpg'),go=document.getElementById('tcpgo');if(!c)return;ui.mod.h=thCzCopyHtml();if(!g||!go)return render();
 g.querySelectorAll('.ccm3[data-mid]').forEach(b=>{const on=c.sel.includes(+b.dataset.mid);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);let k=b.querySelector('.ccm3k');if(on&&!k){k=document.createElement('i');k.className='ccm3k';k.textContent='✓';b.appendChild(k)}else if(!on&&k)k.remove()});go.disabled=!c.sel.length;go.textContent=tcpGoTxt(c.sel.length)}
thCpTog=function(id){const c=ui.thcp;if(!c)return;const i=c.sel.indexOf(id);if(i>=0)c.sel.splice(i,1);else c.sel.push(id);tcpMark()};
thCpSet=function(k){const X=thCzCtx(),c=ui.thcp;if(!X||!c)return;const d=tcpDst(X,c);c.sel=k=='clear'?[]:tcpIds(X,c,d).map(x=>x.id).filter(id=>k=='all'||!thCzOf(d,id));tcpMark()};
