// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Acting (shared by Drama Studio and the external Acting Bookings)
// -------------------------------------------------------------------------------------
//   · Acting Skill (m.act.sk, 0–100) and Acting Talent (m.act.tl) next to the existing acting record m.act = {xp, ap, works[]}.
//     Skill only grows through real acting work and is awarded once, when filming wraps (p.xpd).
//   · Filming schedule: every cast member has individual filming days p.fs[mid] = {need, days[], dn[], ms, mv}. Each day is a
//     normal reservation in the shared schedule (gsSched, type 'film', act 'film:<production>'), so External Events, Concerts,
//     Matsuri and Theater see it. A missed day (leave, no energy, another commitment) moves to the next free day.
//   · Fans: only after release, once per released episode (p.air.eps[i].nf / .by), as Casual fans in the existing fan database.
//   · Actors of other agencies (male idols of the rival groups in S.ind) can be cast; they are looked up, never copied into S.members.
// =====================================================================================
const acD=d=>typeof tr=='function'?tr(jd(d)):jd(d); // date in the language of the screen
const AT=CV_T,acCl=(v,a,b)=>Math.max(a,Math.min(b,v));
const AC_TL={low:['Low','ต่ำ',.55],normal:['Normal','ปกติ',1],high:['High','สูง',1.5],natural:['Natural','พรสวรรค์',2.1]};
const AC_LV=[[86,'Master Actor','นักแสดงระดับตำนาน'],[71,'Professional','มืออาชีพ'],[51,'Exceptional','โดดเด่น'],[31,'Naturally Skilled','ฝีมือดี'],[16,'Some Acting Ability','พอแสดงได้'],[0,'Beginner','มือใหม่']];
const acLv=s=>{const l=AC_LV.find(x=>s>=x[0])||AC_LV.at(-1);return AT(l[1],l[2])};
const acTl=m=>{const t=AC_TL[drAct(m).tl]||AC_TL.normal;return AT(t[0],t[1])};
const AC_RT={lead:['Main Role','บทหลัก'],second:['Second Lead','บทนำรอง'],sup:['Supporting Role','บทสมทบ'],guest:['Guest Role','บทรับเชิญ'],extra:['Extra Role','ตัวประกอบ']};
const acRole=r=>{const x=AC_RT[r]||AC_RT.sup;return AT(x[0],x[1])};
const acHash=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const acOwn=id=>get(id)||(S.alumni||[]).find(m=>m.id==id)||null;
const acP=id=>/^AB/.test(String(id))?acbGet(id):drGet(id);
const acHM=(typeof gsHM=='function')?gsHM:(n=>`${Math.floor(n/60)}:00`);
// ---- 1. skill & talent (generated once per person, then saved with the member) ---------------------------------------------------
function acInit(m){const A=m.act,r=mulb(acHash(`${m.id}|${m.name||''}|${(m.bd&&(m.bd.d||m.bd))||m.age||''}`)|0);r();const x=r(),y=r(),z=r();
 let sk=x<.7?y*15.4:x<.9?16+y*14.4:x<.98?31+y*19.4:51+y*14;sk+=Math.min(40,Math.sqrt(A.xp||0)*2.6); // earlier acting work of an old save counts
 A.sk=+Math.min(95,sk).toFixed(1);A.tl=z<.22?'low':z<.72?'normal':z<.94?'high':'natural'}
function acInitAll(){if(!S||!Array.isArray(S.members))return;S.members.forEach(m=>{try{drAct(m)}catch(e){}})}
// what she delivers on screen: skill first, a little stage presence and personality
function acPerf(m){if(!m)return 0;const A=drAct(m),T=m.traits||[],P={Elegant:4,Cool:3,Serious:5,Shy:-2,Genki:2,Airhead:-1}[m.pers]||0;return acCl(14+(A.sk||0)*.8+(+m.variety||0)/1000*12+P+(T.includes('Expressive')?4:0),5,100)}
const AC_RX={lead:1,second:.8,sup:.6,guest:.7,extra:.25};
function acGain(m,role,days,big,q){const A=drAct(m),t=(AC_TL[A.tl]||AC_TL.normal)[2],eff=days*(AC_RX[role]||.5),n=(A.works||[]).length,first=1+.2/(1+n);
 let g=5.2*(1-Math.exp(-eff/22))*t*Math.pow(Math.max(0,1-(A.sk||0)/105),1.1)*first*(.88+.24*(q==null?.5:q))*(big?1.08:1);g=Math.min(g,A.tl=='natural'?9:6);
 A.sk=+Math.min(100,(A.sk||0)+g).toFixed(1);A.xp=Math.round((A.xp||0)+eff*(4+4*(AC_RX[role]||.5)));return +g.toFixed(1)}
