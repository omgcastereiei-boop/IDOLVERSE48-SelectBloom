// =====================================================================================
//  General Election, phase 3 — what posters and campaign videos do to the fans, and through them to the votes
// -------------------------------------------------------------------------------------
//  No votes are ever added. Everything goes through what already exists:
//   1. Reception: each poster (8 criteria) and video (10) is judged once from what it really shows, how well that suits
//      the member, and the taste of the public (gkrPoster / gkrVideo). Styles speak to different fans (GKR_AFF).
//   2. Every day until the vote closes (gkrDay): attention rises, spikes and fades, and is shared between all candidates.
//      Attention turns fans of the group into supporters with bsGrow (Bloom Social), a viral hit can bring new casual
//      fans with fbAcquire, a video changes loyalty / engagement of her Kami Oshi cohorts and wakes up some dormant ones.
//   3. Voting: geProf (the buying profile of a fan cohort) changes its chance to take part, the CDs per voter of Dedicated
//      and Hardcore fans, and how fans of several Oshi divide the same budget. Each cohort reacts in its own way: many do
//      not react at all. This file is loaded BEFORE ge-vote4.js, so its limits (take part ≤ 95 %, CDs ≤ what the
//      fan can pay, Casual fans buy none) still close every purchase. CDs → codes → votes stays the only way to a vote.
//  Saved in e.cf: {v, d: first day, l: last day done, c:{[id]:{p,P,v,V,st,q,ht,aw,…}}}; a summary goes to m.geRec[].cf.
// =====================================================================================
const gkrC=(v,a=0,b=100)=>Math.max(a,Math.min(b,v)),gkrH=(...a)=>mulb(gv3H(a.join('|'))),gkrSk=v=>Math.min(1,(+v||0)/((+v||0)>100?1000:100));
const GKR_P=[['Visual appeal','ความสวยงามของภาพ'],['Originality','ความแปลกใหม่'],['Outfit','ชุดและสไตลิ่ง'],['Concept suits the member','คอนเซ็ปต์เหมาะกับตัว'],['Composition','การจัดภาพ'],['Colours','สีและฉากหลัง'],['Personality','สื่อบุคลิก'],['Finish','ความเป็นมืออาชีพ']];
const GKR_V=[['Sincerity','ความจริงใจ'],['Personality','ความเป็นตัวเอง'],['Speaking','การพูดสื่อสาร'],['Emotion','พลังทางอารมณ์'],['Creativity','ความคิดสร้างสรรค์'],['Entertainment','ความสนุก'],['Ambition','ความมั่นใจและเป้าหมาย'],['Personal history','เชื่อมกับเรื่องของตัวเอง'],['Bond with fans','สายใยกับแฟน'],['Public reception','กระแสตอบรับ']];
const GKR_ST={sincere:['Sincere','จริงใจ'],funny:['Entertaining','สนุกเฮฮา'],ambition:['Ambitious','ประกาศเป้าหมาย'],comeback:['Comeback story','ขอแก้มือ'],creative:['Creative','แปลกใหม่'],calm:['Straightforward','เรียบง่ายตรงไปตรงมา']};
// how much more / less likely each fan type is to be moved by a style
const GKR_AFF={sincere:{oshi:.05,dedicated:.14,hardcore:.05},funny:{oshi:.16,dedicated:0,hardcore:-.08},ambition:{oshi:-.05,dedicated:.06,hardcore:.2},comeback:{oshi:0,dedicated:.16,hardcore:.18},creative:{oshi:.14,dedicated:.03,hardcore:0},calm:{oshi:0,dedicated:.03,hardcore:0}};
const GKR_MOOD={Genki:['vivid','pastel','duo'],Cool:['dark','grey','jewel','duo'],Shy:['pastel','cream','dusk'],Elegant:['jewel','cream','dusk','dark'],Airhead:['pastel','vivid','duo'],Serious:['grey','cream','dark','jewel']},GKR_OFF={Genki:['dark','grey'],Cool:['pastel'],Shy:['vivid','dark'],Elegant:['vivid'],Airhead:['dark','jewel'],Serious:['duo','vivid']};
const GKR_AP={letter:'sincere',thanks:'sincere',honest:'sincere',story:'sincere',show:'sincere',plain:'calm',hobby:'calm',vow:'ambition',news:'funny',hide:'funny',quiz:'funny',tongue:'funny',drink:'funny',plush:'funny',luck:'creative',draw:'creative',song:'creative',move:'creative',stare:'creative',whisper:'creative',train:'ambition'};
// ---- 1. reception ---------------------------------------------------------------------------------------------------------------------------
function gkrPoster(e,id,m,z){const r=gkrH(e.id,'po',id),N=s=>gv3N(r)*s,c=z.p,ps=m.pers,o=Object.entries(e.cm.c);let mx=0;o.forEach(([j,y])=>{if(j!=id){const s=gkcSimP(c.k,y.p.k);if(s>mx)mx=s}});let ct=.3;try{ct=Math.abs(czoLum(gkcMain(gkcOpen(z.o))||'#fff')-czoLum(c.P.a))}catch(x){}
 const s=[44+gkrSk(m.cha)*24+N(9),96-mx*135+N(6),52+((GKC_TASTE[ps]||[]).includes(c.k[8])?13:0)+N(11),52+((GKR_MOOD[ps]||[]).includes(c.md)?13:(GKR_OFF[ps]||[]).includes(c.md)?-15:0)+N(8),57-(c.fr=='full'&&c.cp!='solo'?7:0)+N(11),46+ct*32+N(9),51+((GKC_EXP[ps]||[]).includes(EXS_GRP[c.ex])?11:-3)+N(8)];s.push((s[2]+s[4]+s[5])/3+N(6));
 const W=[.18,.15,.12,.18,.11,.09,.11,.06],a=s.reduce((t,x,i)=>t+x*W[i],0);return{p:s.map(x=>Math.round(gkrC(x,4,99))),P:Math.round(gkrC(50+(a-56)*2.300+N(8),6,97))}}
