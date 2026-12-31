// =====================================================================================
//  IDOLVERSE48: Select Bloom! — costumes of a single: same as another song, coupling songs without costumes
// -------------------------------------------------------------------------------------
//  1. "Same costumes as a song" (o.cdz.same = {key, sid, t}): each member who was in that song wears her own costume
//     again, the others get the remaining ones (csPlan). Nothing is produced, so it costs nothing. In the studio only
//     the headgear can be changed and pieces taken off; every other change is put back (swOnly).
//     mem[id].au = hash of the costume dealt out: such members follow a source song of the same release.
//  2. A coupling song needs no costumes. While it has none, czFor answers with what the member wears in this release
//     (Title Track costume, or her Under Girls costume). At release this is written into the song (mem[id].fb), so
//     concerts, MVs and history keep working when later releases change what she wears.
//  3. swCostN: outfits that are really produced for a song.
// =====================================================================================
const swT=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const swSame=o=>(o&&o.cdz&&o.cdz.same)||null;
const swOwn=(o,id)=>{const v=((o.cdz||{}).mem||{})[id];return v&&v.ok&&v.own&&v.own.p?v:null};
// ---- 2. what a member wears in a coupling song without costumes ---------------------------------------------------------
let SW_ST=0; // > 0: only the song's own costumes count
const swStrict=fn=>{SW_ST++;try{return fn()}finally{SW_ST--}};
['plCzDone','csP','plCzMigrate','csSongs'].forEach(n=>{const f={plCzDone,csP,plCzMigrate,csSongs}[n],g=function(){return swStrict(()=>f.apply(this,arguments))};if(n=='plCzDone')plCzDone=g;else if(n=='csP')csP=g;else if(n=='plCzMigrate')plCzMigrate=g;else csSongs=g});
const swPj=o=>[S.pj,S.srx&&S.srx.stash&&S.srx.stash.pj].find(p=>p&&p.mainId!=o.id&&(p.coup||[]).includes(o.id)&&!plReused(p,o))||null;
function swFall(o,mid){const p=swPj(o);if(!p)return null;const mn=S.songs[p.mainId];if(!mn)return null;let q=null;
 if((mn.slots||[]).includes(mid))q=csP(mn,mid);if(!q){const v=((((p.scz||{}).cdz||{}).mem)||{})[mid];if(v&&v.ok&&v.own&&v.own.p)q=v.own.p}if(!q){const L=sczSrc(p);if(L.length)q=L[(+mid||0)%L.length]}
 if(!q)return null;q=hzStrip(q);const H=hzOf(o,mid);return H?{...q,hair:H}:q}
{const f=czFor;czFor=function(o,mid){const p=f.apply(this,arguments);if(p||SW_ST||!o||o.rel||!o.id||o.id=='__single'||!S)return p;try{return swFall(o,mid)}catch(e){console.error(e);return p}}}
function swKeep(p){if(!p||p.status!='producing')return;[...new Set(p.coup||[])].forEach(i=>{const o=S.songs[i];if(!o||plReused(p,o))return;czMembers(o).forEach(m=>{if(swStrict(()=>czFor(o,m.id)))return;const q=hzStrip(czFor(o,m.id));if(!q)return;const z=czSongZ(o);z.mem[m.id]={...(z.mem[m.id]||{}),own:{name:`${o.title} — ${m.name}`,p:czClone(q),updated:S.day},ok:true,fb:1}})})}
{const f=doRelease;doRelease=function(){try{const p=S.pj;if(p&&p.status=='producing'){swSync(p);sczFill(p);swKeep(p)}}catch(e){console.error(e)}return f.apply(this,arguments)}}
// ---- 3. cost ------------------------------------------------------------------------------------------------------------
function swCostN(p,o){const n=(o.slots||[]).filter(x=>x!=null).length;if(swSame(o))return 0;if(o.id==p.mainId)return n;try{return Math.min(n,plCzDone(o).filter(d=>d[1]&&!((swOwn(o,d[0].id)||{}).fb)).length)}catch(e){return n}}
// ---- 1. same costumes as a song -------------------------------------------------------------------------------------------
const swLive=(p,s)=>s&&s.sid!=null&&plTracks(p).includes(s.sid)&&S.songs[s.sid]||null;
const swIt=o=>csSetOf(csIds(o),csCen(o),id=>csP(o,id));
const swPlan=(it,o)=>{const k=ui.hk;ui.hk=0;try{return csPlan(it,czMembers(o).map(m=>m.id),csCen(o))}finally{ui.hk=k}};
function swPut(o,id,q){const m=get(id),z=czSongZ(o);if(!m)return;const h=csH(q);z.mem[id]={own:{name:`${o.title} — ${m.name}`,p:czClone(q),updated:S.day},ok:true,au:h}}
// members of a song that follows another one: new members are dressed, costumes nobody changed follow a song of this release
function swSync(p){if(!p)return;plNewSongs(p).forEach(i=>{const o=S.songs[i],s=swSame(o);if(!s)return;const L=swLive(p,s),M=czMembers(o),miss=M.some(m=>!swOwn(o,m.id));let it=null;if(L)it=swIt(L);else if(miss)it=(csSongs().find(g=>g.key==s.key)||{}).L;if(!it||!it.length)return;
  swPlan(it,o).forEach(x=>{const v=swOwn(o,x.id);if(!v||(L&&v.au&&v.au==csH(v.own.p)&&v.au!=csH(x.p)))swPut(o,x.id,x.p)});czSync(o)})}
{const f=reqs;reqs=function(p){try{if(p&&p.status=='draft')swSync(p)}catch(e){console.error(e)}return f.apply(this,arguments)}}
// the design on screen, limited to what is allowed: headgear, and pieces taken off or hidden
function swOnly(b,p){if(!b||!p)return p;const has=(c,k)=>{const v=p[c];if(!v||typeof v!='object')return null;const P=k?v[k]:v;return tcoOn(P)?P:null},off=[],hid=[];
 tcoPieces(b).forEach(x=>{if(hkIs(x.path))return;const[c,k]=x.path.split('.'),P=has(c,k);if(!P)off.push(x.path);else{const B=k?b[c][k]:b[c];if(!!P.hid!=!!B.hid)hid.push([c,k,P.hid])}});
 const q=tcoStrip(b,off);hid.forEach(([c,k,v])=>{const P=k?q[c]&&q[c][k]:q[c];if(P){if(v)P.hid=v;else delete P.hid}});
 if(q.XL){Object.keys(q.XL).forEach(k=>{const P=q.XL[k];if(P&&!hkIs(P.c+'.'+P.t)&&!(p.XL&&p.XL[k])){delete q.XL[k];if(Array.isArray(q.LY))q.LY=q.LY.filter(x=>x!='XL.'+k)}});if(!Object.keys(q.XL).length)delete q.XL}return hkMix(q,p)}
