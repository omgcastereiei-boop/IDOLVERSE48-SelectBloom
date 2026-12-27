// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Request Hour: long-term song life (extends reqhour.js)
// -------------------------------------------------------------------------------------
//  Every released song (singles, couplings, Under Girls, theater stage songs, units, solos, duets, sister groups…)
//  keeps two separate long-term values in S.rhs.s["gid:songId"] (the same key as the Request Hour pool):
//   · Awareness (0–100): how widely fans know the song. Set at release, raised by exposure (theater performances,
//     concerts and roadshows the PLAYER chose, Request Hour placings, news such as a graduation announcement), and
//     fading week by week when the song is no longer performed.
//   · Affection (0–100): how much fans love it. Set at release from its reception (with a "hidden gem" element of its
//     own), grows with a well-received stage, Request Hour concerts and graduation announcements of its members, and
//     stays almost unchanged for years. Player-chosen performances never raise Affection directly.
//  Player-chosen performances are remembered (concerts once per concert; roadshow performances and unique roadshow
//  locations counted separately; random setlists and Request Hour concerts excluded).
//  Voting (rhCtx / rhCohortPref of reqhour.js): every fan makes one choice for one reason (favorite member, love for the song, group or
//  team, an old favorite, something new, an event), see "voting" below. No category, sales or title-track bonus, no quotas.
//  Songs on a CD (main, coupling, Under Girls, team song on a single), units, solos and duets have Center influence; full-team stage
//  songs do not. Events (graduation of a member the song means a lot to, disbandment, round anniversaries, Revival, special concerts,
//  reunions, a member's return) are stored with the song and fade within about a year.
// =====================================================================================
const RHL_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
function rhsS(){if(!S)return null;if(!S.rhs||typeof S.rhs!='object')S.rhs={v:1,s:{},wk:-1};const R=S.rhs;R.s=R.s||{};if(R.sl==null)R.sl=Math.floor(Math.random()*1e9).toString(36);return R}
const rhsCl=v=>Math.max(0,Math.min(100,v));
function rhsKeyOf(gid,id){try{const o=(gsCtx(gid,'songs')||{})[id];if(o&&o.xFrom&&o.xFrom.gid!=null)return o.xFrom.gid+':'+o.xFrom.id}catch(e){}return gid+':'+id}
const rhsRng=k=>mulb(rhSeedN('rhs|'+rhsS().sl+'|'+k));
// ---- category of a song in Request Hour (fixed by how it was first released) --------------------------------------------
//  main · cpl · ug (Under Girls) · tsingle (team song on a single) · stage (full-team theater song) · unit · solo · duet · alb
const RHS_CAT={main:['Main Single','เพลงหลัก'],cpl:['Coupling','เพลงรอง'],ug:['Under Girls','Under Girls'],tsingle:['Team Song (Single)','เพลงทีมในซิงเกิล'],stage:['Team Stage Song','เพลงสเตจทีม'],unit:['Theater Unit','ยูนิตเธียเตอร์'],solo:['Solo','โซโล่'],duet:['Duet','ดูเอ็ท'],alb:['Album Song','เพลงในอัลบั้ม']};
const rhsCatN=c=>c=='ug'?ugN():RHS_CAT[c]?RHL_T(...RHS_CAT[c]):'';
const rhsSis=gid=>{const g=rhGrp(gid);return!!(g&&g.type=='sister')};
const rhsIn=(id,gid)=>{const m=get(id);return!!m&&((typeof gsGid=='function'?gsGid(m):m.group)==gid||m.group==gid||!!(m.kn&&m.kn.gid==gid))};
const rhsM=id=>get(id)||(S.alumni||[]).find(a=>a.id==id)||null;
function rhsCat(M){const n=M.mem.length,o=M.o||{};if(n==1)return'solo';if(n==2)return'duet';if(M.kind=='th')return'stage';if(M.kind=='unit')return'unit';if(o.tm)return'tsingle';if(M.kind=='title')return'main';if(M.kind=='alb')return'alb';
 try{const x=rhSingleOf(M.gid,o),t=x&&rhSong(M.gid,x.mainId),A=new Set(((t&&t.slots)||[]).filter(q=>q!=null));if(n>=5&&A.size&&!M.mem.some(id=>A.has(id)))return'ug'}catch(e){}return'cpl'}
// the members whose own fans come for "their" song as its Center: a full-team stage song has none; a solo or duet has its singers
const rhsVC=(cat,mem,cen)=>cat=='stage'?[]:cat=='solo'||cat=='duet'?mem.slice():cen.slice();
// original lineup, center, team and category are kept with the song, so later graduations, transfers or edits never rewrite them
function rhsFreeze(M,z){if(z.f||!M.mem.length)return;z.f={cat:rhsCat(M),mem:M.mem.slice(),cen:(M.cen0||M.cen).slice(),team:M.team||null,tn:M.teamName||'',day:M.born??null,at:S.day}}
// first values of a song (lazily, from its facts); an old song first seen in a running game starts with the awareness it
// would have kept since its release
function rhsInit(M){const r=rhsRng(M.key),born=M.born??S.day,age=Math.max(0,S.day-born),kind=M.kind,sales=M.sales||0;
 let aw=kind=='title'?50+8*Math.log10(1+sales/10000):kind=='cpl'||kind=='alb'?38+4*Math.log10(1+sales/10000):kind=='unit'?30:34;
 let pr=null;try{gsWith(M.gid,()=>{const T=rhOrigTh(M.gid,M.id),s=T&&thStage(T.sid);pr=s&&s.prefs&&s.prefs[M.id]?s.prefs[M.id].s:null})}catch(e){}
 const o=M.o||{},rec=o.ev&&o.ev.comp!=null?(o.ev.comp-58)/2.6:0,mv=o.mv&&o.mv.st=='published'&&o.mv.v>0?Math.min(6,Math.log10(o.mv.v)-3):0;
 const gem=Math.pow(r(),1.6)*38,af=18+gem+(pr!=null?(pr-60)/6:0)+rec+Math.max(0,mv)+((r()+r())/2-.5)*10;
 const wks=age/7,floor=4+af*.2+aw*.12,pk=aw;aw=floor+(aw-floor)*Math.pow(.988,wks);if(M.n&&M.last!=null&&S.day-M.last<180)aw+=Math.min(22,M.n*.25);
 const z={aw:+rhsCl(aw).toFixed(2),af:+rhsCl(af).toFixed(2),pk:+pk.toFixed(1),t0:S.day,born,pc:{cc:0,rs:0,loc:[],last:null,log:[]},ev:[]};rhsUp(M,z);return z}
