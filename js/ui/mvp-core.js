// =====================================================================================
//  MV Production Department — core: six styles, scene sequences, design choices, saved scene sets, quality
// -------------------------------------------------------------------------------------
//  Works on the existing MV object (song.mv = v). New optional fields: v.scenes[i].pu (scene purpose) and .se (season),
//  v.dsn design level · v.prop props · v.crw crew size · v.cov cover composition · v.rel release plan · v.tl timeline.
//  Plans of older saves stay valid; the two-style / one-scene limits of the previous version are lifted here.
// =====================================================================================
const MVP_MAXSC=12;
['cine','concept','loc','sfx'].forEach(k=>{if(!MV2_STY.includes(k))MV2_STY.push(k)});
mv2Fix=v=>{if(v&&v.st=='plan'){if(!MV_STY[v.style])v.style='perf';if(v.style=='perf'){v.story='none'}v.prop=Array.isArray(v.prop)?v.prop:[];v.n2=1}return v};
mvxSync=function(v){if(!Array.isArray(v.scenes)||!v.scenes.length)return;v.scenes=v.scenes.filter(sc=>sc&&mvLoc(sc.id)).slice(0,MVP_MAXSC);if(!v.scenes.length){delete v.scenes;return}v.scenes.forEach(mvxFix);const ov=v.scenes.find(sc=>mvLoc(sc.id).ovs);v.loc=(ov||v.scenes[0]).id;v.sets=Math.max(1,v.scenes.length)};
{const f=mvxOpts;mvxOpts=function(id){const L=mvLoc(id),r=f.apply(this,arguments);if(L&&!L.x&&L.art&&MVX.by[L.art]){const d=MVX.by[L.art];return{tod:d.tod,wx:d.wx,lt:d.lt}}return r}}
{const f=mvxType;mvxType=function(id){const L=mvLoc(id);if(L&&!L.x&&L.art&&MVX.by[L.art])return MVX.by[L.art].type;return f.apply(this,arguments)}}
{const L=mvLoc('dance');if(L)L.art='dancestudio';const M=mvLoc('set');if(M)M.art='cyclorama'}
const mvxCanSeason=id=>{const L=mvLoc(id),d=L&&(L.x||MVX.by[L.art]);return!!d&&d.type=='out'&&!d.trop};
const MVP_MAX=()=>toast(MVP_T(`Up to ${MVP_MAXSC} scenes per MV.`,`หนึ่ง MV มีได้สูงสุด ${MVP_MAXSC} ฉาก`),'err');
const mvpNextPu=v=>{const u=new Set(v.scenes.map(s=>s.pu)),p=MVP_PU.map(x=>x[0]);return p.find(k=>!u.has(k))||'narrative'};
mvxAdd=function(){mvxDo(v=>{if(v.scenes.length>=MVP_MAXSC)return MVP_MAX();const last=v.scenes[v.scenes.length-1],s={...last,pu:mvpNextPu(v)};delete s.fr;v.scenes.push(s);ui.mvxi=v.scenes.length-1;ui.mvxLib=1})};
mvxDup=function(i){mvxDo(v=>{if(v.scenes.length>=MVP_MAXSC)return MVP_MAX();v.scenes.splice(i+1,0,JSON.parse(JSON.stringify(v.scenes[i])));ui.mvxi=i+1})};
mv2RandLoc=function(){const v=mvxEd();if(!v)return;const i=Math.min(ui.mvxi|0,v.scenes.length-1),cur=v.scenes[i].id,used=new Set(v.scenes.map(s=>s.id));let L=MV_LOC.filter(l=>l.x&&l.id!=cur&&!used.has(l.id)&&(ui.mv2ovs||!l.ovs)&&!mvpLoc(l.id).no);const X=L[Math.floor(Math.random()*L.length)];if(X)mvxPick(X.id)};
mv2RandStory=function(){const o=mvSg(ui.mvs);if(!o)return;const v=mvOf(o),g=ui.mvpg||'all';const L=MV_SC.map((x,i)=>i).filter(i=>i!==v.sc&&(g=='all'||(MVP_ST[i]||[])[0]==g));const i=L[Math.floor(Math.random()*L.length)];if(i!=null)mvScPick(i)};
// scene sequence suggested by the story concept (n = 3 short · 6 full)
function mvpSuggest(n){const v=mvxEd();if(!v)return;const c=mvpSt(v.sc);if(!c)return toast(MVP_T('Choose a Story Concept first.','เลือกคอนเซปต์สตอรี่ก่อน'),'err');const pick=n==3?[0,2,5]:c.sc.map((_,i)=>i);
 v.scenes=pick.map(i=>mvxFix({id:'x_'+c.sc[Math.min(i,c.sc.length-1)],tod:['afternoon','afternoon','golden','noon','evening','sunset'][i]||'afternoon',wx:'sunny',lt:'std',pu:MVP_PU[Math.min(i,5)][0]}));v.scenes=v.scenes.filter(s=>!mvpLoc(s.id).no);ui.mvxi=0;mvxSync(v);toast(MVP_T(`${v.scenes.length} suggested scenes added. You can change every one of them.`,`ใส่ฉากแนะนำ ${v.scenes.length} ฉากแล้ว เปลี่ยนได้ทุกฉาก`));render()}
