// =====================================================================================
//  Member profile: history editing mode (edit, delete and restore the records shown in a profile)
//  · An edit is kept on the record itself: o.px={f:{field:value},d:1 when deleted}; m.hxo holds it for lists that are
//    worked out from other data (units, Janken, BLOOM). The original values stay, so everything can be restored.
//  · The profile is drawn from a view with the edits applied (heView). Game results themselves are not rewritten:
//    election result pages, release lineups, votes, fans and money stay as they were.
// =====================================================================================
const HE_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
let HE_ON=0;
const heAp=o=>o&&o.px&&o.px.f?{...o,...o.px.f}:o,heL=L=>L.filter(o=>!(o&&o.px&&o.px.d)).map(heAp);
const heTxt=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.trim()};
const heGeMap=m=>{const M=new Map();(m.mh||[]).forEach(e=>{if(e&&e.t=='ge')M.set(e.eid,e.px||null)});return M};
function heGeRec(m){const M=heGeMap(m);return m.geRec.map(r=>{const p=M.has(r.eid)?M.get(r.eid):r.px;if(!p)return r;if(p.d)return null;const f=p.f||{},o={...r};if(f.ename!=null||f.name!=null)o.name=f.ename??f.name;if(f.rank!=null){o.rank=f.rank||null;o.top=0;o.change=null}return o}).filter(Boolean)}
function heView(m,fn){if(!m||HE_ON||!m.hxe)return fn();const back=[],put=(o,k,v)=>{const a=o[k];back.push(()=>{o[k]=a});o[k]=v};HE_ON=1;
 try{if(Array.isArray(m.geRec))put(m,'geRec',heGeRec(m));
  if(Array.isArray(m.mh))put(m,'mh',heL(m.mh).map(e=>e.t=='ge'&&e.px&&e.px.f&&e.px.f.rank!=null?{...e,rank:e.rank||null,gname:''}:e));
  ['hist','bdh','ssvRec'].forEach(k=>{if(Array.isArray(m[k]))put(m,k,heL(m[k]))});
  if(m.ct&&Array.isArray(m.ct.hist))put(m.ct,'hist',heL(m.ct.hist));if(m.act&&Array.isArray(m.act.works))put(m.act,'works',heL(m.act.works));
  if(Array.isArray(S.capH))put(S,'capH',heL(S.capH));const X=m.hxo||{};
  if(S.jk&&Array.isArray(S.jk.list))put(S.jk,'list',S.jk.list.filter(e=>!(X['jk:'+e.id]||{}).d).map(e=>{const q=X['jk:'+e.id];return q&&q.f?{...e,...q.f}:e}));
  if(S.bloom&&S.bloom.seasons)put(S.bloom,'seasons',Object.fromEntries(Object.entries(S.bloom.seasons).filter(([k])=>!(X['bl:'+k]||{}).d)));
  return fn()}finally{back.reverse().forEach(f=>f());HE_ON=0}}
