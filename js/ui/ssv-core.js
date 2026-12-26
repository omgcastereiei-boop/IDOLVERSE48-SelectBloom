// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Special Single Voting (engine)
// -------------------------------------------------------------------------------------
//  A temporary company project: members of the existing groups become candidates for ONE special single and fans vote.
//  It is not a unit and it never reads or writes a General Election vote, ranking or record (S.ge is only READ to know
//  whether an election is near, because fans save money for it).
//  · S.ssv = {v, seq, list:[campaign]} — company level. Every campaign keeps its own rules (nothing is shared).
//  · State machine (SSV_ST): each state can only move to the next one; dates drive it from the daily tick.
//  · Application: voluntary (each member decides for herself), management selected (may decline if the rules allow it),
//    mandatory (only if the campaign rules enable it). Every answer and its reasons are recorded.
//  · Voting: the existing fan database (S.fb.segs). A segment is a block of fans with the same profile; every segment
//    decides on its own (budget, stance towards the election, theme, favourites, timing, ranking so far). There is no
//    popularity → votes formula, and no bonus / penalty / cap for past results.
//  · ssvSubmit() is the ONLY way a vote enters: unique transaction id, unique ballot serials, eligible candidates, voting
//    period, fan budget. Rejected submissions are kept in c.rej. The ledger c.tx is never edited after closing.
//  · Results are calculated once from the ledger (c.done.calc) and announced once. Production creates one Special Release
//    project (special-rel.js) with the winning lineup; its Center is stored apart from the regular Center record.
// =====================================================================================
const SV_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const SSV_ST=['draft','ann','app','appc','cand','vote','votec','res','prod','rel','arch'];
const SSV_SN={draft:['Draft','ร่าง'],ann:['Announced','ประกาศแล้ว'],app:['Application Open','เปิดรับสมัคร'],appc:['Application Closed','ปิดรับสมัคร'],cand:['Candidates Finalized','ยืนยันผู้สมัครแล้ว'],vote:['Voting Open','เปิดโหวต'],votec:['Voting Closed','ปิดโหวตแล้ว'],res:['Results Announced','ประกาศผลแล้ว'],prod:['Production','กำลังผลิต'],rel:['Released','วางจำหน่ายแล้ว'],arch:['Archived','เก็บในประวัติ']};
// theme: [EN, TH, default title EN, TH, description EN, TH, background, colours, concept]
const SSV_TH={
 intl:['International collaboration','คอลแลบระดับนานาชาติ','World Bloom Project','World Bloom Project','A special single made together with an overseas team. Fans choose who will stand on it.','ซิงเกิลพิเศษที่ทำร่วมกับทีมงานต่างประเทศ แฟนๆ เป็นคนเลือกว่าใครจะได้ร้อง','concert',['#3f6fd8','#8a5bd6'],'cool'],
 oversea:['Overseas promotion','โปรโมตต่างประเทศ','Beyond the Sea','Beyond the Sea','The lineup that will introduce our groups to audiences abroad.','ไลน์อัปที่จะพาวงของเราไปแนะนำตัวกับแฟนต่างประเทศ','tour',['#1f9bb8','#5bc7a8'],'fresh'],
 brand:['Sponsor / brand collaboration','คอลแลบกับแบรนด์ผู้สนับสนุน','Brand Collaboration Single','ซิงเกิลคอลแลบกับแบรนด์','A song for a brand campaign, with the members chosen by fans as its faces.','เพลงประกอบแคมเปญของแบรนด์ โดยแฟนๆ เลือกเมมเบอร์ที่จะเป็นหน้าเป็นตา','iv_studio',['#e0607e','#f0a35a'],'pretty'],
 season:['Seasonal special single','ซิงเกิลพิเศษตามฤดูกาล','Seasonal Special Single','ซิงเกิลพิเศษประจำฤดูกาล','A limited song for the season, sung by a lineup that exists only this once.','เพลงลิมิเต็ดประจำฤดูกาล กับไลน์อัปที่มีแค่ครั้งนี้ครั้งเดียว','stage',['#f08ab0','#f7c46a'],'cute'],
 anniv:['Anniversary project','โปรเจกต์ครบรอบ','Anniversary Special Single','ซิงเกิลพิเศษครบรอบ','A thank-you single for the anniversary, with a lineup decided by the fans.','ซิงเกิลขอบคุณแฟนๆ ในโอกาสครบรอบ ไลน์อัปมาจากคะแนนโหวต','auditorium',['#c99a3a','#b05a9c'],'elegant'],
 ent:['Special music / entertainment collaboration','คอลแลบพิเศษด้านดนตรีและบันเทิง','Special Collaboration Single','ซิงเกิลคอลแลบพิเศษ','A collaboration with a special creator team for one song only.','ร่วมงานกับทีมสร้างสรรค์พิเศษ สำหรับเพลงเดียวเท่านั้น','screening',['#7a4fd0','#e05a9c'],'dark'],
 other:['Limited-time company project','โปรเจกต์พิเศษระยะสั้นของค่าย','Limited Project Single','ซิงเกิลโปรเจกต์พิเศษ','A limited-time project of the company.','โปรเจกต์พิเศษช่วงสั้นๆ ของค่าย','history',['#5a6a9c','#a07ad0'],'energy']};
// concept: [EN, TH, member affinity key, fan taste key, song concept]
const SSV_CON={cute:['Cute','น่ารัก','cute','cute','Cute'],fresh:['Fresh & energetic','สดใสมีพลัง','energetic','energy','Energetic'],energy:['Powerful','พลังแรง','energetic','energy','Energetic'],cool:['Cool','เท่','cool','cool','Cool'],elegant:['Elegant','สง่างาม','mature','elegant','Elegant'],pretty:['Pretty & pure','สวยใส','pretty','pure','Pure'],dark:['Dark','ดาร์ก','dark','dark','Dark'],emo:['Emotional','ซึ้งกินใจ','mature','emotional','Emotional']};
// voting methods: [EN, TH, price ¥, votes, budget kind, income label]
const SSV_M={cd:['Special voting CD','ซีดีสำหรับโหวต',300,1,'cd','Special vote CD: '],tk:['Voting ticket','บัตรโหวตพิเศษ',250,1,'other','Special vote ticket: '],merch:['Campaign goods set','เซ็ตสินค้าแคมเปญ',500,2,'merch','Special vote merchandise: '],promo:['Promotion activity','กิจกรรมโปรโมต',0,1],mis:['Campaign mission','ภารกิจแคมเปญ',0,1]};
const SSV_WHY={ // apply
 win:['Wants to win this one','อยากชนะแคมเปญนี้'],chall:['Wants to challenge herself','อยากท้าทายตัวเอง'],expo:['Wants more people to know her','อยากให้คนรู้จักมากขึ้น'],concept:['Likes the concept','ชอบคอนเซ็ปต์ของแคมเปญ'],rep:['Wants to represent her group','อยากเป็นตัวแทนของวง'],other:['Wants to work with members of other groups','อยากทำงานกับเมมเบอร์ต่างวง'],career:['Sees it as a step for her career','มองว่าเป็นก้าวสำคัญของเส้นทางอาชีพ'],image:['It suits her image','เข้ากับภาพลักษณ์ของตัวเอง'],
 // decline
 ge:['Wants fans to save for the coming General Election','อยากให้แฟนๆ เก็บเงินไว้สำหรับเลือกตั้งที่กำลังจะมา'],enough:['Feels she has had many chances already','รู้สึกว่าได้รับโอกาสมาเยอะแล้ว'],give:['Wants another member to have the chance','อยากให้เมมเบอร์คนอื่นได้โอกาส'],focus:['Wants to focus on her own group','อยากโฟกัสกับวงของตัวเอง'],nocon:['Not interested in the concept','ไม่ได้สนใจคอนเซ็ปต์นี้'],prio:['Has other priorities now','มีเรื่องอื่นที่ให้ความสำคัญมากกว่าในตอนนี้'],noimg:['Feels it does not suit her','คิดว่าไม่เข้ากับภาพลักษณ์ของตัวเอง'],
 man:['Assigned under the campaign rules','ได้รับมอบหมายตามกติกาแคมเปญ'],bind:['Selected by management','ฝ่ายบริหารคัดเลือก']};