const swCur=()=>{const s=ui.scz,o=s&&s.song!='__single'&&S.songs[s.song];return o&&swSame(o)&&!lockedSong(o.id)?o:null};
function swHold(){const o=swCur(),E=ui.czE;if(!o||!E||!E.p||E.mid!=ui.scz.mid)return 0;const v=swOwn(o,E.mid);if(!v)return 0;const q=swOnly(v.own.p,E.p);if(csHr(q)==csHr(E.p))return 0;E.p=q;return 1}
const swSay=()=>toast(swT('These costumes are the same as another song: only headgear can be changed and pieces taken off.','ชุดนี้เป็นชุดเดียวกับเพลงอื่น เปลี่ยนได้แค่เครื่องหัวกับถอดชิ้นส่วนออก'),'err');
{const f=plCzSave;plCzSave=function(){if(swCur()&&swHold())swSay();return f.apply(this,arguments)}}
// actions that would bring in other clothes for several members
['plCzCopyAll','plCzCpGo','czPickUse'].forEach(n=>{const f=window[n];if(typeof f=='function')window[n]=function(){if(view=='songcz'&&swCur())return swSay();return f.apply(this,arguments)}});
const swHead=new Set(CZT.filter(u=>u[2]=='head').map(u=>u[0]));
{const f=V.songcz;V.songcz=function(){const o=swCur();let h='';try{if(o&&ui.czE&&ui.czE.scz&&ui.czE.mid==ui.scz.mid){if(swHold())setTimeout(swSay,0);const E=ui.czE,L=cztList(),u=L.find(x=>x.k==cztCur(E,L));if(!u||!swHead.has(u.k)){const w=L.find(x=>swHead.has(x.k));if(w){const[c,k]=w.items.find(([c,k])=>cztOn(E,c,k))||w.items[0],C=cztCat(c);ui.czUC=w.k;E.cat=c;E.sel=C&&C.multi?c+'.'+k:c}}}}catch(e){console.error(e)}
 h=f.apply(this,arguments);return o?h.replace('<div class="c plczh">',`<div class="c gebanner" data-notr><span class="st">${swT(`Same costumes as “${esc(swSame(o).t)}”: change headgear, or take pieces off under “Equipped”.`,`ชุดเดียวกับเพลง “${esc(swSame(o).t)}” เปลี่ยนเครื่องหัวได้ และถอดชิ้นส่วนได้ที่แท็บ “ที่สวมอยู่”`)}</span></div><div class="c plczh">`):h}}