// ---- 2. actors of other agencies ------------------------------------------------------------------------------------------------
let AC_NPC={k:'',m:new Map()};
function acNpcList(){try{const A=(S.ind&&S.ind.A)||{},L=[];Object.values(A).forEach(a=>{if(!a||a.st=='disbanded'||a.cat=='player'||indSexOf(a)!='m')return;(a.mx||[]).forEach((s,i)=>{if(s&&s.pid&&s.st!='grad')L.push([s.pid,a,s])})});return L}catch(e){return[]}}
function acNpcMake(id,nm,ap0,agency,o){const r0=Math.random,r=mulb(id|0);r();let a;try{if(ap0&&ap0.gd=='m'&&ap0.cd)a=ap0;else{Math.random=r;a=gdrMaleAp(ap0||{})}}catch(e){a=ap0||{gd:'m'}}finally{Math.random=r0}
 return{id,name:nm,ap:a,npc:1,agency,gender:'m',pers:o.pers||'Cool',pop:o.pop||30,fans:0,variety:0,cha:o.cha||0,age:o.age||20,hue:o.hue||210,status:'npc',traits:[],bgc:`hsl(${o.hue||210},45%,86%)`,act:{sk:o.sk||20,tl:'normal',xp:0,ap:0,works:[]}}}
function acNpc(id){id=+id;if(!(id>=900000))return null;const c=AC_NPC.m.get(id);if(c&&c._s===S)return c;let n=null;const f=acNpcList().find(x=>x[0]==id);
 if(f){const[,a,s]=f,h=acHash(id);n=acNpcMake(id,s.nm,s.apm||s.ap,a.nm,{pers:s.per,pop:indStarPop(a,s),sk:Math.round(12+(s.va||50)*.45+h%18),age:18+h%9,hue:h%360})}
 else{let sn=null;((S.drama&&S.drama.list)||[]).some(p=>(p.cast||[]).some(x=>x.mid==id&&x.npc&&(sn=x.npc)));if(sn)n=acNpcMake(id,sn.nm,sn.ap,sn.ag,{sk:sn.sk,pop:sn.pop,hue:acHash(id)%360})}
 if(n){Object.defineProperty(n,'_s',{value:S,enumerable:false});AC_NPC.m.set(id,n)}return n}
const AC_FEE={lead:4000000,second:2000000,sup:1500000,guest:800000,extra:150000};
const acNpcFee=p=>(p.cast||[]).reduce((a,c)=>{if(!(c.mid>=900000))return a;const n=acNpc(c.mid);return a+Math.round((AC_FEE[c.role]||0)*(.5+((n&&n.pop)||30)/60)/100000)*100000},0);
// ---- 3. casting rules & character names ----------------------------------------------------------------------------------------
function acLeadErr(d,mid,role){if(role!='lead'||(d.type!='gl'&&d.type!='bl'))return'';const m=drM(mid),g=m?mGd(m):'f';
 if(d.type=='gl'&&g=='m')return AT(`${drNm(m)}: the Main Roles of a GL Series are female. Choose another role category.`,`${drNm(m)}: บทหลักของซีรีส์ GL เป็นผู้หญิง เลือกบทประเภทอื่นได้`);
 if(d.type=='bl'&&g=='f')return AT(`${drNm(m)}: the Main Roles of a BL Series are male. Choose another role category.`,`${drNm(m)}: บทหลักของซีรีส์ BL เป็นผู้ชาย เลือกบทประเภทอื่นได้`);return''}
