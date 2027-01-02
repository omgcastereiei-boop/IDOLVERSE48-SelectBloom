// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Bloom Social (engine)
// -------------------------------------------------------------------------------------
//  An idol fan app built ON the existing systems — no second fan database, no second money ledger:
//  · Followers = the member's real supporters (m.fans, fan3) + her platform reach (S.bsoc.r[id]: casual followers
//    who only follow online). Reach grows with good content, falls with inactivity / weak or controversial posts.
//  · It never changes the group's total number of fans. It develops the fans the group already has (bsGrow): they start to support
//    the member, choose her as Oshi or Kami Oshi, and move up (Casual → Regular → Dedicated → Hardcore); attention through pdyHeat (pop-dyn popularity),
//    loyalty / engagement are the fan3 cohort fields of her Kami Oshi fans, morale is m.mor.
//  · Gifts and premium content are paid out of the fans' own budgets (fxPayNow) and booked with earn(); the member's
//    share is a Job payment through finJob (finance system).
//  · What a member posts comes from what she actually did: every job she is paid for (finJob: theater, concerts,
//    recordings, MV, events…) is logged as activity; milestones come from her event history (m.mh); birthdays from
//    the contract system; mood from morale. Nothing is generated for groups that have not debuted.
//  · Content is stored per member (capped), so a graduate's profile and archive stay readable.
// =====================================================================================
const BS_V=1,BS_PCAP=36,BS_LCAP=14,BS_VCAP=14;
function bsS(){if(!S)return null;let B=S.bsoc;if(!B||typeof B!='object')B=S.bsoc={v:BS_V,seq:0,r:{},p:{},lv:{},vd:{},vo:{},act:{},tl:{},st:{},fh:{},camp:[],thb:[],rev:{},buy:{},q:[],boost:{},open:{}};
 ['r','p','lv','vd','vo','act','tl','st','fh','rev','buy','boost','open'].forEach(k=>{if(!B[k]||typeof B[k]!='object'||Array.isArray(B[k]))B[k]={}});['camp','thb','q'].forEach(k=>{if(!Array.isArray(B[k]))B[k]=[]});return B}
const bsR=a=>a[Math.floor(Math.random()*a.length)],bsJ=(a,b)=>a+Math.random()*(b-a),bsP=x=>Math.random()<x;
const bsMem=id=>(S.members||[]).find(m=>m.id==id)||(S.alumni||[]).find(m=>m.id==id)||null;
let bsDeb=m=>{try{const g=grp(m.group);return!!g&&(typeof dbcDeb=='function'?dbcDeb(g):true)}catch(e){return false}};
const bsAct=()=>(S.members||[]).filter(m=>(m.status=='active'||m.status=='trainee'||m.status=='leave')&&bsDeb(m));
const bsNick=m=>String(m.stage||m.name||'').split(/\s+/)[0];
function bsSeed(m){let x=(m.id|0)*2654435761>>>0;return k=>{x=(x^(k*40503))*1103515245+12345>>>0;return x}}
// ---- per-member writing style ----------------------------------------------------------------------------------------------------
function bsStyle(m){const r=bsSeed(m),male=m.gender=='m',pick=(a,k)=>a[r(k)%a.length];
 const P=male?['ครับ','นะครับ','ครับผม','งับ','นะ']:['ค่ะ','นะคะ','ค่าา','น้าา','งับ','จ้า','นะ'],L=['555','5555','ฮ่าๆ','อิอิ','แหะๆ',''];
 const SF=male?['ผม','เรา','ผม']:['หนู','เค้า','เรา',bsNick(m)];
 const pers=m.pers||'Genki',lp={Genki:0,Airhead:0,Cool:5,Serious:5,Shy:4,Elegant:5}[pers];
 return{p:pick(P,1),self:pick(SF,2),lol:lp==5?'':pick(L,3),sign:r(4)%3==0?' — '+bsNick(m):'',tilde:pers!='Serious'&&pers!='Cool'&&r(5)%2==0,pers}}
function bsFill(s,m,o={}){const St=bsStyle(m);return String(s).replace(/\{p\}/g,()=>St.p?(St.tilde?St.p+'~':St.p):'').replace(/\{self\}/g,St.self).replace(/\{n\}/g,bsNick(m)).replace(/\{act\}/g,o.act||'งานวันนี้').replace(/\{lol\}/g,St.lol?' '+St.lol:'').replace(/\s+/g,' ').trim()}
function bsText(m,cat,o){const St=bsStyle(m),op=bsR(BS_OPEN[St.pers]||BS_OPEN.Genki),cl=bsR(BS_CLOSE[St.pers]||BS_CLOSE.Genki),body=bsR(BS_BODY[cat]||BS_BODY.daily);
 return[op,body,cl].filter(Boolean).map(x=>bsFill(x,m,o)).join('\n')+St.sign}
