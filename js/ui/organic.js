// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Organic popularity & discovery
// -------------------------------------------------------------------------------------
//  People can find a member by themselves. No second popularity, no second fan economy: everything ends in the systems that exist —
//  new fans through fbAcquire, interest of present fans through bsGrow (fan3 cohorts, Fan IDs, categories), attention through pdyHeat
//  (Current Popularity, pop-dyn.js), online followers in Bloom Social, posts through the Fan Community generator.
//  1. What members really do (theater, concerts, events, shows, posts, lives, documentaries, moments between two members) is collected
//     in S.og.q. At the end of the day a few appearances may produce a MOMENT somebody notices. How likely: her skill for that kind of
//     moment, personality, how well the day went, improvement, how her own fans share, and chance. Position, generation, seniority and
//     player choices are not in the formula. Fans also make moments themselves (clips, threads, art, bringing friends).
//  2. A moment reaches 1 fans of the group · 2 the whole fan community · 3 idol fans · 4 the general public · 5 a major viral hit, and may
//     travel further while people share it.
//  3. Funnel per moment: views → curiosity → interest → new fans. Interest only becomes fans while she keeps giving them something to see;
//     otherwise it evaporates, so many views can leave almost nobody. New fans are mostly Casual; the fan lifecycle does the rest.
//  4. Reputation: good shows and lives week after week slowly bring people too (long-term growth without any viral moment).
//  5. The public does not accept every push: what releases and media work do for a member depends on her appeal too (average effect unchanged).
//  State: S.og = {q appearances waiting, ms moments (last 60), m:{id:{rep,gq,la,lm,of,xa,xo,sk,pk,tr,ev}}}. Old saves start empty.
// =====================================================================================
const ogCl=(x,a,b)=>Math.max(a,Math.min(b,x)),ogP=x=>Math.random()<x,ogJ=(a,b)=>a+Math.random()*(b-a),ogR=a=>a[Math.floor(Math.random()*a.length)];
const ogT=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
function ogS(){if(!S)return null;let O=S.og;if(!O||typeof O!='object')O=S.og={v:1,seq:0,q:[],ms:[],m:{},ev:[]};['q','ms','ev'].forEach(k=>{if(!Array.isArray(O[k]))O[k]=[]});if(!O.m||typeof O.m!='object')O.m={};return O}
function ogM(id){const O=ogS();return O.m[id]=O.m[id]||{rep:0,gq:0,la:-99,lm:-99,of:0,xa:0,xo:0}}
// kinds of moment: [what counts (skills, 0–1 each), personalities it suits]
const OG_K={fancam:[{dance:1},['Cool','Serious']],face:[{cha:.8,dance:.2},['Cool','Elegant','Airhead']],vocal:[{sing:1},['Elegant','Serious','Shy']],emotion:[{cha:.5,sing:.3,pas:.2},['Shy','Serious','Elegant']],
 improve:[{pas:1},['Serious','Shy']],aura:[{cha:1},['Cool','Elegant']],joke:[{variety:1},['Airhead','Genki']],react:[{variety:.5},['Airhead','Shy','Genki']],talent:[{variety:.4},['Airhead','Shy','Serious']],
 talk:[{variety:.5,pas:.4},['Serious','Elegant','Shy']],bstage:[{variety:.4},['Genki','Airhead','Shy']],work:[{pas:1},['Serious','Genki']],livem:[{variety:.7,cha:.3},['Genki','Airhead']],
 photo:[{cha:.7},['Elegant','Cool']],shortv:[{dance:.5,variety:.5},['Genki','Airhead']],warm:[{pas:.5,cha:.3},['Genki','Elegant','Shy']],duo:[{variety:.4,cha:.3},['Genki','Airhead','Cool']]};
// what an appearance can turn into: [weight of one appearance, kinds]
const OG_SRC={theater:[1,['fancam','face','vocal','emotion','aura','improve','joke','react','duo']],special:[1.2,['emotion','vocal','face','warm','duo']],concert:[1.6,['fancam','face','vocal','emotion','aura','improve','duo']],
 road:[.7,['fancam','vocal','warm','aura']],hs:[.5,['warm','react','bstage']],matsuri:[.9,['fancam','warm','photo','react','duo']],mp:[1.8,['fancam','face','vocal','aura']],xe:[1,['react','joke','talk','talent','photo']],
 gv:[1.7,['joke','react','talent','talk','duo']],gr:[.9,['joke','talk','vocal','duo']],mv:[.8,['face','aura','photo']],drama:[1.2,['emotion','talk','face']],award:[.8,['emotion','face','talk']],doc:[1.5,['work','emotion','bstage','talk']],
 post:[.35,['photo','shortv','bstage','work']],live:[.9,['livem','talent','vocal','react','joke']],cont:[.4,['bstage','work','shortv']]};