function gkrVideo(e,id,m,z,hi){const r=gkrH(e.id,'vi',id),N=s=>gv3N(r)*s,v=z.v,pi=['Genki','Cool','Shy','Elegant','Airhead','Serious'].indexOf(m.pers),w=((GKCA[v.ap]||{}).w||[])[Math.max(0,pi)]??2,pool=v.bt.map(b=>b[0].split('.')[0]),has=(...k)=>pool.some(x=>k.includes(x)),sk=m.skl||{},mh=(m.wel&&m.wel.mh)??70,loy=m.loy??50,pop=m.pop||0;
 let st=GKR_AP[v.ap]||'calm';if(st!='funny'&&has('fell','unrank'))st='comeback';else if(st=='calm'&&has('hi1'))st='ambition';
 const own=pool.filter(k=>['first','unrank','fell','rose','one','top','forced','lowpop','bigpop','anx','vet','newb','center','nosen','sen','friend','dream','loyal'].includes(k)).length,S_=st=='sincere'||st=='comeback',F_=st=='funny',C_=st=='creative';
 // a claim far above her standing, or a joke that misses: some take it badly
 const q=(has('hi1')&&pop<hi&&!(v.f.b&&v.f.b<=16)?r()<.34:F_&&w<2?r()<.2:r()<.03)?1:0;
 const s=[46+w*4+(S_?10:0)+(loy-50)*.15-q*16+N(8),40+w*8+N(8),36+gkrSk(sk.va)*40+(mh-60)*.15+N(8),42+(S_?15:F_?-4:0)+(has('fell','unrank','anx','forced')?6:0)+N(11),46+(C_?15:F_?6:0)+(v.en.k=='l'?3:0)+N(10),40+(F_?17:C_?9:0)+gkrSk(sk.va)*16+N(10),40+(has('hi1')?20:has('mid')?7:0)+(mh-60)*.2+N(8),34+own*9+N(7),42+(has('fans','team')?11:0)+(has('ask')?5:0)+(loy-50)*.12+N(8)];
 if(v.ap=='song')s[5]+=(gkrSk(sk.vo)-.45)*30;if(v.ap=='move')s[5]+=(gkrSk(sk.da)-.45)*30;
 // a style is judged for what it tries to be
 const WT={sincere:[3,2,1,3,1,0,1,2,2],funny:[1,2,2,0,2,4,1,0,1],ambition:[2,1,2,1,1,1,4,2,1],comeback:[3,1,1,3,0,0,2,4,2],creative:[1,2,1,1,4,3,1,0,1],calm:[3,3,2,1,1,1,1,2,2]}[st],a=WT.reduce((t,x,i)=>t+x*s[i],0)/WT.reduce((t,x)=>t+x,0);
 const V=gkrC(50+(a-54)*2+N(9)-q*13,5,98);s.push(V+N(3));return{v:s.map(x=>Math.round(gkrC(x,3,99))),V:Math.round(V),st,q}}
