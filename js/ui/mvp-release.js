// =====================================================================================
//  MV Production Department — own timeline, own release date, retrospective MVs, views without a cost bonus
// -------------------------------------------------------------------------------------
//  v.tl  = {start, film, end, ready}  absolute days, fixed when production starts (single production or a retrospective MV)
//  v.rel = {m:'same'} with the single · {m:'off',off} days before / after it · {m:'day',day} · {m:'ready'} as soon as it is done
//  An MV is never published before its production is finished; if the date comes first, it goes out the day it is ready.
//  Retrospective MVs live in S.rmv (one store per group): a separate production that points to the song (src). The song, its
//  single / album, Senbatsu history, track list and release date are never written to.
// =====================================================================================
try{if(!GS_KEYS.includes('rmv'))GS_KEYS.push('rmv')}catch(e){}
MV_ST.confirmed='Budget confirmed';MV_ST.filming='Filming';MV_ST.ready='Finished — waiting for release';
const mvpJd=d=>MVP_T(1,0)?jd(d):dayDate(d).toLocaleDateString('th-TH-u-ca-gregory',{day:'numeric',month:'short',year:'numeric'});
const mvpTrip=v=>v.cost&&v.cost.trip||null;
function mvpMakeTl(v,start){const T=mvpTrip(v),film=Math.max(start+(T?T.start:14),v.fd!=null&&v.fd>=start+7?v.fd:0,S.day),len=T?T.total:1;return{start,film,end:film+len-1,ready:T?Math.max(start+21,film+(T.ready-T.start)):start+21}}
const mvpInPj=o=>S.pj&&S.pj.status!='released'&&(S.pj.mainId==o.id||(S.pj.coup||[]).includes(o.id));
// the release day of the song's single / album: known, planned or past
function mvpBase(o){const v=mvOf(o);if(o.retro)return null;if(v.srel!=null)return v.srel;if(mvpInPj(o))return typeof seRel=='function'?seRel(S.pj):S.day+28;if(v.prel!=null&&v.st!='published')return v.prel;return o.relDay??null}
function mvpRelDay(o){const v=mvOf(o),r=v.rel||{m:o.retro?'ready':'same'},b=mvpBase(o);if(r.m=='day')return r.day;if(r.m=='ready')return mvpReady(o);return(b??S.day)+(r.m=='off'?(r.off|0):0)}
function mvpReady(o){const v=mvOf(o);if(v.tl)return v.tl.ready;const T=mvpTrip(v)||mvCost(o,v).trip;return S.day+T.ready}
const mvpDue=o=>Math.max(mvpRelDay(o),mvpReady(o));
function mvpPjTl(){const p=S.pj;if(p&&p.status=='producing'&&p.startDay!=null)usedSongs(p).forEach(i=>{const v=(S.songs[i]||{}).mv;if(!v||!v.on||v.st=='published')return;v.prel=p.releaseDay;if(['confirmed','filming'].includes(v.st)&&!v.tl)v.tl=mvpMakeTl(v,p.startDay)})}
// single, album and Special Release productions all pass here
{const f=prodDay;prodDay=function(){const r=f.apply(this,arguments);try{mvpPjTl()}catch(e){console.error(e)}return r}}
{const f=startSingle;startSingle=function(){const r=f.apply(this,arguments);try{mvpPjTl()}catch(e){console.error(e)}return r}}
// daily: filming → finished → published
mvProdDay=function(){mvpPjTl();
 mvEvery().forEach(o=>{const v=o.mv;if(!v||!v.tl||!['confirmed','filming','ready'].includes(v.st))return;
  if(v.st=='confirmed'&&S.day>=v.tl.film){v.st='filming';v.film=mvSnap(o);v.film.day=S.day;const T=mvpTrip(v);toast(MVP_T(`Filming starts: the ${MV_STY[v.style].n} for "${o.title}" (${T&&T.ctry.length?T.ctry.map(mvpCtryN).join(', '):mvpLocN(v.loc)}).`,`เริ่มถ่ายทำ ${MV_STY[v.style].n} เพลง "${o.title}" (${T&&T.ctry.length?T.ctry.map(mvpCtryN).join(', '):mvpLocN(v.loc)})`))}
  if(v.st=='filming'&&S.day>=v.tl.ready){v.st='ready';v.ready=S.day;if(!o.retro)o.videoDone=o.videoDone||S.day;if(mvpRelDay(o)>S.day)toast(MVP_T(`The MV for "${o.title}" is finished. Release: ${mvpJd(mvpRelDay(o))}.`,`MV เพลง "${o.title}" เสร็จแล้ว ปล่อยวันที่ ${mvpJd(mvpRelDay(o))}`))}
  // on the single's own release day the single publishes its MVs itself (doRelease)
  if(v.st=='ready'&&mvpRelDay(o)<=S.day){const b=mvpBase(o);if(!o.retro&&v.srel==null&&!(b!=null&&mvpRelDay(o)<b))return;mvpPublish(o)}})};