const OG_AG=/^(mv|mp|xe|drama|award)$/;// work the company gives her
const ogSk=(m,k)=>ogCl((+m[k]||0)/((+m[k]||0)>100?1000:100),0,1);
function ogTal(m,k){const W=OG_K[k][0];let a=0,t=0;for(const x in W){a+=W[x]*ogSk(m,x);t+=W[x]}return a/t}
// the taste of the public: nothing is stored and nobody can see it. Some people fit a moment of their time, and it changes after some months
function ogTaste(id,ch){const e=Math.floor((S.day+(id|0)*53)/300);let x=Math.imul((id|0)+11,2654435761)^Math.imul(e+3,40503)^Math.imul(ch+7,73856093);x=Math.imul(x^(x>>>15),2246822519);x=Math.imul(x^(x>>>13),3266489917);return((x^(x>>>16))>>>0)/4294967296}
const OG_CHN=Object.fromEntries(Object.keys(OG_K).map((k,i)=>[k,Math.floor(i/2)]));
const ogCharm=(m,k)=>Math.pow(ogTaste(m.id,OG_CHN[k]),3);
// how likeable people find her when they look closer
function ogAppeal(m){return ogCl(.2+.3*Math.max(ogSk(m,'cha'),ogSk(m,'variety'),ogSk(m,'sing'),ogSk(m,'dance'))+.12*ogSk(m,'pas')+.45*ogTaste(m.id,91)+((m.mor??60)-60)/500,.12,1)}
const ogDeb=m=>{try{return typeof dbcGrpDeb=='function'?!!dbcGrpDeb(gsGid(m)):true}catch(e){return true}};
const ogAct=()=>fdAct().filter(ogDeb);
// ---- 1. appearances ------------------------------------------------------------------------------------------------------------------
function ogPut(src,ids,q,o){try{const O=ogS();if(!O||!OG_SRC[src])return;ids=[...new Set((ids||[]).map(Number))].filter(id=>get(id));if(!ids.length)return;O.q.push([S.day,src,ids.slice(0,60),q==null?null:+(+q).toFixed(2),o||0]);if(O.q.length>120)O.q.splice(0,O.q.length-120)}catch(e){console.error('organic',e)}}
{const f=finJob;finJob=function(ids,kind,o){const r=f.apply(this,arguments);try{if(r>0&&OG_SRC[kind]){let q=null;if((kind=='theater'||kind=='special')&&o&&/^th:/.test(o.key||'')){const p=(thS().pf||[]).find(x=>'th:'+x.id==o.key);if(p)q=(p.aud&&p.aud.mfQ?.2+.2*p.aud.mfQ.i:(p.sat||50)/100)}ogPut(kind,ids,q)}}catch(e){}return r}}
{const f=bsPost;bsPost=function(m){const p=f.apply(this,arguments);if(p&&m)ogPut('post',[m.id],p.q,p.tag=='viral'?2:0);return p}}
{const f=bsLive;bsLive=function(m,t,w){const r=f.apply(this,arguments);if(r&&m)ogPut('live',[m.id,...(w||[]).filter(Boolean).map(x=>x.id)],r.q);return r}}
{const f=bsContent;bsContent=function(m){const v=f.apply(this,arguments);if(v&&m&&v.view!=null)ogPut('cont',[m.id],v.q);return v}}
if(typeof gmdAir=='function'){const f=gmdAir;gmdAir=function(p,e){const r=f.apply(this,arguments);if(e&&e.res)ogPut(p.type=='radio'?'gr':p.type=='mus'?'mp':'gv',e.res.cast,e.res.q/100);return r}}
if(typeof dcCreate=='function'){const f=dcCreate;dcCreate=function(){const L=dcS()&&dcS().list,n=L?L.length:0;const r=f.apply(this,arguments);try{if(L&&L.length>n){const ids=(L[L.length-1].scenes||[]).filter(x=>x.t=='iv').map(x=>x.mid).filter(x=>x!=null);if(ids.length)ogPut('doc',ids,.65)}}catch(e){}return r}}
if(typeof prSpark=='function'){const f=prSpark;prSpark=function(a,b,kind){const r=f.apply(this,arguments);try{const O=ogS();if(a!=null&&b!=null&&a!=b&&['variety','social','backstage','concert','duet'].includes(kind)){O.pr=(O.pr||[]).filter(x=>x[0]==S.day).slice(-40);O.pr.push([S.day,+a,+b])}}catch(e){}return r}}
// ---- how her own fans share: small but active beats large and asleep ------------------------------------------------------------------
const OG_FW={casual:.15,oshi:.7,dedicated:2.2,hardcore:5};
function ogFans(){const M={};((S.fb&&S.fb.segs)||[]).forEach(s=>{const w=OG_FW[s.ft];if(!w||s.k==null)return;const x=M[s.k]=M[s.k]||{n:0,e:0};x.n+=s.n;x.e+=s.n*w*(s.eng||40)/100*(.4+(s.loy||50)/100)});for(const k in M){const x=M[k];x.i=x.n?x.e/x.n:0;x.p=Math.sqrt(x.e)*Math.sqrt(x.i)}return M}
// ---- 2. a moment ----------------------------------------------------------------------------------------------------------------------
const OG_LV=[0,1,.45,.1,.019,.0038];
function ogLevel(b){const r=Math.random()/ogCl(b,.45,2.4);return r<OG_LV[5]?5:r<OG_LV[4]?4:r<OG_LV[3]?3:r<OG_LV[2]?2:1}
function ogViews(lv,F){F=Math.max(300,F);return Math.round(lv==1?F*ogJ(.05,.2):lv==2?F*ogJ(.3,.9)+ogJ(200,1500):lv==3?Math.max(6000,Math.pow(F,.9)*ogJ(3,8)):lv==4?Math.max(6e4,Math.pow(F,.8)*ogJ(25,80)):Math.max(5e5,Math.pow(F,.7)*ogJ(450,1500)))}
function ogNew(m,k,src,lv,o={}){const O=ogS(),g=fdGrpOf(m.id);let F=0;try{F=fdGroupFans(g)}catch(e){F=S.fans||0}
 const x={id:'og'+(++O.seq),m:m.id,k,s:src,lv,d:S.day,V:ogViews(lv,F),v:0,c:0,i:0,cv:0,wi:Math.floor(Math.random()*((OG_WH[k]||[0]).length)),p0:m.pop|0};if(o.w!=null)x.w=o.w;if(o.fan)x.fan=1;if(o.b)x.b=+o.b.toFixed(2);
 O.ms.push(x);if(O.ms.length>60){const i=O.ms.findIndex(z=>z.end);O.ms.splice(i<0?0:i,1)}const R=ogM(m.id);R.lm=S.day;R.n=(R.n||0)+1;if(lv>=3){R.big=(R.big||0)+1;R.lb=S.day}if(k=='improve')R.sk=ogSum(m);
 ogSay(x,'new');if(lv>=3)try{bsTL(m.id,'viral',`มีคนพูดถึง${(OG_WH[k][x.wi]||['','โมเมนต์'])[1]}จาก${OG_PL[src][1]}กันมาก`,`People are talking about ${(OG_WH[k][x.wi]||['a moment'])[0]} from ${OG_PL[src][0]}`)}catch(e){}return x}