// ---- 2. the days after the release --------------------------------------------------------------------------------------------------------------
const gkrOn=e=>!!(e&&e.cm&&e.cm.c&&(e.ap?e.ap.st=='closed':1)&&(e.st=='voting'||e.vStart==null||S.day<=e.vEnd)&&!e.final&&e.st!='done'&&e.st!='closed'&&e.st!='scheduled'&&e.st!='ceremony');
function gkrStart(e){const ids=Object.keys(e.cm.c),P=ids.map(i=>(get(+i)||{}).pop||0).sort((a,b)=>b-a),hi=P[Math.floor(P.length*.2)]||60,C={};
 ids.forEach(id=>{const m=get(+id);if(!m)return;try{const z=e.cm.c[id];C[id]={...gkrPoster(e,id,m,z),...gkrVideo(e,id,m,z,hi),ht:0,aw:0,en:0,pos:0,neg:0,nu:0,nf:0,mo:0,pa:0,f0:m.fans||0,h:[]}}catch(x){console.error('reception',id,x)}});
 // unusual videos that become a talking point far outside her own fans: few, and not always the best ones
 const r=gkrH(e.id,'viral'),n=Math.max(1,Math.round(ids.length*.04));Object.keys(C).map(id=>{const c=C[id];return[id,(c.v[4]+c.v[5]+c.v[3])/3*.7+c.V*.3+(c.st=='creative'||c.st=='funny'?8:0)+r()*40]}).sort((a,b)=>b[1]-a[1]).slice(0,n).forEach(x=>{if(C[x[0]].V>=48&&r()<.8)C[x[0]].vi=1});
 const gap=e.vStart!=null?e.vStart-S.day:9;return e.cf={v:1,d:S.day,vd:S.day+(gap>=2?2:1),l:S.day-1,c:C,ut:{}}}
const gkrSegs=id=>(S.fb&&S.fb.segs||[]).filter(s=>s.k==id&&s.n>0);
// one cohort's answer to her campaign: 1 moved, -1 put off, 0 no reaction (the same all through the election)
const GKR_RE=new Map();
function gkrRe(e,s,id,c){const k=e.id+'|'+s.id+'|'+id+'|'+s.ft;let z=GKR_RE.get(k);if(z!=null)return z;const r=gkrH('gkr',k),x=r(),loy=(s.loy??40)/100,ft=s.ft=='collector'?'hardcore':s.ft,aff=(GKR_AFF[c.st]||{})[ft]||0,Q=c.V*.75+c.P*.25;
 const up=gkrC(.2+(Q-50)/85+aff+(loy-.5)*.15-c.q*.1,.02,.72),dn=gkrC((46-Q)/110+c.q*.16-loy*.16,0,.3);z=x<up?1:x<up+dn?-1:0;if(GKR_RE.size>60000)GKR_RE.clear();GKR_RE.set(k,z);return z}
function gkrDay(e){if(!gkrOn(e))return;const F=e.cf&&e.cf.c?e.cf:gkrStart(e);if(F.l>=S.day)return;F.l=S.day;const d=S.day-F.d,vid=S.day==F.vd||S.day>F.vd&&!F.vr,C=F.c,ids=Object.keys(C).filter(id=>{const m=get(+id);return m&&m.status!='graduated'&&(e.parts||[]).includes(+id)});if(!ids.length)return;
 const avF=Math.max(60,ids.reduce((a,id)=>a+(get(+id).fans||0),0)/ids.length),day=[];let touched=0;
 if(!F.pr){F.pr=1;ids.forEach(id=>{const c=C[id];c.ht=gkrC(14+(c.P-42)*.55);gkrSegs(+id).forEach(s=>{s.eng=fbCl((s.eng??50)+gkrC((c.P-46)*.05,-.5,2.2))});c.en+=gkrC((c.P-46)*.05,-.5,2.2)})}
 if(vid){F.vr=1;ids.forEach(id=>{const c=C[id],m=get(+id);c.ht=gkrC(c.ht+6+(c.V-42)*.7+(c.vi?36:0)+c.q*12);let n=0,t=0;gkrSegs(+id).forEach(s=>{const z=gkrRe(e,s,+id,c),b=z>0?[1+c.V/50,2+c.V/24]:z<0?[-1.2,-2]:[0,.4];s.loy=fbCl((s.loy??50)+b[0]);s.eng=fbCl((s.eng??50)+b[1]);n+=s.n;t+=s.n*b[1];
    // inactive supporters come back
    if(s.ft=='dormant'&&c.V>58){const k=Math.min(s.n,fbRound(s.n*(c.V-55)/45*.07));if(k>0){const u=k>=s.n?s:fbSplit(s,k);u.ft='oshi';u.eng=fbCl(Math.max(u.eng||0,48));c.bk=(c.bk||0)+k}}});
   c.en+=n?t/n:0;if(c.q)try{bsLeave(m,.02,.01,.002,'x')}catch(x){}try{pdyHeat(+id,c.vi?gkcJ(7,13):c.q?-gkcJ(1,3):gkrC((c.V-50)*.08,-1.5,3.5))}catch(x){}
   if(c.vi)try{const k=Math.round(Math.min((S.fans||0)*.004,120+avF*.5)*gkcJ(.6,1.1));if(k>0){fbAcquire(k,{mid:+id,org:'Election campaign video'});c.cas=(c.cas||0)+k}}catch(x){console.error(x)}});touched=1}
 // attention: fades, is renewed by talk, and everybody fights for the same public
 const top=ids.map(id=>C[id].ht).sort((a,b)=>b-a).slice(0,12).reduce((a,b)=>a+b,0)/12,cr=gkrC(1.25-top/130,.55,1.1),pre=(e.prelim||[]).some(p=>p.day==S.day-1);
 ids.forEach(id=>{const c=C[id],m=get(+id),Q=F.vr?c.V*.7+c.P*.3:c.P;if(d>0){c.ht*=vid?1:c.ht>45?.9:.945;const t=.035+Math.max(0,Q-45)/900+(pre?.1:0);if(Math.random()<t){const k=gkcJ(5,15)*(.5+Q/100);c.ht=gkrC(c.ht+k);if(k>11)day.push(['talk',id])}}
  const x=c.ht*cr;c.aw=gkrC(c.aw+x*.045*(1-c.aw/100)*(1.25-.5*gkrC((m.fans||0)/avF/3,0,1)));
  const A=(avF*.05+(m.fans||0)*.05)*x/45*gkcJ(.7,1.3),pn=gkrC(.1+(50-Q)/170+c.q*.2,.03,.6),pp=gkrC(.3+Q/210-c.q*.1,.15,.8);c.neg+=Math.round(A*pn);c.pos+=Math.round(A*pp);c.nu+=Math.round(A*Math.max(0,1-pn-pp));
  // attention makes supporters: every third day, like Bloom Social
  if((S.day+(+id))%3==0&&Q>44&&x>4&&S.fb&&Array.isArray(S.fb.segs)){const g=Math.sqrt(avF*Math.max(30,m.fans||0))*.02*(x/50)*(Q-40)/25;const b=(m.fans||0);if(g>=.3)try{const u0=bsDev(+id).c.u||0;bsGrow(m,g);c.nf+=Math.max(0,(bsDev(+id).c.u||0)-u0);touched=1}catch(z){console.error(z)}}
  if(d%3==0){c.h.push(Math.round(c.ht));if(c.h.length>24)c.h=c.h.filter((_,i)=>i%2==0)}c.pk=Math.max(c.pk||0,Math.round(c.ht))});
 if(touched)try{bsFanDone()}catch(x){console.error(x)}
 if(e.st=='voting'&&(!F.pd||S.day-F.pd>=5||S.day==e.vEnd-1))gkrPart(e);
 try{gkrTalk(e,F,ids,d,vid,day)}catch(x){console.error('campaign talk',x)}}
