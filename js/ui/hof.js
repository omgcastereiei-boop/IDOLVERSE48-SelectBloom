// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Hall of Fame (Center / Senbatsu)
//  · Records are read live from every group's released singles (S.singles of each group context + its S.songs):
//    nothing is copied into a second database, so an edited formation or release recalculates on the next view.
//  · Releasing group = the group whose single it is (its context), never the member's own group.
//  · One record per member per song (dedup key rid|song|member). Albums, concerts, theater, revivals never count.
//  · Original audition (m.oa = {gid,gname,gen,src}) is fixed once and never rewritten: taken from the recruitment
//    event, or — for members who never changed group — their group/generation; a member who transferred without a
//    recorded origin stays "unknown" until the player sets it (no guessing).
// =====================================================================================
const hfT=(en,th)=>UIP.lang=='th'?th:en;
const hfS=()=>{S.hof=S.hof||{};if(S.hof.sp==null)S.hof.sp=true;return S.hof};
const hfMem=id=>(typeof hxAny=='function'?hxAny(id):get(id))||null;
// ---- original audition ---------------------------------------------------------------------------------------------
function hfOAcalc(m){const ev=(m.mh||[]).filter(e=>e&&e.t);const j=ev.find(e=>e.t=='group_join'&&e.gid!=null);
 if(j)return{gid:j.gid,gname:j.gname||'',gen:j.gen!=null?+j.gen:m.gen,src:'recruit'};
 const tr=ev.find(e=>(e.t=='group_transfer'||e.t=='transfer')&&e.fromGid!=null),th=(m.trh||[]).find(t=>t&&t.from!=null);
 if(tr)return{gid:tr.fromGid,gname:tr.fromName||'',gen:m.gen,src:'transfer'};if(th)return{gid:th.from,gname:'',gen:m.gen,src:'transfer'};
 const moved=ev.some(e=>e.t=='group_transfer'||e.t=='transfer')||(m.trh||[]).length;
 if(!moved&&m.group!=null)return{gid:m.group,gname:(grp(m.group)||{}).name||'',gen:m.gen||1,src:'current'};return null}
function hfOA(m){if(!m)return null;if(m.oa&&m.oa.gid!=null)return m.oa;const o=hfOAcalc(m);if(o){m.oa=o}return o}
function hfOAAll(){[...(S.members||[]),...(S.alumni||[])].forEach(m=>{try{hfOA(m)}catch(e){}})}
const hfOAName=o=>o?(((grp(o.gid)||{}).name)||o.gname||'?')+' '+(UIP.lang=='th'?'รุ่นที่ '+o.gen:ord(o.gen)+' Gen'):hfT('Origin not recorded','ไม่มีข้อมูลรุ่นออดิชั่น');
const hfOAKey=o=>o?o.gid+':'+o.gen:'?';
function hfOASet(id){const m=hfMem(id),g=+document.getElementById('hfoag').value,n=+document.getElementById('hfoan').value;if(!m||!grp(g)||!(n>=1))return toast(hfT('Choose a group and a generation.','เลือกวงและรุ่น'),'err');
 m.oa={gid:g,gname:grp(g).name,gen:n,src:'set'};toast(hfT('Original audition saved.','บันทึกรุ่นออดิชั่นแล้ว'));render()}
// ---- record index --------------------------------------------------------------------------------------------------
function hfSongLine(o){if(!o)return[];if(o.fm&&Array.isArray(o.fm.sl)&&o.fm.sl.some(s=>s&&s.m))return o.fm.sl.filter(s=>s&&s.m).map(s=>({m:s.m,c:!!s.c,pos:s.n,row:s.r}));
 const C=(o.centers&&o.centers.length?o.centers:[o.center]).filter(x=>x!=null);return(o.slots||[]).filter(x=>x!=null).map((m,i)=>({m,c:C.includes(m),pos:i+1}))}