// ---- followers ---------------------------------------------------------------------------------------------------------------------
function bsReach(m){const B=bsS();if(B.r[m.id]==null){const f=m.fans||0;B.r[m.id]=Math.round(f*.35+bsJ(80,420)+(m.cha||0)*.2)}return B.r[m.id]}
function bsFol(m){return Math.max(0,Math.round((m.fans||0)*.9+bsReach(m)))}
function bsStat(id){const B=bsS();return B.st[id]=B.st[id]||{po:0,lv:0,gift:0,lk:0,vir:0,last:-99,lastLv:-99}}
function bsTL(id,t,th,en){const B=bsS(),L=B.tl[id]=B.tl[id]||[];L.push([S.day,t,th,en||th]);if(L.length>60)L.splice(0,L.length-60)}
function bsLog(id,kind,desc){const B=bsS(),L=B.act[id]=B.act[id]||[];L.push([S.day,kind,String(desc||'').slice(0,60)]);if(L.length>12)L.shift()}
const bsRecent=(id,days=1)=>((bsS().act[id])||[]).filter(a=>S.day-a[0]<=days);
// ---- popularity effects (all through the existing systems) -------------------------------------------------------------------
function bsKamiSegs(id){return((S.fb&&S.fb.segs)||[]).filter(s=>s.k==id)}
function bsEffect(m,q,scale,tag){const B=bsS(),fol=bsFol(m),small=1+Math.max(0,1.6-Math.log10(fol+10)/2.6);// small accounts have more room
 let d=(q-.46)*fol*.018*scale*small;if(tag=='viral')d+=fol*bsJ(.06,.2)*small+bsJ(300,1500);if(tag=='bad')d-=fol*bsJ(.01,.035);
 d=Math.round(d);B.r[m.id]=Math.max(0,bsReach(m)+Math.round(d*.75));
 if(d>0){B.gq=B.gq||{};B.gq[m.id]=(B.gq[m.id]||0)+d*.22}
 try{pdyHeat(m.id,tag=='viral'?bsJ(8,16):tag=='bad'?-bsJ(4,9):(q-.45)*4*scale)}catch(e){}
 bsKamiSegs(m.id).forEach(s=>{if(tag=='bad'){s.loy=Math.max(0,(s.loy||50)-bsJ(.3,1.2))}else{s.loy=Math.min(100,(s.loy||50)+.04*scale*(q+.3));s.eng=Math.min(100,(s.eng||50)+.08*scale*(q+.2))}});
 if(tag=='bad')try{bsUpset(m)}catch(e){console.error(e)}
 return d}
// ---- fan development: the fans the group already has; the total never changes ---------------------------------------------------------
const BS_DV=['u','o','k','r','d','h','x','i','n'];// new supporters, new Oshi, new Kami Oshi, → Regular, → Dedicated, → Hardcore, lost: controversy / inactivity, moved down a fan type
function bsDev(id){const B=bsS(),mon=fbMon();B.dv=B.dv||{};let D=B.dv[id];if(!D||D.k!=mon)D=B.dv[id]={k:mon,c:{},p:D&&D.k==mon-1?D.c:{}};return D}
function bsDevAdd(id,k,n){if(n>0){const c=bsDev(id).c;c[k]=(c[k]||0)+n}}
// spread n over the cohorts with weight w(s), never more than room(s); at most `lim` cohorts are touched
function bsSpread(L,n,w,room,lim,f){let P=L.map(s=>[s,Math.max(0,w(s))]).filter(x=>x[1]>0),left=n,done=0;for(let i=0;i<lim&&left>0&&P.length;i++){let T=0;for(const x of P)T+=x[1];let r=Math.random()*T,j=0;for(;j<P.length-1;j++){r-=P[j][1];if(r<0)break}const s=P.splice(j,1)[0][0],c=Math.min(left,Math.floor(room(s)));if(c>0){f(s,c);left-=c;done+=c}}return done}
function bsGrow(m,x){const fb=S.fb,id=m.id,g=fdGrpOf(id),L=fb.segs.filter(s=>s.n>0&&s.ft!='dormant'&&s.k!=null&&fdGrpOf(s.k)==g);if(!L.length)return;const N=L.reduce((a,s)=>a+s.n,0);x=Math.min(x,N*.03);
 const F={kc:0},af=s=>(s.af&&s.af[id])??40,warm=s=>{s.af=s.af||{};s.af[id]=fbCl(af(s)+2);s.last=S.day};
 // fans who follow an Oshi for a while may choose her as Kami Oshi: easier when they like her more than the present one, rarer when loyal
 bsSpread(L,fbRound(x*.14),s=>s.k==id?0:(s.o[id]||0)*fbCl(1+(af(s)-((s.af&&s.af[s.k])??55))/40,.15,2.5)*(1.4-(s.loy||50)/100),s=>s.o[id]||0,3,(s,c)=>{bsDevAdd(id,'k',hbKami(s,c,id,'kc',F,{}))});
 bsSpread(L,fbRound(x*.4),s=>s.k==id?0:(s.u[id]||0)*(.4+(s.eng||50)/100),s=>s.u[id]||0,6,(s,c)=>{s.u[id]-=c;s.o[id]=(s.o[id]||0)+c;fbLife(id,'og',c);bsDevAdd(id,'o',c);warm(s)});
 // new supporters: fans of the group who did not follow her yet (fewer are left, slower it goes)
 const free=s=>s.k==id?0:Math.max(0,s.n-(s.o[id]||0)-(s.u[id]||0)),FR=L.reduce((a,s)=>a+free(s),0)/N;
 bsSpread(L,fbRound(x*1.5*FR),s=>free(s)*(.4+(s.eng||50)/100),free,8,(s,c)=>{s.u[id]=(s.u[id]||0)+c;bsDevAdd(id,'u',c);warm(s)});
 // her own fans become more devoted, one step at a time
 [['casual','oshi',.3,'r'],['oshi','dedicated',.12,'d'],['dedicated','hardcore',.06,'h']].forEach(([a,b,q,k])=>bsSpread(L.filter(s=>s.ft==a),fbRound(x*q),s=>(s.k==id?s.n:(s.o[id]||0)*.35)*(.3+(s.loy||50)/100),s=>s.k==id?s.n:s.o[id]||0,2,(s,c)=>{if(s.n-c<3)c=s.n;const t=c>=s.n?s:fbSplit(s,c);t.ft=b;t.loy=fbCl((t.loy||50)+5);t.eng=fbCl((t.eng||50)+5);bsDevAdd(id,k,t.n)}))}
