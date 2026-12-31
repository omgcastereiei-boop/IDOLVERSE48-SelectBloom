// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Under Girls costumes
// -------------------------------------------------------------------------------------
//  · Members outside the Title Track Senbatsu wear, by default, the costumes of the Title Track: a random one of
//    the costumes designed for the Senbatsu (never a Center's), used in turn when there are more members than
//    costumes. The draw is stable (p.scz.cdz.seed) and follows later changes of the Title Track costumes.
//  · Every member can also have her own design, or one design can be saved for all of them (cdz.one).
//  · mem[id].au = hash of the costume the game gave her; when her costume differs from it, she was dressed by the
//    player and is left alone. Older drafts with one design for everybody keep it.
//  · The result is copied to each member (p.scz.cdz.mem) and refreshed just before release, so the profile outfit,
//    promotion events, the election "latest costume" and the concert "Single costumes" option work unchanged.
// =====================================================================================
const sczT=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const sczOne=p=>(p&&p.scz&&p.scz.cdz&&p.scz.cdz.one)||null;
const sczAuto=(z,v)=>!(v&&v.own&&v.own.p&&v.ok)||(v.au?v.au==csH(v.own.p):!!(z.one&&csH(v.own.p)==csH(z.one.p)));
// costumes of the Title Track Senbatsu that are not a Center's, in position order
function sczSrc(p){const o=p&&S.songs[p.mainId];if(!o)return[];const ids=plCzDone(o).filter(d=>d[1]).map(d=>d[0].id),cen=csCen(o),C=ids.filter(id=>cen.has(id)).map(id=>csP(o,id)).filter(Boolean),H=new Set(C.map(csH)),
 N=ids.filter(id=>!cen.has(id)).map(id=>csP(o,id)).filter(Boolean),O=N.filter(q=>!H.has(csH(q)));return O.length?O:N.length?N:C}
function sczFill(p){if(!p||p.srx)return 0;const M=plSczMembers(p);if(!M.length)return 0;const z=plSczHost(p).cdz,one=sczOne(p),L=one?[one.p]:sczSrc(p);if(!L.length)return 0;z.mode='individual';z.mem=z.mem||{};if(z.seed==null)z.seed=Math.random().toString(36).slice(2,8);let n=0;
 M.map(m=>[String(thHash(z.seed+'.'+m.id)),m]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1].id-b[1].id).forEach(([,m],i)=>{const v=z.mem[m.id];if(!sczAuto(z,v))return;const q=L[i%L.length],h=csH(q);n++;if(v&&v.own&&v.ok&&v.own.p&&csH(v.own.p)==h){v.au=h;return}
  z.mem[m.id]={own:{name:`${ugN()} — ${m.name}`,p:czClone(q),updated:S.day},ok:true,au:h}});return n}
const sczNo=()=>{const p=S.pj;if(!p)return true;if(p.status!='draft'){toast(sczT('The release is in production: costumes are locked.','เริ่มผลิตแล้ว แก้ชุดไม่ได้'),'err');return true}return false};
// everybody back to the Title Track costumes (again = a new draw)
function sczMain(again){if(sczNo())return;const p=S.pj,z=plSczHost(p).cdz,own=Object.values(z.mem||{}).some(v=>v&&!sczAuto(z,v)),go=()=>{delete z.one;z.mem={};z.main=null;z.seed=Math.random().toString(36).slice(2,8);const n=sczFill(p);CS_SYT=0;
  toast(n?sczT(`${n} member(s) wear the Title Track costumes (no Center costume).`,`เมม ${n} คนใส่ชุดเดียวกับเพลงหลักแล้ว (ไม่มีใครใส่ชุดเซ็นเตอร์)`):sczT('Design the Title Track costumes first.','ออกแบบชุดเพลงหลักก่อน'),n?'ok':'err');render()};
 own&&!again?ask(sczT('Replace the costumes designed for these members with the Title Track costumes?','ชุดที่ออกแบบแยกไว้จะถูกแทนที่ด้วยชุดเพลงหลัก ตกลงไหม?'),go,sczT('Replace','แทนที่')):go()}
// a new draw for the members who wear a Title Track costume; own designs stay
function sczDraw(){if(sczNo())return;const z=plSczHost(S.pj).cdz;z.seed=Math.random().toString(36).slice(2,8);sczFill(S.pj);CS_SYT=0;render()}
// the design on screen for all of them
function sczAll(){if(sczNo()||!ui.czE)return;const p=S.pj,z=plSczHost(p).cdz;z.one={p:czClone(ui.czE.p),updated:S.day,name:`${ugN()} — ${p.title||''}`};z.mem={};const n=sczFill(p);ui.czE.dirty=0;ui.czE.did=`mz~__single~${ui.scz&&ui.scz.mid}`;CS_SYT=0;
 toast(sczT(`Saved: ${n} member(s) wear this costume.`,`บันทึกแล้ว เมมทั้ง ${n} คนใส่ชุดนี้`));render()}
