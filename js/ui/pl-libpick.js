// =====================================================================================
//  Single / Album planning — "Add from the Song Library" as a picker (like the concert song picker):
//  songs grouped by Single, by Theater Stage, or unreleased; tick several and add them in one go.
//  Uses the same list (plLibChoices) and the same add function (plAddLib) as before.
// =====================================================================================
const PLP_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const plpOrig=s=>!!(s&&s.no&&s.status!='draft'&&!s.gst&&!s.sp&&!s.revOf&&!s.adopted&&/^t/.test(String(s.k)));
const plpGenre=o=>[o.genre,o.concept,o.lyT].filter(Boolean).map(x=>esc(typeof tr=='function'&&UIP.lang=='th'?tr(x):x)).join(' · ');
function plpData(){const p=S.pj;if(!p)return{single:[],stage:[],new:[]};const L=plLibChoices(p),idx=new Map(L.map(o=>[o.id,o])),by={single:[],stage:[],new:[]};
 const R={};L.filter(o=>o.rel).forEach(o=>{(R[o.rel]=R[o.rel]||{d:o.relDay??1e9,L:[]}).L.push(o)});
 Object.entries(R).sort((a,b)=>a[1].d-b[1].d).forEach(([t,r])=>by.single.push({h:t,sub:r.d<1e9?jd(r.d):'',L:r.L.sort((a,b)=>(a.role=='Main'?0:1)-(b.role=='Main'?0:1))}));
 // Stages: only Original Stages that have a number (no drafts, Revival, Graduation, All-Team or Special Stages), team by team
 try{const ko=new Map((S.groups||[]).flatMap(g=>g.teams||[]).map((t,i)=>['t'+t.id,i])),nk=k=>ko.has(k)?ko.get(k):900;
  Object.values((S.th&&S.th.st)||{}).filter(plpOrig).sort((a,b)=>nk(a.k)-nk(b.k)||String(a.k).localeCompare(String(b.k))||a.no-b.no).forEach(s=>{const SL=thAll(s).filter(it=>it.k=='song').map(it=>idx.get(it.song)).filter(Boolean);if(SL.length)by.stage.push({id:s.id,tk:s.k,team:thLabel(s.k),h:PLP_T(`${ordN(s.no)} Stage`,`สเตจที่ ${s.no}`)+' · '+s.name,sub:'',L:SL})})}catch(e){console.error(e)}
 const N=L.filter(o=>!o.rel);if(N.length)by.new.push({h:PLP_T('Unreleased songs','เพลงที่ยังไม่วางขาย'),sub:'',L:N});return by}
function plpOpen(){ui.plp=ui.plp||{tab:'single',q:'',sel:[]};ui.plp.sel=[];{const D=plpData();if(!(D[ui.plp.tab]||[]).length)ui.plp.tab=['single','stage','new'].find(k=>D[k].length)||'single'}ui.mod={t:'html',plp:1,h:plpHtml()};render()}
function plpRe(){if(ui.mod&&ui.mod.plp){ui.mod.h=plpHtml();render()}}
// ticking a song changes only that row and the counter: the list does not jump and closed boxes stay closed
function plpSync(){const P=ui.plp,sel=new Set(P.sel);document.querySelectorAll('.plpi').forEach(e=>{const on=sel.has(e.dataset.s);e.classList.toggle('on',on);const i=e.querySelector('input');if(i)i.checked=on});
 document.querySelectorAll('.plpall').forEach(b=>{const all=b.dataset.ids.split(',').every(i=>sel.has(i));b.dataset.on=all?1:0;b.textContent=all?PLP_T('Unselect all','ยกเลิกทั้งหมด'):PLP_T('Select all','เลือกทั้งหมด')});
 const g=document.getElementById('plpgo');if(g){g.disabled=!P.sel.length;g.textContent=plpGo()}if(ui.mod&&ui.mod.plp)ui.mod.h=plpHtml()}