const AC_CHF=['Haruka','Yui','Akari','Mio','Rin','Sakura','Hina','Kaede','Nanami','Ayaka','Chihiro','Misaki','Tsubaki','Koharu','Shiori','Emi','Reina','Fuyuko','Natsuki','Kotone'],AC_CHM=['Ren','Haruto','Sora','Riku','Yuto','Kaito','Minato','Hayato','Akira','Tsubasa','Ryo','Shun','Kei','Makoto','Naoki','Itsuki','Daichi','Yamato','Leo','Asahi'],AC_CHL=['Aizawa','Kirishima','Minase','Takanashi','Shirogane','Hoshino','Amamiya','Kuroda','Tachibana','Sakamoto','Mochizuki','Fujimori','Kanzaki','Himuro','Asakura','Nagase','Shinozaki','Uehara'];
function acChGen(g,used,seed){const F=g=='m'?AC_CHM:AC_CHF;let i=seed>>>0;for(let t=0;t<40;t++){const n=`${F[(i+t*7)%F.length]} ${AC_CHL[((i>>>5)+t*5)%AC_CHL.length]}`;if(!used.includes(n))return n}return F[i%F.length]}
function acChName(d,mid){return acChGen(mGd(drM(mid)),(d.cast||[]).map(c=>c.ch),acHash(`${mid}|${d.title||d.type}|${S.day}`))}
// ---- 4. filming schedule --------------------------------------------------------------------------------------------------------
const acKey=p=>'film:'+p.id,AC_S=480,AC_E=1200;
// filming days of one role inside a window of `len` days (a Main Role does not film every day)
function acNeed(role,len,nLead){if(role=='lead')return Math.max(1,Math.round(len*(nLead>2?Math.max(.3,.6*Math.sqrt(2/nLead)):.6)));if(role=='second')return Math.max(1,Math.round(len*.42));if(role=='sup')return Math.max(1,Math.round(len*.3));if(role=='guest')return acCl(Math.round(len*.05),1,3);return acCl(Math.round(len*.08),1,4)}
// days when she is free: existing commitments are never moved; Theater days are used last (Theater then replaces her)
function acFree(mid,a,b,need,seed,key,skip){const C=[],th=new Set(),bz=new Map();try{C.push(...gsCommits(mid,a,b))}catch(e){}
 C.forEach(c=>{if(key&&c.id==key)return;if(c.src=='th')th.add(c.day);else if((c.s??0)<AC_E&&AC_S<(c.e??1440)&&!bz.has(c.day))bz.set(c.day,c)});
 const r=mulb(seed|0);r();const cand=[];for(let d=a;d<=b;d++){const j=r();if(bz.has(d)||(skip&&skip.includes(d)))continue;cand.push([d,(th.has(d)?2:0)+j])}
 cand.sort((x,y)=>x[1]-y[1]);const pick=new Set(skip||[]),out=[],run=d=>{let n=1;for(let i=d-1;pick.has(i);i--)n++;for(let i=d+1;pick.has(i);i++)n++;return n};
 [4,6,99].forEach(lim=>{cand.forEach(([d])=>{if(out.length>=need||pick.has(d)||run(d)>lim)return;pick.add(d);out.push(d)})});out.sort((x,y)=>x-y);
 return{days:out,th:out.filter(d=>th.has(d)),bz:[...bz.values()].sort((x,y)=>x.day-y.day)}}
function acRes(p,c,day){const m=get(c.mid);if(!m)return;const R=gsSched(),k=acKey(p);if(R.res.some(z=>z.act==k&&z.mid==m.id&&z.day==day&&z.st=='ok'))return;
 R.res.push({id:'R'+(++R.seq),mid:m.id,gid:typeof gsGid=='function'?gsGid(m):m.group,act:k,type:'film',label:`🎬 Filming — ${p.title} (${(AC_RT[c.role]||AC_RT.sup)[0]})`,day,s:AC_S,e:AC_E,st:'ok'})}
