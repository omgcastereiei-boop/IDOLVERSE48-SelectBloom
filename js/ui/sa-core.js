// =====================================================================================
//  Single & Senbatsu Announcement — rules, schedule, production lock, results
// -------------------------------------------------------------------------------------
//  Senbatsu and Center are no longer announced when production starts. The producer chooses the members as before,
//  books an announcement (an event of the group where EVERY active member takes part, or a special announcement event)
//  and the choice is announced on that day. Costumes, MV, sales, covers and the start of production unlock afterwards.
//  · State lives on the project itself: S.pj.sa {st:'sched'|'done', day, fmt:'vtr'|'pro', ev:{k,id,n,ven,env}, mem, …}.
//    After the announcement it also holds the running order (songs[].seq) and every member's reaction (re). No second
//    member or Senbatsu list: lineups are read from the songs, reactions come from wlReact() (wellness.js / sen-react*.js).
//  · saCommit() is the only place that announces; it runs once per single (the project id of the single is fixed there,
//    so Senbatsu history, reactions and fan effects can never be counted a second time when production starts).
//  · Not asked for: albums, special releases, units / solo artists, singles whose lineup was already announced on stage
//    (General Election result single, Janken single). Old saves: a single whose production work had begun keeps going.
// =====================================================================================
const SA_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en,SA_COST=300000;
const saShuf=L=>{const A=L.slice();for(let i=A.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[A[i],A[j]]=[A[j],A[i]]}return A};
const saDate=d=>typeof jmpFmt=='function'?jmpFmt(d):jd(d);
function saNeed(p){return !!(p&&p.status=='draft'&&!p.srx&&!p.geNext&&!p.jk&&!plAlb(p)&&!(typeof uCur=='function'&&uCur()))}
const saDone=p=>!!(p&&p.sa&&p.sa.st=='done'),saLocked=p=>saNeed(p)&&!saDone(p),saSched=p=>p&&p.sa&&p.sa.st=='sched'?p.sa:null;
const saSongs=p=>plTracks(p).map(i=>S.songs[i]).filter(o=>o&&!plReused(p,o));
// what still has to be decided before the announcement can be booked / held
function saErrs(p){const r=[];if(!p)return r;if(!String(p.title||(S.songs[p.mainId]||{}).title||'').trim())r.push(SA_T('Enter the title of the single.','ตั้งชื่อซิงเกิลก่อน'));
 saSongs(p).forEach(o=>{const t=String(o.title||'').trim();if(!t){r.push(SA_T('A song has no title yet.','มีเพลงที่ยังไม่ได้ตั้งชื่อ'));return}if(fmCheck(o).length||!o.fm.saved)r.push(SA_T(`“${t}”: choose the members and Center, then save the lineup.`,`“${t}”: เลือกสมาชิกและเซ็นเตอร์ แล้วกดบันทึก`))});return r}
// ---- who has to be there ------------------------------------------------------------------------------------------------
function saActive(gid,day){day=day??S.day;const ok=m=>{if(wlAway(m)||(m.grad&&m.grad.target!=null&&m.grad.target<day))return false;try{const W=blBusyWin(m.id);if(W&&day>=W[0]&&day<=W[1])return false}catch(e){}return true};
 const A=gsMem(gid),L=A.filter(m=>isAct(m)&&ok(m));return L.length?L:A.filter(m=>isPlay(m)&&ok(m))}