const plpGo=()=>`＋ ${PLP_T('Add selected','เพิ่มที่เลือก')} (${ui.plp.sel.length})`;
function plpTog(id){const P=ui.plp;const i=P.sel.indexOf(id);if(i>=0)P.sel.splice(i,1);else P.sel.push(id);plpSync()}
function plpAll(ids,on){const P=ui.plp;ids.forEach(id=>{const i=P.sel.indexOf(id);if(on&&i<0)P.sel.push(id);if(!on&&i>=0)P.sel.splice(i,1)});plpSync()}
function plpFold(k,o){const P=ui.plp;P.open=P.open||{};if(!!P.open[k]==!!o)return;P.open[k]=o?1:0;if(ui.mod&&ui.mod.plp)ui.mod.h=plpHtml()}
function plpTeam(k){const e=document.getElementById('plpt-'+k);if(!e)return;document.querySelectorAll('.plpts button').forEach(b=>b.classList.toggle('p',b.dataset.k==k));e.scrollIntoView({block:'start',behavior:UIP.motion=='off'?'auto':'smooth'})}
function plpAdd(){const P=ui.plp,ids=P.sel.slice();if(!ids.length)return;const t0=toast,msg=[];let n=0;toast=function(m,k){if(k=='err')msg.push(String(m))};
 try{ids.forEach(id=>{const before=plIn(id);plAddLib(id);if(!before&&plIn(id))n++})}finally{toast=t0}
 ui.mod=null;P.sel=[];toast(PLP_T(`${n} song(s) added.`,`เพิ่มแล้ว ${n} เพลง`)+(msg.length?' · '+msg[0]:''),msg.length&&!n?'err':undefined);render()}
function plpHtml(){const P=ui.plp||{tab:'single',q:'',sel:[]},D=plpData(),q=(P.q||'').toLowerCase(),sel=new Set(P.sel);
 const T=[['single',PLP_T('Singles','ซิงเกิล')],['stage',PLP_T('Stages','สเตจ')],['new',PLP_T('Unreleased','ยังไม่วางขาย')]];
 const blocks=(D[P.tab]||[]).map(b=>({...b,L:b.L.filter(o=>!q||o.title.toLowerCase().includes(q))})).filter(b=>b.L.length);
 const O=P.open||{},rel=o=>o.rel?esc(o.role=='Main'?PLP_T('Title Track','เพลงหลัก'):PLP_T('Coupling','เพลงรอง')):'',where=P.tab=='new'?plpWhere():null;
 const box=(b,i)=>{const ids=b.L.map(o=>o.id),all=ids.every(i=>sel.has(i)),k=P.tab+':'+(b.id||b.h);return`<details ${O[k]||q||P.tab=='new'?'open':''} ontoggle="plpFold(this.dataset.k,this.open)" data-k="${esc(k)}" class="ccpkb"><summary><b>${esc(b.h)}</b> <small class="st">${esc(b.sub||'')} ${PLP_T(b.L.length+' songs',b.L.length+' เพลง')}</small></summary>
  <div class="row"><button class="b s plpall" data-ids="${ids.join(',')}" data-on="${all?1:0}" onclick="plpAll(this.dataset.ids.split(','),this.dataset.on!='1')">${all?PLP_T('Unselect all','ยกเลิกทั้งหมด'):PLP_T('Select all','เลือกทั้งหมด')}</button></div>
  ${b.L.map(o=>`<label class="row ccpki plpi ${sel.has(o.id)?'on':''}" data-s="${o.id}"><input type="checkbox" ${sel.has(o.id)?'checked':''} onchange="plpTog('${o.id}')"><div style="flex:1;min-width:0"><b>${esc(o.title)}</b><small class="st">${[rel(o),where&&where.get(o.id)?esc(where.get(o.id)):'',plpGenre(o)].filter(Boolean).join(' · ')}</small></div></label>`).join('')}</details>`};
 let list='';const T2=[];if(P.tab=='stage')blocks.forEach(b=>{let t=T2.find(x=>x.k==b.tk);if(!t)T2.push(t={k:b.tk,n:b.team,B:[]});t.B.push(b)});
 list=P.tab=='stage'?T2.map(t=>`<section class="plpt" id="plpt-${esc(t.k)}"><h3>${esc(t.n)} <small class="st">${PLP_T(t.B.length+' stages',t.B.length+' สเตจ')}</small></h3>${t.B.map(box).join('')}</section>`).join(''):blocks.map(box).join('');
 return`<div class="plpw" data-notr><h2 class="ht">${PLP_T('Add from the Song Library','เพิ่มจากคลังเพลง')}</h2><div class="row cctabs">${T.map(([k,n])=>`<button class="b s ${P.tab==k?'p':''}" onclick="ui.plp.tab='${k}';plpRe()">${n}</button>`).join('')}</div>
 <input class="ccpkq" placeholder="${PLP_T('Search songs','ค้นหาเพลง')}" value="${esc(P.q||'')}" onchange="ui.plp.q=this.value;plpRe()">
 ${T2.length>1?`<div class="plpts" role="navigation" aria-label="${PLP_T('Go to a team','ไปยังทีม')}">${T2.map(t=>`<button class="b s" data-k="${esc(t.k)}" onclick="plpTeam(this.dataset.k)">${esc(t.n)}</button>`).join('')}</div>`:''}
 <div class="ccpk">${list||`<p class="st">${P.tab=='stage'?PLP_T('No songs from Original Stages to add.','ไม่มีเพลงจาก Original Stage ให้เพิ่ม'):PLP_T('No songs match.','ไม่มีเพลงที่ตรง')}</p>`}</div>
 <div class="row plpbar"><button class="b p" id="plpgo" ${P.sel.length?'':'disabled'} onclick="plpAdd()">${plpGo()}</button><button class="b" onclick="ui.mod=null;render()">${PLP_T('Close','ปิด')}</button></div></div>`}