function acResSet(p,mid,day,st){const k=acKey(p);gsSched().res.forEach(z=>{if(z.act==k&&z.mid==mid&&z.day==day&&z.st=='ok')z.st=st})}
function acClear(p){const k=acKey(p);gsSched().res.forEach(z=>{if(z.act==k&&z.st=='ok')z.st='cx'})}
function acPlanOne(p,c,a,len,need){const seed=acHash(p.id+'|'+c.mid);let P=acFree(c.mid,a,a+len-1,need,seed,acKey(p));if(P.days.length<need){const Q=acFree(c.mid,a+len,a+len+9,need-P.days.length,seed+1,acKey(p));P={days:[...P.days,...Q.days],th:[...P.th,...Q.th],bz:P.bz,late:Q.days.length}}return P}
// Drama Studio: made when a production enters the Filming stage
function acStudioPlan(p,frac){const f=frac==null?1:frac,len=Math.max(2,Math.round(p.dd.film*f)),n=drCast(p,'lead').length;p.fs=p.fs||{};
 (p.cast||[]).forEach(c=>{const m=get(c.mid);if(!m||!isPlay(m)||p.fs[c.mid])return;const need=Math.max(1,Math.round(acNeed(c.role,p.dd.film,n)*f)),P=acPlanOne(p,c,S.day+1,len,need);
  p.fs[c.mid]={need:Math.max(P.days.length,0),days:P.days,dn:[],ms:0};P.days.forEach(d=>acRes(p,c,d))});
 acEpSet(p);p.log.push({d:S.day,t:'Filming schedule made for every cast member'})}
// which episodes a character appears in (0-based; Main Roles: all)
function acEpSet(p){const N=Math.max(1,p.eps|0),r=mulb(acHash(p.id+'ep')|0);r();(p.cast||[]).forEach(c=>{if(c.ep||c.role=='lead')return;if(N==1)return c.ep=[0];const k=c.role=='second'?Math.ceil(N*.9):c.role=='sup'?Math.max(1,Math.round(N*(.55+r()*.35))):c.role=='guest'?(N>6&&r()<.35?2:1):Math.min(N,1+Math.floor(r()*3)),A=Array.from({length:N},(_,i)=>i).sort(()=>r()-.5);c.ep=A.slice(0,k).sort((a,b)=>a-b)})}
const acFilmDone=p=>Object.values(p.fs||{}).every(f=>f.out||f.dn.length>=f.need);
function acFilmDay(p){(p.cast||[]).forEach(c=>{const f=(p.fs||{})[c.mid],m=get(c.mid);if(!f||f.out)return;if(!m||!isPlay(m)){f.out=1;f.need=f.dn.length;f.days=f.dn.slice();const k=acKey(p);gsSched().res.forEach(z=>{if(z.act==k&&z.mid==c.mid&&z.st=='ok')z.st='cx'});return}
  const end=(p.fend||S.day)+14;
  f.days.filter(d=>d<=S.day&&!f.dn.includes(d)).sort((a,b)=>a-b).forEach(d=>{let why='';if(d<S.day)why='late';else if(wlAway(m)||(typeof xeOk=='function'&&!xeOk(m)))why='leave';else if((+m.en||0)<4)why='tired';else{try{if(gsCommits(m.id,d,d).some(x=>x.src!='th'&&x.id!=acKey(p)&&(x.s??0)<AC_E&&AC_S<(x.e??1440)))why='busy'}catch(e){}}
   if(!why){f.dn.push(d);acResSet(p,m.id,d,'done');let run=1;while(f.dn.includes(d-run))run++;
    const x=Math.round({lead:12,second:10,sup:9,guest:8,extra:5}[c.role]*(1+.12*Math.max(0,run-2)));m.en=Math.max(0,(+m.en||0)-x);
    try{wlWork([m.id],{load:Math.round(x*.35),str:run>3?2:run>1?.6:.2,ph:run>3?-1.2:-.3,mh:run>4?-.8:c.role=='lead'?.1:.2},'Drama filming')}catch(e){}return}
   // the day is not lost: it moves to her next free day
   acResSet(p,m.id,d,'cx');f.days=f.days.filter(q=>q!=d);f.ms=(f.ms||0)+1;const from=S.day+(why=='late'?1:why=='busy'?1:2),Q=from<=end?acFree(m.id,from,Math.max(from,end),1,acHash(p.id+m.id+d),acKey(p),f.days).days:[];
   if(Q.length){f.days.push(Q[0]);f.days.sort((a,b)=>a-b);acRes(p,c,Q[0])}else f.need=Math.max(f.dn.length,f.need-1)})})}
