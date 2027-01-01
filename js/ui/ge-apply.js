// =====================================================================================
//  General Election, phase 1 — announcement & candidate applications (rules)
// -------------------------------------------------------------------------------------
//  Uses what exists: the "General Election Single" (p.ge) is the VOTING TICKET SINGLE, the single after it (p.geNext, lineups from
//  the results) is the ELECTION SINGLE. The announcement is the last part of the Senbatsu announcement (saCommit / saSteps).
//  e.ap = { vt, es: single numbers · ok: plan confirmed · fmt 'vtr'|'pro' · tpl · pol 'open'|'des'|'mix' · des [ids]
//           st 'plan'|'open'|'closed' · open / close: days
//           c {id:{t:'auto'|'vol'|'man', d, n, nm, y, r}} official candidates · no {id:{d,y}} · pd {id: day she decides} }
//  e.parts (voting, costumes, results) always follows e.ap.c. Elections without e.ap that were announced before this
//  system keep the old flow to their end.
// =====================================================================================
const geaT=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const GEA_TPL={curtain:['Grand Curtain','ม่านเวทีใหญ่'],edit:['Editorial','นิตยสาร'],light:['Spotlight','สปอตไลต์']};
const GEA_POL={open:['Open Application','เปิดรับสมัคร'],des:['Designated Candidates','กำหนดตัวผู้สมัคร'],mix:['Open + Mandatory Members','เปิดรับสมัคร + กำหนดตัว']};
const GEA_TY={vol:['Voluntary','สมัครเอง'],auto:['Automatic','อัตโนมัติ'],man:['Mandatory','ถูกกำหนดตัว']};
const GEA_AUTO=3; // the first three elections of every member
const geaAp=e=>e&&e.ap||null;
const geaPre=e=>!!(e&&(e.st=='setup'||e.st=='producing'));
const geaSg=n=>geaT(`${ordN(n)} Single`,`ซิงเกิลที่ ${n}`);
const geaFull=n=>/general\s+election|เลือกตั้ง|総選挙|sousenkyo/i.test(n)?n:geaT(`${n} — General Election`,`${n} — General Election`);
const geaNm=m=>m?(m.stage||m.name):'?';
// ---- the two single numbers ---------------------------------------------------------------------------------------------------------
// a regular single whose Senbatsu is still to be announced
const geaCan=p=>!!p&&saNeed(p)&&!saDone(p)&&!p.rh;
const geaWaitNext=()=>geS().list.some(z=>z.st=='done'&&z.next&&!z.next.applied);
function geaFirst(){const p=S.pj;let n=p?p.num:S.singles.length+1;if(p&&!plAlb(p)&&!geaCan(p))n++;return n+(geaWaitNext()?1:0)}
const geaNums=()=>{const a=geaFirst();return[a,a+1,a+2,a+3]};
function geaVt(ap,n){ap.vt=n;ap.es=n+1}
// release day of the Voting Ticket Single, null while nobody has chosen it
function geaRel(e){if(e.vStart!=null)return e.vStart;const p=gePj(e);if(!p)return null;if(p.releaseDay!=null)return p.releaseDay;return p.relPick!=null&&p.relPick>=seRelMin()?p.relPick:null}
// the next single is reserved for the result of a running election
function geaHold(p){if(!S||!p||p.status!='draft'||p.geNext||plAlb(p)||p.srx)return null;const e=geActive();return e&&e.ap&&e.ap.st!='plan'&&p.num==e.ap.es&&p.ge!=e.id?e:null}
const geaHoldMsg=e=>geaT(`This is the Election Single (${geaSg(e.ap.es)}): its Senbatsu comes from the results of ${e.name}. It can go on after the results are announced.`,`ซิงเกิลนี้คือซิงเกิลเลือกตั้ง (${geaSg(e.ap.es)}) เซ็มบัตสึมาจากผล ${e.name} ทำต่อได้หลังประกาศผล`);
// ---- who can take part, and how often she did ------------------------------------------------------------------------------------------
function geaPool(){return gsJoinMem(gsAg()).filter(geaElig)}
const geaElig=m=>!!m&&m.status!='graduated'&&m.status!='predebut'&&!geGradOut(m)&&!gelCtOut(m)&&!blPgAway(m);
function geaCount(m,but){const s=new Set((m.geRec||[]).map((r,i)=>r.eid!=null?r.eid+'|'+r.name:'#'+i));let n=s.size;const ids=new Set((m.geRec||[]).map(r=>r.eid+'|'+r.name));
 (S.groups||[]).forEach(g=>{const G=gsCtx(g.id,'ge');((G&&G.list)||[]).forEach(e=>{if(!e||e.id==but&&g.id==gsAg()||e.st=='done'||ids.has(e.id+'|'+e.name))return;const inn=e.ap?e.ap.st!='plan'&&e.ap.c[m.id]:e.st!='setup'&&(e.parts||[]).includes(m.id);if(inn)n++})});return n}