// how motivation and real participation of her fans compare with the same fans without any campaign (never any votes)
let GKR_OFFSW=0;
function gkrPart(e){const F=e.cf,sum=()=>{const M={};geProfs(e).forEach(P=>{const w=P.n*P.p*P.q;for(const j in P.sh)if(j!='_f')M[j]=(M[j]||0)+w*P.sh[j]});return M};F.pd=S.day;const a=sum();let b;GKR_OFFSW=1;try{b=sum()}finally{GKR_OFFSW=0}
 const live=new Map();for(const id in F.c)if(b[id]>0)F.c[id].pa=Math.round(((a[id]||0)/b[id]-1)*100);geSegs().forEach(s=>{const c=s.k!=null&&F.c[s.k];if(!c||!(s.n>0)||s.ft=='casual'||s.ft=='dormant')return;const z=live.get(s.k)||[0,0];z[0]+=s.n;z[1]+=s.n*gkrRe(e,s,s.k,c);live.set(s.k,z)});live.forEach((z,id)=>F.c[id].mo=Math.round(z[1]/z[0]*100))}
// ---- 3. the buying decision of a cohort -------------------------------------------------------------------------------------------------------------
{const f=geProf;geProf=function(e,s,PS){const P=f.apply(this,arguments);if(GKR_OFFSW||!P||!e||!e.cf||!e.cf.c||!e.cf.pr||s.id=='g0')return P;try{const C=e.cf.c,ft=s.ft=='collector'?'hardcore':s.ft,fr=c=>gkrC(.5+c.ht/90,.5,1.1);
  if(P.kc!=null&&C[P.kc]){const c=C[P.kc],k=fr(c),Q=c.V*.75+c.P*.25;if(e.cf.vr){const z=gkrRe(e,s,P.kc,c);if(z>0){const u=gkrC((Q-35)/60,.15,1);P.p=Math.min(.97,P.p*(1+(.08+.24*u)*k));if(ft=='dedicated'||ft=='hardcore')P.q=1+(P.q-1)*(1+(.05+(ft=='hardcore'?.24:.15)*u)*k)}else if(z<0)P.p*=1-.1*k}
   else P.p*=1+gkrC((c.P-50)/100,-.3,.4)*.08*k}
  // the same budget, divided differently: another Oshi whose campaign reached her
  if(P.sh&&P.kc!=null){const own=C[P.kc]?C[P.kc].V*.7+C[P.kc].P*.3:50;let b=null,bs=12;for(const j in P.sh){if(j=='_f'||+j===P.kc||!C[j])continue;const u=C[j].V*.7+C[j].P*.3+C[j].ht*.12-own;if(u>bs&&gkrH('gks',e.id,s.id,j)()<.3){bs=u;b=j}}
   if(b&&P.sh[P.kc]>0){const g=Math.min(.1,bs*.0022)*P.sh[P.kc];P.sh={...P.sh};P.sh[P.kc]-=g;P.sh[b]+=g}}
 }catch(x){console.error(x)}return P}}
