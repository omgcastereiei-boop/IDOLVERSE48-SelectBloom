// =====================================================================================
//  Male Idol & Gender Expansion
//  · Members: m.gender = 'f' | 'm' | 'x' (Female / Male / Non-binary; missing = Female). The body base is ap.gd
//    ('m' = male base, otherwise female base). Gender never changes stats, personality, rarity or popularity.
//  · Groups: g.gender = 'f' | 'm' | 'mix' (missing = Female group). Chosen when the first group or a sister group
//    is created; it sets the default audition gender and who can be recruited / transferred into the group.
//  · Auditions: every audition type gets a gender filter (Female only / Male only / All genders). Costs, rarity,
//    applicant limits and every other rule are unchanged. Applicants are drawn with the base that matches their
//    gender, from the shared hair / eye / eyebrow / colour library (short styles and full brows for male faces).
//  · Producer: gender + appearance chosen in New Game (and editable later from the Producer card on Home).
//  · Male outfit collection: everyday, Japanese idol, performance and formal presets in the costume library,
//    built from the same mix-and-match pieces (and a new bow tie).
//  Existing saves: everyone stays Female / female base; every group stays a Female group.
// =====================================================================================
const GDR_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const GDR_N={f:['Female','หญิง'],m:['Male','ชาย'],x:['Non-binary','นอนไบนารี']};
const GG_N={f:['Female group','วงหญิง'],m:['Male group','วงชาย'],mix:['Mixed group','วงผสม']};
const mGd=m=>(m&&m.gender)||'f',gGd=g=>(g&&g.gender)||'f';
const gdrName=k=>GDR_T(...(GDR_N[k]||GDR_N.f)),ggName=k=>GDR_T(...(GG_N[k]||GG_N.f));
const gdrOk=(g,m)=>{const t=gGd(g),x=mGd(m);return t=='mix'||x=='x'||t==x};
try{Object.assign(I18N_TH,{'Gender':'เพศ','Group type':'ประเภทวง','Female only':'หญิงเท่านั้น','Male only':'ชายเท่านั้น','All genders':'ทุกเพศ'})}catch(e){}

// ---- appearance pools ---------------------------------------------------------------------------------------------------------
const GDR_IDX=(L,names)=>names.map(n=>L.indexOf(n)).filter(i=>i>=0);
function gdrMalePools(){return{
 bk:MH_ALL,
 ft:[ML_FT0,ML_FT0,ML_FT0+1,ML_FT0+1,ML_FT0+2,ML_FT0+2,ML_FT0+3,...GDR_IDX(FTN,['Middle part','Side part (L)','Side part (R)','Short fringe','Curtain bangs','Side-swept'])],
 br:[FB_B0-3,FB_B0-2,FB_B0-1,0,3,5],
 ey:[...Array(12).keys()].map(i=>ME0+i).concat(GDR_IDX(EYN,['Almond','Narrow','Sharp','Mature','Sleepy'])),
 hc:GDR_IDX(HC.map(h=>h[0]),['Black','Black','Black','Black','Dark brown','Dark brown','Dark brown','Dark brown','Chestnut','Light brown','Light brown','Ash gray','Blonde','Silver','Navy','Chestnut','Ash blonde','Blue','Red','White'])}}
const gdrPick=L=>L[Math.floor(Math.random()*L.length)];
function gdrMaleAp(a0){const P=gdrMalePools(),a={...(a0||{})};a.gd='m';a.bk=gdrPick(P.bk);a.ft=gdrPick(P.ft);a.br=gdrPick(P.br);if(P.ey.length)a.ey=gdrPick(P.ey);
 if(P.hc.length){a.hc=gdrPick(P.hc);delete a.hcx;delete a.hc2x}delete a.bkx;a.ah=Math.random()<.25?1:0;a.ac=Math.random()<.12?6:0;a.mo=gdrPick([0,0,2,2,4]);fbRandFace(a,true);a.bt=gdrPick([0,1,1,2,2,2,3,3,4]);delete a.fs;
 if(!a.cd)a.cd=gdrCasual();return a}
// female applicants keep the feminine part of the shared library (the short crops and full brows stay available in the editor)
{const f=rapp;rapp=function(){const a=f.apply(this,arguments);try{if(MH_IDX[a.bk])a.bk=rnd(0,ML_BK0-1);if(a.ey>=ME0)a.ey=rnd(0,ME0-1);if(a.ft>=ML_FT0&&a.ft<ML_FT0+4)a.ft=rnd(0,ML_FT0-1)}catch(e){}return a}}

// ---- male names ---------------------------------------------------------------------------------------------------------------
const GDR_MN={JP:['Ren','Haruto','Sota','Yuki','Kaito','Riku','Hayato','Takumi','Ryo','Shun','Kei','Daiki','Yuto','Itsuki','Minato','Arata','Sora','Hinata','Asahi','Kanata','Ritsu','Tsubasa','Hiroto','Yamato','Shota','Kazuki','Naoki','Rei','Toma','Aoi'],
 KR:['Minho','Jisung','Taeyang','Hyunwoo','Seojun','Donghyun','Jaemin','Sungwoo','Yeonjun','Hajun','Jiho','Woojin'],CN:['Haoran','Zihan','Yichen','Junhao','Wei','Zixuan','Yuxuan','Mingze','Chenyu'],
 TH:['Krit','Nattapong','Thanakorn','Phum','Win','Tay','Bright','Gun','Off','Mew','Earth','Tul'],W:['Leo','Ethan','Liam','Noah','Lucas','Adrian','Julian','Elias','Felix','Oliver','Mateo','Gabriel']};