const heUk=(g,z)=>'u:'+(g.n||g.h)+'|'+z.t;
{const f=f10Units;f10Units=function(m){const U=f.apply(this,arguments);if(!HE_ON||!m.hxo)return U;const g1=L=>L.map(g=>({...g,L:g.L.filter(z=>!(m.hxo[heUk(g,z)]||{}).d).map(z=>{const q=m.hxo[heUk(g,z)];return q&&q.f?{...z,...q.f}:z})})).filter(g=>g.L.length);return{st:g1(U.st),cc:g1(U.cc)}}}
{const own=e=>`<span data-notr>${esc(e.tx)}</span>`,a=pfTeamText,b=evText;pfTeamText=function(e){return e&&e.tx?own(e):a.apply(this,arguments)};evText=function(e){return e&&e.tx?own(e):b.apply(this,arguments)}}
{const f=sbuHistTag;sbuHistTag=function(m,h){const r=f.apply(this,arguments),x=h&&h.px&&h.px.f;return x&&x.center!=null?{cen:!!x.center,tag:x.center?'':(r&&r.tag)||''}:r}}
// ---- the lists -----------------------------------------------------------------------------------------------------------------------
const HE_F={day:['d','Date','วันที่'],tx:['t','Text','ข้อความ'],ename:['t','Election','ชื่อการเลือกตั้ง'],name:['t','Name','ชื่อ'],rank:['n','Rank (0 = unranked)','อันดับ (0 = ไม่ติดอันดับ)'],title:['t','Title','ชื่อเพลง'],center:['c','Center','เซ็นเตอร์'],aw:['t','Award show','ชื่องาน'],cat:['t','Category','สาขา'],yr:['n','Year','ปี'],win:['c','Won','ได้รับรางวัล'],song:['t','Song','เพลง'],cen:['c','Center','เซ็นเตอร์'],won:['c','Selected','ติดเซ็ม'],age:['n','Age','อายุ'],t:['t','Song','เพลง'],end:['d','Until','ถึงวันที่'],from:['d','From','เริ่ม'],to:['d','To','สิ้นสุด'],ch:['t','Character','ชื่อตัวละคร'],rel:['d','Release date','วันออกฉาย']};
function heSecs(m){const out=[],E=(m.mh||[]),D=d=>d==null?'':jd(d),
 sec=(k,en,th,rows)=>{if(rows.length)out.push({k,n:HE_T(en,th),rows})},
 arr=(L,ok,k,F,lab,sub)=>(L||[]).map((o,i)=>({o,i})).filter(({o})=>o&&ok(o)).map(({o,i})=>{const v=heAp(o);return{id:k+':'+i,o,v,F:typeof F=='function'?F(o):F,lab:lab(v,o),sub:sub?sub(v,o):D(v.day)}}),
 der=(key,o,F,lab,sub)=>{const X=(m.hxo||{})[key]||{},v={...o,...(X.f||{})};return{id:'x:'+key,o:{...o,px:X},v,F,lab:lab(v),sub:sub?sub(v):'' }},by=(a,b)=>(a.v.day??0)-(b.v.day??0);
 sec('team','Team History','ประวัติทีม',arr(E,e=>PF_TEAM_EV.has(e.t),'mh',['tx','day'],v=>pfTeamText(v,E,m)).sort(by));
 const ge=new Set(E.filter(e=>e.t=='ge').map(e=>e.eid)),rk=n=>n?geRn(n):HE_T('Unranked','ไม่ติดอันดับ');
 sec('ge','Senbatsu Election','เลือกตั้งเซ็มบัตสึ',[...arr(E,e=>e.t=='ge','mh',['ename','rank','day'],v=>`<span data-notr>${esc(v.ename||'General Election')}</span>`,v=>rk(v.rank)+' · '+D(v.day)),...arr(m.geRec,r=>!ge.has(r.eid),'geRec',['name','rank'],v=>`<span data-notr>${esc(v.name)}</span>`,v=>rk(v.rank))]);
 sec('sen','Songs (Senbatsu)','เพลงที่ร่วมร้อง (เซ็มบัตสึ)',arr(m.hist,()=>true,'hist',['title','center','day'],v=>`<span data-notr>${esc(v.title)}</span>`,(v,o)=>[v.rel&&v.rel!=v.title?`<span data-notr>${esc(v.rel)}</span>`:'',D(v.day),heCen(m,o)?'Center':''].filter(Boolean).join(' · ')).sort(by));
 const U=f10Units(m);sec('unit','Units','ยูนิต',[...U.st,...U.cc].flatMap(g=>g.L.map(z=>der(heUk(g,z),z,['t'],v=>`<span data-notr>${esc(v.t)}</span>`,()=>esc(g.h)))));
 sec('aw','Awards','รางวัล',arr(E,e=>e.t=='award','mh',['aw','cat','yr','win'],v=>`${v.win?'🏆 ':''}<span data-notr>${esc(v.aw)}</span> ${v.yr}`,v=>esc(v.cat)));
 sec('rw','Red & White Festival','เทศกาลเพลงขาวแดง',arr(E,e=>e.t=='rw','mh',['song','yr','cen'],v=>`<span data-notr>${esc(v.song||'')}</span>`,v=>v.yr+(v.cen?' · Center':'')));
 sec('jk','Janken Tournament','การแข่งขันจังเก้น',(((S.jk||{}).list)||[]).filter(e=>e.st!='setup'&&(e.ids||[]).includes(m.id)).map(e=>der('jk:'+e.id,{name:e.name,day:e.day},['name'],v=>`<span data-notr>${esc(v.name)}</span>`,()=>D(e.day))));
 sec('ssv','Special Single Voting','โหวตซิงเกิลพิเศษ',arr(m.ssvRec,()=>true,'ssvRec',['name','won','center','day'],v=>`<span data-notr>${esc(v.name)}</span>`));
 sec('bd','Birthday Stages','สเตจวันเกิด',arr(m.bdh,()=>true,'bdh',['day','age'],v=>HE_T('Age ','อายุ ')+v.age));
 sec('cap','Previous positions','ตำแหน่งที่เคยดำรง',arr(S.capH,r=>r.mid==m.id&&!r.act,'capH',['from','to'],v=>`${CAP_POS[v.pos]||''} · ${esc(v.tn?v.gn+' · '+v.tn:v.gn)}`,v=>`${D(v.from)} – ${D(v.to)}`));
 sec('act','Acting credits','ผลงานการแสดง',arr(m.act&&m.act.works,()=>true,'works',['title','ch','rel'],v=>`<span data-notr>${esc(v.title)}</span>`,v=>D(v.rel)));
 sec('ct','Contract history','ประวัติสัญญา',arr(m.ct&&m.ct.hist,()=>true,'ct',h=>h.end!=null&&h.kind!='comp'?['day','end']:['day'],v=>({sign:HE_T('Signed','เซ็นสัญญา'),renew:HE_T('Renewed','ต่อสัญญา'),term:HE_T('Terminated early','ยกเลิกก่อนกำหนด'),ret:HE_T('Agency Retained','อยู่กับบริษัทต่อ'),comp:HE_T('Dismissal compensation','เงินชดเชยการเลิกจ้าง'),bloomext:HE_T('Extended (BLOOM)','ขยายสัญญา (BLOOM)')})[v.kind]||esc(v.kind),v=>D(v.day)+(v.end!=null&&v.kind!='comp'?' – '+D(v.end):'')));
 sec('bl','Survival Show History','ประวัติรายการเซอร์ไววัล',Object.entries((S.bloom||{}).seasons||{}).filter(([,Z])=>(Z.cs||[]).some(c=>c.mid==m.id||c.mid2==m.id)).map(([k,Z])=>der('bl:'+k,{name:Z.name},[],v=>esc(v.name))));
 return out}