// a controversy costs her supporters, not the group's fans
function bsUpset(m){bsLeave(m,.03,.015,.004,'x');bsFanDone()}
// w: share of her followers / Oshi / Kami Oshi fans who turn away (all stay fans of the group)
function bsLeave(m,wu,wo,wk,tag){const id=m.id,F={kd:0},g=fdGrpOf(id);let x=0;S.fb.segs.slice().forEach(s=>{if(s.k==id){const to=Object.keys(s.o||{}).map(Number).filter(j=>s.o[j]>0&&fdGrpOf(j)==g).sort((a,b)=>s.o[b]-s.o[a])[0],n=to==null?0:fbRound(s.n*wk*(1.4-(s.loy||50)/100));if(n>0)x+=hbKami(s,Math.min(n,s.o[to]),to,'kd',F,{});return}
  const u=Math.min((s.u&&s.u[id])||0,fbRound(((s.u&&s.u[id])||0)*wu)),o=Math.min((s.o&&s.o[id])||0,fbRound(((s.o&&s.o[id])||0)*wo));if(u){s.u[id]-=u;x+=u}if(o){s.o[id]-=o;s.u[id]=(s.u[id]||0)+o;fbLife(id,'ol',o);x+=o}});bsDevAdd(id,tag,x);return x}
// a member who shares nothing for more than BS_IDLE days: every third day her fans may lose interest, more likely and stronger the longer
// it lasts. Followers and Oshi drop away, some Kami Oshi fans choose another Oshi, and some move down a fan type. Members on leave are excused.
const BS_IDLE=10;
function bsIdle(m){const B=bsS(),St=bsStat(m.id),lastOf=L=>L&&L.length?L[L.length-1].d:-99;return S.day-Math.max(St.last,St.lastLv,lastOf(B.vd[m.id]),lastOf(B.vo[m.id]),B.open[m.id]??S.day)}
function bsFade(m,gap){const id=m.id,over=gap-BS_IDLE;if(!bsP(Math.min(.75,.25+over*.025)))return 0;const r=Math.min(.02,.004+over*.0006);
 let x=bsLeave(m,r*1.6,r,r*.35,'i');const DN={hardcore:'dedicated',dedicated:'oshi',oshi:'casual'};
 bsKamiSegs(id).forEach(s=>{const to=DN[s.ft];s.loy=fbCl((s.loy||50)-r*40);s.eng=fbCl((s.eng||50)-r*60);if(!to)return;let n=Math.min(s.n,fbRound(s.n*r*(1.5-(s.loy||50)/100)));if(n<=0)return;const t=n>=s.n?s:fbSplit(s,n);t.ft=to;t.loy=fbCl((t.loy||50)-6);bsDevAdd(id,'n',t.n);x+=t.n});return x}
function bsFadeDay(){let n=0;if(!S.fb||!Array.isArray(S.fb.segs))return;bsAct().forEach(m=>{if((S.day+m.id)%3||m.status=='leave')return;const gap=bsIdle(m);if(gap<=BS_IDLE)return;try{n+=bsFade(m,gap)}catch(e){console.error('bsoc idle',e)}});if(n)bsFanDone()}
function bsFanDone(){const fb=S.fb;fb.ver=(fb.ver||0)+1;if(fb.segs.length>900)fbMerge();if(FD_DEFER)FD_DIRTY=1;else{fdFixAll();fdWrite()}}
// what her posts and lives collected is applied every third day per member (fewer, larger steps)
function bsGrowDay(){const B=bsS(),Q=B.gq;if(!Q||!S.fb||!Array.isArray(S.fb.segs))return;let n=0;for(const id in Q){if((S.day+(+id))%3)continue;const m=get(id),x=Q[id];delete Q[id];if(m&&m.status!='graduated'&&x>0)try{bsGrow(m,x);n++}catch(e){console.error('bsoc fans',e)}}if(n)bsFanDone()}
// ---- context: what is this member living right now? ---------------------------------------------------------------------------------
function bsBday(m){try{ctBdEnsure(m);return ctBdDay(m,ctY(S.day))==S.day}catch(e){return false}}
function bsMile(m){return(m.mh||[]).filter(e=>S.day-e.day<=1&&BS_MILE[e.t]).slice(-1)[0]||null}
function bsCtx(m){const r=bsRecent(m.id,1),mi=bsMile(m);if(bsBday(m))return{cat:'bday'};if(mi)return{cat:'ann',act:BS_MILE[mi.t],mile:mi.t};
 if((m.mor??60)<32&&bsP(.6))return{cat:'emo'};
 if(r.length){const a=bsR(r);const act=BS_ACT_TH[a[1]]||'งานวันนี้';return{cat:bsP(.55)?(['theater','concert','special','mp','road'].includes(a[1])?'perf':'bts'):'bts',act,kind:a[1]}}
 if(m.trn&&bsP(.35))return{cat:'practice'};
 const pr={Genki:['daily','selfie','practice','daily'],Cool:['selfie','daily','practice'],Shy:['daily','selfie','practice'],Elegant:['selfie','daily','special'],Airhead:['daily','daily','selfie'],Serious:['practice','practice','daily']}[m.pers]||['daily','selfie'];
 return{cat:bsP(.04)?'special':bsR(pr)}}