// called by the single's release for each of its MVs: true = this MV is not published today by the single
function mvpHold(o,x,main){const v=o.mv;v.srel=S.day;v.rid=x.rid;v.single=x.title;v.track=main?'title':'coupling';v.xs=x.sales||0;
 if(v.st=='published'){v.ev=v.ev||[];v.ev.push({d:S.day,k:'renewed',m:1.8,len:10});return true}
 if(v.st=='plan')return false;if(!v.tl)v.tl=mvpMakeTl(v,S.day-28);const late=S.day<v.tl.ready,wait=mvpRelDay(o)>S.day;if(!late&&!wait){if(v.st=='confirmed'){v.film=mvSnap(o);v.film.day=S.day}v.ready=v.ready??S.day;return false}
 delete o.videoPub;if(x.videos)x.videos=x.videos.filter(z=>z.song!=o.id);try{if(ui.mod&&ui.mod.h){const t=`${esc(o.title)} (${vidName('mv')})`,d=MVP_T(`${esc(o.title)}: MV on ${mvpJd(mvpDue(o))}`,`${esc(o.title)}: ปล่อย MV ${mvpJd(mvpDue(o))}`);ui.mod.h=ui.mod.h.replace(t,d)}}catch(e){}return true}
function mvpPublish(o){const v=o.mv;if(!v||v.st=='published')return;if(!v.film){v.film=mvSnap(o);v.film.day=S.day}
 let x=(S.singles||[]).find(s=>s.rid==v.rid)||null;if(o.retro)x={sales:v.xs||0,title:v.single};else if(!x){const l=(S.singles||[]).at(-1);x={sales:v.xs||(l&&l.sales)||0,title:v.single||(S.pj&&S.pj.title)||''}}
 v.st='published';v.pub=S.day;if(!o.retro){v.single=v.single||(S.pj&&S.pj.title)||'';v.track=v.track||(S.pj&&S.pj.mainId==o.id?'title':'coupling');if(v.srel==null)v.pre=1;o.videoPub={kind:'mv',day:S.day};const s=(S.singles||[]).find(z=>z.rid==v.rid&&v.rid!=null);if(s){s.videos=s.videos||[];if(!s.videos.some(z=>z.song==o.id))s.videos.push({song:o.id,title:o.title,kind:'mv',day:S.day})}}
 v.v=0;v.dh=[];v.ev=[];v.bz=0;v.carry=0;v.lastDay=null;mvInit(o,x);
 // an MV long after the song brings listeners back to it (Request Hour song awareness; weekly views continue it)
 try{const id=o.retro?o.src:o.id;if(!v.pre&&typeof rhsByKey=='function'){const s=rhsByKey(rhsKeyOf(gsAg(),id),id);if(s&&s.aw!=null&&S.day-(o.relDay??S.day)>14)s.aw=+Math.min(100,s.aw+2+3*Math.min(2,v.rec||1)).toFixed(2)}}catch(e){}
 toast(MVP_T(`Music Video released: "${o.title}"${o.retro?` (${mvpVer(o)})`:''} · ${v.v.toLocaleString()} first-day views.`,`ปล่อย MV แล้ว: "${o.title}"${o.retro?` (${mvpVer(o)})`:''} · วันแรก ${v.v.toLocaleString()} วิว`))}
