// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Handshake Events: what a meeting does to the fans
// -------------------------------------------------------------------------------------
//  Extends the existing fan cohorts (S.fb.segs, fan3.js); there is no second fan system and nothing is stored per fan.
//  After each event day the cohorts that were at the venue are updated once, from totals:
//   · Meeting quality of the member that day (hsQual: energy, mental condition, morale, variety, charisma, personality,
//     experience, minus long hours and hurried greetings) against what this fan type expects → share of memorable and of
//     disappointing meetings.
//   · Memorable: affinity and loyalty rise; some fans move up (Casual → Regular → Dedicated → Hardcore); some choose her as
//     a new Oshi or as their Kami Oshi. Most fans simply had a nice day.
//   · Disappointing: affinity and loyalty fall a little. The cohort remembers it (s.h['d'+id]); only REPEATED disappointments
//     make many fans change their Kami Oshi, drop an Oshi, step down, stop coming to handshakes (s.h.hx: they still support
//     and buy), lose interest (Dormant) or leave (Former fans). The memory fades every month and good meetings heal it.
//  Counts move between the existing fields, so CD buying, votes, merchandise, popularity and supporters follow by themselves.
// =====================================================================================
const HB_X={casual:44,oshi:49,dedicated:53,hardcore:57},HB_UP={casual:['oshi',.16],oshi:['dedicated',.06],dedicated:['hardcore',.03]},HB_DN={oshi:'casual',dedicated:'oshi',hardcore:'dedicated'};
const hbNew=()=>({good:0,bad:0,ppl:0,up:0,upd:0,uph:0,kc:0,kd:0,og:0,ol:0,dn:0,hx:0,dz:0,lv:0});
function hbKami(s,n,to,why,F,R){n=Math.min(s.n,Math.round(n));if(n<=0||to==null||to==s.k)return 0;const fb=S.fb,old=s.k,a=(s.af||{})[to],t=n>=s.n?s:fbSplit(s,n);t.k=to;t.o=t.o||{};t.u=t.u||{};delete t.o[to];delete t.u[to];if(old!=null){delete t.u[old];t.o[old]=t.n}
 t.af=t.af||{};t.af[to]=fbCl(Math.max(a??50,55)+4);if(old!=null)t.af[old]=fbCl((t.af[old]??50)-(why=='kd'?14:5));if(old!=null){fbLife(old,'kl',t.n);fbLife(old,'og',t.n);const K=old+'>'+to;fb.acc.kmove=fb.acc.kmove||{};fb.acc.kmove[K]=(fb.acc.kmove[K]||0)+t.n;if(R[old])R[old].kl+=t.n}fbLife(to,'kg',t.n);fb.acc.kch=(fb.acc.kch||0)+t.n;F[why]+=t.n;if(R[to])R[to].kg+=t.n;return t.n}