const BS_PW={Genki:1.35,Airhead:1.15,Elegant:.9,Serious:.8,Cool:.7,Shy:.55};
// quality of one piece of content: charisma/variety, personality fit, mood, chance
function bsQ(m,cat){const sk=v=>Math.min(1,(+v||0)/(v>100?1000:100));let q=.36+sk(m.cha)*.18+sk(m.variety)*.1+((m.mor??60)-50)/400+bsJ(-.2,.3);
 const fit={selfie:{Elegant:.06,Cool:.05},daily:{Genki:.05,Airhead:.06},practice:{Serious:.07},emo:{Shy:.04},perf:{Genki:.03,Cool:.04}}[cat];if(fit&&fit[m.pers])q+=fit[m.pers];
 if(bsS().boost[m.id]>=S.day)q+=.08;return Math.max(0,Math.min(1,q))}
// ---- one post -----------------------------------------------------------------------------------------------------------------------
function bsPost(m,o){const B=bsS(),C=o||bsCtx(m),cat=C.cat,q=bsQ(m,cat),fol=bsFol(m),St=bsStat(m.id);
 let tag='';const vc=.025+(q>.72?.06:0)+(fol<3000?.03:0);if(q>.62&&bsP(vc))tag='viral';else if(q<.3&&bsP(.25)||(['Airhead','Cool'].includes(m.pers)&&bsP(.006)))tag='bad';
 const rate=tag=='viral'?bsJ(.3,.7):tag=='bad'?bsJ(.04,.08):bsJ(.05,.13)*(.6+q);const lk=Math.round(fol*rate),cm=Math.round(lk*bsJ(.03,.07)*(tag=='bad'?2.5:1)),sh=Math.round(lk*(tag=='viral'?bsJ(.08,.16):bsJ(.005,.02)));
 const nImg=cat=='selfie'||cat=='bts'||cat=='perf'?1+Math.floor(Math.random()*(cat=='selfie'?2:3)):bsP(.7)?1:0;
 const p={id:'bp'+(++B.seq),m:m.id,d:S.day,hr:Math.floor(bsJ(cat=='emo'?21:8,24)),cat,tx:bsText(m,cat,C),img:Array.from({length:nImg},(_,i)=>[bsR([1,2,3,4,0,2]),bsR([1,2,3,11,8,4]),Math.floor(Math.random()*6)]),lk,cm,sh,q:+q.toFixed(2),tag};
 const L=B.p[m.id]=B.p[m.id]||[];L.push(p);if(L.length>BS_PCAP)L.splice(0,L.length-BS_PCAP);St.po++;St.lk+=lk;St.last=S.day;
 const d=bsEffect(m,q,1,tag);p.nf=d;if(tag=='viral'){St.vir++;bsTL(m.id,'viral','โพสต์ไวรัล มีผู้ติดตามใหม่ '+bsK(Math.max(0,d))+' คน','Viral post: +'+bsK(Math.max(0,d))+' followers');bsCm(m,'viral',p)}
 if(tag=='bad'){bsTL(m.id,'bad','โพสต์ถูกวิจารณ์ ผู้ติดตามลดลง','Post criticised: followers fell');try{m.mor=Math.max(0,(m.mor??60)-bsJ(3,8))}catch(e){}bsCm(m,'bad',p)}
 if(cat=='ann'||cat=='bday')bsTL(m.id,cat,cat=='bday'?'โพสต์วันเกิด':'ประกาศ: '+(C.act||''),cat=='bday'?'Birthday post':'Announcement');
 return p}
const bsK=n=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?Math.round(n/1e3)+'K':n>=1e3?(n/1e3).toFixed(1)+'K':String(Math.round(n));
// ---- livestreams --------------------------------------------------------------------------------------------------------------------
const BS_GIFT=[['heart','Heart','หัวใจ',10],['flower','Flower','ดอกไม้',50],['bear','Teddy Bear','ตุ๊กตาหมี',200],['bouquet','Bouquet','ช่อดอกไม้',500],['crown','Crown','มงกุฎ',1500],['diamond','Diamond','เพชร',5000],['star','Bloom Star','บลูมสตาร์',10000]];
function bsGiftSplit(yen){const o={};let left=yen;for(let i=BS_GIFT.length-1;i>=0;i--){const [k,,,v]=BS_GIFT[i];const share=i==0?1:[.5,.35,.3,.25,.2,.15][6-i]||.2;const n=Math.floor(left*share/v);if(n>0){o[k]=n;left-=n*v}}if(left>=10)o.heart=(o.heart||0)+Math.floor(left/10);return o}
function bsPay(m,yen,kind,label,key){if(!(yen>0))return 0;let paid=0;try{paid=Math.round(fxPayNow(kind,yen,1,{mids:[m.id],gid:m.group}))||0}catch(e){paid=0}if(paid<=0)return 0;
 earn(paid,'Bloom Social · '+label+' — '+m.name);const B=bsS(),mon=Math.floor(S.day/30);B.rev[mon]=B.rev[mon]||{g:0,c:0};B.rev[mon][kind=='merch'?'c':'g']+=paid;
 if(kind!='merch'){const share=Math.round(paid*.3);try{if(typeof FIN_JOB=='object'&&!FIN_JOB.bsgift)FIN_JOB.bsgift=['Bloom Social gift share',0];finJob([m.id],'bsgift',{key,extra:share,desc:label})}catch(e){}}return paid}