const SSV_SKIP={nofav:['No favourite among the candidates','ไม่มีคนที่เชียร์ลงสมัคร'],ge:['Saving for the General Election','เก็บเงินไว้โหวตเลือกตั้งใหญ่'],reg:['Prefers to support regular singles','อยากสนับสนุนซิงเกิลปกติมากกว่า'],con:['Not interested in the concept','ไม่ชอบคอนเซ็ปต์'],money:['Saving money','ช่วงนี้ประหยัดเงิน'],other:['Supports in other ways','สนับสนุนด้วยวิธีอื่น']};
const SSV_EL={left:['No longer a member','ไม่ได้เป็นเมมเบอร์แล้ว'],group:['Group not eligible','วงไม่เข้าเงื่อนไข'],status:['Membership status not eligible','สถานะไม่เข้าเงื่อนไข'],days:['Not long enough in the group','อยู่ในวงยังไม่ครบกำหนด'],age:['Below the age requirement','อายุไม่ถึงเกณฑ์'],gender:['Gender requirement','ไม่ตรงเงื่อนไขเพศ'],leave:['On leave','กำลังพักงาน'],grad:['Leaves before the release','จบการศึกษาก่อนวันวางจำหน่าย'],bloom:['Away on another project','ติดโปรเจกต์อื่นอยู่']};
const ssvTr=a=>a?SV_T(a[0],a[1]):'';
function ssvS(){if(!S)return null;if(!S.ssv||typeof S.ssv!='object'||Array.isArray(S.ssv))S.ssv={v:1,seq:0,list:[]};const X=S.ssv;if(!Array.isArray(X.list))X.list=[];X.seq=+X.seq||0;return X}
const ssvGet=id=>(ssvS()||{list:[]}).list.find(c=>c.id==id)||null;
const ssvIx=c=>SSV_ST.indexOf(c.st);
const ssvAt=(c,k)=>ssvIx(c)>=SSV_ST.indexOf(k);
const ssvMem=id=>(S.members||[]).find(m=>m.id==id)||(S.alumni||[]).find(m=>m.id==id)||null;
const ssvR=s=>{const f=mulb(gv3H(s));f();return f};
const ssvN=r=>{let u=0;while(!u)u=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*r())};
const ssvCl=(x,a,b)=>Math.max(a,Math.min(b,x));
const ssvGroups=()=>(S.groups||[]).filter(g=>g.type!='unit'&&g.type!='solo'&&!g.ext&&!g.dis&&dbcDeb(g));
function ssvLog(c,k,th,en,by){c.hist.push([S.day,k,th,en,by||0])}
// ---- the only way to change state ------------------------------------------------------------------------------------------------
function ssvGo(c,to){const i=ssvIx(c);if(SSV_ST[i+1]!==to)return false;
 if(to=='vote'&&!(c.cand&&c.cand.length&&c.done.cand))return false;if(to=='votec'&&!(S.day>c.d.vc))return false;if(to=='res'&&!c.done.calc)return false;if(to=='prod'&&(!c.done.res||!c.srx))return false;if(to=='rel'&&!c.rel)return false;
 c.st=to;ssvLog(c,'state','สถานะ: '+SSV_SN[to][1],'Status: '+SSV_SN[to][0]);return true}
// ---- create / configure ----------------------------------------------------------------------------------------------------------
function ssvNew(th){const X=ssvS();th=SSV_TH[th]?th:'season';const T=SSV_TH[th],G=ssvGroups(),d=S.day;if(!G.length)return null;
 const c={id:'sv'+(++X.seq),no:X.seq,v:1,st:'draft',made:d,host:(G.find(g=>g.id==(gsMain()||{}).id)||G[0]).id,title:SV_T(T[2],T[3]),desc:SV_T(T[4],T[5]),theme:th,con:T[8],poster:{bg:T[6],col:T[7].slice()},
  pos:Math.min(7,Math.max(1,S.members.filter(isPlay).length)),groups:G.map(g=>g.id),elig:{tr:1,days:0,age:0,sex:''},app:{vol:1,inv:1,man:0,dec:1},
  vote:{m:{cd:1,tk:1,merch:0,promo:1,mis:0},chg:1,disp:'full'},win:{cen:'first',all:1,n:0},fmt:'cd',rules:'',d:{ann:d,ao:d+1,ac:d+8,vo:d+11,vc:d+20,res:d+22,prod:d+24,rel:d+58},
  ap:{},hist:[],news:[],cand:[],tx:[],ts:0,sr:0,rej:[],votes:{},rk:[],ev:[],done:{},skip:{},beh:{one:0,div:0},inc:0,yen:0};
 X.list.push(c);return c}
const SSV_DK=[['ao','Applications open','เปิดรับสมัคร',1],['ac','Application deadline','ปิดรับสมัคร',2],['vo','Voting opens','เปิดโหวต',2],['vc','Voting deadline','ปิดโหวต',2],['res','Results','ประกาศผล',1],['prod','Production starts','เริ่มผลิต',0],['rel','Planned release','วันวางจำหน่าย',29]];
function ssvErr(c){const r=[],E=(en,th)=>r.push(SV_T(en,th));if(!String(c.title||'').trim())E('Enter a campaign title.','ใส่ชื่อแคมเปญ');if(!(c.pos>=1))E('At least 1 position.','ต้องมีอย่างน้อย 1 ตำแหน่ง');
 if(!c.groups.length)E('Choose at least one eligible group.','เลือกวงที่มีสิทธิ์อย่างน้อย 1 วง');if(!c.app.vol&&!c.app.inv&&!c.app.man)E('Enable at least one way to take part.','เปิดวิธีเข้าร่วมอย่างน้อย 1 แบบ');
 if(!Object.keys(SSV_M).some(k=>c.vote.m[k]))E('Enable at least one voting method.','เปิดวิธีโหวตอย่างน้อย 1 แบบ');let p=S.day;SSV_DK.forEach(([k,en,th,mn])=>{if(!(c.d[k]>=p+mn))E(`${en}: earliest ${jd(p+mn)}.`,`${th}: เร็วที่สุด ${jd(p+mn)}`);p=Math.max(p+mn,c.d[k]||0)});
 const el=S.members.filter(m=>!ssvElig(c,m).length).length;if(!el)E('No member meets the requirements.','ไม่มีเมมเบอร์ที่เข้าเงื่อนไข');else if(el<c.pos)E(`Only ${el} members meet the requirements for ${c.pos} positions.`,`มีเมมเบอร์เข้าเงื่อนไขแค่ ${el} คน แต่เปิด ${c.pos} ตำแหน่ง`);
 if(!c.win.all&&!(c.win.n>=1&&c.win.n<c.pos))E('Main song: choose a number smaller than the number of winners.','จำนวนคนในเพลงหลักต้องน้อยกว่าจำนวนผู้ชนะ');return r}