const saThEnv=(K,x)=>{const e={t:'th',g:K.gid};try{const s=thStageFor(thOf(K.key),x),i=s&&(s.items||[]).find(z=>z.k=='song'&&S.songs[z.song]);if(s)e.st=s.name;if(i)e.sg=i.song}catch(z){}return e};
const saThNm=(K,x)=>{let s=null;try{s=thStageFor(thOf(K.key),x)}catch(e){}return`${SA_T('Theater','เธียเตอร์')} ${K.label}${s&&s.name?` “${s.name}”`:''}${x.sl!=null&&TH_SLOT[x.sl]?` (${tnvTr(TH_SLOT[x.sl])})`:''}`};
// events of the group. back: also events of today and before (to look up a booked one again)
function saEvents(gid,back){const L=[],D0=back?S.day-3:S.day+1,add=(k,id,n,day,ven,ids,ty,env)=>{if(day>=D0)L.push({k,id,n,day,ven:ven||'',ids:(ids||[]).map(Number),ty,env})},go=fn=>{try{fn()}catch(e){console.error('announcement events',e)}};
 go(()=>(gsCtx(gid,'cal')||[]).forEach(e=>{if(e.type=='handshake')evDays(e).forEach(d=>{if(d!=null)add('cal',e.id,e.title,d,e.venue||(e.fmt=='two'?SA_T('2-Shot event hall','ฮอลล์งาน 2-Shot'):SA_T('Handshake event hall','ฮอลล์งานจับมือ')),e.members,e.fmt=='two'?'two':'hs',{t:'hs',two:e.fmt=='two'?1:0})});
  else if(e.type=='road'){const l=(typeof RSL!='undefined'&&RSL[e.loc])||{};evDays(e).forEach(d=>add('cal',e.id,e.title,d,l.venue||e.venue||l.n||'',e.members,'road',{t:'road',loc:l.n||e.loc||'',vt:l.vt||e.vt||''}))}}));
 go(()=>ccS().list.forEach(C=>{if(C.host!=gid||!['conf','sales','live','done'].includes(C.status))return;const V=ccV(C.vid)||{};ccSched(C).perfDays.forEach(d=>add('cc',C.id,C.name,d,V.n,C.parts,'cc',{t:'cc',vid:C.vid}))}));
 go(()=>((S.mat&&S.mat.list)||[]).forEach(T=>{if(T.gid!=gid||!(matLive(T)||T.st=='done'))return;const v=matV(T.vid)||{},h=matHall(T);for(let i=0;i<T.days;i++)add('mat',T.id,T.name,T.start+i,T.vn||[v.n||v.en||'',h&&(h.n||h.en)].filter(Boolean).join(' '),T.parts,'mat',{t:'mat',id:T.id})}));
 go(()=>((S.xe&&S.xe.list)||[]).forEach(r=>{if(r.status!='accepted'&&r.status!='done')return;add('xe',r.id,r.name,r.day,r.venue||r.loc,r.sel,'xe',{t:'xs',k:r.art&&r.art.scene,c:r.art&&r.art.ch})}));
 go(()=>thKeysAll().filter(K=>K.gid==gid).forEach(K=>thShowsOf(K.key).forEach(x=>{if((x.st!='sched'&&!back)||x.st=='cancel'||x.day<D0||x.day>S.day+70)return;add('th',x.id,saThNm(K,x),x.day,`${(grp(gid)||{}).name||''} ${SA_T('Theater','เธียเตอร์')}`,x.st=='sched'?thPlanned(x):(x.used||[]),'th',saThEnv(K,x))})));
 return L.sort((a,b)=>a.day-b.day)}
// Members outside the event's line-up come along for the announcement. Only somebody with other work at that very time stays
// away (off): she hears it afterwards. miss: members of the single who are away, which is the only thing that blocks an event.
function saAttend(e,gid,p){const A=saActive(gid,e.day),s=new Set(e.ids),I=new Set(saInSingle(p||gsCtx(gid,'pj'))),C=i=>{const M=SA_CM||new Map(),k=i+'|'+e.day;let L=M.get(k);if(!L)M.set(k,L=gsCommits(i,e.day,e.day).filter(c=>c.src!='sa'));return L};
 let w=null;for(const i of e.ids){w=C(i).find(c=>String(c.id)==String(e.id));if(w)break}const a=w?w.s:600,b=w?w.e:1260,off=A.filter(m=>!s.has(m.id)&&C(m.id).some(c=>String(c.id)!=String(e.id)&&c.s<b&&a<c.e));
 return{all:A.length,off,come:A.filter(m=>!s.has(m.id)).length-off.length,miss:off.filter(m=>I.has(m.id))}}