function bsLive(m,type,partners){const B=bsS(),St=bsStat(m.id),fol=bsFol(m)+(partners||[]).reduce((a,x)=>a+bsFol(x)*.5,0),topic=type=='bday'?'chat':type=='after'?'theater':bsR(m.pers=='Genki'?['game','chat','sing','qa']:m.pers=='Serious'?['plan','qa','sing']:m.pers=='Shy'?['chat','sing','daily']:['chat','qa','game','sing','daily']);
 const q=bsQ(m,'perf')+(type=='bday'?.12:type=='special'?.08:0),peak=Math.round(fol*bsJ(.015,.05)*(.5+q)*(type=='bday'?2:1)),dur=Math.round(bsJ(18,40)+(m.pers=='Genki'||m.pers=='Airhead'?bsJ(10,45):bsJ(0,25))),view=Math.round(peak*bsJ(1.8,3.2)),lk=Math.round(view*bsJ(4,12)*(.5+q));
 const yen=Math.round(peak*bsJ(2,9)*(.6+q)*(type=='bday'?2.2:1)),key='bsl'+(B.seq+1),paid=bsPay(m,yen,'other','Live gifts',key);
 const lv={id:'bl'+(++B.seq),m:m.id,with:(partners||[]).map(x=>x.id),d:S.day,hr:type=='after'?21:Math.floor(bsJ(19,24)),type,topic,peak,view,dur,lk,cm:Math.round(view*bsJ(.6,1.4)),gift:bsGiftSplit(paid),yen:paid,q:+Math.min(1,q).toFixed(2)};
 lv.nf=bsEffect(m,Math.min(1,q),1.4,q>.85&&bsP(.12)?'viral':'');(partners||[]).forEach(x=>bsEffect(x,Math.min(1,q),.6,''));
 try{m.mor=Math.min(100,(m.mor??60)+bsJ(1,3));m.en=Math.max(0,(m.en??80)-bsJ(2,5))}catch(e){}
 const L=B.lv[m.id]=B.lv[m.id]||[];L.push(lv);if(L.length>BS_LCAP)L.shift();St.lv++;St.lastLv=S.day;St.gift+=paid;
 if(lv.peak>Math.max(500,bsFol(m)*.06))bsCm(m,'live',lv);bsTL(m.id,'live',`${bsLiveName(type,1)} · ผู้ชมสูงสุด ${bsK(peak)} คน`,`${bsLiveName(type)} · peak ${bsK(peak)} viewers`);return lv}
const BS_LT={solo:['Solo Live','ไลฟ์เดี่ยว'],duo:['Duo Live','ไลฟ์คู่'],group:['Group Live','ไลฟ์กลุ่ม'],bday:['Birthday Live','ไลฟ์วันเกิด'],special:['Special Live','ไลฟ์พิเศษ'],after:['After Theater Live','ไลฟ์หลังเธียเตอร์']};
const bsLiveName=(t,th)=>(BS_LT[t]||BS_LT.solo)[th?1:0];
// ---- videos & voice ---------------------------------------------------------------------------------------------------------------
const BS_VID={vlog:['Daily Vlog','วล็อกประจำวัน'],bts:['Behind the Scenes','เบื้องหลัง'],dance:['Dance Practice','ซ้อมเต้น'],vocal:['Vocal Practice','ซ้อมร้อง'],threh:['Theater Rehearsal','ซ้อมเธียเตอร์'],cbts:['Concert Behind the Scenes','เบื้องหลังคอนเสิร์ต'],intv:['Member Interview','สัมภาษณ์สมาชิก'],grp:['Group Activity','กิจกรรมกลุ่ม']};
const BS_VOI={morning:['Morning Message','ข้อความทักทายตอนเช้า'],night:['Good Night Message','ข้อความราตรีสวัสดิ์'],bday:['Birthday Message','ข้อความวันเกิด'],cheer:['Encouragement Message','ข้อความให้กำลังใจ'],special:['Special Voice Message','ข้อความเสียงพิเศษ'],daily:['Daily Voice Update','อัปเดตเสียงประจำวัน']};
const BS_VOT={morning:['อรุณสวัสดิ์{p} วันนี้ตื่นมาท้องฟ้าสวยมาก ขอให้ทุกคนมีวันที่ดีนะ','ตื่นแล้วยัง{p} อย่าลืมกินข้าวเช้าล่ะ'],night:['ราตรีสวัสดิ์{p} วันนี้เหนื่อยไหม พักผ่อนเยอะๆ นะ','ก่อนนอนอยากบอกว่าขอบคุณที่อยู่ด้วยกันวันนี้{p}'],bday:['ขอบคุณสำหรับคำอวยพรวันเกิดทุกข้อความเลย{p}'],cheer:['ถ้าวันนี้มันยาก ไม่เป็นไรนะ{p} {self}เป็นกำลังใจให้','สู้ๆ นะ{p} เราจะผ่านไปด้วยกัน'],special:['มีเรื่องสำคัญอยากพูดด้วยเสียงของ{self}เอง... ขอบคุณจริงๆ{p}'],daily:['วันนี้{act}มา สนุกมาก{p}','อัปเดตสั้นๆ วันนี้ไปซ้อมมา เหนื่อยแต่มีความสุข{p}']};
function bsContent(m){const B=bsS(),r=bsRecent(m.id,1),bd=bsBday(m),hr=Math.random();
 if(bsP(.5)){let k;if(r.some(a=>a[1]=='concert'))k='cbts';else if(r.some(a=>a[1]=='theater'||a[1]=='special'))k=bsR(['threh','bts']);else if(m.trn)k=bsR(['dance','vocal']);else k=bsR(['vlog','vlog','intv','grp']);
  const prem=bsP(.3),fol=bsFol(m),q=bsQ(m,'bts'),view=Math.round(fol*bsJ(.08,.25)*(.6+q)),v={id:'bv'+(++B.seq),m:m.id,d:S.day,k,prem:prem?1:0,price:prem?300:0,view,lk:Math.round(view*bsJ(.08,.2)),len:Math.round(bsJ(3,14)),q:+q.toFixed(2),act:(r[0]&&BS_ACT_TH[r[0][1]])||''};
  if(prem){const buyers=Math.round(view*bsJ(.03,.08));v.buy=buyers;v.yen=bsPay(m,buyers*300,'merch','Premium video',v.id)}
  bsEffect(m,q,.7,'');const L=B.vd[m.id]=B.vd[m.id]||[];L.push(v);if(L.length>BS_VCAP)L.shift();return v}
 const k=bd?'bday':r.length&&bsP(.5)?'daily':hr<.3?'morning':hr<.6?'night':bsP(.15)?'special':'cheer',prem=k=='special'||bsP(.2),fol=bsFol(m),
  v={id:'bo'+(++B.seq),m:m.id,d:S.day,k,prem:prem?1:0,price:prem?120:0,tx:bsFill(bsR(BS_VOT[k]),m,{act:(r[0]&&BS_ACT_TH[r[0][1]])||'งาน'}),len:Math.round(bsJ(12,58)),play:Math.round(fol*bsJ(.05,.18))};
 if(prem){const buyers=Math.round(v.play*bsJ(.04,.09));v.buy=buyers;v.yen=bsPay(m,buyers*120,'merch','Premium voice message',v.id)}
 bsEffect(m,.5,.4,'');const L=B.vo[m.id]=B.vo[m.id]||[];L.push(v);if(L.length>BS_VCAP)L.shift();return v}