// fields added later: safe defaults for songs of older saves (nothing already stored is changed)
function rhsUp(M,z){if(z.pk==null)z.pk=z.aw;if(!Array.isArray(z.bo))z.bo=[];if(!Array.isArray(z.ev))z.ev=[];
 const P=z.pc=z.pc||{cc:0,rs:0,loc:[],last:null,log:[]};P.loc=P.loc||[];P.log=P.log||[];if(!P.yr){P.yr={};P.log.forEach(([d,k])=>{const y=dayDate(d).getFullYear(),a=P.yr[y]=P.yr[y]||[0,0];a[k=='c'?0:1]++;P[k=='c'?'lc':'lr']=d})}
 // new-song momentum: how strongly fans react to the release itself (most songs little, a few a lot); it fades by itself
 if(z.mo0==null){const r=rhsRng(M.key+'|mo'),o=M.o||{},rec=o.ev&&o.ev.comp!=null?(o.ev.comp-58)/60:0;z.mo0=+Math.max(.05,Math.min(1.3,.12+.95*Math.pow(r(),2.2)+rec)).toFixed(3)}
 rhsFreeze(M,z);return z}
function rhsGet(M){const R=rhsS();let z=R.s[M.key];if(!z)z=R.s[M.key]=rhsInit(M);else if(z.pk==null||z.mo0==null||!z.pc||!z.pc.yr||!z.bo||(!z.f&&M.mem.length))rhsUp(M,z);return z}
const rhsMo=(z,d)=>z.born==null||d<z.born?0:z.mo0*Math.exp(-(d-z.born)/170);
function rhsByKey(gid,id){const key=rhsKeyOf(gid,id),[g,i]=key.split(':');try{const M=rhMeta({key,gid:+g,id:i,title:''});return rhsGet(M)}catch(e){return rhsS().s[key]||null}}
function rhsLog(z,t,txt){z.ev=z.ev||[];z.ev.push([S.day,t,txt]);if(z.ev.length>40)z.ev.shift()}
// ---- events that bring a song back into the fans' minds (each happens once and fades within about a year) -------------------
//  grad: graduation of a member the song means a lot to · team / teamyr: the original team's disbandment and its anniversaries ·
//  group: round anniversary of the group (debut songs) · song: round anniversary of a well-loved song · rev: Revival Stage ·
//  conc: an old song brought back at an anniversary / graduation concert · reun: the original lineup together again · ret: member back
const RHS_TRG={grad:['Graduation','จบการศึกษา'],team:['Team disbanded','ยุบทีม'],teamyr:['Disbandment anniversary','ครบรอบยุบทีม'],group:['Group anniversary','ครบรอบวง'],song:['Song anniversary','ครบรอบเพลง'],rev:['Revival Stage','รีไววัลสเตจ'],conc:['Special concert','คอนเสิร์ตพิเศษ'],reun:['Original members reunited','สมาชิกชุดเดิมรวมตัว'],ret:['Member returned','เมมเบอร์กลับวง']};
function rhsBoost(z,t,ref,amt,day,txt){if(!z||!(amt>0))return false;z.bo=z.bo||[];const id=t+':'+ref;if(z.bo.some(b=>b[0]==id))return false;z.bo.push([id,day??S.day,+amt.toFixed(3)]);if(z.bo.length>40)z.bo.shift();z.aw=+rhsCl(z.aw+5*amt).toFixed(2);if(RHS_TRG[t])rhsLog(z,t,`${RHL_T(...RHS_TRG[t])}${txt?' · '+txt:''}`);return true}
const rhsTrg=(z,d)=>(z.bo||[]).map(([id,day,a])=>[id,a*Math.exp(-Math.max(0,d-day)/230)]).filter(x=>x[1]>.04).sort((a,b)=>b[1]-a[1]);
// which songs really mean something in one member's career (at most five): never "every song she ever sang"
let RHS_MEAN={};
function rhsMeaning(mid,pool){const ck=mid+'|'+S.day;if(RHS_MEAN.d!=S.day)RHS_MEAN={d:S.day};if(RHS_MEAN[ck])return RHS_MEAN[ck];const L=[],out=new Map();
 (pool||rhsPoolAll()).forEach(q=>{let M;try{M=q.mem?q:rhMeta(q)}catch(e){return}if(!M.mem.includes(mid))return;const z=rhsGet(M),f=z.f||{cat:rhsCat(M),mem:M.mem,cen:M.cen};L.push({key:M.key,z,c:rhsVC(f.cat,f.mem,f.cen).includes(mid),n:f.mem.length,cat:f.cat,born:M.born??1e9})});
 const put=(x,w,why)=>{if(!x)return;const o=out.get(x.key);if(!o||o.w<w)out.set(x.key,{w,why})};L.sort((a,b)=>a.born-b.born);const C=L.filter(x=>x.c),love=x=>x.z.af+(x.z.rb?14/Math.sqrt(x.z.rb):0);
 put(L[0],L[0]&&(L[0].c||L[0].n<=8)?.6:.35,'debut');put(C.find(x=>x.cat!='solo'&&x.cat!='duet')||C[0],.9,'first');put(C.slice().sort((a,b)=>love(b)-love(a))[0],1,'sig');
 put(L.filter(x=>x.cat=='solo').sort((a,b)=>love(b)-love(a))[0],1,'solo');put(L.filter(x=>x.cat=='unit'||x.cat=='duet').sort((a,b)=>love(b)+(b.c?12:0)-love(a)-(a.c?12:0))[0],.7,'unit');
 const m=rhsM(mid),gs=m&&((m.grad&&m.grad.songs)||(m.dep&&m.dep.songs))||[];gs.forEach(id=>put(L.find(x=>x.key.split(':')[1]==id),.8,'last'));
 const R=new Map([...out].sort((a,b)=>b[1].w-a[1].w).slice(0,5));RHS_MEAN[ck]=R;return R}
const RHS_WHY={debut:['debut song','เพลงเดบิวต์'],first:['first Center','เซ็นเตอร์ครั้งแรก'],sig:['signature song','เพลงประจำตัว'],solo:['solo song','เพลงโซโล่'],unit:['important unit','ยูนิตสำคัญ'],last:['graduation song','เพลงจบการศึกษา']};
// how strongly fans feel her announcement: loyalty and size of her own fandom, years with the group — not only fame
function rhsEmo(m){let n=0,all=0,l=50;try{const by={};((S.fb&&S.fb.segs)||[]).forEach(s=>{if(s.k==null||s.ft=='dormant'||s.ft=='casual')return;by[s.k]=(by[s.k]||0)+s.n;if(s.k==m.id){n+=s.n;l+=((s.loy||50)-50)*s.n}});const V=Object.values(by);all=V.length?V.reduce((a,b)=>a+b,0)/V.length:0;l=n?50+(l-50)/n:50}catch(e){}
 const size=all?Math.min(1.5,Math.sqrt(n/all)):.8,yrs=Math.min(1,Math.max(0,S.day-(m.joined??0))/1460);return Math.max(.35,Math.min(1.35,.4+.42*size+.2*yrs+(l-50)/200))}
