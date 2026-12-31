// =====================================================================================
//  IDOLVERSE48: Select Bloom! — generations: public debut, theater cover date, Generation Songs
// -------------------------------------------------------------------------------------
//  · Recruits of a group that has already debuted stay unannounced (m.status 'predebut') until the debut date the player picks:
//    no fans, no Bloom Social account, no community talk, and no public work. They train, are paid and rest like everyone else.
//  · The debut can take place at any planned event of the group (concert, theater show, handshake, roadshow, release day, festival,
//    election ceremony, anniversary, outside event) or on any date. It follows the event when that is moved; when it is cancelled the date stays.
//  · At the debut the new members wear the costume chosen on the Audition page (kept with the generation when they were recruited).
//  · Theater: the player picks from which date a generation's Trainees may stand in for the main members (or not at all).
//  · Generation Song: a song's participation can be one generation (o.tm = '@gen:<n>', next to '@trainee' and the team names).
//    The first released one is that generation's debut song (derived from the songs, nothing stored).
//  S.gens['<group>:<gen>'] = {gid,n,d0, deb:{day,src,name}, done:{day,name,ids}, thd: null|'no'|day, cz:{f,m}}
// =====================================================================================
const GND_T=(en,th)=>typeof UIP!='undefined'&&UIP.lang=='th'?th:en,gndD=d=>tnvTr(jd(d));
const gndHid=m=>!!m&&m.status=='predebut';
const gndGen=(m,gid)=>(m.ggen&&m.ggen[gid]!=null?+m.ggen[gid]:+m.gen)||1;
const gndNm=n=>GND_T(`Generation ${n}`,`รุ่นที่ ${n}`);
const gndKey=(gid,n)=>gid+':'+n,gndRec=(gid,n,mk)=>{if(!S.gens||typeof S.gens!='object'||Array.isArray(S.gens)){if(!mk)return null;S.gens={}}const k=gndKey(gid,n);if(!S.gens[k]&&mk)S.gens[k]={gid,n,d0:S.day,deb:null,done:null,thd:null,cz:null};return S.gens[k]||null};
const gndOf=m=>m?gndRec(gsGid(m),gndGen(m,gsGid(m))):null;
const gndMem=(gid,n)=>S.members.filter(m=>m.status!='graduated'&&gsGid(m)==gid&&gndGen(m,gid)==n);
const gndNew=(gid,n)=>gndMem(gid,n).filter(gndHid);
const gndGens=gid=>[...new Set(S.members.filter(m=>m.status!='graduated'&&gsGid(m)==gid).map(m=>gndGen(m,gid)))].sort((a,b)=>b-a);
// a member who has not debuted can be cast in a release that comes out on or after her debut date
function gndSing(m){if(!gndHid(m))return true;const r=gndOf(m),p=S.pj;return!!(r&&r.deb&&p&&r.deb.day<=seRel(p))}
function gndTmOk(m,tm){const n=+String(tm).slice(5),gid=gsAg();return!!m&&m.status!='graduated'&&gsGid(m)==gid&&gndGen(m,gid)==n&&gndSing(m)}
{const f=gsElig;gsElig=function(){return f.apply(this,arguments).filter(gndSing)}}

// ---- unannounced members: no fans, no fan activity, no transfers ------------------------------------------------------------------------
{const f=gainPop;gainPop=function(m){if(gndHid(m))return;return f.apply(this,arguments)}}
{const f=joinTeam;joinTeam=function(m){if(gndHid(m)){gndNo(m);return false}return f.apply(this,arguments)}}
function gndNo(m){toast(GND_T(`${m.name} has not debuted yet. Set the debut in Members › Generations.`,`${m.name} ยังไม่เปิดตัว กำหนดวันเปิดตัวได้ที่ สมาชิก › รุ่น`),'err')}
['moveTeam','setStatus','transferGroup'].forEach(k=>{const f=window[k];if(typeof f=='function')window[k]=function(id){const m=get(+id);if(gndHid(m))return gndNo(m);return f.apply(this,arguments)}});
if(typeof togAdd=='function'){const f=togAdd;togAdd=function(id){const m=get(+id);if(gndHid(m))return gndNo(m);return f.apply(this,arguments)}}
{const f=capWhy;capWhy=function(m){if(gndHid(m))return GND_T('Not debuted yet','ยังไม่เปิดตัว');return f.apply(this,arguments)}}
{const f=blElig;blElig=function(m){if(gndHid(m))return{ok:false,why:[GND_T('Not debuted yet.','ยังไม่เปิดตัว')]};return f.apply(this,arguments)}}
{const f=bsDeb;bsDeb=function(m){return!gndHid(m)&&f.apply(this,arguments)}}