const ogSum=m=>ogSk(m,'sing')+ogSk(m,'dance')+ogSk(m,'cha')+ogSk(m,'variety');
function ogPick(L,w){let T=0;const W=L.map(x=>{const v=Math.max(0,w(x));T+=v;return v});if(!(T>0))return null;let r=Math.random()*T;for(let i=0;i<L.length;i++){r-=W[i];if(r<0)return L[i]}return L[L.length-1]}
const ogPoi=l=>{let k=0,p=Math.exp(-l),s=p;const u=Math.random();while(u>s&&k<6){k++;p*=l/k;s+=p}return k};
function ogMake(){const O=ogS(),act=ogAct();if(!act.length){O.q=[];return}const ids=new Set(act.map(m=>m.id)),C=[],FE=ogFans();let sw=0;
 // people who found her look for more: a member who was just noticed by many is noticed again more easily; small talk needs a rest
 const fresh=m=>{const R=ogM(m.id),d=S.day-R.lm,b=S.day-(R.lb??-999);return(d<8?.2:d<30?.7:1)*(b>7&&b<120?1+1.6*ogAppeal(m):1)};
 O.q.forEach(([d,src,L,q0,fl])=>{const[w0,K]=OG_SRC[src];L.forEach(id=>{if(!ids.has(id))return;const m=get(id),R=ogM(id);R.la=S.day;sw+=w0;
   const perf=.35*ogSk(m,'dance')+.35*ogSk(m,'sing')+.3*ogSk(m,'cha'),q=q0!=null?q0:ogCl(.25+.5*perf+ogJ(-.15,.2),.1,1);
   if(/^(theater|special|concert|live|matsuri|gr)$/.test(src))R.rep=ogCl(R.rep+(src=='live'?.5:1)*(.25+1.6*q*(src=='live'||src=='gr'?ogSk(m,'variety'):perf)+.5*(ogTaste(id,92)-.4))*(1-R.rep/115),0,100);
   if(OG_AG.test(src))R.xa+=w0;
   const k=fl==2?ogR(['photo','shortv']):ogPick(K,k=>{if(k=='duo'&&L.length<2)return 0;if(k=='improve'&&!(R.sk!=null&&ogSum(m)-R.sk>.12))return 0;return .1+ogTal(m,k)+.3*OG_K[k][1].includes(m.pers)+.9*ogCharm(m,k)});if(!k)return;
   const st=.1+1.1*Math.pow(ogTal(m,k),1.5)+.22*(OG_K[k][1].includes(m.pers)?1:0)+.75*ogCharm(m,k)+(k=='improve'?.25:0);C.push({m,k,src,q,st,w:w0*st*(.4+q)*fresh(m)*(1.25-.35*(m.pop||0)/100)*(fl==2?25:1)*(1/Math.sqrt(Math.sqrt(L.length))),L})})});O.q=[];
 const N=act.length,Ng=Math.pow(N,.8)*.27;let n=C.length?ogPoi(.032*Ng*Math.min(1.5,Math.sqrt(sw/(N*.35)))):0;if(C.some(c=>c.w>12)&&!n&&ogP(.5))n=1;
 for(let i=0;i<n;i++){const c=ogPick(C,x=>x.w);if(!c)break;C.forEach(x=>{if(x.m==c.m)x.w=0});let w=null;if(c.k=='duo'){const P=(O.pr||[]).filter(x=>x[0]==S.day&&(x[1]==c.m.id||x[2]==c.m.id)).map(x=>x[1]==c.m.id?x[2]:x[1]),Z=(P.length?P:c.L).filter(j=>j!=c.m.id&&ids.has(j));if(Z.length)w=ogR(Z);else c.k='react'}
  const fe=FE[c.m.id]||{p:0},b=.3+c.st*.75+c.q*.45+Math.min(.5,fe.p/90);ogNew(c.m,c.k,c.src,ogLevel(b),{w,b})}
 // fans by themselves: clips of old shows, threads, art, friends brought to the theater. Needs people who care, not the company
 const nf=ogPoi(.011*Ng);for(let i=0;i<nf;i++){const m=ogPick(act,m=>{const f=FE[m.id];return f?f.p*fresh(m)*(.5+ogAppeal(m)):0});if(!m)break;const u=ogTaste(m.id,95),k=ogPick(['edit','comp','thread','invite','art'],z=>({edit:u,comp:.5,thread:1-u,invite:ogM(m.id).rep/60+.1,art:.35}[z]));
  const f=FE[m.id];ogNew(m,k,'fan',Math.min(4,ogLevel(.35+Math.min(.9,f.p/60)+.5*ogAppeal(m))),{fan:1,b:.5+f.p/90})}}