function rhsGradTrig(m,ann,pool){if(!m)return;const e=rhsEmo(m);rhsMeaning(m.id,pool).forEach((x,key)=>{const z=rhsS().s[key];if(rhsBoost(z,'grad',m.id,.65*x.w*e,ann,`${m.name} (${RHL_T(...RHS_WHY[x.why])})`)){z.af=+rhsCl(z.af+7*x.w*e*(1-z.af/115)).toFixed(2)}})}
function rhsTrigSync(){const R=rhsS(),pool=rhsPoolAll(),Ms=[];pool.forEach(q=>{try{const M=rhMeta(q);rhsGet(M);Ms.push(M)}catch(e){}});const d=S.day,Z=k=>R.s[k];R.tm=R.tm||{};
 // graduation announcements (also those already made in an older save)
 S.members.forEach(m=>{if(m.grad&&m.grad.ann!=null&&m.grad.kind!='dismiss'&&m.status!='graduated'&&d-m.grad.ann<330)rhsGradTrig(m,m.grad.ann,Ms);if(m.blRet!=null&&d-m.blRet<120)rhsMeaning(m.id,Ms).forEach((x,key)=>rhsBoost(Z(key),'ret',m.id,.35*x.w,m.blRet,m.name))});
 // team disbandment: the songs the fans of that team loved most; anniversaries only for the best-loved two
 const T={};Ms.forEach(M=>{if(M.team&&M.teamGone)(T[M.gid+'/'+M.team]=T[M.gid+'/'+M.team]||[]).push(M)});
 for(const k in T){const L=T[k].sort((a,b)=>Z(b.key).af-Z(a.key).af),nm=L[0].teamName||'';if(R.tm[k]==null){const old=L.map(M=>(Z(M.key).ev||[]).find(e=>e[1]=='team')).find(Boolean);R.tm[k]=old?old[0]:d}const t0=R.tm[k];
  if(d-t0<330)L.forEach((M,i)=>rhsBoost(Z(M.key),'team',k,[1,.7,.5,.35][i]??.15,t0,nm));
  const y=Math.round((d-t0)/365);if([1,3,5,10,15,20].includes(y)&&Math.abs(d-t0-y*365)<8)L.slice(0,2).forEach((M,i)=>rhsBoost(Z(M.key),'teamyr',k+'@'+y,.3-.1*i,d,nm))}
 // round anniversaries of the group (its debut songs) and of songs that are still loved
 (S.groups||[]).forEach(g=>{const d0=g.debutDay??g.formed;if(d0==null)return;const y=Math.round((d-d0)/365);if(y<5||y%5||Math.abs(d-d0-y*365)>4)return;const L=Ms.filter(M=>M.gid==g.id&&M.born!=null).sort((a,b)=>a.born-b.born);[L.find(M=>M.kind=='title'),L[0]].forEach(M=>M&&rhsBoost(Z(M.key),'group',g.id+'@'+y,.4,d,g.name))});
 Ms.forEach(M=>{const z=Z(M.key);if(M.born!=null){const y=Math.round((d-M.born)/365);if(y>=5&&y%5==0&&Math.abs(d-M.born-y*365)<4&&z.af>=58)rhsBoost(z,'song',y,.22,d,`${y} ${RHL_T('years','ปี')}`)}});
 // Revival stages
 (S.groups||[]).forEach(g=>{try{gsWith(g.id,()=>Object.values((S.th&&S.th.st)||{}).filter(s=>s.revOf&&s.debut!=null&&s.debut<=d&&d-s.debut<150).forEach(s=>{const L=thAll(s).filter(i=>i.song).map(i=>Z(rhsKeyOf(g.id,i.song))).filter(Boolean).sort((a,b)=>b.af-a.af);L.forEach((z,i)=>rhsBoost(z,'rev',g.id+'/'+s.id,.12+.3*Math.max(0,1-i/5),s.debut,s.name))}))}catch(e){}})}
// ---- weekly life: awareness fades unless the song is performed or promoted; affection stays ----------------------------------
let RHS_POOL=null;
function rhsPoolAll(){const n=(S.groups||[]).reduce((a,g)=>a+Object.keys(gsCtx(g.id,'songs')||{}).length,0),sig=S.day+'|'+n;if(RHS_POOL&&RHS_POOL.sig==sig&&RHS_POOL.S===S)return RHS_POOL.L;
 const L=[];(S.groups||[]).forEach(g=>{try{rhPool({id:'rhs',gid:g.id,cats:['all'],sis:false}).forEach(z=>L.push(z))}catch(e){}});const seen=new Set(),out=L.filter(z=>!seen.has(z.key)&&seen.add(z.key));RHS_POOL={sig,S,L:out};return out}
const rhsFloor=s=>4+s.af*.18+s.pk*.14;
function rhsWeek(){rhsPoolAll().forEach(z=>{let M;try{M=rhMeta(z)}catch(e){return}const s=rhsGet(M);if(s.lw==S.day)return;s.lw=S.day;
  const floor=rhsFloor(s),seen=Math.max(s.pr||-1e9,(s.pc&&s.pc.last)??-1e9),near=S.day-seen<60;s.aw=floor+(s.aw-floor)*(near?.995:.988);
  // MV exposure: new views since last week
  const mv=((M.o&&M.o.mv&&M.o.mv.st=='published'&&M.o.mv.v)||0)+(typeof mvpRetroViews=='function'?mvpRetroViews(M.gid,M.id):0);if(mv>0){const w0=s.mv||0;if(mv>w0*1.002)s.aw+=Math.min(2.2,.5*Math.log10(1+(mv-w0)/20000));s.mv=mv}
  if(rhInActive(M)){s.aw+=M.kind=='unit'?.24:.2;let pr=null;try{gsWith(M.gid,()=>{const T=rhOrigTh(M.gid,M.id),st=T&&thStage(T.sid);pr=st&&st.prefs&&st.prefs[M.id]?st.prefs[M.id].s:null})}catch(e){}if(pr!=null&&pr>62&&(s.afT||0)<4){const g=.06*(pr-62)/20;s.af+=g;s.afT=(s.afT||0)+g}}
  // affection never falls because of age alone (only an almost invisible settling over decades)
  s.af=s.af*.99993+.00007*20;
  if(M.teamGone&&!s.tg){s.tg=1;s.af+=4;s.aw+=3}
  s.aw=+rhsCl(s.aw).toFixed(2);s.pk=Math.max(s.pk,s.aw);s.af=+rhsCl(s.af).toFixed(2)});rhsTrigSync()}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{if(S&&S.songs&&dowOf(S.day)==1)rhsWeek()}catch(e){console.error('rhs',e)}return r}}
// ---- player-chosen performances ----------------------------------------------------------------------------------------------
function rhsPerf(gid,id,kind,loc){const s=rhsByKey(gid,id);if(!s)return null;const P=s.pc;const recent=P.log.filter(([d])=>S.day-d<120).length,y=dayDate(S.day).getFullYear(),Y=P.yr[y]=P.yr[y]||[0,0];
 if(kind=='c'){P.cc++;Y[0]++;P.lc=S.day;s.aw+=5.5/(1+.12*recent)}else{P.rs++;Y[1]++;P.lr=S.day;s.aw+=1.4/(1+.08*recent);if(loc!=null&&!P.loc.includes(loc)){P.loc.push(loc);s.aw+=1.2}}
 P.last=S.day;P.log.push(loc!=null?[S.day,kind,loc]:[S.day,kind]);if(P.log.length>120)P.log.shift();s.aw=+rhsCl(s.aw).toFixed(2);s.pk=Math.max(s.pk,s.aw);return s}
