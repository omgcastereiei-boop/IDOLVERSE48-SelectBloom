// =====================================================================================
//  Long-term play (decades of game time) — yearly archive maintenance
// -------------------------------------------------------------------------------------
//  A long-run test (members never graduating, Theater every day, a single every ~3 months) showed the save growing
//  4–10 MB per game year and each day getting slower, which a phone cannot carry for decades. Most of the growth was
//  detail nobody reads after a while. This keeps what the game and the player use, and slims the rest:
//   · Theater: performances older than 1 year keep their summary (date, Stage, setlist name, members, audience,
//     satisfaction, money) — the FIRST and FINAL performance of every Stage stay in full; Birthday / Graduation Stage
//     performances stay in full for 2 years, then keep their summary (the member's Birthday Stage history keeps its own record). Song / costume snapshots no record points to any more are removed.
//   · Member schedule bookings older than 400 days (the planner only looks around today).
//   · Skill-growth history: the last 24 months (the screen shows months).
//   · Birthday Stage history: every entry is kept; the stage picture is kept for the latest 3 per member.
//   · Former members (left 2+ years ago): day-to-day logs of their active years (pay slips, loyalty and hint logs) are dropped;
//     profile, history, statistics and the latest costumes stay.
//   · Fan ID bookkeeping list that nothing reads.
//  Statistics, awards, elections, legacy, discography, finance archives and profiles are not touched.
//  Runs on load and on the 1st of every month (light), with the snapshot clean-up once a year (January 1).
// =====================================================================================
const LG_TH_DAYS=365,LG_RES_DAYS=400,LG_SKH_MON=24,LG_BD_IMG=3;
const LG_PF3=['id','k','show','st','no','nm','day','sl','mem','sold','att','cap','price','online','rev','cost','sat','sp','cmp'];
const LG_AUD=['live','cap','occ','liveFan','liveNew','online','onFan','lc'];
const LG_PF=['id','k','show','st','no','nm','day','sl','mem','sold','att','cap','price','rev','cost','online','sat','q','nf','sp','cmp','snap'];
function lgTheater(gc){let n=0;const T=S.th;if(!T||!Array.isArray(T.pf))return 0;const keep=typeof thcKeep=='function'?thcKeep(T):new Set();
 T.pf.forEach(p=>{if(!p||p.cmp==2||p.day==null||S.day-p.day<=LG_TH_DAYS)return;if(keep.has(p.id)&&!(p.sp&&S.day-p.day>LG_TH_DAYS*2))return;Object.keys(p).forEach(k=>{if(!LG_PF.includes(k))delete p[k]});
  if(p.aud&&typeof p.aud=='object'){const a={};LG_AUD.forEach(k=>{if(p.aud[k]!=null)a[k]=p.aud[k]});p.aud=a}delete p.snap;p.cmp=2;n++});
 // Birthday / Graduation Stage marker of a slimmed record: who and which Stage (the picture and setlist detail go)
 T.pf.forEach(p=>{if(p&&p.cmp>=2&&p.sp&&typeof p.sp=='object'&&(p.sp.img||p.sp.songs||p.sp.cz||p.sp.setl)){const o={};['kind','mids','names','stage','stno','gst'].forEach(k=>{if(p.sp[k]!=null)o[k]=p.sp[k]});p.sp=o}});
 // older than 3 years: the minimum the statistics read (who performed, when, which Stage, audience, money)
 T.pf.forEach(p=>{if(!p||p.cmp!=2||p.day==null||S.day-p.day<=LG_TH_DAYS*3||keep.has(p.id))return;Object.keys(p).forEach(k=>{if(!LG_PF3.includes(k))delete p[k]});p.cmp=3;n++});
 return n}
// snapshots referenced from anywhere in the save survive (pf, recordings, DVDs, pairing, documentary, ...)
function lgSnapGC(){let n=0;try{const ctxs=[];const push=T=>{if(T&&T.snap&&typeof T.snap=='object')ctxs.push(T)};push(S.th);(S.groups||[]).forEach(g=>{if(g.ctx&&g.ctx.th)push(g.ctx.th)});if(!ctxs.length)return 0;
  const held=ctxs.map(T=>{const s=T.snap;T.snap=null;return s});let txt='';try{txt=JSON.stringify(S)}finally{ctxs.forEach((T,i)=>T.snap=held[i])}
  const ref=new Set();const re=/"(sn[0-9a-z]{3,16})"/g;let m;while((m=re.exec(txt)))ref.add(m[1]);txt='';
  ctxs.forEach(T=>{Object.keys(T.snap).forEach(id=>{if(!ref.has(id)){delete T.snap[id];n++}})})}catch(e){console.error('lgSnapGC',e)}return n}
