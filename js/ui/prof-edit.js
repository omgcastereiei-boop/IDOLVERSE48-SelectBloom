// =====================================================================================
//  IDOLVERSE48: Select Bloom! — edit a member's profile (current and former members)
//  · One form for everything the profile holds: names, birthday and age, nationality, heritage, gender, generation, join date,
//    rarity, personality, specialty, skills, concept affinity, condition and Buzz. Nothing changes until "Save".
//  · Birthday, age and year of birth always agree. An age-based contract follows the new birthday.
//  · Age limits of other systems stay valid: a member with a private-life record or an 18+ role cannot be made younger than 18.
//  · Fans are real people in the fan database (S.fb.segs) and team / status have their own actions, so they are not typed here.
// =====================================================================================
const PE_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en,PE_AGE=[10,80];
const peTr=t=>{try{return PE_T(t,(I18N_TH&&I18N_TH[t])||t)}catch(e){return t}};
const peMem=id=>(S.members||[]).find(m=>m.id==id)||(S.alumni||[]).find(m=>m.id==id)||null,peAct=m=>S.members.includes(m);
const PE_NUM=[['en','Stamina','สตามินา'],['loy','Loyalty','ความผูกพันกับวง'],['pas','Passion','แพสชัน'],['mor','Morale','กำลังใจ'],['buzz','Buzz','กระแส']];
const peDays=mo=>[31,29,31,30,31,30,31,31,30,31,30,31][mo-1];
function peAgeOf(y,mo,d){const Y=ctY(S.day),past=dateDay(new Date(Y,mo-1,Math.min(d,mo==2?28:31)))<=S.day;return Y-y-(past?0:1)}
function peYearOf(age,mo,d){const Y=ctY(S.day),past=dateDay(new Date(Y,mo-1,Math.min(d,mo==2?28:31)))<=S.day;return Y-age-(past?0:1)}
function peInit(m){ctBdEnsure(m);skDef(m);const y=m.bd.y||peYearOf(m.age,m.bd.mo,m.bd.d),v={stage:m.stage||m.name,real:m.real||m.name,mo:m.bd.mo,d:m.bd.d,y,age:peAct(m)?m.age:peAgeOf(y,m.bd.mo,m.bd.d),nat:NAT[m.nat]?m.nat:'JP',nat2:m.nat2||'',natO:m.natOther||'',her:m.heritage||'',gender:mGd(m),gen:m.gen||1,joined:heIso(m.joined),rar:m.rar,t1:(m.traits||[])[0]||'Cute',t2:(m.traits||[])[1]||'',spec:m.spec||'',vo:skV(m,'sing'),da:skV(m,'dance'),va:skV(m,'variety')};
 AFK.forEach(k=>v['a_'+k]=Math.round((m.aff||{})[k]||0));PE_NUM.forEach(([k])=>v['n_'+k]=Math.round(+m[k]||0));return v}
function peOpen(id){const m=peMem(id);if(!m)return;ui.pe={id,v:peInit(m),back:ui.mod};ui.mod={t:'html',h:peHtml(),pe:1};render();const e=document.querySelector('.mod .modal,.mod');if(e)e.scrollTop=0}
function peBack(){const b=ui.pe&&ui.pe.back,id=ui.pe&&ui.pe.id;ui.pe=null;if(b&&b.hef==id&&!peAct(peMem(id)||{}))return ctFormerOpen(id);ui.mod=b||null;render()}
// typing keeps the form as it is; the birthday, year and age fields follow each other
function peSet(k,x){const E=ui.pe;if(!E)return;const v=E.v;v[k]=x;const put=(i,z)=>{const e=document.getElementById('pe_'+i);if(e)e.value=z};
 if(k=='mo'||k=='d'){v.mo=+v.mo;v.d=Math.min(+v.d,peDays(v.mo));put('d',v.d);v.y=peYearOf(+v.age,v.mo,v.d);put('y',v.y)}
 if(k=='y'&&/^\d{4}$/.test(String(x))){v.age=peAgeOf(+x,+v.mo,+v.d);put('age',v.age)}
 if(k=='age'&&String(x).trim()!==''&&Number.isInteger(+x)){v.y=peYearOf(+x,+v.mo,+v.d);put('y',v.y)}
 if(k=='nat'){const e=document.getElementById('pe_natOw');if(e)e.hidden=x!='OT'}if(/^(a_|n_)|^(vo|da|va)$/.test(k)){const e=document.getElementById('pev_'+k);if(e)e.textContent=x}}