// a special concert can bring an old song back: anniversary / graduation concerts, or most of the original lineup on stage together
function rhsConc(C,it,gap,s){if(!s||!s.f||gap<730)return;const now=new Set((it.pos||[]).map(z=>z.m).filter(x=>x!=null)),n=s.f.mem.filter(id=>now.has(id)).length;
 if(s.f.mem.length>=2&&n/s.f.mem.length>=.6)rhsBoost(s,'reun',C.id,.32,S.day,C.name);else if(C.type=='anni'||C.type=='grad')rhsBoost(s,'conc',C.id,.24,S.day,C.name)}
// concerts: once per concert, Request Hour concerts excluded (their setlists are the ranking, not the player's choice)
if(typeof ccPerform=='function'){const f=ccPerform;ccPerform=function(C,p){let pm={};try{if(C&&!C.rh){const P=rhPerfMap();for(const k in P)pm[k]=P[k].last}}catch(e){}const r=f.apply(this,arguments);try{if(C&&!C.rh&&C.type!='rh'&&p&&p.res&&!p.res.err){const set=C.sets[p.res.sid]||ccSetOf(C,p);C.rhSeen=C.rhSeen||{};
  ((set&&set.items)||[]).forEach(it=>{if(it.k!='song'||it.song==null)return;const k=rhsKeyOf(it.gid,it.song);if(C.rhSeen[k])return;C.rhSeen[k]=1;let gap=0;try{const z=rhsByKey(it.gid,it.song);if(z){const L=Math.max(z.pc.last??-1e9,z.born??S.day,pm[k]??-1e9);gap=S.day-L}}catch(e){}rhsConc(C,it,gap,rhsPerf(it.gid,it.song,'c'))})}}catch(e){console.error(e)}return r}}
// roadshows: one performance per roadshow and per song; unique locations kept apart; random setlists excluded
if(typeof rsRun=='function'){const f=rsRun;rsRun=function(ev,part){const r=f.apply(this,arguments);try{if(ev&&ev.d1&&!ev.rhC){ev.rhC=1;if(ev.smode!='random'){const gid=typeof gsAg=='function'?gsAg():null,ids=new Set();[ev.sl1,ev.sl2].forEach(L=>(L||[]).forEach(it=>{if(it&&it.k=='s'&&it.id!=null)ids.add(it.id)}));ids.forEach(id=>rhsPerf(gid,id,'r',ev.loc))}}}catch(e){console.error(e)}return r}}
// promotions: music programs and other bookings where the song is sung
if(typeof xeRun=='function'){const f=xeRun;xeRun=function(r){const o=f.apply(this,arguments);try{if(r&&r.res&&!r.rhP){r.rhP=1;const K=new Set();if(r.ch=='mp'&&r.song!=null)K.add((r.gid??gsAg())+':'+r.song);(r.set||[]).forEach(z=>{if(z&&z.song!=null)K.add(z.gid+':'+z.song)});
  K.forEach(k=>{const [g,i]=k.split(':'),s=rhsByKey(+g,i);if(s){s.aw=+rhsCl(s.aw+(r.ch=='mp'?3:1.2)).toFixed(2);s.pk=Math.max(s.pk,s.aw);s.pr=S.day}})}}catch(e){console.error(e)}return o}}
// a graduation announcement touches only the songs that mean something in that member's career
if(typeof ctAnnounce=='function'){const f=ctAnnounce;ctAnnounce=function(m,o){const r=f.apply(this,arguments);try{if(m&&o&&o.kind!='dismiss'){RHS_MEAN={};const Ms=rhsPoolAll().map(q=>{const M=rhMeta(q);rhsGet(M);return M});rhsGradTrig(m,S.day,Ms)}}catch(e){console.error(e)}return r}}
// after a Request Hour: placed songs are seen again (awareness) and a big Request Hour stage is remembered (a little affection)
{const f=rhClose;rhClose=function(E){const was=E&&E.status;const r=f.apply(this,arguments);try{if(was=='voting'&&E.rank){const N=E.rank.length;E.rank.forEach(z=>{const s=rhsByKey(z.gid,z.id);if(!s)return;s.aw=+rhsCl(s.aw+3+9*(N-z.r+1)/N).toFixed(2);s.rb=Math.min(s.rb||999,z.r);if(z.r<=10&&(s.afR||0)<6){s.af=+rhsCl(s.af+1).toFixed(2);s.afR=(s.afR||0)+1}});}}catch(e){console.error(e)}return r}}
// ---- voting: every fan makes ONE choice, for her own reason ------------------------------------------------------------------
//  Each fan cohort is split into fans with a reason to vote this year (RHS_P): her favorite member, a song she simply loves, her
//  group / team, an old song, something new, or an event. A code goes to the songs that score best for that one reason and taste,
//  so a fan is never counted twice (as a group fan AND a center fan …). Parts of a song's score:
//   A affection · W awareness · C the fan's own favorite in the song · M new-song momentum · T events · G group / team · O old favorite
const RHS_P=['oshi','love','group','old','new','event'];
const RHS_PW={//       A    W    C    M    T    G    O
 oshi:[.95,.5,1.35,.8,1,.6,.2],love:[1.45,.7,.5,.7,.8,.6,.3],group:[1,1,.5,.8,.8,1.7,.2],old:[1.2,.25,.6,0,.9,.7,1.2],new:[.8,1.1,.6,2,.6,.6,0],event:[1,.6,.7,.5,1.9,.7,.3]};
