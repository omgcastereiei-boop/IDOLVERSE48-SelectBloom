// =====================================================================================
//  Personal Wardrobe — engine: every member owns her everyday clothes and saved outfits; the smart randomizer
// -------------------------------------------------------------------------------------
//  S.wd.m[id] = {s:[style families], i:[clothes], o:[{i,n,y,c,p,f,x}], h:[[day,[clothes]]], q}
//   i  one piece of clothing = "key.variant.colour1.colour2.colour3.pattern" (wd-data.js); "-" in front = given away (old photos still show it)
//   o  outfit: n name, y style, c category d|p|s|w, p positions in i, f favourite, x 1 = not in the random rotation
//   h  the last looks she wore (rotation)
//  The wardrobe is made the first time it is needed, always the same one for a member, so members of old saves, recruits and graduates all
//  have one. Nothing here touches stage costumes, statistics or the member profile. Everyday looks are drawn by the costume renderer (wdCd).
// =====================================================================================
const WD_IT={},wdT=(en,th)=>typeof UIP!='undefined'&&UIP.lang=='th'?th:en;
function wdInit(){if(WD_IT._ok)return;Object.defineProperty(WD_IT,'_ok',{value:1,enumerable:false});const where={};CZ_CATS.forEach(c=>(c.items||[]).forEach(i=>{if(!where[i[0]])where[i[0]]=[c,i[1]]}));
 for(const sub in WD_SUB){const[gr,,,list]=WD_SUB[sub];list.split(';').forEach(l=>{const a=l.trim().split(/\s+/);if(!a[0])return;const k=a[0],x=a.slice(4),ex=n=>{const e=x.find(y=>y.startsWith(n+'='));return e?e.slice(n.length+1):null},rk=ex('as')||k,W=where[rk],set=x.includes('set');if(!W&&!set){console.warn('wardrobe: no piece',k);return}
  const vs=W&&W[0].vars&&W[0].vars[rk];WD_IT[k]={k,sub,gr,w:+a[1],g:a[2],st:a[3]=='*'?null:a[3].split('.'),rk,c:W?W[0].k:null,multi:W?!!W[0].multi:false,av:ex('av')!=null?+ex('av'):null,nv:ex('av')!=null||set?1:Math.max(1,(vs||[]).length),vs,sl:ex('sl'),un:ex('under'),ps:ex('p')||'',big:x.includes('big'),q:x.includes('q'),sb:x.includes('sb'),sd:x.includes('sd'),pj:x.includes('pj'),yk:x.includes('yk')||/^op_yuk/.test(k),set,n:W?W[1]:''}})}}