// ---- saved scene combinations (S.mvx.sets) ------------------------------------------------------------------------------------
function mvpSets(){const x=mvxS();if(!Array.isArray(x.sets))x.sets=[];return x.sets}
function mvpSetSave(){const o=mvSg(ui.mvs);if(!o)return;const v=mvOf(o),i=document.getElementById('mvpsn'),n=String(i&&i.value||'').trim().slice(0,40)||`${o.title} · ${mvxScenes(v).length}`;const A=mvpSets();if(A.length>=40)return toast(MVP_T('Delete a saved set first (40 maximum).','ลบชุดฉากเก่าก่อน (สูงสุด 40)'),'err');A.unshift({id:'ms'+(++S.sid),n,sc:JSON.parse(JSON.stringify(mvxScenes(v)))});toast(MVP_T('Scene set saved. It can be used in every MV.','บันทึกชุดฉากแล้ว ใช้กับ MV อื่นได้'));render()}
function mvpSetUse(id){const v=mvxEd(),s=mvpSets().find(x=>x.id==id);if(!v||!s)return;v.scenes=JSON.parse(JSON.stringify(s.sc));ui.mvxi=0;mvxSync(v);render()}
function mvpSetDel(id){const A=mvpSets(),i=A.findIndex(x=>x.id==id);if(i<0)return;ask(MVP_T(`Delete the scene set "${A[i].n}"?`,`ลบชุดฉาก "${A[i].n}"?`),()=>{A.splice(i,1);render()},MVP_T('Delete','ลบ'))}
// ---- design choices -------------------------------------------------------------------------------------------------------------
const MVP_DSN=[['Simple','เรียบง่าย','Essential dressing only','จัดฉากเท่าที่จำเป็น',0],['Detailed','ใส่รายละเอียด','Furniture, signs and dressing made for the MV','ทำเฟอร์นิเจอร์ ป้าย และของตกแต่งเพื่อ MV นี้',90000],['Elaborate','อลังการ','Custom-built pieces for each scene','สร้างชิ้นงานเฉพาะทุกฉาก',240000]];
const MVP_PROP=[['umbrella','Umbrellas','ร่ม',18000],['bike','Bicycles','จักรยาน',45000],['letter','Letters & diary','จดหมายและไดอารี่',12000],['balloon','Balloons','ลูกโป่ง',22000],['car','Vintage car','รถวินเทจ',140000],['inst','Band instruments','เครื่องดนตรี',95000],['flower','Flower arrangements','ดอกไม้จัดฉาก',85000],['lantern','Lanterns & candles','โคมและเทียน',48000],['confetti','Confetti & petals','คอนเฟตติและกลีบดอกไม้',30000],['mirror','Mirrors & glass','กระจก',70000],['neon','Neon signs','ป้ายนีออน',110000],['books','Books & school items','หนังสือและของใช้นักเรียน',25000],['toys','Toys & plush','ของเล่นและตุ๊กตา',35000],['screen','LED screens','จอ LED',180000]];
const MVP_CRW={'-1':['Compact crew','ทีมงานเล็ก',.75],0:['Standard crew','ทีมงานมาตรฐาน',1],1:['Large crew','ทีมงานใหญ่',1.35]};
function mvpSet(k,val){const o=mvSg(ui.mvs);if(!o||!mvGuard(o))return;const v=mvOf(o);if(v.st!='plan')return toast(MVP_T('The budget is confirmed. Press “Revise plan” to change it.','ยืนยันงบแล้ว กด “แก้ไขแผน” ก่อนเปลี่ยน'),'err');
 if(k=='eq'){if(v.eq[val])delete v.eq[val];else v.eq[val]=1}else if(k=='prop'){const i=v.prop.indexOf(val);if(i>=0)v.prop.splice(i,1);else v.prop.push(val)}else if(k=='vfx')v.vfx=cl3(val,0,3);else if(k=='cast')v.cast=cl3(val,0,40);else if(k=='dsn')v.dsn=cl3(val,0,2);else if(k=='crw')v.crw=cl3(val,-1,1);render()}