const RHS_PM={casual:[.16,.27,.15,.05,.31,.06],oshi:[.31,.26,.12,.09,.14,.08],dedicated:[.36,.26,.08,.13,.08,.09],hardcore:[.42,.24,.05,.15,.05,.09]};
const rhsHash=s=>((Math.imul(rhSeedN(s)^0x9e3779b9,2654435761)>>>0)%100000)/100000;
// how this song did before, seen from event E: last placing (also below the event's size), first places and years since
function rhsPast(E){const O=new Map(),H=rhS().hist.filter(h=>h.eid!=E.id&&(h.gid==E.gid||(h.groups||[]).some(g=>g.id==E.gid))).sort((a,b)=>a.closed-b.closed);H.forEach((h,hi)=>[...h.rank,...(h.out||[])].forEach(z=>{const o=O.get(z.key)||{n:0,w:[]};o.last=z.r;o.day=h.closed;o.n++;if(z.r==1)o.w.push(h.closed);if(z.r<=h.size)o.st=(o.sc==h.closed?o.st:o.sc!=null&&o.si==hi-1?(o.st||0)+1:1),o.sc=h.closed,o.si=hi;O.set(z.key,o)}));return O}
{const f=rhCtx;rhCtx=function(E){const X=f.apply(this,arguments);try{const now=S.day,r=mulb(rhSeedN(rhsS().sl+E.id+'trend2'));if(!E.trend2){E.trend2={};X.S2.forEach(z=>{E.trend2[z.M.key]=+(((r()+r()+r())/3-.5)*1.1).toFixed(3)})}
  rhsTrigSync();const past=rhsPast(E),cenN=new Map(),firstC=new Map(),genFirst=new Map(),Z=new Map();
  X.S2.forEach(z=>{const s=rhsGet(z.M),F=s.f||{cat:rhsCat(z.M),mem:z.M.mem,cen:z.M.cen};z.s=s;z.cat=F.cat;z.vc=new Set(rhsVC(F.cat,F.mem,F.cen));Z.set(z.M.key,z);z.vc.forEach(id=>cenN.set(id,(cenN.get(id)||0)+1))});
  // first time as Center: only the one song where it happened (title track first when several came out together)
  const ord=c=>c=='main'?0:c=='solo'||c=='duet'?9:1;
  X.S2.filter(z=>z.M.born!=null&&ord(z.cat)<9).sort((a,b)=>a.M.born-b.M.born||ord(a.cat)-ord(b.cat)||(a.M.key<b.M.key?-1:1)).forEach(z=>{z.vc.forEach(id=>{if(!firstC.has(id))firstC.set(id,z.M.key)});const g=z.cenGen;if(g!=null&&z.vc.size&&!genFirst.has(z.M.gid+'|'+g))genFirst.set(z.M.gid+'|'+g,z.M.key)});
  const pops=S.members.filter(m=>m.status!='graduated').map(m=>m.pop||0).sort((a,b)=>a-b),medPop=pops.length?pops[Math.floor(pops.length/2)]:50;
  X.mean=new Map();X.S2.forEach(z=>{const M=z.M,s=z.s,since=M.born!=null?now-M.born:9999;z.aw=s.aw;z.af=s.af;z.fc=[...z.vc].filter(id=>firstC.get(id)==M.key);
   z.A=2.05*s.af/100+(E.trend2[M.key]||0)+(z.nost||0)*.3;
   if(z.vc.size&&s.af>50&&[...z.vc].every(id=>{const m=rhsM(id);return m&&(m.pop||0)<medPop}))z.A+=.12;
   z.W=1.05*Math.log(.08+s.aw/100);
   const fresh=Math.exp(-since/190);z.mo=rhsMo(s,now);z.M_=.85*z.mo+(z.fc.length?.3*fresh:0)+(genFirst.get(M.gid+'|'+z.cenGen)==M.key&&z.vc.size?.28*fresh:0)+(z.newTeam?.25*fresh:0);
   z.trg=rhsTrg(s,now);z.T=Math.min(1.3,z.trg.reduce((a,b)=>a+b[1],0));
   // its Request Hour record: remembered while it is ranked; a song that already won, or is there every year,
   // feels "fulfilled" to some fans, who give their code to another song
   const p=past.get(M.key);let h=0;if(p){const y=Math.max(0,(now-p.day)/365-1);h+=(p.last<=10?.12:p.last<=25?.09:p.last<=60?.04:0)*Math.exp(-y/2);p.w.forEach(d=>{h-=.3*Math.exp(-Math.max(0,(now-d)/365-1)/2.2)});if(p.st>2)h-=.045*Math.min(6,p.st-2)}z.H=h;
   z.O=since>1095?(.35+.65*Math.min(1,since/3650))*s.af/70:0;z.cenN=Math.max(1,...[...z.vc].map(id=>cenN.get(id)||1))})
 }catch(e){console.error(e)}return X}}
rhCohortPref=function(X,s,wk){const E=X.E,ft=RH_TAU[s.ft]?s.ft:'oshi',tau=RH_TAU[ft]*.92,km=RH_KM[ft],sp=RH_SPLIT[ft],k=s.k,me=k!=null?rhsM(k):null,team=me?me.tid:null,pt=k!=null?X.past.get(k):null,kg=k!=null?X.gen.get(k):null,O=s.o||{},longFan=d=>s.born!=null&&d!=null&&s.born<=d+60;
 let fg=null;try{fg=typeof fmPg=='function'?fmPg(s):(k!=null?fdGrpOf(k):s.gs)}catch(e){}
 const oshi=Object.keys(O).filter(j=>O[j]>0).map(Number),np=Math.max(2,Math.min(9,Math.round(2+Math.log2(1+s.n)))),r=mulb(rhSeedN(rhsS().sl+E.id+'|'+s.id+'|'+wk)),D={},src=new Map();
 let mean=null;if(k!=null){mean=X.mean.get(k);if(!mean){mean=rhsMeaning(k,X.S2.map(z=>z.M));X.mean.set(k,mean)}}
 const C=X.S2.map(z=>{let c=0,g=0;const own=fg!=null&&z.M.gid==fg;
  // the fan's own favorite: she picks the songs she likes among them (her taste + the song itself), and codes are shared by all of them
  if(k!=null){const a=rhsHash(rhsS().sl+s.id+'~'+z.M.key),like=Math.max(.5,Math.min(1.5,z.af/52)),w=(mean.get(z.M.key)||{}).w||0;
   if(z.vc.has(k))c+=km*(1.2*(.2+.95*a)*like/Math.sqrt(Math.max(1,z.cenN/2))+.4*w);else if(z.mem.has(k))c+=km*(z.cat=='stage'?.12:z.mem.size<=4?.5:z.mem.size>=12?.18:.32)*(.45+1.1*a)+(w?.2*w*km:0);else if(z.rev.has(k))c+=.2*km*a;
   if(w&&X.ann.has(k))c+=.65*w;if(z.fc.includes(k))c+=.55*Math.exp(-(S.day-(z.M.born??S.day))/190);
   if(team&&z.M.team==team)g+=.2;else if(pt&&z.M.team&&pt.has(z.M.team))g+=z.M.teamGone?.4:.15;if(kg!=null&&z.cenGen==kg&&z.vc.size)c+=.08;if(z.newTeam&&team&&team==z.M.team)g+=.3}
  let oc=0;for(const j of oshi)if(j!==k&&z.vc.has(j))oc+=1;else if(j!==k&&z.mem.has(j))oc+=.45;c+=.2*Math.min(2.5,oc);
  if(own)g+=.35;
  return[z.A+z.H+(longFan(z.born)&&z.born!=null&&S.day-z.born>400?.12:0),z.W,c,z.M_,z.T,g,z.O]});
 const pm=RHS_PM[ft],fixes={};
 for(let p=0;p<np;p++){let u=r(),i=0;while(i<5&&u>=pm[i]){u-=pm[i];i++}if(i==0&&k==null&&!oshi.length)i=1;
  const fix=fixes[i]||(fixes[i]=C.map(c=>{const w=RHS_PW[RHS_P[i]];let t=0;for(let q=0;q<7;q++)t+=c[q]*w[q];return t})),B=[];
  for(let q=0;q<fix.length;q++){const v=fix[q]+tau*rhGumbel(r);if(B.length<3||v>B[2][0]){B.push([v,q]);B.sort((a,b)=>b[0]-a[0]);if(B.length>3)B.pop()}}
  const nz=B.reduce((t,_,j)=>t+sp[j],0);B.forEach(([,q],j)=>{const key=X.S2[q].M.key,v=sp[j]/nz/np;D[key]=(D[key]||0)+v;let a=src.get(key);if(!a)src.set(key,a=[0,0,0,0,0,0]);a[i]+=v})}
 Object.defineProperty(D,'src',{value:src,enumerable:false});return D};