function hfIndex(){const sp=hfS().sp,R=[],seen=new Set(),G=(S.groups&&S.groups.length?S.groups:[{id:null,name:''}]);
 G.forEach(g=>{const SG=(g.id==null?S.singles:gsCtx(g.id,'singles'))||[],SO=(g.id==null?S.songs:gsCtx(g.id,'songs'))||{};
  SG.forEach(x=>{if(!x||(!sp&&x.sp))return;const ids=[x.mainId,...new Set((x.types||[]).flatMap(t=>t.songs||[]))].filter((v,i,A)=>v&&A.indexOf(v)==i);
   ids.forEach(sid=>{const o=SO[sid];if(!o||(x.reu||[]).includes(sid))return;const L=hfSongLine(o),main=sid==x.mainId,nc=L.filter(s=>s.c).length,under=!main&&/under/i.test(o.sname||'');
    L.forEach(s=>{const k=x.rid+'|'+sid+'|'+s.m;if(seen.has(k))return;seen.add(k);
     R.push({gid:g.id,rid:x.rid,num:x.num,sp:!!x.sp,rel:x.title,day:x.relDay??x.day,sid,song:o.title||'',main,under,mid:s.m,c:s.c,nc,pos:s.pos,row:s.row,size:L.length})})})})});
 return R}
// ---- aggregation ---------------------------------------------------------------------------------------------------
function hfRank(kind,gid,f){const R=hfIndex().filter(r=>gid=='all'||r.gid==gid),A={};
 R.forEach(r=>{const a=A[r.mid]=A[r.mid]||{mid:r.mid,tot:0,main:0,coup:0,sen:0,cen:0,und:0,last:0};
  if(kind=='center'){if(!r.c)return;if(f=='main'&&!r.main||f=='coup'&&r.main)return;a.tot++;r.main?a.main++:a.coup++;a.last=Math.max(a.last,r.day||0)}
  else{if(r.main){a.sen++;if(r.c)a.cen++;a.tot=a.sen;a.last=Math.max(a.last,r.day||0)}else if(r.under)a.und++}});
 return Object.values(A).filter(a=>a.tot>0)}
