// =====================================================================================
//  IDOLVERSE48: Select Bloom! — singles that vanished while they were in production
// -------------------------------------------------------------------------------------
//  When a coupling song had no costume design, startSingle() failed halfway: the money was paid and the single looked as if it
//  was in production, but there was no production timeline (S.prod) and no Release Day event. The next time the save was
//  loaded, the single was taken away. The cause is fixed in game-systems.js; here:
//  1. startSingle() is all or nothing (a failure returns to the plan and gives the money back).
//  2. A single in production without a timeline gets one when the save is loaded, before anything can remove it.
//  3. Singles that are already gone are found by their production weeks in the calendar (a single that started properly always
//     has a Release Day event too) and can be brought back from the home, Music and MV pages. The plan that is being made
//     meanwhile is kept (group.rlKeep) and returns after the release.
// =====================================================================================
const RLL_T=(en,th)=>gpT(en,th);
// ---- 1. start ---------------------------------------------------------------------------------------------------------------------
{const f=startSingle;startSingle=function(){const p=S.pj,d=p&&p.status=='draft';try{return f.apply(this,arguments)}catch(e){console.error('startSingle',e);
  if(d&&S.pj===p&&p.status=='producing'&&!S.prod){const c=+p.paid||0;S.cal=(S.cal||[]).filter(x=>x.pid!=p.id||x.done);p.status='draft';['paid','startDay','releaseDay','ann','wk'].forEach(k=>delete p[k]);if(!(p.sa&&p.sa.pid))delete p.id;if(c)earn(c,'Production refund: '+p.title);
   toast(RLL_T('Production could not start. Your plan is kept and the cost was returned: ','เริ่มผลิตไม่สำเร็จ แผนยังอยู่ครบและคืนเงินให้แล้ว: ')+(e&&e.message||e),'err');try{render()}catch(_){}return}
  throw e}}}
// ---- 2. loading ---------------------------------------------------------------------------------------------------------------------
function rllTimeline(){const day=S.day,fix=(c,pk,rk)=>{const p=c&&c[pk];if(!p||p.status!='producing'||c[rk]||!String(p.title||'').trim())return;if(p.startDay==null)p.startDay=day;if(p.releaseDay==null)p.releaseDay=p.startDay+(CFG.prodDays||28);c[rk]={title:p.title,left:Math.max(0,p.releaseDay-day)}};
 [S,...(S.groups||[]).map(g=>g&&g.ctx)].filter(Boolean).forEach(c=>{fix(c,'pj','prod');const X=c.srx;if(X){if(X.stash)fix(X.stash,'pj','prod');(X.list||[]).forEach(sp=>fix(sp,'pj','prod'))}})}
function rllEvents(){rlhEach(()=>{const p=S.pj;if(!p||p.status!='producing'||!p.id||p.releaseDay==null)return;if(!(S.cal||[]).some(e=>e.pid==p.id&&e.type=='release'))scheduleSingle(p)})}
{const f=migrate;migrate=function(){try{if(S&&S.groups)rllTimeline()}catch(e){console.error(e)}const r=f.apply(this,arguments);try{if(S&&S.groups)rllEvents()}catch(e){console.error(e)}return r}}
// ---- 3. bring back ------------------------------------------------------------------------------------------------------------------
const rllN=id=>+String(id||'').replace(/\D/g,'')||0,rllSl=o=>(o&&o.slots||[]).filter(x=>x!=null&&get(x)).length;
function rllLost(g){const cal=S.cal||[],X=(S.srx&&S.srx.list)||[],busy=new Set([...(S.singles||[]),...(S.albums||[])].map(x=>x.pid).concat([S.pj&&S.pj.id],X.flatMap(s=>[s.pj&&s.pj.id,s.rec&&s.rec.pid]))),by=new Map();
 cal.filter(e=>e.type=='prod'&&e.k=='w1'&&e.pid&&!busy.has(e.pid)&&!(g.rlNo||[]).includes(e.pid)&&!cal.some(z=>z.pid==e.pid&&z.type=='release')).forEach(e=>{const t=String(e.title).split(' — ').slice(2).join(' — ').trim();/* “Week 1 — Song Production begins — title” */if(!t)return;
  const o=Object.values(S.songs).filter(o=>!o.rel&&o.role=='Main'&&String(o.title||'').trim()==t&&rllSl(o)&&!(S.pj&&S.pj.mainId==o.id)).sort((a,b)=>rllN(b.id)-rllN(a.id))[0];if(!o)return;const c=by.get(o.id);if(!c||c.d<e.day)by.set(o.id,{pid:e.pid,t,o,d:e.day})});
 return[...by.values()].sort((a,b)=>a.d-b.d)}
