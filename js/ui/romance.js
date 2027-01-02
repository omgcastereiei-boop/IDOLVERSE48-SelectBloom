// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Romance & private life (autonomous; the Producer never pairs anybody)
// -------------------------------------------------------------------------------------
//  Built on what already exists: bonds and personality profiles (rel.js: S.rel, m.rp), health and mood (wellness.js),
//  the news with decisions (news-resp.js), its lasting effect on real fans (news-fame.js → S.fb.segs, which elections
//  read) and Social – Fan Community (community.js). No second fan, mental, morale or popularity system.
//  Who: idols of every group of the company, former idols (S.alumni) and people outside the company (S.rom.x, permanent
//  characters with negative ids), any gender. Only current idols start something new: a relationship goes on after a
//  graduation and stays in the records, but former idols never begin one. Everybody involved is 18 or older,
//  and rmOk() is asked whenever feelings appear, when dating starts and when a couple gets back together:
//   both under 20 → at most 2 years apart · 20 or older → only with somebody who is 20 or older.
//  False rumours (S.rom.rl) are only news: they never touch a couple record and never create feelings.
//  State: S.rom = {v, p:{"a-b": couple}, x:{id: outside person}, xs, rl:[unverified rumours], ch:[cheating], pr:{id: preference}, pend:[news to come], af:[aftermath], wk, all}
//   couple = {k,a,b (a<b), nm:[names], st:'crush'|'close'|'date'|'ex', l:[feelings of a, of b] 0–100, tr trust, cf tension,
//             ar arguments, t0, s start, vis:'sec'|'pub', pd announced, out known to the public, ru rumour day, deny,
//             know:[members who found out], af affair, afOf couple this one betrays, xr after the breakup,
//             e:[{s,e,v,pd,o,w reason,by}] earlier periods, h:[{d,en,th}]}
//  Rhythm: once a week. Nothing here is decided by the Producer except the answers to the news.
// =====================================================================================
const RM_T=(en,th)=>NZ_T(en,th),RM_MIN=18;
function rmS(){if(!S)return null;if(!S.rom||typeof S.rom!='object')S.rom={v:1,p:{},x:{},xs:0,rl:[],ch:[],pr:{},pend:[],af:[],wk:null,all:0};const R=S.rom;
 ['p','pr','x'].forEach(k=>{if(!R[k]||typeof R[k]!='object')R[k]={}});['ch','pend','af','rl'].forEach(k=>{if(!Array.isArray(R[k]))R[k]=[]});return R}
const rmM=id=>id==null?null:id<0?rmS().x[id]||null:relM(id),rmIsX=m=>!!m&&m.id<0,rmNm=m=>m?(m.stage||m.name):'?';
const rmRnd=(a,b)=>a+Math.random()*(b-a);
function rmHash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return((h>>>0)%10000)/10000}
// former idols keep getting older
function rmAge(m){if(!m)return 0;const a=+m.age||0;if(relAct(m)||!m.bd||!m.bd.y)return a;const t=dayDate(S.day);let y=t.getFullYear()-m.bd.y;if(t.getMonth()+1<m.bd.mo||(t.getMonth()+1==m.bd.mo&&t.getDate()<m.bd.d))y--;return Math.max(a,y)}
function rmOkAge(a,b){if(!(a>=RM_MIN&&b>=RM_MIN))return false;return a<20&&b<20?Math.abs(a-b)<=2:a>=20&&b>=20}
const rmOk=(A,B)=>!!A&&!!B&&A.id!=B.id&&rmOkAge(rmAge(A),rmAge(B))&&rmAllow(A,B);
// ---- relationship settings of the player (S.rom.set; a missing value means allowed) ------------------------------------------
const RM_SET={ff:1,mm:1,mf:1,grp:1,co:1},rmSet=()=>({...RM_SET,...(rmS().set||{})}),rmSx=m=>mGd(m)=='m'?'m':'f';
const rmGOk=(g,h)=>!!rmSet()[g==h?g+g:'mf']; // may these two genders love each other?
// same group (sister-group seats count) / anybody the company has under contract; former members are no longer either
const rmGids=m=>[gsGid(m),m.kn&&m.kn.gid].filter(g=>g!=null),rmSameG=(A,B)=>relAct(A)&&relAct(B)&&rmGids(A).some(g=>rmGids(B).includes(g));
function rmAllow(A,B){const s=rmSet();if(!rmGOk(rmSx(A),rmSx(B)))return false;const in2=!rmIsX(A)&&!rmIsX(B)&&relAct(A)&&relAct(B);if(in2&&!s.co)return false;return!(in2&&!s.grp&&rmSameG(A,B))}
// everything that is no longer allowed ends quietly: no news, no hard feelings; past couples stay in the history
function rmClear(){const R=rmS();let n=0;rmAll().forEach(C=>{const A=rmM(C.a),B=rmM(C.b);if(!A||!B||rmAllow(A,B)||C.st=='ex')return;R.pend=R.pend.filter(p=>p.k!=C.k);
  if(C.st=='date'){if(C.af)rmAfEnd(C,0);if(C.afOf){const O=R.p[C.afOf];if(O)O.af=null;C.afOf=null}rmAll().forEach(D=>{if(D.afOf==C.k)D.afOf=null});C.e.push({s:C.s,e:S.day,v:C.vis,o:C.out?1:0,pd:C.pd,w:'set',by:null});if(C.e.length>8)C.e.splice(1,1);C.l=[0,0];C.xr='friend';C.w='set';n++;rmLog(C,'They went back to being friends.','ตกลงกลับไปเป็นเพื่อนกัน')}
  rmUn(C);if(C.e.length)C.st='ex';else{delete R.p[C.k];[A,B].forEach(rmForget)}});
 R.pend=R.pend.filter(p=>p.kind!='false'||(p.b!=null?rmAllow(rmM(p.a)||{},rmM(p.b)||{}):!p.g||rmGOk(rmSx(rmM(p.a)||{}),p.g=='m'?'m':'f')));return n}