// ---- first-day interest: group, song, creative fit, timing — not the budget -------------------------------------------------------------
mvInit=function(o,x){const v=o.mv,ids=v.film&&v.film.mem?v.film.mem:mvSen(o).map(m=>m.id),P=ids.map(get).filter(Boolean),act=S.members.filter(isAct),av=(L,k)=>L.length?L.reduce((a,m)=>a+(m[k]||0),0)/L.length:0;
 const gp=av(act,'pop'),gb=av(act,'buzz'),sp=av(P,'pop'),cen=(v.film&&v.film.cen.length?v.film.cen:o.centers||[]).map(get).filter(Boolean),cp=cen.length?av(cen,'pop'):sp,song=Math.log10(1+((x&&x.sales)||0)),St=mvStory(v.story),fac=[];
 const fit=v.n2?mvpFit(o,v):{q:1,r:[]};fac.push(...fit.r);let tm=1;const T=(n,th,a)=>{tm+=a;fac.push([MVP_T(n,th),a])};
 const near=mvEvery().filter(z=>z!==o&&z.mv&&z.mv.st=='published'&&S.day-z.mv.pub>=0&&S.day-z.mv.pub<=3&&!(v.rid!=null&&z.mv.rid==v.rid&&z.mv.pub==S.day)).length;if(near)T('Released close to another MV','ปล่อยใกล้กับ MV อื่น',-Math.min(.24,near*.12));
 if(v.ann!=null&&S.day-v.ann>=7)T('Announced at least a week ahead','ประกาศล่วงหน้าอย่างน้อยหนึ่งสัปดาห์',.05);const dow=dayDate(S.day).getDay();if(dow==5||dow==6||dow==0)T('Weekend release','ปล่อยช่วงสุดสัปดาห์',.03);if(v.pre)T('Anticipation before the release','กระแสรอคอยก่อนวันวางแผง',.04);
 if(o.retro){const age=S.day-(o.relDay??S.day);if(o.retro=='orig')T('Nostalgia for the original lineup','คิดถึงไลน์อัปดั้งเดิม',Math.min(.2,age/2500));else T('A known song with new faces','เพลงที่คุ้นเคยกับหน้าใหม่',.05)}
 const ap=MV_STY[v.style].ap*(St.cx?1+.02*St.cx:1)*(v.track=='title'?1:.55)*(o.retro?.85:1);v.fac=fac;v.q=fit.q;
 v.rec=+Math.exp(mvRandN()*.45).toFixed(3);v.tau=+(5+5*Math.min(2.5,v.rec)).toFixed(2);v.i0=Math.round((1500+Math.sqrt(Math.max(0,S.fans))*55+gp*90+gb*70+song*900+sp*60+cp*45)*1.15*ap*fit.q*tm*v.rec);v.lt=+(.02+.03*Math.min(2,v.rec)).toFixed(3);
 mvAddDay(o,true);const B=Math.max(1,Math.round(1+2*Math.min(2.5,v.rec)));P.forEach(m=>{m.buzz=cl(m.buzz+B+(cen.includes(m)?1:0));m.pop=popOf(m)});v.bz+=B};
// members on an MV trip (overnight filming) are not in Tokyo: no theater show, roadshow or other booking on those days
function mvpAwayEv(mid,days){const r=[];try{mvEvery().forEach(o=>{const v=o.mv,T=v&&v.tl&&mvpTrip(v);if(!T||!T.away||!['confirmed','filming'].includes(v.st)||!days.some(d=>d>=v.tl.film&&d<=v.tl.end))return;if((v.film?v.film.mem:mvSen(o).map(m=>m.id)).includes(+mid))r.push({id:'mvp:'+o.id,type:'mv',title:MVP_T(`MV trip — ${o.title}`,`ทริปถ่าย MV — ${o.title}`),day:v.tl.film})})}catch(e){}return r}
{const f=thSlotBusy;thSlotBusy=function(mid,x){return f.apply(this,arguments)||(mvpAwayEv(mid,[x.day]).length?'MV filming trip':'')}}
// ---- release date -----------------------------------------------------------------------------------------------------------------------------
function mvpRelSet(id,m,val){const o=mvSg(id);if(!o)return;const v=mvOf(o);if(v.st=='published')return toast(MVP_T('This MV is already released.','MV นี้ปล่อยไปแล้ว'),'err');const b=mvpBase(o),min=mvpReady(o);let r={m};
 if(m=='off'){r.off=Math.round(+val||0);if((b??S.day)+r.off<min&&r.off<0)return toast(MVP_T(`Production finishes ${mvpJd(min)} at the earliest, so the MV cannot be released before that day.`,`งานผลิตเสร็จเร็วสุด ${mvpJd(min)} จึงปล่อยก่อนวันนั้นไม่ได้`),'err')}
 if(m=='day'){const d=typeof val=='number'?val:dateDay(new Date(val+'T00:00:00'));if(!(d>=min))return toast(MVP_T(`Choose ${mvpJd(min)} or later: production has to be finished first.`,`เลือกวันที่ ${mvpJd(min)} เป็นต้นไป เพราะต้องผลิตเสร็จก่อน`),'err');r.day=d}
 v.rel=r;v.ann=S.day;toast(MVP_T(`MV release: ${mvpJd(mvpDue(o))}.`,`กำหนดปล่อย MV: ${mvpJd(mvpDue(o))}`));render()}