// ---- UI ------------------------------------------------------------------------------------------------------------
const HFU=()=>ui.hof=ui.hof||{k:'center',g:'all',f:'all',mid:null,sort:'rank',og:'all'};
const HF_CT=n=>n<=1?hfT('Solo Center','เซ็นเตอร์เดี่ยว'):n==2?hfT('Double Center','ดับเบิลเซ็นเตอร์'):hfT('Multiple Center','มัลติเซ็นเตอร์')+' ('+n+')';
const hfSingleLab=r=>r.sp?hfT('Special Single','ซิงเกิลพิเศษ'):r.num?(UIP.lang=='th'?'ซิงเกิลที่ '+r.num:ord(r.num)+' Single'):hfT('Single','ซิงเกิล');
const hfGName=gid=>gid==null?'':((grp(gid)||{}).name||'?');
function hfSet(k,v){const U=HFU();U[k]=v;if(k!='mid')U.mid=null;render();try{window.scrollTo(0,0)}catch(e){}}
function hfMedal(i){return i<3?`<span class="hfmd m${i}">${i+1}</span>`:`<span class="hfmd">${i+1}</span>`}
function hfList(){const U=HFU(),L0=hfRank(U.k,U.g,U.f);hfOAAll();
 let L=L0.filter(a=>U.og=='all'||hfOAKey(hfOA(hfMem(a.mid)))==U.og);
 const by={rank:(a,b)=>b.tot-a.tot||(U.k=='center'?b.main-a.main:b.cen-a.cen)||a.last-b.last,name:(a,b)=>String((hfMem(a.mid)||{}).name).localeCompare((hfMem(b.mid)||{}).name),
  og:(a,b)=>{const x=hfOA(hfMem(a.mid)),y=hfOA(hfMem(b.mid));return(x?0:1)-(y?0:1)||(x&&y?(hfGName(x.gid).localeCompare(hfGName(y.gid))||x.gen-y.gen):0)||b.tot-a.tot}};
 const ranked=L0.slice().sort(by.rank),rk=new Map();let prev=null,pr=0;ranked.forEach((a,i)=>{const key=a.tot+'|'+(U.k=='center'?a.main:a.cen);if(key!==prev){pr=i;prev=key}rk.set(a.mid,pr)});
 L.sort(ageS(U.sort,a=>hfMem(a.mid))||by[U.sort]||by.rank);
 const ogs=[...new Map(L0.map(a=>{const o=hfOA(hfMem(a.mid));return[hfOAKey(o),hfOAName(o)]})).entries()].sort((a,b)=>a[1].localeCompare(b[1]));
 const top=U.sort=='rank'&&U.og=='all'?L.slice(0,3):[],rest=U.sort=='rank'&&U.og=='all'?L.slice(3):L;
 const card=(a,i)=>{const m=hfMem(a.mid);if(!m)return'';const o=hfOA(m),r=rk.get(a.mid);
  return`<button class="hfrow ${r<3?'t'+r:''}" onclick="hfSet('mid',${a.mid})">${hfMedal(r)}<span class="hfpt">${ptc(m,52)}</span><span class="hfnm"><b>${esc(m.name)}</b><small>${U.sort.startsWith('age')?ageTag(m)+' · ':''}${esc(hfOAName(o))}</small></span>
  <span class="hfnum"><b>${a.tot}</b><small>${U.k=='center'?hfT('Centers','เซ็นเตอร์'):hfT('Senbatsu','เซ็มบัตสึ')}</small></span>
  <span class="hfsub">${U.k=='center'?`<i>${hfT('Main','เพลงหลัก')} <b>${a.main}</b></i><i>${hfT('Coupling','เพลงรอง')} <b>${a.coup}</b></i>`:`<i>${hfT('Center','เซ็นเตอร์')} <b>${a.cen}</b></i><i>${hfT('Under','อันเดอร์')} <b>${a.und}</b></i>`}</span></button>`};
 const pod=top.length?`<div class="hfpod">${[1,0,2].filter(i=>top[i]).map(i=>{const a=top[i],m=hfMem(a.mid),r=rk.get(a.mid);return m?`<button class="hfpc p${r}" onclick="hfSet('mid',${a.mid})"><span class="hfcrown">${hfMedal(r)}</span><div class="hfpf">${hfFig(m,r)}</div><b>${esc(m.name)}</b><small>${esc(hfOAName(hfOA(m)))}</small><em>${a.tot} <small>${U.k=='center'?hfT('centers','ครั้ง'):hfT('selections','ครั้ง')}</small></em></button>`:''}).join('')}</div>`:'';
 return`<div class="hftools"><label>${hfT('Sort','เรียง')} <select onchange="hfSet('sort',this.value)">${[['rank',hfT('Ranking','อันดับ')],['name',hfT('Name','ชื่อ')],['og',hfT('Original audition generation','รุ่นออดิชั่นเดิม')],...ageOp()].map(([k,n])=>`<option value="${k}" ${U.sort==k?'selected':''}>${n}</option>`).join('')}</select></label>
  <label>${hfT('Original generation','รุ่นออดิชั่นเดิม')} <select onchange="hfSet('og',this.value)"><option value="all">${hfT('All','ทั้งหมด')}</option>${ogs.map(([k,n])=>`<option value="${esc(k)}" ${U.og==k?'selected':''}>${esc(n)}</option>`).join('')}</select></label><span class="st">${L.length} ${hfT('members','คน')}</span></div>
  ${pod}<div class="hflist">${rest.map(card).join('')||(top.length?'':`<p class="hfempty">${hfT('No records yet for this selection.','ยังไม่มีสถิติในหมวดนี้')}</p>`)}</div>`}
