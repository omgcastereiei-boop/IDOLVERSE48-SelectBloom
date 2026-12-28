// =====================================================================================
//  IDOLVERSE48: Select Bloom! — 18+ Fan Comment Mode (Management › Display, default OFF)
// -------------------------------------------------------------------------------------
//  An optional layer over the existing comments (Fan Community, news discussions, fandom drama, Special Single talk,
//  Bloom Social comments and live chat). The normal post keeps its own text, likes and replies; the 18+ version is stored
//  next to it (p.x, r.x, extra replies in p.xr) and only shown while UIP.fan18 is on, so switching off brings back the
//  normal text at once. Math.random is never used and nothing here is read by popularity, trends, sales or the CEO system:
//  the game plays exactly the same in both modes. Members, staff, news articles and official accounts are never touched.
//  p.x = 0 (stays normal) or {k: list, i: line, o/c: opener / closer, v:{o,h,k,m2,g2}} · C.x18 = {s, u:{line: day}, op:{account: [m, ±1, day]}}
//  Ages: lines that attack a member personally need 18+, romantic or suggestive lines need 20+ (unknown age = never).
// =====================================================================================
const x18On=()=>typeof UIP!='undefined'&&UIP.fan18==1;
const X18_COOL=30,X18_GOOD=new Set(['joy','senok','perf','hsgood','musup','look','tvgood','bslike','live']),X18_WAR=new Set(['sen','cen','out','mgmt','warB','date','scan','rival','gelose','perfbad','bsbad','ndef','musdown','ssv']);
// personalities: chance to write an 18+ line, lowest and highest strength, own kind of line
const X18_P={clean:[.1,0,1,''],calm:[.4,0,1,''],blunt:[.78,1,3,''],sarc:[.8,1,3,'q'],hot:[.92,3,4,''],anti:[.9,2,4,'x'],solo:[.85,2,4,'l'],jeal:[.8,2,3,'j'],def:[.85,1,4,'d']};
const X18_PW={hype:[['clean',.3],['def',.28],['blunt',.2],['solo',.1],['jeal',.12]],soft:[['clean',.62],['calm',.3],['jeal',.08]],ana:[['clean',.34],['blunt',.32],['sarc',.26],['calm',.08]],salty:[['anti',.32],['sarc',.24],['hot',.32],['solo',.12]],casual:[['clean',.28],['blunt',.28],['sarc',.14],['hot',.16],['jeal',.14]],vet:[['clean',.3],['blunt',.28],['hot',.22],['def',.12],['solo',.08]]};
const x18H=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0},x18R=s=>{const r=mulb(x18H(s));r();return r};
const x18W=(L,r)=>{let t=L.reduce((a,x)=>a+x[1],0);if(!(t>0))return null;t*=r();for(const x of L){t-=x[1];if(t<=0)return x[0]}return L[L.length-1][0]};
const x18Pers=a=>{const p=x18W(X18_PW[a.st]||X18_PW.casual,x18R('p|'+a.id+'|'+a.h));return a.oshi==null&&(p=='solo'||p=='jeal')?'blunt':p};
const x18M=id=>id==null?null:get(id)||(S.alumni||[]).find(x=>x.id==id)||null,x18Age=(id,n)=>{const m=x18M(id);return!!m&&(+m.age||0)>=n};
const x18Rel=p=>p.rel&&p.rel.m!=null?p.rel.m:null;
function x18S(){const C=cmS();if(!C.x18||typeof C.x18!='object')C.x18={s:-1,u:{},op:{}};return C.x18}
// ---- which discussion is this? the real event behind a post decides the list --------------------------------------------------
const X18_I={};[['out','excluded excludedStreak oshiCry'],['want','campSen campCenter campUnder thUnder'],['sen','senShock senBias comparePrev geSenFair geSenWallet'],['cen','repeatCenter centerGuess'],['def','defendMgmt'],['senok','lineupLike senHype senFormation allInPos allInFam allInGen2 geSenProud'],['joy','firstSen firstCenter returnee promote captain award soloDebut geWin geUp geSurprise jkQueen jkSenQueen'],['gelose','geDown geOut'],['gevote','geVote gePredict geHype geRival geSpeech'],['grad','gradSad gradMemory gradThanks gradStage'],['perf','ccGreat ccSong ccMember ccMC ccRequest thDebut thSub thUnit thPerf thVocal thDance thMC thShow bdStage rsMember rsLocal'],['hsgood','hsFun hsWarm hsNew twFun twWarm twNew'],['hstired','hsTired hsLine twTired twLine'],['musup','songHook couplingPref mvTake mvMile genreNew'],['musdown','genreSame costumeMeh salesDown'],['tvgood','gmdPraise gmdFunny gmdDiscover'],['tvbad','gmdCrit gmdDebate'],['rival','gmdRival'],['mgmt','overdue teamMove']].forEach(([k,s])=>s.split(' ').forEach(i=>X18_I[i]=k));
const X18_DR={center:'warB',oshi:'warB',ge:'warB',sen:'warB',gen:'warB',mgmt:'mgmt',song:'musdown',team:'mgmt',sis:'rival'};
function x18Key(p,a,r){if(p.a=='official'||p.ceo||p.i=='ssvn')return null;const t=String(p.tone||'u')[0];
 if(p.cat=='drama'){const d=(cmS().dr||[]).find(x=>x.id==p.dr);return d?p.tone=='u'?'rjoke':X18_DR[d.cat]||null:null}
 if(p.cat=='ssv')return'ssv';if(p.cat=='matsuri')return t=='n'?'hstired':t=='p'?'hsgood':null;
 if(p.cat=='bsoc')return/bad/.test(p.ev||'')||t=='n'?'bsbad':/viral/.test(p.en)?'look':null;
 if(p.cat=='news'){const Z=nzS(),n=Z&&(Z.h.find(x=>x.id==p.nz)||Z.q.find(x=>x.id==p.nz)),k=n?n.k:'';if(!k)return null;
  if(k=='fan_stalker')return'stalk';if(k=='fan_war')return'warN';if(/^(fan_boycott|fan_petition|pop_rank|ind_snub)$/.test(k))return'mgmt';if(/^ind_(compare|copy)$/.test(k))return'rival';
  if(/^(rm_|sc_date|sc_rumor|int_love)/.test(k)){if(!x18Age(p.rel&&p.rel.m,18))return null;return t=='p'?'ndef':'date'}
  if(/^(sc_|int_slip)/.test(k))return t=='p'?'ndef':'scan';return t=='p'?'joy':t=='n'?'mgmt':null}
 let k=X18_I[p.i]||null;const m=x18Rel(p);
 if(p.i=='firstCenter'&&a&&a.oshi!=m&&r()<.4)k='cen';
 if(k=='perf'&&p.cat=='th'&&S.th&&S.th.pf){const z=S.th.pf.find(x=>x.day==p.d&&(m==null||(x.mem||[]).includes(m))&&x.q!=null);if(z&&z.q<50&&r()<.5)k='perfbad'}
 return k}