// called once a day while a studio production is filming; returns how much of a normal day the stage moves on
function acFilmStep(p,days){if(!p.fs)acStudioPlan(p,Math.max(.05,1-p.pg));if(!p.fend)p.fend=S.day+Math.ceil((1-p.pg)*days);
 acFilmDay(p);if(S.day%7==0)acTidy();const left=Object.values(p.fs).flatMap(f=>f.out?[]:f.days.filter(d=>d>S.day)),last=left.length?Math.max(...left):S.day;p.eta=Math.max(p.eta,last+(p.dd.post||0));
 if(p.pg+1/days>=1-1e-9&&!acFilmDone(p)&&S.day<p.fend+16)return Math.max(0,(.985-p.pg)*days);return 1}
function acTidy(){const R=gsSched(),n=R.res.length;R.res=R.res.filter(z=>z.type!='film'||z.st=='ok'&&z.day>=S.day-1||z.day>=S.day-30);return n-R.res.length}
// the player frees one of her days: the filming day moves, nothing is cancelled
function acMoveDay(id,mid,day){const p=acP(id),f=p&&p.fs&&p.fs[mid],c=p&&(p.cast||[]).find(x=>x.mid==mid);if(!f||f.dn.includes(day)||day<=S.day)return;
 if(p.ext&&(f.mv||0)>=2)return toast(AT('The production company cannot move more days for her.','บริษัทผู้ผลิตเลื่อนวันให้เธออีกไม่ได้แล้ว'),'err');
 const Q=acFree(mid,Math.max(S.day+1,p.ext?p.fd:0),Math.max(p.fend||0,day)+10,1,acHash(id+mid+day+(f.mv|0)),acKey(p),[...f.days]).days;if(!Q.length)return toast(AT('She has no other free day.','ไม่มีวันว่างอื่นแล้ว'),'err');
 ask(AT(`Move the filming day ${acD(day)} to ${acD(Q[0])}?`,`เลื่อนวันถ่ายทำ ${acD(day)} ไปเป็น ${acD(Q[0])}?`),()=>{acResSet(p,mid,day,'cx');f.days=f.days.filter(d=>d!=day);f.days.push(Q[0]);f.days.sort((a,b)=>a-b);f.mv=(f.mv||0)+1;acRes(p,c,Q[0]);p.eta=p.eta!=null&&!p.ext?Math.max(p.eta,Q[0]+(p.dd.post||0)):p.eta;render()},AT('Move','เลื่อน'))}
// ---- 5. filming wraps: EXP and career record, once -------------------------------------------------------------------------------
function acWork(m,p,c,x){const A=drAct(m);let w=A.works.find(z=>z.id==p.id);if(!w){w={id:p.id,rel:null,up:1};A.works.push(w)}Object.assign(w,{title:p.title,type:p.type,role:c.role,ch:c.ch||w.ch||'',co:p.ext?p.co:(S.co||'')},x||{});if(p.ext)w.ext=1;return w}
function acWrap(p){if(p.xpd)return;p.xpd=1;const nL=drCast(p,'lead').length,q=p.ext?.35+(p.reach||.3)*.5:(DR_BUD[p.budget]||DR_BUD.std).q;p.xg={};acEpSet(p);
 (p.cast||[]).forEach(c=>{const m=get(c.mid);if(!m)return;const f=p.fs&&p.fs[c.mid],days=f?f.dn.length:acNeed(c.role,(p.dd&&p.dd.film)||20,nL);if(days<=0)return;const old=drAct(m).works.find(w=>w.id==p.id);p.xg[c.mid]=acGain(m,c.role,days,p.type=='movie'||p.type=='sp',q);if(!old)acWork(m,p,c,{fd:days})});
 acClear(p);const G=Object.entries(p.xg).filter(x=>x[1]>0);p.log=p.log||[];p.log.push({d:S.day,t:'Filming wrapped · acting EXP received'});if(G.length)toast(AT(`“${p.title}” finished filming. The cast gained Acting EXP.`,`ถ่ายทำ “${p.title}” เสร็จแล้ว นักแสดงได้รับ EXP การแสดง`))}