// what is written into the result and never changes afterwards: category, both long-term values, momentum, events, who voted
function rhsSnap(E,key,M){const s=rhsGet(M),a=(E.why||{})[key],t=a?a.reduce((x,y)=>x+y,0):0;return{cat:s.f?s.f.cat:rhsCat(M),aw:Math.round(s.aw),af:Math.round(s.af),mo:+rhsMo(s,E.close??S.day).toFixed(2),trg:rhsTrg(s,E.close??S.day).slice(0,3).map(([id,v])=>[id.split(':')[0],+v.toFixed(2)]),src:t>0?a.map(v=>Math.round(100*v/t)):null}}
// ---- new events: Top 25 by default, sister-group songs included -------------------------------------------------------------
{const f=rhNew;rhNew=function(){const E=f.apply(this,arguments);try{if(E&&E.status=='setup'){E.size=25;E.nperf=1;E.sis=true;if(!E.nameEd)E.name=rhAutoName(E);render()}}catch(e){console.error(e)}return E}}
// ---- full-team theater songs have no Center for Request Hour (the whole team performs; units, solos and duets keep theirs) ----
{const f=rhMeta;rhMeta=function(z){const R=f.apply(this,arguments);try{if(R&&!R.fz){R.fz=1;const F=((S.rhs&&S.rhs.s&&S.rhs.s[R.key])||{}).f;if(F){R.mem=F.mem.slice();R.cen=F.cen.slice();if(F.team&&F.team!=R.team){R.team=F.team;R.teamGone=!!(R.g&&!(R.g.teams||[]).some(t=>t.id==F.team||'n:'+t.name==F.team))}if(F.tn&&!R.teamName)R.teamName=F.tn}if(R.kind=='th'&&R.cen.length&&R.mem.length>2){R.cen0=R.cen;R.cen=[]}}}catch(e){}return R}}
// temporary voting caches are never saved
{const f=rhClose;rhClose=function(E){const r=f.apply(this,arguments);try{if(E){delete E.why;delete E._X;delete E._C;delete E._W;delete E._D}}catch(e){}return r}}
// ---- per-song Request Hour history ------------------------------------------------------------------------------------------
// one edition per year for the song's group (the largest "All songs" edition of that year)
function rhsEditions(gid){const H=rhS().hist.filter(h=>h.gid==gid||(h.groups||[]).some(g=>g.id==gid)),Y={};H.forEach(h=>{const b=Y[h.year];const all=h.cats.includes('all');if(!b||(all&&!b.cats.includes('all'))||(all==b.cats.includes('all')&&h.size>b.size))Y[h.year]=h});return Object.values(Y).sort((a,b)=>a.year-b.year)}
function rhsStats(key){const gid=+String(key).split(':')[0],E=rhsEditions(gid),s=rhsS().s[key],born=s?s.born:null;const L=E.filter(h=>born==null||h.closed>=born).map(h=>{const z=h.rank.find(q=>q.key==key),o=z?null:(h.out||[]).find(q=>q.key==key);return{y:h.year,r:z?z.r:null,o:o?o.r:null,v:z?z.v:o?o.v:0,z,size:h.size}});
 const R=L.filter(x=>x.r!=null);let streak=0;for(let i=L.length-1;i>=0;i--){if(L[i].r!=null)streak++;else break}
 return{L,first:R.length?R[0].y:null,lastY:R.length?R[R.length-1].y:null,cur:L.length?L[L.length-1].r:null,prev:L.length>1?L[L.length-2].r:null,best:R.length?Math.min(...R.map(x=>x.r)):null,years:R.length,streak,no1:R.filter(x=>x.r==1).map(x=>x.y),top3:R.filter(x=>x.r<=3).map(x=>x.y),top10:R.filter(x=>x.r<=10).map(x=>x.y),top25:R.filter(x=>x.r<=25).map(x=>x.y),miss:L.filter(x=>x.r==null).map(x=>x.y)}}