// its coupling songs: made after the main song and before the next main song
function rllCoup(z){const a=rllN(z.o.id),L=Object.values(S.songs).sort((x,y)=>rllN(x.id)-rllN(y.id)),out=[],used=new Set(S.pj?usedSongs(S.pj):[]);for(const o of L){const n=rllN(o.id);if(n<=a)continue;if(n>rllN(z.pid)||o.role=='Main')break;if(o.role=='Coupling'&&!o.rel&&rllSl(o)&&!used.has(o.id))out.push(o.id)}return out}
const rllTx=t=>((S.fin&&S.fin.tx)||[]).filter(x=>x.gid==S.ag&&x.io=='out'&&x.desc=='Production: '+t).map(x=>+x.amt||0);
function rllBack(gid,pid,go){const g=(S.groups||[]).find(x=>String(x.id)==String(gid));if(!g)return;let ok=0;ui.mod=null;
 gsWith(g.id,()=>{srxLeave();const z=rllLost(g).find(x=>x.pid==pid);if(!z)return;if(S.pj&&S.pj.status!='draft')return toast(RLL_T('Another single is in production. Release it first.','มีซิงเกิลอื่นกำลังผลิตอยู่ วางขายซิงเกิลนั้นก่อน'),'err');
  const d=S.pj,cp=rllCoup(z),n0=s=>{const q=String(s||'').toLowerCase();return q.replace(/[^\p{L}\p{N}\p{M}]+/gu,'')||q.trim()},mine=c=>c&&(c.layers||[]).some(l=>l.t=='x'&&n0(l.txt)==n0(z.t)),names=Object.keys(S.cov||{}).filter(k=>mine(S.cov[k])&&!/ Limited$/.test(k)),T=names.length?names:['Type A'],cov={};
  if(d&&(rllSl(S.songs[d.mainId])||String(d.title||'').trim()||d.coup.length))g.rlKeep={pj:d,cov:S.cov||{}};else if(d&&S.songs[d.mainId]&&!S.songs[d.mainId].rel)delete S.songs[d.mainId];
  Object.keys(S.cov||{}).forEach(k=>{if(mine(S.cov[k]))cov[k]=JSON.parse(JSON.stringify(S.cov[k]))});
  const sid=S.sid;S.pj=null;newPj();const p=S.pj;delete S.songs[p.mainId];S.sid=Math.max(sid,S.sid);
  p.title=z.t;p.mainId=z.o.id;p.coup=cp;p.kind='single';p.types=T.map((n,i)=>({name:n,songs:[z.o.id,...cp.filter((c,j)=>T.length<2||Math.min(j,T.length-1)==i)]}));S.cov=cov;
  const tx=rllTx(z.t),h=(S.cal||[]).find(e=>e.pid==pid&&e.type=='handshake');if(!p.hs)p.hs=hsNew();if(h){p.hs.on=true;p.hs.fmt=h.fmt||'ind'}else p.hs.on=false;
  try{plMigrate();plSyncPlan(p);seSale(p)}catch(e){console.error(e)}
  p.hs.members=hsOn(p)?hsElig(p):[];if(hsOn(p)&&p.hs.fmt=='grp')try{hsAuto(p)}catch(e){}
  p.status='producing';p.id=pid;p.startDay=S.day-(CFG.prodDays||28);p.releaseDay=S.day;p.paid=tx.length?tx[tx.length-1]:0;p.wk=3;p.sa={v:1,st:'done',old:1,day:S.day};
  p.ann={day:z.d,title:z.t,tracks:p.types.map(t=>({type:t.name,songs:t.songs.map(id=>{const o=S.songs[id];return{id,title:o.title,role:id==p.mainId?'main':'bside',sname:o.sname||'Senbatsu',rows:rowsOf(o.fm.sl),video:o.video,costume:'Custom',center:(o.centers||[]).slice(),members:o.slots.slice()}})}))};
  const E=((S.rh&&S.rh.list)||[]).find(E=>E.status=='single'&&E.gid==g.id&&z.d>=E.created);p.rh=E?E.id:{total:0,present:0,gains:0,last:-1};if(E&&d&&d.rh==E.id)delete d.rh;
  usedSongs(p).forEach(i=>{const o=S.songs[i];if(!o.video)o.video='none';if(o.video!='none'&&!o.videoDone)o.videoDone=S.day;o.cosProd={start:p.startDay,ready:p.startDay+7,done:true}});
  S.prod={title:z.t,left:0};scheduleSingle(p);if(hsOn(p))hsSched2(p,null);
  const back=tx.slice(0,-1).reduce((a,b)=>a+b,0);if(back>0){earn(back,'Production refund: '+z.t);toast(RLL_T(`This single was charged ${tx.length} times: ${yen(back)} returned.`,`ซิงเกิลนี้ถูกเก็บค่าผลิต ${tx.length} ครั้ง คืนเงินให้ ${yen(back)}`))}
  ok=1});
 if(!ok)return render();RLH_C={};if(go)rlhAuto(gid,null);else rlhOpen(String(gid),null)}