let SA_CM=null;
function saChoices(gid){SA_CM=new Map();try{const p=gsCtx(gid,'pj');return saEvents(gid).map(e=>({...e,at:saAttend(e,gid,p)}))}finally{SA_CM=null}}
// ---- a sister group at an event of the Main Group ---------------------------------------------------------------------------
//  Allowed when every member of the single (title track and coupling songs) takes part in that event; the other members of the
//  sister group need not be there. The booking keeps the host (ev.hg) and who takes part in the event (hid).
const saInSingle=p=>[...new Set(saSongs(p).flatMap(o=>((o.fm&&o.fm.sl)||[]).map(x=>x.m)).filter(i=>i&&get(i)))];
const saHostOf=gid=>{const M=gsMain();return M&&!M.dis&&M.id!=gid?M:null};
function saHostEvents(gid,back){const M=saHostOf(gid);if(!M)return[];const mine=e=>{if(e.k!='xe')return true;const r=((S.xe&&S.xe.list)||[]).find(z=>String(z.id)==String(e.id));return !!r&&[...(r.gr||[]),...(r.req||[])].some(z=>z&&z.gid==M.id)};return gsWith(M.id,()=>saEvents(M.id,back)).filter(mine)}
function saHostChoices(gid,p){const I=saInSingle(p);return saHostEvents(gid).map(e=>{const s=new Set(e.ids);return{...e,hg:gid,at:{all:I.length,miss:I.filter(i=>!s.has(i)).map(get)}}}).filter(e=>!e.at.miss.length||e.k!='th')}
// members of the single who are not at the booked Main Group event (the lineup may still change after the booking)
const saHostMiss=p=>{const a=saSched(p);if(!a||!a.ev.hg)return[];const s=new Set(a.hid||[]);return saInSingle(p).filter(i=>!s.has(i)).map(get)};
const saHostMsg=L=>SA_T(`${L[0].name}${L.length>1?` (+${L.length-1})`:''} of this single is not at the booked event.`,`${L[0].name}${L.length>1?` และอีก ${L.length-1} คน`:''} อยู่ในซิงเกิลนี้ แต่ไม่ได้ไปงานที่จองไว้`);
// ---- special announcement event (17:00–19:00 in the group's own theater) --------------------------------------------------
const SA_S=1020,SA_E=1140;
function saBusyWho(gid,day){return saActive(gid,day).filter(m=>gsCommits(m.id,day,day).some(c=>c.src!='sa'&&c.type!='bloom'&&c.s<SA_E&&SA_S<c.e))}
function saFreeDays(gid,n){const R=[];for(let d=S.day+1;d<=S.day+90&&R.length<n;d++)if(!saBusyWho(gid,d).length)R.push(d);return R}
const saOwnEv=gid=>({k:'sp',id:'sp'+gid,n:SA_T('Senbatsu Announcement Event','งานประกาศเซ็มบัตสึ'),ven:`${(grp(gid)||{}).name||''} ${SA_T('Theater','เธียเตอร์')}`,env:{t:'sp'}});
// rehearsal room: the group's own room, free of charge, on any day the producer likes (today included)
const saRoomEv=gid=>({k:'pr',id:'pr'+gid,n:SA_T('Senbatsu Announcement','ประกาศเซ็มบัตสึ'),ven:`${SA_T('Rehearsal Room','ห้องซ้อม')} ${(grp(gid)||{}).name||''}`,env:{t:'pr'}});
{const f=gsCommits;gsCommits=function(mid,from,to){const L=f.apply(this,arguments);try{for(const g of S.groups||[]){const p=gsCtx(g.id,'pj'),a=saSched(p);if(!a||a.ev.k!='sp')continue;const x=from??S.day,y=to??(S.day+400);if(a.day<x||a.day>y||!(a.mem||[]).includes(+mid))continue;L.push({src:'sa',id:'sa'+g.id,gid:g.id,type:'announcement',label:SA_T('Senbatsu announcement','ประกาศเซ็มบัตสึ'),day:a.day,s:SA_S,e:SA_E})}}catch(e){}return L}}
// ---- booking ---------------------------------------------------------------------------------------------------------------
function saBook(k,id,day,fmt){const p=S.pj,gid=gsAg();if(!saNeed(p))return toast(SA_T('This release does not need an announcement.','ผลงานนี้ไม่ต้องประกาศ'),'err');if(saDone(p))return toast(SA_T('This single was already announced.','ซิงเกิลนี้ประกาศไปแล้ว'),'err');
 const er=saErrs(p);if(er.length)return toast(er[0],'err');fmt=fmt=='pro'?'pro':'vtr';day=+day;if(!(day>S.day||(k=='pr'&&day==S.day)))return toast(SA_T('Choose a future date.','เลือกวันหลังจากวันนี้'),'err');let ev,hid=null;
 if(k=='pr')ev=saRoomEv(gid);else if(k=='sp'){const B=saBusyWho(gid,day);if(B.length)return toast(SA_T(`${B[0].name} has another activity at that time${B.length>1?` (+${B.length-1})`:''}.`,`${B[0].name} ติดงานอื่นในเวลานั้น${B.length>1?` (และอีก ${B.length-1} คน)`:''}`),'err');ev=saOwnEv(gid)}
 else{const F=z=>z.k==k&&String(z.id)==String(id)&&z.day==day,e=saEvents(gid).find(F),hx=!e||saAttend(e,gid).miss.length?saHostChoices(gid,p).find(F):null;
  if(hx){if(hx.at.miss.length||!hx.at.all)return toast(SA_T(`Every member of the single must take part: ${hx.at.miss.length} cannot.`,`สมาชิกในซิงเกิลต้องอยู่ครบทุกคน แต่มี ${hx.at.miss.length} คนที่ไม่ได้ไปงานนี้`),'err');ev={k:hx.k,id:hx.id,n:hx.n,ven:hx.ven,env:hx.env,hg:saHostOf(gid).id};hid=hx.ids.slice()}
  else{if(!e)return toast(SA_T('That event is no longer available.','งานนี้เลือกไม่ได้แล้ว'),'err');const a=saAttend(e,gid);if(a.miss.length)return toast(SA_T(`${a.miss[0].name} of this single has other work at that time${a.miss.length>1?` (+${a.miss.length-1})`:''}.`,`${a.miss[0].name} ในซิงเกิลนี้ติดงานอื่นในเวลานั้น${a.miss.length>1?` (และอีก ${a.miss.length-1} คน)`:''}`),'err');ev={k:e.k,id:e.id,n:e.n,ven:e.ven,env:e.env};if(a.off.length){const o=new Set(a.off.map(m=>m.id));hid=saActive(gid,day).map(m=>m.id).filter(i=>!o.has(i))}}}
 const old=saSched(p),fee=ev.k=='sp'?SA_COST:0,was=old&&old.fee||0;if(fee>was){if(!spend(fee-was,'Senbatsu announcement event'))return}else if(was>fee)earn(was-fee,'Senbatsu announcement event cancelled');
 p.sa={v:1,st:'sched',day,fmt,ev,fee,mem:saActive(gid,day).map(m=>m.id).filter(i=>!hid||hid.includes(i)),made:S.day};if(hid)p.sa.hid=hid;ui.saE=null;if(day==S.day)ui.saSeen=null;toast(SA_T(`Announcement booked for ${saDate(day)}.`,`จองวันประกาศแล้ว ${saDate(day)}`));render()}