// only the headgear categories stay in the studio
{const f=render;render=function(){const r=f.apply(this,arguments);try{const on=view=='songcz'&&!!swCur();document.body.classList.toggle('swsm',on);if(on){const ok=b=>{const m=/cztOpen\('(\w+)'\)/.exec(b.getAttribute('onclick')||'');return m&&swHead.has(m[1])},R=[...document.querySelectorAll('.czsr')].filter(x=>x.querySelector('[onclick^="cztOpen"]')),H=R.map(x=>[...x.querySelectorAll('button')].some(ok));
   const G=[...document.querySelectorAll('.czzg')],T=[...document.querySelectorAll('.czcats > .czsh')];R.forEach((x,i)=>{x.classList.toggle('sw0',!H[i]);if(G[i])G[i].classList.toggle('sw0',!H[i]);if(T[i])T[i].classList.toggle('sw0',!H[i])})}}catch(e){console.error(e)}return r}}
// ---- the planning card --------------------------------------------------------------------------------------------------------
function swTag(p,o,D,dn){const s=swSame(o);if(!D.length)return'';if(s)return`<span class="tag" data-notr>${swT(`Same as “${esc(s.t)}” · no production cost`,`ชุดเดียวกับ “${esc(s.t)}” · ไม่เสียค่าผลิต`)}</span>`;
 if(o.id!=p.mainId&&!dn)return`<span class="tag" data-notr>${swT('No own costumes: everyone wears her costume of this release','ไม่ทำชุด: ทุกคนใส่ชุดของตัวเองในซิงเกิลนี้')}</span>`;return`<span class="st">${dn}/${D.length} designed</span>`}
function swBtns(p,o,D,dn){if(!D.length)return'';const s=swSame(o);return`<span data-notr class="row"><button class="b s" onclick="swOpen('${o.id}')">${s?swT('Another song…','เปลี่ยนเพลง…'):swT('Same costumes as a song (free)','ชุดเดียวกับเพลงที่เลือก (ฟรี)')}</button>${s?`<button class="b s" onclick="swFree('${o.id}')">${swT('Design them (production cost)','แก้ได้อิสระ (มีค่าผลิต)')}</button>`:''}${o.id!=p.mainId&&dn?`<button class="b s" onclick="swNone('${o.id}')">${swT('No own costumes','ไม่ทำชุดเพลงนี้')}</button>`:''}</span>`}
const swSong=id=>{const o=S.songs[id];if(!o||!S.pj||S.pj.status!='draft'||lockedSong(o.id)||!plNewSongs(S.pj).includes(o.id)){toast(swT('The costumes of this song can no longer be changed.','เพลงนี้แก้ชุดไม่ได้แล้ว'),'err');return null}return o};
function swSrcs(o){const p=S.pj,T=plTracks(p),rk=g=>g.sid0==p.mainId?0:T.includes(g.sid0)?1:2;return csSongs().filter(g=>g.key!='own').map(g=>{const t=g.kind=='song'?T.find(i=>g.key=='s'+(S.ag??'')+'_'+i):null;return{...g,sid0:t??null}}).filter(g=>!(g.sid0!=null&&(g.sid0==o.id||(swSame(S.songs[g.sid0])||{}).sid==o.id))).sort((a,b)=>rk(a)-rk(b)||a.rank-b.rank)}
function swOpen(id){const o=swSong(id);if(!o)return;const L=swSrcs(o);if(!L.length)return toast(swT('No song has costumes yet.','ยังไม่มีเพลงไหนที่มีชุด'),'err');ui.sw={id:o.id,L};
 ui.mod={t:'html',h:`<div data-notr><h2 class="ht">${swT('Same costumes as which song?','ใช้ชุดเดียวกับเพลงไหน?')}</h2><p class="st">${swT(`For “${esc(o.title)}”. No production cost. Afterwards only headgear can be changed and pieces taken off.`,`สำหรับเพลง “${esc(o.title)}” ไม่เสียค่าผลิต หลังจากนั้นแก้ได้แค่เครื่องหัวกับถอดชิ้นส่วนออก`)}</p><div class="swl">${L.map((g,i)=>`<button onclick="swSee(${i})">${csImg(g.L[0].p,26)}<span><b>${esc(g.t)}</b><small>${esc(g.sub)} · ${g.L.length} ${swT('design(s)','แบบ')}</small></span></button>`).join('')}</div></div>`};render()}