// the words a line can use
function x18Vars(p){const V={m:x18Rel(p),g:p.gid,t:null,s:null},L=p.rel||{};if(L.t)V.t=L.t;else if(p.cat=='ssv')V.t=L.s;if(L.s&&!['ssv','bsoc','matsuri'].includes(p.cat))V.s=L.s;
 if(p.i=='excludedStreak'||p.i=='repeatCenter'){const x=String(p.en).split(V.t||'\u0000').join(' ').match(/\b(\d{1,2})\b/);if(x&&+x[1]>1)V.k=+x[1]}
 if(p.cat=='drama'){const d=(cmS().dr||[]).find(x=>x.id==p.dr);if(d){V.m=d.a!=null?d.a:null;V.m2=d.b!=null?d.b:null;if(d.v&&d.v.k&&d.cat=='mgmt')V.k=d.v.k;if(d.v&&d.v.g2)V.g2=d.v.g2}}
 return V}
const X18_RV=['OMG4ki','WINÉR4','SUMÉR4'];
// one line for one account; null = nothing fits, the normal comment stays
function x18Pick(key,V,a,day,r,o){const L=X18_L[key];if(!L)return null;o=o||{};const X=o.used?{u:o.used}:x18S(),P=X18_P[o.pers||x18Pers(a)],own=V.m!=null&&a.oshi==V.m,ad=x18Age(V.m,18),W=[];
 if(V.g2==null&&key=='rival'){const s=cmReal().filter(g=>g.id!=V.g).map(g=>g.name).concat(X18_RV);V.g2=s[Math.floor(r()*s.length)]}
 L.forEach(([f,th,en],i)=>{const u=X.u[key+':'+i],lv=+f[0],F=c=>f.includes(c);if(u!=null&&(o.used||Math.abs(day-u)<X18_COOL))return;
  if(F('a')&&!ad||F('b')&&!x18Age(V.m2,18)||F('s')&&!x18Age(V.m,20)||F('t')&&!x18Age(a.oshi,20))return;if(F('O')&&!own||F('N')&&own)return;
  if((F('l')||F('t')||/\{o\}/.test(th+en))&&(a.oshi==null||own))return;
  let miss=0;(th+en).replace(/\{(\w+)\}/g,(_,k)=>{if((k=='o'?a.oshi:V[k])==null)miss=1});if(miss)return;
  if(lv>P[2]+(o.pers?1:0)||lv<P[1]-1)return;let w=lv>P[2]||lv<P[1]?.3:lv==4?1.8:1;const t=(f.match(/[qxljd]/)||[''])[0];if(t)w*=t==P[3]?5:.22;
  if(own&&(F('x')||F('a')&&!F('O')&&!X18_GOOD.has(key)))w*=.05;W.push([i,w])});
 const i=x18W(W,r);if(i==null)return null;X.u[key+':'+i]=day;const f=L[i][0],lv=+f[0],x={k:key,i},v={},s=L[i][1]+L[i][2];
 if(lv&&!s.startsWith('@')&&L[i][1].length<95){const D=X18_GOOD.has(key)?(/[qxld]/.test(f)||!/s|O/.test(f)&&!['joy','look','bslike'].includes(key)?'':'p'):Math.min(3,lv),q=r();if(!D);else if(q<.2)x.o=D+':'+Math.floor(r()*X18_O[D].length);else if(q<.38)x.c=D+':'+Math.floor(r()*X18_C[D].length)}
 ['k','h','g2'].forEach(k=>{if(s.includes('{'+k+'}'))v[k]=V[k]});if(s.includes('{m}')&&o.keepM)v.m=V.m;if(s.includes('{m2}'))v.m2=V.m2;if(s.includes('{o}')||/t/.test(f))v.o=a.oshi;if(Object.keys(v).length)x.v=v;return x}