// fans of the group without an Oshi notice whoever is talked about
{const f=geFloatW;geFloatW=function(e){const W=f.apply(this,arguments);if(!GKR_OFFSW&&e&&e.cf&&e.cf.c)for(const id in W){const c=e.cf.c[id];if(c)W[id]*=1+c.ht*.003+c.aw*.0015}return W}}
// ---- 4. history ------------------------------------------------------------------------------------------------------------------------------------------
function gkrArch(e){const F=e.cf;if(!F||!F.c||F.ar||e.st!='done')return;const all=id=>get(+id)||(S.alumni||[]).find(x=>x.id==id);for(const id in F.c){const m=all(id),c=F.c[id],r=m&&(m.geRec||[]).find(h=>h.eid==e.id);if(r)r.cf=[c.P,c.V,c.st,c.pk||0,c.mo,c.pa]}F.ar=1;delete F.ut;const L=geS().list.filter(z=>z.cf&&z.cf.c&&z.cf.ar);L.slice(0,-GKC_KEEP).forEach(z=>delete z.cf.c)}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{(S.groups||[]).forEach(g=>{if(!g||g.dis)return;const G=gsCtx(g.id,'ge'),L=G&&G.list;if(L&&L.some(e=>gkrOn(e)||e.cf&&e.cf.c&&!e.cf.ar&&e.st=='done'))gsWith(g.id,()=>geS().list.forEach(e=>{try{gkrOn(e)?gkrDay(e):gkrArch(e)}catch(x){console.error('campaign effect',x)}}))})}catch(x){console.error(x)}return r}}
// ---- 5. what fans say -----------------------------------------------------------------------------------------------------------------------------------------
// {n} her, {o} another candidate, {ap} idea of the video, {m} mood of the poster, {l} a line from her own video, {t} team, {r} last rank
const GKR_MD={pastel:['soft pastel','พาสเทลหวาน ๆ'],vivid:['loud, bright','สีจัดจ้าน'],dark:['dark','โทนมืด'],cream:['cream and quiet','โทนครีมนิ่ง ๆ'],grey:['almost colourless','โทนเทาเรียบ'],duo:['two-colour','สองสีตัดกัน'],dusk:['twilight','โทนพลบค่ำ'],jewel:['deep jewel','โทนอัญมณีเข้ม']};
const GKR_TX={
 pP0:[['{n}\'s election poster is unreal. I have been staring at it for ten minutes.','โปสเตอร์เลือกตั้งของ {n} สวยเกินจริงมาก นั่งจ้องมาสิบนาทีแล้ว'],['Saved {n}\'s poster as my lock screen before I even finished reading the list.','ยังอ่านรายชื่อไม่จบเลย แต่ตั้งโปสเตอร์ {n} เป็นหน้าจอไปแล้ว']],
 pP1:[['Nobody else has a poster like {n}\'s this year.','ปีนี้ไม่มีใครมีโปสเตอร์แบบ {n} เลยสักคน'],['I scrolled past forty posters and stopped at {n}\'s. That says enough.','เลื่อนดูโปสเตอร์มาหลายสิบใบ มาหยุดที่ {n} ใบเดียว จบนะ']],
 pP2:[['Who dressed {n} for the poster? Give that person a raise.','ใครเลือกชุดในโปสเตอร์ให้ {n} ขึ้นเงินเดือนให้คนนั้นเลย'],['Did not expect that outfit on {n} at all, and now I cannot imagine anything else.','ไม่คิดเลยว่า {n} จะมาในชุดนี้ แต่พอเห็นแล้วนึกชุดอื่นไม่ออกเลย']],
 pP3:[['The {m} poster is exactly who {n} is.','โปสเตอร์{m}ใบนี้คือ {n} ชัด ๆ เลย'],['They finally understood {n}. This concept is perfect.','ในที่สุดก็มีคนเข้าใจ {n} สักที คอนเซ็ปต์นี้ใช่มาก']],
 pP4:[['The layout of {n}\'s poster! The photographer knew what they were doing.','การจัดภาพโปสเตอร์ของ {n} ดีมาก ช่างภาพรู้งานสุด ๆ']],
 pP5:[['The colours on {n}\'s poster are so good together.','สีในโปสเตอร์ของ {n} เข้ากันดีมาก']],
 pP6:[['You can tell what {n} is like from the poster alone.','ดูแค่โปสเตอร์ก็รู้เลยว่า {n} เป็นคนยังไง']],
 pP7:[['{n}\'s poster could hang in a station tomorrow. So well made.','โปสเตอร์ของ {n} เอาไปติดสถานีรถไฟพรุ่งนี้ยังได้ งานเนี้ยบมาก']],
 nP0:[['{n} looks better than this in every selfie. What happened with the poster?','เซลฟี่ของ {n} ยังสวยกว่านี้ทุกใบเลย โปสเตอร์เป็นอะไรไป']],
 nP1:[['{n}\'s poster is fine, but I feel like I have seen it before.','โปสเตอร์ของ {n} ก็โอเคนะ แต่รู้สึกเหมือนเคยเห็นมาแล้ว']],
 nP2:[['Not sure about that outfit on {n}.','ชุดในโปสเตอร์ของ {n} ยังไม่ค่อยโดนอะ']],
 nP3:[['The {m} concept does not suit {n}, sorry.','ขอโทษนะ แต่คอนเซ็ปต์{m}ไม่เข้ากับ {n} เลย'],['That is not {n}. Whoever picked this concept never watched a show.','นี่ไม่ใช่ {n} อะ คนเลือกคอนเซ็ปต์ไม่เคยดูโชว์แน่เลย']],
 nP4:[['So much going on in {n}\'s poster that I lost {n}.','โปสเตอร์ของ {n} ของเยอะจนหา {n} ไม่เจอ']],
 nP5:[['The outfit and the background are fighting on {n}\'s poster.','ชุดกับฉากหลังในโปสเตอร์ของ {n} ตีกันมาก']],
 nP6:[['{n} looks like a different person on the poster, and not in a good way.','ในโปสเตอร์ {n} ดูเป็นคนละคนเลย แบบที่ไม่ค่อยดีด้วย']],
 nP7:[['{n}\'s poster looks rushed.','โปสเตอร์ของ {n} ดูรีบทำไปหน่อย']],
 uP:[['{n} with a {m} poster and {o} with a completely different mood. Which one would you hang up?','{n} มาโปสเตอร์{m} ส่วน {o} มาคนละอารมณ์เลย ใครจะเอาใบไหนไปแปะห้อง'],['Spent the evening comparing posters. {n}\'s has more small details than you notice at first.','นั่งเทียบโปสเตอร์ทั้งคืน ของ {n} มีรายละเอียดซ่อนเยอะกว่าที่เห็นตอนแรก'],['Did anyone expect a {m} poster from {n}?','มีใครคิดไหมว่า {n} จะมาโปสเตอร์{m}']],
 newP:[['Who is {n}? The poster made me look up the whole profile.','{n} คือใครอะ เห็นโปสเตอร์แล้วไปนั่งอ่านโปรไฟล์ยาวเลย'],['I never really noticed {n} before this poster. My loss.','ก่อนหน้าโปสเตอร์ใบนี้ไม่เคยสังเกต {n} เลย พลาดเอง']],
 sincere:[['“{l}” I was not ready for {n} to say that.','“{l}” ไม่ได้เตรียมใจมาฟัง {n} พูดแบบนี้เลย'],['Watched {n}\'s video on the train and had to look out of the window.','ดูคลิปหาเสียงของ {n} บนรถไฟ ต้องหันไปมองนอกหน้าต่างแทน'],['{n} did not ask for pity, just said it straight. That is why I vote.','{n} ไม่ได้ขอความสงสาร แค่พูดตรง ๆ นี่แหละเหตุผลที่โหวตให้']],
 funny:[['I came for an election speech and {n} gave me “{ap}”. I am crying.','ตั้งใจมาฟังหาเสียง {n} ให้ “{ap}” มาแทน ขำจนน้ำตาไหล'],['Showed {n}\'s video to my sister who does not follow idols. She asked for the next one.','เปิดคลิป {n} ให้พี่สาวที่ไม่ตามไอดอลดู ถามหาคลิปต่อไปเลย'],['“{l}” — {n}, in an official election video.','“{l}” พูดโดย {n} ในคลิปหาเสียงทางการนะทุกคน']],
 ambition:[['“{l}” {n} said it out loud. Now it is our job.','“{l}” {n} พูดออกมาแล้ว ที่เหลือหน้าที่พวกเรา'],['{n} looked straight into the camera and named the goal. Hardcore fans, we have work to do.','{n} มองกล้องแล้วบอกเป้าหมายตรง ๆ สายเปย์เตรียมตัว งานเข้าแล้ว']],
 comeback:[['{n} talked about the last result without hiding anything. We are fixing that this year.','{n} พูดถึงผลครั้งก่อนแบบไม่ปิดบังเลย ปีนี้เราจะแก้ให้เอง'],['“{l}” Never again. Everybody who stopped voting for {n}, come back.','“{l}” จะไม่ให้เกิดขึ้นอีก ใครที่เลิกโหวตให้ {n} ไปแล้ว กลับมาเถอะ']],
 creative:[['{n} turned an election video into “{ap}” and it works?!','{n} ทำคลิปหาเสียงเป็น “{ap}” แล้วมันดันเวิร์ก?!'],['Of all the videos, {n}\'s is the one people will still talk about next year.','ในบรรดาคลิปทั้งหมด คลิปของ {n} คือคลิปที่ปีหน้าคนยังพูดถึงแน่']],
 calm:[['No tricks, just {n} talking. I liked it more than the loud ones.','ไม่มีลูกเล่นอะไร แค่ {n} นั่งคุย แต่ชอบมากกว่าคลิปที่จัดเต็มอีก'],['{n}\'s video feels like a talk after a show. Very {n}.','คลิปของ {n} เหมือนคุยกันหลังจบโชว์ เป็น {n} มาก ๆ']],
 nq:[['“{l}” Is {n} serious? That sounded arrogant.','“{l}” {n} พูดจริงเหรอ ฟังแล้วดูมั่นเกินไปหน่อยนะ'],['{n}\'s video rubbed me the wrong way, and I am a fan.','เป็นแฟน {n} นะ แต่คลิปนี้ฟังแล้วขัดหูจริง ๆ'],['People are overreacting to {n}\'s video. It is confidence, not disrespect.','คนดราม่าคลิป {n} เกินไป นั่นมั่นใจ ไม่ใช่ไม่ให้เกียรติใคร']],
 nV:[['{n}\'s video did not tell me why I should vote.','ดูคลิป {n} จบแล้วยังไม่รู้เลยว่าทำไมต้องโหวต'],['I love {n} but that video was hard to sit through.','รัก {n} นะ แต่คลิปนี้ดูจนจบยากอยู่'],['{o} spoke with so much more feeling than {n}.','{o} พูดได้มีอารมณ์ร่วมกว่า {n} เยอะเลย']],
 uV:[['{n} went for “{ap}”, {o} went for “{ob}”. This year\'s videos are all over the place and I love it.','{n} มาแนว “{ap}” ส่วน {o} มา “{ob}” คลิปปีนี้หลากหลายดี ชอบ'],['My guess: {n}\'s video will be the one clipped everywhere by next week.','เดาว่าอาทิตย์หน้าคลิปของ {n} จะโดนตัดไปลงทุกที่'],['Has anyone noticed {n} wears the same outfit as on the poster? It looks different when {n} moves.','มีใครสังเกตไหมว่า {n} ใส่ชุดเดียวกับในโปสเตอร์ พอขยับแล้วดูคนละฟีลเลย']],
 viral:[['{n}\'s election video is all over my timeline and half of these people do not even follow the group.','คลิปหาเสียงของ {n} เต็มไทม์ไลน์เลย ครึ่งหนึ่งไม่ได้ตามวงด้วยซ้ำ'],['My coworker sent me {n}\'s video. My COWORKER.','เพื่อนร่วมงานส่งคลิป {n} มาให้ดู เพื่อนร่วมงานนะ!']],
 talk:[['Still thinking about {n}\'s video. Watch it again before you use your codes.','ยังคิดถึงคลิปของ {n} อยู่เลย ก่อนใช้โค้ดโหวตลองกลับไปดูอีกรอบนะ'],['{t} fans, we are putting together a voting project for {n}. Small budgets welcome.','แฟน {t} เรากำลังรวมโปรเจกต์โหวตให้ {n} งบน้อยก็มาด้วยกันได้'],['{n}\'s poster is up at our local record shop now. Fans made it happen.','โปสเตอร์ {n} ขึ้นที่ร้านซีดีแถวบ้านแล้ว แฟน ๆ ช่วยกันเอง']],
 war:[['{o} fans, please stop comparing. {n}\'s video has its own charm.','แฟน {o} เลิกเอามาเทียบเถอะ คลิป {n} ก็มีเสน่ห์ของมัน'],['“Better than {o}” is not praise for {n}. Just vote.','“ดีกว่า {o}” ไม่ใช่คำชม {n} นะ ไปโหวตกันดีกว่า']]};