const mvpIso=d=>{const t=dayDate(d);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`};
function mvpRelHtml(o){const v=mvOf(o),r=v.rel||{m:o.retro?'ready':'same'},b=mvpBase(o),min=mvpReady(o),due=mvpDue(o),pub=v.st=='published',late=mvpRelDay(o)<min;if(pub)return`<p>${MVP_T('Released','ปล่อยเมื่อ')} <b>${mvpJd(v.pub)}</b></p>`;
 const ch=(on,act,t)=>`<button class="cvchip ${on?'on':''}" onclick="${act}">${t}</button>`,id=o.id;
 return`<div class="cvchips">${o.retro?ch(r.m=='ready',`mvpRelSet('${id}','ready')`,MVP_T('As soon as it is finished','ปล่อยทันทีที่เสร็จ')):[[0,'Same day as the single','วันเดียวกับซิงเกิล'],[-3,'3 days before','ก่อน 3 วัน'],[7,'1 week after','หลัง 1 สัปดาห์'],[30,'1 month after','หลัง 1 เดือน'],[90,'3 months after','หลัง 3 เดือน']].map(([n,e,t])=>ch(n==0?r.m=='same':r.m=='off'&&r.off==n,n==0?`mvpRelSet('${id}','same')`:`mvpRelSet('${id}','off',${n})`,MVP_T(e,t))).join('')}</div>
 <div class="row"><label class="st">${MVP_T('Or choose a date','หรือเลือกวันเอง')} <input type="date" min="${mvpIso(min)}" value="${mvpIso(due)}" onchange="if(this.value)mvpRelSet('${id}','day',this.value)"></label></div>
 <div class="mvpfacts"><span>${MVP_T('Release','วันปล่อย MV')}<b>${mvpJd(due)}</b></span><span>${MVP_T('Countdown','เหลืออีก')}<b>${Math.max(0,due-S.day)} ${MVP_T('day(s)','วัน')}</b></span><span>${MVP_T('Finished from','ผลิตเสร็จ')}<b>${mvpJd(min)}</b></span>${b!=null?`<span>${MVP_T('Single / album','ซิงเกิล / อัลบั้ม')}<b>${mvpJd(b)}</b></span>`:''}</div>
 ${late?`<p class="thwarn">${MVP_T('Production finishes after the chosen day, so the MV will be released when it is ready. The single is not delayed.','งานผลิตเสร็จหลังวันที่เลือก MV จะปล่อยเมื่อเสร็จ และซิงเกิลไม่เลื่อนตาม')}</p>`:''}`}
// ---- video type of a song (MV · Dance Performance Video · PV · none) ---------------------------------------------------------------------------
function mvpVid(id,k){const o=S.songs[id];if(!o||!mvGuard(o))return;const v=mvOf(o);if(k=='mv')return mvToggle(id,true);const go=()=>{v.on=false;o.video=k;render()};if(v.on&&v.paid)return ask(MVP_T(`Cancel the Music Video for "${o.title}"? The confirmed budget (${yen(v.paid)}) is refunded.`,`ยกเลิก MV เพลง "${o.title}"? คืนงบที่ยืนยันไว้ ${yen(v.paid)}`),()=>{mvRefund(o,v.paid,'MV cancelled');v.st='plan';go()},MVP_T('Cancel MV','ยกเลิก MV'));go()}
// ---- retrospective productions --------------------------------------------------------------------------------------------------------------------
const mvpVer=o=>o.retro=='orig'?MVP_T('Original Version','เวอร์ชันดั้งเดิม'):MVP_T('New Version','เวอร์ชันใหม่');
const mvpRmv=()=>{if(!S.rmv||typeof S.rmv!='object')S.rmv={};return S.rmv};
const mvpPersonAny=id=>get(id)||((S.alumni||[]).find(a=>a.id==id))||null;
// released songs of this group with the release they first appeared on
function mvpReleased(){const out=new Map(),add=(id,x,alb)=>{const o=S.songs[id];if(!o||out.has(id))return;out.set(id,{o,x,day:x.relDay??x.day??o.relDay??0,rel:x.title,alb:alb?1:0,main:x.mainId==id})};
 [...(S.singles||[]).map(x=>[x,0]),...(S.albums||[]).map(x=>[x,1])].sort((a,b)=>(a[0].relDay??a[0].day??0)-(b[0].relDay??b[0].day??0)).forEach(([x,a])=>{[x.mainId,...(x.coup||[]),...((x.tracks||[]).map(t=>t&&t.id||t)),...((x.types||[]).flatMap(t=>t.songs||[]))].filter(Boolean).forEach(id=>add(id,x,a))});return[...out.values()]}
const mvpHasMv=o=>{const v=o.mv;return!!((v&&(v.st=='published'||(v.on&&v.st!='plan')))||(o.videoPub&&o.videoPub.kind=='mv'))};
const mvpRetroOf=(src,k)=>Object.values(mvpRmv()).find(r=>r.src==src&&r.retro==k);
function mvpElig(){return mvpReleased().filter(z=>!mvpHasMv(z.o)&&!mvpInPj(z.o))}
const mvpOrigIds=o=>{const a=((o.fm&&o.fm.sl)||[]).map(s=>s.m).filter(Boolean);return a.length?a:(o.slots||[]).filter(Boolean)};
const mvpCan=m=>m&&isAct(m);
function mvpFm(ids,cen){const n=ids.length,C=ids.filter(i=>cen.includes(i)),R=ids.filter(i=>!cen.includes(i)),ord=[...C,...R],rows=n<=7?1:n<=16?2:n<=30?3:4,per=Math.ceil(n/rows);return{size:n,nc:C.length,saved:true,sl:ord.map((m,i)=>({m,r:Math.floor(i/per),n:i%per,c:cen.includes(m)?1:0}))}}
function mvpRetroNew(src,kind){const z=mvpElig().find(x=>x.o.id==src);if(!z)return toast(MVP_T('Only released songs without a Music Video can be used.','ใช้ได้เฉพาะเพลงที่ปล่อยแล้วและยังไม่มี MV'),'err');const s=z.o,old=mvpRetroOf(src,kind);if(old)return mvpGo(old.id);
 const all=mvpOrigIds(s),ids=kind=='orig'?all.filter(id=>mvpCan(get(id))):[];if(kind=='orig'&&!ids.length)return toast(MVP_T('No member of the original lineup is active any more. Choose the New Version.','ไม่มีสมาชิกไลน์อัปดั้งเดิมเหลืออยู่แล้ว เลือกเวอร์ชันใหม่แทน'),'err');
 const cl0=x=>x==null?x:JSON.parse(JSON.stringify(x)),id='rv'+(++S.sid),cen=(s.centers||[]).filter(i=>ids.includes(i));const o={id,retro:kind,src,title:s.title,genre:s.genre,concept:s.concept,centers:cen,slots:ids.slice(),lineup:all.slice(),fm:null,cid:s.cid,coh:s.coh,cdz:cl0(s.cdz),hz:cl0(s.hz),pref:cl0(s.pref),relDay:z.day,video:'mv',born:S.day};
 o.fm=kind=='orig'&&s.fm&&s.fm.sl?{...cl0(s.fm),sl:cl0(s.fm.sl).filter(q=>ids.includes(q.m))}:mvpFm(ids,cen);if(!o.fm.sl.length)o.fm=mvpFm(ids,cen);mvpRmv()[id]=o;const v=mvOf(o);v.on=true;v.track=z.main?'title':'coupling';v.single=z.rel;v.alb=z.alb;v.xs=z.x.sales||0;v.rel={m:'ready'};mv2Fix(v);if(!v.scenes)v.scenes=[{id:'x_dancestudio',tod:'afternoon',wx:'sunny',lt:'std',pu:'opening'}];mvxSync(v);mvpGo(id)}
function mvpGo(id){ui.mvs=id;ui.mvt=ui.mvt||'style';ui.mvxi=0;ui.mvxLib=0;view='mvplan';render();try{window.scrollTo(0,0)}catch(e){}}
function mvpRetroErr(o){const r=[],v=mvOf(o),M=mvSen(o);if(!M.length)r.push(MVP_T(`"${o.title}" MV: choose the members first.`,`MV "${o.title}": เลือกสมาชิกก่อน`));if(!(o.centers||[]).some(id=>M.some(m=>m.id==id)))r.push(MVP_T(`"${o.title}" MV: choose at least one Center.`,`MV "${o.title}": เลือกเซ็นเตอร์อย่างน้อยหนึ่งคน`));if(v.style=='story'&&mvScOf(v.sc)==null)r.push(MVP_T(`"${o.title}" MV: choose a Story Concept.`,`MV "${o.title}": เลือกคอนเซปต์สตอรี่`));const s=S.songs[o.src];if(s&&mvpHasMv(s))r.push(MVP_T('This song already has a Music Video.','เพลงนี้มี MV แล้ว'));return r}
{const f=mvSen;mvSen=o=>{const M=f(o);return o&&o.retro&&!(o.mv&&o.mv.film)?M.filter(mvpCan):M}}
function mvpRetroEdit(fn){const o=mvSg(ui.mvs);if(!o||!o.retro)return;const v=mvOf(o);if(v.st!='plan')return toast(MVP_T('The budget is confirmed. Press “Revise plan” to change it.','ยืนยันงบแล้ว กด “แก้ไขแผน” ก่อนเปลี่ยน'),'err');fn(o);o.centers=(o.centers||[]).filter(i=>o.slots.includes(i));if(o.retro=='new')o.fm=mvpFm(o.slots,o.centers);else(o.fm.sl||[]).forEach(q=>q.c=o.centers.includes(q.m)?1:0);render()}
function mvpRetroMem(id){mvpRetroEdit(o=>{if(o.retro!='new')return;const i=o.slots.indexOf(id);if(i>=0)o.slots.splice(i,1);else if(mvpCan(get(id)))o.slots.push(id)})}
function mvpRetroCen(id){mvpRetroEdit(o=>{const i=o.centers.indexOf(id);if(i>=0)o.centers.splice(i,1);else{if(o.centers.length>=4)return toast(MVP_T('Up to 4 Centers.','เซ็นเตอร์ได้สูงสุด 4 คน'),'err');o.centers.push(id)}})}
function mvpRetroAuto(n){mvpRetroEdit(o=>{if(o.retro!='new')return;const M=gsJoinMem(gsAg()).filter(mvpCan).sort((a,b)=>b.pop-a.pop);o.slots=(n=='all'?M:M.slice(0,+n)).map(m=>m.id);if(!o.centers.some(i=>o.slots.includes(i)))o.centers=o.slots.slice(0,1)})}
function mvpRetroDel(id){const o=mvpRmv()[id];if(!o)return;const v=mvOf(o);if(['filming','ready','published'].includes(v.st))return toast(MVP_T('Filming has started: this production cannot be cancelled.','เริ่มถ่ายทำแล้ว ยกเลิกไม่ได้'),'err');ask(MVP_T(`Cancel this retrospective MV of "${o.title}"?${v.paid?` ${yen(v.paid)} is refunded.`:''}`,`ยกเลิก MV ย้อนหลังเพลง "${o.title}"?${v.paid?` คืนเงิน ${yen(v.paid)}`:''}`),()=>{if(v.paid)mvRefund(o,v.paid,'MV cancelled');mvpUnres(o);delete S.rmv[id];if(ui.mvs==id){ui.mvs=null;view='mvdept'}render()},MVP_T('Cancel production','ยกเลิกงานผลิต'))}
// member reservations of the filming days (shared schedule of all groups)
function mvpUnres(o){try{const R=gsSched();R.res=R.res.filter(r=>r.act!='rmv:'+o.id)}catch(e){}}
function mvpRes(o){try{const R=gsSched(),v=o.mv,T=mvpTrip(v),t=T&&T.away?[0,1440]:gsMvT(o);mvpUnres(o);for(let d=v.tl.film;d<=v.tl.end;d++)mvSen(o).forEach(m=>R.res.push({id:'R'+(++R.seq),mid:m.id,gid:gsAg(),act:'rmv:'+o.id,type:'mv',label:`MV filming — ${o.title}`,day:d,s:t[0],e:t[1],st:'ok'}))}catch(e){console.error(e)}}
{const f=mvConfirm;mvConfirm=function(id){const o=mvSg(id),was=o&&o.mv&&o.mv.st;if(o)mvOf(o).n2=1;if(o&&o.retro&&was=='plan'){const v=mvOf(o),c=mvCost(o),ids=mvSen(o).map(m=>m.id);let d=S.day+c.trip.start,ok=0;const t=c.trip.away?[0,1440]:gsMvT(o);
   for(let k=0;k<30&&!ok;k++,d++){ok=mvEvery().some(z=>z!==o&&z.mv&&z.mv.tl&&['confirmed','filming'].includes(z.mv.st)&&z.mv.tl.film<=d+c.trip.total-1&&z.mv.tl.end>=d&&mvSen(z).some(m=>ids.includes(m.id)))?0:1;for(let q=0;q<c.trip.total&&ok;q++)try{if((S.groups||[]).length>1&&gsConf(ids,d+q,t[0],t[1],gsAg()).length)ok=0}catch(e){}if(ok)break}v.fd=ok?d:null;if(!ok)toast(MVP_T('No common free days were found within a month; filming follows the normal plan.','หาวันว่างตรงกันภายในหนึ่งเดือนไม่ได้ จึงถ่ายทำตามแผนปกติ'),'err')}
  const r=f.apply(this,arguments);if(o&&o.retro&&was=='plan'&&o.mv.st=='confirmed'){const v=o.mv;v.tl=mvpMakeTl(v,S.day);if(v.ann==null&&v.rel&&v.rel.m=='day')v.ann=S.day;mvpRes(o);render()}return r}}
{const f=mvRevise;mvRevise=function(id){const o=mvSg(id);const r=f.apply(this,arguments);if(o&&o.mv&&o.mv.st=='plan'){delete o.mv.tl;if(o.retro)mvpUnres(o)}return r}}
function mvpRetroViews(gid,id){try{const R=gsCtx(gid,'rmv');return R?Object.values(R).reduce((a,o)=>a+(o.src==id&&o.mv&&o.mv.st=='published'?o.mv.v||0:0),0):0}catch(e){return 0}}
// ---- calendar ----------------------------------------------------------------------------------------------------------------------------------------
function mvpEvents(){const E=[];mvEvery().forEach(o=>{const v=o.mv;if(!v||(!v.on&&!o.retro)||v.st=='plan'&&!mvpInPj(o))return;const t=`${o.title}${o.retro?' · '+mvpVer(o):''}`;
  if(v.tl&&v.st!='published'){E.push({d:v.tl.film,k:'film',t,o,e:v.tl.end});E.push({d:v.tl.ready,k:'ready',t,o})}if(v.st=='published')E.push({d:v.pub,k:'pub',t,o});else if(v.st!='plan')E.push({d:mvpDue(o),k:'rel',t,o})});return E.sort((a,b)=>a.d-b.d)}
const MVP_EV={film:['MV filming','ถ่ายทำ MV'],ready:['MV finished','MV ผลิตเสร็จ'],rel:['MV release','ปล่อย MV'],pub:['MV released','ปล่อย MV แล้ว']};
{const f=calHtml;calHtml=function(){let add=[];try{add=mvpEvents().filter(e=>e.d>=S.day-31).map((e,i)=>({id:'mvp'+i,type:'mvp',day:e.d,title:`${MVP_T(...MVP_EV[e.k])} — ${e.t}${e.k=='film'&&e.e>e.d?` (${e.e-e.d+1} ${MVP_T('days','วัน')})`:''}`,done:e.d<S.day}))}catch(e){console.error(e)}if(!add.length)return f.apply(this,arguments);const c0=S.cal;S.cal=[...(S.cal||[]),...add];try{return f.apply(this,arguments)}finally{S.cal=c0}}}
// ---- saves ----------------------------------------------------------------------------------------------------------------------------------------------
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S.rmv!=null&&typeof S.rmv!='object')S.rmv={};mvEvery().forEach(o=>{const v=o.mv;if(v&&v.on&&!o.retro&&v.st!='plan'&&v.st!='published'&&!v.tl&&S.pj&&S.pj.status=='producing'&&mvpInPj(o))v.tl=mvpMakeTl(v,S.pj.startDay??S.day)})}catch(e){console.error(e)}return r}}