function rmSetTog(k){const R=rmS(),on=rmSet()[k],go=()=>{R.set={...rmSet(),[k]:on?0:1};if(on)rmClear();ui.mod=null;toast(RM_T('Relationship settings saved.','บันทึกการตั้งค่าความสัมพันธ์แล้ว'));render()};
 if(!on)return go();ask(RM_T('Turn this off? Couples of this kind go back to being friends, without news or scandal. Their past stays in the history.','ปิดความสัมพันธ์แบบนี้ไหม? คู่แบบนี้ที่คบกันอยู่จะกลับไปเป็นเพื่อนกันเงียบๆ ไม่มีข่าวและไม่เป็นเรื่องฉาว ประวัติเดิมยังอยู่'),go,RM_T('Turn off','ปิด'))}
// ---- who somebody can fall for, and how well two people fit -----------------------------------------------------------------
function rmPref(m,g){const R=rmS(),me=mGd(m)=='m'?'m':'f';let p=R.pr[m.id];if(!p){const r=Math.random(),op=me=='m'?'f':'m',v=r<.52?[1,.06]:r<.8?[.8,.8]:[.1,1];p=R.pr[m.id]={[op]:v[0],[me]:v[1]}}return p[g=='m'?'m':'f']||0}
const RM_PC={Genki:{Genki:8,Cool:10,Shy:12,Elegant:2,Airhead:12,Serious:-4},Cool:{Cool:-2,Shy:8,Elegant:10,Airhead:0,Serious:8},Shy:{Shy:-4,Elegant:10,Airhead:6,Serious:6},Elegant:{Elegant:4,Airhead:-4,Serious:10},Airhead:{Airhead:6,Serious:-10},Serious:{Serious:2}};
function rmCp(A,B){const a=relRp(A),b=relRp(B),P=relGet(A.id,B.id),pc=(RM_PC[A.pers]||{})[B.pers]??(RM_PC[B.pers]||{})[A.pers]??0,hob=(a.hob||[]).filter(h=>(b.hob||[]).includes(h)).length,cp=P&&P.cp!=null?P.cp:rmHash('c'+relKey(A.id,B.id))*2-1;
 return Math.round(cl(50+pc+hob*9+cp*20+(a.kind+b.kind-2)*12-Math.abs(a.soc-b.soc)*9-Math.abs(a.ind-b.ind)*10-Math.max(0,Math.abs(rmAge(A)-rmAge(B))-3)*1.4,4,98))}