function gkrSay(e,F,id,k,tone,imp,o){const L=GKR_TX[k],m=get(+id);if(!L||!m||typeof cmS!='function'||!bsDeb(m))return 0;const C=cmS(),gid=m.group,A=cmAccs(gid);if(!A||!A.length)return 0;const U=F.ut=F.ut||{};let b=-1,bn=9;gkcShuf(L.map((_,i)=>i)).forEach(i=>{const n=U[k+i]||0;if(n<bn){bn=n;b=i}});if(bn>=2)return 0;U[k+b]=bn+1;
 const z=e.cm.c[id],ot=o&&e.cm.c[o],ln=z.v.bt.map(x=>x[0]).filter(x=>!/^(hi|me|bye|sile|drk|duck)/.test(x)),lk=ln.length?gkcR(ln):null;if(/\{l\}/.test(L[b][0])&&!lk||/\{ob?\}/.test(L[b][0])&&!ot||/\{ob\}/.test(L[b][0])&&ot.v.ap==z.v.ap)return 0;
 const f=i=>L[b][i].replace(/\{(\w+)\}/g,(a,x)=>x=='n'?gkcFirst(z.nm):x=='o'?gkcFirst(ot.nm):x=='l'?gkcLine(e,id,lk,!i).replace(/[“”]/g,''):x=='ap'?GKCA[z.v.ap][i?'th':'en']:x=='ob'?GKCA[ot.v.ap][i?'th':'en']:x=='m'?GKR_MD[z.p.md][i]:x=='t'?z.tm.slice(gsName().length).trim()||gsName():a);
 const th0=UIP.lang;let th,en;try{UIP.lang='th';th=f(1);UIP.lang='en';en=f(0)}finally{UIP.lang=th0}
 const fans=A.filter(a=>a.oshi==+id),a=fans.length&&tone!='n'&&!/^new|^viral/.test(k)?gkcR(fans):gkcR(A);
 const p={id:'cp'+(++C.seq),d:S.day,hr:Math.floor(gkcJ(8,24)),gid,a:a.id,h:a.h,ag:a.gid!=null?a.gid:gid,i:'gecamp',cat:'ge',imp:imp||1,en,th,tone,tag:null,top:'gecamp:'+e.id+':'+id,lb:{en:'Election campaign',th:'แคมเปญเลือกตั้ง'},rel:{m:+id,s:null,t:null},lk:Math.round(gkcJ(15,140)*(1+F.c[id].ht/40)*(k=='viral'?4:1)),rp:[],ev:'gecamp:'+e.id};C.posts.push(p);
 try{const n=Math.floor(gkcJ(0,2.4)+(imp>1?1.5:0));if(n&&typeof cm3Reply=='function')cm3Reply(p,n)}catch(x){}return 1}