function peHtml(){const E=ui.pe,m=E&&peMem(E.id);if(!m)return'';const v=E.v,ev=k=>`id="pe_${k}" oninput="peSet('${k}',this.value)" onchange="peSet('${k}',this.value)"`,sel=(k,L)=>`<select id="pe_${k}" data-notr onchange="peSet('${k}',this.value)">${L.map(([a,n])=>`<option value="${esc(String(a))}" ${String(a)==String(v[k])?'selected':''}>${esc(n)}</option>`).join('')}</select>`,
 f=(en,th,x)=>`<label><small>${PE_T(en,th)}</small>${x}</label>`,txt=(k,n)=>`<input type="text" maxlength="${n}" value="${esc(v[k])}" ${ev(k)}>`,num=(k,a,b)=>`<input type="number" inputmode="numeric" min="${a}" max="${b}" value="${v[k]}" ${ev(k)}>`,
 rng=(k,en,th,mx)=>`<label class="perg"><small>${PE_T(en,th)} <b id="pev_${k}">${v[k]}</b></small><input type="range" min="0" max="${mx}" step="1" value="${v[k]}" ${ev(k)}></label>`,
 cn=k=>{try{return ctyN(k)}catch(e){return NAT[k].n}},C=Object.keys(NAT).filter(k=>k!='OT').map(k=>[k,cn(k)]).sort((a,b)=>a[1].localeCompare(b[1],PE_T('en','th'))),her=C.map(([k,n])=>[NAT[k].dem,n]);if(v.her&&!her.some(h=>h[0]==v.her))her.unshift([v.her,v.her]);
 const sec=(en,th,b)=>`<section class="pesec"><h3>${PE_T(en,th)}</h3><div class="pegrid">${b}</div></section>`,tr1=t=>peTr(t);
 return`<div class="pebox" data-notr><h2 class="ht">✎ ${PE_T('Edit profile','แก้ไขโปรไฟล์')} · ${esc(m.stage||m.name)}</h2>
 ${sec('Personal','ข้อมูลส่วนตัว',f('Stage name','ชื่อในวงการ',txt('stage',40))+f('Real name','ชื่อจริง',txt('real',60))+f('Gender','เพศ',sel('gender',['f','m','x'].map(k=>[k,gdrName(k)])))+f('Age','อายุ',num('age',...PE_AGE))
  +f('Birth day','วันเกิด',sel('d',Array.from({length:31},(_,i)=>[i+1,i+1])))+f('Birth month','เดือนเกิด',sel('mo',Array.from({length:12},(_,i)=>[i+1,PE_T(CT_MON[i],new Date(2000,i,1).toLocaleDateString('th-TH',{month:'long'}))])))+f('Birth year','ปีเกิด',`<input type="number" inputmode="numeric" value="${v.y}" ${ev('y')}>`))}
 ${sec('Nationality','สัญชาติ',f('Nationality','สัญชาติ',sel('nat',[...C,['OT',PE_T('Other…','อื่น ๆ (พิมพ์เอง)')]]))+`<label id="pe_natOw" ${v.nat=='OT'?'':'hidden'}><small>${PE_T('Other nationality','สัญชาติอื่น')}</small>${txt('natO',30)}</label>`+f('Second nationality','สัญชาติที่สอง',sel('nat2',[['',PE_T('None','ไม่มี')],...C]))+f('Heritage','เชื้อสาย',sel('her',[['',PE_T('None','ไม่มี')],...her])))}
 ${sec('In the group','ข้อมูลในวง',f('Generation','รุ่น',num('gen',1,99))+f('Date joined','วันที่เข้าวง',`<input type="date" value="${v.joined}" ${ev('joined')}>`)+f('Rarity','ระดับ',sel('rar',['N','R','SR','UR'].map(k=>[k,`${k} · ${RN2[k]}`]))))}
 ${sec('Personality','นิสัย',f('Main trait','นิสัยหลัก',sel('t1',TRAITS.map(t=>[t,tr1(t)])))+f('Second trait','นิสัยรอง',sel('t2',[['',PE_T('None','ไม่มี')],...TRAITS.map(t=>[t,tr1(t)])])))}
 ${sec('Skills','ทักษะ',f('Specialty','ความถนัด',sel('spec',[['',PE_T('None','ไม่มี')],...SK_KEYS.map(k=>[k,skNm(k)])]))+rng('vo','Vocal','ร้องเพลง',SK_MAX)+rng('da','Dance','เต้น',SK_MAX)+rng('va','Variety','วาไรตี้',SK_MAX))}
 ${sec('Concept affinity','ความเข้ากับคอนเซปต์',AFL.map(([k,l])=>rng('a_'+k,l,peTr(l),100)).join(''))}
 ${peAct(m)?sec('Condition','สภาพและความรู้สึก',PE_NUM.map(([k,en,th])=>rng('n_'+k,en,th,100)).join('')):''}
 <p class="st">${PE_T('Team, status and contract are changed with their own buttons in the profile. Fans come from the real fan database, so their number is not typed here.','ทีม สถานะ และสัญญา เปลี่ยนได้จากปุ่มในหน้าโปรไฟล์ ส่วนจำนวนแฟนมาจากฐานแฟนคลับจริง จึงไม่มีให้พิมพ์แก้ที่นี่')}</p>
 <div class="row pebar"><button class="b p" onclick="peSave()">${PE_T('Save','บันทึก')}</button><button class="b" onclick="peBack()">${PE_T('Cancel','ยกเลิก')}</button></div></div>`}