// ---- campaigns ----------------------------------------------------------------------------------------------------------------------
const BS_CK={bday:['Birthday Campaign','แคมเปญวันเกิด'],anniv:['Anniversary Campaign','แคมเปญครบรอบ'],ge:['Election Support Campaign','แคมเปญสนับสนุนเลือกตั้ง'],center:['Center Support Campaign','แคมเปญดันเซ็นเตอร์'],proj:['Special Member Project','โปรเจกต์พิเศษ'],rank:['Member Ranking Campaign','แคมเปญจัดอันดับสมาชิก']};
function bsCampOpen(k,mid,days,goal,extra){const B=bsS();if(B.camp.some(c=>c.k==k&&c.m==mid&&c.c>=S.day))return null;const c={id:'bc'+(++B.seq),k,m:mid,o:S.day,c:S.day+days,goal:Math.round(goal),part:0,raised:0,st:'open',...(extra||{})};B.camp.push(c);if(B.camp.length>80)B.camp.splice(0,B.camp.length-80);return c}
function bsCampDaily(){const B=bsS(),act=bsAct();
 act.forEach(m=>{try{ctBdEnsure(m);const nb=ctNextBd(m);if(nb-S.day==14)bsCampOpen('bday',m.id,14,Math.max(30000,(m.fans||0)*60))}catch(e){}
  if(m.joined!=null&&S.day>m.joined&&(S.day-m.joined)%365==358)bsCampOpen('anniv',m.id,7,Math.max(20000,(m.fans||0)*40),{yr:Math.round((S.day-m.joined+7)/365)})});
 try{const e=typeof geActive=='function'?geActive():null;if(e&&Array.isArray(e.parts))e.parts.slice(0,60).forEach(id=>{const m=bsMem(id);if(m&&(m.fans||0)>300&&!B.camp.some(c=>c.k=='ge'&&c.m==id&&c.ge==e.id))bsCampOpen('ge',id,21,(m.fans||0)*120,{ge:e.id})})}catch(er){}
 if(S.day%30==1&&act.length>2)bsCampOpen('rank',null,20,0);
 if(act.length&&bsP(.03)){const m=bsR(act);bsCampOpen(bsP(.5)?'center':'proj',m.id,14,Math.max(25000,(m.fans||0)*50))}
 B.camp.filter(c=>c.st=='open').forEach(c=>{const m=c.m!=null?bsMem(c.m):null;
  if(c.k=='rank'){c.part+=Math.round(act.reduce((a,x)=>a+(x.fans||0),0)*bsJ(.004,.012));c.score=c.score||{};act.forEach(x=>{c.score[x.id]=(c.score[x.id]||0)+Math.round(((x.fans||0)*.02+bsReach(x)*.01)*bsJ(.5,1.6))})}
  else if(m){const segs=bsKamiSegs(m.id),k=segs.reduce((a,s)=>a+s.n*(s.loy||50)/100,0);const n=Math.round((k*bsJ(.01,.04)+bsReach(m)*bsJ(.0005,.002))*(c.k=='ge'?gmbAct('dedicated',m.id):1));c.part+=n;
   let paid=0;try{paid=Math.round(fxPayNow('other',n*bsJ(150,400),1,{mids:[m.id],gid:m.group}))||0}catch(e){}c.raised+=paid}
  if(S.day>=c.c)bsCampClose(c)})}
function bsCampClose(c){c.st='done';const m=c.m!=null?bsMem(c.m):null;
 if(c.k=='rank'){const top=Object.entries(c.score||{}).sort((a,b)=>b[1]-a[1]).slice(0,3);c.res=top.map(x=>+x[0]);top.forEach(([id],i)=>{const x=bsMem(+id);if(x){bsEffect(x,.7-i*.08,1.2,'');bsTL(x.id,'camp',`อันดับ ${i+1} แคมเปญจัดอันดับประจำเดือน`,`#${i+1} in the monthly ranking campaign`)}});return}
 if(!m)return;const ok=c.raised>=c.goal;c.ok=ok?1:0;const pct=c.goal?c.raised/c.goal:0;
 bsEffect(m,ok?.72:.42,ok?1.5:.6,'');try{m.mor=Math.max(0,Math.min(100,(m.mor??60)+(ok?bsJ(4,8):-bsJ(1,3))))}catch(e){}
 if(c.k=='ge'){try{const v=gmbFund(geGet(c.ge),m.id,c.raised);if(v>0)c.votes=v}catch(er){}} // the fan club buys official mobile voting rights (ge-mobile.js)
 bsTL(m.id,'camp',`${BS_CK[c.k][1]} ${ok?'สำเร็จ':'ปิดแล้ว'} (${Math.round(pct*100)}%)`,`${BS_CK[c.k][0]} ${ok?'succeeded':'closed'} (${Math.round(pct*100)}%)`);if(ok)bsCm(m,'camp',c)}