// former members (graduated / left 2+ years ago) keep their profile, history, costumes on record and statistics; the
// day-to-day logs of their active years (pay slips, loyalty and hint logs) are dropped
const LG_FORMER=['payH','loyLog','hints'];
function lgMembers(){(S.members||[]).forEach(m=>{if(m&&m.status&&m.status!='active'&&m.status!='trainee'&&m.gradDay!=null&&S.day-m.gradDay>730&&!m.lgF){LG_FORMER.forEach(k=>delete m[k]);m.lgF=1}
if(Array.isArray(m.bdh)&&m.bdh.length>LG_BD_IMG){m.bdh.slice(0,m.bdh.length-LG_BD_IMG).forEach(b=>{if(!b)return;['img','cz','setl'].forEach(k=>delete b[k]);if(Array.isArray(b.songs))b.songs=b.songs.filter(Boolean).map(z=>({title:z.title,center:z.center??null}))})}})}
// External Events: finished bookings older than 1 year (Music Programs: 2 years) keep their record, result and picture
// scene, without the costume detail of the picture and the planning notes
function lgXe(){const X=S.xe;if(!X||!Array.isArray(X.list))return;X.list.forEach(r=>{if(!r||r.lg||r.status=='open'||r.status=='accepted')return;const mp=r.ch=='mp'||r.cat=='mp',end=r.end!=null?r.end:r.day;if(end==null||S.day-end<=(mp?730:365))return;if(r.art&&typeof r.art=='object'){r.art={...r.art,cd:[]}}['selN','cond','plan'].forEach(k=>delete r[k]);r.lg=1})}
// Industry: other artists' releases older than 6 years keep title, artist, date, genre and total sales (their chart
// summary — peak, weeks, No.1 weeks — too); the week-by-week sales and chart lines are dropped. The player's own are not touched.
const LG_R=['id','aid','k','t','day','g','c','hue','mot','tot','hit','dl','lg'];
function lgInd(){const I=S.ind;if(!I||!I.R||!I.H)return;Object.values(I.R).forEach(r=>{if(r&&r.lg){r.yp=r.yp||{};r.ws=r.ws||[]}if(!r||r.lg||r.day==null||S.day-r.day<=365*6||String(r.aid||'').startsWith('P'))return;Object.keys(r).forEach(k=>{if(!LG_R.includes(k))delete r[k]});r.yp={};r.ws=[];r.lg=1; // empty, not missing: other pages read them
  ['cs:','ca:'].forEach(px=>{const h=I.H[px+r.id];if(h&&Array.isArray(h.rk)&&h.rk.length>1)h.rk=[h.rk[0],h.rk[h.rk.length-1]]})})}
function lgRes(){const R=S.sched;if(!R||!Array.isArray(R.res))return 0;const n0=R.res.length,cut=S.day-LG_RES_DAYS;R.res=R.res.filter(r=>!r||r.day==null||r.day>=cut||r.st=='hold');return n0-R.res.length}
function lgSkh(){const H=S.skh;if(!H||!H.m||typeof H.m!='object')return;const ks=Object.keys(H.m).sort();ks.slice(0,Math.max(0,ks.length-LG_SKH_MON)).forEach(k=>delete H.m[k])}
function lgRun(heavy){const o={pf:0,snap:0,res:0};try{if(S.fb&&Array.isArray(S.fb.fidFree)&&S.fb.fidFree.length)S.fb.fidFree=[];
  (S.groups||[{id:null}]).forEach(g=>{const run=()=>{o.pf+=lgTheater()};if(g.id!=null&&typeof gsWith=='function')gsWith(g.id,run);else run()});
  o.res=lgRes();lgSkh();lgMembers();lgXe();lgInd();if(heavy)o.snap=lgSnapGC();S.lgv={day:S.day,...o}}catch(e){console.error('longevity',e)}return o}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S)lgRun(true)}catch(e){console.error(e)}return r}}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{const d=dt();if(d.getDate()==1)lgRun(d.getMonth()==0)}catch(e){console.error(e)}return r}}
// report of a slimmed performance: what is still stored (the detail tables are gone, so the full report cannot be drawn)
{const f=thOpenPerf;thOpenPerf=function(id){const p=thS().pf.find(z=>z.id==id);if(!p||!(p.cmp>=2||!p.fx))return f.apply(this,arguments);ui.thRes=false;ui.thFromH=0;
 const M=(p.mem||[]).map(i=>ctMem(i)).filter(Boolean),it=(S.th.snap||{})[p.snap];
 ui.mod={t:'html',h:`<h2 class="ht">🎭 ${esc(thLabel(p.k))}${p.no?' '+ordN(p.no)+' Stage':''} — “${esc(p.nm||'')}”</h2><div class="st">${wd(p.day)}${TH_SLOT[p.sl]?' · '+TH_SLOT[p.sl]:''}</div>
 <div class="gekg">${thKpi('Physical audience',`${p.att}/${p.cap}`)}${thKpi('Ticket revenue',yen(p.rev||0))}${p.online==null?'':thKpi('Online viewers',p.online.toLocaleString())}${thKpi('Satisfaction',p.sat+'%')}</div>
 ${it?`<h3>Setlist as performed</h3>${thItemsHtml(it)}`:''}${M.length?`<h3>Members</h3><div class="thfx2">${M.map(m=>`<div class="thfxm">${ptc(m,34)}<b>${esc(m.name)}</b></div>`).join('')}</div>`:''}
 <p class="st" data-notr>${typeof UIP!='undefined'&&UIP.lang=='th'?'การแสดงเก่า เก็บไว้เฉพาะข้อมูลสรุป':'Older performance: only the summary is kept.'}</p>`};render()}}