// how easily the two spend time together (0–1)
function rmOpp(A,B){const x=relAct(A)&&relAct(B),same=x&&gsGid(A)==gsGid(B),P=relGet(A.id,B.id),ld=(m)=>relAct(m)?(wlOf(m).load||0)/100:.25;let v=x?(same?.75:.4):.4;if(same&&A.tid&&A.tid==B.tid)v+=.12;if(P&&S.day-(P.ls||0)<30)v+=.12;if(wlAway(A)||wlAway(B))v-=.15;return cl(v-(ld(A)+ld(B))*.18,.05,1)}
const rmBond=(A,B)=>{if(rmIsX(A)||rmIsX(B))return 35;const P=relGet(A.id,B.id);return P?P.x[relDir(P,A.id)]:0};
// ---- records ---------------------------------------------------------------------------------------------------------------------
const rmAll=()=>Object.values(rmS().p),rmOf=id=>rmAll().filter(C=>C.a==id||C.b==id),rmDir=(C,id)=>C.a==id?0:1,rmOther=(C,id)=>rmM(C.a==id?C.b:C.a);
const rmLove=id=>rmOf(id).filter(C=>C.st=='date').sort((x,y)=>(x.afOf?1:0)-(y.afOf?1:0)),rmTaken=id=>rmLove(id).length>0;
function rmLog(C,en,th){C.h=C.h||[];C.h.push({d:S.day,en,th});if(C.h.length>24)C.h.splice(1,C.h.length-24)}
function rmMk(A,B){const R=rmS(),k=relKey(A.id,B.id);if(R.p[k])return R.p[k];const[a,b]=A.id<B.id?[A,B]:[B,A];return R.p[k]={k,a:a.id,b:b.id,nm:[rmNm(a),rmNm(b)],st:'crush',l:[0,0],tr:60,cf:5,ar:0,t0:S.day,s:null,vis:'sec',pd:null,out:0,ru:0,deny:0,know:[],af:null,afOf:null,xr:null,e:[],h:[]}}
// the feeling is mirrored into the bond of the two (rel.js shows it only once friends have noticed)
function rmRel(C,d,v){const P=relGet(C.a,C.b);if(!P)return;if(v>0)P.f[d].rom={v:Math.round(cl(v)),s:(P.f[d].rom||{}).s||'p'};else delete P.f[d].rom}
function rmUn(C){rmRel(C,0,0);rmRel(C,1,0);const P=relGet(C.a,C.b);if(P&&P.fl)P.fl.romObs=0}
// what it does to a current member (existing Mental, Morale, Loyalty, mood)
function rmFeel(m,o){if(!m||!relAct(m))return;if(o.mor)m.mor=cl((m.mor??60)+o.mor);if(o.loy){const d=Math.round(o.loy);m.loy=cl((m.loy??50)+d);m.loyLog=m.loyLog||[];m.loyLog.push({day:S.day,d,why:'private life'});if(m.loyLog.length>12)m.loyLog.shift()}
 if(o.mood)wlMood(m,o.mood,o.days||rnd(5,12));if(o.mot&&m.trn&&typeof m.trn.mot=='number')m.trn.mot=cl(m.trn.mot+o.mot);if(o.mh||o.str)wlAdj(m,{mh:o.mh||0,str:o.str||0})}
{const f=wlTrainMul;wlTrainMul=function(m){const r=f.apply(this,arguments);return m&&m.rmh&&S.day<m.rmh?r*.85:r}}
// ---- people outside the company: [key, en m, en f, th m, th f, how famous, weight] ------------------------------------------------
const RM_JOB=[['act','actor','actress','นักแสดงหนุ่ม','นักแสดงสาว',1,3],['sing','singer','singer','นักร้องหนุ่ม','นักร้องสาว',1,2],['band','band guitarist','band vocalist','มือกีตาร์วงร็อก','นักร้องนำวงอินดี้',.7,2],['mc','TV entertainer','TV entertainer','พิธีกรหนุ่ม','พิธีกรสาว',.9,1.5],['model','fashion model','fashion model','นายแบบ','นางแบบ',.7,1.5],['live','streamer','streamer','สตรีมเมอร์หนุ่ม','สตรีมเมอร์สาว',.7,1.5],['sport','professional footballer','volleyball player','นักฟุตบอลอาชีพ','นักวอลเลย์บอลทีมชาติ',.8,1],
 ['mgr','manager from another agency','manager from another agency','ผู้จัดการศิลปินต่างค่าย','ผู้จัดการศิลปินต่างค่าย',.2,1.5],['pro','music producer','music producer','โปรดิวเซอร์เพลง','โปรดิวเซอร์เพลงสาว',.4,1.5],['dir','TV director','TV director','ผู้กำกับรายการ','ผู้กำกับรายการสาว',.3,1],
 ['off','office worker','office worker','พนักงานออฟฟิศ','พนักงานออฟฟิศ',0,3],['uni','friend from school days','friend from school days','เพื่อนสมัยเรียน','เพื่อนสมัยเรียน',0,3],['cafe','café owner','café owner','เจ้าของคาเฟ่','เจ้าของคาเฟ่',0,1.5],['doc','doctor','nurse','หมอหนุ่ม','พยาบาลสาว',0,1.5],['photo','photographer','photographer','ช่างภาพ','ช่างภาพสาว',.2,1.5]];
const RM_SUR=['Aizawa','Kisaragi','Mochizuki','Tachibana','Hoshino','Kuroda','Shirasaki','Amamiya','Kirishima','Asahina','Minase','Tsukishiro','Narumi','Kagami','Fujisaki','Sakuma','Ichinose','Hayasaka','Kazama','Mizushima'],RM_GIV={m:['Ren','Haruto','Kaito','Yuma','Sota','Riku','Takumi','Shun','Daichi','Makoto','Itsuki','Kento','Ryohei','Naoki','Tsubasa','Hiroto'],f:['Aoi','Mio','Rena','Kanon','Saki','Yuna','Chihiro','Misato','Natsuki','Honoka','Ayane','Reina','Shiori','Tomoka','Eri','Mizuki']};
const rmJob=m=>RM_JOB.find(j=>j[0]==m.job)||RM_JOB[10],rmFame=m=>rmIsX(m)?rmJob(m)[5]:.6;
function rmName(g){const used=new Set([...S.members,...(S.alumni||[]),...Object.values(rmS().x)].flatMap(m=>[m.name,m.stage]).filter(Boolean));for(let i=0;i<60;i++){const n=nzR(RM_GIV[g])+' '+nzR(RM_SUR);if(!used.has(n))return n}return nzR(RM_GIV[g])+' '+nzR(RM_SUR)+' '+(rmS().xs+1)}
// how the media call a person: idols and celebrities by name, ordinary people without one
function rmLab(m){if(!m)return{en:'?',th:'?',s:{en:'?',th:'?'}};if(!rmIsX(m)){const n=rmNm(m),f=cmFirst(m)||n;return{en:n,th:n,s:{en:f,th:f}}}const j=rmJob(m),k=m.gender=='m'?0:1;if(j[5]>=.6)return{en:`${j[1+k]} ${m.name}`,th:`${j[3+k]} ${m.name}`,s:{en:m.name.split(' ')[0],th:m.name.split(' ')[0]}};
 return j[5]>0?{en:`a ${j[1+k]}`,th:j[3+k],s:{en:'the partner',th:'อีกฝ่าย'}}:{en:'a person outside showbiz',th:k?'สาวนอกวงการ':'หนุ่มนอกวงการ',s:{en:'the partner',th:'อีกฝ่าย'}}}