// her profile outfit: the latest single costume, or the player's own profile design (apEff)
function hfFig(m,r){try{const e=apEff(m);return`<svg viewBox="14 -6 72 84" preserveAspectRatio="xMidYMin slice">${figCrop(m,{pose:[2,1,3][r]||0,ex:3,of:e.of,oh:e.oh,ac:e.ac,...(e.cd?{cd:e.cd}:{})},[4,-10,92,110])}</svg>`}catch(e){return ptc(m,90)}}
function hfDetail(){const U=HFU(),m=hfMem(U.mid);if(!m){U.mid=null;return hfList()}const o=hfOA(m),R=hfIndex().filter(r=>r.mid==m.id&&(U.g=='all'||r.gid==U.g)).sort((a,b)=>(a.day||0)-(b.day||0));
 const C=R.filter(r=>r.c&&(U.f=='all'||(U.f=='main')==r.main)),SB=R.filter(r=>r.main),L=U.k=='center'?C:SB;
 const groups=[...new Set(R.filter(r=>U.k=='center'?r.c:r.main).map(r=>r.gid))];
 const setOA=!m.oa||m.oa.gid==null?`<div class="hfoaset"><b>${hfT('Original audition not recorded','ยังไม่มีข้อมูลรุ่นออดิชั่นเดิม')}</b><p class="st">${hfT('This member changed group before origins were recorded, so it is not guessed. Set it once — it will never change afterwards.','สมาชิกคนนี้ย้ายวงก่อนที่ระบบจะบันทึกรุ่นออดิชั่น จึงไม่เดาให้ ตั้งค่าได้ครั้งเดียวและจะไม่เปลี่ยนอีก')}</p><div class="row"><select id="hfoag">${(S.groups||[]).map(g=>`<option value="${g.id}">${esc(g.name)}</option>`).join('')}</select><input id="hfoan" type="number" min="1" value="${m.gen||1}" style="width:70px"><button class="b s p" onclick="hfOASet(${m.id})">${hfT('Save','บันทึก')}</button></div></div>`:'';
 const rows=L.map(r=>`<div class="hfh ${r.main?'mn':'cp'}"><div class="hfhd"><b>${esc(jd(r.day))}</b><small>${esc(hfSingleLab(r))}</small></div><div class="hfhb"><b>${esc(r.song)}</b><small>${esc(r.rel)} · ${esc(hfGName(r.gid))}</small>
  <div class="hftags"><span class="hftg ${r.main?'mn':'cp'}">${r.main?hfT('Main Song','เพลงหลัก'):hfT('Coupling','เพลงรอง')}</span>${U.k=='center'?`<span class="hftg c">${HF_CT(r.nc)}</span>`:`<span class="hftg ${r.c?'c':''}">${r.c?hfT('Center','เซ็นเตอร์'):hfT('Senbatsu Member','สมาชิกเซ็มบัตสึ')}</span><span class="hftg">${hfT('Position','ตำแหน่ง')} ${r.pos||'—'} / ${r.size}</span>`}${r.sp?`<span class="hftg sp">${hfT('Special','พิเศษ')}</span>`:''}</div></div></div>`).join('');
 return`<button class="b s" onclick="hfSet('mid',null)">← ${hfT('Back to ranking','กลับไปหน้าอันดับ')}</button>
 <div class="hfprof"><div class="hfpf big">${hfFig(m,0)}</div><div><div class="hfname">${esc(m.name)}</div><p class="hfog">${esc(hfOAName(o))}${o&&o.src=='set'?' · '+hfT('set by producer','ตั้งโดยโปรดิวเซอร์'):''}</p>
  <div class="hfstat"><span><b>${C.length}</b><small>${hfT('Centers','เซ็นเตอร์')}</small></span><span><b>${C.filter(r=>r.main).length}</b><small>${hfT('Main','เพลงหลัก')}</small></span><span><b>${C.filter(r=>!r.main).length}</b><small>${hfT('Coupling','เพลงรอง')}</small></span><span><b>${SB.length}</b><small>${hfT('Senbatsu','เซ็มบัตสึ')}</small></span></div>
  <p class="st">${hfT('Releasing groups','วงที่ออกซิงเกิล')}: ${groups.map(g=>esc(hfGName(g))).join(', ')||'—'}</p></div></div>${setOA}
 <div class="hfh3">${U.k=='center'?hfT('Center history','ประวัติเซ็นเตอร์'):hfT('Main Song Senbatsu history','ประวัติเซ็มบัตสึเพลงหลัก')}</div><div class="hfhist">${rows||`<p class="hfempty">${hfT('No records for this selection.','ไม่มีสถิติในหมวดนี้')}</p>`}</div>`}