// ---- fan community bridge: big moments are discussed in the existing Fan Community feed ---------------------------------------------
function bsCm(m,why,o){try{if(typeof cmS!='function'||!bsDeb(m))return;const C=cmS(),gid=m.group,A=cmAccs(gid);if(!A||!A.length)return;const fans=A.filter(a=>a.oshi==m.id),a=fans.length&&why!='bad'?bsR(fans):bsR(A),n=bsNick(m);
 const T={viral:[`โพสต์ล่าสุดของ ${n} ใน Bloom Social ไวรัลมาก คนฟอลเพิ่มเป็นพันเลย`,`${n}'s latest Bloom Social post went viral — thousands of new followers`],bad:[`โพสต์ของ ${n} ใน Bloom Social โดนวิจารณ์หนักเลย หวังว่าน้องจะโอเคนะ`,`${n}'s Bloom Social post is drawing criticism`],live:[`ไลฟ์ของ ${n} เมื่อคืนคนดูเยอะมาก หัวเราะทั้งไลฟ์ 555`,`${n}'s live last night drew a big crowd`],camp:why=='camp'?[`${BS_CK[o.k][1]}ของ ${n} สำเร็จแล้ว! ขอบคุณทุกคนที่ร่วมกันนะ`,`${n}'s ${BS_CK[o.k][0]} reached its goal!`]:null}[why];if(!T)return;
 const p={id:'cp'+(++C.seq),d:S.day,hr:Math.min(23,Math.floor(bsJ(12,24))),gid,a:a.id,h:a.h,ag:a.gid!=null?a.gid:gid,i:'bsoc',cat:'bsoc',imp:why=='viral'||why=='bad'?2:1,en:T[1],th:T[0],tone:why=='bad'?'neg':'pos',tag:null,top:'bsoc:'+(o&&o.id||why),lb:{en:'Bloom Social',th:'Bloom Social'},rel:{m:m.id,s:'Bloom Social',t:null},lk:Math.round(bsJ(20,300)*(why=='viral'?3:1)),rp:[],ev:'bsoc:'+(o&&o.id||why)};C.posts.push(p)}catch(e){console.error('bsoc cm',e)}}
// ---- daily -------------------------------------------------------------------------------------------------------------------------------
// the producer can switch the whole platform off (B.off = the day it was switched off): no new posts, lives, gifts, campaigns, fans or money;
// accounts, history and followers stay. Switching on moves the running dates by the days it was off, so nobody is punished for the break.
const bsOn=()=>{const B=bsS();return!!B&&B.off==null};
function bsSwitch(v){const B=bsS();if(!B||v==bsOn())return;if(!v)B.off=S.day;else{const n=Math.max(0,S.day-B.off);delete B.off;if(n){Object.values(B.st).forEach(x=>{x.last+=n;x.lastLv+=n});for(const k in B.open)B.open[k]+=n;['vd','vo'].forEach(k=>Object.values(B[k]||{}).forEach(L=>{const z=L[L.length-1];if(z&&n<4000)z.d=Math.min(S.day,z.d+n)}));B.q.forEach(x=>x.d+=n);B.camp.forEach(c=>{if(c.st=='open'){c.o+=n;c.c+=n}});for(const k in B.boost)B.boost[k]+=n}}
 toast(v?bsT('Bloom Social is on.','เปิดระบบ Bloom Social แล้ว'):bsT('Bloom Social is off.','ปิดระบบ Bloom Social แล้ว'));render()}
{const f=bsPost;bsPost=function(){return bsOn()?f.apply(this,arguments):null}}
function bsDaily(){const B=bsS();if(!B||B.off!=null||B.dd===S.day)return;B.dd=S.day;const act=bsAct();if(!act.length)return;
 act.forEach(m=>{if(B.open[m.id]==null){B.open[m.id]=S.day;bsReach(m);bsTL(m.id,'open','เปิดบัญชี Bloom Social','Joined Bloom Social')}});
 // posts: a sensible daily budget, chosen by personality, mood, and how long since her last post
 const budget=Math.max(2,Math.min(14,Math.round(act.length*.2+bsJ(0,2))));const W=act.map(m=>{const St=bsStat(m.id),gap=S.day-St.last,busy=bsRecent(m.id,0).length;let w=(BS_PW[m.pers]||1)*bspFreq(m)*(.6+(m.mor??60)/120)*(1+Math.min(3,gap/4))*(busy?1.3:1);if(bsBday(m)||bsMile(m))w*=6;if(m.status=='leave')w*=.15;return[m,w]});
 for(let i=0;i<budget-bspLeft()&&W.length;i++){const T=W.reduce((a,x)=>a+x[1],0);let r=Math.random()*T,j=0;for(;j<W.length;j++){r-=W[j][1];if(r<=0)break}const [m]=W.splice(Math.min(j,W.length-1),1)[0];if(bsP(.85)&&bsStat(m.id).last!=S.day)try{bsPost(m)}catch(e){console.error(e)}}
 // livestreams: not every day; personality, energy, birthdays, theater nights, producer requests
 const Q=B.q.filter(q=>q.d<=S.day);B.q=B.q.filter(q=>q.d>S.day);Q.forEach(q=>{const m=bsMem(q.m);if(m&&act.includes(m))try{bsLive(m,q.t||'special',(q.w||[]).map(bsMem).filter(Boolean))}catch(e){console.error(e)}});
 let nl=0;const lcap=Math.max(1,Math.min(5,Math.round(act.length*.06+bsJ(0,1))));
 act.slice().sort(()=>Math.random()-.5).forEach(m=>{if(nl>=lcap)return;const St=bsStat(m.id);if(St.lastLv==S.day||(m.en??80)<25)return;const th=bsRecent(m.id,1).some(a=>a[0]>=S.day-1&&(a[1]=='theater'||a[1]=='special')),bd=bsBday(m);
  const pr=bd?.8:th?.18:.025*(BS_PW[m.pers]||1)*(S.day-St.lastLv>10?1.6:1);if(!bsP(pr))return;nl++;let type=bd?'bday':th?'after':bsP(.25)?'duo':bsP(.08)?'group':bsP(.06)?'special':'solo',w=[];
  if(type=='duo'||type=='group'){const mates=act.filter(x=>x!=m&&(x.team==m.team||bsP(.3)));w=mates.sort(()=>Math.random()-.5).slice(0,type=='duo'?1:Math.min(3,mates.length));if(!w.length)type='solo'}
  try{bsLive(m,type,w)}catch(e){console.error(e)}});
 // exclusive content
 const nc=Math.max(1,Math.round(act.length*.05+bsJ(0,1.2)));act.slice().sort(()=>Math.random()-.5).slice(0,nc).forEach(m=>{try{bsContent(m)}catch(e){console.error(e)}});
 // inactivity: casual followers drift away; her Kami Oshi fans get less active
 act.forEach(m=>{const St=bsStat(m.id),gap=S.day-Math.max(St.last,St.lastLv);if(gap>9){B.r[m.id]=Math.round(bsReach(m)*(1-Math.min(.02,gap*.0012)));if(gap>20)bsKamiSegs(m.id).forEach(s=>{s.eng=Math.max(0,(s.eng||50)-.05)})}
  const H=B.fh[m.id]=B.fh[m.id]||[];if(!H.length||H[H.length-1][0]!=S.day){H.push([S.day,bsFol(m)]);if(H.length>30)H.shift()}});
 bsCampDaily();bsGrowDay();bsFadeDay()}