const rmFull=m=>{if(!rmIsX(m))return rmNm(m);const j=rmJob(m),k=m.gender=='m'?0:1;return`${m.name} (${RM_T(j[1+k],j[3+k])})`};
// somebody new, or somebody already known to the records who is free: one person is never created twice
function rmMeet(m){if(!['m','f'].some(g=>rmGOk(rmSx(m),g)&&rmPref(m,g)>=.05))return null;const R=rmS(),a=rmAge(m),pm=rmGOk(rmSx(m),'m')?rmPref(m,'m'):0,pf=rmGOk(rmSx(m),'f')?rmPref(m,'f'):0,g=Math.random()*(pm+pf)<pm?'m':'f',old=Object.values(R.x).filter(x=>x.gender==g&&!R.p[relKey(x.id,m.id)]&&!rmTaken(x.id)&&rmOk(m,x));if(old.length&&Math.random()<.15)return nzR(old);
 const id=-(++R.xs),j=nzW(RM_JOB.map(z=>[z,z[6]])),age=a<20?rnd(18,19):Math.max(20,a+rnd(-3,7)),y=dayDate(S.day).getFullYear(),x={id,name:rmName(g),gender:g,job:j[0],age,bd:{mo:1,d:1,y:y-age},pers:nzR(PERS),traits:[],d:S.day};x.pop=Math.round(j[5]*rmRnd(35,75));relRp(x);R.x[id]=x;const me=mGd(m)=='m'?'m':'f';R.pr[id]={[me]:1,[me=='m'?'f':'m']:.2};return rmOk(m,x)?x:(delete R.x[id],null)}
function rmForget(m){if(!rmIsX(m))return;const R=rmS();if(rmOf(m.id).length||R.ch.some(c=>c.third==m.id)||R.pend.some(p=>p.third==m.id))return;delete R.x[m.id];delete R.pr[m.id]}
// ---- a new feeling -----------------------------------------------------------------------------------------------------------------
function rmPool(){const L=S.members.filter(m=>m.status!='graduated'&&m.status!='predebut'&&rmAge(m)>=RM_MIN),X=(S.alumni||[]).filter(m=>m&&rmAge(m)>=RM_MIN&&!m.dead).sort((a,b)=>((b.dep||{}).day??b.gradDay??0)-((a.dep||{}).day??a.gradDay??0)).slice(0,60);return[...L,...X]}
function rmCrush(m,E){const rp=relRp(m),mine=rmOf(m.id);if(mine.some(C=>(C.st=='crush'||C.st=='close')&&C.l[rmDir(C,m.id)]>=15))return;const D=mine.filter(C=>C.st=='date');if(D.length&&D[0].l[rmDir(D[0],m.id)]>=48)return;
 const w=relAct(m)?wlOf(m):{mh:80},rec=mine.some(C=>C.st=='ex'&&C.e.length&&S.day-C.e[C.e.length-1].e<120);
 let p=(.008+.055*(rp.rom||0))*((rp.rom||0)<.06?.35:1)*(w.mh<35?.4:1)*(rec?.25:1)*(D.length?.5:1)*(wlAway(m)?.3:1);if(Math.random()>=p)return;
 const L=[];E.forEach(o=>{if(o.id==m.id||!rmOk(m,o)||rmS().p[relKey(m.id,o.id)])return;const a=rmPref(m,mGd(o));if(a<.05)return;const P=relGet(m.id,o.id),bd=rmBond(m,o),act=relAct(m)&&relAct(o),near=act&&gsGid(m)==gsGid(o)?1:.35,v=a*near*(P&&S.day-(P.ls||0)<30?1.3:1)*((bd+5)/60)*Math.pow(rmCp(m,o)/60,1.6)*(rmTaken(o.id)?.5:1);if(v>.02)L.push([o,v])});
 // without somebody she knows and likes inside the company, she may meet somebody outside — or nobody at all
 const T=L.reduce((a,z)=>a+z[1],0),inn=T>0&&Math.random()<Math.min(.7,T*.8);let o=inn?nzW(L):Math.random()<.45?rmMeet(m):null;if(!o)return;if(!rmIsX(o))relGet(m.id,o.id,'Company event');const C=rmMk(m,o),d=rmDir(C,m.id);C.l[d]=Math.round(rmRnd(24,38));rmRel(C,d,55);
 rmLog(C,`${rmNm(m)} started to have feelings for ${rmLab(o).en}.`,`${rmNm(m)} เริ่มแอบชอบ ${rmLab(o).th}`)}