// text of a stored line (null = show the normal comment)
function x18Text(x,p,h,lang){if(!x||!X18_L[x.k])return null;const L=X18_L[x.k][x.i];if(!L)return null;const f=L[0],V={...x18Vars(p),...(x.v||{})};
 if(f.includes('a')&&!x18Age(V.m,18)||f.includes('s')&&!x18Age(V.m,20)||f.includes('b')&&!x18Age(V.m2,18)||f.includes('t')&&!x18Age(V.o,20))return null;
 let bad=0,s=(lang=='th'?L[1]:L[2]).replace(/\{(\w+)\}/g,(_,k)=>{if(k=='m'||k=='m2'||k=='o'){const m=x18M(V[k]);if(!m)bad=1;return cmFirst(m)}if(k=='g')return(grp(V.g)||{}).name||'';if(V[k]==null)bad=1;return V[k]});if(bad)return null;
 const D=(T,q)=>{if(!q)return'';const[a,b]=q.split(':'),z=(T[a]||[])[+b];return z?z[lang=='th'?0:1]:''};
 // some accounts swear but keep a softer way of speaking
 if(lang=='th'&&+f[0]<4&&x18H(h)%4==0)s=s.replace(/พวกมึง/g,'พวกแก').replace(/มึง/g,'แก').replace(/กู/g,'เรา');
 const c=D(X18_C,x.c);return D(X18_O,x.o)+s+(c&&lang!='th'&&/[A-Z]/.test(c[1])&&/[^.!?)]$/.test(s)?'.':'')+c}
// ---- write the 18+ version of new posts -------------------------------------------------------------------------------------------
function x18Ago(X,a,m,d){const o=X.op[a.id+'|'+a.h];return o&&o[0]==m&&d-o[2]>=7?o[1]:0}
function x18Post(p){const X=x18S(),r=x18R(p.id+'|'+p.a+'|'+p.d),a=cmAcc(p.a,p.ag);p.x=0;if(!a)return;const key=x18Key(p,a,r);if(!key)return;const V=x18Vars(p),P=X18_P[x18Pers(a)],own=V.m!=null&&a.oshi==V.m;
 // opinions change: an account that attacked her earlier takes it back, one that always defended her has had enough
 const was=V.m!=null?x18Ago(X,a,V.m,p.d):0,turn=was<0&&key=='joy'||was<0&&key=='perf'?'rturn':was>0&&(key=='scan'||key=='perfbad')?'rturn2':null;
 if(r()<P[0]){let x=turn&&r()<.7?x18Pick(turn,V,a,p.d,r):null;if(!x)x=x18Pick(key,V,a,p.d,r);if(x){p.x=x;if(turn&&x.k==turn)delete X.op[a.id+'|'+a.h];else if(V.m!=null){const f=X18_L[x.k][x.i][0],sg=/[ax]/.test(f)&&!X18_GOOD.has(x.k)?-1:own&&/[dO]/.test(f)?1:0;if(sg)X.op[a.id+'|'+a.h]=[V.m,sg,p.d]}}}
 x18Thread(p,a,key,V,r)}