Object.assign(GDR_MN,{KR:GDR_MN.KR.concat(['Doyun','Eunho','Jihoon','Junseo','Siwoo','Taehyun','Youngjae','Hyunjin','Seungmin','Changmin','Dohyun','Kyungsoo','Jinwoo','Sangwoo','Minjae','Yunho']),CN:GDR_MN.CN.concat(['Jiahao','Yifan','Zeyu','Hanyu','Bowen','Junjie','Tianyi','Ruichen','Xingyu','Yuhang','Jingting','Shaoqi']),
 TH:GDR_MN.TH.concat(['Pond','Nanon','Ohm','Kittipat','Tawan','Pakin','Jirayu','Thanawat','Phuwin','Napat','Chanon','Sarawut']),TW:['Chia-hao','Yu-hsiang','Kuan-lin','Po-han','Cheng-en','Wei-ting','Zong-han','Yi-jun','Hao-yu','Ming-che','Shao-wei','Jun-kai'],HK:['Ka-ho','Tsz-hin','Chun-kit','Wai-lun','Ho-yin','Lok-hei','Marcus','Jason','Anson','Keung-to','Edan','Ian'],
 VN:['Minh','Tuan','Duc','Khanh','Huy','Bao','Nam','Long','Quang','Phuc','Hieu','Tung'],SG:['Wei Jie','Jun Hao','Marcus','Ryan','Darren','Kai','Zhi Hao','Ethan','Aaron','Irfan'],MY:['Aiman','Hafiz','Faris','Danish','Amir','Haziq','Jun Wei','Syafiq','Irfan','Adam'],ID:['Rizky','Bayu','Dimas','Arif','Fajar','Reza','Galih','Bagas','Yoga','Raka','Iqbal','Aditya'],
 PH:['Miguel','Joshua','Angelo','Paolo','Carlo','Marco','Rafael','Gabriel','Enzo','Christian','Justin','Ken'],MM:['Aung','Kyaw','Zaw','Min Thu','Htet','Thiha','Ye Yint','Naing','Phyo','Wai Yan'],KH:['Sokha','Dara','Vannak','Rithy','Piseth','Visal','Sovann','Kosal','Samnang','Bora'],LA:['Khamphet','Somsak','Anousone','Bounmy','Phonesavanh','Souk','Vilay','Khamla','Thong','Sengdao'],
 BN:['Azri','Hakim','Farhan','Amirul','Syazwan','Danial','Haziq','Aqil'],TL:['Joao','Domingos','Nelson','Mario','Jose','Antonio','Elder','Marito'],IN:['Arjun','Rohan','Aarav','Vivaan','Kabir','Ishaan','Aditya','Rahul','Karan','Dev']});
GDR_MN.W=GDR_MN.W.concat(['Jack','Henry','Theo','Oscar','Hugo','Louis','Max','Daniel','Ryan','Nathan','Caleb','Simon']);
// given name first in every country (as the game writes its names); no given name of the first, female draw is kept
function gdrMaleName(nm,nat,U){const n=String(nm||'').trim().split(/\s+/),pool=GDR_MN[nat]||(['US','UK','GB','FR','DE','IT','ES','BR','AU','CA','RU','OT'].includes(nat)?GDR_MN.W:GDR_MN.JP),last=n.length>1?n[n.length-1]:'';U=U||{};
 const full=g=>last?g+' '+last:g,used=U._n||(U._n=typeof auUsed=='function'?new Set(auUsed()):new Set());let L=pool.filter(g=>!used.has(full(g).toLowerCase()));if(!L.length)L=[...GDR_MN.W,...GDR_MN.JP].filter(g=>!used.has(full(g).toLowerCase()));if(!L.length)L=pool;
 const mn=Math.min(...L.map(g=>U[g]||0)),g=gdrPick(L.filter(g=>(U[g]||0)==mn));U[g]=(U[g]||0)+1;used.add(full(g).toLowerCase());return full(g)}