function saDrop(p,why){const a=saSched(p);if(!a)return;if(a.fee)earn(a.fee,'Senbatsu announcement event cancelled');p.sa=why?{st:'none',miss:{day:a.day,why}}:null;if(!p.sa)delete p.sa}
function saCancel(){const p=S.pj;if(!saSched(p))return;ask(SA_T('Cancel the booked announcement? The lineup is kept, and you can choose another date.','ยกเลิกวันประกาศที่จองไว้? รายชื่อยังอยู่ครบ เลือกวันใหม่ได้'),()=>{saDrop(p);render()},SA_T('Cancel the booking','ยกเลิกการจอง'))}
// ---- every day: follow the event (moved, cancelled, somebody drops out); hold the announcement --------------------------------
const saEach=fn=>(S.groups||[]).forEach(g=>{if(!g||g.dis)return;const p=gsCtx(g.id,'pj');if(p&&p.sa)gsWith(g.id,()=>{try{fn(S.pj,g)}catch(e){console.error('announcement',e)}})});
const saReady=p=>{const a=saSched(p);return !!a&&a.day==S.day&&saNeed(p)&&!saErrs(p).length&&!saHostMiss(p).length};
function saTick(){saEach((p,g)=>{const a=saSched(p);if(!a)return;if(!saNeed(p))return saDrop(p);const say=(en,th)=>toast(`${g.name}: ${SA_T(en,th)}`,'err');
 // played past the day (several days at once): the announcement was held as booked
 if(S.day>a.day){const hm=saHostMiss(p);if(hm.length){saDrop(p,'miss');say(`The announcement was not held: ${saHostMsg(hm)}`,`ไม่ได้ประกาศตามนัด: ${saHostMsg(hm)}`)}else if(!saErrs(p).length){saCommit(p,a.day);toast(`${g.name}: ${SA_T(`“${p.title}” Senbatsu announced. The recap is in Single Production.`,`ประกาศเซ็มบัตสึ “${p.title}” แล้ว ดูย้อนหลังได้ในหน้าผลิตซิงเกิล`)}`)}else{saDrop(p,'line');say('The announcement was not held: a lineup is incomplete.','ไม่ได้ประกาศตามนัด เพราะรายชื่อยังไม่ครบ')}return}
 if(a.ev.k=='pr')return;
 if(a.ev.k=='sp'){if(a.day==S.day)return;const B=saBusyWho(g.id,a.day).filter(m=>a.mem.includes(m.id));if(B.length){const d=saFreeDays(g.id,30).find(z=>z>=a.day)??saFreeDays(g.id,1)[0];if(d==null){saDrop(p,'busy');say('The announcement event was cancelled: no day suits every member.','งานประกาศถูกยกเลิก เพราะไม่มีวันที่ทุกคนว่างตรงกัน')}else{a.day=d;say(`The announcement event moved to ${saDate(d)} (${B[0].name} has other work).`,`เลื่อนงานประกาศเป็น ${saDate(d)} เพราะ ${B[0].name} ติดงาน`)}}return}
 const E=(a.ev.hg?saHostEvents(g.id,1):saEvents(g.id,1)).filter(z=>z.k==a.ev.k&&String(z.id)==String(a.ev.id));if(!E.length){saDrop(p,'gone');return say(`“${a.ev.n}” is no longer held: choose a new announcement date.`,`งาน “${a.ev.n}” ไม่มีแล้ว ต้องเลือกวันประกาศใหม่`)}
 let e=E.find(z=>z.day==a.day);if(!e){e=E.find(z=>z.day>=S.day);if(!e){saDrop(p,'gone');return say(`“${a.ev.n}” is over: choose a new announcement date.`,`งาน “${a.ev.n}” จบไปแล้ว ต้องเลือกวันประกาศใหม่`)}a.day=e.day;say(`The event moved: the announcement is now on ${saDate(e.day)}.`,`งานเลื่อนวัน วันประกาศเปลี่ยนเป็น ${saDate(e.day)}`)}
 if(a.day==S.day&&a.ev.k=='th')return;
 if(a.ev.hg){const was=new Set(a.hid||[]),now=new Set(e.ids),o=saInSingle(p).filter(i=>was.has(i)&&!now.has(i));a.hid=e.ids.slice();a.mem=saActive(g.id,a.day).map(m=>m.id).filter(i=>now.has(i));if(o.length){const m=get(o[0]);saDrop(p,'miss');say(`${m.name} no longer takes part in “${a.ev.n}”: choose another announcement date.`,`${m.name} ไม่ได้ร่วมงาน “${a.ev.n}” แล้ว ต้องเลือกวันประกาศใหม่`)}return}
 const at=saAttend(e,g.id,p),o=new Set(at.off.map(m=>m.id));a.mem=saActive(g.id,a.day).map(m=>m.id).filter(i=>!o.has(i));if(o.size)a.hid=a.mem.slice();else delete a.hid;
 if(at.miss.length){const m=at.miss[0];saDrop(p,'miss');say(`${m.name} now has other work during “${a.ev.n}”: choose another announcement date.`,`${m.name} ติดงานอื่นช่วงงาน “${a.ev.n}” ต้องเลือกวันประกาศใหม่`)}})}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{if(S)saTick()}catch(e){console.error(e)}return r}}