// ---- crush → getting closer → dating ----------------------------------------------------------------------------------------------
function rmGrow(C,A,B){const cp=rmCp(A,B),op=rmOpp(A,B),wk=(S.day-C.t0)/7;if(!rmOk(A,B)||!(relAct(A)||relAct(B)))C.l=[0,0];
 [[A,B,0],[B,A,1]].forEach(([m,o,d])=>{const D=rmLove(m.id)[0],calm=D&&D.l[rmDir(D,m.id)]>=48;if(C.l[d]>0){let g=(cp-48)/14+op*2.4-1.3+rmBond(m,o)/70+rmRnd(-3,3);if(calm)g-=4;if(!(C.l[1-d]>0)&&wk>14)g-=4;C.l[d]=+cl(C.l[d]+g).toFixed(1)}
  else if(!calm&&Math.max(...C.l)>0&&rmOk(A,B)&&rmPref(m,mGd(o))>=.05&&Math.random()<(.03+cp/900+rmBond(m,o)/800)*Math.min(1,rmPref(m,mGd(o))+.1)){C.l[d]=Math.round(rmRnd(20,32));rmRel(C,d,55)}});
 const[x,y]=C.l;if(Math.max(x,y)<8){rmUn(C);if(C.e.length)C.st='ex';else{delete rmS().p[C.k];[A,B].forEach(rmForget)}return}
 if(C.st=='crush'&&x>=32&&y>=32){C.st='close';rmLog(C,`${rmNm(A)} and ${rmNm(B)} began to look for reasons to see each other.`,`${rmNm(A)} กับ ${rmNm(B)} เริ่มหาเรื่องมาเจอกันบ่อยขึ้น`)}
 if(x>=52&&y>=52&&rmOk(A,B)&&Math.random()<.1+cp/700){const ta=rmLove(A.id)[0],tb=rmLove(B.id)[0];if(!ta&&!tb)return rmStart(C,A,B);
  // one of them is not free: most people stop here, a few do not
  const ok=[[ta,A],[tb,B]].every(([D,m])=>!D||(relAct(m)&&!D.af&&!D.afOf&&Math.random()<rmCheatP(D,m)*18));if(ok&&!(ta&&tb)){const D=ta||tb,m=ta?A:B,o=ta?B:A;rmStart(C,A,B);C.afOf=D.k;rmAffair(D,m,{kind:'idol',third:o.id})}else{C.l[0]=Math.max(0,x-8);C.l[1]=Math.max(0,y-8)}}}
function rmStart(C,A,B,back){const now=S.day;Object.assign(C,{st:'date',s:now,vis:'sec',pd:null,out:0,ru:0,deny:0,know:[],af:null,afOf:null,xr:null,tr:back?55:68,cf:back?18:8,ar:0});rmRel(C,0,70);rmRel(C,1,70);
 const w=nzR([['after a long talk on the way home','หลังคุยกันยาวๆ ระหว่างทางกลับบ้าน'],['on a day off nobody knew about','ในวันหยุดที่ไม่มีใครรู้'],['after one of them finally said it out loud','หลังฝ่ายหนึ่งรวบรวมความกล้าสารภาพออกไป'],['backstage, when everyone else had left','หลังเวทีในคืนที่ทุกคนกลับไปหมดแล้ว']]);
 if(back)rmLog(C,`${rmNm(A)} and ${rmNm(B)} got back together.`,`${rmNm(A)} กับ ${rmNm(B)} กลับมาคบกันอีกครั้ง`);else rmLog(C,`${rmNm(A)} and ${rmNm(B)} started dating ${w[0]}.`,`${rmNm(A)} กับ ${rmNm(B)} ตกลงคบกัน${w[1]}`);
 [A,B].forEach(m=>rmFeel(m,{mor:5,mh:4,mood:'Happy',days:14,mot:4}))}
// ---- cheating (uncommon; depends on how the relationship is going) ----------------------------------------------------------------
const rmPast=id=>rmS().ch.filter(z=>z.by==id).length;
function rmCheatP(C,m){const d=rmDir(C,m.id),rp=relRp(m),l=C.l[d];let p=.0005+.006*Math.max(0,48-l)/48+.0035*Math.max(0,C.cf-30)/70+.0025*Math.max(0,55-C.tr)/55;p*=rp.kind>1.1?.6:rp.kind<.9?1.4:1;p*=.8+.3*rp.soc;if(relAct(m)&&wlOf(m).str>60)p*=1.2;return p*(1+Math.min(2,rmPast(m.id))*1.1)}
function rmAffair(C,m,o){C.af={by:m.id,kind:o.kind,third:o.third??null,s:S.day};rmS().ch.push({d:S.day,k:C.k,by:m.id,vic:C.a==m.id?C.b:C.a,kind:o.kind,third:o.third??null,found:0,pub:0});
 rmLog(C,o.kind=='emo'?`${rmNm(m)} could not stop thinking about somebody else.`:`${rmNm(m)} began seeing somebody else in secret.`,o.kind=='emo'?`${rmNm(m)} เผลอมีใจให้คนอื่น`:`${rmNm(m)} แอบคบคนอื่นลับหลัง`)}
const rmChOf=C=>rmS().ch.filter(z=>z.k==C.k).at(-1);
// the affair is over (brk) or, when the old relationship ended, it simply goes on as a relationship of its own
function rmAfEnd(C,brk){const a=C.af;C.af=null;if(!a||a.third==null)return;const D=rmS().p[relKey(a.by,a.third)];if(!D)return;D.afOf=null;if(!brk)return;if(D.st=='date')rmBreak(D,Math.random()<.5?a.third:a.by,Math.random()<.5?'third':'love',{nn:1});else if(D.st!='ex')D.l=[0,0]}
// the partner finds out → true when it ends the relationship
function rmFound(C,pub){const a=C.af;if(!a)return false;const V=rmM(C.a==a.by?C.b:C.a),X=rmM(a.by),dv=rmDir(C,V.id),lv=C.l[dv],z=rmChOf(C),again=rmS().ch.filter(q=>q.by==a.by&&q.found).length;if(z){z.found=1;if(pub)z.pub=1}
 C.tr=cl(C.tr-(a.kind=='emo'?25:45));C.cf=cl(C.cf+30);C.l[dv]=+cl(lv-(a.kind=='emo'?10:22)).toFixed(1);rmLog(C,`${rmNm(V)} found out about it.`,`${rmNm(V)} จับได้ว่า ${rmNm(X)} มีคนอื่น`);
 const s=relRp(V).sens||1;rmFeel(V,{mh:-Math.round((5+lv*.14)*s),mor:-Math.round(5+lv*.07),mood:'Sad',days:14,mot:-10});rmFeel(X,{mh:-Math.round(3+(relRp(X).kind||1)*4),mor:-4,mood:'Pressured'});
 const p=cl((a.kind=='emo'?.28:.62)+again*.15-lv/450,.08,.95);if(Math.random()<p){rmBreak(C,V.id,'cheat',{nn:pub});return true}rmAfEnd(C,1);C.fg=S.day;rmLog(C,`${rmNm(V)} chose to stay and try again.`,`${rmNm(V)} เลือกให้อภัยและลองเริ่มใหม่`);return false}