// ---- auditions: gender filter --------------------------------------------------------------------------------------------------
const gdrAudDef=a=>{const g=grp(a&&a.gid);const t=gGd(g);return t=='m'?'m':t=='mix'?'all':'f'};
function gdrAudSet(v){const a=AU();a.gd=v;ui.augd=v;render()}
// the player's own choice always counts; without one the destination group's type is the default
const gdrAudWant=a=>['f','m','all'].includes(ui.augd)?ui.augd:gdrAudDef(a);
// applicants the destination group cannot take: say so before (and after) the audition and offer to change the group type
function gdrAudWarn(gid,want){const g=grp(gid),t=gGd(g);if(!g||t=='mix'||want==t)return'';const M=S.members.filter(m=>m.group==gid&&m.status!='graduated'),k=want=='m'||want=='f'?want:null,ok=k&&M.every(m=>gdrOk({gender:k},m)),bt=(v,l)=>`<button class="b s p" onclick="gdrGroupSet(${gid},'${v}')">${l}</button>`;
 return`<div class="c gdwarn"><b>${GDR_T(`${esc(g.name)} is a ${ggName(t)}, so ${want=='all'?`${gdrName(t=='f'?'m':'f').toLowerCase()} applicants`:'these applicants'} cannot join it yet.`,`${esc(g.name)} เป็น${ggName(t)} ผู้สมัครเพศ${gdrName(t=='f'?'m':'f')}จึงยังเข้าวงนี้ไม่ได้`)}</b><p class="st">${GDR_T('Change the group type to recruit them:','เปลี่ยนประเภทวงก่อน แล้วจะรับเข้าได้')}</p><div class="row">${ok?bt(k,GDR_T(`Change to ${ggName(k)}`,`เปลี่ยนเป็น${ggName(k)}`)):''}${bt('mix',GDR_T('Change to Mixed group','เปลี่ยนเป็นวงผสม'))}</div></div>`}
{const f=V.audition;V.audition=function(){let h=f.apply(this,arguments);try{const ss=audSess();if(ss){const P=ss.cands.filter(c=>c.st=='pending'&&c.m),g=grp(ss.gid),bad=g?P.filter(c=>!gdrOk(g,c.m)):[];if(bad.length)h=gdrAudWarn(ss.gid,bad.length==P.length?mGd(bad[0].m):'all')+h;return h}const a=AU();a.gd=gdrAudWant(a);
  const op=(k,l)=>`<option value="${k}" ${a.gd==k?'selected':''}>${l}</option>`;
  const row=`<div class="row gdaud"><label>${GDR_T('Applicant gender','เพศผู้สมัคร')} <select onchange="gdrAudSet(this.value)">${op('f',GDR_T('Female only','หญิงเท่านั้น'))}${op('m',GDR_T('Male only','ชายเท่านั้น'))}${op('all',GDR_T('All genders','ทุกเพศ'))}</select></label>${grp(a.gid)?`<label>${GDR_T('Type of the destination group','ประเภทของวงปลายทาง')} ${gdrSel(gGd(grp(a.gid)),`gdrGroupSet(${a.gid},this.value)`)}</label>`:''}</div>${gdrAudWarn(a.gid,a.gd)}`;
  h=h.replace('<div class="c" style="margin-top:8px"><h3>Summary</h3>',row+'<div class="c" style="margin-top:8px"><h3>Summary</h3>')}catch(e){console.error(e)}return h}}
{const f=confirmAud;confirmAud=function(){const a=AU(),had=S.auds.some(x=>x.id==a.sid),want=gdrAudWant(a);const r=f.apply(this,arguments);try{const ss=had?null:S.auds.find(x=>x.id==a.sid); // by id: with more than 10 finished auditions an old one is removed, so the list does not grow
  if(ss){ss.gd=want;const U={};
  ss.cands.forEach(c=>{const m=c.m;if(!m)return;let x='f';if(want=='m')x='m';else if(want=='all'){const q=Math.random();x=q<.46?'f':q<.92?'m':'x'}
   m.gender=x;const male=x=='m'||(x=='x'&&Math.random()<.5);if(male){m.ap=gdrMaleAp(m.ap);const nm=gdrMaleName(m.name,m.nat,U);m.name=nm;m.real=nm;m.stage=nm}});render()}}catch(e){console.error('gd aud',e)}return r}} // drawn again: the first drawing happens before the genders are set
// recruiting / transfers respect the destination group's type (Mixed groups accept everyone; Non-binary idols may join any group)
{const f=recruitSel;recruitSel=function(sid){try{const a=S.auds.find(x=>x.id==sid),g=a&&grp(a.gid);if(g){const bad=a.cands.filter(c=>c.st=='pending'&&c.sel&&c.m&&!gdrOk(g,c.m));if(bad.length){bad.forEach(c=>c.sel=false);toast(GDR_T(`${bad.length} candidate(s) do not match ${g.name} (${ggName(gGd(g))}) and were not recruited.`,`ผู้สมัคร ${bad.length} คนไม่ตรงกับประเภทของ ${g.name} (${ggName(gGd(g))}) จึงไม่ได้รับเข้า`),'err')}}}catch(e){}return f.apply(this,arguments)}}
if(typeof gsTrConfirm=='function'){const f=gsTrConfirm;gsTrConfirm=function(){try{const T=ui.gstr||{},m=get(+T.mid),g=grp(+T.dst);if(m&&g&&!gdrOk(g,m))return toast(GDR_T(`${g.name} is a ${ggName(gGd(g))} — ${m.name} cannot transfer.`,`${g.name} เป็น${ggName(gGd(g))} ${m.name} ย้ายเข้าไม่ได้`),'err')}catch(e){}return f.apply(this,arguments)}}