// eligibility: the campaign's own rules only. A former election No.1 is never blocked, limited or handicapped here.
function ssvElig(c,m){const r=[];if(!m||!S.members.includes(m)||m.status=='graduated')return['left'];if(!c.groups.some(g=>g==gsGid(m)))r.push('group');if(!(isAct(m)||(c.elig.tr&&m.status=='trainee')))r.push(m.status=='leave'?'leave':'status');
 if(c.elig.days&&S.day-(m.joined||0)<c.elig.days)r.push('days');if(c.elig.age&&(m.age||0)<c.elig.age)r.push('age');if(c.elig.sex&&(m.gender||'f')!=c.elig.sex)r.push('gender');if(m.wel&&m.wel.leave&&!r.includes('leave'))r.push(m.wel.leave.type=='bloom'?'bloom':'leave');
 if(m.grad&&!m.grad.done&&(m.grad.kind=='dismiss'||(m.grad.target!=null&&m.grad.target<=c.d.rel)))r.push('grad');return r}
function ssvAnnounce(c){if(c.st!='draft')return false;const e=ssvErr(c);if(e.length)return false;c.d.ann=S.day;if(!ssvGo(c,'ann'))return false;ssvNews(c,'ann');return true}
function ssvCancel(c,why){if(ssvAt(c,'vote')||c.st=='draft')return false;ssvLog(c,'admin','ยกเลิกแคมเปญ: '+why,'Campaign cancelled: '+why,1);c.cancel={day:S.day,why};c.st='arch';ssvNews(c,'cancel');return true}
// ---- the member's own decision ---------------------------------------------------------------------------------------------------------
// is an election near for this group? (read only)
function ssvGe(gid){try{const G=gsCtx(gid,'ge'),L=(G&&G.list)||[];const a=L.find(e=>e.st!='done');if(a)return{st:a.st,w:a.st=='voting'?1:a.st=='closed'||a.st=='scheduled'||a.st=='ceremony'?.15:.9};const l=L.filter(e=>e.st=='done'&&e.vStart!=null).at(-1);if(l){const d=l.vStart+365-S.day;if(d<=150&&d>-60)return{st:'soon',w:ssvCl(1-d/200,.3,.9)}}}catch(e){}return{st:null,w:0}}
const ssvCareer=m=>{const L=(m.hist||[]).filter(h=>h&&!h.sp&&h.cat=='main'&&S.day-(h.day??-999)<=365);return{n:L.length,cen:L.filter(h=>h.center).length}};
function ssvDecide(c,m,inv){const r=ssvR(c.id+'|dec|'+m.id),J=()=>(r()-.5)*.42,rp=m.rp||{},af=((m.aff||{})[(SSV_CON[c.con]||SSV_CON.cute)[2]]??40)/100,K=ssvCareer(m),ge=ssvGe(gsGid(m)),multi=c.groups.length>1,load=(m.wel&&m.wel.load)||0;
 const cap=typeof capOf=='function'&&(()=>{try{return!!capOf(m.id)}catch(e){return 0}})();
 const pro={win:((rp.comp??1)-.9)*1.1+((m.pas??50)-50)/160,chall:(m.pers=='Genki'||m.pers=='Serious'?.22:.05),expo:K.n==0?.42:K.n==1?.22:.02,concept:(af-.42)*1.5,rep:((m.loy??50)-50)/110,other:multi?((rp.soc??1)-.88)*.9:-9,career:((m.mot&&m.mot.ds)||30)/220,image:(af-.5)*1.1};
 const con={ge:ge.w?ge.w*(.18+((rp.kind??1)-.85)*.6):-9,enough:K.n>=3?Math.min(.32,.08*K.n):-9,give:((rp.kind??1)-.95)*.8+((m.gen||9)<=1&&K.n?.12:0),focus:(cap?.28:0)+((m.loy??50)>70?.12:-.05),nocon:(.38-af)*1.4,prio:load>60?.3:.02,noimg:(.32-af)*1.1};
 let s=.1;[pro,con].forEach((o,i)=>{for(const k in o){if(o[k]<-5){delete o[k];continue}o[k]+=J();if(o[k]>0)s+=(i?-.72:.5)*o[k]}});
 let p=ssvCl(1/(1+Math.exp(-3*s)),.1,.92);if(inv)p=.45+.5*p;const yes=r()<p,L=Object.entries(yes?pro:con).sort((a,b)=>b[1]-a[1]);
 return{yes,p:+p.toFixed(2),why:L.filter((x,i)=>i==0||x[1]>.16).slice(0,3).map(x=>x[0])}}
// one record per member: a second application / invitation can never create a second entry
// ap[mid] = {t:'vol'|'inv'|'man', s:'in'|'no'|'wait'|'bad', d, why:[..], inv:{d, a}}
function ssvApply(c,m,why){if(c.st!='app'||S.day<c.d.ao||S.day>c.d.ac)return'late';if(!c.app.vol)return'closed';const e=ssvElig(c,m);if(e.length)return e[0];if(c.ap[m.id])return'dup';c.ap[m.id]={t:'vol',s:'in',d:S.day,why};ssvLog(c,'app',`${m.name} สมัครเข้าร่วม`,`${m.name} applied`);return'ok'}
function ssvInvite(c,m){if(c.st!='app'||S.day>c.d.ac)return'late';if(!c.app.inv)return'closed';const e=ssvElig(c,m);if(e.length)return e[0];const a=c.ap[m.id];if(a&&(a.s!='no'||a.inv))return'dup';
 c.ap[m.id]={t:'inv',s:c.app.dec?'wait':'in',d:S.day,why:c.app.dec?[]:['bind'],inv:{d:S.day},prev:a?a.why:undefined};ssvLog(c,'inv',`ฝ่ายบริหารเชิญ ${m.name}`,`Management invited ${m.name}`,1);if(!c.app.dec)c.ap[m.id].inv.a='yes';ssvPost(c,'inv',{m:m.id});return'ok'}
function ssvMand(c,m){if(c.st!='app'||S.day>c.d.ac)return'late';if(!c.app.man)return'closed';const e=ssvElig(c,m);if(e.length)return e[0];const a=c.ap[m.id];if(a&&a.t=='man')return'dup';c.ap[m.id]={t:'man',s:'in',d:S.day,why:['man'],prev:a&&a.s=='no'?a.why:undefined};ssvLog(c,'man',`กำหนดให้ ${m.name} เข้าร่วม (ตามกติกา)`,`${m.name} assigned as a mandatory participant`,1);return'ok'}
function ssvAnswer(c,m){const a=c.ap[m.id];if(!a||a.s!='wait')return;const D=ssvDecide(c,m,1);a.s=D.yes?'in':'no';a.why=D.why;a.inv.a=D.yes?'yes':'no';a.inv.ad=S.day;ssvLog(c,'ans',`${m.name} ${D.yes?'ตอบรับ':'ปฏิเสธ'}คำเชิญ`,`${m.name} ${D.yes?'accepted':'declined'} the invitation`);if(!D.yes)ssvPost(c,'decl',{m:m.id,why:D.why[0]})}
function ssvAppDay(c){const len=Math.max(1,c.d.ac-c.d.ao+1);let po=0;S.members.forEach(m=>{const a=c.ap[m.id];if(a&&a.s=='wait'){const w=1+Math.floor(ssvR(c.id+'|ans|'+m.id)()*3);if(S.day-a.inv.d>=w||S.day>=c.d.ac)ssvAnswer(c,m);return}
  if(a||!c.app.vol||ssvElig(c,m).length)return;const day=c.d.ao+Math.floor(ssvR(c.id+'|day|'+m.id)()*len);if(S.day<day&&S.day<c.d.ac)return;
  const D=ssvDecide(c,m,0);if(D.yes){ssvApply(c,m,D.why);if(po<2&&Math.random()<.4){po++;ssvBloom(m,'ssva',c)}if(Math.random()<.35)ssvPost(c,'app',{m:m.id,why:D.why[0]})}
  else{c.ap[m.id]={t:'vol',s:'no',d:S.day,why:D.why};ssvLog(c,'dec',`${m.name} ตัดสินใจไม่สมัคร`,`${m.name} decided not to apply`);if(Math.random()<.4)ssvPost(c,'decl',{m:m.id,why:D.why[0]})}})}