// ---- recruiting ------------------------------------------------------------------------------------------------------------------------
function gndCz(gid){const G=typeof pdcG=='function'&&pdcG(gid);if(!G||!G.on)return null;const o={};['f','m'].forEach(x=>{if(G[x]&&G[x].p)o[x]=czClone(G[x].p)});return o.f||o.m?o:null}
{const f=recruitSel;recruitSel=function(sid){const a=S.auds.find(x=>x.id==sid),b4=new Set(S.members.map(m=>m.id));const r=f.apply(this,arguments);try{const g=a&&grp(a.gid),N=S.members.filter(m=>!b4.has(m.id));
  if(g&&N.length&&dbcDeb(g)){const R=gndRec(g.id,a.gen,1);if(R.done||!R.deb){R.d0=S.day;R.deb=null}R.done=null;R.cz=gndCz(g.id)||R.cz;gndHide(N);
   ui.mod={t:'html',h:`<div data-notr><h2 class="ht">${GND_T(`${N.length} new members · ${gndNm(a.gen)}`,`สมาชิกใหม่ ${N.length} คน · ${gndNm(a.gen)}`)}</h2><p>${GND_T('They are not announced yet: no fans and no Bloom Social account until their debut. Choose the debut date or event now, or later in Members › Generations.','ยังไม่ประกาศต่อสาธารณะ จึงยังไม่มีแฟนคลับและยังไม่มีบัญชี Bloom Social จนกว่าจะเปิดตัว เลือกวันหรืองานเปิดตัวตอนนี้ หรือภายหลังที่ สมาชิก › รุ่น')}</p><div class="row"><button class="b p" onclick="ui.mod=null;goView('gens')">${GND_T('Plan the debut','กำหนดวันเปิดตัว')}</button><button class="b" onclick="ui.mod=null;render()">${GND_T('Later','ไว้ทีหลัง')}</button></div></div>`};render()}}catch(e){console.error('gen',e)}return r}}
function gndHide(L){L.forEach(m=>{m.status='predebut';m.stSince=S.day;m.fans=0;if(S.fb&&S.fb.mf)delete S.fb.mf[m.id];const B=S.bsoc;if(B)['p','lv','vd','tl','q0'].forEach(k=>{if(B[k]&&!Array.isArray(B[k]))delete B[k][m.id]});m.pop=popOf(m)});if(S.fb){fdFixAll();fdWrite()}}

// ---- where the debut can take place ---------------------------------------------------------------------------------------------------------
const GND_K={cc:['Concerts','คอนเสิร์ต',10],th:['Theater shows','รอบแสดงเธียเตอร์',5],rel:['Release day','วันวางขาย',7],hs:['Handshake events','งานจับมือ',6],road:['Roadshows','โรดโชว์',6],mat:['Fan festivals','งานเทศกาล',7],ge:['Election ceremony','งานประกาศผลเลือกตั้ง',9],ann:['Anniversaries','วันครบรอบ',6],xe:['Outside events','งานจ้างภายนอก',6],ev:['Other events','งานอื่น ๆ',5]};
function gndEvents(gid){const L=[],T=S.day,ad=(k,id,day,name,p)=>{if(day!=null&&day>T)L.push({k,id,p:p??null,day,name:String(name||'')})},t=fn=>{try{fn()}catch(e){console.error('gen events',e)}},G=m=>{const x=get(m&&m.id!=null?m.id:m);return!!x&&gsGid(x)==gid};
 t(()=>ccS().list.forEach(C=>{if(!['plan','conf','sales','live'].includes(C.status)||C.mat||!(C.host==gid||C.parts.some(G)))return;C.pf.forEach(p=>ad('cc',C.id,ccPfDay(C,p),C.name+(C.pf.length>1?` (${tnvTr(CC_SLS[p.sl]||'')})`:''),p.id))}));
 t(()=>thKeysAll().filter(K=>K.gid==gid).forEach(K=>thShowsOf(K.key).filter(x=>x.st=='sched').forEach(x=>{const s=thStageFor(thOf(K.key),x);ad('th',x.id,x.day,`${s?s.name:K.label} (${tnvTr(TH_SLOT[x.sl]||'')})`,K.key)})));
 t(()=>(gsCtx(gid,'cal')||[]).forEach(e=>{if(!e.done)ad(e.type=='handshake'?'hs':e.type=='road'?'road':e.type=='anniv'?'ann':'ev',e.id,e.day,tnvTr(e.title||''))}));
 t(()=>{const p=gsCtx(gid,'pj');if(p&&p.status=='producing'&&p.releaseDay!=null)ad('rel',p.id||'pj',p.releaseDay,p.title)});
 t(()=>matS().list.forEach(M=>{if((M.st=='plan'||matLive(M))&&(M.host==gid||(M.parts||[]).some(G)||S.groups.length<2))ad('mat',M.id,M.start,M.name)}));
 t(()=>geS().list.forEach(e=>{if(e.st!='done'&&e.cerPlan)ad('ge',e.id,e.cerPlan.day,e.name||GND_T('General Election','เลือกตั้งทั่วไป'))}));
 t(()=>xeS().list.forEach(r=>{if(r.status=='accepted'&&(r.sel||[]).some(G))ad('xe',r.id,r.day,r.name)}));
 return L.sort((a,b)=>a.day-b.day)}