function hbDay(ev,x,part){const P=ev.plan,fb=S.fb;if(!P||P.v!=3||!fb||!Array.isArray(fb.segs))return;const F=P.fx=P.fx||hbNew(),Row=new Map(P.rows.map(r=>[r.mid,r])),R={},n0=fb.segs.length,D=hsDemand(ev,x,P.tickets),sum={};
 D.segs.forEach(([,Z])=>Z.forEach(([id,q])=>{sum[id]=(sum[id]||0)+q}));P.rows.forEach(r=>{R[r.mid]=r.fx=r.fx||{g:0,b:0,n:0,kg:0,kl:0,og:0,ol:0}});
 const kf=id=>{const r=Row.get(id),z=D.M[id];if(!r||!z||!z.ses)return 0;return Math.min(1,(r.own||0)/Math.max(1,z.ses))*(part==1?r.d1:r.d2+r.dx)/Math.max(1,r.inter)},K={};P.rows.forEach(r=>K[r.mid]=kf(r.mid));
 const mates=id=>{const r=Row.get(id);return hsSolo(P.fmt)||!r?[]:P.rows.filter(z=>z.bi==r.bi&&z.mid!=id).sort((a,b)=>(b['q'+part]||0)-(a['q'+part]||0)).slice(0,4)},MT={};P.rows.forEach(r=>MT[r.mid]=mates(r.mid));
 D.segs.forEach(([s,Z])=>{if(!(s.n>0)||!HB_X[s.ft])return;s.h=s.h||{};s.af=s.af||{};const fk=(typeof FB_FK!='undefined'&&FB_FK[s.fk]||[0,1])[1],N=s.n,A={up:0,dn:0,hx:0,dz:0,lv:0,kd:0},kc=[],e0=s.loy;let dl=0;
  Z.forEach(([id,q,pp,rel])=>{const r=Row.get(id),p=Math.min(N,pp*(K[id]||0));if(!r||p<=0)return;const Q=(r['q'+part]??r.q)+fbJit(-6,6),d=Q-HB_X[s.ft]-(e0-50)*.06,g=fbCl(.2+d*.011,.02,.62),b=fbCl(.05-d*.009,.004,.5),G=p*g,B=p*b,dk='d'+id,base=rel=='k'?N:Math.max(1,(rel=='o'?s.o[id]:s.u[id])||1),rep=fbCl(2*(s.h[dk]||0)/base,0,1),w=Math.min(1,p/base),a=fxAf(s,id,rel=='k');
   F.good+=G;F.bad+=B;F.ppl+=p;const f=R[id];f.g+=G;f.b+=B;f.n+=p;s.af[id]=fbCl(a+(g*7-b*9)*w);dl+=(g*4-b*(4+4*rep))*p/N;
   A.up+=G;A.dn+=B*(.004+.09*rep);A.hx+=B*(.03+.2*rep);A.dz+=B*(.002+.035*rep);A.lv+=B*(.001+.045*rep)*(1.35-e0/100);
   if(rel=='u'){const c=Math.min(s.u[id]||0,fbRound(G*.3));if(c>0){s.u[id]-=c;s.o[id]=(s.o[id]||0)+c;F.og+=c;f.og+=c;fbLife(id,'og',c)}const l=Math.min(s.u[id]||0,fbRound(B*(.05+.2*rep)));if(l>0)s.u[id]-=l}
   else if(rel=='o'){const ka=fxAf(s,s.k,1);kc.push([id,G*.05*fk*fbCl(1+(s.af[id]-ka)/40,.15,2.5)]);const l=Math.min(s.o[id]||0,fbRound(B*(.02+.25*rep)));if(l>0){s.o[id]-=l;s.u[id]=(s.u[id]||0)+l;F.ol+=l;f.ol+=l;fbLife(id,'ol',l)}}
   else A.kd+=B*(.004+.18*rep)*Math.max(.4,Math.min(1.6,fk));
   // booth mates and lane mates are met at the same time: a warm one is discovered (follower first, sometimes Oshi at once)
   (MT[id]||[]).forEach(z=>{if(z.mid==s.k)return;const c=Math.min(Math.max(0,s.n-(s.o[z.mid]||0)-(s.u[z.mid]||0)),fbRound(p*Math.max(0,(z['q'+part]||0)-40)*(P.fmt=='hf'?.0002:.0006)));if(c<=0)return;const o=Math.min(c,fbRound(c*.3));if(o){s.o[z.mid]=(s.o[z.mid]||0)+o;F.og+=o;if(R[z.mid])R[z.mid].og+=o;fbLife(z.mid,'og',o)}if(c>o)s.u[z.mid]=(s.u[z.mid]||0)+c-o});
   const m=Math.max(0,Math.min(base,Math.round((s.h[dk]||0)*(1-.4*g*w)+fbRound(B))));if(m)s.h[dk]=m;else delete s.h[dk]});
  s.loy=fbCl(s.loy+dl);s.last=S.day;{const c=Math.min(Math.max(0,s.n-(s.h.hx||0)),fbRound(A.hx));if(c>0){s.h.hx=(s.h.hx||0)+c;F.hx+=c}}
  // fans who change: at most one new cohort per kind of change
  if(kc.length){kc.sort((a,b)=>b[1]-a[1]);const T=kc.reduce((a,z)=>a+z[1],0),n=fbRound(T);if(n>0){let u=Math.random()*T,to=kc[0][0];for(const[id,w]of kc){u-=w;if(u<0){to=id;break}}hbKami(s,Math.min(n,s.o[to]||0),to,'kc',F,R)}}
  {const n=fbRound(A.kd);if(n>0&&s.n>0){const g=fdGrpOf(s.k),C=[...Object.keys(s.o)].map(Number).filter(j=>j!=s.k&&s.o[j]>0&&get(j)&&fdGrpOf(j)==g).sort((a,b)=>fxAf(s,b,0)-fxAf(s,a,0));let to=C[0];if(to==null){const L=P.rows.filter(z=>z.mid!=s.k&&get(z.mid)&&fdGrpOf(z.mid)==g);let T=L.reduce((a,z)=>a+fdAppealW(get(z.mid)),0)*Math.random();for(const z of L){T-=fdAppealW(get(z.mid));if(T<=0){to=z.mid;break}}}hbKami(s,n,to,'kd',F,R)}}
  const up=HB_UP[s.ft];if(up&&s.n>0){const lim={casual:0,oshi:44,dedicated:58}[s.ft],n=Math.min(s.n,fbRound(A.up*up[1]*(s.loy<lim?.25:1)*(.6+.8*(s.eng||50)/100)*({s:.7,n:1,f:1.1}[s.fk]||1)));if(n>0){const t=n>=s.n?s:fbSplit(s,n);t.ft=up[0];t.loy=fbCl(t.loy+5);t.eng=fbCl(t.eng+5);F[up[0]=='oshi'?'up':up[0]=='dedicated'?'upd':'uph']+=t.n;if(t===s)return}}
  const dn=HB_DN[s.ft];if(dn){const n=fbRound(A.dn);if(n>0&&n<s.n){const t=fbSplit(s,n);t.ft=dn;t.loy=fbCl(t.loy-7);t.eng=fbCl(t.eng-5);F.dn+=t.n}}
  {const n=fbRound(A.dz);if(n>0&&n<s.n){const t=fbSplit(s,n);t.pf=t.ft;t.ft='dormant';t.dsince=S.day;t.eng=fbCl(t.eng*.5);F.dz+=t.n}}
  {const n=fbRound(A.lv);if(n>0&&n<s.n)F.lv+=fxFormer(s,n,P.fmt=='two'?'Disappointed at 2-Shot Events':'Disappointed at Handshake Events')}});
 for(const k in F)F[k]=Math.round(F[k]);P.rows.forEach(r=>{for(const k in r.fx)r.fx[k]=Math.round(r.fx[k])});
 fb.ver=(fb.ver||0)+1;if(fb.segs.length>Math.max(500,n0+150))fbMerge();if(FD_DEFER)FD_DIRTY=1;else{fdFixAll();fdWrite()}}
{const f=hsRun2;hsRun2=function(ev,part){const was=ev&&ev['r'+part];const r=f.apply(this,arguments);try{if(ev&&!was&&ev['r'+part]&&ev.plan&&ev.plan.v==3&&!ev['hb'+part]){ev['hb'+part]=1;const x=S.singles.find(s=>s.rid==ev.rid);if(x)hbDay(ev,x,part)}}catch(e){console.error(e)}return r}}
// the memory of bad meetings fades; fans who had stopped coming slowly give it another try
{const f=fbMonthly;fbMonthly=function(){const r=f.apply(this,arguments);try{(S.fb.segs||[]).forEach(s=>{const h=s.h;if(!h)return;for(const k in h)if(k=='hx'||/^d\d+$/.test(k)){h[k]=Math.floor(h[k]*(k=='hx'?.88:.8));if(!(h[k]>0))delete h[k]}})}catch(e){console.error(e)}return r}}
// 1 CD = 1 ticket also for CDs sold later by other systems (election singles sell day by day, Request Hour copies…)
function hsTixAll(){(S&&S.groups||[]).forEach(g=>{(gsCtx(g.id,'singles')||[]).forEach(hsTix)})}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{hsTixAll()}catch(e){console.error(e)}return r}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{hsTixAll()}catch(e){console.error(e)}return r}}
// ---- results ----------------------------------------------------------------------------------------------------------------
function hbHtml(P){const F=P&&P.fx;if(!F)return'';const n=v=>(v||0).toLocaleString(),t=Math.max(1,F.ppl),K=(l,v,c)=>`<div class="c hsk"><small>${l}</small><b>${v}</b>${c?`<span class="st">${c}</span>`:''}</div>`,ok=Math.max(0,F.ppl-F.good-F.bad),pc=v=>Math.round(100*v/t);
 return`<div class="hsfx"><h3>${HS_T('Effect on the fans','ผลต่อแฟนคลับ')}</h3><div class="hsfb" role="img" aria-label="${pc(F.good)}% / ${pc(ok)}% / ${pc(F.bad)}%"><i class="hq1" style="flex:${Math.max(.001,F.good)}"></i><i class="hq2" style="flex:${Math.max(.001,ok)}"></i><i class="hq3" style="flex:${Math.max(.001,F.bad)}"></i></div>
 <div class="hsfl"><span><i class="hq1"></i>${HS_T('Memorable','ประทับใจ')} <b>${pc(F.good)}%</b></span><span><i class="hq2"></i>${HS_T('A nice day','ปกติดี')} <b>${pc(ok)}%</b></span><span><i class="hq3"></i>${HS_T('Disappointed','ผิดหวัง')} <b>${pc(F.bad)}%</b></span></div>
 <div class="hskg">${K(HS_T('Casual → Regular','Casual → Regular'),n(F.up))}${K('Regular → Dedicated',n(F.upd))}${K('Dedicated → Hardcore',n(F.uph))}${K(HS_T('Found a new Oshi','มีโอชิคนใหม่'),n(F.og))}${K(HS_T('Changed Kami Oshi','เปลี่ยนคามิโอชิ'),n(F.kc),HS_T('after a memorable meeting','หลังพบกันแล้วประทับใจ'))}${K(HS_T('Kami Oshi → Oshi','คามิโอชิ → โอชิ'),n(F.kd),HS_T('disappointed by her','ผิดหวังกับเธอ'))}${K(HS_T('Dropped an Oshi','เลิกเป็นโอชิ'),n(F.ol))}${K(HS_T('Less dedicated','ทุ่มเทน้อยลง'),n(F.dn))}${K(HS_T('Stopped coming','เลิกมางานจับมือ'),n(F.hx),HS_T('still support the group','ยังสนับสนุนวงอยู่'))}${K(HS_T('Lost interest','หมดความสนใจ'),n(F.dz))}${K(HS_T('Left the fanbase','เลิกติดตามวง'),n(F.lv))}</div></div>`}