const wdIt=k=>{wdInit();return WD_IT[k]};
const wdName=k=>{const s=WD_SET[k]||WD_NM[k];if(s)return wdT(s[0],s[1]);const I=wdIt(k);return I?wdT(I.n,I18N_TH[I.n]||I.n):k};
const wdCol=c=>!c?'#fbfaff':c[0]=='#'?c:(WD_PAL[c]||WD_PAL.wh)[0];
const wdTk=s=>{const a=String(s).replace(/^-/,'').split('.');return{k:a[0],v:+a[1]||0,c1:a[2]||'wh',c2:a[3]||'',c3:a[4]||'',pat:a[5]||''}},wdJoin=q=>[q.k,q.v||0,q.c1,q.c2,q.c3,q.pat].join('.').replace(/\.+$/,'');
function wdPiece(k,c1,c2,c3,v,pat){const D=(CZX[k]&&CZX[k].col)||[],a=wdCol(c1),b=c2?wdCol(c2):D[1]||'#fbfaff',c=c3?wdCol(c3):c2?b:D[2]||'#cfd4dc',q=czPiece(k,a,b,c);if(v)q.v=v;const P=WD_PAT[pat];if(P){q.pat=P[0];q.ps=P[1];q.pd=P[2];q.pc=b;q.dc=c;if(mixc(a,'#000000',0)==mixc(b,'#000000',0))q.pc=mixc(a,'#3a2a3a',.3)}if(WD_IT[k]&&WD_IT[k].sub=='jeans'||/^(pvDsh|pvJrt|pvDng)$/.test(k))q.fab='denim';return q}
// clothes → one drawing. Full body replaces top and bottom; a top with its own layer (cardigan, vest) uses the jacket place unless a jacket is worn
function wdCd(list){wdInit();const N={t:'none'},cd={top:N,sleeve:N,collar:N,outer:N,bottom:N,over:N,shoes:N,legs:N,x:{},a:{}},L=list.map(wdTk).map(q=>({q,I:WD_IT[q.k]})).filter(x=>x.I),full=L.find(x=>x.I.gr=='full'),put=(slot,k,c1,c2,c3,v,pat)=>{const P=wdPiece(k,c1,c2,c3,v,pat);if(['top','bottom','outer','sleeve','collar','shoes','legs','dr'].includes(slot))cd[slot]=P;else(cd[slot]=cd[slot]||{})[k]=P};
 let big=0;L.forEach(({q,I})=>{if(full&&(I.gr=='tops'||I.gr=='bottoms'))return;const v=I.av!=null?I.av:q.v;
  if(I.set){const M=WD_SET[I.k][2](q);for(const s in M){const[k,c1,c2,c3,vv,pt]=M[s];put(CZX[k]&&CZX[k].cat&&s=='trad'?CZX[k].cat:s,k,c1,c2,c3,vv,pt)}if(M.bottom&&M.bottom[0]=='pvDng')cd.LY=['top','bottom'];return}
  if(I.gr=='full'){cd.dr=wdPiece(I.rk,q.c1,q.c2,q.c3,v,q.pat);return}
  if(I.un){if(!L.some(x=>x.I.gr=='outer'))cd.outer=wdPiece(I.rk,q.c1,q.c2,q.c3,v,q.pat);cd.top=wdPiece(I.un,q.c2||'wh',q.c3||q.c2||'wh','',0);return}
  if(I.gr=='tops'){cd.top=wdPiece(I.rk,q.c1,q.c2,q.c3,v,q.pat);if(I.sl)cd.sleeve=wdPiece(I.sl,q.c1,q.c2,q.c3,0,q.pat);if(I.big)big=1;return}
  put(I.c,I.rk,q.c1,q.c2,q.c3,v,q.pat)});
 if(big&&cd.outer.t!='none'&&!/^(pvVes|k2cvest|pvVkg)$/.test(cd.outer.t))cd.sleeve=N;if(cd.belt&&cd.belt.pvBlt&&/^pv/.test(cd.top.t))cd.top={...cd.top,tk:1};return cd}