// ---- does she want to run? 50 and more = yes ---------------------------------------------------------------------------------------------
const GEA_Y={amb:['ambition','ความทะเยอทะยาน'],conf:['confidence','ความมั่นใจ'],pop:['current popularity','ความนิยมตอนนี้'],prev:['her last election result','ผลเลือกตั้งครั้งก่อน'],mh:['mental condition','สภาพจิตใจ'],loy:['loyalty to the group','ความผูกพันกับวง'],goal:['her career goals','เป้าหมายในอาชีพ'],comp:['her competitive nature','นิสัยชอบแข่งขัน'],run:['many elections already','ลงเลือกตั้งมาหลายครั้งแล้ว'],fut:['thoughts about her future','กำลังคิดเรื่องอนาคต']};
function geaWill(m,n){const R=relRp(m),G=glfInit(m),w=wlOf(m),P=m.pers||'',rec=(m.geRec||[]).slice().sort((a,b)=>(a.ed||0)-(b.ed||0)).at(-1),F={};
 F.amb=((G.z.a||.9)-.95)*36;F.conf=({Genki:6,Serious:3,Cool:4,Elegant:2,Airhead:0,Shy:-9}[P]||0)+(1-(R.sens||1))*10+((m.mor??60)-60)*.08;F.pop=Math.max(-10,Math.min(13,((m.pop||0)-42)*.28));
 F.prev=!rec?0:(rec.rank?(rec.rank<=7?13:rec.rank<=16?9:3):-11)+(rec.change>0?4:rec.change<-5?-6:0);F.mh=((w.mh??70)-78)*.3;F.loy=((m.loy??50)-62)*.24;
 const g=(G.g||[]);F.goal=(g.includes('ge')?12:0)+(g.includes('sen')||g.includes('cen')?5:0)-(!g.some(k=>['ge','sen','cen','fan'].includes(k))?7:0);F.comp=((R.comp||1)-1)*30;if(n>=6)F.run=-Math.min(14,(n-5)*2.5);if(G.st)F.fut=-12;
 const s=Math.max(0,Math.min(100,53+Object.values(F).reduce((a,b)=>a+(b||0),0)+(Math.random()*20-10))),yes=s>=50,y=Object.entries(F).sort((a,b)=>yes?b[1]-a[1]:a[1]-b[1])[0][0];return{s:Math.round(s),yes,y}}
// ---- a member who has to run although she does not want to -----------------------------------------------------------------------------------
const GEA_SAY={soft:[["If it's been decided… I'll do it. I'm just scared of seeing my number.","ถ้าตัดสินใจแล้ว… หนูจะลงค่ะ แค่กลัวตอนเห็นคะแนนตัวเอง"],["I couldn't say it in front of everyone, but I didn't want to run this year.","หนูไม่กล้าพูดต่อหน้าทุกคน แต่ปีนี้หนูไม่อยากลงเลยค่ะ"]],
 firm:[["I would have liked to be asked first. I'll stand there, but not with a smile yet.","อย่างน้อยอยากให้ถามกันก่อนค่ะ หนูจะลง แต่ตอนนี้ยังยิ้มไม่ออก"],["I had my reasons for not running. Nobody wanted to hear them.","หนูมีเหตุผลที่ไม่อยากลง แต่ไม่มีใครอยากฟังเลยค่ะ"]],
 calm:[["I understand the decision. It still isn't the one I would have made.","หนูเข้าใจการตัดสินใจนี้ค่ะ แต่ถ้าเลือกเองหนูคงไม่เลือกแบบนี้"],["I'll do my work. Please don't ask me to look happy about it.","หนูจะทำหน้าที่ให้ดีค่ะ แต่ขออย่าให้ต้องทำเป็นดีใจ"]],
 bright:[["Ahaha… so I'm in. I thought I could just cheer for everyone this time.","แหะๆ… สรุปหนูต้องลงสินะคะ นึกว่ารอบนี้จะได้เชียร์คนอื่นอย่างเดียว"],["I'll be cheerful tomorrow. Today I'm a little down, okay?","พรุ่งนี้หนูจะร่าเริงค่ะ วันนี้ขอซึมก่อนนิดนึงนะคะ"]],
 loy:[["I don't want to run, but if the group needs me, I won't run away from it.","หนูไม่อยากลง แต่ถ้าวงต้องการหนู หนูจะไม่หนีค่ะ"]],far:[["So that's how decisions are made here. I'll remember it.","ที่นี่ตัดสินใจกันแบบนี้เองสินะคะ หนูจะจำไว้"]]};