// ---- a week as a couple ---------------------------------------------------------------------------------------------------------------
function rmLive(C,A,B){const cp=rmCp(A,B),op=rmOpp(A,B),now=S.day,days=now-C.s,rA=relRp(A),rB=relRp(B),st=m=>relAct(m)?wlOf(m).str||0:20,aim=22+cp*.6+(op-.5)*18;
 [0,1].forEach(d=>{C.l[d]=+cl(C.l[d]+(aim-C.l[d])*.03+(days<90?.7:0)-Math.max(0,C.cf-35)/40+rmRnd(-3.4,3.4)).toFixed(1)});
 C.cf=+cl(C.cf*.93+1.3+(62-cp)/22+(rA.sens+rB.sens-2)*2+(st(A)+st(B))/70+rmRnd(-5.5,5.5)-(rA.kind+rB.kind-1.6)*1.2+(C.af?1.5:0)).toFixed(1);C.tr=+cl(C.tr+(C.cf<40?.6:-.3)).toFixed(1);
 // affair
 if(C.af){if(Math.random()<.04){rmLog(C,'It ended before anybody noticed.','เรื่องจบลงเงียบๆ โดยไม่มีใครรู้');rmAfEnd(C,1)}else if(Math.random()<.045){if(rmFound(C,0))return}}
 else if(!C.afOf)for(const m of [A,B])if(relAct(m)&&Math.random()<rmCheatP(C,m)){const x=rmMeet(m);if(!x||x.id==C.a||x.id==C.b)break;const D=rmMk(m,x),emo=Math.random()<.4;if(emo){D.l[rmDir(D,m.id)]=42}else{D.l=[60,60];rmStart(D,rmM(D.a),rmM(D.b));D.afOf=C.k}rmAffair(C,m,{kind:emo?'emo':'out',third:x.id});break}
 // conflict
 if(C.cf>42&&Math.random()<.16){C.ar++;C.cf=cl(C.cf+7);C.tr=cl(C.tr-3);[A,B].forEach(m=>rmFeel(m,{mh:-2,mor:-2}));const w=nzR([['about never having time','เรื่องไม่เคยมีเวลาให้กัน'],['about a message left unread','เรื่องอ่านแล้วไม่ตอบ'],['about keeping everything a secret','เรื่องที่ต้องหลบๆ ซ่อนๆ'],['about something small that was not small at all','จากเรื่องเล็กที่จริงๆ ไม่เล็กเลย'],['about work','เรื่องงาน']]);rmLog(C,`An argument ${w[0]}.`,`ทะเลาะกัน${w[1]}`)}
 else if(C.cf>34&&Math.random()<.05*(rA.kind+rB.kind)){C.cf=cl(C.cf-18)}
 // breakup
 const pB=[A,B].map((m,d)=>{let p=.0035;p+=Math.max(0,42-C.l[d])/42*.11;p+=Math.max(0,C.cf-60)/40*.1;p+=C.tr<35?.05:0;p*=C.l[d]>70?.5:1;return days<14?0:p}),go=pB.map(p=>Math.random()<p);if(go[0]||go[1])return rmBreak(C,go[0]&&go[1]?null:go[0]?A.id:B.id,null);
 const cur=[A,B].filter(relAct);
 // friends notice
 if(Math.random()<.07+(days>200?.03:0)){const F=S.members.filter(m=>m.id!=A.id&&m.id!=B.id&&!C.know.includes(m.id)).map(m=>[m,Math.max(0,Math.max(rmBond(m,A),rmBond(m,B))-40)]).filter(z=>z[1]>0),m=F.length?nzW(F):null;if(m){C.know.push(m.id);rmLog(C,`${rmNm(m)} found out and promised to keep quiet.`,`${rmNm(m)} รู้เรื่องเข้าและสัญญาว่าจะไม่พูด`)}}
 if(!cur.length||C.vis=='pub')return;
 const pop=Math.max(...cur.map(m=>m.pop||0)),leak=.003+pop/100*.012+Math.min(.006,days/365*.004)+Math.min(.005,C.know.length*.001);
 if(C.afOf||C.af){const O=C.afOf?rmS().p[C.afOf]:C;if(O&&O.st=='date'&&O.af&&O.af.kind!='emo'&&Math.random()<leak*1.1)return rmScandal(O)}
 if(C.out||C.afOf)return;
 if(Math.random()<leak){const k=C.deny?'scandal':C.ru||Math.random()<.4?'expose':'rumor';if(k=='rumor')C.ru=now;else C.out=1;rmNews(k,C);return}
 // going public needs a yes from both
 if(days>=100&&C.l[0]>=58&&C.l[1]>=58&&!C.af&&Math.random()<.016+(C.ru?.012:0)){const f=Math.random()<.5?0:1,X=f?B:A,Y=f?A:B,yes=m=>{const d=rmDir(C,m.id),r=relRp(m);return Math.random()<cl(.12+C.l[d]/240+(r.soc-1)*.2+(r.ind-1)*.15+(relAct(m)?(rmAge(m)-22)*.012:.2),.05,.85)};
  if(yes(Y)){C.vis='pub';C.pd=now;C.out=1;rmLog(C,'They decided together to tell everyone.','ทั้งคู่ตัดสินใจร่วมกันว่าจะเปิดตัว');[A,B].forEach(m=>rmFeel(m,{mor:4,mh:3}));rmNews('ann',C)}else{C.cf=cl(C.cf+6);rmLog(C,`${rmNm(X)} wanted to go public; ${rmNm(Y)} was not ready.`,`${rmNm(X)} อยากเปิดตัว แต่ ${rmNm(Y)} ยังไม่พร้อม`)}}}