// fans answer each other: attack → defence → counter → someone tries to calm it down. Only some threads turn ugly.
function x18Thread(p,a,key,V,r){const lv=p.x?+X18_L[p.x.k][p.x.i][0][0]:0,war=X18_WAR.has(key),hot=lv*.14+(war?.16:0)+(p.imp||1)*.05;if(r()>hot)return;
 const A=(cmS().acc[p.gid]||[]).filter(z=>z.id!=a.id&&!p.rp.some(q=>q.a==z.id));if(!A.length)return;const xr=[],used=new Set(),sc=Math.max(3,p.lk*.12);
 const who=(f)=>{const L=A.filter(z=>!used.has(z.id)&&X18_P[x18Pers(z)][2]>1).map(z=>[z,(z.act||.5)*(f?f(z):1)]);const z=x18W(L,r);if(z)used.add(z.id);return z};
 const say=(z,k,to)=>{const v={...V,h:to};const x=x18Pick(k,v,z,p.d,r,{pers:k=='rcalm'||k=='rjoke'?'blunt':null});if(!x)return 0;xr.push({a:z.id,h:z.h,gid:z.gid,x,lk:Math.round(sc*(.2+r())),d:p.d,hr:Math.min(23,p.hr+1+Math.floor(xr.length/2))});return 1};
 const f=p.x?X18_L[p.x.k][p.x.i][0]:'',atk=/[ax]/.test(f)&&V.m!=null;
 if(war||lv>=3&&!X18_GOOD.has(key)){const b=who(z=>atk&&z.oshi==V.m?4:x18Pers(z)=='hot'||x18Pers(z)=='def'?2:1);if(!b)return;
  if(!atk&&r()<.38){say(b,'ragree',p.h)}
  else if(say(b,atk?'rdef':key=='warB'&&r()<.6?'warA':'rfight',p.h)&&r()<.35+(p.imp||1)*.14){say(a,'rback',b.h);if(r()<.45){const c=who();if(c)say(c,r()<.5?'rfight':'ragree',r()<.5?a.h:b.h)}if(r()<.3)say(b,'rback',a.h)}
  if(r()<.55){const c=who(z=>z.oshi==V.m?.4:1);if(c)say(c,key=='warB'&&V.m!=null&&V.m2!=null?'warN':r()<.6?'rcalm':'rjoke',a.h)}}
 else{const c=who();if(!c)return;const t=V.m!=null&&x18Ago(x18S(),c,V.m,p.d)<0&&X18_GOOD.has(key);say(c,t?'rturn':r()<.5?'rjoke':key=='joy'?'joy':'rjoke',p.h)}
 if(xr.length)p.xr=xr}
function x18Reply(p,q,j){q.x=0;if(q.ceo)return;const a=cmAcc(q.a,q.gid);if(!a)return;const r=x18R(p.id+'|r|'+q.a+'|'+j),P=X18_P[x18Pers(a)],V={...x18Vars(p),h:p.h};if(r()>P[0]*.6)return;let k=null;
 if(p.cat=='drama'){const war=x18Key(p,a,r)=='warB';k=q.sd=='A'?(war?'warA':'def'):q.sd=='B'?(war?'warB':x18Key(p,a,r)):q.sd=='N'&&war?'warN':'rcalm'}
 else if(p.cat!='news'&&String(p.tone)[0]=='n')k=r()<.6?'ragree':'rfight';if(!k)return;const x=x18Pick(k,V,a,q.d,r);if(x)q.x=x}
function x18Sync(){if(!S||!x18On())return;const C=cmS(),X=x18S();if(X.s===C.seq&&X.d===S.day)return;X.s=C.seq;X.d=S.day;
 C.posts.slice().sort((a,b)=>a.d-b.d).forEach(p=>{try{if(p.x===undefined)x18Post(p);p.rp.forEach((q,j)=>{if(q.x===undefined)x18Reply(p,q,j)})}catch(e){p.x=0;console.error('fan18',e)}});
 for(const k in X.u)if(S.day-X.u[k]>60)delete X.u[k];for(const k in X.op)if(S.day-X.op[k][2]>240)delete X.op[k]}