function hbRow(r){const f=r.fx;if(!f||!f.n)return'';const n=v=>(v||0).toLocaleString(),L=[];if(f.kg||f.kl)L.push(`${HS_T('Kami Oshi','คามิโอชิ')} +${n(f.kg)} / −${n(f.kl)}`);if(f.og||f.ol)L.push(`${HS_T('Oshi','โอชิ')} +${n(f.og)} / −${n(f.ol)}`);
 return`<div class="st">${HS_T('Memorable','ประทับใจ')} ${Math.round(100*f.g/f.n)}% · ${HS_T('Disappointed','ผิดหวัง')} ${Math.round(100*f.b/f.n)}%${L.length?'<br>'+L.join(' · '):''}</div>`}
// ---- Fan Community: comments that match what happened ---------------------------------------------------------------------------
Object.assign(CM_I,{
 hsWarm:{tone:'p',who:'oshi',en:["{m} looked me in the eye the whole time at the handshake. Worth every CD","I only had a few seconds and {m} still asked how my week was. How","Went to {m}'s lane nervous, came out smiling like an idiot","{m} was full of energy even at the end of the day. Respect"],th:["{m} มองตาเราตลอดเลยตอนจับมือ คุ้มทุกแผ่นที่ซื้อ","มีเวลาแค่ไม่กี่วิ {m} ยังถามว่าสัปดาห์นี้เป็นไงบ้าง ใจละลาย","เข้าแถวไปแบบตื่นเต้น เดินออกมายิ้มไม่หุบเพราะ {m}","จะหมดวันแล้ว {m} ยังพลังเต็มอยู่เลย นับถือ"]},
 hsNew:{tone:'p',who:'any',en:["Used a spare ticket on {m} and now I have a problem. New Oshi","Did not plan on this but {m} won me over in five seconds","My friend dragged me to {m}'s lane. I understand everything now"],th:["ตั๋วเหลือใบนึงเลยไปแถว {m} สรุปได้โอชิคนใหม่กลับบ้าน","ไม่ได้ตั้งใจเลยนะ แต่ {m} ตกเราในห้าวิ","เพื่อนลากไปแถว {m} ตอนนี้เข้าใจทุกอย่างแล้ว"]},
 hsTired:{tone:'n',who:'oshi',en:["{m} looked so tired today. Please let her rest before the next one","The lane moved so fast I barely heard {m} say thank you","Not going to lie, {m} felt far away today. Hope she's okay","Third time in a row {m} seemed out of it. Management, give her a break"],th:["วันนี้ {m} ดูเหนื่อยมาก ขอให้ได้พักก่อนงานหน้าเถอะ","แถวไหลเร็วมาก แทบไม่ได้ยิน {m} พูดขอบคุณเลย","พูดตรงๆ วันนี้ {m} ดูเหม่อๆ หวังว่าจะไม่เป็นอะไรนะ","เห็น {m} ล้าขนาดนี้แล้วสงสาร ค่ายช่วยจัดคิวให้น้องพักหน่อย"]},
 hsLine:{tone:'u',who:'any',en:["{m}'s queue wrapped around the hall twice","They had to add extra sessions because of {m}'s line","Arrived early and {m}'s lane was already endless"],th:["แถว {m} วนรอบฮอลล์ไปสองรอบ","ต้องเพิ่มรอบเพราะแถว {m} ยาวเกิน","ไปแต่เช้าแล้วนะ แถว {m} ยาวจนมองไม่เห็นปลายแถว"]}});
function hbTalk(ev){const P=ev&&ev.plan;if(!P||P.v!=3)return null;const L=P.rows.filter(r=>get(r.mid)&&r.inter>0),out=[],add=(i,r)=>{if(r&&!out.some(z=>z.sub==r.mid))out.push({i,sub:r.mid,v:{m:r.mid}})};if(!L.length)return null;
 const q=L.slice().sort((a,b)=>b.q-a.q),lo=q[q.length-1];if(q[0].q>=52)add('hsWarm',q[0]);if(lo.q<45)add('hsTired',lo);const nw=L.slice().sort((a,b)=>((b.fx||{}).og||0)+((b.fx||{}).kg||0)-((a.fx||{}).og||0)-((a.fx||{}).kg||0))[0];if(nw&&nw.fx&&nw.fx.og+nw.fx.kg>=5)add('hsNew',nw);
 if(hsSolo(P.fmt)){const t=L.slice().sort((a,b)=>b.inter-a.inter)[0];if(t.ex||t.dh>=6)add('hsLine',t)}if(!out.length)add('hsFun',q[0]);if(P.fmt=='two')out.forEach(o=>o.i=o.i.replace(/^hs/,'tw'));return out}