// cheating becomes public
function rmScandal(C){const a=C.af;if(!a)return;const o={by:a.by,third:a.third,vic:C.a==a.by?C.b:C.a,again:rmS().ch.filter(z=>z.by==a.by&&z.pub).length};const D=a.third!=null?rmS().p[relKey(a.by,a.third)]:null;C.out=1;if(D&&D.st=='date')D.out=1;o.brk=rmFound(C,1)?1:0;rmNews('cheat',C,o)}
// ---- the end of a relationship ----------------------------------------------------------------------------------------------------------
const RM_W={
 love:['fell out of love','หมดรักกันแล้ว','ความรู้สึกที่ค่อยๆ จางหายไป'],cheat:['cheating','มีมือที่สาม นอกใจ','การนอกใจ'],argue:['frequent arguments','ทะเลาะกันบ่อย','การทะเลาะที่เกิดซ้ำแทบทุกสัปดาห์'],
 time:['no time together','ไม่มีเวลาให้กัน','ตารางงานที่ทำให้แทบไม่ได้เจอกัน'],clash:['conflicting personalities','นิสัยเข้ากันไม่ได้','นิสัยที่ต่างกันเกินไป'],family:['family disagreement','ครอบครัวไม่เห็นด้วย','ครอบครัวที่ไม่เห็นด้วยกับความสัมพันธ์'],
 dist:['distance','รักทางไกลไปต่อไม่ไหว','ระยะทางและชีวิตที่อยู่กันคนละที่'],third:['third-party interference','มีคนอื่นเข้ามาแทรกแซง','คนรอบข้างที่เข้ามาก้าวก่าย'],pile:['unresolved conflicts piling up','ปัญหาสะสมที่ไม่เคยเคลียร์','ปัญหาคาใจที่สะสมมานาน'],
 plan:['different plans for the future','วางอนาคตไว้คนละทาง','เส้นทางชีวิตที่อยากเดินไปคนละทาง'],toxic:['an unhealthy relationship','ความสัมพันธ์ที่บั่นทอนกัน','ความสัมพันธ์ที่ทำร้ายจิตใจกัน'],set:['they are better as friends','กลับไปเป็นเพื่อนกัน','การตกลงกลับไปเป็นเพื่อนกัน'],co:['pressure from the company','แรงกดดันจากต้นสังกัด','แรงกดดันจากต้นสังกัด']};
function rmWhy(C,A,B,by){const m=by==null?null:rmM(by),l=m?C.l[rmDir(C,by)]:Math.min(...C.l),cp=rmCp(A,B),op=rmOpp(A,B),act=relAct(A)&&relAct(B),same=act&&gsGid(A)==gsGid(B),fam=x=>x.mot&&typeof x.mot.fam=='number'?x.mot.fam:25,ch=rmChOf(C);
 return nzW([['love',Math.max(0,50-l)/9],['cheat',ch&&ch.found&&S.day-ch.d<400?5:0],['argue',C.ar*.7],['time',Math.max(0,.55-op)*7],['clash',Math.max(0,52-cp)/9],['family',.35+Math.max(fam(A),fam(B))/90],['dist',same?0:act?.9:1.2],['third',.25+C.know.length*.12],['pile',C.ar>=3?C.cf/28:0],['plan',.4+(act?0:.7)+Math.max(0,Math.max(rmAge(A),rmAge(B))-23)*.12],['toxic',C.tr<30&&C.cf>65?4:0]])||'love'}