function heCen(m,o){try{const T=sbuHistTag(m,o);if(T)return!!T.cen}catch(e){}return!!o.center}
const heMem=id=>(S.members||[]).find(m=>m.id==id)||(S.alumni||[]).find(m=>m.id==id);
const heRow=(m,rid)=>{for(const s of heSecs(m)){const r=s.rows.find(r=>r.id==rid);if(r)return r}return null};
function heVal(m,r,k,orig){const o=orig?r.o:r.v;if(k=='tx')return!orig&&r.v.tx?r.v.tx:tr(heTxt(pfTeamText({...r.o,px:null},m.mh||[],m)));if(k=='center'&&r.id.startsWith('hist:'))return heCen(m,orig?{...r.o,px:null}:r.o);if(k=='rank')return o.rank||0;return o[k]}
const heIso=d=>{if(d==null)return'';const t=dayDate(d);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`};
function heHtml(m){const S1=heSecs(m),E=ui.hee&&ui.hee.m==m.id?ui.hee:null,any=S1.some(s=>s.rows.some(r=>r.o.px&&(r.o.px.d||r.o.px.f)));
 const form=r=>`<div class="heform">${r.F.map(k=>{const[t,en,th]=HE_F[k],v=E.v[k],on=t=='c'?`onchange="ui.hee.v.${k}=this.checked"`:`oninput="ui.hee.v.${k}=this.value" onchange="ui.hee.v.${k}=this.value"`;return t=='c'?`<label class="hechk"><input type="checkbox" ${v?'checked':''} ${on}> ${HE_T(en,th)}</label>`:`<label><small>${HE_T(en,th)}</small><input type="${t=='d'?'date':t=='n'?'number':'text'}" ${t=='n'?'min="0" inputmode="numeric"':t=='t'?'maxlength="120"':''} value="${esc(v)}" ${on}></label>`}).join('')}<div class="row"><button class="b s p" onclick="heSave(${m.id})">${HE_T('Save','บันทึก')}</button><button class="b s" onclick="ui.hee=null;heRe(${m.id})">${HE_T('Cancel','ยกเลิก')}</button></div></div>`;
 return`<div class="hebox"><div class="row hebar"><b>✎ ${HE_T('History editing mode','โหมดแก้ไขประวัติ')}</b><button class="b s p" onclick="heOff(${m.id})">✔ ${HE_T('Done','เสร็จสิ้น')}</button>${any?`<button class="b s" onclick="heAll(${m.id})">↺ ${HE_T('Restore everything','คืนค่าเดิมทั้งหมด')}</button>`:''}</div>
 <p class="st">${HE_T('Changes only what this profile shows. Election results, release lineups, fans and money stay the same. Deleted records can be restored here.','แก้เฉพาะสิ่งที่แสดงในโปรไฟล์นี้ ผลเลือกตั้ง รายชื่อเซ็มของผลงาน แฟนคลับ และเงินไม่เปลี่ยน รายการที่ลบกู้คืนได้ที่นี่')}</p>
 ${S1.map(s=>`<section><h4>${s.n} <span class="st">(${s.rows.filter(r=>!(r.o.px&&r.o.px.d)).length})</span></h4>${s.rows.map(r=>{const p=r.o.px||{},id=esc(r.id);return`<div class="herow ${p.d?'del':''}"><div class="hel"><b>${r.lab}</b><small>${r.sub}${p.f&&!p.d?` · <em>${HE_T('edited','แก้ไขแล้ว')}</em>`:''}</small></div><div class="hebt">${p.d?`<button class="b s" data-r="${id}" onclick="heUndo(${m.id},this.dataset.r)">↺ ${HE_T('Restore','กู้คืน')}</button>`:`${r.F.length?`<button class="b s" data-r="${id}" onclick="heEdit(${m.id},this.dataset.r)">✎ ${HE_T('Edit','แก้ไข')}</button>`:''}${p.f?`<button class="b s" data-r="${id}" title="${HE_T('Original','ค่าเดิม')}" aria-label="${HE_T('Original','ค่าเดิม')}" onclick="heUndo(${m.id},this.dataset.r)">↺</button>`:''}<button class="b s hedel" data-r="${id}" onclick="heDel(${m.id},this.dataset.r)">${HE_T('Delete','ลบ')}</button>`}</div>${E&&E.r==r.id&&!p.d?form(r):''}</div>`}).join('')}</section>`).join('')||`<p class="st">${HE_T('No history yet.','ยังไม่มีประวัติ')}</p>`}</div>`}
// ---- actions -------------------------------------------------------------------------------------------------------------------------
function heRe(id){const q=()=>[...document.querySelectorAll('.hebox,.hebtnw')].map(e=>{const L=[];for(let p=e.parentElement;p;p=p.parentElement)if(p.scrollTop)L.push([p.className,p.scrollTop]);return L})[0]||[],k=q(),y=window.scrollY;if(ui.mod&&ui.mod.hef==id)ctFormerOpen(id);else render();
 const e=document.querySelector('.hebox,.hebtnw');if(e)for(let p=e.parentElement;p;p=p.parentElement){const z=k.find(a=>a[0]==p.className);if(z)p.scrollTop=z[1]}if(window.scrollY!=y)window.scrollTo(0,y)}
function heOn(id){ui.hem=id;ui.hee=null;heRe(id)}
function heOff(id){ui.hem=null;ui.hee=null;heRe(id)}
function heEdit(id,rid){const m=heMem(id),r=m&&heRow(m,rid);if(!r)return;const v={};r.F.forEach(k=>{const x=heVal(m,r,k);v[k]=HE_F[k][0]=='d'?heIso(x):HE_F[k][0]=='c'?!!x:x??''});ui.hee={m:id,r:rid,v};heRe(id)}
function hePut(m,r,px){const has=px&&(px.d||(px.f&&Object.keys(px.f).length));if(r.id.startsWith('x:')){m.hxo=m.hxo||{};if(has)m.hxo[r.id.slice(2)]=px;else delete m.hxo[r.id.slice(2)]}else if(has)r.o.px=px;else delete r.o.px;m.hxe=1}
function heSave(id){const m=heMem(id),E=ui.hee,r=m&&E&&heRow(m,E.r);if(!r)return;const f={};
 for(const k of r.F){const t=HE_F[k][0],o=heVal(m,r,k,1);let v=E.v[k];
  if(t=='c')v=!!v;else if(t=='n'){v=String(v).trim()===''?NaN:Math.round(+v);if(!(v>=0&&v<=9999))return toast(HE_T('Enter a valid number.','กรอกตัวเลขให้ถูกต้อง'),'err')}
  else if(t=='d'){if(!v){if(o==null)continue;return toast(HE_T('Choose a date.','เลือกวันที่ก่อน'),'err')}const q=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v);if(!q||+q[1]<1950)return toast(HE_T('Choose a valid date.','เลือกวันที่ให้ถูกต้อง'),'err');v=dateDay(new Date(+q[1],+q[2]-1,+q[3]));if(v>S.day&&v!==o&&k!='end')return toast(HE_T('The date cannot be in the future.','เลือกวันที่ในอนาคตไม่ได้'),'err')}
  else{v=String(v).trim().slice(0,120);if(!v){if(!o)continue;return toast(HE_T('This field cannot be empty.','เว้นว่างไม่ได้'),'err')}}
  if(t=='c'?v!==!!o:v!==(o??''))f[k]=v}
 const a=f.from??r.o.from,b=f.to??r.o.to;if(r.F.includes('from')&&a!=null&&b!=null&&a>b)return toast(HE_T('The end is before the start.','วันสิ้นสุดอยู่ก่อนวันเริ่ม'),'err');
 hePut(m,r,Object.keys(f).length?{f}:null);ui.hee=null;toast(HE_T('Record saved.','บันทึกแล้ว'));heRe(id)}
function heDel(id,rid){const m=heMem(id),r=m&&heRow(m,rid);if(!r)return;hePut(m,r,{...(r.o.px||{}),d:1});if(ui.hee&&ui.hee.r==rid)ui.hee=null;toast(HE_T('Deleted. You can restore it here.','ลบแล้ว กู้คืนได้ที่หน้านี้'));heRe(id)}
function heUndo(id,rid){const m=heMem(id),r=m&&heRow(m,rid);if(!r)return;const p=r.o.px||{};hePut(m,r,p.d&&p.f?{f:p.f}:null);heRe(id)}
function heAll(id){const m=heMem(id);if(!m)return;heSecs(m).forEach(s=>s.rows.forEach(r=>{if(r.o.px)hePut(m,r,null)}));delete m.hxe;delete m.hxo;ui.hee=null;toast(HE_T('Every record is back to the original.','คืนค่าเดิมทุกรายการแล้ว'));heRe(id)}
// ---- in the profile (tab Discography & Achievements) and in Former Members --------------------------------------------------------
{const f=histHtml;histHtml=function(m){if(m&&ui.hem==m.id&&heMem(m.id)===m){const on=HE_ON;try{if(!on)return heHtml(m)}catch(e){console.error(e)}}return(m&&heMem(m.id)===m?`<div class="row hebtnw"><button class="b s" data-notr onclick="heOn(${m.id})">✎ ${HE_T('Edit history','โหมดแก้ไขประวัติ')}</button></div>`:'')+heView(m,()=>f.apply(this,arguments))}}
{const f=profHtml;profHtml=function(m,cand){if(cand||!m)return f.apply(this,arguments);if(ui.hem!=null&&(ui.hem!=m.id||ui.ptab!='disc')){ui.hem=null;ui.hee=null}if(ui.hem==m.id)return f.apply(this,arguments);return heView(m,()=>f.apply(this,arguments))}}
{const f=ctFormerOpen;ctFormerOpen=function(id){const m=ctMem(id);if(ui.hem!=null&&(ui.hem!=id||!(ui.mod&&ui.mod.hef==id))){ui.hem=null;ui.hee=null}const r0=render;let r;try{render=()=>{};r=ui.hem==id?f.apply(this,arguments):heView(m,()=>f.apply(this,arguments))}finally{render=r0}if(ui.mod&&ui.mod.t=='html')ui.mod.hef=id;render();return r}}
{const s=document.createElement('style');s.textContent=`.hebtnw{justify-content:flex-end}.hebar{align-items:center;gap:8px}.hebar b{flex:1 1 auto}.hebox section{margin-top:14px}.hebox h4{margin:0 0 4px}.herow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 2px;border-top:1px solid var(--lv2,#e7def3)}.hel{flex:1 1 180px;min-width:0}.hel b,.hel small{display:block;overflow-wrap:anywhere}.hel small{opacity:.8}.hel em{font-style:normal;color:var(--pk)}.hebt{display:flex;gap:6px}.hebt .b{min-height:40px}.hedel{color:var(--err)!important}.herow.del .hel{opacity:.5;text-decoration:line-through}.heform{flex:1 1 100%;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;align-items:end;padding:10px;border-radius:12px;background:var(--pk2,#fdeef5)}.heform label small{display:block}.heform input:not([type=checkbox]){width:100%;box-sizing:border-box;min-height:42px;font-size:16px}.heform .row{grid-column:1/-1}.hechk{min-height:42px;display:flex;align-items:center;gap:8px}`;document.head.appendChild(s)}