// ---- 3. the funnel: views → curiosity → interest → fans ----------------------------------------------------------------------------------
const OG_CU=[0,.1,.08,.05,.03,.02],OG_EX=[0,.9,.8,.5,.3,.22],OG_HT=[0,1,2.5,9,22,40],OG_BZ=[0,0,1.5,6,14,26];
function ogFlow(){const O=ogS();O.ms.forEach(x=>{if(x.end)return;const m=get(x.m);if(!m||m.status=='graduated'){x.end=S.day;return}const t=S.day-x.d,R=ogM(m.id),ap=ogAppeal(m),W=x.w!=null?get(x.w):null;
  // still being shared: it may travel further
  if(t>0&&t<7&&x.lv<5&&ogP([0,.03,.012,.006,.003][x.lv]*(x.b||1))){x.lv++;let F=S.fans||0;try{F=fdGroupFans(fdGrpOf(m.id))}catch(e){}x.V+=ogViews(x.lv,F);x.up=S.day;if(x.lv>=3){R.big=(R.big||0)+1;R.lb=S.day}ogSay(x,'up')}
  const r=x.lv>=4?.24:x.lv==3?.33:.45,dv=Math.max(0,(x.V-x.v)*r*ogJ(.7,1.3)),sh=dv/Math.max(1,x.V);x.v=Math.min(x.V,Math.round(x.v+dv));x.c+=dv*OG_CU[x.lv];
  const mv=x.c*.35;x.c-=mv;x.i+=mv*(.12+.5*ap);
  // did she give the curious something to come back for? Recent work and posts, and how good it usually is
  const act=S.day-R.la<=6?1:S.day-R.la<=14?.5:0,cv=x.i*(.004+act*(.012+.05*ap*ap+.012*R.rep/100)),ev=x.i*(act==1?.06:.1);x.i=Math.max(0,x.i-cv-ev);x.cv+=cv;
  const ex=cv*OG_EX[x.lv],nw=cv-ex,a=W?.65:1;R.gq+=(ex+nw*.5)*a;R.nq=(R.nq||0)+nw*a*(x.lv>=4?.4:.22);R.mq=(R.mq||0)+(ex*.25+nw*.5)*a*ap;if(W){const Q=ogM(W.id);Q.gq+=ex*.5;Q.nq=(Q.nq||0)+nw*.15}
  const h=sh*OG_HT[x.lv]*(.7+.5*ap);pdyHeat(m.id,h*a);if(W)pdyHeat(W.id,h*.4);R.bz=(R.bz||0)+sh*OG_BZ[x.lv];if(R.bz>=1){const b=Math.floor(R.bz);R.bz-=b;m.buzz=cl(Math.round((m.buzz||0)+b))}R.xo+=sh*x.lv*x.lv*1.2;
  if(typeof bsOn=='function'&&bsOn()){const B=bsS();if(B.r)B.r[m.id]=bsReach(m)+Math.round(ev*.22)}
  if((t>12&&x.i<2&&x.c<2)||t>70){x.end=S.day;ogSay(x,'end')}})}