// ---- colours that go together --------------------------------------------------------------------------------------------------------------------
const wdHsl=(()=>{const M={};return c=>{const h=wdCol(c);if(M[h])return M[h];const v=apH2R(h),r=v.r/255,g=v.g/255,b=v.b/255,a=Math.max(r,g,b),i=Math.min(r,g,b),l=(a+i)/2,d=a-i;return M[h]={h:!d?0:60*(a==r?((g-b)/d+6)%6:a==g?(b-r)/d+2:(r-g)/d+4),s:d?d/(1-Math.abs(2*l-1)):0,l,c:d}}})();
const WD_NEUT=new Set('wh iv cr be ca br ch kh lg gy cg bk nv dn md ld sv go'.split(' '));
function wdHarm(a,b){const A=wdHsl(a),B=wdHsl(b),n=(k,H)=>WD_NEUT.has(k)||H.c<.14;if(n(a,A)||n(b,B))return n(a,A)&&n(b,B)?(a==b&&a!='bk'&&a!='wh'?.78:.9):1;let d=Math.abs(A.h-B.h);if(d>180)d=360-d;let s=d<22?.95:d<50?.72:d<95?.38:d<140?.42:.55;if(A.l>.76&&B.l>.76)s+=.32;return Math.min(1,s)}
// ---- random numbers: the first wardrobe of a member is always the same -----------------------------------------------------------------------------
const wdRng=s=>{let a=(s>>>0)||1;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
const wdP=(a,r)=>a[Math.floor(r()*a.length)],wdWt=(L,r)=>{const T=L.reduce((a,x)=>a+x[1],0);let z=r()*T;for(const x of L){z-=x[1];if(z<=0)return x[0]}return L.length?L[L.length-1][0]:null};
const wdMale=m=>{try{return mlIs(ap(m&&m._pd&&typeof prdLive=='function'?prdLive(m):m))}catch(e){return m.gender=='m'}},wdTc=t=>t>=25?0:t>=18?1:t>=10?2:3;
const WD_PF={Genki:[['cute',4],['sporty',3],['trendsetter',2]],Cool:[['cool',5],['trendsetter',2],['elegant',2]],Shy:[['feminine',3],['cute',3],['elegant',1]],Elegant:[['elegant',5],['feminine',3],['cool',1]],Airhead:[['cute',3],['feminine',2],['trendsetter',2],['sporty',1]],Serious:[['elegant',2],['cool',3],['sporty',2]]};
function wdFams(m,r){const mal=wdMale(m),L=Object.keys(WD_FAM).filter(k=>!(mal&&k=='feminine')).map(k=>[k,.7+(((WD_PF[m.pers]||[]).find(x=>x[0]==k)||[])[1]||0)]),n=r()<.3?3:2,o=[];while(o.length<n){const k=wdWt(L.filter(x=>!o.includes(x[0])),r);o.push(k)}return o}
const wdStyles=fam=>Object.keys(WD_ST).map(k=>{const f=WD_ST[k][2].split(' '),i=fam.findIndex(x=>f.includes(x));return[k,i<0?.12:i==0?3:2]});
// one piece in the colours of a scheme [main, second, neutral, accent]
function wdDress(I,C,r,role){const[a,b,n,x]=C,o=c=>{const L=[a,b,n,x].filter(z=>z!=c);return wdP(L.length?L:['wh'],r)},q={k:I.k,v:0,c1:a,c2:'',c3:'',pat:''};
 if(I.nv>1&&r()<(['tshirt','crop','tank','hoodie','sweater'].includes(I.sub)?.42:.6))q.v=Math.floor(r()*I.nv);
 switch(I.gr){case'tops':q.c1=wdP([a,a,b,b,n],r);q.c2=o(q.c1);q.c3=x;break;
  case'bottoms':if(I.sub=='jeans'||/^(pvDsh|pvJrt)$/.test(I.k)){q.c1=wdP(['ld','md','dn','md','ld','bk','wh'],r);q.c2='lg'}else{q.c1=wdP([n,n,b,a,'bk','be'],r);q.c2=o(q.c1);q.c3=x}break;
  case'full':q.c1=/^ov_/.test(I.k)?wdP(['ld','md','dn','bk','br',a],r):wdP([a,a,b,n],r);q.c2=/^(ov_|js_|op_)/.test(I.k)?wdP(['wh','iv',b],r):o(q.c1);q.c3=x;if(q.c2==q.c1)q.c2=o(q.c1);break;
  case'outer':q.c1=I.k=='pvDen'?wdP(['ld','md','dn','bk'],r):/^(pvBik|pvLth)$/.test(I.k)?wdP(['bk','bk','br','wn'],r):wdP([n,n,a,b,'be','bk'],r);q.c2=o(q.c1);q.c3=x;break;
  case'shoes':q.c1=I.sub=='sneak'?wdP(['wh','wh','bk',n,x],r):wdP(['bk','bk','br','wh',n],r);q.c2=q.c1=='wh'?wdP(['wh','lg',x],r):wdP(['wh','cg'],r);break;
  case'socks':q.c1=I.sub=='tights'||I.sub=='stocking'?wdP(['bk','bk','cr','gy',n],r):wdP(['wh','wh','wh','iv','bk','gy'],r);q.c2=x;break;
  default:q.c1=['earr','neck','brace','ring'].includes(I.sub)?wdP(['go','sv','sv','go','iv'],r):I.sub=='bag'||I.sub=='belt'?wdP(['bk','br','be',n],r):I.sub=='glass'?wdP(['bk','br','go','cg'],r):wdP([x,a,n,b],r);if(!['glass','earr','brace','ring'].includes(I.sub))q.c2=o(q.c1);if(I.k=='pvClp'){q.c2=a;q.c3=b}}
 if(I.ps&&r()<(I.yk?1:.3)){q.pat=I.ps[Math.floor(r()*I.ps.length)];if(!q.c2||q.c2==q.c1)q.c2=q.c1=='wh'?x:'wh';if(!q.c3)q.c3=x;if(I.sub=='tshirt'||I.sub=='crop'||I.sub=='tank')q.v=0}return q}
const WD_W=[{0:1,1:.35,2:.02,3:0},{0:.5,1:1,2:.55,3:.05},{0:.05,1:.6,2:1,3:.45},{0:.03,1:.25,2:.8,3:1}];
const wdFits=(I,g,tc)=>I.g=='u'||I.g==g?WD_W[tc][I.w]:0;
// a new outfit from the whole catalogue
function wdMake(g,st,cat,tc,r){wdInit();const all=Object.values(WD_IT).filter(I=>!I.pj),C=wdP(WD_ST[st][3].split('|'),r).split(' '),prac=cat=='p',pick=(gr,f,lo)=>{const L=all.filter(I=>I.gr==gr&&(!f||f(I))).map(I=>[I,wdFits(I,g,tc)*(prac?(I.q?1:0):I.q&&I.st&&!I.st.includes(st)?.05:1)*(!I.st?.6:I.st.includes(st)?3:lo||.12)]).filter(x=>x[1]>0);return L.length?wdWt(L,r):null};
 const S0=[],add=(I,role)=>{if(I)S0.push(wdDress(I,C,r,role))};let bot=null,top=null,full=null,yk=false;
 const wf=prac?0:g=='f'?.24:.14;if(r()<wf)full=pick('full',I=>!I.yk||(cat=='s'&&r()<.6));if(full){add(full);yk=full.yk}else{const sk=g=='f'&&!prac&&r()<(tc==3?.45:.5);bot=pick('bottoms',I=>/^(mini|midi|long)$/.test(I.sub)==sk)||pick('bottoms');top=pick('tops');add(top);add(bot)}
 const short=(full?full.sub=='dress'||/romp|knee|pina|tweed/.test(full.k):/^(mini|short)$/.test(bot.sub)),skirt=full?full.sub=='dress'||/pina|tweed|op_knit/.test(full.k):/^(mini|midi|long)$/.test(bot.sub),own=(full&&/tweed|suit/.test(full.k))||(top&&top.un)||yk;
 const jr=prac?.25:[.05,.34,.82,1][tc];if(!own&&r()<jr)add(pick('outer',I=>(tc<3?I.w<3:I.w==3||r()<.25)&&!(top&&/^(sweater|hoodie)$/.test(top.sub)&&/^(blazer|card)$/.test(I.sub))));else if(own&&tc==3&&!yk)add(pick('outer',I=>I.sub=='coat'));
 const sh=yk?WD_IT.geta:pick('shoes',I=>!I.yk&&!(skirt&&g=='m')&&(tc||!I.sb)&&!(tc==3&&I.sd)&&!(short&&I.w==3&&tc==0));add(sh);
 if(!yk){const ch=sh&&/^(heel|sandal|flat)$/.test(sh.sub);if(tc==3&&short&&g=='f')add(pick('socks',I=>I.sub=='tights'||I.k=='soktig'));else if(sh&&sh.sb&&short)add(pick('socks',I=>/^(kneesock|tights|stocking)$/.test(I.sub)&&I.w>=Math.min(2,tc),.5));else if(sh&&sh.sd){}else if(ch)r()<.45&&skirt&&add(pick('socks',I=>/^(stocking|anksock|kneesock)$/.test(I.sub),.4));else if(!(sh&&sh.sb))add(pick('socks',I=>/^(anksock|crewsock)$/.test(I.sub)||(short&&I.sub=='kneesock'),.5))}
 const n=prac?(r()<.45?1:0):Math.floor(r()*3)+(r()<.3?1:0),us=new Set();for(let i=0;i<n;i++){const I=pick('acc',I=>!us.has(I.sub)&&!(tc==0&&I.w==3)&&!(I.sub=='hat'&&us.has('hairacc'))&&!(I.sub=='hairacc'&&us.has('hat'))&&!(I.sub=='scarf'&&us.has('neck'))&&!(I.sub=='neck'&&us.has('scarf'))&&!(yk&&/^(belt|scarf|neck|hat)$/.test(I.sub))&&!(I.k=='pvTie'&&!(top&&/^(shirt|knit)$/.test(top.sub))));if(I){us.add(I.sub);add(I)}}
 if(tc==3&&r()<.5&&!us.has('scarf')&&!us.has('neck'))add(WD_IT.knitscarf);return S0}
// how good is a combination? L: [{q, I}]
function wdScore(L,o={}){let s=0;const M=L.filter(x=>/^(tops|bottoms|full|outer)$/.test(x.I.gr)),sh=L.find(x=>x.I.gr=='shoes');for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++)s+=(wdHarm(M[i].q.c1,M[j].q.c1)-.72)*5;if(sh)M.forEach(x=>s+=(wdHarm(x.q.c1,sh.q.c1)-.72)*1.6);
 const pt=M.filter(x=>x.q.pat||(x.q.v&&['tshirt','crop'].includes(x.I.sub)&&x.I.gr=='tops')).length;if(pt>1)s-=2.6*(pt-1);if(new Set(M.map(x=>x.q.c1)).size==1&&M.length>1)s-=.5;
 const T={};L.forEach(x=>(x.I.st||[]).forEach(k=>T[k]=(T[k]||0)+(x.I.gr=='acc'?.5:1)));const best=Math.max(0,...Object.values(T)),nn=L.filter(x=>x.I.st).reduce((a,x)=>a+(x.I.gr=='acc'?.5:1),0);if(nn)s+=best/nn*3.5;
 if(o.sty)for(const k in o.sty)if(T[k])s+=T[k]/nn*o.sty[k];
 if(o.tc!=null){L.forEach(x=>{if(x.I.gr!='acc')s+=(WD_W[o.tc][x.I.w]-.6)*1.8});if(o.tc==3&&!L.some(x=>x.I.gr=='outer')&&!o.in)s-=4;if(o.tc==0&&L.some(x=>x.I.gr=='outer'))s-=3}
 const k=x=>L.some(y=>y.I.sub==x),f=x=>L.find(y=>y.I.gr==x);if(o.wx=='rainy'||o.wx=='snowy'){if(k('sandal')||k('heel'))s-=2.5;if(sh&&(sh.I.sb||sh.I.sub=='sneak'))s+=1;if(k('long'))s-=1}if(o.wx=='windy'&&(k('mini')||k('hat')))s-=1.2;if(o.wx=='hot'&&(k('boot')||k('tights')))s-=3;
 if(L.some(x=>/^(k2lcoat|fwcoat)$/.test(x.I.k))&&L.some(x=>/^(pvTll|longplt|midiflr|pvFlr|flared|pvRuf|pvPll|tiered|maxisun|sundress|puffdress|fitflare|offdress|babydoll|mermaid|empire|aline|op_knit)$/.test(x.I.k)))s-=5;
 if(L.some(x=>x.I.yk))s+=o.act=='fest'?7:-30;if(o.act=='fancy'&&(k('hoodie')||k('sneak')||k('short')))s-=1.6;if(o.act=='walk'&&k('heel'))s-=1.5;
 if(f('bottoms')&&/^(mini|short)$/.test(f('bottoms').I.sub)&&o.tc==3&&!k('tights')&&!L.some(x=>x.I.k=='soktig'))s-=3;return s}