// only a release whose Title Track costumes are not known yet (election single) still needs a design here
{const f=reqs;reqs=function(p){const r=f.apply(this,arguments);try{if(p&&p.status=='draft'&&!p.srx){const M=plSczMembers(p);if(M.length){sczFill(p);const z=plSczHost(p).cdz;if(M.some(m=>{const v=(z.mem||{})[m.id];return!(v&&v.own&&v.ok)})&&!czMembers(S.songs[p.mainId]).length)r.push(sczT(`Design the ${ugN()} costume (one costume can be saved for everyone).`,`ออกแบบชุด ${ugN()} (บันทึกชุดเดียวให้ทุกคนได้)`))}}}catch(e){console.error(e)}return r}}
// the planning card
plSczCard=function(p,lk){if(!lk)try{sczFill(p)}catch(e){console.error(e)}const H=plCzHost('__single');if(!H)return'';const M=H.mem,z=H.o.cdz,mem=z.mem||{},one=sczOne(p),D=M.filter(m=>mem[m.id]&&mem[m.id].own&&mem[m.id].ok),own=D.filter(m=>!sczAuto(z,mem[m.id])).length,au=D.length-own,has=sczSrc(p).length;
 return`<div class="c songc plscz" data-notr><div class="sh2"><span class="tag plsct">${plAlb(p)?sczT('ALBUM COSTUME','ชุดอัลบั้ม'):sczT('SINGLE COSTUME','ชุดซิงเกิล')}</span><b>${esc(ugN())}</b><span class="tag">${!D.length?sczT('No costume yet','ยังไม่มีชุด'):[au?(one?sczT(`One costume: ${au}`,`ชุดเดียวกัน ${au} คน`):sczT(`Title Track costumes: ${au}`,`ชุดเพลงหลัก ${au} คน`)):'',own?sczT(`Own costume: ${own}`,`ชุดแยก ${own} คน`):''].filter(Boolean).join(' · ')}</span></div>
 <div class="row">${ugIn(null)}</div><p class="st">${sczT(`${M.length} member(s) outside the Title Track Senbatsu. They wear these costumes in their profile from release day and at events promoting this release. By default the game deals out the Senbatsu's costumes at random, never the Center's. Tap a member to give her another one.`,`เมม ${M.length} คนที่ไม่ติดเซ็มเพลงหลัก ใส่ชุดนี้ในโปรไฟล์ตั้งแต่วันวางขายและในงานโปรโมต เกมสุ่มจากชุดของเซ็มเพลงหลักให้อัตโนมัติ (ไม่มีใครใส่ชุดเซ็นเตอร์) แตะเมมเพื่อออกแบบแยกเป็นรายคนได้`)}</p>
 ${M.length?`${!has&&!one&&D.length<M.length?`<p class="st"><b>${sczT('Design the Title Track costumes first; these members are dressed by themselves.','ออกแบบชุดเพลงหลักก่อน แล้วเกมจะแต่งตัวให้กลุ่มนี้เอง')}</b></p>`:''}<div class="swg">${M.map(m=>{const v=mem[m.id],q=v&&v.ok&&v.own&&v.own.p;return`<button class="${q&&!sczAuto(z,v)?'own':''}" onclick="plCzOpen('__single',${m.id})">${q?csImg(q,44,m):ptc(m,44)}<small>${esc(m.name.split(' ')[0])}</small></button>`}).join('')}</div>
 ${lk?'':`<div class="row"><button class="b s p" ${has?'':'disabled'} onclick="sczMain()">${sczT('Same costumes as the Title Track','ชุดเดียวกับเพลงหลัก')}</button>${!one&&au>1&&has?`<button class="b s" onclick="sczDraw()">🎲 ${sczT('Draw again','สุ่มใหม่')}</button>`:''}<button class="b s" onclick="plCzOpen('__single')">👗 ${sczT('Design one by one','ออกแบบแยกแต่ละคน')}</button></div>`}`:`<span class="st">${sczT('Everyone eligible is in the Title Track Senbatsu.','เมมทุกคนติดเซ็มเพลงหลักแล้ว')}</span>`}</div>`};
// designer page
{const f=V.songcz;V.songcz=function(){let h=f.apply(this,arguments);try{const s=ui.scz;if(s&&s.song=='__single'&&S.pj&&S.pj.status=='draft'){const H=plCzHost('__single'),n=H.mem.length;
  h=h.replace('💾 Save Single Costume',`💾 ${sczT('Save for this member','บันทึกให้คนนี้')}`).replace('<div class="c plczh">',`<div class="c gebanner" data-notr><span class="st">${sczT('Saving changes only the member on screen. ','กดบันทึกจะเปลี่ยนเฉพาะเมมที่เปิดอยู่ ')}</span><button class="b s p" onclick="sczAll()">${sczT(`Save this costume for all ${n}`,`ให้ทั้ง ${n} คนใส่ชุดนี้`)}</button></div><div class="c plczh">`)}}catch(e){console.error(e)}return h}}
// release: refresh the copy for everyone outside the Title Track (the profile outfit is set at release)
{const f=doRelease;doRelease=function(){try{const p=S.pj;if(p&&p.status=='producing')sczFill(p)}catch(e){console.error(e)}return f.apply(this,arguments)}}