// songs with the same name exist more than once (a Stage can have its own version): say where each one is used
function plpWhere(){const M=new Map();try{Object.values((S.th&&S.th.st)||{}).sort((a,b)=>(plpOrig(b)?1:0)-(plpOrig(a)?1:0)).forEach(s=>thAll(s).forEach(it=>{if(it.song&&!M.has(it.song))M.set(it.song,`${thLabel(s.k)}${s.no?' '+PLP_T(ordN(s.no)+' Stage','สเตจที่ '+s.no):' · '+s.name}`)}))}catch(e){}return M}
// ---- a planned song with the name of a song that already exists: bring its genre, concept and lyrics back ---------------------
const plpKey=t=>String(t||'').normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
function plpTwin(o){const k=plpKey(o&&o.title);if(!k||k=='new song'||k=='new title song')return null;const st=new Set();try{Object.values((S.th&&S.th.st)||{}).filter(plpOrig).forEach(s=>thAll(s).forEach(i=>i.song&&st.add(i.song)))}catch(e){}
 return Object.values(S.songs||{}).filter(x=>x.id!=o.id&&!plIn(x.id)&&plpKey(x.title)==k).sort((a,b)=>(st.has(b.id)?1:0)-(st.has(a.id)?1:0)||(b.rel?1:0)-(a.rel?1:0)||(+String(b.id).replace(/\D/g,'')||0)-(+String(a.id).replace(/\D/g,'')||0))[0]||null}
const plpSame=(a,b)=>a.genre==b.genre&&a.concept==b.concept&&(!b.lyT||a.lyT==b.lyT);
function plpCopy(id,quiet){const o=S.songs[id],t=o&&!plReused(S.pj,o)&&plpTwin(o);if(!t||lockedSong(id)||plpSame(o,t))return false;o.genre=t.genre;o.concept=t.concept;if(t.lyT)o.lyT=t.lyT;delete o.ev;toast(PLP_T(`Genre, concept and lyrics of the existing “${t.title}” are used.`,`ใช้แนวเพลง คอนเซ็ปต์ และเนื้อเพลงเดิมของ “${t.title}” แล้ว`));if(!quiet)render();return true}
// typing the name of an existing song fills them in, unless the player already chose them for this song
const PLP_SET=new Set();{const f=plSet;plSet=function(id){PLP_SET.add(id);return f.apply(this,arguments)}}
document.addEventListener('change',e=>{const i=e.target;if(!i||i.tagName!='INPUT')return;const m=/plTitle\('([^']+)'/.exec(i.getAttribute('oninput')||'');if(m&&S&&S.pj&&!PLP_SET.has(m[1]))try{plpCopy(m[1],1)}catch(x){console.error(x)}},true);
{const f=V.music;V.music=function(){let h=f.apply(this,arguments);try{if(S.pj&&S.pj.status=='draft')plTracks(S.pj).forEach(id=>{const o=S.songs[id];if(!o||plReused(S.pj,o)||lockedSong(id)||!h.includes(`openTt('${id}')`))return;const t=plpTwin(o);if(!t||plpSame(o,t))return;
  const i=h.indexOf('</button>',h.indexOf(`openTt('${id}')`))+9;h=h.slice(0,i)+`<button class="b s plptw" data-notr onclick="plpCopy('${id}')">↺ ${PLP_T('Use the original:','ใช้ข้อมูลเดิม:')} ${plpGenre(t)}</button>`+h.slice(i)})}catch(e){console.error(e)}return h}}
{const f=V.music;V.music=function(){let h=f.apply(this,arguments);try{h=h.replace(/<select onchange="if\(this\.value\)plAddLib\(this\.value\)"[^>]*>[\s\S]*?<\/select>/,`<button class="b" onclick="plpOpen()">＋ ${PLP_T('Add from the Song Library','เพิ่มจากคลังเพลง')}</button>`)}catch(e){}return h}}