// ---- 6. fans of a released episode (or of a movie's release) ---------------------------------------------------------------------
function acEpLab(p,e,i){if(p.type=='movie')return AT('Movie release','ภาพยนตร์เข้าฉาย');if(p.plat=='screen')return AT(`Screening week ${e.sw||Math.floor(i/7)+1}`,`ฉายสัปดาห์ที่ ${e.sw||Math.floor(i/7)+1}`);if(e.wk){const s=acWkEps(p,e.wk-1);return s[0]==s[1]?AT(`Episode ${s[0]}`,`ตอนที่ ${s[0]}`):AT(`Episodes ${s[0]}–${s[1]}`,`ตอนที่ ${s[0]}–${s[1]}`)}return AT(`Episode ${e.ep||i+1}`,`ตอนที่ ${e.ep||i+1}`)}
const acWkEps=(p,w)=>{const a=Math.min(p.eps,Math.floor(p.eps*w/4)+1),b=Math.max(a,Math.floor(p.eps*(w+1)/4));return[a,b]};
function acAward(p){const A=p.air;if(!A||!Array.isArray(A.eps))return;const todo=A.eps.map((e,i)=>[e,i]).filter(([e])=>e.nf==null);if(!todo.length)return;acEpSet(p);
 if(p.plat=='screen'){const v=todo.reduce((a,[e])=>a+(e.v||0),0),[last,li]=todo.at(-1);todo.forEach(([e])=>{if(e!==last)e.nf=0});last.sw=A.sw=(A.sw||0)+1;last.wv=v;return acAwardOne(p,last,li,v,Math.max(1,Math.round(DR_PLAT.screen.days/7)))}
 todo.forEach(([e,i])=>acAwardOne(p,e,i,e.v||0,p.plat=='stream'&&p.fmt=='full'?4:Math.max(1,p.eps)))}