const rhsYr=x=>x.r?'#'+x.r:x.o?`(#${x.o})`:'—';
const rhsEvT=e=>{const L=RHS_TRG[e[1]],i=String(e[2]||'').indexOf(' · '),a=i<0?String(e[2]||''):e[2].slice(0,i);return L&&L.includes(a)?RHL_T(...L)+(i<0?'':e[2].slice(i)):String(e[2]||'')}; // event names follow the current language
function rhsHistHtml(key,title){const st=rhsStats(key),s=rhsS().s[key];if(!s&&!st.L.length)return'';const P=(s&&s.pc)||{cc:0,rs:0,loc:[]},F=s&&s.f,Y=P.yr||{},nm=id=>{const m=rhsM(id);return m?esc(m.name):'—'};
 const kv=[[RHL_T('Latest rank','อันดับล่าสุด'),st.cur?'#'+st.cur:'—'],[RHL_T('Year before','ปีก่อนหน้า'),st.prev?'#'+st.prev:'—'],[RHL_T('Best','สูงสุด'),st.best?'#'+st.best:'—'],[RHL_T('Years ranked','ปีที่ติดอันดับ'),st.years],[RHL_T('In a row','ติดต่อกัน'),st.streak],[RHL_T('#1','อันดับ 1'),st.no1.length?`${st.no1.length} (${st.no1.join(', ')})`:'—'],[RHL_T('Top 3','Top 3'),st.top3.length],[RHL_T('Top 10','Top 10'),st.top10.length],[RHL_T('Top 25','Top 25'),st.top25.length],[RHL_T('Years not ranked','ปีที่ไม่ติดอันดับ'),st.miss.length],[RHL_T('First ranked','ติดครั้งแรก'),st.first||'—'],[RHL_T('Last ranked','ติดครั้งล่าสุด'),st.lastY||'—'],
  [RHL_T('Awareness','การรับรู้'),s?Math.round(s.aw):'—'],[RHL_T('Affection','ความรักของแฟน'),s?Math.round(s.af):'—'],[RHL_T('Concerts (your setlists)','คอนเสิร์ต (เซ็ตลิสต์ที่เลือก)'),P.cc],[RHL_T('Last concert','คอนเสิร์ตล่าสุด'),P.lc!=null?tr(jd(P.lc)):'—'],[RHL_T('Roadshow performances','การแสดงโรดโชว์'),P.rs],[RHL_T('Roadshow locations','สถานที่โรดโชว์'),(P.loc||[]).length],[RHL_T('Last roadshow','โรดโชว์ล่าสุด'),P.lr!=null?tr(jd(P.lr)):'—']];
 let prev=null;const line=st.L.map(x=>{const a=x.r||x.o,b=prev;prev=a;return`<span class="rhsy ${x.r?x.r<=3?'rk3':x.r<=10?'rk10':'':'rk0'}"><small>${x.y}</small><b>${rhsYr(x)}</b>${a&&b&&a!=b?`<i class="${a<b?'rhup':'rhdn'}">${a<b?'↑':'↓'}${Math.abs(a-b)}</i>`:'<i>&nbsp;</i>'}</span>`}).join('');
 const trg=s?rhsTrg(s,S.day).slice(0,3):[],yrs=Object.keys(Y).sort(),loc=(P.loc||[]).map(l=>typeof RSL=='object'&&RSL[l]?RSL[l].n:l),ev=((s&&s.ev)||[]).slice(-6).reverse();
 return`<div class="c rhsrec" data-notr><h4>🎤 Request Hour${title?' · '+esc(title):''}</h4>${F?`<p class="st"><span class="tag">${rhsCatN(F.cat)}</span> ${F.cat!='stage'&&F.cen.length?`${RHL_T('Original center','เซ็นเตอร์ดั้งเดิม')}: ${F.cen.map(nm).join(' & ')} · `:''}${F.mem.length} ${RHL_T('original members','สมาชิกชุดเดิม')}${F.tn?' · '+esc(F.tn):''}</p>`:''}<div class="fbkv">${kv.map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>${line?`<div class="rhsline">${line}</div>${st.L.some(x=>x.o)?`<p class="st">${RHL_T('( ) = placed below the ranking of that year','( ) = ได้คะแนนแต่อยู่นอกอันดับของปีนั้น')}</p>`:''}`:''}
 ${trg.length?`<p class="st">✨ ${RHL_T('On fans\' minds now','กระแสที่แฟนนึกถึงตอนนี้')}: ${trg.map(([id])=>RHL_T(...(RHS_TRG[id.split(':')[0]]||[id,id]))).join(' · ')}</p>`:''}${yrs.length?`<p class="st">${RHL_T('Your performances by year','การแสดงที่คุณเลือกในแต่ละปี')}: ${yrs.map(y=>`${y}: ${RHL_T('concerts','คอนเสิร์ต')} ${Y[y][0]}, ${RHL_T('roadshows','โรดโชว์')} ${Y[y][1]}`).join(' · ')}</p>`:''}${loc.length?`<p class="st">${RHL_T('Roadshow stops','สถานที่ที่เคยแสดง')}: ${loc.map(l=>esc(l)).join(', ')}</p>`:''}${ev.length?`<p class="st">${ev.map(e=>`${tr(jd(e[0]))} — ${esc(rhsEvT(e))}`).join('<br>')}</p>`:''}</div>`}
// song info pop-up (Song Library, single pages)
if(typeof plSongInfo=='function'){const f=plSongInfo;plSongInfo=function(id){const r=f.apply(this,arguments);try{if(ui.mod&&ui.mod.t=='html'){const gid=typeof gsAg=='function'?gsAg():null,o=S.songs[id];if(o&&rhReleased(o)){const key=rhsKeyOf(gid,id);rhsByKey(gid,id);ui.mod.h+=rhsHistHtml(key,'');render()}}}catch(e){console.error(e)}return r}}
// why a song placed where it did: the events around it and the two main reasons of its voters
const RHS_PN={oshi:['fans of its members','แฟนของเมมเบอร์'],love:['love for the song','รักเพลงนี้'],group:['group & team fans','แฟนวงและทีม'],old:['long-time fans','แฟนเพลงเก่า'],new:['new-song buzz','กระแสเพลงใหม่'],event:['this year\'s events','เหตุการณ์ปีนี้']};
function rhsWhyHtml(z){let h='';if(z.trg&&z.trg.length)h+=`<br><span class="rhwhy">✨ ${z.trg.filter(t=>t[1]>=.1).map(t=>RHL_T(...(RHS_TRG[t[0]]||[t[0],t[0]]))).join(' · ')}</span>`;if(z.trg&&!z.trg.some(t=>t[1]>=.1))h='';if(z.src)h+=`<br><small data-notr>${RHL_T('Voters','ผู้โหวต')}: ${z.src.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).slice(0,2).map(([v,i])=>`${RHL_T(...RHS_PN[RHS_P[i]])} ${v}%`).join(' · ')}</small>`;return h}
// ranking presentation: NEW / RETURN / movement, category, original performers and each song's Request Hour record
const RHL_KIND={title:['Title track','เพลงหลัก'],cpl:['Coupling','เพลงรอง'],alb:['Album song','เพลงในอัลบั้ม'],th:['Theater stage song','เพลงสเตจเธียเตอร์'],unit:['Unit song','เพลงยูนิต']};
rhChg=function(z){if(z.prev==null)return z.re?`<span class="rhre">RETURN</span>`:`<span class="rhnew">NEW</span>`;const d=z.prev-z.r;return d>0?`<span class="rhup">↑${d}</span>`:d<0?`<span class="rhdn">↓${-d}</span>`:`<span class="rhsame">→</span>`};
{const f=rhResHtml;rhResHtml=function(E){let h=f.apply(this,arguments);try{if(!E.rank)return h;E.rank.forEach(z=>{const st=rhsStats(z.key),n=z.mem.length,kind=z.cat&&RHS_CAT[z.cat]?RHS_CAT[z.cat]:z.kind=='unit'&&n==1?['Solo','โซโล่']:z.kind=='unit'&&n==2?['Duet','ดูเอ็ท']:RHL_KIND[z.kind]||[z.kind,z.kind];
  const add=` · ${RHL_T(kind[0],kind[1])}${z.prev?` · ${RHL_T('last year','ปีก่อน')} #${z.prev}`:''}${st.best&&st.years>1?` · ${RHL_T('best','สูงสุด')} #${st.best}`:''}${st.years>1?` · ${st.years} ${RHL_T('years','ปี')}${st.streak>1?` (${st.streak} ${RHL_T('in a row','ติดต่อกัน')})`:''}`:''}${rhsWhyHtml(z)}`;
  const mark=`<b>${esc(z.title)}</b><div class="st">`,i=h.indexOf(mark);if(i>=0){const j=h.indexOf('</div>',i+mark.length);if(j>0)h=h.slice(0,j)+add+h.slice(j)}});if(E.auto)h=h.replace(/<p class="st">[^<]*?(valid codes|รหัส)[^<]*/,`<p class="st">${RHL_T(`Fan-club voting · ${E.check.tv.toLocaleString()} votes.`,`โหวตแฟนคลับ · ${E.check.tv.toLocaleString()} โหวต`)}`)}catch(e){console.error(e)}return h}}
// save/load: make sure the store exists
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S){rhsS();if(S.rh&&Array.isArray(S.rh.list))S.rh.list=S.rh.list.filter(E=>!(E.auto&&E.status=='voting'))}}catch(e){}return r}}