// ---- finalization ---------------------------------------------------------------------------------------------------------------------------
function ssvFinal(c){if(c.st!='appc'||c.done.cand)return false;const L=[];Object.keys(c.ap).forEach(id=>{const a=c.ap[id],m=ssvMem(id);if(a.s!='in')return;const e=ssvElig(c,m);if(e.length){a.s='bad';a.bad=e;ssvLog(c,'bad',`นำ ${m?m.name:id} ออก: ${SSV_EL[e[0]][1]}`,`${m?m.name:id} removed: ${SSV_EL[e[0]][0]}`);return}L.push(+id)});
 c.cand=[...new Set(L)];if(!c.cand.length)return false;c.done.cand=S.day;c.votes={};c.cand.forEach(i=>c.votes[i]=0);return ssvGo(c,'cand')}
// exceptional change after the deadline and before voting: explicit administrative action with a reason, always recorded
function ssvAdmin(c,act,mid,why){why=String(why||'').replace(/[<>]/g,'').trim().slice(0,120);if(!why)return'why';if(!['appc','cand'].includes(c.st))return'locked';const m=ssvMem(mid);if(!m)return'left';
 if(act=='add'){const e=ssvElig(c,m);if(e.length)return e[0];const a=c.ap[m.id];if(a&&a.s=='in')return'dup';c.ap[m.id]={t:'inv',s:'in',d:S.day,why:['bind'],adm:1,prev:a?a.why:undefined};if(c.st=='cand'){c.cand.push(+mid);c.votes[mid]=0}}
 else{const a=c.ap[m.id];if(!a||a.s!='in')return'none';if(c.st=='cand'&&c.cand.length<=1)return'none';a.s='bad';a.adm=1;if(c.st=='cand'){c.cand=c.cand.filter(i=>i!=mid);delete c.votes[mid]}}
 ssvLog(c,'admin',`${act=='add'?'เพิ่ม':'ถอน'} ${m.name} หลังปิดรับสมัคร — ${why}`,`${act=='add'?'Added':'Removed'} ${m.name} after the deadline — ${why}`,1);return'ok'}
// ---- votes: the single entry point ------------------------------------------------------------------------------------------------------------
// ledger row: [id, day, segment, fan type, method, fans, votes, yen, {member: votes}, [first ballot, last ballot]]
const SSV_IDX=new WeakMap();
function ssvIds(c){let s=SSV_IDX.get(c);if(!s||s.n!=c.tx.length){s={n:c.tx.length,ids:new Set(c.tx.map(t=>t[0])),al:{}};c.tx.forEach(t=>{const A=s.al[t[2]]=s.al[t[2]]||{};for(const k in t[8])A[k]=(A[k]||0)+t[8][k]});SSV_IDX.set(c,s)}return s}
function ssvReject(c,t,why){c.rej.push([t&&t.id||null,S.day,why]);if(c.rej.length>60)c.rej.shift();return{ok:0,why}}
function ssvSubmit(c,t){if(!t||!t.id)return ssvReject(c,t,'id');if(c.st!='vote'||S.day<c.d.vo||S.day>c.d.vc)return ssvReject(c,t,'closed');
 const I=ssvIds(c);if(I.ids.has(t.id))return ssvReject(c,t,'duplicate');const M=SSV_M[t.k],mv=t.k=='mv';if(!mv&&(!M||!c.vote.m[t.k]))return ssvReject(c,t,'method');if(mv&&!c.vote.chg)return ssvReject(c,t,'method');
 const al={};let sum=0;for(const k in t.al){const v=t.al[k];if(!Number.isInteger(v))return ssvReject(c,t,'amount');if(!v)continue;if(!c.cand.includes(+k)||(v>0&&(c.out||{})[k]))return ssvReject(c,t,'candidate');if(v<0&&!mv)return ssvReject(c,t,'amount');al[k]=v;sum+=v}
 const s=(S.fb.segs||[]).find(z=>z.id==t.seg);if(!s||!(s.n>0))return ssvReject(c,t,'fan');const fans=Math.max(1,Math.min(s.n,Math.round(t.fans||1)));let yen=0,sr=null;
 if(mv){if(sum!==0)return ssvReject(c,t,'amount');const A=I.al[s.id]||{};for(const k in al)if(al[k]<0&&(A[k]||0)+al[k]<0)return ssvReject(c,t,'points')}
 else{if(!(sum>0)||!Number.isInteger(sum))return ssvReject(c,t,'amount');const units=Math.ceil(sum/M[3]);if(sum%M[3])return ssvReject(c,t,'amount');yen=units*M[2];
  if(yen>s.n*Math.max(0,s.bl||0)+.5)return ssvReject(c,t,'budget');
  if(t.sr){if(t.sr[0]<=c.sr)return ssvReject(c,t,'ticket');} // a ballot serial that was already used
  if(!M[2]){const P=c.pl&&c.pl[s.id],q=P?P.fq[t.k]||0:0,mx=P?P.n*(t.k=='mis'?ssvMis(c):1):s.n;if(q+sum>mx)return ssvReject(c,t,'ticket');if(P)P.fq[t.k]=q+sum}
  sr=[c.sr+1,c.sr+sum];c.sr+=sum}
 if(yen){s.bl=Math.max(0,s.bl-yen/s.n);try{const kd=M[4],T=fxTx(),K=T.k[kd]=T.k[kd]||{y:0,u:0,t:0,b:0};K.y+=yen;K.u+=sum;K.t+=fans;T.tot+=yen;T.cat[s.ft]=(T.cat[s.ft]||0)+yen;for(const k in al){const Q=T.mem[k]=T.mem[k]||{};Q[kd]=(Q[kd]||0)+yen*al[k]/sum;const m=get(+k);if(m)T.grp[gsGid(m)]=(T.grp[gsGid(m)]||0)+yen*al[k]/sum}s.bx=s.bx||{};s.bx[kd]=Math.min(s.n,(s.bx[kd]||0)+fans*(1-(s.bx[kd]||0)/s.n));fxS().tv=(fxS().tv||0)+1}catch(e){console.error(e)}}
 c.tx.push([t.id,S.day,s.id,s.ft,t.k,fans,mv?0:sum,yen,al,sr]);c.yen+=yen;I.ids.add(t.id);I.n=c.tx.length;const A=I.al[s.id]=I.al[s.id]||{};for(const k in al){A[k]=(A[k]||0)+al[k];c.votes[k]=(c.votes[k]||0)+al[k]}
 return{ok:1,yen,votes:sum}}