// theater broadcasts + activity log come straight from the job payments the finance system already makes
{const f=finJob;finJob=function(ids,kind,o){const r=f.apply(this,arguments);try{if(S&&kind!='bsgift'&&r>0&&bsOn()){const B=bsS();[...new Set(ids||[])].forEach(id=>bsLog(id,kind,o&&o.desc));
  if((kind=='theater'||kind=='special')&&o&&!B.thb.some(x=>x.key==o.key)){const M=[...new Set(ids||[])].map(bsMem).filter(m=>m&&bsDeb(m));if(M.length){const desc=String(o.desc||'');
   const t=kind=='special'?(/birthday|วันเกิด/i.test(desc)?'bday':/grad|จบ/i.test(desc)?'grad':'special'):/revival/i.test(desc)?'revival':'regular',aud=M.reduce((a,m)=>a+bsFol(m)*bsJ(.004,.012),0);
   B.thb.push({key:o.key,d:S.day,t,desc:desc.slice(0,80),ids:M.map(m=>m.id),live:Math.round(aud),arch:Math.round(aud*bsJ(.6,1.6)),hl:bsR(M).id});if(B.thb.length>60)B.thb.shift();
   M.forEach(m=>{B.r[m.id]=bsReach(m)+Math.round(bsJ(5,30)*(t!='regular'?2:1))})}}}}catch(e){console.error('bsoc job',e)}return r}}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{bsDaily()}catch(e){console.error('bsoc',e)}return r}}
// producer actions (cost money / member energy — real consequences)
const bsOffMsg=()=>!bsOn()&&(toast(bsT('Bloom Social is switched off.','ตอนนี้ปิดระบบ Bloom Social อยู่'),'err'),1);
function bsReqLive(id,t){const m=bsMem(id),B=bsS();if(!m||bsOffMsg())return;if(B.q.some(q=>q.m==id))return toast(bsT('A live is already planned for her.','มีไลฟ์ที่วางแผนไว้แล้ว'),'err');if((m.en??80)<30)return toast(bsT('She is too tired for a live right now.','ตอนนี้เหนื่อยเกินไป ยังไลฟ์ไม่ได้'),'err');
 B.q.push({m:id,d:S.day+1,t:t||'special'});toast(bsT('Special Live scheduled for tomorrow.','จัดไลฟ์พิเศษพรุ่งนี้แล้ว'));render()}
function bsBoost(id){const m=bsMem(id),B=bsS(),cost=50000;if(!m||bsOffMsg())return;if(B.boost[id]>=S.day)return toast(bsT('Already featured this week.','โปรโมตอยู่แล้วในสัปดาห์นี้'),'err');if(S.money<cost)return toast(bsT('Not enough money.','เงินไม่พอ'),'err');
 try{spend(cost,'Bloom Social · Featured member — '+m.name)}catch(e){S.money-=cost}B.boost[id]=S.day+7;B.r[id]=bsReach(m)+Math.round(bsJ(200,900));toast(bsT('Featured on Bloom Social for 7 days.','โปรโมตบน Bloom Social 7 วันแล้ว'));render()}
const bsT=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