// ---- the wardrobes ----------------------------------------------------------------------------------------------------------------------------------
function wdS(){if(!S)return null;if(!S.wd||typeof S.wd!='object'||!S.wd.m)S.wd={v:1,m:{}};return S.wd}
const WD_PLAN='d d p s w d s w d p s w d'.split(' ');
function wdNew(m){wdInit();const r=wdRng(Math.imul((m.id|0)+11,2654435761)^((m.hue|0)*977)),g=wdMale(m)?'m':'f',W={s:wdFams(m,r),i:[],o:[],h:[],q:0},T=wdStyles(W.s),used=[];
 WD_PLAN.forEach(c=>{const st=wdWt(T.filter(x=>!used.slice(-5).includes(x[0])),r);used.push(st);const tc=c=='s'?0:c=='w'?3:c=='p'?1:r()<.5?1:2;let best=null,bs=-99;
  const pre=WD_PRE.filter(p=>p.s==st&&p.c==c&&(p.g=='u'||p.g==g));if(pre.length&&r()<.22)best=wdP(pre,r).p;else for(let i=0;i<7;i++){const L=wdMake(g,st,c,tc,r),s=wdScore(L.map(q=>({q,I:WD_IT[q.k]})),{tc,act:c=='s'&&L.some(q=>WD_IT[q.k].yk)?'fest':'',in:0});if(s>bs){bs=s;best=L.map(wdJoin)}}
  if(c=='s'&&best.some(t=>/^op_yuk/.test(t))){const z=wdP(g=='f'?['wh.bl.pk.k','bp.hp.wh.k','nv.wh.rd.k','lv.pu.wh.f','ly.or.rd.f','sk.rb.ly.h','wh.rd.gr.f','mt.fg.pk.k']:['nv.gy.wh.P','cg.bk.wh.P','be.br.wh.h','ol.be.wh.P','lg.nv.bk.h'],r).split('.');best=best.map(t=>/^op_yuk/.test(t)?wdJoin({...wdTk(t),c1:z[0],c2:z[1],c3:z[2],pat:z[3]}):t)}
  W.o.push({i:++W.q,y:st,c,p:best.map(t=>wdPut(W,t))})});const fv=W.o.filter(o=>o.c!='p');wdP(fv,r).f=1;return W}