// what has been collected becomes real fans in the one fan database, every third day per member
function ogFans3(){const O=ogS(),act=ogAct();if(!S.fb||!Array.isArray(S.fb.segs)||!S.fb.segs.length)return;let n=0,FE=null,S0=null;const rm=act.reduce((a,m)=>a+ogM(m.id).rep,0)/Math.max(1,act.length);act.forEach(m=>{if((S.day+m.id)%3)return;const R=ogM(m.id);
  if(!FE){FE=ogFans();let k=0;act.forEach(z=>k+=(FE[z.id]||{n:0}).n);S0=k/act.length}
  // reputation and word of mouth: regular visitors tell others; nothing happens for somebody nobody sees
  const f=FE[m.id]||{n:0,e:0},ap=ogAppeal(m),wm=3*(S.day-R.la>21?0:1)*(Math.pow(Math.max(0,R.rep-rm*.75)/100,1.3)*(.3+ap)*Math.min(S0,4000)*.0022+Math.sqrt(f.e)*.01*ap*R.rep/60);R.gq+=wm;R.nq=(R.nq||0)+wm*.04;R.mq=(R.mq||0)+wm*.12;R.xo+=wm/Math.max(20,S0)*2;
  const x=Math.floor(R.gq*10)/10,w=fbRound(R.nq||0);if(x<1.5&&w<2)return;if(x>=1.5){R.gq=0;bsGrow(m,x*.65);n++}
  // some who already follow her make her their favourite (nfFrom: Casual fans easily, Hardcore fans almost never; the old favourite usually stays an Oshi)
  if(R.mq>=1){const q=Math.floor(R.mq);R.mq-=q;try{if(nfFrom(m,q))n++}catch(e){}}
  if(w>=2){R.nq=0;const T=S.fb.segs.reduce((a,s)=>a+s.n,0);fbAcquire(w,{via:'member',mid:m.id,gid:fdGrpOf(m.id),org:'Found her by themselves'});R.of+=Math.max(0,S.fb.segs.reduce((a,s)=>a+s.n,0)-T);n++}});if(n)bsFanDone()}