const ssvTx=c=>c.id+'-'+(++c.ts);
const ssvMis=c=>1+Math.floor((S.day-c.d.vo)/3); // campaign missions unlocked so far (one ballot per fan each)
const ssvTot=c=>Object.values(c.votes||{}).reduce((a,b)=>a+b,0);
function ssvRank(c,V){V=V||c.votes;return c.cand.filter(i=>!(c.out||{})[i]).map(id=>({id,v:V[id]||0})).sort((a,b)=>b.v-a.v||a.id-b.id).map((r,i,L)=>({...r,rank:i+1,gap:i?L[i-1].v-r.v:0}))}
// ---- how each block of fans decides (made once, when voting opens) ---------------------------------------------------------------------
const SSV_P={casual:.07,oshi:.24,dedicated:.46,hardcore:.6},SSV_W={casual:.35,oshi:.4,dedicated:.5,hardcore:.62};
const ssvBin=(n,p,r)=>{if(n<=0||p<=0)return 0;if(n<30){let k=0;for(let i=0;i<n;i++)if(r()<p)k++;return k}return Math.round(ssvCl(n*p+ssvN(r)*Math.sqrt(n*p*(1-p)),0,n))};
function ssvPlan(c){if(c.pl)return;c.pl={};c.skip={};c.beh={one:0,div:0};const CA=new Set(c.cand),paid=Object.keys(SSV_M).some(k=>c.vote.m[k]&&SSV_M[k][2]),ck=(SSV_CON[c.con]||SSV_CON.cute)[3];
 c.mood={};c.cand.forEach(id=>c.mood[id]=+Math.exp(ssvN(ssvR(c.id+'|mood|'+id))*.5).toFixed(3)); // how well her community organises this time: chance only, never her past results
 S.fb.segs.forEach(s=>{if(!(s.n>0)||s.ft=='dormant')return;fxSeg(s);const r=ssvR(c.id+'|seg|'+s.id),sup=[];
  if(s.k!=null&&CA.has(+s.k))sup.push([+s.k,.45+fxAf(s,s.k,1)/90]);for(const j in s.o)if(CA.has(+j)&&+j!=s.k&&s.o[j]>0)sup.push([+j,Math.min(1,s.o[j]/s.n)*(.25+fxAf(s,+j,0)/130)]);
  const kami=sup.length&&sup[0][0]==s.k,any=sup.reduce((a,x)=>a+x[1],0),skip=(k,n)=>{if(n>0)c.skip[k]=(c.skip[k]||0)+n};
  const m0=kami?get(s.k):null,gid=m0?gsGid(m0):(s.gs??(gsMain()||{}).id),ge=ssvGe(gid),taste=((s.mt&&s.mt.c&&s.mt.c[ck])??50)/100;
  // stance towards the coming election: save everything, split the money, or spend now
  let st='now';if(ge.w){const u=r(),sv=.42*ge.w*(s.pa=='vote'?1.35:1);st=u<sv?'save':u<sv+.34?'both':'now'}
  const care=m0?ssvCareer(m0):null,view=r(); // some fans push a member with few chances, others love a winning streak: neither is a rule
  let p=(SSV_P[s.ft]||.1)*(.55+.9*taste)*(.6+(s.eng||50)/125)*Math.exp(ssvN(r)*.45);if(!kami)p*=ssvCl(any*1.1,.04,.7);if(kami)p*=.75+.4*c.mood[s.k];
  if(care&&view<.4&&care.n==0)p*=1.3;else if(care&&view>.75&&care.n>=3)p*=1.2;if(st=='save')p*=.14;else if(st=='both')p*=.8;if((s.bl||0)<120&&paid)p*=.55;p=ssvCl(p,0,.93);
  const n=ssvBin(s.n,p,r),no=s.n-n;if(no>0){const W=!sup.length?{nofav:1}:{ge:st=='save'?1.6:st=='both'?.35:0,reg:.5+.4*r(),con:Math.max(0,.75-taste)*1.3,money:(s.bl||0)<fxBud(s)*.4?.7:.2,other:.35*r()+.1};const t=Object.values(W).reduce((a,b)=>a+b,0);let left=no;const K=Object.keys(W);K.forEach((k,i)=>{const q=i==K.length-1?left:Math.min(left,Math.round(no*W[k]/t));skip(k,q);left-=q})}
  if(n<=0)return;
  if(!sup.length){const L=c.cand.filter(i=>{const m=get(i);return m&&gsGid(m)==gid});const P=L.length?L:c.cand;for(let i=0;i<Math.min(2,P.length);i++){const id=P[Math.floor(r()*P.length)];if(!sup.some(x=>x[0]==id))sup.push([id,.5])}}
  // what one of these fans is ready to pay for the whole campaign (never the whole wallet by rule)
  const b=fxBud(s),w=(SSV_W[s.ft]||.4)*(.35+1.1*r())*(st=='both'?.5:1)*(kami?.6+.55*c.mood[s.k]:.6)*(.7+(s.loy||50)/170);
  const one=kami?ssvCl(.25+(s.ft=='hardcore'?.4:s.ft=='dedicated'?.25:.1)+(r()-.5)*.5,0,1):0;c.beh.one+=Math.round(n*one);c.beh.div+=n-Math.round(n*one);
  const u=r(),sty=u<.3?'early':u<.62?'steady':'late',T=c.d.vc-c.d.vo+1,k=1+Math.floor(r()*(n>300?4:n>40?3:2)),D={};for(let i=0;i<k;i++){let x=sty=='early'?Math.pow(r(),2.2):sty=='late'?1-Math.pow(r(),2.4):r();const d=Math.min(T-1,Math.floor(x*T));D[d]=(D[d]||0)+1}
  for(const d in D)D[d]=+(D[d]/k).toFixed(3);
  c.pl[s.id]={n,b:Math.round(b*w),sup:sup.map(x=>[x[0],+x[1].toFixed(3)]),one:+one.toFixed(2),D,st,fq:{},kc:kami?+s.k:null,pay:0}});
 c.voters=Object.values(c.pl).reduce((a,P)=>a+P.n,0)}
function ssvSplit(votes,sh,r){const K=Object.keys(sh),t=K.reduce((a,k)=>a+sh[k],0),o={};if(!(t>0)||votes<=0)return o;if(votes<=60){for(let i=0;i<votes;i++){let x=r()*t,k0=K[K.length-1];for(const k of K){x-=sh[k];if(x<=0){k0=k;break}}o[k0]=(o[k0]||0)+1}return o}
 let left=votes;K.forEach((k,i)=>{const v=i==K.length-1?left:Math.min(left,Math.max(0,Math.round(votes*sh[k]/t+ssvN(r)*Math.sqrt(votes*sh[k]/t)*.7)));if(v>0)o[k]=v;left-=v});return o}
