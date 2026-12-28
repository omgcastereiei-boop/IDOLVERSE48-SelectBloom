// =====================================================================================
//  IDOLVERSE48: Select Bloom! — stage light of each theater song
// -------------------------------------------------------------------------------------
//  Every theater layout is one fixed stage (js/art/bg-theater.js); a song chooses its light: a colour or two own colours,
//  the picture on the screens (SNH48) and the group name in light tubes (NMB48). Every choice is shown as a picture.
//  o.tbO = {c, g, n} on the song; without it the song keeps a light of the first version (o.tbL) or gets its own colour.
//  tbLightOpen(song, stage) edits a song · tbLightList() shows all songs of a Stage · tbLights(layout, group) only tries lights.
// =====================================================================================
const tbLtN=c=>{if(Array.isArray(c))return TB_T('Own colours','สีที่เลือกเอง');const x=TB_LT.find(z=>z[0]==c);return x?TB_T(x[1],x[2]):''};
const tbGfN=g=>{const x=TB_GFX.find(z=>z[0]==g);return x?TB_T(x[1],x[2]):''};
const tbLkN=L=>tbLtN(L.c)+(L.g?' · '+tbGfN(L.g):'')+(L.n?' · '+TB_T('name on','เปิดชื่อวง'):'');
// small pictures are images (one element each), kept while the window is used
const TB_TH=new Map();
function tbThumb(lay,gid,L){const O=tbArtO(gid),k=lay+'|'+gid+'|'+O.n+'|'+JSON.stringify(tbLook(lay,L))+'|'+(O.r?JSON.stringify(O.r).length:0);let u=TB_TH.get(k);if(!u){const A=tbSvg(lay,L,{...O,id:'t'});u='data:image/svg+xml,'+encodeURIComponent(A);TB_TH.set(k,u);if(TB_TH.size>90)TB_TH.delete(TB_TH.keys().next().value)}return`<img class="tblim" loading="lazy" decoding="async" alt="" width="450" height="253" src="${u}">`}
let TBE=null; // {lay,gid,song,st,L,auto,back}
const tbEdSt=()=>TBE&&TBE.st&&thStage(TBE.st)||null;
// the stage with the performers of this song
function tbEdPic(){const E=TBE,s=tbEdSt(),it=s&&thAll(s).find(x=>x.song==E.song),cx={g:E.gid,l:E.lay,song:E.song,mood:E.L};
 if(it)try{const M=thMem(s,it),F=thForm(s,it,M),sc=thStageCz(s),cd=id=>it.cz||it.cdz?thCzOf(it,id):sc?thStageCzOf(s,id):null;return tbIn(cx,()=>thStageSvg(++PTC[0],F.o,F.rows,F.c2!=null?2:F.c!=null?1:0,cd,()=>null,0,null,null,null))}catch(e){console.error(e)}
 return tbSvg(E.lay,E.L,tbArtO(E.gid))}
function tbEdOpts(){const E=TBE,L=E.L,own=Array.isArray(L.c),fig=(on,fn,lk,n)=>`<button type="button" class="tblo ${on?'on':''}" aria-pressed="${on}" onclick="${fn}">${tbThumb(E.lay,E.gid,lk)}<span>${esc(n)}</span></button>`,C=tbCols(L.c);
 return`${E.lay=='nmb'?`<section><h3>${TB_T('Group name in light tubes','ชื่อวงแบบหลอดไฟ')}</h3><div class="tblg">${fig(!L.n,'tbEdSet({n:0})',{...L,n:0},TB_T('Off','ปิด'))}${fig(!!L.n,'tbEdSet({n:1})',{...L,n:1},TB_T('On','เปิด'))}</div></section>`:''}
 <section><h3>${TB_T('Light colour','สีไฟ')}</h3><div class="tblg">${TB_LT.map(x=>fig(L.c===x[0],`tbEdSet({c:'${x[0]}'})`,{...L,c:x[0]},TB_T(x[1],x[2]))).join('')}</div>
 <div class="tblc ${own?'on':''}"><b>${TB_T('Own colours','เลือกสีเอง')}</b><label>${TB_T('Main','สีหลัก')} <input type="color" id="tblc0" value="${C[0]}" onchange="tbEdOwn()"></label><label>${TB_T('Accent','สีรอง')} <input type="color" id="tblc1" value="${C[1]}" onchange="tbEdOwn()"></label></div></section>
 ${E.lay=='snh'?`<section><h3>${TB_T('Picture on the screens','ภาพบนจอ')}</h3><div class="tblg">${TB_GFX.map(x=>fig(L.g==x[0],`tbEdSet({g:'${x[0]}'})`,{...L,g:x[0]},TB_T(x[1],x[2]))).join('')}</div></section>`:''}`}