// posts are about a few candidates a day: the most and least liked, surprises, and some at random
function gkrTalk(e,F,ids,d,vid,day){const C=F.c,rnd=gkcShuf(ids),oth=id=>rnd.find(x=>x!=id),by=k=>ids.slice().sort((a,b)=>C[b][k]-C[a][k]),low=ids.map(i=>get(+i).fans||0).sort((a,b)=>a-b)[Math.floor(ids.length*.35)]||0;
 if(d==0){const us=new Set(),B=by('P'),top=i=>{const k=C[i].p.map((v,j)=>[us.has(j)?v-60:v,j]).sort((a,b)=>b[0]-a[0])[0][1];us.add(k);return k},bad=i=>C[i].p.indexOf(Math.min(...C[i].p));B.slice(0,3).forEach(i=>gkrSay(e,F,i,'pP'+top(i),'p',1,oth(i)));const w=B.at(-1);if(C[w].P<42)gkrSay(e,F,w,'nP'+bad(w),'n',1,oth(w));const u=B.find(i=>C[i].P>60&&(get(+i).fans||0)<=low);if(u)gkrSay(e,F,u,'newP','p',1);rnd.slice(0,2).forEach(i=>gkrSay(e,F,i,'uP','u',1,oth(i)));return}
 if(vid){const B=by('V');B.slice(0,4).forEach(i=>gkrSay(e,F,i,C[i].st,'p',1,oth(i)));ids.filter(i=>C[i].vi).slice(0,2).forEach(i=>gkrSay(e,F,i,'viral','p',2));gkcShuf(ids.filter(i=>C[i].q)).slice(0,2).forEach(i=>gkrSay(e,F,i,'nq','n',2,oth(i)));const w=B.at(-1);if(C[w].V<40)gkrSay(e,F,w,'nV','n',1,B[0]);rnd.slice(0,2).forEach(i=>gkrSay(e,F,i,'uV','u',1,oth(i)));return}
 day.slice(0,1).forEach(([k,i])=>gkrSay(e,F,i,'talk','p',1));if(!F.vr||Math.random()>gkrC(.55-d*.012,.1,.5))return;
 const i=rnd[0],c=C[i],x=Math.random();if(c.q&&x<.5)gkrSay(e,F,i,'nq','n',1,oth(i));else if(c.V<42&&x<.5)gkrSay(e,F,i,'nV','n',1,oth(i));else if(x<.2&&c.ht>25)gkrSay(e,F,i,'war','n',1,oth(i));else if(c.V>55)gkrSay(e,F,i,c.st,'p',1,oth(i));else gkrSay(e,F,i,'uV','u',1,oth(i))}