// ---- groups: gender type ----------------------------------------------------------------------------------------------------------
const gdrSel=(v,on)=>`<select onchange="${on}">${['f','m','mix'].map(k=>`<option value="${k}" ${v==k?'selected':''}>${ggName(k)}</option>`).join('')}</select>`;
if(typeof V.gscompany=='function'){const f=V.gscompany;V.gscompany=function(){let h=f.apply(this,arguments);try{h=h.replace(/(onchange="ui\.gsnew\.name=this\.value"><\/label>)/,`$1<label>${GDR_T('Group type','ประเภทวง')}${gdrSel((ui.gsnew||{}).gender||'f',"ui.gsnew.gender=this.value")}</label>`)}catch(e){}return h}}
if(typeof gsCreate=='function'){const f=gsCreate;gsCreate=function(){const want=(ui.gsnew||{}).gender||'f',n0=S.groups.length;const r=f.apply(this,arguments);try{if(S.groups.length>n0)S.groups[S.groups.length-1].gender=want}catch(e){}return r}}
// group type in the group page header (and changeable while the group has no members)
function gdrGroupSet(gid,v){const g=grp(gid);if(!g)return;const M=S.members.filter(m=>m.group==gid&&m.status!='graduated');const bad=M.filter(m=>!gdrOk({gender:v},m));if(bad.length)return toast(GDR_T(`${bad.length} member(s) do not match this group type.`,`มีเมมเบอร์ ${bad.length} คนที่ไม่ตรงกับประเภทวงนี้`),'err')||render();g.gender=v;render()}
if(typeof V.gsroster=='function'){const f=V.gsroster;V.gsroster=function(){let h=f.apply(this,arguments);try{const g=grp(ui.gsv)||grp(gsAg());const cnt=k=>S.members.filter(m=>m.group==g.id&&isAct(m)&&mGd(m)==k).length;
  h=h.replace(/(<div class="row gstabs">)/,`<div class="row gdgrp"><span class="tag">${ggName(gGd(g))}</span><span class="st">${gdrName('f')} ${cnt('f')} · ${gdrName('m')} ${cnt('m')} · ${gdrName('x')} ${cnt('x')}</span><label class="st">${GDR_T('Group type','ประเภทวง')} ${gdrSel(gGd(g),`gdrGroupSet(${g.id},this.value)`)}</label></div>$1`)}catch(e){}return h}}

// ---- member profile: gender (shown and editable; Non-binary idols may use either body base) --------------------------------------
function gdrSetM(id,v){const m=get(id);if(!m||!GDR_N[v])return;const g=grp(m.group);if(g&&!gdrOk(g,{gender:v}))return toast(GDR_T(`${g.name} is a ${ggName(gGd(g))}.`,`${g.name} เป็น${ggName(gGd(g))}`),'err');const was=mGd(m);m.gender=v;
 if(v=='m'&&was!='m')m.ap=gdrMaleAp({...m.ap,cd:m.ap&&m.ap.cd});else if(v=='f'&&m.ap&&m.ap.gd=='m'){m.ap={...m.ap};delete m.ap.gd}render()}
function gdrSetBase(id,v){const m=get(id);if(!m||!m.ap)return;m.ap={...m.ap};if(v=='m')m.ap.gd='m';else delete m.ap.gd;render()}
function gdrSetBt(id,v){const m=get(id);if(!m||!m.ap)return;m.ap={...m.ap,bt:+v};render()}
let gdrBtSel=(v,on)=>`<label class="st">${GDR_T('Body type','รูปร่าง')} <select onchange="${on}">${MB_N.map((n,i)=>`<option value="${i}" ${mbBt({bt:v})==i?'selected':''}>${GDR_T(n[0],n[1])}</option>`).join('')}</select></label>`;
function gdrProfRow(m){const g=mGd(m),b=m.ap&&m.ap.gd=='m'?'m':'f';return`<div class="row gdprof"><b>${GDR_T('Gender','เพศ')}</b><select onchange="gdrSetM(${m.id},this.value)">${['f','m','x'].map(k=>`<option value="${k}" ${g==k?'selected':''}>${gdrName(k)}</option>`).join('')}</select>${g=='x'?`<label class="st">${GDR_T('Body base','รูปร่าง')} <select onchange="gdrSetBase(${m.id},this.value)"><option value="f" ${b=='f'?'selected':''}>${GDR_T('Female base','แบบหญิง')}</option><option value="m" ${b=='m'?'selected':''}>${GDR_T('Male base','แบบชาย')}</option></select></label>`:''}${b=='m'?gdrBtSel(m.ap.bt,`gdrSetBt(${m.id},this.value)`,m,'p'+m.id):''}</div>`}
{const f=profHtml;profHtml=function(m,cand){const h=f.apply(this,arguments);try{if(!m)return h;if(cand||!S.members.includes(m))return h.replace(/(<\/h2>)/,`$1<div class="st gdprof">${GDR_T('Gender','เพศ')}: ${gdrName(mGd(m))}</div>`);return h.replace(/(<\/h2>)/,'$1'+gdrProfRow(m))}catch(e){}return h}}