// the post as it is shown: a copy, the stored post never changes
function x18View(p){if(!x18On()||!p||p.x18v)return p;x18Sync();const T=(x,h,q)=>{const en=x18Text(x,p,h,'en'),th=x18Text(x,p,h,'th');return en&&th?{...q,en,th}:null};
 let o=p.x&&T(p.x,p.h,p)||{...p};o.x18v=1;const lv=p.x?+X18_L[p.x.k][p.x.i][0][0]:0,xr=(p.xr||[]).map(q=>T(q.x,q.h,q)).filter(Boolean),z=xr.length;o.rp=p.rp.map(q=>q.x&&T(q.x,q.h,q)||q).concat(xr);
 o.lk=Math.round(p.lk*(1+Math.max(0,lv-1)*.22+z*.18));return o}
{const f=cmPostHtml;cmPostHtml=function(p,full){let q=p;try{q=x18View(p)}catch(e){console.error('fan18',e)}return f.call(this,q,full)}}
{const f=cmOpen;cmOpen=function(id){if(!x18On())return f.apply(this,arguments);const C=cmS(),i=C.posts.findIndex(x=>x.id==id),p=C.posts[i];if(!p)return f.apply(this,arguments);try{C.posts[i]=x18View(p)}catch(e){console.error('fan18',e)}try{return f.apply(this,arguments)}finally{const j=C.posts.findIndex(x=>x.id==id);if(j>=0)C.posts[j]=p}}}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{x18Sync()}catch(e){console.error('fan18',e)}return r}}
// ---- Bloom Social: comments under a member's post and the live chat --------------------------------------------------------------
const x18Fan=(m,r)=>{const st=['hype','soft','ana','salty','casual','vet'][Math.floor(r()*6)],L=bsAct().filter(z=>z.id!=m.id),own=r()<.6;return{id:'b'+Math.floor(r()*1e6),h:'b'+Math.floor(r()*1e6),st,oshi:own||!L.length?m.id:L[Math.floor(r()*L.length)].id}};
const x18Line=(key,m,r,used)=>{const a=x18Fan(m,r),x=x18Pick(key,{m:m.id,g:m.group},a,S.day,r,{used});return x?x18Text(x,{gid:m.group,rel:{m:m.id}},a.h,UIP.lang=='th'?'th':'en'):null};
{const f=bsComments;bsComments=function(p,m){const L=f.apply(this,arguments);if(!x18On())return L;try{const r=x18R('bs|'+p.id),used={},K={neg:'bsbad',crit:'bscrit',compare:'bscrit',drama:'bsfight',praise:'bslike',joke:'bslike',perf:'bslike',support:'bslike'};
 L.forEach(c=>{const k=K[c.t];if(k&&r()<({neg:.75,drama:.75,crit:.65,compare:.6,support:.2}[c.t]||.42)){const s=x18Line(k,m,r,used);if(s){c.x=s;c.lk=Math.round(c.lk*(k=='bslike'?1.1:1.6))}}if(c.rep&&r()<.7){const s=x18Line('bsfight',m,r,used);if(s)c.rt=s}})}catch(e){console.error('fan18',e)}return L}}
let X18_LU={};function x18Live(l,m,i){if(!x18On())return null;try{if(!i)X18_LU={};const r=x18R('lv|'+l.id+'|'+i);return r()<.38?x18Line('live',m,r,X18_LU):null}catch(e){return null}}
// ---- the switch ---------------------------------------------------------------------------------------------------------------------------
function x18Set(v){UIP.fan18=v?1:0;try{localStorage.setItem('iv48ui',JSON.stringify(UIP))}catch(e){}try{x18Sync()}catch(e){console.error(e)}render()}
{const f=V.manage;V.manage=function(){const h=f.apply(this,arguments),T=(en,th)=>UIP.lang=='th'?th:en,on=x18On();
 const x=`<div data-notr class="x18set"><div class="row"><span class="lbl">${T('18+ Fan Comment Mode','โหมดคอมเมนต์แฟน 18+')}</span><button class="b s ${on?'on':''}" aria-pressed="${on}" onclick="x18Set(1)">${T('On','เปิด')}</button><button class="b s ${on?'':'on'}" aria-pressed="${!on}" onclick="x18Set(0)">${T('Off','ปิด')}</button></div><p class="st">${T('Fans may swear, mock, argue and criticise harshly, like on real social media. Only fan comments change: members, news and official announcements stay the same, and it has no effect on the game. Turn it off at any time to bring back the normal comments.','แฟนๆ จะใช้คำหยาบ ประชด เถียงกัน และวิจารณ์แรงเหมือนโซเชียลจริง เปลี่ยนเฉพาะคอมเมนต์ของแฟนๆ เท่านั้น คำพูดเมมเบอร์ ข่าว และประกาศทางการเหมือนเดิม และไม่มีผลกับการเล่น ปิดเมื่อไหร่คอมเมนต์ปกติก็กลับมาทันที')}</p></div>`,k='<div class="row"><span class="lbl">Card density';
 return h.includes(k)?h.replace(k,()=>x+k):h}}