function geaFriend(e,m){let b=null,bx=54;try{for(const id in e.ap.c){if(+id==m.id)continue;const v=prBond(m.id,+id);if(v!=null&&v>bx&&get(+id)){bx=v;b=get(+id)}}}catch(x){}return b}
function geaForce(e,m,W,late){const R=relRp(m),w=wlOf(m),loy=m.loy??50,k=Math.max(.15,Math.min(1,(50-W.s)/34)),fr=geaFriend(e,m),tone=typeof WLTONE=='function'?WLTONE(m):'calm';
 const dmh=Math.max(1,Math.round((2+9*k)*(R.sens||1)*(fr?.7:1)*(late?1.25:1)*((w.mh??70)<45?1.2:1))),dl=Math.max(1,Math.round((1+7*k)*(loy>=75?.6:loy<35?1.3:1)*(R.ind||1)*(late?1.25:1)));
 const mood=k<.3?'Nervous':tone=='firm'?'Frustrated':tone=='soft'?(k>.65?'Sad':'Pressured'):tone=='bright'?'Disappointed':k>.65?'Disappointed':'Pressured';
 const L=loy>=75?GEA_SAY.loy.concat(GEA_SAY[tone]||GEA_SAY.calm):loy<35?GEA_SAY.far:GEA_SAY[tone]||GEA_SAY.calm;let l=L[Math.floor(Math.random()*L.length)].slice();if(fr){l[0]+=` At least ${geaNm(fr)} will be there too.`;l[1]+=` อย่างน้อย${geaNm(fr)}ก็ลงด้วยกัน`}
 wlAdj(m,{mh:-dmh},'General Election');m.loy=cl(loy-dl);(m.loyLog=m.loyLog||[]).push({day:S.day,d:-dl,why:'General Election'});if(m.loyLog.length>12)m.loyLog.shift();wlMood(m,mood,Math.round(4+8*k));
 wlLog(m,{t:'ge',txt:`Designated as a mandatory candidate of ${e.name} against her wish (Mental −${dmh}, Loyalty −${dl}).`});return{mood,l,mh:dmh,loy:dl,fr:fr?fr.id:null}}
const geaLine=(m,l)=>{const s=geaT(l[0],l[1]);return geaT(0,1)&&m&&m.gender=='m'?thMan(s,[]):s};
// ---- registration: once registered, a candidate stays one -------------------------------------------------------------------------------------
function geaReg(e,m,t,W,day,late){const ap=e.ap;if(!m||ap.c[m.id])return null;const n=geaCount(m,e.id),o=ap.c[m.id]={t,d:day??S.day,n,nm:geaNm(m)};if(W)o.y=W.y;delete ap.no[m.id];delete ap.pd[m.id];
 if(t=='man'&&n>=GEA_AUTO&&W&&!W.yes)o.r=geaForce(e,m,W,late);return o}
function geaDecide(e,m){const W=geaWill(m,geaCount(m,e.id));delete e.ap.pd[m.id];if(W.yes)geaReg(e,m,'vol',W);else e.ap.no[m.id]={d:S.day,y:W.y,s:W.s};return W.yes}
// the Producer may name further members while applications are open (policies with designated members)
function geaName(e,ids){const ap=e.ap,out=[];if(ap.st!='open'||ap.pol=='open')return out;ids.forEach(id=>{const m=get(id);if(!geaElig(m)||ap.c[id])return;const no=ap.no[id],W=no?{s:no.s??30,yes:false,y:no.y}:geaWill(m,geaCount(m,e.id));if(!ap.des.includes(id))ap.des.push(id);const o=geaReg(e,m,'man',W,S.day,!!no);if(o)out.push(id)});geaSync(e);return out}
function geaFill(e,day){const ap=e.ap,rel=geaRel(e),D=new Set(ap.des),P=geaPool();
 P.filter(m=>!ap.c[m.id]&&!D.has(m.id)&&geaCount(m,e.id)<GEA_AUTO).forEach(m=>geaReg(e,m,'auto',null,day));
 P.filter(m=>!ap.c[m.id]&&D.has(m.id)&&ap.pol!='open').forEach(m=>geaReg(e,m,'man',geaWill(m,geaCount(m,e.id)),day));
 if(ap.pol!='des')P.forEach(m=>{if(!ap.c[m.id]&&!ap.no[m.id]&&ap.pd[m.id]==null){const last=rel!=null?Math.max(day,rel-1):day+21;ap.pd[m.id]=Math.min(last,day+Math.floor(Math.random()*16))}})}