// ---- producer character -------------------------------------------------------------------------------------------------------------
const GDR_PRD_CD={m:()=>{const P=czPiece;return{top:P('shirt','#ffffff'),sleeve:P('long','#2b2f3d'),collar:P('shirtc','#ffffff'),outer:P('jacket','#2b2f3d','#c9ced8','#e8c66a'),bottom:P('trousers','#2b2f3d'),over:{t:'none'},shoes:P('loafers','#3b2a24'),legs:{t:'none'},x:{},a:{},nck:{necktie:P('necktie','#7a2c3b')}}},
 f:()=>{const P=czPiece;return{top:P('blouse','#ffffff'),sleeve:P('long','#2b2f3d'),collar:P('shirtc','#ffffff'),outer:P('jacket','#2b2f3d','#c9ced8','#e8c66a'),bottom:P('pleated','#2b2f3d'),over:{t:'none'},shoes:P('heels','#2b2f3d'),legs:P('stockings','#e9dfd6'),x:{},a:{earrings:P('earrings','#e8c66a')}}}};
const GDR_PRD_OUT=[['suit','Business suit','สูทธุรกิจ'],['smart','Smart casual','สมาร์ทแคชวล'],['casual','Casual','แคชวล']];
function gdrPrdCd(g,o){const P=czPiece,b=GDR_PRD_CD[g=='m'?'m':'f']();if(o=='smart'){b.outer=P('cardigan','#d9c7a8');b.nck={};b.bottom=g=='m'?P('pants','#3a4256'):P('flared','#3a4256')}if(o=='casual'){b.outer={t:'none'};b.top=P('ptee','#f2f2f2');b.collar={t:'none'};b.sleeve=P('short','#f2f2f2');b.nck={};b.bottom=P('pants','#4a5a7a');b.shoes=P('sneakers','#ffffff');b.legs={t:'none'}}return b}
function gdrPrdDef(g){const a=g=='m'?{...gdrMaleAp({hc:0,ec:0,sk:1}),bk:gdrPick(MH_ALL.slice(0,10)),hc:0,bt:2}:{bk:1,ft:1,hc:1,ec:0,ey:1,br:1,bc:-1,mo:0,sk:1};a.cd=gdrPrdCd(g,'suit');a.out='suit';return{gender:g,ap:a}}
function gdrPrd(){const f=ui.ng=ui.ng||{};if(!f.prd)f.prd=gdrPrdDef('m');return f.prd}
function gdrPrdSet(k,v){const P=S&&!ui.t&&ui.mod&&ui.mod.prd?S.prdc:gdrPrd();if(!P)return;if(!P.ap)P.ap=gdrPrdDef(P.gender=='m'?'m':'f').ap;if(k=='gender'){const n=gdrPrdDef(v);P.gender=v;P.ap=n.ap}else if(k=='out'){P.ap.out=v;P.ap.cd=gdrPrdCd(P.gender,v)}else P.ap[k]=+v;if(S&&ui.mod&&ui.mod.prd)ui.mod.h=gdrPrdEdit(S.prdc,1);render()}
function gdrPrdEdit(P,inGame){if(!P)P={};if(!P.ap||typeof P.ap!="object"){const n=gdrPrdDef(P.gender=="m"?"m":"f");P.gender=P.gender||n.gender||"f";P.ap=n.ap}const a=P.ap,sel=(k,L,lab)=>`<label class="st">${lab}<select onchange="gdrPrdSet('${k}',this.value)">${L.map((n,i)=>`<option value="${i}" ${a[k]==i?'selected':''}>${esc(typeof n=='string'?n:n[0])}</option>`).join('')}</select></label>`;
 const m={id:770001,hue:210,name:'Producer',ap:a,_x:1};
 return`<div class="gdprd ${inGame?'':'ttfld'}"><div class="gdprdv">${chFull(m,2,3)}</div><div class="gdprdf"><b>${GDR_T('Producer character','ตัวละครโปรดิวเซอร์')}</b>
 <label class="st">${GDR_T('Gender','เพศ')}<select onchange="gdrPrdSet('gender',this.value)"><option value="m" ${P.gender=='m'?'selected':''}>${gdrName('m')}</option><option value="f" ${P.gender!='m'?'selected':''}>${gdrName('f')}</option></select></label>
 ${P.gender=='m'?gdrBtSel(a.bt,"gdrPrdSet('bt',this.value)",{...m,age:30},'prd'):''}${sel('fc',AP_FCN,GDR_T('Face shape','รูปหน้า'))}${sel('bk',BKN,GDR_T('Hairstyle','ทรงผม'))}${sel('ft',FTN,GDR_T('Fringe','หน้าม้า'))}${sel('hc',HC,GDR_T('Hair color','สีผม'))}${sel('ey',EYN,GDR_T('Eye shape','รูปตา'))}${sel('ec',EC,GDR_T('Eye color','สีตา'))}${sel('br',BRN,GDR_T('Eyebrows','คิ้ว'))}${sel('sk',['Fair','Light','Medium','Tan','Deep'],GDR_T('Skin tone','สีผิว'))}${sel('mo',['Gentle smile','Happy (eyes closed)','Calm','Pout','Sparkle'],GDR_T('Expression','สีหน้า'))}
 <label class="st">${GDR_T('Outfit','ชุด')}<select onchange="gdrPrdSet('out',this.value)">${GDR_PRD_OUT.map(([k,en,th])=>`<option value="${k}" ${a.out==k?'selected':''}>${GDR_T(en,th)}</option>`).join('')}</select></label>
 ${inGame?`<div class="row"><button class="b p" onclick="ui.mod=null;render()">${GDR_T('Done','เสร็จ')}</button></div>`:''}</div></div>`}