function tbEdHtml(){const E=TBE,o=E.song!=null&&S.songs[E.song];return`<div class="tble" data-notr><h2 class="ht">${esc(o?o.title:tbLN(E.lay))}</h2><div class="tblpv" id="tblpv">${tbEdPic()}</div><p class="tblnow" id="tblnow">${tbEdNow()}</p>${o?`<div class="row"><button class="b s" onclick="tbEdAuto()">${TB_T('Automatic','ให้เกมเลือก')}</button><button class="b s" onclick="tbEdAll()">${TB_T('Use for every song of this Stage','ใช้กับทุกเพลงในสเตจนี้')}</button>${E.back?`<button class="b s" onclick="tbLightList('${E.st}')">${TB_T('All songs','ดูทุกเพลง')}</button>`:''}</div>`:`<p class="st">${TB_T('Try the lights of this stage here. Each song gets its own light in Setlist › Dance formation.','ลองไฟของเวทีนี้ได้ที่นี่ ส่วนไฟของแต่ละเพลงเลือกได้ในเซ็ตลิสต์ หน้าตำแหน่งยืน')}</p>`}<div id="tblop">${tbEdOpts()}</div></div>`}
const tbEdNow=()=>`<b>${esc(tbLkN(TBE.L))}</b>${TBE.song!=null?`<small>${TBE.auto?TB_T('chosen by the game','เกมเลือกให้'):TB_T('saved','บันทึกแล้ว')}</small>`:''}`;
// only the changed parts are replaced, so the list stays where it was scrolled to
function tbEdUp(){const q=id=>document.getElementById(id);ui.mod={t:'html',h:tbEdHtml()};if(!q('tblpv'))return render();q('tblpv').innerHTML=tbEdPic();q('tblnow').innerHTML=tbEdNow();const t=document.createElement('div');t.innerHTML=tbEdOpts();const A=q('tblop').querySelectorAll('.tblo'),B=t.querySelectorAll('.tblo');
 if(A.length!=B.length)q('tblop').innerHTML=t.innerHTML;else{B.forEach((b,i)=>{const a=A[i],x=a.querySelector('img'),y=b.querySelector('img');a.className=b.className;a.setAttribute('aria-pressed',b.getAttribute('aria-pressed'));if(x.getAttribute('src')!==y.getAttribute('src'))x.setAttribute('src',y.getAttribute('src'))});const c=q('tblop').querySelector('.tblc'),d=t.querySelector('.tblc');c.className=d.className;['tblc0','tblc1'].forEach((id,i)=>q(id).value=tbCols(TBE.L.c)[i])}}
function tbEdPut(L){const E=TBE,o=E&&E.song!=null&&S.songs[E.song];if(!E)return;E.L=tbLook(E.lay,L);E.auto=0;if(o){o.tbO={...(o.tbO||{}),...E.L};delete o.tbL}tbEdUp()}
const tbEdSet=d=>{if(TBE)tbEdPut({...TBE.L,...d})};
const tbEdOwn=()=>{const v=i=>(document.getElementById('tblc'+i)||{}).value;tbEdSet({c:[v(0),v(1)]})};
function tbEdAuto(){const E=TBE,o=E&&S.songs[E.song];if(!o)return;delete o.tbO;delete o.tbL;E.L=tbMood(E.lay,{song:E.song});E.auto=1;tbEdUp()}
function tbEdAll(){const E=TBE,s=tbEdSt();if(!s)return;let n=0;thAll(s).forEach(it=>{const o=S.songs[it.song];if(o){o.tbO={...(o.tbO||{}),...E.L};delete o.tbL;n++}});E.auto=0;tbEdUp();toast(TB_T(`${n} songs use this light now.`,`ใช้ไฟนี้กับ ${n} เพลงแล้ว`))}
function tbLightOpen(song,st,back){const s=thStage(st),cx=s&&tbCxOf(s.k,song),o=S.songs[song];if(!cx||!o)return;TBE={lay:cx.l,gid:cx.g,song,st,L:tbMood(cx.l,cx),auto:!o.tbO&&o.tbL==null,back:back||0};ui.mod={t:'html',h:tbEdHtml()};render()}
// before a stage is built (or just to look): nothing is saved
function tbLights(lay,gid){TBE={lay,gid,song:null,st:null,L:tbLook(lay,null)};ui.mod={t:'html',h:tbEdHtml()};render()}
// all songs of the Stage being edited, or of the running Stages of this group
function tbLightList(st){const one=st&&thStage(st),L=one?[one]:tbKeysOf(gsAg()).map(k=>{const T=thS().T[k.key];return T&&T.active&&thStage(T.active)||thStages(k.key).filter(s=>thAll(s).length).at(-1)}).filter(Boolean);
 const B=L.filter(s=>thAll(s).some(it=>S.songs[it.song])&&tbCxOf(s.k));if(!B.length)return toast(TB_T('Add songs to a Stage first.','เพิ่มเพลงในสเตจก่อน แล้วค่อยเลือกไฟ'),'err');
 ui.mod={t:'html',h:`<div class="tble" data-notr><h2 class="ht">${TB_T('Stage light of each song','ไฟเวทีของแต่ละเพลง')}</h2><p class="st">${TB_T('Tap a song to choose its light.','แตะเพลงเพื่อเลือกไฟ')}</p>${B.map(s=>`<section><h3>${esc(s.name||thLabel(s.k))}</h3><div class="tblg">${thAll(s).filter(it=>S.songs[it.song]).map(it=>{const cx=tbCxOf(s.k,it.song),K=tbMood(cx.l,cx);return`<button type="button" class="tblo" onclick="tbLightOpen('${it.song}','${s.id}',1)">${tbThumb(cx.l,cx.g,K)}<span><b>${thLbl(s,it)} ${esc(S.songs[it.song].title)}</b><small>${esc(tbLkN(K))}</small></span></button>`}).join('')}</div></section>`).join('')}</div>`};render()}
// Setlist page: the way to the lights of this Stage
{const f=V.thset;V.thset=function(){let h=f.apply(this,arguments);try{const s=thEd();if(s&&thAll(s).length&&tbCxOf(s.k))h=`<div class="row tblbar" data-notr><button class="b s p" onclick="tbLightList('${s.id}')">${TB_T('Stage light of each song','ไฟเวทีของแต่ละเพลง')}</button></div>`+h}catch(e){console.error(e)}return h}}