// the fans of one day: what they planned, changed by the ranking the company actually shows
function ssvVoteDay(c){if(c.st!='vote'||c.lastV===S.day)return;ssvPlan(c);const d=S.day-c.d.vo,T=c.d.vc-c.d.vo+1,last=S.day==c.d.vc,R=ssvRank(c),pos=Math.min(c.pos,R.length),cutV=R[pos-1]?R[pos-1].v:0,nxt=R[pos]?R[pos].v:0,RK=new Map(R.map(x=>[x.id,x])),seen=c.vote.disp!='rank',tot=ssvTot(c),day={},hard={},act={},inc={};
 S.fb.segs.forEach(s=>{const P=c.pl[s.id];if(!P||!(s.n>0))return;P.n=Math.min(P.n,s.n);if(P.n<=0)return;const r=ssvR(c.id+'|v|'+s.id+'|'+d),L=P.sup.filter(x=>c.cand.includes(x[0])&&!(c.out||{})[x[0]]);if(!L.length)return;let f=P.D[d]||0,F=1,why=null,to=null;
  const fav=P.kc!=null&&L.some(x=>x[0]==P.kc)?P.kc:L[0][0],q=RK.get(fav),hd=s.ft=='hardcore'?1:s.ft=='dedicated'?.6:.25;
  if(d>0&&tot>0&&q){const g=cutV?(cutV-q.v)/cutV:0,late=d/T;
   if(q.rank>pos&&(q.rank<=pos+2||(seen&&g<.18))){F=1.15+.75*hd*r();why='cut';if(!f&&late>.45&&r()<.18+.35*hd)f=.3}
   else if(q.rank<=pos&&q.rank>=pos-1&&(!seen||q.v-nxt<cutV*.12)){F=1.1+.5*hd*r();why='hold';if(!f&&late>.6&&r()<.12+.25*hd)f=.25}
   else if(c.win.cen=='first'&&q.rank<=2&&R.length>1&&(!seen||Math.abs(R[0].v-R[1].v)<R[0].v*.12)){F=1.1+.55*hd*r();why='race'}
   else if(q.rank<=Math.ceil(pos*.45)&&q.v>cutV*1.6){const x=r();F=x<.3?0:.65+.3*r();why='safe'}
   else if(q.rank>pos+5&&seen&&g>.6&&L.length>1&&r()<.4){why='shift';to=L.filter(x=>x[0]!=fav).sort((a,b)=>{const z=i=>{const e=RK.get(i);return e&&Math.abs(e.rank-pos)<=2?2:1};return b[1]*z(b[0])-a[1]*z(a[0])})[0][0]}
   if(last&&why!='safe'){F*=1.15+.35*r();if(!f&&r()<.1+.3*hd)f=.3}}
  if(!f&&!why)return;const sh={};let ow=0;L.forEach(x=>ow+=x[1]);L.forEach(x=>{const own=x[0]==fav&&P.kc!=null?P.one:0;const v=own+(1-(P.kc!=null?P.one:0))*x[1]/ow;if(v>.005)sh[x[0]]=v});if(why=='shift'&&to!=null){sh[to]=(sh[to]||0)+(sh[fav]||0)*.6;sh[fav]=(sh[fav]||0)*.4}
  const put=(k,votes,fans)=>{const M=SSV_M[k];votes=Math.floor(votes/M[3])*M[3];if(votes<=0)return;let al=ssvSplit(votes/M[3],sh,r);if(M[3]>1)for(const i in al)al[i]*=M[3];const z=ssvSubmit(c,{id:ssvTx(c),seg:s.id,k,fans,al});if(!z.ok)return;P.pay+=z.yen;if(z.yen)inc[k]=(inc[k]||0)+z.yen;for(const i in al){day[i]=(day[i]||0)+al[i];if(hd>.5)hard[i]=(hard[i]||0)+al[i]}if(why&&al[fav])act[why+':'+fav]=(act[why+':'+fav]||0)+al[fav]};
  if(f&&F>0){let yen=Math.min(P.n*P.b*f*F,P.n*Math.max(0,s.bl)*.92);const Kp=['cd','tk','merch'].filter(k=>c.vote.m[k]);if(Kp.length&&yen>0){const w=Kp.map(k=>[k,(k=='cd'&&s.pa=='cd'?3:k=='merch'&&s.pa=='merch'?3:k=='tk'&&s.pa=='vote'?3:1)*(.5+r())]).sort((a,b)=>b[1]-a[1]);let k=w[0][0],M=SSV_M[k];if(yen<M[2]&&w[1]){const y=w.map(x=>x[0]).sort((a,b)=>SSV_M[a][2]-SSV_M[b][2])[0];k=y;M=SSV_M[y]}
    const u=yen/M[2],un=Math.floor(u)+(r()<u%1&&(Math.floor(u)+1)*M[2]<=s.n*s.bl?1:0);if(un>0)put(k,un*M[3],Math.min(P.n,un))}
   ['promo','mis'].forEach(k=>{if(!c.vote.m[k])return;const mx=P.n*(k=='mis'?ssvMis(c):1)-(P.fq[k]||0),v=Math.min(mx,Math.round(P.n*(.25+.6*r())*Math.max(.4,f)));if(v>0)put(k,v,Math.min(P.n,v))})}
  // some fans move votes they already cast, while the deadline allows it
  if(why=='shift'&&to!=null&&c.vote.chg&&d/T>.55&&r()<.35){const h=(ssvIds(c).al[s.id]||{})[fav]||0,x=Math.floor(h*(.15+.3*r()));if(x>0){const z=ssvSubmit(c,{id:ssvTx(c),seg:s.id,k:'mv',fans:Math.min(P.n,x),al:{[fav]:-x,[to]:x}});if(z.ok)act['move:'+fav]=(act['move:'+fav]||0)+x}}});
 for(const k in inc){FX_NOPAY=1;try{earn(inc[k],SSV_M[k][5]+c.title)}finally{FX_NOPAY=0}c.inc+=inc[k]}
 c.lastV=S.day;const R2=ssvRank(c),prev=new Map(R.map(x=>[x.id,x.rank]));c.rk.push({d:S.day,v:{...c.votes}});
 // facts of the day (every one read from the ledger) → fan talk
 const E=[],push=(k,m,x)=>E.push({k,m,...x});if(d>0&&tot>0){R2.forEach(x=>{const p=prev.get(x.id);if(p>pos&&x.rank<=pos)push('in',x.id,{a:p,b:x.rank});else if(p<=pos&&x.rank>pos)push('out',x.id,{a:p,b:x.rank});else if(p-x.rank>=3)push('up',x.id,{a:p,b:x.rank})});if(R[0]&&R2[0].id!=R[0].id)push('top',R2[0].id,{m2:R[0].id});
  if(R2[pos]&&R2[pos-1]&&R2[pos-1].v-R2[pos].v<=R2[pos-1].v*.08)push('close',R2[pos].id,{m2:R2[pos-1].id,n:R2[pos-1].v-R2[pos].v})}
 for(const i in day){const pv=c.rk.slice(0,-1),av=pv.length?((pv.at(-1).v[i]||0)/pv.length):0;if(pv.length>1&&av>0&&day[i]>av*2&&(hard[i]||0)>day[i]*.4)push('org',+i,{n:day[i]})}
 const F2=typeof fdSup=='function'?fdSup():{},kn=c.cand.slice().sort((a,b)=>((F2[b]||{}).k||0)-((F2[a]||{}).k||0));R2.slice(0,pos).forEach(x=>{const z=kn.indexOf(x.id)+1;if(d>1&&z>=x.rank+4&&z>pos)push('small',x.id,{a:z,b:x.rank})});kn.slice(0,Math.max(1,Math.ceil(pos/3))).forEach((i,z)=>{const q=R2.find(x=>x.id==i);if(d>2&&q&&q.rank>pos)push('low',i,{b:q.rank})});
 Object.keys(act).forEach(k=>{const[w,i]=k.split(':');if(['safe','shift','move'].includes(w)&&act[k]>0)push(w,+i,{n:act[k]})});if(last)push('last',R2[0].id,{});
 E.forEach(e=>c.ev.push([S.day,e.k,e.m,e.a??e.n??null,e.b??null]));if(c.ev.length>160)c.ev.splice(0,c.ev.length-160);ssvVoteTalk(c,E,R2,d,T)}
// a candidate who left the company while the campaign runs: no more votes, not ranked (her ledger rows stay)
function ssvOutCheck(c){(c.cand||[]).forEach(id=>{if((c.out||{})[id])return;const m=S.members.find(x=>x.id==id);if(m&&m.status!='graduated')return;c.out=c.out||{};c.out[id]=S.day;const n=(ssvMem(id)||{}).name||id;ssvLog(c,'out',`${n} ไม่ได้เป็นเมมเบอร์แล้ว จึงไม่นับในอันดับ`,`${n} left and is no longer ranked`)})}
// ---- closing: once --------------------------------------------------------------------------------------------------------------------------------
function ssvCalc(c){if(c.st!='votec'||c.done.calc)return false;const ids=new Set(),V={},vt={},lastTx={};let bad=0,sr=0;c.cand.forEach(i=>{V[i]=0;vt[i]=0});
 c.tx.forEach((t,i)=>{const sum=Object.values(t[8]).reduce((a,b)=>a+b,0),ok=!ids.has(t[0])&&t[1]>=c.d.vo&&t[1]<=c.d.vc&&Object.keys(t[8]).every(k=>V[k]!=null)&&(t[4]=='mv'?sum===0:sum===t[6]&&sum>0&&t[9]&&t[9][0]>sr);if(!ok){bad++;return}ids.add(t[0]);if(t[9])sr=t[9][1];for(const k in t[8]){V[k]+=t[8][k];lastTx[k]=i;if(t[8][k]>0)vt[k]+=Math.min(t[5],t[8][k])}});
 const L=c.cand.filter(i=>!(c.out||{})[i]).sort((a,b)=>V[b]-V[a]||(lastTx[a]??1e9)-(lastTx[b]??1e9)||a-b),n=Math.min(c.pos,L.length),tot=L.reduce((a,i)=>a+V[i],0); // equal votes: the member who reached the total first
 c.votes=V;c.res={rows:L.map((id,i)=>({id,rank:i+1,v:V[id],gap:i?V[L[i-1]]-V[id]:0,sh:tot?+(100*V[id]/tot).toFixed(2):0,sup:vt[id],g:gsGid(ssvMem(id)),t:(c.ap[id]||{}).t||'vol',win:i<n&&V[id]>0?1:0})),tot,tx:ids.size,bad,cen:null,center:null};
 const W=c.res.rows.filter(r=>r.win);c.res.main=c.win.all?W.map(r=>r.id):W.slice(0,Math.max(1,c.win.n)).map(r=>r.id);if(c.win.cen=='first'&&W[0]){c.res.center=W[0].id;c.res.cen='first'}
 c.done.calc=S.day;delete c.pl;delete c.mood;return true}