function wdPut(W,t){t=wdJoin(wdTk(t));let i=W.i.findIndex(x=>x==t||x=='-'+t);if(i<0){W.i.push(t);return W.i.length-1}if(W.i[i][0]=='-')W.i[i]=t;return i}
function wdOf(m){const D=wdS();if(!D||!m||m.id==null)return null;let W=D.m[m.id];if(!W||!Array.isArray(W.i)||!Array.isArray(W.o))W=D.m[m.id]=wdNew(m);if(!Array.isArray(W.h))W.h=[];if(!W.lv&&typeof lvSeed=='function'){W.lv=1;try{lvSeed(W,m)}catch(e){console.error('live outfits',e)}}return W}
const wdToks=(W,p)=>(p||[]).map(i=>W.i[i]).filter(Boolean).map(t=>t.replace(/^-/,'')),wdOwn=W=>W.i.map((t,i)=>({i,t,q:wdTk(t),I:wdIt(wdTk(t).k)})).filter(x=>x.I&&x.t[0]!='-');
const wdONm=(o,W)=>o.n||(()=>{if(o.c=='l'&&typeof LV_ST=='object'&&LV_ST[o.ls]){const b=wdT(...LV_ST[o.ls].n),n=W?W.o.filter(x=>!x.n&&x.c=='l'&&x.ls==o.ls&&x.i<o.i).length:0;return n?b+' '+(n+1):b}const S0=WD_ST[o.y];const b=S0?wdT(S0[0],S0[1]):wdT('Outfit','ชุด');const n=W?W.o.filter(x=>!x.n&&x.y==o.y&&x.i<o.i).length:0;return n?b+' '+(n+1):b})();
// ---- the smart randomizer: only clothes she owns -----------------------------------------------------------------------------------------------------
function wdHist(W,ids,day){let s=0;const key=ids.slice().sort((a,b)=>a-b).join(),M=ids.map(i=>({i,q:wdTk(W.i[i]||''),I:wdIt(wdTk(W.i[i]||'').k)})).filter(x=>x.I),sil=x=>x.filter(y=>/^(tops|bottoms|full|outer)$/.test(y.I.gr)).map(y=>y.I.sub).sort().join();W.h.slice(-9).reverse().forEach(([d,p],n)=>{const k=1/(1+n*.45);if(p.slice().sort((a,b)=>a-b).join()==key)s-=9*k;const O=p.map(i=>({i,q:wdTk(W.i[i]||''),I:wdIt(wdTk(W.i[i]||'').k)})).filter(x=>x.I);M.forEach(x=>{if(/^(tops|bottoms|full|outer)$/.test(x.I.gr)&&p.includes(x.i))s-=(x.I.gr=='outer'?1:2.2)*k});const a=M.find(x=>/^(tops|full)$/.test(x.I.gr)),b=O.find(x=>/^(tops|full)$/.test(x.I.gr));if(a&&b&&a.q.c1==b.q.c1)s-=1.1*k;if(sil(M)==sil(O))s-=1.1*k});return s}
// keep: worn clothes (texts) that stay when one place (slot) is randomized; one she does not own yet comes back as -1-position
// o: {d, t (°C), wx, act:'practice'|'walk'|'fancy'|'fest'|'beach'|'home', in:1 indoors, sty:{style:weight}, keep, slot}
function wdMix(m,o={}){const W=wdOf(m),own=wdOwn(W),r=o.r||Math.random,tc=o.tc!=null?o.tc:wdTc(o.t==null?20:o.t),by=g=>own.filter(x=>x.I.gr==g&&!x.I.pj&&(o.act=='practice'?x.I.q:!x.I.yk||o.act=='fest')),T=by('tops'),B=by('bottoms'),F=by('full'),J=by('outer'),H=by('shoes'),K=by('socks'),A=by('acc');
 const sty=o.sty||Object.fromEntries(wdStyles(W.s).map(([k,w])=>[k,w*.5])),out=[],w=(L,f)=>{const Z=L.map(x=>[x,Math.max(.01,WD_W[tc][x.I.w])*(f?f(x):1)*(o.wt?o.wt(x):1)]).filter(x=>x[1]>.004);return Z.length?wdWt(Z,r):null},keep=(o.keep||[]).map((t,n)=>{const j=W.i.indexOf(t);return{i:j<0?-1-n:j,t,q:wdTk(t),I:wdIt(wdTk(t).k)}}).filter(x=>x.I),sl=o.slot;
 const P=o.act=='practice';for(let n=0;n<46;n++){let L=[];const fixed=g=>keep.filter(x=>x.I.gr==g);
  if(!sl||sl=='full'||sl=='tops'||sl=='bottoms'){const canF=F.length&&(sl=='full'||(!sl&&r()<(o.act=='fest'?.5:P?.1:.24)));if(canF)L.push(w(F,x=>o.act=='fest'&&x.I.yk?6:1));else{const t=sl=='bottoms'&&fixed('tops')[0]||w(T),b=sl=='tops'&&fixed('bottoms')[0]||w(B);L.push(t,b)}}else L.push(...fixed('tops'),...fixed('bottoms'),...fixed('full'));
  const f=L.find(x=>x&&x.I.gr=='full'),yk=f&&f.I.yk,own1=yk||(f&&/tweed|suit/.test(f.I.k))||L.some(x=>x&&x.I.un);
  if(sl&&sl!='outer')L.push(...(own1?[]:fixed('outer')));else if(J.length&&(sl=='outer'||(!own1&&r()<(P?.25:[.04,.34,.85,1][tc])*(o.in?.7:1))))L.push(w(J,x=>tc==3&&x.I.w==3?2:1));
  const short=L.some(x=>x&&/^(mini|short|dress)$/.test(x.I.sub));if(sl&&sl!='shoes')L.push(...fixed('shoes'));else L.push(w(H,x=>x.I.yk?(yk?30:0):yk?.02:1));const h=L.find(x=>x&&x.I.gr=='shoes');
  if(sl&&sl!='shoes')L.push(...fixed('socks'));else if(!yk&&!(h&&h.I.sd)&&K.length)L.push(w(K,x=>tc==3&&short?(/tights|stocking/.test(x.I.sub)?4:.1):/tights|stocking|kneesock/.test(x.I.sub)?(short&&tc>0?1:.02):h&&h.I.sb?.2:1));
  if(sl&&sl!='acc')L.push(...fixed('acc'));else{const nA=sl?1+Math.floor(r()*3):P?r()<.4?1:0:Math.floor(r()*3.4),us=new Set();for(let i=0;i<nA;i++){const a=w(A.filter(x=>!us.has(x.I.sub)&&!(x.I.sub=='hat'&&us.has('hairacc'))&&!(x.I.sub=='hairacc'&&us.has('hat'))&&!(x.I.sub=='neck'&&us.has('scarf'))&&!(x.I.sub=='scarf'&&us.has('neck'))&&!(o.in&&/^(scarf)$/.test(x.I.sub)&&x.I.w==3)));if(a){us.add(a.I.sub);L.push(a)}}}
  L=L.filter(Boolean);const ids=L.map(x=>x.i);let s=wdScore(L,{tc,wx:o.wx,act:o.act,in:o.in,sty})+wdHist(W,ids,o.d)+r()*1.6;if(sl&&keep.length&&ids.slice().sort().join()==keep.map(x=>x.i).sort().join())s-=12;out.push([ids,s])}
 out.sort((a,b)=>b[1]-a[1]);const top=out.slice(0,4);return wdWt(top.map(([p,s])=>[p,Math.exp((s-top[0][1])*.9)]),r)||[]}