V.hof=function(){const U=HFU(),H=hfS();if(U.g!='all'&&!grp(U.g))U.g='all';
 const tab=(k,v,n)=>`<button class="hftab ${U[k]==v?'on':''}" onclick="hfSet('${k}',${typeof v=='string'?`'${v}'`:v})">${n}</button>`;
 return`<div class="hof"><div class="hfhero"><small>殿堂 · HALL OF FAME</small><h2>${U.k=='center'?hfT('Center Hall of Fame','หอเกียรติยศเซ็นเตอร์'):hfT('Senbatsu Hall of Fame','หอเกียรติยศเซ็มบัตสึ')}</h2>
 <div class="hfkind">${tab('k','center',hfT('Center','เซ็นเตอร์'))}${tab('k','sen',hfT('Senbatsu','เซ็มบัตสึ'))}</div></div>
 <div class="hfbar"><div class="hfseg">${tab('g','all',hfT('Overall','รวมทุกวง'))}${(S.groups||[]).map(g=>tab('g',g.id,esc(g.name))).join('')}</div>
 ${U.k=='center'?`<div class="hfseg f">${tab('f','all',hfT('Overall','ทั้งหมด'))}${tab('f','main',hfT('Main Songs','เพลงหลัก'))}${tab('f','coup',hfT('Coupling Songs','เพลงรอง'))}</div>`:`<p class="st">${hfT(`Main Song Senbatsu only — coupling and ${esc(ugN())} lineups never count as Senbatsu.`,`นับเฉพาะเซ็มบัตสึเพลงหลัก เพลงรองและ ${esc(ugN())} ไม่นับเป็นเซ็มบัตสึ`)}</p>`}
 <label class="hfsp"><input type="checkbox" ${H.sp?'checked':''} onchange="hfS().sp=this.checked;render()"> ${hfT('Include Special Singles in Center & Senbatsu statistics','นับซิงเกิลพิเศษในสถิติเซ็นเตอร์และเซ็มบัตสึ')}</label></div>
 ${U.mid!=null?hfDetail():hfList()}</div>`};