function ssvAnnRes(c){if(c.st!='votec'||!c.done.calc||c.done.res||S.day<c.d.res)return false;if(!ssvGo(c,'res'))return false;c.done.res=S.day;
 c.res.rows.forEach(r=>{const m=ssvMem(r.id);if(!m)return;m.ssvRec=(m.ssvRec||[]).filter(x=>x.cid!=c.id);m.ssvRec.push({cid:c.id,name:c.title,gid:r.g,gname:(grp(r.g)||{}).name||'',t:r.t,rank:r.rank,of:c.res.rows.length,v:r.v,won:r.win,center:c.res.center==r.id?1:0,day:S.day,single:null,rel:null});
  // winning is a happy moment; not winning changes nothing by itself
  if(r.win){m.mor=Math.min(100,(m.mor??60)+6);try{pdyHeat(m.id,5)}catch(e){}}});
 ssvNews(c,'res');const W=c.res.rows.filter(r=>r.win);if(W[0]){ssvPost(c,'win1',{m:W[0].id,k:W[0].v});W.slice(1,4).forEach(r=>{if(Math.random()<.6)ssvPost(c,'win',{m:r.id,k:r.rank})});W.slice(0,3).forEach((r,i)=>{if(i==0||Math.random()<.5)ssvBloom(get(r.id),'ssvw',c)})}
 const L=c.res.rows.filter(r=>!r.win).slice(0,3);L.forEach((r,i)=>{if(i==0||Math.random()<.5)ssvPost(c,i==0?'missed':'miss',{m:r.id,k:r.rank,g:r.gap})});if(L[0])ssvBloom(get(L[0].id),'ssvl',c);return true}
function ssvSetCenter(c,id){if(c.st!='res'||c.srx||c.win.cen!='mgmt'||!c.res.main.includes(+id))return false;c.res.center=+id;c.res.cen='mgmt';c.res.rows.forEach(r=>{const m=ssvMem(r.id),x=m&&(m.ssvRec||[]).find(z=>z.cid==c.id);if(x)x.center=r.id==id?1:0});ssvLog(c,'cen',`ฝ่ายบริหารเลือก ${ssvMem(id).name} เป็นเซ็นเตอร์`,`Management chose ${ssvMem(id).name} as Center`,1);ssvPost(c,'cen',{m:+id});return true}
// ---- production: one Special Release project with the winning lineup -----------------------------------------------------------------------------
function ssvLine(o,ids,cen,c){const L=cen!=null&&ids.includes(cen)?[cen,...ids.filter(i=>i!=cen)]:ids,n=L.length;o.fm.size=n;o.fm.nc=1;o.fm.sl=genForm(n,1);const ord=slotOrder(o.fm);L.forEach((id,k)=>{o.fm.sl[ord[k]].m=id});o.tm=null;o.ssv=c.id;fmSync(o,true)}
function ssvProduce(c){if(c.st!='res'||!c.done.res||c.srx)return false;if(!c.res.center)return'center';const ok=i=>{const m=get(i);return m&&m.status!='graduated'},main=c.res.main.filter(ok),rest=c.res.rows.filter(r=>r.win&&!c.res.main.includes(r.id)&&ok(r.id)).map(r=>r.id);if(!main.length)return'none';
 c.res.rows.filter(r=>r.win&&!ok(r.id)).forEach(r=>ssvLog(c,'out',`${(ssvMem(r.id)||{}).name||r.id} ไม่ได้อยู่ในไลน์อัปเพราะออกจากวงแล้ว`,`${(ssvMem(r.id)||{}).name||r.id} left before production`));
 let cen=c.res.center;if(!main.includes(cen)){cen=main[0];c.res.center=cen;c.res.rows.forEach(r=>{const x=((ssvMem(r.id)||{}).ssvRec||[]).find(z=>z.cid==c.id);if(x)x.center=r.id==cen?1:0});ssvLog(c,'cen','เซ็นเตอร์คนเดิมออกจากวงแล้ว อันดับถัดไปรับหน้าที่แทน','The Center left; the next place takes over')}
 const v0=view,r0=render,t0=toast,u0=ui.mod;render=function(){};toast=function(){};let sid=null;
 try{gsWith(c.host,()=>{srxNew('single',c.fmt=='digital'?'digital':'cd');const sp=srxCur();if(!sp)return;sid=sp.id;sp.ssv=c.id;const p=S.pj;p.ssv=c.id;p.title=c.title;const o=S.songs[p.mainId];o.title=c.title;const cn=(SSV_CON[c.con]||[])[4];if(cn&&CONCEPTS.includes(cn))o.concept=cn;ssvLine(o,main,cen,c);o.sname=SV_T('Voted lineup','ไลน์อัปจากผลโหวต');
   if(rest.length){const q=mkSong('Coupling',{title:c.title+' — Side B'});ssvLine(q,rest,null,c);q.sname=SV_T('Voted lineup','ไลน์อัปจากผลโหวต');p.coup.push(q.id);if(p.types[0])p.types[0].songs.push(q.id)}
   if(c.d.rel>=S.day+(CFG.prodDays||28))p.relPick=c.d.rel;try{syncEds()}catch(e){}srxLeave()})}catch(e){console.error('ssv produce',e)}finally{render=r0;toast=t0;view=v0;ui.mod=u0}
 if(!sid)return false;c.srx=sid;c.done.prod=S.day;ssvGo(c,'prod');ssvNews(c,'prod');return true}
const ssvSp=c=>{try{const X=c.srx&&gsCtx(c.host,'srx');return X&&(X.list||[]).find(z=>z.id==c.srx)||null}catch(e){return null}};
const ssvOpen=c=>{if(!c.srx)return;if(S.ag!=c.host)gsSwitch(c.host);srxOpen(c.srx)};
// release found → permanent records. The voted Center is its own record (ssvC), not a regular Center.
function ssvSync(){const X=S&&S.ssv;if(!X||!Array.isArray(X.list))return;X.list.forEach(c=>{if(c.st!='prod'||c.rel)return;const sp=ssvSp(c);if(!sp||sp.st!='released'||!sp.rec)return;const x=sp.rec,day=x.relDay??x.day??S.day;x.ssv=c.id;c.rel={day,title:x.title,sx:sp.id,fmt:sp.fmt};
  [...S.members,...(S.alumni||[])].forEach(m=>{(m.hist||[]).forEach(h=>{if(h&&h.sp&&h.rid==(x.rid||x.id)){h.ssv=c.id;if(h.center){h.ssvC=1;h.center=false}}});const r=(m.ssvRec||[]).find(z=>z.cid==c.id);if(r&&r.won){r.single=x.title;r.rel=day}});ssvGo(c,'rel');ssvNews(c,'rel')})}