function geaSync(e){if(!e.ap||!geaPre(e))return;if(e.ap.st=='plan'){e.parts=[];return}e.parts=Object.keys(e.ap.c).map(Number).filter(id=>{const m=get(id);return m&&m.status!='graduated'})}
function geaOpen(e,p,day){const ap=e.ap;if(ap.st!='plan')return false;ap.st='open';ap.open=day;ap.pid=p&&p.sa&&p.sa.pid||null;if(ap.pol=='open')ap.des=[];ap.des=ap.des.filter(id=>geaElig(get(id)));geaFill(e,day);geaSync(e);return true}
function geaClose(e,day){const ap=e.ap;if(!ap||ap.st!='open')return false;geaFill(e,S.day);if(ap.pol!='des')geaPool().forEach(m=>{if(!ap.c[m.id]&&!ap.no[m.id])geaDecide(e,m)});ap.pd={};ap.st='closed';ap.close=day??S.day;geaSync(e);
 toast(geaT(`${e.name}: applications are closed. ${Object.keys(ap.c).length} official candidates.`,`${e.name}: ปิดรับสมัครแล้ว ผู้สมัครอย่างเป็นทางการ ${Object.keys(ap.c).length} คน`));return true}
// ---- keeping plan and singles together ----------------------------------------------------------------------------------------------------------
function geaNewAp(vt){const ap={v:1,ok:0,fmt:'vtr',tpl:'curtain',pol:'open',des:[],st:'plan',c:{},no:{},pd:{}};geaVt(ap,vt);return ap}
function geaFix(e){if(!e||!geaPre(e))return;const p=S.pj;
 if(!e.ap){if(e.st!='setup')return;const q=gePj(e);if(q&&saDone(q))return; // announced before this system existed
  e.ap=geaNewAp(q?q.num:geaFirst());e.ap.des=(e.parts||[]).slice()}
 const ap=e.ap;
 if(ap.st=='plan'){const f=gePj(e)&&geaCan(p)?p.num:geaFirst();if(ap.vt<f){geaVt(ap,f);toast(geaT(`${e.name}: the Voting Ticket Single is now the ${geaSg(ap.vt)}, the Election Single the ${geaSg(ap.es)}.`,`${e.name}: ซิงเกิลแนบบัตรโหวตเลื่อนเป็น${geaSg(ap.vt)} และซิงเกิลเลือกตั้งเป็น${geaSg(ap.es)}`))}}
 if(p&&p.status=='draft'){if(p.ge==e.id&&(p.num!=ap.vt||plAlb(p)))delete p.ge;else if(!p.ge&&p.num==ap.vt&&!plAlb(p)&&!p.geNext&&!p.jk&&!p.rh&&!p.srx&&(ap.st=='plan'?ap.ok&&geaCan(p):e.st=='setup'))p.ge=e.id}
 geaSync(e)}