const saDue=()=>{const L=[];if(S)saEach((p,g)=>{if(saReady(p))L.push(g.id)});return L};
// the day is not closed before today's announcement was held
{const f=adv;adv=function(){if(S&&!ui.t&&!(typeof JMP!='undefined'&&JMP)&&!(typeof ADW!='undefined'&&ADW)){const D=saDue();if(D.length){saOpen(D[0]);return}}return f.apply(this,arguments)}}
{const f=dcnList;dcnList=function(){const L=f.apply(this,arguments);try{if(S)saEach((p,g)=>{const a=saSched(p);if(!a||a.day!=S.day)return;const ok=saReady(p),hm=saHostMiss(p);L.unshift({k:'show',key:`sa:${g.id}:${a.day}:${ok?1:0}`,t:ok?SA_T(`Today: Senbatsu announcement of “${p.title}” (${g.name})`,`วันนี้: ประกาศเซ็มบัตสึ “${p.title}” (${g.name})`):SA_T(`Today's announcement of “${p.title}” cannot be held: complete the lineup`,`วันนี้ประกาศ “${p.title}” ไม่ได้ ${hm.length?saHostMsg(hm):'ต้องจัดรายชื่อให้ครบก่อน'}`),go:()=>{ui.mod=null;ui.modNext=null;if(ok)saOpen(g.id);else{gsSelect(g.id);goView('music')}}})})}catch(e){console.error(e)}return L}}
// ---- the announcement itself (once per single) --------------------------------------------------------------------------------
function saCommit(p,day){const a=saSched(p);if(!a||!saNeed(p)||saErrs(p).length||saHostMiss(p).length)return null;const g=grp(gsAg());a.pid=a.pid||'P'+(++S.sid);a.day=day??S.day;a.t=String(p.title||(S.songs[p.mainId]||{}).title||'').trim();a.no=p.num;a.gid=g?g.id:null;a.gn=g?g.name:'';a.prd=S.producer||'';
 a.songs=saSongs(p).map(o=>{const pos=[...sr2Pos(o)],cen=pos.filter(z=>z[1]=='center').map(z=>z[0]),one=(o.fm.sl.find(z=>z.m)||{}).m;return{id:o.id,t:o.title,main:o.id==p.mainId?1:0,sn:o.sname||'Senbatsu',ge:o.genre||'',co:o.concept||'',pos,cen,lead:cen.length?cen:one?[one]:[],seq:[...saShuf(pos.filter(z=>z[1]!='center').map(z=>z[0])),...saShuf(cen)]}}).sort((x,y)=>y.main-x.main);
 const id0=p.id,an0=p.ann;p.id=a.pid;p.ann={day:a.day,title:a.t,tracks:p.types.map(t=>({type:t.name,songs:t.songs.map(id=>({id,title:S.songs[id].title,role:id==p.mainId?'main':'bside'}))}))};let R=[];
 const t0=toast;toast=function(m){if(typeof m=='string'&&m.startsWith('Senbatsu reactions — '))return;return t0.apply(this,arguments)};
 try{R=wlReact(p)||[];try{fbOnAnnounce(p)}catch(e){console.error(e)}}finally{toast=t0;if(id0===undefined)delete p.id;else p.id=id0;if(an0===undefined)delete p.ann;else p.ann=an0}
 a.re=saReact(p,a,R);if(a.ev.hg||a.hid){const s=new Set(a.hid||[]);for(const i in a.re)if(!s.has(+i))a.re[i].nt=1;delete a.hid}a.st='done';delete a.miss;return a}