function rllNo(gid,pid){ask(RLL_T('Do not show this single again? Its songs stay in the Song Library.','ไม่ต้องแสดงซิงเกิลนี้อีกใช่ไหม? เพลงยังอยู่ในคลังเพลง'),()=>{const g=(S.groups||[]).find(x=>String(x.id)==String(gid));if(g)(g.rlNo=g.rlNo||[]).push(pid);ui.mod=null;render()})}
// the plan that was being made comes back once the restored single is out
{const f=doRelease;doRelease=function(){const g=typeof grp=='function'&&grp(S.ag),K=g&&g.rlKeep,n=(S.singles||[]).length,p=S.pj,r=f.apply(this,arguments);
 try{if(K&&p&&!p.srx&&!S.pj&&S.singles.length>n){delete g.rlKeep;const d=K.pj;if(S.songs[d.mainId]){d.num=S.singles.length+1;S.pj=d;S.cov=K.cov||{};syncEds()}
   const x=S.singles[n],E=x&&x.rh&&rhGet(x.rh);if(E&&E.status=='voting'&&E.date<=E.close+6)E.date=Math.max(E.close+21,S.day+21)}}catch(e){console.error(e)}return r}}
let RLL_C={};
function rllCard(){const k=S.day+'|'+S.sid+'|'+(S.cal||[]).length+'|'+(S.singles||[]).length+'|'+S.ag+'|'+(Date.now()>>10);if(RLL_C.k!=k||RLL_C.s!==S){const L=[];rlhEach((g,sp)=>{if(!sp)rllLost(g).forEach(z=>L.push({g:g.id,gn:g.name,pid:z.pid,t:z.t,d:z.d,c:rllCoup(z).map(i=>S.songs[i].title)}))});RLL_C={k,s:S,L}}
 return RLL_C.L.map(z=>`<div class="c rlhc" data-notr role="status"><h3>${RLL_T(`“${esc(z.t)}” disappeared during production`,`ซิงเกิล “${esc(z.t)}” หายไประหว่างการผลิต`)}</h3><p>${esc(z.gn)} · ${RLL_T('production started on','เริ่มผลิตเมื่อ')} ${gmbDt(z.d)}. ${RLL_T('A bug removed it from the game. Nothing has to be paid again.','เกิดจากบั๊กของเกม กู้คืนได้โดยไม่ต้องจ่ายค่าผลิตซ้ำ')}</p>${z.c.length?`<p class="st">${RLL_T('Coupling songs','เพลงรอง')}: ${z.c.map(esc).join(', ')}</p>`:''}<div class="row"><button class="b p" onclick="rllBack('${z.g}','${z.pid}',1)">${RLL_T('Bring it back and release today','กู้คืนและวางขายวันนี้')}</button><button class="b" onclick="rllBack('${z.g}','${z.pid}',0)">${RLL_T('Bring it back and make the cover myself','กู้คืนแล้วไปทำปกเอง')}</button><button class="b s" onclick="rllNo('${z.g}','${z.pid}')">${RLL_T('Not needed','ไม่ต้องการ')}</button></div></div>`).join('')}
['dash','mvdept','music'].forEach(k=>{const f=V[k];if(f)V[k]=function(){const h=f.apply(this,arguments);try{return rllCard()+h}catch(e){console.error(e);return h}}});