const gndSame=(e,s)=>e.k==s.k&&String(e.id)==String(s.id)&&String(e.p??'')==String(s.p??'');
const gndPlace=x=>x&&x.name?x.name:GND_T('Bloom Social','Bloom Social');

// ---- the page ------------------------------------------------------------------------------------------------------------------------------
function gndSet(k,v,x){const R=(S.gens||{})[k];if(!R)return;const E=gndEvents(R.gid)[+v];if(x=='ev'){if(!E)return;R.deb={day:E.day,src:{k:E.k,id:E.id,p:E.p},name:E.name}}else{const d=spxStrDay(v);if(!(d>S.day))return toast(GND_T('Choose a day after today.','เลือกวันหลังจากวันนี้'),'err');R.deb={day:d,src:null,name:''}}
 if(typeof R.thd=='number'&&R.thd<R.deb.day)R.thd=R.deb.day;toast(GND_T(`${gndNm(R.n)} debuts on ${gndD(R.deb.day)}.`,`${gndNm(R.n)} เปิดตัววันที่ ${gndD(R.deb.day)}`));render()}
function gndClear(k){const R=(S.gens||{})[k];if(R)R.deb=null;render()}
function gndCzNow(k){const R=(S.gens||{})[k],c=R&&gndCz(R.gid);if(!c)return toast(GND_T('No costume is set on the Audition page.','หน้าออดิชันยังไม่ได้เลือกชุดไว้'),'err');R.cz=c;render()}
function gndThd(gid,n,v){const R=gndRec(gid,n,1),lo=Math.max(S.day,R.deb&&gndNew(gid,n).length?R.deb.day:0);if(v=='any')R.thd=null;else if(v=='no')R.thd='no';else if(v=='date')R.thd=lo+(R.deb?0:1);else{const d=spxStrDay(v);if(!Number.isFinite(d)||d<lo)return toast(GND_T(`Choose ${gndD(lo)} or later.`,`เลือกได้ตั้งแต่ ${gndD(lo)} เป็นต้นไป`),'err'),render();R.thd=d}if(typeof thPcReset=='function')thPcReset();render()}
const gndCdOf=(R,id)=>{const m=get(id),p=R.cz&&m&&(R.cz[pdcSex(m)]);if(!p)return null;try{return typeof mrTag=='function'?mrTag(m,ap(m),p):p}catch(e){return p}};
// the stage of the picture: the group's own theater, in the look of the Stage (its first song) of the chosen performance
function gndTh(R){const e=R.deb&&R.deb.src;if(!e||e.k!='th')return null;try{const x=thShowsOf(e.p).find(z=>String(z.id)==String(e.id)),s=x&&thStageFor(thOf(e.p),x);if(!s)return{p:e.p};const it=(s.items||[]).find(i=>i.k=='song'&&S.songs[i.song]);return{p:e.p,st:s.name,sg:it?it.song:null}}catch(x){return{p:e.p}}}
function gndCx(R){try{const T=R.done?R.done.th:gndTh(R);if(!T){const B=tbB(R.gid);return B?{g:R.gid,l:B.lay}:null}if(R.done&&T.l&&TB_LAY[T.l])return{g:R.gid,l:T.l,song:T.sg,t:T.st};const c=tbCxOf(T.p,T.sg);return c&&{...c,t:T.st}}catch(e){return null}}
const gndArt=(R,ids)=>{const L=ids.filter(i=>get(i)),rows=[];for(let i=L.length;i>0;i-=10)rows.push(Math.min(10,i));const go=()=>thStageSvg(++PTC[0],L,rows,0,id=>gndCdOf(R,id),()=>null,0,null,null),cx=gndCx(R);return cx?tbIn(cx,go):go()};
// released Generation Songs, oldest first: the first is the debut song
function gndSongs(gid,n){return Object.values(gsCtx(gid,'songs')||{}).filter(o=>o&&o.tm=='@gen:'+n&&o.rel).sort((a,b)=>(a.relDay??1e9)-(b.relDay??1e9)||String(a.id).localeCompare(String(b.id),'en',{numeric:true}))}
const gndRM=id=>get(id)||(S.alumni||[]).find(a=>a.id==id);
const gndMarkable=(gid,n)=>Object.values(gsCtx(gid,'songs')||{}).filter(o=>{if(!o||!o.rel||o.tm||o.ge||o.jk)return false;const L=(o.slots||[]).filter(x=>x!=null);return L.length>2&&L.every(i=>{const m=gndRM(i);return m&&gndGen(m,gid)==n})});
function gndMark(gid,n,id){const o=(gsCtx(gid,'songs')||{})[id];if(!o||!gndMarkable(gid,n).includes(o))return;o.tm='@gen:'+n;toast(GND_T(`“${o.title}” is now a Generation Song.`,`“${o.title}” เป็นเพลงรุ่นแล้ว`));render()}
function gndUnmark(gid,id){const o=(gsCtx(gid,'songs')||{})[id];if(o)o.tm=null;render()}
// a generation recruited lately (older saves) that has not appeared anywhere can still get a debut
function gndBackWhy(gid,n){const g=grp(gid),M=gndMem(gid,n),R=gndRec(gid,n);if(!dbcDeb(g)||!M.length||R&&R.done||M.some(m=>m.status!='trainee')||M.some(m=>S.day-(m.joined??0)>120||(m.hist||[]).length))return null;
 if((thS().pf||[]).some(p=>Object.values(p.rp||{}).some(i=>M.some(m=>m.id==+i))))return null;
 return M.some(m=>gsCommits(m.id,S.day).length||ccS().list.some(C=>['plan','conf','sales','live'].includes(C.status)&&C.parts.includes(m.id)))?GND_T('Members already have a booked activity. Remove them from it first.','มีเมมเบอร์ที่จองงานไว้แล้ว ต้องเอาออกจากงานนั้นก่อน'):''}