// production starts with the same id, so nothing that happened at the announcement is counted again
{const f=startSingle;startSingle=function(){const p=S.pj,was=p&&p.status;if(saLocked(p))return toast(SA_T('Announce the Senbatsu first: production starts after the announcement.','ต้องประกาศเซ็มบัตสึก่อน ถึงจะเริ่มผลิตได้'),'err');const r=f.apply(this,arguments);
 try{if(p&&was=='draft'&&p.status=='producing'&&p.sa&&p.sa.pid){if(p.ann)p.ann.day=p.sa.day;if(ui.mod&&ui.mod.t=='html'&&typeof ui.mod.h=='string'&&ui.mod.h.includes('New single announced')){ui.mod.h=ui.mod.h.replace('✦ New single announced ✦',`<span data-notr>${SA_T('Production started','เริ่มการผลิตแล้ว')}</span>`);render()}}}catch(e){console.error(e)}return r}}
{const f=reqs;reqs=function(p){const r=f.apply(this,arguments);try{if(saLocked(p))r.unshift(SA_T('Announce the Senbatsu first (step “Senbatsu Announcement”).','ต้องประกาศเซ็มบัตสึก่อน (ขั้น “ประกาศเซ็มบัตสึ”)'))}catch(e){}return r}}
// the released single keeps its announcement (comments of older singles are dropped to keep saves small)
{const f=doRelease;doRelease=function(){const p=S.pj,n=S.singles.length,r=f.apply(this,arguments);try{if(p&&p.sa&&p.sa.st=='done'&&p.sa.songs&&S.singles.length>n){S.singles[n].sa=p.sa;const L=S.singles.filter(x=>x.sa&&x.sa.re);L.slice(0,-12).forEach(x=>{for(const k in x.sa.re)delete x.sa.re[k].l})}}catch(e){console.error(e)}return r}}
// ---- production lock ---------------------------------------------------------------------------------------------------------
const saMsg=()=>SA_T('Locked until the Senbatsu announcement has taken place.','ล็อกไว้จนกว่าจะประกาศเซ็มบัตสึแล้ว');
const saInPj=id=>{const p=S&&S.pj;return !!(p&&saLocked(p)&&(id==p.mainId||(p.coup||[]).includes(id)))};
const saGate=(names,hit)=>names.forEach(n=>{let f;try{f=eval(n)}catch(e){return}if(typeof f!='function')return;const g=function(...a){try{const m=hit.apply(this,a);if(m){toast(m,'err');return}}catch(e){console.error(e)}return f.apply(this,a)};try{eval(n+'=g')}catch(e){console.error('announcement lock',n,e)}});
saGate(['plCzOpen','plCzSave','plCzCopyAll'],function(id){const s=typeof id=='string'?id:(ui.scz||{}).song;return saInPj(s)||(s=='__single'&&saLocked(S.pj))?saMsg():''});
saGate(['openCov','plCoverRand'],()=>!ui.cvCtx&&saLocked(S.pj)?saMsg():'');
saGate(['trVid','trCos','trFin'],id=>saInPj(id)?saMsg():'');
// what was announced stays: songs, and the lineups unless they are opened with "Edit lineup" (sa-edit.js). A lineup that lost a
// member can be completed again.
const saFixed=id=>{if(typeof sedOn=='function'&&sedOn(id))return false;const p=S&&S.pj,o=id&&S.songs[id];return !!(p&&p.status=='draft'&&saDone(p)&&!p.sa.old&&o&&(id==p.mainId||(p.coup||[]).includes(id))&&!plReused(p,o)&&!fmCheck(o).length)};
const saFixMsg=()=>SA_T('Already announced. Press “Edit lineup” to change members, Center and positions, or “Rename song” for the title. Songs can no longer be added or removed.','ประกาศไปแล้ว ถ้าจะเปลี่ยนคน เซ็นเตอร์ หรือตำแหน่ง กด “แก้เซ็ม” ส่วนชื่อเพลงกด “แก้ชื่อเพลง” เพิ่มหรือลบเพลงไม่ได้แล้ว');
saGate(['fmAssign','fmRemove','fmAuto','fmClear','fmSwap','fmDrop','fmRandom','autoAdv','setNc','setSize','setFmt','addRow','rmRow','rowAdj'],()=>saFixed(ui.es)?saFixMsg():'');
saGate(['cpApply'],()=>ui.mod&&saFixed(ui.mod.id)?saFixMsg():'');
saGate(['plCenter','plAuto','plMakeTitle','plTitle','openTt','rmCoup','setTeam'],id=>saFixed(id)?saFixMsg():'');
saGate(['addCoup','plAddCoup','plAddLib','osAdd','osNew','plSetKind','plNewAlbSong'],()=>saNeed(S.pj)&&saDone(S.pj)&&!S.pj.sa.old?saFixMsg():'');
// ---- save compatibility --------------------------------------------------------------------------------------------------------
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{ui.saE=null;(S.groups||[]).forEach(g=>{const p=gsCtx(g.id,'pj');if(!p||p.status!='draft'||p.sa)return;gsWith(g.id,()=>{const q=S.pj;if(!saNeed(q))return;const O=[q.mainId,...(q.coup||[])].map(i=>S.songs[i]).filter(o=>o&&!plReused(q,o));
  const begun=O.some(o=>Object.values((o.cdz&&o.cdz.mem)||{}).some(z=>z&&z.own)||(o.mv&&(o.mv.paid>0||o.mv.on)))||q.types.some(t=>S.cov&&S.cov[t.name]&&S.cov[t.name].status);if(begun)q.sa={v:1,st:'done',old:1,day:S.day}})})}catch(e){console.error(e)}return r}}