// ---- song records: every eligible song with its long-term values and Request Hour history -----------------------------------------
function rhsOpen(key){const z=rhsPoolAll().find(x=>x.key==key);ui.mod={t:'html',h:rhsHistHtml(key,z?z.title:'')};render()}
function rhsRecHtml(gid){const F=ui.rhsF=ui.rhsF||{q:'',c:'',s:'best',p:0},L=rhsPoolAll().filter(z=>z.gid==gid||(!rhsSis(gid)&&rhsSis(z.gid))).map(z=>{const M=rhMeta(z),s=rhsGet(M);return{z,s,st:null,cat:s.f?s.f.cat:rhsCat(M)}}).filter(x=>(!F.q||String(x.z.title).toLowerCase().includes(F.q.toLowerCase()))&&(!F.c||x.cat==F.c));
 L.forEach(x=>x.st=rhsStats(x.z.key));const K={best:(a,b)=>(a.st.best||999)-(b.st.best||999)||b.st.years-a.st.years,last:(a,b)=>(a.st.cur||999)-(b.st.cur||999),years:(a,b)=>b.st.years-a.st.years||(a.st.best||999)-(b.st.best||999),aw:(a,b)=>b.s.aw-a.s.aw,af:(a,b)=>b.s.af-a.s.af,cc:(a,b)=>b.s.pc.cc+b.s.pc.rs-a.s.pc.cc-a.s.pc.rs,nw:(a,b)=>(b.s.born||0)-(a.s.born||0)};L.sort(K[F.s]||K.best);
 const per=20,np=Math.max(1,Math.ceil(L.length/per)),pg=Math.min(F.p|0,np-1),op=(o,c)=>o.map(([k,n])=>`<option value="${k}" ${k==c?'selected':''}>${n}</option>`).join('');
 return`<div class="c rhsall" data-notr><h3>${RHL_T('Song records','บันทึกของแต่ละเพลง')} <small class="st">${L.length}</small></h3><div class="row rhflt"><input placeholder="${RHL_T('Search songs','ค้นหาเพลง')}" value="${esc(F.q)}" onchange="ui.rhsF.q=this.value;ui.rhsF.p=0;render()"><select onchange="ui.rhsF.c=this.value;ui.rhsF.p=0;render()">${op([['',RHL_T('All categories','ทุกหมวด')],...Object.keys(RHS_CAT).map(k=>[k,rhsCatN(k)])],F.c)}</select><select onchange="ui.rhsF.s=this.value;ui.rhsF.p=0;render()">${op([['best',RHL_T('Best rank','อันดับสูงสุด')],['last',RHL_T('Latest rank','อันดับล่าสุด')],['years',RHL_T('Years ranked','จำนวนปีที่ติดอันดับ')],['aw',RHL_T('Awareness','การรับรู้')],['af',RHL_T('Affection','ความรักของแฟน')],['cc',RHL_T('Most performed','แสดงบ่อยสุด')],['nw',RHL_T('Newest','ใหม่สุด')]],F.s)}</select></div>
 ${L.slice(pg*per,pg*per+per).map(x=>`<button class="rhsrow" onclick="rhsOpen('${x.z.key}')"><span><b>${esc(x.z.title)}</b><small>${rhsCatN(x.cat)}${rhsSis(x.z.gid)?' · '+esc((rhGrp(x.z.gid)||{}).name||''):''}</small></span><span class="rhsv"><small>${RHL_T('Best','สูงสุด')}</small><b>${x.st.best?'#'+x.st.best:'—'}</b></span><span class="rhsv"><small>${RHL_T('Latest','ล่าสุด')}</small><b>${x.st.L.length?rhsYr(x.st.L[x.st.L.length-1]):'—'}</b></span><span class="rhsv"><small>${RHL_T('Awareness','รับรู้')}</small><b>${Math.round(x.s.aw)}</b></span><span class="rhsv"><small>${RHL_T('Affection','ความรัก')}</small><b>${Math.round(x.s.af)}</b></span></button>`).join('')||`<p class="st">${RHL_T('No song found.','ไม่พบเพลง')}</p>`}
 ${np>1?`<div class="row rhpg">${pg>0?`<button class="b s" onclick="ui.rhsF.p=${pg-1};render()">‹</button>`:''}<span>${pg+1} / ${np}</span>${pg<np-1?`<button class="b s" onclick="ui.rhsF.p=${pg+1};render()">›</button>`:''}</div>`:''}</div>`}
{const f=V.rh;V.rh=function(){let h=f.apply(this,arguments);try{const E=rhCur(),gid=E?E.gid:gsAg();if(!E||ui.rht=='hist')h+=rhsRecHtml(gid)}catch(e){console.error(e)}return h}}
// one Request Hour a year: a gentle reminder when this year's edition has not been held yet
{const f=V.rh;V.rh=function(){let h=f.apply(this,arguments);try{if(!rhCur()){const gid=gsAg(),y=dayDate(S.day).getFullYear(),H=rhS().hist.filter(x=>x.gid==gid),done=H.some(x=>x.year==y),act=rhS().list.some(e=>e.gid==gid&&e.status!='done');if(H.length&&!act)h=h.replace('<button class="b p rhgo"',`<p class="st" data-notr>${done?RHL_T(`The ${y} edition has been held. Request Hour is an annual event — the next one is for ${y+1}.`,`จัดของปี ${y} ไปแล้ว Request Hour เป็นงานประจำปี ครั้งถัดไปเป็นของปี ${y+1}`):RHL_T(`The ${y} edition has not been held yet.`,`ปี ${y} ยังไม่ได้จัด Request Hour`)}</p>$&`)}}catch(e){}return h}}
// Request Hour concerts: a sister group's song is performed by that sister group (its original members may always return)
function rhsPosOk(it,mid){return!it||!rhsSis(it.gid)||rhsIn(mid,it.gid)||(it.orig||[]).some(z=>z.m==mid)}
{const f=ccPosSet;ccPosSet=function(iid,k,mid){const C=ccCur(),r=C&&C.type=='rh'&&mid!==''&&mid!=null?ccItem(C,iid):null;if(r&&!rhsPosOk(r.it,+mid)){const g=rhGrp(r.it.gid);return toast(RHL_T(`Only members of ${g?g.name:'the sister group'} perform this song at Request Hour.`,`เพลงนี้ใน Request Hour ต้องแสดงโดยเมมเบอร์ของ ${g?g.name:'วงน้องสาว'} เท่านั้น`),'err')}return f.apply(this,arguments)}}
{const lim=f=>function(iid){const C=ccCur(),r=C&&C.type=='rh'?ccItem(C,iid):null;if(!r||!rhsSis(r.it.gid))return f.apply(this,arguments);const P=C.parts;C.parts=P.filter(id=>rhsPosOk(r.it,id));try{return f.apply(this,arguments)}finally{C.parts=P;render()}};ccPosFill=lim(ccPosFill);ccPosAll=lim(ccPosAll)}