function peR18(id){try{if(drS().list.some(p=>p.r18&&(p.cast||[]).some(c=>c.mid==id)))return true}catch(e){}try{if(JSON.stringify((peMem(id).act||{}).works||[]).includes('"r18":1'))return true}catch(e){}try{if(acbS().list.some(b=>b.r18&&(b.cast||[]).some(c=>c.mid==id)))return true}catch(e){}return false}
function peErr(m,v){const age=+v.age,y=+v.y,I=Number.isInteger;if(!String(v.stage).trim())return PE_T('Enter a stage name.','ใส่ชื่อในวงการ');if(!String(v.real).trim())return PE_T('Enter a real name.','ใส่ชื่อจริง');
 if(String(v.age).trim()===''||!I(age)||age<PE_AGE[0]||age>PE_AGE[1]||!I(y))return PE_T(`Age must be ${PE_AGE[0]}–${PE_AGE[1]}.`,`อายุต้องอยู่ระหว่าง ${PE_AGE[0]}–${PE_AGE[1]} ปี`);
 if(age!==m.age){let L=[];try{L=rmOf(m.id)}catch(e){}if(age<18&&(L.length||peR18(m.id)))return PE_T('This member has a private-life record or an 18+ role, so the age cannot be under 18.','เมมคนนี้มีประวัติความรักหรือบทเรต 18+ จึงตั้งอายุต่ำกว่า 18 ไม่ได้');
  try{if(L.some(C=>C.st=='date'&&!rmOkAge(age,rmAge(rmOther(C,m.id)))))return PE_T('This age does not fit the age rule of the current relationship.','อายุนี้ไม่ตรงกับเงื่อนไขอายุของความสัมพันธ์ที่มีอยู่')}catch(e){}}
 if(v.nat=='OT'&&!String(v.natO).trim())return PE_T('Type the nationality.','พิมพ์สัญชาติ');if(!I(+v.gen)||+v.gen<1||+v.gen>99)return PE_T('Generation must be 1–99.','รุ่นต้องเป็น 1–99');
 if(v.joined){const q=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v.joined);if(!q||dateDay(new Date(+q[1],+q[2]-1,+q[3]))>S.day)return PE_T('The join date cannot be in the future.','วันที่เข้าวงเป็นวันในอนาคตไม่ได้')}
 if(v.t2&&(v.t1==v.t2||CONTRA.some(c=>c.includes(v.t1)&&c.includes(v.t2))))return PE_T('These two traits do not go together.','นิสัยสองอย่างนี้ใช้คู่กันไม่ได้');
 if(peAct(m)&&v.gender!=mGd(m)){const g=grp(m.group);if(g&&!gdrOk(g,{gender:v.gender}))return PE_T(`${g.name} is a ${ggName(gGd(g))}.`,`${g.name} เป็น${ggName(gGd(g))}`)}return''}