// what does she put on? A saved outfit of her rotation (favourites more often, not the ones she just wore) or a new combination of her clothes
function wdPick(m,o={}){const W=wdOf(m),r=o.r||Math.random,tc=o.tc!=null?o.tc:wdTc(o.t==null?20:o.t),cat=o.act=='practice'?['p']:tc==0?['s','d']:tc==3?['w']:tc==2?['d','w']:['d'];
 const L=W.o.filter(x=>!x.x&&cat.includes(x.c)).map(x=>{const M=wdToks(W,x.p).map(t=>({q:wdTk(t),I:wdIt(wdTk(t).k)})).filter(y=>y.I);if(!M.length||(o.act!='fest')!=!M.some(y=>y.I.yk)&&M.some(y=>y.I.yk))return null;const s=wdScore(M,{tc,wx:o.wx,act:o.act,in:o.in})+wdHist(W,x.p,o.d)+(x.f?2.4:0)+(x.c==cat[0]?1:0);return[x,Math.exp(s*.32)]}).filter(Boolean);
 if(L.length&&r()<(o.saved==null?.42:o.saved)){const x=wdWt(L,r);return{p:x.p.slice(),o:x.i}}return{p:wdMix(m,o)}}
function wdWear(m,p,d){const W=wdOf(m);W.h.push([d==null?S.day:d,p.slice()]);if(W.h.length>10)W.h.shift()}
// clothes in the place of a piece that is already worn: one per kind, full body ↔ top + bottom, hat ↔ hair accessory, scarf ↔ necklace
function wdPutOn(list,t){const I=wdIt(wdTk(t).k);if(!I)return list;const rm=x=>{const J=wdIt(wdTk(x).k);if(!J)return true;if(I.gr=='full')return/^(full|tops|bottoms)$/.test(J.gr)||(J.gr=='outer'&&(/tweed|suit/.test(I.k)||I.yk));if(I.gr=='tops'||I.gr=='bottoms'){return J.gr==I.gr||J.gr=='full'||(I.un&&J.gr=='outer')}if(I.gr=='outer')return J.gr=='outer';if(I.gr!='acc')return J.gr==I.gr||(I.gr=='shoes'&&I.sd&&J.gr=='socks');if(J.gr!='acc')return false;if(J.sub==I.sub)return true;const X=[['hat','hairacc'],['neck','scarf']];return X.some(p=>p.includes(J.sub)&&p.includes(I.sub))&&J.sub!=I.sub};
 const L=list.filter(x=>!rm(x));if((I.gr=='tops'||I.gr=='bottoms')&&list.some(x=>(wdIt(wdTk(x).k)||{}).gr=='full')){}return[...L,t]}