// ---- the day ----------------------------------------------------------------------------------------------------------------------------------------------
function ssvDay(){const X=S&&S.ssv;if(!X||!Array.isArray(X.list)||X.dd===S.day)return;X.dd=S.day;X.list.forEach(c=>{if(c.st=='draft'||c.st=='arch')return;try{ssvStep(c)}catch(e){console.error('ssv',e)}})}
function ssvStep(c){const d=S.day;if(['cand','vote','votec'].includes(c.st))ssvOutCheck(c);
 if(c.st=='ann'&&d>=c.d.ao){ssvGo(c,'app');ssvNews(c,'app')}
 if(c.st=='app'&&d<=c.d.ac){ssvAppDay(c);ssvAppTalk(c)}
 if(c.st=='app'&&d>c.d.ac){Object.keys(c.ap).forEach(i=>{const a=c.ap[i];if(a.s=='wait'){a.s='no';a.why=['prio'];a.inv.a='none'}});
  if(!Object.values(c.ap).some(a=>a.s=='in')){if((c.ext||0)<1){c.ext=1;SSV_DK.forEach(([k],i)=>{if(i)c.d[k]+=7});ssvLog(c,'ext','ยังไม่มีผู้สมัคร จึงขยายเวลารับสมัคร 7 วัน','No applicants yet: the application period was extended by 7 days');ssvNews(c,'ext');return}return void ssvCancel(c,SV_T('no applicants','ไม่มีผู้สมัคร'))}
  ssvGo(c,'appc');ssvNews(c,'appc');return}
 if(c.st=='appc'&&d>=c.d.ac+2){if(ssvFinal(c)){ssvNews(c,'cand');ssvCandTalk(c)}else return void ssvCancel(c,SV_T('no valid candidates','ไม่มีผู้สมัครที่ผ่านการตรวจสอบ'))}
 if(c.st=='cand'&&d>=c.d.vo){c.d.vo=d;if(c.d.vc<d+1)c.d.vc=d+1;ssvGo(c,'vote');ssvNews(c,'vote')}
 if(c.st=='vote'&&d<=c.d.vc)ssvVoteDay(c);
 if(c.st=='vote'&&d>c.d.vc){ssvGo(c,'votec');ssvCalc(c);ssvNews(c,'votec');ssvPost(c,'wait',{})}
 if(c.st=='votec'&&d>=c.d.res)ssvAnnRes(c);
 if(c.st=='res'&&!c.srx&&!c.res.main.some(i=>{const m=get(i);return m&&m.status!='graduated'})){c.cancel={day:d,why:SV_T('no winner can take part','ไม่มีผู้ชนะที่ร่วมงานได้')};c.st='arch';ssvNews(c,'cancel');return}
 if(c.st=='res'&&d>=c.d.prod&&!c.srx){const r=ssvProduce(c);if(r=='center'&&!c.done.ask){c.done.ask=d;ssvNote(c,SV_T('Choose the Center to start production.','เลือกเซ็นเตอร์ก่อนเริ่มผลิต'))}}
 if(c.st=='rel'&&d>=c.rel.day+60){const sp=ssvSp(c);if(sp&&sp.rec)c.rel.sales=sp.rec.sales||(sp.rec.dig&&sp.rec.dig.units)||0;ssvGo(c,'arch')}
 if(c.st=='rel'&&c.rel&&(d-c.rel.day==1||d-c.rel.day==7))ssvPost(c,'rel',{m:c.res.center})}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{ssvSync();ssvDay()}catch(e){console.error('ssv',e)}return r}}
{const f=doRelease;doRelease=function(){const r=f.apply(this,arguments);try{ssvSync()}catch(e){console.error('ssv',e)}return r}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S){const X=ssvS();X.list=X.list.filter(c=>c&&c.id&&SSV_ST.includes(c.st));X.list.forEach(c=>{['hist','news','cand','tx','rej','rk','ev'].forEach(k=>{if(!Array.isArray(c[k]))c[k]=[]});['ap','votes','done','skip','d','poster'].forEach(k=>{if(!c[k]||typeof c[k]!='object')c[k]={}})})}ui.ssvN=[]}catch(e){console.error('ssv',e)}return r}}
// ---- locked lineup: the vote decided who sings (positions, costumes, song, cover and MV stay free) ----------------------------------------------
const ssvBlock=(id,rm)=>{const o=S.songs[id];if(!o||!o.ssv||!S.pj||S.pj.status!='draft'||S.pj.ssv!=o.ssv)return false;toast(rm?SV_T('This song holds winners of the vote and cannot be removed.','เพลงนี้มีผู้ชนะโหวตอยู่ จึงนำออกไม่ได้'):SV_T(`The lineup and Center of "${o.title}" come from the vote and cannot be changed.`,`ไลน์อัปและเซ็นเตอร์ของ “${o.title}” มาจากผลโหวต แก้ไขไม่ได้`),'err');return true};
['fmAssign','fmRemove','fmSwap','fmClear','fmRandom','fmAuto','autoAdv','setSize','setNc','applyReshape','rowAdj','addRow','rmRow','resetForm','fmDrop','setPartType','setTeam'].forEach(n=>{const f=window[n];if(typeof f!='function')return;window[n]=function(){if(ssvBlock(n=='setPartType'||n=='setTeam'?arguments[0]:ui.es))return render();return f.apply(this,arguments)}});
['plCenter','plAuto'].forEach(n=>{const f=window[n];if(typeof f=='function')window[n]=function(id){if(ssvBlock(id))return render();return f.apply(this,arguments)}});
{const f=applyIds;applyIds=function(o){if(o&&ssvBlock(o.id))return;return f.apply(this,arguments)}}
{const f=rmCoup;rmCoup=function(id){if(ssvBlock(id,1))return render();return f.apply(this,arguments)}}
if(typeof fmClone=='function'){const f=fmClone;fmClone=function(b){if(b&&ssvBlock(b.id))return;return f.apply(this,arguments)}}
if(typeof plMakeTitle=='function'){const f=plMakeTitle;plMakeTitle=function(){if(S.pj&&S.pj.ssv)return toast(SV_T('The voted lineup stays on the main song.','ไลน์อัปจากผลโหวตต้องอยู่ในเพลงหลัก'),'err');return f.apply(this,arguments)}}
{const f=srxDel;srxDel=function(id){const sp=srxGet(id);if(sp&&sp.ssv)return toast(SV_T('This single belongs to a voting campaign and cannot be deleted.','ซิงเกิลนี้มาจากแคมเปญโหวต ลบไม่ได้'),'err');return f.apply(this,arguments)}}
// winners of other groups can sing on this song only
{const f=gsElig;gsElig=function(o0){const r=f.apply(this,arguments);try{const o=o0||S.songs[ui.es];if(!o||!o.ssv)return r;const have=new Set(r.map(m=>m.id)),add=(o.fm&&o.fm.sl||[]).map(z=>z.m).filter(i=>i!=null&&!have.has(i)).map(i=>get(i)).filter(m=>m&&m.status!='graduated');return add.length?r.concat(add):r}catch(e){return r}}}
try{FIN_RULES.unshift([/^Special vote CD: /,'cd',{k:1600/300,dl:'Retail, distribution, manufacturing & royalties'}],[/^Special vote ticket: /,'digital',{d:.1,dl:'Ticketing & payment fees'}],[/^Special vote merchandise: /,'merch',{d:.5,dl:'Merchandise manufacturing, stock & venue sales'}])}catch(e){}