function peSave(ok){const E=ui.pe,m=E&&peMem(E.id);if(!m)return;const v=E.v,e=peErr(m,v);if(e)return toast(e,'err');const cl2=(x,n)=>Math.max(0,Math.min(n,Math.round(+x||0))),nm=(s,n)=>String(s).replace(/[<>]/g,'').trim().slice(0,n),o=peInit(m),ch=k=>String(o[k])!==String(v[k]);
 const stage=nm(v.stage,40);if(!ok&&ch('stage')&&S.members.some(x=>x!==m&&(x.stage||x.name).toLowerCase()==stage.toLowerCase())){const keep=E;ask(PE_T(`Another member already uses the stage name “${stage}”. Use it anyway?`,`มีเมมเบอร์อื่นใช้ชื่อ “${stage}” อยู่แล้ว จะใช้ชื่อนี้ไหม?`),()=>{ui.pe=keep;peSave(1)},PE_T('Use anyway','ใช้ชื่อนี้'));return}
 if(ch('stage')){m.stage=m.name=stage}if(ch('real'))m.real=nm(v.real,60);
 if(ch('mo')||ch('d')||ch('y')||ch('age')){const d=+v.mo==2&&+v.d==29?28:+v.d,mo=+v.mo,Y=ctY(S.day),past=dateDay(new Date(Y,mo-1,d))<=S.day;m.bd={mo,d,y:peYearOf(+v.age,mo,d)};if(peAct(m)||ch('y')||ch('age'))m.age=+v.age;m.bdY=past?Y:Y-1;m.bdN=null;if(m.ct&&m.ct.type=='age'&&peAct(m))m.ct.end=ctAgeEnd(m,m.ct.age)}
 if(['nat','nat2','natO','her'].some(ch)){m.nat=NAT[v.nat]?v.nat:'JP';m.natOther=m.nat=='OT'?nm(v.natO,30):null;m.nat2=v.nat2&&v.nat2!=m.nat&&NAT[v.nat2]?v.nat2:null;m.heritage=v.her?nm(v.her,30):null;delete m.herc;m.bg=m.nat=='JP'&&!m.nat2&&!m.heritage?'jp':m.nat=='JP'||m.nat2=='JP'||m.heritage=='Japanese'?'half':'foreign'}
 if(ch('gen'))m.gen=+v.gen;if(ch('joined')&&v.joined){const q=v.joined.split('-');m.joined=dateDay(new Date(+q[0],+q[1]-1,+q[2]))}if(ch('rar'))m.rar=v.rar;
 if(ch('t1')||ch('t2')){m.traits=v.t2?[v.t1,v.t2]:[v.t1];m.pers=T2P[v.t1]||m.pers}if(ch('spec'))m.spec=v.spec||null;
 [['vo','vo'],['da','da'],['va','va']].forEach(([k,s])=>{if(ch(k)){skDef(m);m.skl[s]=cl2(v[k],SK_MAX)}});m.aff=m.aff||{};AFK.forEach(k=>{if(ch('a_'+k))m.aff[k]=cl2(v['a_'+k],100)});PE_NUM.forEach(([k])=>{if(ch('n_'+k))m[k]=cl2(v['n_'+k],100)});
 if(ch('n_buzz'))try{m.pop=popOf(m)}catch(e){}
 const r0=render;render=()=>{};try{if(ch('gender')){if(peAct(m))gdrSetM(m.id,v.gender);else m.gender=v.gender}}finally{render=r0}
 toast(PE_T('Profile saved.','บันทึกโปรไฟล์แล้ว'));const b=E.back;ui.mod=b;if(b&&b.t=='html'&&b.hef==m.id){ui.pe=null;return ctFormerOpen(m.id)}peBack()}
// ---- the button, under the name in the profile and in Former Members ---------------------------------------------------------------------
const peBtn=m=>`<div class="row pebtn"><button class="b s p" data-notr onclick="peOpen(${m.id})">✎ ${PE_T('Edit profile','แก้ไขโปรไฟล์')}</button></div>`;
{const f=profHtml;profHtml=function(m,cand){const h=f.apply(this,arguments);try{if(!cand&&m&&peMem(m.id)===m)return h.replace('</h2>','</h2>'+peBtn(m))}catch(e){}return h}}
{const f=ctFormerOpen;ctFormerOpen=function(id){const r=f.apply(this,arguments);try{const m=ctMem(id);if(m&&ui.mod&&ui.mod.h&&!ui.mod.h.includes('pebtn')){ui.mod.h=ui.mod.h.replace('</h2>','</h2>'+peBtn(m));render()}}catch(e){}return r}}
{const s=document.createElement('style');s.textContent=`.pebtn{margin:4px 0}.pesec{margin-top:14px}.pesec h3{margin:0 0 6px}.pegrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.pegrid label{display:block;min-width:0}.pegrid label[hidden]{display:none}.pegrid small{display:block;margin-bottom:2px}.pegrid input:not([type=range]),.pegrid select{width:100%;box-sizing:border-box;min-height:44px;font-size:16px}.pegrid input[type=range]{width:100%;min-height:36px}.perg b{float:right;font-variant-numeric:tabular-nums}.pebar{position:sticky;bottom:0;background:var(--card,#fff);padding:10px 0;margin-top:12px;z-index:2}.pebar .b{min-height:44px;flex:1}`;document.head.appendChild(s)}