if(typeof ttNewHtml=='function'){const f=ttNewHtml;ttNewHtml=function(pg){let h=f.apply(this,arguments);try{const ng=ui.ng=ui.ng||{};
  if(pg=='new'){const grpRow=`<label class="ttfld"><span class="ttn">4</span><span class="ttl"><b>${GDR_T('First group type','ประเภทของวงแรก')}</b><small>${GDR_T('Female, male or mixed-gender idol group. It sets the default audition gender. More groups of any type can be added later.','วงไอดอลหญิง ชาย หรือวงผสม ใช้เป็นค่าเริ่มต้นของเพศผู้สมัครออดิชัน เพิ่มวงประเภทอื่นได้ภายหลัง')}</small>${gdrSel(ng.gg||'f',"ui.ng.gg=this.value")}</span></label>`;
   h=h.replace(/(<p class="st">[^<]*¥50,000,000|<p class="st">ทุนเริ่มต้น)/,grpRow+gdrPrdEdit(gdrPrd(),0)+'$1')}
  else h=h.replace(/(<dt>[^<]*<\/dt><dd>[^<]*<\/dd><dt>[^<]*<\/dt><dd>[^<]*<\/dd><dt>[^<]*<\/dt><dd>[^<]*<\/dd>)/,`$1<dt>${GDR_T('Group type','ประเภทวง')}</dt><dd>${ggName(ng.gg||'f')}</dd><dt>${GDR_T('Producer','โปรดิวเซอร์')}</dt><dd>${gdrName(gdrPrd().gender)}</dd>`)}catch(e){console.error(e)}return h}}
{const f=newGame;newGame=function(o){const ng=ui.ng||{},gg=ng.gg||'f',prd=ng.prd?czClone(ng.prd):gdrPrdDef('m');const r=f.apply(this,arguments);try{if(S&&S.groups[0])S.groups[0].gender=gg;if(S)S.prdc=prd;if(S&&S.auds){}}catch(e){console.error(e)}return r}}
// The producer used to be kept in S.prod, which is the production timeline of the current single: after a load, the core migration read
// it as an old single in production and made an untitled one nobody had planned; a real single overwrote the producer's look.
// Now it is S.prdc. Old saves: move the producer, and take away the untitled single (no title, never announced).
{const f=migrate;migrate=function(){try{if(S&&S._dp)svUnpack(S);if(S&&S.groups)[S,...S.groups.map(g=>g.ctx).filter(Boolean)].forEach(c=>{const P=c.prod,p=c.pj,real=p&&p.status=='producing'&&(p.ann||String(p.title||'').trim());
   if(P&&P.ap){if(!S.prdc)S.prdc={gender:P.gender=='m'?'m':'f',ap:P.ap};c.prod=real?{title:p.title,left:Math.max(0,(p.releaseDay??S.day)-S.day)}:null}
   if(p&&p.status=='producing'&&!real){const o=(c.songs||{})[p.mainId];if(o&&!o.rel&&!(o.slots||[]).some(x=>x!=null))delete c.songs[p.mainId];c.cal=(c.cal||[]).filter(e=>!(e.pid==p.id&&!e.done&&(e.type=='release'||e.type=='concert')));c.pj=null;c.prod=null}})}catch(e){console.error('producer',e)}return f.apply(this,arguments)}}
function gdrPrdCard(){if(!S)return'';if(!S.prdc)S.prdc=gdrPrdDef('m');const P=S.prdc,m={id:770001,hue:210,name:S.producer||'Producer',ap:P.ap,_x:1};
 return`<div class="c gdprdc"><div class="gdprdcv">${pt(m,64)}</div><div><small class="st">${GDR_T('Producer','โปรดิวเซอร์')}</small><b>${esc(S.producer||'')}</b><small class="st">${gdrName(P.gender)} · ${esc(S.co||'')}</small></div><button class="b s" onclick="if(!S.prdc||!S.prdc.ap)S.prdc=gdrPrdDef('m');ui.mod={t:'html',prd:1,h:gdrPrdEdit(S.prdc,1)};render()">${GDR_T('Edit','แก้ไข')}</button></div>`}
if(typeof V.dash=='function'){const f=V.dash;V.dash=function(){const h=f.apply(this,arguments);try{return gdrPrdCard()+h}catch(e){return h}}}