const cl3=(v,a,b)=>Math.max(a,Math.min(b,Math.round(+v)||0));
{const f=mvHash;mvHash=v=>f(v)+(v.n2?JSON.stringify([v.dsn|0,(v.prop||[]).slice().sort(),v.crw|0,v.sc??null,(v.scenes||[]).map(s=>[s.id,s.tod,s.wx,s.lt,s.se||''])]):'')}
// ---- creative fit -----------------------------------------------------------------------------------------------------------------
//  Quality comes from how well the choices work together, never from the amount spent.
const MVP_SFIT={perf:'mus ins sci cmy',story:'',cine:'dra emo his nos adv',concept:'psy dre drk sci',loc:'adv rom ins his',sfx:'fan mag sci drk dre'};
function mvpFit(o,v){v=v||mvOf(o);const L=mvxScenes(v),D=L.map(s=>mvpLoc(s.id)).filter(Boolean),uq=new Set(L.map(s=>s.id)).size,c=mvpSt(v.sc),r=[];let q=1;const add=(n,th,a)=>{if(Math.abs(a)<.004)return;q+=a;r.push([MVP_T(n,th),a])};
 if(v.style=='story'){if(c){const hit=D.filter(d=>d.gen.includes(c.g)||c.sc.includes(d.id.replace(/^x_/,''))).length/Math.max(1,D.length);add('Scenes that suit the storyline','ฉากเข้ากับสตอรี่',(hit-.4)*.2)}
  const pu=new Set(L.map(s=>s.pu).filter(Boolean)).size;add('Story told in several scenes','เล่าเรื่องหลายฉาก',uq>=3?.05+Math.min(.04,pu*.008):uq==2?.02:-.03)}
 else if(v.style=='perf'){const M=mvSen(o),dn=M.length?M.reduce((a,m)=>a+skV(m,'dance'),0)/M.length:300;add('Dance skill of the lineup','ทักษะเต้นของไลน์อัป',Math.max(-.06,Math.min(.12,(dn-350)/3500)));add('Room to dance','พื้นที่เหมาะกับการเต้น',D.some(d=>d.type!='out'||d.pop>=2)?.02:0);if(uq>4)add('Too many locations for a dance video','สถานที่เยอะเกินไปสำหรับวิดีโอเต้น',-.04)}
 else{const g=MVP_SFIT[v.style].split(' '),hit=D.filter(d=>d.gen.some(x=>g.includes(x))).length/Math.max(1,D.length);add('Locations that suit the style','สถานที่เข้ากับสไตล์',(hit-.35)*.14);add('Variety of images','ความหลากหลายของภาพ',Math.min(.06,(uq-1)*.02))}
 const wrong=L.filter(s=>{const d=mvpLoc(s.id);return d&&d.type=='out'&&['heavy'].includes(s.wx)&&v.style=='perf'}).length;if(wrong)add('Storm scenes make dancing harder','ฉากพายุทำให้เต้นยาก',-.02*wrong);
 if(v.vfx>=2&&(v.style=='sfx'||(c&&/fan|mag|sci|dre/.test(c.g))))add('Effects support the idea','เอฟเฟกต์ช่วยส่งไอเดีย',.03);else if(v.vfx>=3&&['perf','loc'].includes(v.style))add('Heavy effects hide the performance','เอฟเฟกต์หนักจนกลบการแสดง',-.03);
 if((v.prop||[]).length)add('Props with a purpose','พร็อพมีที่มาที่ไป',Math.min(.03,v.prop.length*.012)-(v.prop.length>5?.02*(v.prop.length-5):0));
 const ap=D.length?D.reduce((a,d)=>a+d.pop,0)/D.length:1;add('Location appeal','เสน่ห์ของสถานที่',(ap-1.6)*.03);
 // places the group has just used lose their freshness
 const recent=new Set();mvEvery().forEach(x=>{const w=x.mv;if(x!==o&&w&&w.st=='published'&&S.day-w.pub<365)mvxScenes(w).forEach(s=>recent.add(s.id))});const rep=L.filter(s=>recent.has(s.id)&&mvxType(s.id)!='studio').length;add('Location already used within a year','ใช้สถานที่ซ้ำภายในหนึ่งปี',-Math.min(.06,rep*.02));
 return{q:+Math.max(.78,Math.min(1.28,q)).toFixed(3),r}}