function swSee(i){const W=ui.sw,o=W&&swSong(W.id),g=W&&W.L[i];if(!o||!g)return;W.g=g;W.P=swPlan(g.L,o);const had=W.P.filter(x=>swOwn(o,x.id)).length;
 ui.mod={t:'html',h:`<div data-notr><h2 class="ht">${swT('Same costumes as','ชุดเดียวกับเพลง')} “${esc(g.t)}”</h2><p class="st">${swT('Members who were in that song wear the same costume again; the others get the remaining ones.','คนที่อยู่ในเพลงนั้นใส่ชุดเดิมของตัวเอง คนอื่นได้ชุดที่เหลือ')}${had?` <b>${swT(`${had} costume(s) of this song will be replaced.`,`ชุดเดิมของเพลงนี้ ${had} คนจะถูกแทนที่`)}</b>`:''}</p>
 <div class="cswg">${W.P.map((x,k)=>{const m=get(x.id);return m?`<div class="${x.c?'cen':''}">${csImg(x.p,54,m)}<b>${esc(m.name.split(' ')[0])}</b><small>${x.c?swT('Center','เซ็นเตอร์'):'#'+(k+1)}</small></div>`:''}).join('')}</div>
 <div class="row csfoot"><button class="b p" onclick="swGo()">${swT('Use these costumes (free)','ใช้ชุดนี้ (ฟรี)')}</button><button class="b" onclick="swOpen('${o.id}')">${swT('Back','ย้อนกลับ')}</button></div></div>`};render()}
function swGo(){const W=ui.sw,o=W&&swSong(W.id);if(!o||!W.P)return;const z=czSongZ(o),n=W.P.length;z.mem={};z.main=null;z.mode='individual';W.P.forEach(x=>swPut(o,x.id,x.p));z.same={key:W.g.key,sid:W.g.sid0,t:W.g.t};o.czOk=false;czSync(o);CS_SYT=0;ui.sw=null;ui.mod=null;
 toast(swT(`${n} member(s) wear the costumes of “${z.same.t}” in “${o.title}”. No production cost.`,`เมม ${n} คนในเพลง “${o.title}” ใส่ชุดเดียวกับ “${z.same.t}” ไม่เสียค่าผลิต`));render()}
function swFree(id){const o=swSong(id);if(!o||!swSame(o))return;const n=czMembers(o).length;ask(swT(`Make new costumes for “${o.title}”? They start as they are now, every piece can be changed, and producing ${n} outfits costs ${yen(n*FIN_COSTUME)}.`,`ทำชุดใหม่ให้เพลง “${o.title}” ไหม? เริ่มจากชุดตอนนี้ แก้ได้ทุกชิ้น และมีค่าผลิต ${n} ชุด ${yen(n*FIN_COSTUME)}`),()=>{delete o.cdz.same;Object.values(o.cdz.mem||{}).forEach(v=>{if(v)delete v.au});render()},swT('Make new costumes','ทำชุดใหม่'))}
function swNone(id){const o=swSong(id);if(!o||o.id==S.pj.mainId)return;ask(swT(`Remove the costumes of “${o.title}”? Everyone then wears her costume of this release.`,`เอาชุดของเพลง “${o.title}” ออกไหม? ทุกคนจะใส่ชุดของตัวเองในซิงเกิลนี้แทน`),()=>{o.cdz={mode:'individual',main:null,mem:{}};czSync(o);CS_SYT=0;render()},swT('Remove','เอาออก'))}
// "wear this set" on such a song is a new costume again
{const f=csWearGo;csWearGo=function(){const W=ui.csw,o=W&&((W.sc=='pick'&&ui.scz&&S.songs[ui.scz.song])||(W.sc=='lib'&&S.songs[W.arg]));const r=f.apply(this,arguments);if(o&&swSame(o)&&!ui.csw){delete o.cdz.same;render()}return r}}