// ---- male outfit collection (presets in the costume library; same mix-and-match pieces) -------------------------------------------
czxAdd('nck','bowtie','Bow tie',{...NK,tags:['Formal','Boys'],ay:47,col:['#1d1d26','#ffffff','#e8c66a'],draw:E=>`<path d="M50 47L44.6 44.4Q43.8 47 44.6 49.6ZM50 47L55.4 44.4Q56.2 47 55.4 49.6Z" fill="${E.f}" stroke="${E.l}" stroke-width=".35" stroke-linejoin="round"/><rect x="48.8" y="45.9" width="2.4" height="2.2" rx=".5" fill="${E.f}" stroke="${E.l}" stroke-width=".3"/>`});
const GDR_MCD=(()=>{const P=czPiece,N=()=>({t:'none'});const mk=(top,sleeve,collar,outer,bottom,shoes,X={},A={},nck={})=>({top,sleeve,collar,outer,bottom,over:N(),shoes,legs:N(),x:X,a:A,nck});
 return[
 ['Everyday','Oversized tee & jeans',mk(P('pteeover','#f4f4f4'),P('short','#f4f4f4'),N(),N(),P('pants','#3d5a86'),P('sneakers','#ffffff'))],
 ['Everyday','Plain tee & shorts',mk(P('ptee','#2b2b33'),P('short','#2b2b33'),N(),N(),P('athshorts','#8a8f9a'),P('sneakers','#ffffff'))],
 ['Everyday','Shirt & trousers',mk(P('shirt','#dfe9f6'),P('long','#dfe9f6'),P('shirtc','#dfe9f6'),N(),P('trousers','#c8b89a'),P('loafers','#6b4a3a'))],
 ['Everyday','Hoodie & joggers',mk(P('hoodie','#8fa8d8'),P('long','#8fa8d8'),N(),N(),P('joggers','#3a3a46'),P('sneakers','#ffffff'))],
 ['Everyday','Sweater & cardigan',mk(P('sweatshirt','#efe6d6'),P('long','#efe6d6'),N(),P('cardigan','#7c8a6a'),P('pants','#4a4a52'),P('loafers','#4a3438'))],
 ['Everyday','Denim jacket',mk(P('ptee','#ffffff'),P('long','#5b7fb0'),N(),P('jacket','#5b7fb0','#ffffff','#c9ced8'),P('pants','#2b2b33'),P('boots','#3b2a24'))],
 ['Japanese idol','Matching group uniform',mk(P('shirt','#ffffff'),P('long','#2c3a6b'),P('shirtc','#ffffff'),P('idoljacket','#2c3a6b','#ffffff','#e8c66a'),P('trousers','#2c3a6b'),P('stageboots','#1d1d26'),{belt:P('belt','#1d1d26','#e8c66a')},{},{necktie:P('necktie','#e2455f')})],
 ['Japanese idol','Military stage outfit',mk(P('shirt','#ffffff'),P('long','#7a1f2b'),P('high','#7a1f2b'),P('idoljacket','#7a1f2b','#e8c66a','#e8c66a'),P('trousers','#1d1d26'),P('stageboots','#1d1d26'),{belt:P('belt','#e8c66a','#1d1d26')},{gloves:P('gloves','#ffffff')})],
 ['Japanese idol','School blazer idol',mk(P('shirt','#ffffff'),P('long','#3a4a6b'),P('shirtc','#ffffff'),P('cropblazer','#3a4a6b','#ffffff','#e8c66a'),P('trousers','#5a5f6e',0,0,{pat:'plaid',pc:'#2c3a6b'}),P('loafers','#3b2a24'),{},{},{necktie:P('necktie','#2c6bd1')})],
 ['Japanese idol','Prince costume',mk(P('shirt','#ffffff'),P('long','#ffffff'),P('frill','#ffffff'),P('coat','#ffffff','#e8c66a','#e8c66a'),P('trousers','#ffffff'),P('stageboots','#ffffff'),{sash:P('sash','#2c6bd1','#e8c66a','#e8c66a'),cape:P('cape','#2c3a6b')},{gloves:P('gloves','#ffffff')})],
 ['Japanese idol','Waistcoat stage set',mk(P('shirt','#f7f2e8'),P('long','#f7f2e8'),P('shirtc','#f7f2e8'),P('vest','#4a2f5e','#e8c66a','#e8c66a'),P('trousers','#4a2f5e'),P('loafers','#1d1d26'),{},{},{bowtie:P('bowtie','#e8c66a')})],
 ['Performance','Black & silver',mk(P('ptee','#1d1d26'),P('long','#1d1d26'),N(),P('jacket','#2b2b33','#c9ced8','#c9ced8'),P('trousers','#1d1d26'),P('stageboots','#1d1d26'),{belt:P('belt','#c9ced8','#1d1d26')},{earrings:P('earrings','#c9ced8'),necklace:P('necklace','#c9ced8')})],
 ['Performance','White & gold elegance',mk(P('shirt','#ffffff'),P('long','#ffffff'),P('high','#ffffff'),P('coat','#ffffff','#e8c66a','#e8c66a'),P('trousers','#ffffff'),P('stageboots','#e8c66a'),{belt:P('belt','#e8c66a','#ffffff')},{gloves:P('gloves','#ffffff')})],
 ['Performance','Rock stage',mk(P('ptee','#2b2b33'),P('short','#2b2b33'),N(),P('jacket','#1d1d26','#a7acb6','#c9ced8'),P('cargo','#3a3a46'),P('boots','#1d1d26'),{belt:P('belt','#a7acb6','#1d1d26')},{earrings:P('earrings','#a7acb6'),choker:P('choker','#1d1d26')})],
 ['Performance','Dance performance',mk(P('jersey','#e2455f'),P('short','#e2455f'),N(),N(),P('joggers','#1d1d26'),P('sneakers','#ffffff'))],
 ['Performance','Colourful pop',mk(P('shirt','#7fd0f0'),P('short','#7fd0f0'),P('shirtc','#ffe066'),P('vest','#ff8fb7','#ffe066','#ffe066'),P('pants','#ffe066'),P('sneakers','#ff8fb7'))],
 ['Formal','Business suit',mk(P('shirt','#ffffff'),P('long','#2b2f3d'),P('shirtc','#ffffff'),P('jacket','#2b2f3d','#c9ced8','#c9ced8'),P('trousers','#2b2f3d'),P('loafers','#1d1d26'),{},{},{necktie:P('necktie','#2c6bd1')})],
 ['Formal','Tuxedo',mk(P('shirt','#ffffff'),P('long','#141418'),P('formal','#ffffff'),P('jacket','#141418','#ffffff','#e8c66a'),P('trousers','#141418'),P('loafers','#141418'),{},{},{bowtie:P('bowtie','#141418')})],
 ['Formal','Three-piece with waistcoat',mk(P('shirt','#eef2f8'),P('long','#4a4f5e'),P('shirtc','#eef2f8'),P('vest','#4a4f5e','#c9ced8','#c9ced8'),P('trousers','#4a4f5e'),P('loafers','#3b2a24'),{},{},{necktie:P('necktie','#7a2c3b')})]]})();