// ---- 4. the public does not accept every push --------------------------------------------------------------------------------------------
// compared with the others of the company, so a push works better for some and worse for others, and on average as well as before
let OG_AM=null;function ogAccept(m){if(!OG_AM||OG_AM.d!=S.day||OG_AM.s!==S){const A=ogAct();OG_AM={d:S.day,s:S,v:A.reduce((a,z)=>a+ogAppeal(z),0)/Math.max(1,A.length)}}return ogCl(1+2*(ogAppeal(m)-OG_AM.v)-.05*Math.max(0,ogCen(m.id)-2),.35,1.5)}
function ogCen(id){let k=0;const L=S.singles||[];for(let i=L.length-1;i>=0&&k<8;i--){const o=S.songs[L[i].mainId];if(o&&((o.centers||[]).includes(id)||o.center==id))k++;else break}return k}
{const f=fdInterest;fdInterest=function(m,d,org){if(d>0&&/single|album|release|media|mv|youtube|center|senbatsu|promot|program/i.test(org||''))try{d=Math.max(1,Math.round(d*ogAccept(m)));ogM(m.id).xa+=Math.min(3,d/400)}catch(e){}return f.call(this,m,d,org)}}
{const f=fbAppeal;fbAppeal=function(m,c){const r=f.apply(this,arguments);try{if(c&&(c.cen.has(m.id)||c.sen.has(m.id)))return r*ogAccept(m)}catch(e){}return r}}
// ---- 5. the month: who rose, who passed whom, who came back (read from the popularity history that exists) -------------------------------------
function ogMonth(){const O=ogS(),H=(S.fb&&S.fb.popH)||{},act=ogAct(),G={};act.forEach(m=>{const g=fdGrpOf(m.id);(G[g]=G[g]||[]).push(m)});const day=S.day;
 const say=(t,m,o)=>O.ev.push({t,m:m.id,d:S.day,...o});
 const dd=act.map(m=>{const L=H[m.id]||[];return L.length>3?(m.pop|0)-L[L.length-4]:null}).filter(x=>x!=null).sort((a,b)=>a-b),md=dd.length?dd[dd.length>>1]:0;
 act.forEach(m=>{const L=H[m.id]||[],R=ogM(m.id),p=m.pop|0;R.xa*=.82;R.xo*=.82;if(R.sk==null)R.sk=ogSum(m);else if(ogP(.06))R.sk=ogSum(m);
  if(R.pk==null||p>=R.pk){if(R.pk!=null&&R.tr!=null&&R.pk-R.tr>=9&&p-R.tr>=8){say('ogBack',m);R.cb=S.day}R.pk=p;R.tr=p}else{R.tr=Math.min(R.tr??p,p);if(R.pk-R.tr>=12&&p-R.tr>=9&&!(S.day-(R.cb??-999)<240)){R.cb=S.day;say('ogBack',m);R.pk=p;R.tr=p}}
  if(L.length<4)return;const d3=p-L[L.length-4];
  if(d3-Math.max(0,md)>=10&&p>=25&&R.xo>=R.xa*.8&&S.day-(R.bt??-999)>240){R.bt=S.day;R.bp=p;say('ogRise',m);try{bsTL(m.id,'viral','คนเริ่มพูดถึงกันเองมากขึ้นเรื่อยๆ','More and more people are finding her by themselves')}catch(e){}}
  else if(d3<=-7&&(R.pk||0)>=45&&ogP(.25))say('ogQuiet',m)});
 for(const g in G){const L=G[g].slice().sort((a,b)=>b.pop-a.pop),pv=(O.rk&&O.rk[g])||[],now=L.slice(0,30).map(m=>m.id);if(pv.length){const c=[];now.slice(0,Math.max(5,Math.ceil(L.length*.35))).forEach((id,i)=>{const a=get(id),i0=pv.indexOf(id);now.slice(i+1,i+4).forEach(j=>{const b=get(j),j0=pv.indexOf(j);if(b&&j0>=0&&(i0<0||i0>j0)&&(a.joined??0)-(b.joined??0)>200&&a.pop-b.pop>=2)c.push([a,b])})});if(c.length&&ogP(.6)){const[a,b]=ogR(c);if(!O.ev.some(e=>e.t=='ogPass'&&e.m==a.id))say('ogPass',a,{w:b.id})}}(O.rk=O.rk||{})[g]=now}}
{const f=fbMonthly;fbMonthly=function(){const r=f.apply(this,arguments);try{ogMonth()}catch(e){console.error('organic month',e)}return r}}
// ---- the day ---------------------------------------------------------------------------------------------------------------------------
function ogDaily(){const O=ogS();if(!O||O.dd===S.day)return;O.dd=S.day;for(const id in O.m){O.m[id].rep*=.994;if(!get(+id))delete O.m[id]}ogMake();ogFlow();ogFans3();O.ms=O.ms.filter(x=>!x.end||S.day-x.end<200);O.ev=O.ev.filter(e=>S.day-e.d<5)}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{ogDaily()}catch(e){console.error('organic',e)}return r}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{ogS()}catch(e){}return r}}
// ---- 6. what people say: posts through the Fan Community generator, never a list of numbers ------------------------------------------------------
function ogSay(x,at){const O=ogS();O.say=(O.say||[]).filter(s=>S.day-s[2]<4).slice(-20);O.say.push([x.id,at,S.day])}
const OG_KI={fancam:'ogDance',vocal:'ogSing',emotion:'ogSing',joke:'ogFun',react:'ogFun',talent:'ogFun',livem:'ogFun',face:'ogFace2',aura:'ogFace2',photo:'ogFace2',warm:'ogWarm',talk:'ogWarm',improve:'ogWork',work:'ogWork',duo:'ogDuo'};
function ogEvents(){const O=ogS(),E=[],lb={en:'Talk of the fans',th:'แฟนๆ พูดถึง'};const L=O.say||[];O.say=[];
 L.forEach(([id,at])=>{const x=O.ms.find(z=>z.id==id),m=x&&get(x.m);if(!m||!ogDeb(m))return;const wh=(OG_WH[x.k]||[])[x.wi]||['that moment','โมเมนต์นั้น'],pl=OG_PL[x.s]||OG_PL.fan,gid=gsGid(m),v={m:m.id,we:wh[0],wt:wh[1],pe:pl[0],pt:pl[1]};if(x.w!=null)v.m2=x.w;
  const same=S.members.filter(y=>isAct(y)&&gsGid(y)==gid),low=(m.pop||0)<avg(same.map(y=>y.pop||0))*.9,i=(k,w)=>({i:k,sub:m.id,v,w});let its=[],imp=1;
  if(at=='end'){if(x.lv<3)return;its=[x.cv>x.V*(x.lv>=4?.002:.004)?i('ogStay',3):i('ogGone',3)]}
  else if(at=='up'){imp=x.lv>=4?3:2;its=x.lv>=4?[i('ogBig',4),i('ogOut',3),i('ogWho',2),i('ogMeh',1.5),i('ogDoubt',2),i('ogRec',1)]:[i('ogOut',2),i('ogWho',2),i('ogDoubt',1.5),i('ogRec',1)]}
  else{if(x.fan)its=[i('ogFanMade',4)];else{its=[i('ogClip',2.5)];if(OG_KI[x.k]&&(x.k!='duo'||x.w!=null))its.push(i(OG_KI[x.k],3))}if(low)its.push(i('ogOver',1.6),i('ogWho',1.4));if(x.lv>=2)its.push(i('ogRec',1),i('ogDoubt',1.2));if(x.lv>=3){its.push(i('ogOut',2),i('ogMeh',1));imp=2}if(x.lv>=4){its.push(i('ogBig',4));imp=3}if(x.lv==1&&ogP(.35))return}
  E.push({key:`og:${x.id}:${at}${at=='up'?x.lv:''}`,cat:'og',gid,gids:[gid],imp,v,its,lb,top:'og:'+m.id})});
 O.ev.forEach(e=>{const m=get(e.m);if(!m||!ogDeb(m)||S.day-e.d>2)return;const gid=gsGid(m),v={m:m.id};if(e.w!=null)v.m2=e.w;const i=(k,w)=>({i:k,sub:m.id,v,w});E.push({key:`oge:${e.t}:${m.id}:${e.d}`,cat:'og',gid,gids:[gid],imp:e.t=='ogQuiet'?1:2,v,its:e.t=='ogRise'?[i('ogRise',3),i('ogRiseU',2),i('ogOver',1)]:[i(e.t,3)],lb,top:'og:'+m.id})});return E}
{const f=cmCollect;cmCollect=function(){const E=f.apply(this,arguments)||[];try{E.push(...ogEvents())}catch(e){console.error('organic posts',e)}return E}}
{const f=cmReplies;cmReplies=function(p,ev,n){if(!ev||ev.cat!='og')return f.apply(this,arguments);const C=cmS(),used=new Set([p.a]),got=new Set(),W=p.tone=='n'?{ogYes:1,ogNo:2,ogAsk:1,ogOld:1}:p.i=='ogWho'||p.i=='ogOut'?{ogAsk:2,ogShare:1,ogYes:2,ogWow:1,ogOld:1}:{ogYes:2,ogNo:1.3,ogAsk:1.2,ogWow:1.3,ogOld:.8,ogShare:1.2};
  for(let k=0;k<n+(p.imp>=2?1:0);k++){const r=ogPick(Object.keys(W).filter(z=>!got.has(z)),z=>W[z]);if(!r)break;got.add(r);const a=cmPickAcc(ev,{i:'_r',sub:p.rel&&p.rel.m},used);if(!a)break;used.add(a.id);const R=CM_R[r],ve=cmVar('re:'+r,R.en,8),vt=cmVar('rt:'+r,R.th,8);if(!ve||!vt)continue;C.vc['re:'+r+':'+ve.i]=S.day;C.vc['rt:'+r+':'+vt.i]=S.day;a.last=S.day;
   p.rp.push({a:a.id,h:a.h,gid:a.gid,en:cmFill(ve.s,{},'en',a),th:cmTh(cmFill(vt.s,{},'th',a)),lk:Math.round(cmLikes(a,1,.6)*.4),d:S.day,hr:Math.min(23,p.hr+1+Math.floor(Math.random()*4))})}}}