try{const C=SECS.find(s=>s.k=='charts');if(C&&!C.v.some(x=>x[0]=='hof'))C.v.push(['hof','Hall of Fame']);SUBLOC.hof='Broadcast Studio · Hall of Fame';SC_VIEW.hof='charts'}catch(e){}
try{Object.assign(I18N_TH,{'Hall of Fame':'หอเกียรติยศ'})}catch(e){}
// origins are fixed as early as possible: on recruitment, before a transfer, and every day
{const f=recruitSel;recruitSel=function(){const r=f.apply(this,arguments);hfOAAll();return r}}
{const f=transferGroup;transferGroup=function(mid){try{hfOA(get(mid))}catch(e){}return f.apply(this,arguments)}}
{const f=tick;tick=function(){try{hfOAAll()}catch(e){}return f.apply(this,arguments)}}
(function(){const css=`
.hof{max-width:980px;margin:0 auto;background:#fcf8fc;border-radius:24px;padding:10px 10px 18px;box-shadow:0 4px 20px #4a2a5a1a}
.hfhero{position:relative;border-radius:22px;padding:22px 18px 16px;color:#fff;background:radial-gradient(120% 140% at 85% -20%,#f8d9a0 0,#d9a548 22%,#7a4a8c 55%,#2a1838 100%);box-shadow:0 8px 24px #4a2a5a33;overflow:hidden}
.hfhero:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(115deg,#fff0 0 22px,#ffffff10 22px 24px);pointer-events:none}
.hfhero small{letter-spacing:3px;font-size:11px;opacity:.85}.hfhero h2{margin:4px 0 12px;font-size:24px;text-shadow:0 2px 8px #0005;color:#fff}
.hfkind{display:flex;gap:6px;position:relative;z-index:1}.hfkind .hftab{background:#ffffff26;color:#fff;border-color:#ffffff55}.hfkind .hftab.on{background:#fff;color:#5a2a6a}
.hftab{border:1px solid #e6d6ea;background:#fff;color:#6a5a78;border-radius:999px;padding:7px 14px;font-weight:700;font-size:13px;cursor:pointer;white-space:nowrap}
.hfbar{display:flex;flex-direction:column;gap:8px;margin:12px 0}.hfseg{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.hfseg::-webkit-scrollbar{display:none}
.hfseg .hftab.on{background:#3a2448;color:#fff;border-color:#3a2448}.hfseg.f .hftab.on{background:linear-gradient(90deg,#d9a548,#c07a2a);border-color:#c07a2a}
.hfsp{display:flex;gap:8px;align-items:center;font-size:13px;background:#fff8ea;border:1px solid #f0dcae;border-radius:12px;padding:8px 10px}
.hftools{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:4px 0 12px;font-size:13px}.hftools select{max-width:200px}
.hfpod{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:8px;align-items:end;margin-bottom:14px}
.hfpc{border:0;border-radius:18px;padding:8px 6px 10px;background:linear-gradient(180deg,#fff,#f6eef8);box-shadow:0 4px 14px #7a4a8c22;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;position:relative;min-width:0}
.hfpc.p0{background:linear-gradient(180deg,#fff6dc,#f3d58c);box-shadow:0 6px 20px #d9a54866}.hfpc.p1{background:linear-gradient(180deg,#f7f7fb,#d9dbe6)}.hfpc.p2{background:linear-gradient(180deg,#fdf0e6,#e6b48f)}
.hfpc b{font-size:13px;text-align:center;line-height:1.2;overflow-wrap:anywhere}.hfpc small{font-size:10.5px;color:#7a6a88;text-align:center}.hfpc em{font-style:normal;font-weight:800;font-size:20px;color:#5a2a6a}.hfpc em small{font-size:11px}
.hfpf{width:100%;aspect-ratio:1/1.05;overflow:hidden;border-radius:14px}.hfpf svg{width:100%;height:100%;display:block}.hfpc.p0 .hfpf{aspect-ratio:1/1.2}
.hfcrown{position:absolute;top:6px;left:6px;z-index:1}
.hfmd{display:inline-grid;place-items:center;min-width:30px;height:30px;border-radius:50%;background:#efe6f2;color:#6a5a78;font-weight:800;font-size:13px;flex:none}
.hfmd.m0{background:linear-gradient(135deg,#ffe9a8,#d9a548);color:#5a3a08;box-shadow:0 0 0 2px #fff,0 2px 6px #d9a54888}.hfmd.m1{background:linear-gradient(135deg,#fff,#b9bccb);color:#3a3a4a;box-shadow:0 0 0 2px #fff}.hfmd.m2{background:linear-gradient(135deg,#ffd9bf,#c47a4a);color:#4a2208;box-shadow:0 0 0 2px #fff}
.hflist{display:flex;flex-direction:column;gap:8px}
.hfrow{display:grid;grid-template-columns:auto auto 1fr auto;grid-template-areas:"md pt nm num" "md pt sub sub";gap:2px 10px;align-items:center;border:0;background:#fff;border-radius:16px;padding:8px 12px;box-shadow:0 2px 10px #7a4a8c14;cursor:pointer;text-align:left}
.hfrow .hfmd{grid-area:md}.hfpt{grid-area:pt;width:52px;height:52px;border-radius:50%;overflow:hidden;display:block;background:#f3eaf5}.hfpt>*{width:100%!important;height:100%!important}
.hfnm{grid-area:nm;min-width:0;display:flex;flex-direction:column}.hfnm b{font-size:14.5px}.hfnm small{color:#9a7a3a;font-size:12px;font-weight:600}
.hfnum{grid-area:num;text-align:right;display:flex;flex-direction:column}.hfnum b{font-size:22px;color:#5a2a6a;line-height:1}.hfnum small{font-size:11px;color:#8a7a98}
.hfsub{grid-area:sub;display:flex;gap:12px;font-size:12px;color:#7a6a88}.hfsub i{font-style:normal}.hfsub b{color:#3a2448}
.hfrow.t0{background:linear-gradient(90deg,#fff8e4,#fff)}
.hfempty{text-align:center;color:#a497ae;padding:30px}
.hfprof{display:flex;gap:14px;align-items:center;background:#fff;border-radius:18px;padding:12px;margin:10px 0;box-shadow:0 2px 12px #7a4a8c18}
.hfpf.big{width:120px;flex:none;aspect-ratio:1/1.15;background:linear-gradient(180deg,#fff6dc,#ecd2f0)}.hfname{font-size:19px;font-weight:800;color:#3a2448}.hfog{margin:2px 0 8px;color:#9a7a3a;font-weight:700}
.hfstat{display:flex;gap:6px;flex-wrap:wrap}.hfstat span{background:#f7f0f9;border-radius:10px;padding:5px 10px;text-align:center}.hfstat b{display:block;font-size:17px;color:#5a2a6a}.hfstat small{font-size:11px;color:#8a7a98}
.hfoaset{background:#fff8ea;border:1px solid #f0dcae;border-radius:14px;padding:10px;margin-bottom:10px}
.hfh3{margin:16px 0 8px;font-weight:800;font-size:15px;color:#5a2a6a}.hfhist{display:flex;flex-direction:column;gap:8px;border-left:3px solid #e8d6ee;padding-left:12px}
.hfh{display:flex;gap:12px;background:#fff;border-radius:14px;padding:10px 12px;box-shadow:0 1px 8px #7a4a8c12;position:relative}.hfh:before{content:'';position:absolute;left:-19px;top:16px;width:11px;height:11px;border-radius:50%;background:#c69cff;border:2px solid #fff}.hfh.mn:before{background:#d9a548}
.hfhd{width:92px;flex:none;display:flex;flex-direction:column}.hfhd b{font-size:12.5px}.hfhd small{font-size:11.5px;color:#8a7a98}
.hfhb{min-width:0;display:flex;flex-direction:column;gap:2px}.hfhb small{color:#8a7a98;font-size:12px}
.hftags{display:flex;flex-wrap:wrap;gap:4px;margin-top:3px}.hftg{font-size:11px;padding:2px 8px;border-radius:999px;background:#f1eaf4;color:#5a4a68;font-weight:600}.hftg.mn{background:#fff0cc;color:#8a5a08}.hftg.cp{background:#e6efff;color:#2a4a8a}.hftg.c{background:#ffe3ee;color:#b02a5a}.hftg.sp{background:#efe2ff;color:#6a3ab0}
@media(min-width:760px){.hfrow{grid-template-columns:auto auto 1fr auto auto;grid-template-areas:"md pt nm sub num"}.hfsub{justify-content:flex-end;min-width:200px}.hfpod{max-width:640px;margin-left:auto;margin-right:auto}}
`;const st=document.createElement('style');st.id='hof-css';st.textContent=css;document.head.appendChild(st)})();