try{GDR_MCD.forEach(([style,name,cd])=>{CZ_PRESETS.push([name,cd]);if(typeof CZ_PRESET_STYLE!='undefined')CZ_PRESET_STYLE[CZ_PRESETS.length-1]='Boys · '+style})}catch(e){console.error('gd presets',e)}
function gdrCasual(){const L=GDR_MCD.filter(x=>x[0]=='Everyday');return czClone(gdrPick(L)[2])}
try{Object.assign(I18N_TH,{'Bow tie':'โบว์ไท','Oversized tee & jeans':'เสื้อยืดโอเวอร์ไซซ์ + ยีนส์','Plain tee & shorts':'เสื้อยืด + กางเกงขาสั้น','Shirt & trousers':'เชิ้ต + กางเกงสแล็ก','Hoodie & joggers':'ฮู้ด + จ็อกเกอร์','Sweater & cardigan':'สเวตเตอร์ + คาร์ดิแกน','Denim jacket':'แจ็กเก็ตยีนส์','Matching group uniform':'ยูนิฟอร์มวง','Military stage outfit':'ชุดสเตจแนวทหาร','School blazer idol':'ชุดไอดอลเบลเซอร์นักเรียน','Prince costume':'ชุดเจ้าชาย','Waistcoat stage set':'ชุดสเตจเสื้อกั๊ก','Black & silver':'ดำ-เงิน','White & gold elegance':'ขาว-ทอง','Rock stage':'ชุดสเตจร็อก','Dance performance':'ชุดแดนซ์','Colourful pop':'ชุดป๊อปสีสด','Business suit':'สูทธุรกิจ','Tuxedo':'ทักซิโด้','Three-piece with waistcoat':'สูทสามชิ้น'})}catch(e){}
// ---- Groups & Teams page: the type is chosen when a group is created and shown / changeable on each group ------------------------
{const f=V.groups;V.groups=function(){let h=f.apply(this,arguments);try{h=h.replace(/(<input id="gn"[^>]*>)/,`$1<label class="st">${GDR_T('Group type','ประเภทวง')} ${gdrSel(ui.gngd||'f','ui.gngd=this.value')}</label>`);
  const g=grp(ui.g)||(S&&S.groups[0]);if(g){const i=h.lastIndexOf(`<h3>${esc(g.name)}</h3>`);if(i>=0){const j=i+`<h3>${esc(g.name)}</h3>`.length;h=h.slice(0,j)+`<div class="row gdgrp"><label class="st">${GDR_T('Group type','ประเภทวง')} ${gdrSel(gGd(g),`gdrGroupSet(${g.id},this.value)`)}</label><span class="st">${GDR_T('Decides who can join this group','กำหนดว่าใครเข้าวงนี้ได้')}</span></div>`+h.slice(j)}}}catch(e){console.error(e)}return h}}
{const f=mkGroup;mkGroup=function(){const n0=S.groups.length,want=ui.gngd||'f',r=f.apply(this,arguments);if(S.groups.length>n0){S.groups[S.groups.length-1].gender=want;ui.gngd=null;render()}return r}}