function acAwardOne(p,e,i,v,N){const A=p.air,R=p.rec||.4,I=p.interest||.3,r=mulb(acHash(p.id+'|f|'+i)|0);r();const pos=N>1?Math.min(1,i/(N-1)):1,prev=A.lbz==null?50:A.lbz;p.chp=p.chp||{};p.fb=p.fb||{};
 e.bz=Math.round(acCl(8+34*R+24*Math.min(1,I)+.16*prev+(r()-.45)*34+(i==0?6:0)+(N>1&&pos==1?12:0),3,100));A.lbz=e.bz;if(e.sc==null)e.sc=+acCl(4.2+4.6*R+(e.bz-50)/50+(r()-.5)*.6,1,10).toFixed(1);
 const conv=p.plat=='screen'?.03+.08*R*R:p.plat=='cinema'?.012+.03*R*R:p.plat=='tv'?(.004+.02*R*R)*1.5/N:(.003+.015*R*R)*.55,gen={Romance:1.08,Youth:1.06,Comedy:1.03,Horror:.94,Crime:.95}[p.genre]||1,F=S.fans||0,dim=typeof fdDim=='function'?fdDim(F):1/Math.pow(1+F/150000,.6);
 let tot=v*conv*dim*gen*(p.ext?(p.plat=='tv'?.4:.7):1)*acCl(.45+e.bz/95,.4,1.55);
 // who the viewers noticed: role, acting, her own popularity, the character's popularity, and whether she was in this episode
 const span=e.wk?acWkEps(p,e.wk-1).map(x=>x-1):[e.ep?e.ep-1:i,e.ep?e.ep-1:i],one=p.plat=='screen'||p.plat=='cinema';let T=0;const W=[];
 (p.cast||[]).forEach(c=>{const m=drM(c.mid);if(!m)return;const pf=acPerf(m);let ch=p.chp[c.mid]==null?.75+r()*.5:p.chp[c.mid];ch=acCl(ch*(.9+r()*.22+(pf-40)/420+(R-.5)*.1),.35,4);
  const on=one||c.role=='lead'||!c.ep||c.ep.some(x=>x>=span[0]&&x<=span[1]);if(on&&c.role!='lead'&&c.role!='extra'&&r()<.02+pf/1700+R*.03){ch=Math.min(4,ch*1.9);e.bo=c.mid}p.chp[c.mid]=+ch.toFixed(2);if(!on)return;
  const w=(DR_ROLE[c.role]||DR_ROLE.sup)[1]*(c.role=='guest'&&!one?2.6:1)*(.4+pf/85)*(.6+(m.pop||0)/150)*ch;T+=w;if(!m.npc&&get(c.mid)&&isPlay(m))W.push([m,w,c])});
 if(p.ext)T+=.9;e.by={};e.nf=0;if(T>0&&S.fb&&Array.isArray(S.fb.segs))W.forEach(([m,w,c])=>{const n=Math.round(tot*w/T);if(!(n>0))return;e.by[m.id]=n;e.nf+=n;p.fb[m.id]=(p.fb[m.id]||0)+n;acFanAdd(p,m,n,R)});
 if(e.nf){S.fb.segs.forEach(s=>{if(s.src=='drama'||s.ft=='dormant')return;if(e.by[s.k])s.eng=Math.min(100,(s.eng||50)+.6*R)});try{fdFixAll();fdWrite()}catch(x){console.error(x)}}
 W.forEach(([m,,c])=>{if(e.by[m.id]&&e.bz>=55)m.buzz=cl((m.buzz||0)+Math.round((e.bz-40)/20*(AC_RX[c.role]||.5)))});
 if(e.nf>0)toast(`🎬 “${p.title}” ${acEpLab(p,e,i)} · ${AT(`+${e.nf.toLocaleString()} new fans`,`แฟนใหม่ +${e.nf.toLocaleString()} คน`)}`)}
// Casual fans in the shared fan database; one group of fans per member, production and kind (no duplicate people)
function acFanAdd(p,m,n,R){const L=drLeads(p),gl=p.type=='gl'&&L.length==2&&!p.ext&&acOwn(L[0])&&acOwn(L[1])&&L.includes(m.id)&&typeof prKey=='function',pair=gl?Math.round(n*.3):0,ao=Math.round(n*(.42-.15*R)),rest=Math.max(0,n-ao-pair),g=typeof gsGid=='function'?gsGid(m):m.group,o=gl?L.find(x=>x!=m.id):null,key=gl?prKey(L[0],L[1]):null;
 const put=(k,x)=>{if(k<=0)return;let s=S.fb.segs.find(s=>s.src=='drama'&&s.dr==p.id&&s.k==m.id&&s.ft=='casual'&&!!s.ao==!!x.ao&&(s.pr||null)==(x.pr||null)&&s.n>0);
  if(s){s.n+=k;S.fb.ver++}else{s=fbNew({n:k,ft:'casual',k:m.id,org:`Drama: ${p.title}`,loy:20+Math.round(10*R),eng:42,sp:25});s.gs=g;s.src='drama';s.dr=p.id;Object.assign(s,x)}if(x.pr){s.o=s.o||{};s.o[o]=(s.o[o]||0)+k}};
 put(ao,{ao:1});put(rest,{});put(pair,{pr:key})}