function rmBreak(C,by,why,o){o=o||{};const A=rmM(C.a),B=rmM(C.b);if(!A||!B)return;why=why||rmWhy(C,A,B,by);const now=S.day,ch=rmChOf(C),vic=why=='cheat'&&ch?ch.vic:null,pub=C.vis=='pub'||!!C.out,cp=rmCp(A,B),cf=C.cf;if(C.af)rmAfEnd(C,0);if(C.afOf){const O=rmS().p[C.afOf];if(O)O.af=null;C.afOf=null}
 rmAll().forEach(D=>{if(D.afOf==C.k)D.afOf=null});if(C.st!='date')return;C.e.push({s:C.s,e:now,v:C.vis,o:C.out?1:0,pd:C.pd,w:why,by});if(C.e.length>8)C.e.splice(1,1);
 [[A,0],[B,1]].forEach(([m,d])=>{const r=relRp(m),k=(by==null?.6:by==m.id?.55:1)*(why=='cheat'?(m.id==vic?1.5:.7):why=='toxic'?.45:why=='plan'||why=='love'?.8:1),h=C.l[d]*k*(r.sens||1)*(r.ind>1.15?.8:1);
  if(h<18)rmFeel(m,{mh:-2,mor:-1});else rmFeel(m,{mh:-Math.round(Math.min(28,h*.34)),mor:-Math.round(Math.min(18,h*.22)),mood:h>45?'Sad':'Lonely',days:Math.round(cl(h/3,6,30)),mot:-Math.round(h*.18),loy:why=='co'?-8:0});if(relAct(m)&&h>=35)m.rmh=now+Math.round(cl(h*.6,14,45))});
 C.xr=why=='toxic'||(why=='cheat'&&Math.random()<.55)?'cut':cf>58||why=='cheat'||why=='argue'&&Math.random()<.6?'avoid':cp>=55&&cf<40&&Math.random()<.65?'friend':'ok';
 const P=relGet(C.a,C.b);if(P){const q={cut:[30,45],avoid:[18,30],ok:[8,6],friend:[2,0]}[C.xr];P.x=P.x.map(x=>+cl(x-q[0]).toFixed(1));P.c=+cl(P.c+q[1]).toFixed(1)}
 const W=RM_W[why],X=by==null?null:rmM(by);C.st='ex';C.w=why;rmUn(C);rmLog(C,by==null?`They agreed to break up: ${W[0]}.`:`${rmNm(X)} ended it: ${W[0]}.`,by==null?`ตกลงเลิกกันด้วยดี เหตุผล: ${W[1]}`:`${rmNm(X)} เป็นฝ่ายขอเลิก เหตุผล: ${W[1]}`);
 if(pub&&!o.nn)rmNews(['cheat','toxic','argue','pile'].includes(why)?'splitbad':'split',C,{why,by,vic})}
// ---- former couples ------------------------------------------------------------------------------------------------------------------------
const RM_BACK={love:.7,cheat:.25,argue:.8,time:1.4,clash:.5,family:1,dist:1.3,third:1.1,pile:.6,plan:1.2,toxic:.04,co:1.4};
function rmAfter(C,A,B){C.l=C.l.map(x=>+(x*.987).toFixed(1));const L=C.e[C.e.length-1];if(!L)return;if((C.xr=='avoid'||C.xr=='ok')&&S.day-L.e>150&&Math.random()<.012)C.xr=C.xr=='avoid'?'ok':'friend';
 if(!(relAct(A)||relAct(B))||S.day-L.e<45||C.l[0]<24||C.l[1]<24||rmTaken(A.id)||rmTaken(B.id)||!rmOk(A,B))return;const same=relAct(A)&&relAct(B)&&gsGid(A)==gsGid(B),k=(RM_BACK[L.w]??.8)*((L.w=='time'||L.w=='dist')&&same?1.6:1)*(C.xr=='cut'?.1:C.xr=='avoid'?.5:C.xr=='friend'?1.4:1),low=[A,B].some(m=>relAct(m)&&wlOf(m).mh<30)?.5:1;
 if(Math.random()<.009*k*low*(rmCp(A,B)/60)*Math.min(...C.l)/45){const pub=L.v=='pub';C.l=C.l.map(x=>cl(x+22));rmStart(C,A,B,1);if(pub&&Math.random()<.6){C.vis='pub';C.pd=S.day;C.out=1;rmNews('back',C)}}}
// ---- weekly ---------------------------------------------------------------------------------------------------------------------------------
function rmWeek(){rmAll().forEach(C=>{try{const A=rmM(C.a),B=rmM(C.b);if(!A||!B)return;if(C.st=='date')rmLive(C,A,B);else if(C.st=='ex')rmAfter(C,A,B);else rmGrow(C,A,B)}catch(e){console.error('romance',e)}});
 const E=rmPool();E.filter(relAct).forEach(m=>{try{rmCrush(m,E)}catch(e){console.error('romance',e)}});const R=rmS();if(R.ch.length>400)R.ch.splice(0,R.ch.length-400)}
function rmNews(kind,C,o){rmS().pend.push({kind,k:C.k,d:S.day,...(o||{})})}
function rmDaily(){const R=rmS();if(!R)return;const wk=Math.floor(S.day/7);if(R.wk==null)R.wk=wk;if(wk!=R.wk){R.wk=wk;rmWeek()}
 if(S.day%7==3)rmFalse();rmAfDay();rmHairDay();R.pend=R.pend.filter(p=>S.day-p.d<=45&&(p.kind=='false'||R.p[p.k]));if(R.pend.length&&nzS().q.length<5&&S.fb&&S.fb.segs)rmStory(R.pend.shift())}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{if(S&&S.members&&S.members.length)rmDaily()}catch(e){console.error('romance',e)}return r}}
// saves: records are keyed by the two members, so a load can never double them
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S){const R=rmS();Object.keys(R.p).forEach(k=>{const C=R.p[k];if(!C||C.a==null||C.b==null||relKey(C.a,C.b)!=k||C.a==C.b){delete R.p[k];return}['e','h','know'].forEach(q=>{if(!Array.isArray(C[q]))C[q]=[]});if(!Array.isArray(C.l))C.l=[0,0];if(!Array.isArray(C.nm))C.nm=[rmNm(rmM(C.a)),rmNm(rmM(C.b))]})}}catch(e){console.error(e)}return r}}
// random dating stories of the older news list: photographs now come from real relationships, empty rumours from rmFalse()
['sc_date','sc_rumor'].forEach(k=>{const t=NZ_TPL.find(z=>z[0]==k);if(t)t[4]=()=>false});