// ---- pictures ------------------------------------------------------------------------------------------------------------------------------------------
const WD_BOX={tops:[20,38,60,54],bottoms:[22,68,56,64],full:[16,38,68,112],outer:[12,38,76,76],shoes:[32,140,36,42],socks:[28,104,44,78],acc:[10,-16,80,88],fig:[2,-16,96,200],half:[10,-16,80,106]},WD_SB={jeans:[16,68,68,112],trouser:[16,68,68,112],long:[16,68,68,112],midi:[20,68,60,88],coat:[12,38,76,112],bag:[6,40,88,92],brace:[2,76,44,40],ring:[2,80,40,36],neck:[24,32,52,42],earr:[18,14,64,42],glass:[20,16,60,40],hat:[10,-18,80,62],hairacc:[10,-14,80,64],belt:[16,44,68,62],scarf:[18,28,64,64],boot:[28,112,44,70]};
const WD_URL=new Map();let WD_Q=[],WD_B=0;
function wdRaw(m,toks,o={}){const r0=PT_RAW;PT_RAW=1;try{return fig(m,{pose:o.pose||0,ex:o.ex,cd:wdCd(toks)})}finally{PT_RAW=r0}}
const wdHs=s=>{let h=5381;for(let i=0;i<s.length;i++)h=h*33+s.charCodeAt(i)|0;return h+'.'+s.length};
const wdKey=(m,t,b)=>m.id+'|'+b.join()+'|'+t.join('~')+'|'+(m.hue||0)+wdHs(JSON.stringify(ap(m)));
function wdPic(m,toks,box,cls='',bare){const k=wdKey(m,toks,box)+(bare?'b':''),u=WD_URL.get(k);if(u){WD_URL.delete(k);WD_URL.set(k,u);return`<img class="wdp ${cls}" alt="" src="${u}">`}const id='w'+(++WD_B);WD_Q.push({id,k,m,toks,box});if(!wdPump.t)wdPump.t=setTimeout(wdPump,16);return`<img class="wdp wait ${cls}" alt="" data-wdp="${id}">`}
// pictures are made a few at a time, those in view first; a picture that left the page is not made
function wdPump(){wdPump.t=0;const t0=performance.now(),E={};document.querySelectorAll('img[data-wdp]').forEach(e=>E[e.dataset.wdp]=e);WD_Q=WD_Q.filter(j=>E[j.id]);if(!WD_Q.length)return;const H=innerHeight;WD_Q.forEach(j=>{const b=E[j.id].getBoundingClientRect();j.v=b.bottom>-200&&b.top<H+300&&b.width>0?0:1});WD_Q.sort((a,b)=>a.v-b.v);
 while(WD_Q.length&&performance.now()-t0<24){if(WD_Q[0].v){break}const j=WD_Q.shift();try{let u=WD_URL.get(j.k);if(!u){const b=j.box,s=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${b.join(' ')}" width="${Math.round(b[2]*4)}" height="${Math.round(b[3]*4)}">${wdRaw(j.m,j.toks)}</svg>`;u=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}));WD_URL.set(j.k,u);if(WD_URL.size>420){const o=WD_URL.keys().next().value;URL.revokeObjectURL(WD_URL.get(o));WD_URL.delete(o)}}const e=E[j.id];e.src=u;e.removeAttribute('data-wdp');e.classList.remove('wait')}catch(e){console.error('wardrobe picture',e)}}
 if(WD_Q.length)wdPump.t=setTimeout(wdPump,WD_Q[0].v?350:16)}