// ---- 7. one-day acting jobs of the existing Booking system give a little experience ----------------------------------------------
{const f=xeRun;xeRun=function(r){const was=r&&r.status,x=f.apply(this,arguments);try{if(r&&was=='accepted'&&r.status=='done'&&(r.acts||[]).includes('act')&&!r.axp){r.axp=1;((r.res&&r.res.mem)||[]).forEach(z=>{const m=get(z.id);if(m)acGain(m,'sup',2,0,.5)})}}catch(e){console.error(e)}return x}}
// ---- 8. calendars ----------------------------------------------------------------------------------------------------------------
function acDays(a,b){const M=new Map();gsSched().res.forEach(z=>{if(z.type!='film'||z.st=='cx'||z.day<a||z.day>b)return;const k=z.act+'|'+z.day,p=acP(z.act.slice(5));if(!M.has(k))M.set(k,{day:z.day,p,t:p?p.title:z.label,mids:[],done:z.st=='done'});M.get(k).mids.push(z.mid)});return[...M.values()].sort((x,y)=>x.day-y.day)}
{const f=calHtml;calHtml=function(){let add=[];try{add=acDays(S.day-31,S.day+75).map((x,i)=>({id:'flm'+i,type:'film',day:x.day,title:`🎬 Filming — ${x.t}`,members:x.mids,done:x.done}))}catch(e){}if(!add.length)return f.apply(this,arguments);const c0=S.cal;S.cal=[...(S.cal||[]),...add];
 try{let n=0,h=f.apply(this,arguments).replace(/(title="[^"]*🎬[^"]*">\d+<br>[^<]*?)•/g,'$1🎬');return h.replace(/<li>[^<]*🎬 Filming —[\s\S]*?<\/li>/g,x=>++n>7?'':x)}finally{S.cal=c0}}}
if(typeof V.xecal=='function'){const f=V.xecal;V.xecal=function(){let h=f.apply(this,arguments);try{const b=dt(),a=new Date(b.getFullYear(),b.getMonth()+(ui.xecO|0),1),z=new Date(a.getFullYear(),a.getMonth()+1,0),L=acDays(dateDay(a),dateDay(z));if(L.length)h+=`<div class="c drpanel" data-notr><h3>🎬 ${AT('Filming days this month','วันถ่ายทำเดือนนี้')}</h3>${acDayList(L)}</div>`}catch(e){console.error(e)}return h}}
const acDayList=L=>`<div class="acdays">${L.map(x=>`<button class="acday ${x.done?'done':''}" ${x.p?`onclick="acGo('${x.p.id}')"`:''}><b>${acD(x.day)}</b><span>${esc(x.t)}</span><i>${x.mids.slice(0,7).map(id=>drFace(id,24)).join('')}${x.mids.length>7?`+${x.mids.length-7}`:''}</i></button>`).join('')}</div>`;
function acGo(id){ui.mod=null;if(/^AB/.test(id)){ui.acb=id;goView('xeactd')}else{ui.drd=id;goView('drdet')}}
// a member's own filming days as small tickets (used in production pages, bookings and profiles)
function acTickets(p,mid,mv){const f=(p.fs||{})[mid];if(!f)return'';const L=f.days.slice().sort((a,b)=>a-b),dn=new Set(f.dn);return`<div class="actk">${L.map(d=>`<${mv&&d>S.day?`button onclick="acMoveDay('${p.id}',${mid},${d})" title="${AT('Tap to move this day','แตะเพื่อเลื่อนวันนี้')}"`:'span'} class="${dn.has(d)?'ok':d==S.day?'now':''}">${acMD(d)}</${mv&&d>S.day?'button':'span'}>`).join('')}</div>`}
const acMD=d=>{const x=new Date(2026,3,1+d);return`${x.getMonth()+1}/${x.getDate()}`};
// ---- 9. names stay as written; new members get their values the first day ----------------------------------------------------------
{const f=i18nNameList;i18nNameList=function(rx){const R=f.apply(this,arguments);try{const H=R[0],add=v=>{if(typeof v=='string'&&v.trim().length>2)H.add(v.trim())};const P=[...((S.drama&&S.drama.list)||[]),...((S.xe&&S.xe.act&&S.xe.act.list)||[]),...(S.drama&&S.drama.draft?[S.drama.draft]:[])];
 P.forEach(p=>{add(p.title);add(p.co);(p.cast||[]).forEach(c=>{add(c.ch);if(c.npc)add(c.npc.nm);if(c.cz)add(c.cz.nm)});(p.roles||[]).forEach(r=>add(r.ch));if(p.ms)add(p.ms.nm)})}catch(e){}return R}}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{acInitAll()}catch(e){console.error(e)}return r}}