const geaCtxs=fn=>(S.groups||[]).forEach(g=>{if(!g||g.dis)return;const G=gsCtx(g.id,'ge');if(!G||!(G.list||[]).some(geaPre))return;gsWith(g.id,()=>{try{const e=geActive();if(geaPre(e))fn(e,g)}catch(x){console.error('ge-apply',x)}})});
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{geaCtxs(e=>{geaFix(e);const ap=e.ap;if(!ap||ap.st=='plan')return;if(ap.st=='open'){const rel=geaRel(e);if(rel!=null&&S.day>=rel)geaClose(e,rel);else{geaFill(e,S.day);for(const id in ap.pd)if(ap.pd[id]<=S.day){const m=get(+id);if(geaElig(m))geaDecide(e,m);else delete ap.pd[id]}geaSync(e)}}
  if(e.st=='setup'){const cd=gelCer(e);e.parts.forEach(id=>{const m=get(id);if(m&&m.ct&&m.ct.end<cd+30)m.ct.end=cd+30})}})}catch(x){console.error('ge-apply',x)}return r}}
{const f=geNew;geNew=function(){const n=geS().list.length,r=f.apply(this,arguments);try{const e=geActive();if(e&&geS().list.length>n){e.ap=geaNewAp(geaFirst());e.parts=[];render()}}catch(x){console.error(x)}return r}}
{const f=newPj;newPj=function(){const r=f.apply(this,arguments);try{geaFix(geActive())}catch(x){console.error(x)}return r}}
// the announcement: only saCommit() announces a Senbatsu, the election follows in the same event
{const f=saCommit;saCommit=function(p,day){let e=null;try{geaFix(geActive());e=p&&geGet(p.ge);if(!e||!e.ap||e.ap.st!='plan'||!e.ap.ok)e=null}catch(x){console.error(x)}const a=f.apply(this,arguments);
 try{if(a&&e){const ap=e.ap;a.ge={id:e.id,n:e.name,vt:ap.vt,es:ap.es,fmt:ap.fmt,tpl:ap.tpl,pol:ap.pol};geaOpen(e,p,a.day);const L=Object.values(ap.c);a.ge.c=[L.filter(z=>z.t=='auto').length,L.filter(z=>z.t=='man').length];a.ge.rel=geaRel(e);if(!SAO)toast(geaT(`${e.name} was announced. Candidate applications are open.`,`ประกาศ ${e.name} แล้ว เปิดรับสมัครผู้ลงเลือกตั้ง`))}
  else if(a)geaFix(geActive())}catch(x){console.error('ge-apply',x)}return a}}
{const f=saErrs;saErrs=function(p){const r=f.apply(this,arguments);try{const e=p&&geGet(p.ge);if(e&&e.ap&&e.ap.st=='plan'&&!e.ap.ok)r.push(geaT('Confirm the plan of the General Election first (General Election page).','ยืนยันแผนการเลือกตั้งก่อน (หน้าการเลือกตั้ง)'));const h=geaHold(p);if(h)r.push(geaHoldMsg(h))}catch(x){console.error(x)}return r}}
// closing: before anything of the voting starts, whatever brought the release day
{const f=geStartVoting;geStartVoting=function(e){try{if(e&&e.ap&&e.st=='producing'){geaClose(e,S.day);geaSync(e)}}catch(x){console.error(x)}return f.apply(this,arguments)}}
{const f=startSingle;startSingle=function(){const h=geaHold(S.pj);if(h)return toast(geaHoldMsg(h),'err');return f.apply(this,arguments)}}
{const f=reqs;reqs=function(p){const r=f.apply(this,arguments);try{const h=geaHold(p);if(h)r.unshift(geaHoldMsg(h))}catch(x){}return r}}
{const f=geErr;geErr=function(e){const r=f.apply(this,arguments);return e&&e.ap?r.filter(x=>!/^Register at least one|^Some registered members/.test(x)):r}}
// registered candidates are bound like the participants of the old flow: no graduation before the results, no withdrawal
{const f=gelRun;gelRun=function(mid){const r=f.apply(this,arguments);if(r)return r;try{return(geS().list||[]).find(e=>e&&e.st=='setup'&&e.ap&&e.ap.st!='plan'&&e.ap.c[mid])||null}catch(x){return null}}}
{const f=gelCer;gelCer=function(e){if(e&&e.ap&&e.vEnd==null&&!(e.cer&&e.cer.day)){if(e.cerPlan&&e.cerPlan.day)return e.cerPlan.day;const r=geaRel(e);return geEnd(r!=null?r:S.day+28)}return f.apply(this,arguments)}}
const geaNoMsg=()=>toast(geaT('Official candidates are registered through applications and cannot be withdrawn.','ผู้สมัครลงทะเบียนผ่านระบบรับสมัคร และถอนตัวไม่ได้'),'err');
{const f=geTog;geTog=function(){const e=geActive();if(e&&e.ap)return geaNoMsg();return f.apply(this,arguments)}}
{const f=geAll;geAll=function(){const e=geActive();if(e&&e.ap)return geaNoMsg();return f.apply(this,arguments)}}
{const f=geLink;geLink=function(){const e=geActive();if(e&&e.ap)return goView('ge');return f.apply(this,arguments)}}
{const f=geUnlink;geUnlink=function(){const e=geActive();if(e&&e.ap&&e.ap.st!='plan')return toast(geaT('The Voting Ticket Single was announced and cannot be changed.','ประกาศซิงเกิลแนบบัตรโหวตแล้ว เปลี่ยนไม่ได้'),'err');if(e&&e.ap)e.ap.ok=0;return f.apply(this,arguments)}}
{const f=geCanCancel;geCanCancel=function(e){return!!(e&&!(e.ap&&e.ap.st!='plan'))&&f.apply(this,arguments)}}