// ---- 7. profile → supporters: one paragraph under Current popularity ---------------------------------------------------------------------------
const OG_LN=['',['Small talk among fans','พูดถึงในกลุ่มแฟนเล็กๆ'],['The fan community','ทั้งด้อมพูดถึง'],['Idol fans everywhere','แฟนไอดอลวงอื่นก็เห็น'],['The general public','คนทั่วไปเห็น'],['A major viral hit','ไวรัลใหญ่']];
function ogStage(m){const R=(ogS().m||{})[m.id];if(!R)return null;const p=m.pop|0,bt=R.bt!=null?S.day-R.bt:null;if(R.cb!=null&&S.day-R.cb<150)return['Comeback','กลับมาเป็นที่พูดถึงอีกครั้ง'];if(bt!=null&&bt<150)return['Breakthrough','แจ้งเกิด'];if(bt!=null&&p>=(R.bp||0)*.92)return['Sustained popularity','ความนิยมยืนระยะ'];if(ogS().ms.some(x=>x.m==m.id&&S.day-x.d<45&&x.lv>=2))return['Being discovered','เริ่มมีคนค้นพบ'];return null}
function ogHtml(m){const O=ogS(),R=O.m[m.id];if(!R)return'';const st=ogStage(m),L=O.ms.filter(x=>x.m==m.id||x.w==m.id).slice(-3).reverse(),T=R.xa+R.xo,sh=T>1?R.xo/T:null;if(!st&&!L.length&&sh==null)return'';
 return`<div class="st pdy ogp"><b>${ogT('How people find her','คนรู้จักจากไหน')}</b>${st?` · ${ogT(st[0],st[1])}`:''}${sh!=null?`<br>${sh>.66?ogT('Mostly by themselves and through other fans','ส่วนใหญ่เจอเองหรือแฟนด้วยกันแนะนำ'):sh>.36?ogT('Both through company work and by themselves','ทั้งจากงานที่บริษัทให้และจากการเจอเอง'):ogT('Mostly through work the company gives','ส่วนใหญ่มาจากงานที่บริษัทให้')}`:''}${L.map(x=>{const w=(OG_WH[x.k]||[])[x.wi]||['a moment','โมเมนต์'],p=OG_PL[x.s]||OG_PL.fan;return`<br><small>${jd(x.d)} · ${ogT(`${w[0]} (${p[0]})`,`${w[1]} (${p[1]})`)} · ${ogT(OG_LN[x.lv][0],OG_LN[x.lv][1])} · ${ogT('views','ยอดดู')} ${Math.round(x.v).toLocaleString()}</small>`}).join('')}</div>`}
{const f=fdSupHtml;fdSupHtml=function(m){const h=f.apply(this,arguments);try{return h?h+ogHtml(m):h}catch(e){return h}}}