function gndBack(gid,n){if(gndBackWhy(gid,n)!=='')return;ask(GND_T(`Make ${gndNm(n)} unannounced until a debut date you choose? Their current fans follow other members of the group, and their Bloom Social accounts are removed.`,`ให้${gndNm(n)}กลับเป็นยังไม่เปิดตัวจนถึงวันที่คุณเลือก? แฟนที่มีอยู่ตอนนี้จะไปตามเมมเบอร์คนอื่นในวง และบัญชี Bloom Social ของรุ่นนี้จะหายไป`),()=>{const R=gndRec(gid,n,1);R.cz=gndCz(gid);gndHide(gndMem(gid,n));render()},GND_T('Continue','ตกลง'))}
function gndCard(gid,n){const M=gndMem(gid,n),N=gndNew(gid,n),R=gndRec(gid,n,N.length),k=gndKey(gid,n),g=grp(gid),hid=N.length>0,tr=M.some(m=>m.status=='trainee')||hid,SG=gndSongs(gid,n),MK=gndMarkable(gid,n),p=gsCtx(gid,'pj'),soon=Object.values(gsCtx(gid,'songs')||{}).filter(o=>o&&o.tm=='@gen:'+n&&!o.rel),bk=hid?null:gndBackWhy(gid,n),X=(a,b)=>`<div class="gdsec"><h4>${a}</h4>${b}</div>`;
 const st=hid?R.deb?`<span class="tag warn">${GND_T('Debuts ','เปิดตัว ')}${gndD(R.deb.day)}</span>`:`<span class="tag warn">${GND_T('Not debuted · no date','ยังไม่เปิดตัว · ยังไม่กำหนดวัน')}</span>`:`<span class="tag rrSR">${GND_T('Debuted','เปิดตัวแล้ว')}</span>`;
 let h='';
 if(hid){const E=gndEvents(gid),cur=R.deb&&R.deb.src?E.findIndex(e=>gndSame(e,R.deb.src)):-1,by={};E.forEach((e,i)=>(by[e.k]=by[e.k]||[]).push([e,i]));
  h+=X(GND_T('Debut','วันเปิดตัว'),`${R.deb?`<p class="gdnow"><b>${gndD(R.deb.day)}</b> · ${esc(gndPlace(R.deb))} <button class="b s" onclick="gndClear('${k}')">${GND_T('Remove','ยกเลิกวันนี้')}</button></p>`:''}
   <label class="gdf">${GND_T('At an event of the group','เปิดตัวในงานของวง')}<select onchange="if(this.value!=='')gndSet('${k}',this.value,'ev')"><option value="">${E.length?GND_T('Choose an event…','เลือกงาน…'):GND_T('No planned events','ยังไม่มีงานที่วางแผนไว้')}</option>${Object.keys(GND_K).filter(x=>by[x]).map(x=>`<optgroup label="${GND_T(...GND_K[x])}">${by[x].slice(0,24).map(([e,i])=>`<option value="${i}" ${i==cur?'selected':''}>${gndD(e.day)} · ${esc(e.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
   <label class="gdf">${GND_T('Or on a date of your own (announced on Bloom Social)','หรือเลือกวันเอง (เปิดตัวทาง Bloom Social)')}<input type="date" min="${thDateStr(S.day+1)}" value="${R.deb&&!R.deb.src?thDateStr(R.deb.day):''}" onchange="gndSet('${k}',this.value,'d')"></label>
   <p class="st">${GND_T('Until then these members have no fans and no Bloom Social account, and do not take part in public work. They keep training.','ก่อนถึงวันนั้นรุ่นนี้จะไม่มีแฟนคลับ ไม่มีบัญชี Bloom Social และไม่รับงานที่ออกสู่สาธารณะ แต่ยังฝึกซ้อมได้ตามปกติ')}</p>`);
  h+=X(GND_T('Debut costume (from the audition)','ชุดเปิดตัว (ชุดที่เลือกตอนออดิชัน)'),`<div class="gdart">${gndArt(R,N.map(m=>m.id))}</div>${R.cz?'':`<p class="st">${GND_T('No costume was chosen at the audition, so they wear their default outfits.','ตอนออดิชันไม่ได้เลือกชุดไว้ จึงใส่ชุดเริ่มต้นของแต่ละคน')}</p>`}<button class="b s" onclick="gndCzNow('${k}')">${GND_T('Use the costume set on the Audition page now','ใช้ชุดที่ตั้งไว้ในหน้าออดิชันตอนนี้')}</button>`)}
 else if(R&&R.done)h+=X(GND_T('Debut','เปิดตัว'),`<p>${gndD(R.done.day)} · ${esc(gndPlace(R.done))} <button class="b s" onclick="gndShow('${k}')">${GND_T('See the debut','ดูภาพเปิดตัว')}</button></p>`);
 if(tr&&thKeysAll().some(K=>K.gid==gid&&K.kind!='tr')){const v=R?R.thd:null,md=typeof v=='number'?'date':v=='no'?'no':'any';h+=X(GND_T('Theater: standing in for main members','เธียเตอร์: ขึ้นแทนเมมเบอร์หลัก'),`<div class="row"><select onchange="gndThd(${gid},${n},this.value)"><option value="any" ${md=='any'?'selected':''}>${hid?GND_T('From the debut on','ได้ตั้งแต่วันเปิดตัว'):GND_T('Allowed now','ขึ้นแทนได้เลย')}</option><option value="date" ${md=='date'?'selected':''}>${GND_T('From a date','ได้ตั้งแต่วันที่…')}</option><option value="no" ${md=='no'?'selected':''}>${GND_T('Not allowed yet','ยังไม่ให้ขึ้นแทน')}</option></select>${md=='date'?`<input type="date" value="${thDateStr(v)}" min="${thDateStr(S.day)}" onchange="gndThd(${gid},${n},this.value)">`:''}</div>`)}
 h+=X(GND_T('Generation Songs','เพลงรุ่น'),`${SG.length?`<ul class="pfl">${SG.map((o,i)=>`<li><b>${esc(o.title)}</b>${i?'':` <span class="tag rrUR">${GND_T('Debut song','เพลงเดบิวต์')}</span>`} <span class="st">· ${esc(tnvTr(String(o.rel)))}${o.relDay!=null?' · '+gndD(o.relDay):''}</span></li>`).join('')}</ul>`:`<p class="st">${GND_T('None yet. The first released one becomes the debut song.','ยังไม่มี เพลงรุ่นเพลงแรกที่วางขายจะเป็นเพลงเดบิวต์')}</p>`}${soon.length?`<p>${GND_T('In production: ','กำลังทำ: ')}${soon.map(o=>`<b>${esc(o.title)}</b>`).join(', ')}</p>`:''}
  <p class="st">${GND_T('To make one: open a song in Single or Album Production, then set Participation to Generation Song.','วิธีทำ: เปิดเพลงในหน้าผลิตซิงเกิลหรืออัลบั้ม แล้วตั้ง “การเข้าร่วม” เป็น เพลงรุ่น')}</p>${MK.length?`<label class="gdf">${GND_T('Count an earlier song sung only by this generation','ให้เพลงเก่าที่รุ่นนี้ร้องกันเองนับเป็นเพลงรุ่น')}<select onchange="if(this.value)gndMark(${gid},${n},this.value)"><option value="">${GND_T('Choose a song…','เลือกเพลง…')}</option>${MK.map(o=>`<option value="${esc(o.id)}">${esc(o.title)}</option>`).join('')}</select></label>`:''}`);
 if(bk!=null)h+=X(GND_T('Plan a debut for this generation','จัดวันเปิดตัวให้รุ่นนี้'),bk?`<p class="st">${bk}</p>`:`<button class="b s" onclick="gndBack(${gid},${n})">${GND_T('Not debuted yet: choose a debut date','ยังไม่เปิดตัว ขอกำหนดวันเปิดตัว')}</button>`);
 return`<section class="c gdc" data-notr><div class="row"><h3>${esc(g.name)} · ${gndNm(n)}</h3>${st}<span class="st">${M.length} ${GND_T('members','คน')}</span></div><div class="gdfs">${M.map(m=>`<button onclick="${prof(m.id)}">${ptc(m,44)}<small>${esc((m.stage||m.name).split(' ')[0])}</small></button>`).join('')}</div>${h}</section>`}
V.gens=function(){const gid=gsAg(),L=gndGens(gid).sort((a,b)=>(gndNew(gid,b).length?1:0)-(gndNew(gid,a).length?1:0)||b-a);return`<h2 class="ht">${GND_T('Generations','รุ่น')}</h2>${L.length?L.map(n=>gndCard(gid,n)).join(''):`<div class="c">${emptyBox(GND_T('No members yet.','ยังไม่มีเมมเบอร์'))}</div>`}`};
{const s=SECS.find(x=>x.k=='members');if(s&&!s.v.some(x=>x[0]=='gens'))s.v.splice(1,0,['gens','Generations'])}
Object.assign(I18N_TH,{Generations:'รุ่น','Generation Song':'เพลงรุ่น','No generation has members who can sing it yet.':'ยังไม่มีรุ่นที่มีเมมเบอร์ร้องเพลงนี้ได้'});

// ---- the debut -----------------------------------------------------------------------------------------------------------------------------
function gndReveal(R,day,src){const L=gndNew(R.gid,R.n);if(!L.length){R.deb=null;return}
 const TH0=src?null:gndTh(R),D=R.deb||{},k=(src||D.src||{}).k,name=src?src.name:D.name||'',w=k&&GND_K[k]?GND_K[k][2]:4;R.done={day,name,k:k||null,ids:L.map(m=>m.id)};if(TH0&&R.done.k=='th'){const B=tbB(R.gid);R.done.th={...TH0,...(B?{l:B.lay}:{})}}R.deb=null;
 L.forEach(m=>{m.status='trainee';m.stSince=day;m.fans=0;if(S.fb)S.fb.mf[m.id]=0;hev(m,{t:'gdebut',gid:R.gid,n:R.n,name,day})});R.fresh=w;return L}
function gndAfter(R){const w=R.fresh;delete R.fresh;if(!w)return;const L=R.done.ids.map(get).filter(Boolean),o=FBORG;FBORG='Member debut';try{L.forEach(m=>gainPop(m,w*(.7+Math.random()*.6)));fbSync()}finally{FBORG=o}
 L.forEach(m=>{try{if(!bsDeb(m))return;const p=bsPost(m,{cat:'ann',act:GND_T('Debut','เปิดตัว')});if(p)p.tx=GND_T(`Nice to meet you! I'm ${m.stage||m.name}, ${gndNm(R.n)}. Please support us!`,`สวัสดี${mGd(m)=='m'?'ครับ':'ค่ะ'} ${m.stage||m.name} ${gndNm(R.n)} ฝากตัวด้วยนะ${mGd(m)=='m'?'ครับ':'คะ'}`)}catch(e){console.error('gen post',e)}});
 MAF_Q.push({s:S,day:S.day,m:{t:'html',h:gndShowHtml(R)}})}
const gndShowHtml=R=>`<div data-notr class="gdshow"><h2 class="ht">${GND_T(`${gndNm(R.n)} debut`,`เปิดตัว${gndNm(R.n)}`)}</h2><p class="st">${esc((grp(R.gid)||{}).name||'')} · ${gndD(R.done.day)} · ${esc(gndPlace(R.done))}</p><div class="gdart">${gndArt(R,R.done.ids)}</div><div class="gdfs">${R.done.ids.map(gndRM).filter(Boolean).map(m=>`<span>${ptc(m,44)}<small>${esc((m.stage||m.name).split(' ')[0])}</small></span>`).join('')}</div></div>`;
function gndShow(k){const R=(S.gens||{})[k];if(!R||!R.done)return;ui.mod={t:'html',h:gndShowHtml(R)};render()}
function gndDay(){const T=S.day+1,out=[];Object.values(S.gens||{}).forEach(R=>{if(!R||!gndNew(R.gid,R.n).length)return;
 if(!R.deb){if(S.day>R.d0&&(S.day-R.d0)%14==0)toast(GND_T(`${gndNm(R.n)} still has no debut date.`,`${gndNm(R.n)} ยังไม่ได้กำหนดวันเปิดตัว`));return}
 if(R.deb.src){const e=gndEvents(R.gid).find(e=>gndSame(e,R.deb.src));if(!e){R.deb.src=null;toast(GND_T(`“${R.deb.name}” is off. ${gndNm(R.n)} still debuts on ${gndD(R.deb.day)}, on Bloom Social.`,`“${R.deb.name}” ไม่มีแล้ว ${gndNm(R.n)} ยังเปิดตัววันที่ ${gndD(R.deb.day)} ทาง Bloom Social`));R.deb.name=''}
  else if(e.day!=R.deb.day){R.deb.day=e.day;toast(GND_T(`${gndNm(R.n)} now debuts on ${gndD(e.day)}, with the event.`,`วันเปิดตัว${gndNm(R.n)}เลื่อนตามงานเป็น ${gndD(e.day)}`))}}
 if(R.deb.day<=T){gndReveal(R,T);out.push(R)}});return out}
{const f=tick;tick=function(){if(!S||!S.gens||typeof GS_SCOPED!='undefined'&&GS_SCOPED)return f.apply(this,arguments);try{gndDay()}catch(e){console.error('gen day',e)}const r=f.apply(this,arguments);try{Object.values(S.gens).forEach(R=>{if(R&&R.fresh)gndAfter(R)})}catch(e){console.error('gen debut',e)}return r}}
// a release with an unannounced member in it is her generation's debut (e.g. the debut date was moved after the lineup was set)
{const f=doRelease;doRelease=function(){let H=[];try{const p=S.pj;if(p&&p.status=='producing'&&S.gens){const ids=new Set(usedSongs(p).flatMap(i=>((S.songs[i]||{}).slots||[])));H=[...new Set([...ids].map(get).filter(gndHid).map(gndOf).filter(Boolean))];H.forEach(R=>gndReveal(R,S.day,{k:'rel',name:p.title}))}}catch(e){console.error('gen',e)}const r=f.apply(this,arguments);try{H.forEach(gndAfter)}catch(e){console.error('gen',e)}return r}}
{const f=evText;evText=function(e){if(e&&e.t=='gdebut')return esc(GND_T(`Debuted with ${gndNm(e.n)}${e.name?' at '+e.name:''}`,`เปิดตัวพร้อม${gndNm(e.n)}${e.name?' ที่ '+e.name:''}`));return f.apply(this,arguments)}}

// ---- theater: from which date a generation may stand in ---------------------------------------------------------------------------------------
{const f=thWhy;thWhy=function(m,x){const r=f.apply(this,arguments);if(r||!m||!x||m.status!='trainee'||!S.gens)return r;try{const R=gndOf(m);if(!R||R.thd==null)return r;const K=thK(x.k);if(!K||K.kind=='tr'||thPool(x.k).some(z=>z.id==m.id))return r;if(R.thd=='no')return GND_T('Generation not allowed to stand in yet','รุ่นนี้ยังไม่ให้ขึ้นแทน');if(x.day<R.thd)return GND_T(`Can stand in from ${jd(R.thd)}`,`ขึ้นแทนได้ตั้งแต่ ${gndD(R.thd)}`)}catch(e){}return r}}

// ---- calendars, profile, member cards ------------------------------------------------------------------------------------------------------------
const gndCal=()=>Object.values(S.gens||{}).filter(R=>R&&R.gid==gsAg()&&R.deb).map(R=>({id:'gd'+gndKey(R.gid,R.n),type:'gdeb',day:R.deb.day,title:GND_T(`${gndNm(R.n)} debut`,`เปิดตัว${gndNm(R.n)}`),done:false}));
{const f=calHtml;calHtml=function(){const A=S&&S.gens?gndCal():[];if(!A.length)return f.apply(this,arguments);const c=S.cal;S.cal=[...(c||[]),...A];try{return f.apply(this,arguments)}finally{S.cal=c}}}
{const f=gcalEvents;gcalEvents=function(a,b){const M=f.apply(this,arguments);try{gndCal().forEach(e=>{if(e.day>=a&&e.day<=b)(M[e.day]=M[e.day]||[]).push({t:e.title,c:'ev'})})}catch(e){}return M}}
{const f=profHtml;profHtml=function(m,cand){let h=f.apply(this,arguments);try{if(cand||!m||m.group==null)return h;const gid=gsGid(m),n=gndGen(m,gid),R=gndRec(gid,n),s=gndSongs(gid,n)[0],D=R&&R.done&&R.done.ids.includes(m.id)?R.done:null;if(!gndHid(m)&&!s&&!D)return h;
 h+=`<div class="c" data-notr><h3>${gndNm(n)}</h3>${gndHid(m)?`<p>${R&&R.deb?GND_T('Debuts ','เปิดตัว ')+gndD(R.deb.day)+' · '+esc(gndPlace(R.deb)):GND_T('Not debuted yet','ยังไม่เปิดตัว')}</p>`:D?`<p>${GND_T('Debut','เปิดตัว')}: ${gndD(D.day)} · ${esc(gndPlace(D))}</p>`:''}${s?`<p>${GND_T('Debut song','เพลงเดบิวต์')}: <b>${esc(s.title)}</b>${s.relDay!=null?' · '+gndD(s.relDay):''}</p>`:''}</div>`}catch(e){console.error(e)}return h}}
{const f=mcard;mcard=function(m){const h=f.apply(this,arguments);return gndHid(m)?h.replace(/<\/div>\s*$/,`<span class="tag warn gdtag" data-notr>${GND_T('Not debuted','ยังไม่เปิดตัว')}</span></div>`):h}}
{const f=V.audition;V.audition=function(){const h=f.apply(this,arguments);try{const n=S.members.filter(gndHid).length;return n?h+`<div class="c row" data-notr><span>${GND_T(`${n} recruits have not debuted yet.`,`มีสมาชิกใหม่ ${n} คนที่ยังไม่เปิดตัว`)}</span><button class="b s" onclick="goView('gens')">${GND_T('Generations','ไปหน้ารุ่น')}</button></div>`:h}catch(e){return h}}}
