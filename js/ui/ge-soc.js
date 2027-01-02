// =====================================================================================
//  General Election — social life: what members post and fans discuss, from the announcement until days after the ceremony
// -------------------------------------------------------------------------------------
//  No new application, no second fan list: member posts are ordinary Bloom Social posts (bsPost) of the category 'ge', fan talk are
//  ordinary posts of the Fan Community (cmS().posts) written by its accounts. Posters / videos (ge-camp-fx.js) and the two early results
//  (ge-pre.js) already have their own fan talk and statements; this file adds what was missing and keeps everything together:
//    e.so = {v, q: planned member posts [day, kind, member, other], dn: {one-time steps}, c: {lines used in this election},
//            mp / fc: {id: how often she posted / was discussed}, p: [archive], fx: [[day, member, what]], sw: last community post read}
//    geS().so.u = how often a line was used in all elections, so that another year sounds different
//  Who posts: her platform habits (BS_PW), mood, mental health and how often she already posted; some stay silent the whole election.
//  Nothing reads the final result before e.st is 'done'. No votes, tokens or ranks are touched. Effects are few, small and go through the
//  existing functions (wlAdj, pdyHeat, loyalty of her Kami Oshi cohorts, friendship); Bloom Social effects of these posts are reduced
//  because posters, videos and early results already had theirs.
// =====================================================================================
const gsoJ=(a,b)=>a+Math.random()*(b-a),gsoR=a=>a[Math.floor(Math.random()*a.length)],gsoP=x=>Math.random()<x,gsoC=(v,a,b)=>Math.max(a,Math.min(b,v));
const gsoG=()=>{const G=geS();if(!G.so||!G.so.u)G.so={u:{}};return G.so.u};
const gsoS=e=>{if(!e.so||!e.so.p)e.so={v:1,q:[],dn:{},c:{},mp:{},fc:{},p:[],fx:[],sw:0};return e.so};
const gsoM=id=>get(+id)||(S.alumni||[]).find(a=>a.id==id)||null,gsoNm=id=>{const m=gsoM(id);return m?gkcFirst(m.stage||m.name):''};
const gsoV=m=>({soft:'s',firm:'f',calm:'c'}[WLTONE(m)]||'b');
const GSO_PH=[null,['Announcement','ประกาศเลือกตั้ง'],['Candidates','รับสมัคร'],['Posters & videos','โปสเตอร์และคลิป'],['Early results','ผลเบื้องต้น'],['Voting','ช่วงโหวต'],['Ceremony day','วันประกาศผล'],['After the election','หลังเลือกตั้ง']];
// which part of the election is it today? 0 = nothing to talk about
function gsoPh(e){if(!e)return 0;if(e.st=='done')return e.doneDay!=null&&S.day-e.doneDay<=16?7:0;if(e.st=='ceremony')return 6;if(['closed','scheduled'].includes(e.st))return 5;
 if(e.st=='voting'){const p=gePre2(e).at(-1);return p&&S.day-p.day<=5?4:5}if(!e.ap||e.ap.st=='plan')return 0;if(e.cf&&e.cf.pr&&S.day-e.cf.d<=12)return 3;return S.day-(e.ap.open??S.day)<=3?1:2}
// the line used least: never twice in one election, and last the ones earlier elections already had
function gsoPick(e,key,L,ok){const U=gsoG(),O=gsoS(e);let b=[],bn=1e9;L.forEach((l,i)=>{if(O.c[key+i]||ok&&!ok(l,i))return;const n=U[key+i]||0;if(n<bn){bn=n;b=[i]}else if(n==bn)b.push(i)});if(!b.length)return-1;const i=gsoR(b);O.c[key+i]=1;U[key+i]=bn+1;return i}
function gsoArc(e,z){const O=gsoS(e);O.p.push({d:S.day,ph:gsoPh(e)||7,...z});if(O.p.length>170){const n={};O.p.forEach(x=>n[x.ph+x.k]=(n[x.ph+x.k]||0)+1);const k=Object.keys(n).sort((a,b)=>n[b]-n[a])[0];let i=-1;O.p.forEach((x,j)=>{if(x.ph+x.k==k&&(i<0||x.lk<O.p[i].lk))i=j});O.p.splice(i,1)}}
// ---- a member writes -----------------------------------------------------------------------------------------------------------------------
let GSO_ON=0;
{const f=bsEffect;bsEffect=function(m,q,sc,tag){return f.call(this,m,q,GSO_ON?sc*.35:sc,tag)}}
{const f=bsQ;bsQ=function(){const q=f.apply(this,arguments);return GSO_ON==1?Math.max(.34,q):q}}
const GSO_B=k=>k.startsWith('ann')||k.startsWith('reg')?'ann':k=='po'||k=='vi'?k:k=='d_pre'?'dy':k.startsWith('la_')?'la':['af_dn','af_out','af_lost1'].includes(k)?'bad':k.startsWith('af_')||k=='pfr'?'good':'vo';
function gsoPost(e,kind,id,oid,V){const m=get(+id),L=GSM[kind];if(!m||!L||m.status=='graduated'||!bsOn()||!bsDeb(m))return null;const t=gsoV(m),c=e.cm&&e.cm.c&&e.cm.c[id];if((kind=='po'||kind=='vi')&&!c)return null;
 const W=i=>{const v={n:gsoNm(id),o:oid!=null?gsoNm(oid):'',e:e.name,g:gsName(),...(c?{m:(GKR_MD[c.p.md]||[])[i],ap:c.v?GKCA[c.v.ap][i?'th':'en']:''}:{}),...(V?V(i):{})};return v},V0=W(0),V1=W(1),sad=/^(af_dn|af_out|af_lost1|vo_mind|vo_cr|wait)$/.test(kind),th=l=>gssFill(bsFill(sad?l[2].replace('{p}',mGd(m)=='m'?'ครับ':'ค่ะ'):l[2].replace(/\{n\}/g,'\u0001'),m).replace(/\u0001/g,'{n}'),V1),i=gsoPick(e,'m'+kind,L,l=>(!l[0]||l[0]==t)&&gssFill(l[1],V0)&&gssFill(l[2].replace(/\{(p|self)\}/g,'-'),V1));if(i<0)return null;
 let a=gssFill(L[i][1],V0),b=th(L[i]);if(!a||!b)return null;if(gsoP(.3)){const q=gsoPick(e,'mc'+t,GSM_C[t]);if(q>=0){a+='\n'+GSM_C[t][q][0];b+='\n'+GSM_C[t][q][1]}}
 const good=!['vo_cr','vo_vi'].includes(kind);GSO_ON=good?1:2;let p;try{p=bsPost(m,{cat:'special'})}catch(x){console.error(x)}finally{GSO_ON=0}if(!p)return null;if(p.tag=='bad'&&/^(af_|d_|la_|pfr)/.test(kind))p.tag='';
 p.tx=b;p.te=a;p.cat='ge';p.ge={e:e.id,k:kind,b:GSO_B(kind)};if(kind=='po'||kind=='vi'){p.ge.a=kind;p.img=[]}else if(['d_pre','la_mem','af_win','af_k7','af_first','af_sen'].includes(kind)){if(!p.img.length)p.img=[[gsoR([1,2,3]),kind=='d_pre'?2:3,Math.floor(Math.random()*6)]]}else if(gsoP(.6))p.img=[];
 p.hr=kind=='d_pre'?Math.floor(gsoJ(8,16)):e.st=='done'&&S.day==e.doneDay?Math.floor(gsoJ(21,24)):Math.floor(gsoJ(8,24));if(kind=='af_win'){p.lk=Math.round(p.lk*2.2);p.cm=Math.round(p.cm*2.5);p.sh=Math.round(p.sh*3)}
 const O=gsoS(e);O.mp[id]=(O.mp[id]||0)+1;gsoArc(e,{k:'m',...(/^ann/.test(kind)?{ph:1}:/^reg/.test(kind)?{ph:2}:{}),m:+id,h:p.hr,t:[a,b],lk:p.lk,i:kind});
 // a public word for a friend is remembered
 if(oid!=null&&(kind=='pfr'||kind=='af_fr'))try{const P=relGet(+id,+oid);if(P){P.x=P.x.map(v=>+Math.min(100,v+gsoJ(.2,.9)).toFixed(1));relHist(P,'ge',`${gsoNm(id)} congratulated ${gsoNm(oid)} on Bloom Social (${e.name})`)}const q=get(+oid);if(q)q.mor=cl((q.mor??60)+gsoJ(.3,1.5))}catch(x){console.error(x)}
 return p}
// how likely she is to write something at all
function gsoWill(e,m){const O=gsoS(e),w=wlOf(m);return(BS_PW[m.pers]||1)*(.5+(m.mor??60)/130)*((w.mh??80)<45?.45:1)*(.75+(m.pop||0)/200)/(1+2.2*(O.mp[m.id]||0))*(m.status=='leave'?.15:1)}
function gsoWho(e,ids,n){const L=ids.map(get).filter(m=>m&&m.status!='graduated'&&bsDeb(m)).map(m=>[m.id,gsoWill(e,m)]),o=[];while(o.length<n&&L.length){let t=Math.random()*L.reduce((a,x)=>a+x[1],0),j=0;for(;j<L.length-1;j++)if((t-=L[j][1])<=0)break;o.push(L.splice(j,1)[0][0])}return o}
// planned over some days, never everybody at the same time
function gsoPlan(e,kind,ids,n,span,from=0,oth){const Q=gsoS(e).q;gsoWho(e,ids,n).forEach((id,i)=>{if(Q.some(q=>q[2]==id&&q[0]-S.day<2))return;Q.push([S.day+from+Math.floor(i*span/Math.max(1,n)+Math.random()*.6),kind,id,oth?oth(id):null])})}
// ---- a fan writes ---------------------------------------------------------------------------------------------------------------------------
['an_cost rg_no vo_tired vo_money vo_strat vo_two vo_last an_rule:gevote','rg_man af_mgmt:mgmt','af_lost af_out:gelose','af_win af_sen1 af_up af_k7:joy','af_speech af_mom:perf','af_winx:geres'].forEach(z=>{const[a,b]=z.split(':');a.split(' ').forEach(k=>X18_I['gso_'+k]=b)});
function gsoFan(e,kind,id,oid,V){const K=GSF[kind],m=id!=null?get(+id):null;if(!K)return null;const gid=m?m.group:gsAg(),g=grp(gid);if(!g||m&&!bsDeb(m))return null;try{if(!dbcDeb(g))return null}catch(x){}const C=cmS(),A=cmAccs(gid);if(!A||!A.length)return null;
 const W=i=>({n:id!=null?gsoNm(id):'',o:oid!=null?gsoNm(oid):'',e:e.name,g:gsName(),...(V?V(i):{})}),V0=W(0),V1=W(1),i=gsoPick(e,'f'+kind,K.slice(2),l=>gssFill(l[0],V0)&&gssFill(l[1],V1));if(i<0)return null;const l=K[2+i],tone=K[0],own=K[1]&&id!=null?A.filter(a=>a.oshi==+id):[],oth=A.filter(a=>a.oshi!=+id),O=gsoS(e),a=own.length?gsoR(own):gsoR(oth.length?oth:A);
 let en=gssFill(l[0],V0),th=cmTh(gssFill(l[1],V1));if(gsoP(.45)){en=cmDecor(en,a.st,tone,'en',/^[{"]/.test(l[0]),'gso');th=cmDecor(th,a.st,tone,'th',false,'gso')}
 // now and then a discussion grows; most stay small
 const hot=gsoP({vo_fight:.4,rg_man:.45,af_winx:.35,an_riv:.2,af_mgmt:.25,af_speech:.25,vo_def:.2}[kind]||.05),sc=Math.max(.5,Math.min(6,Math.log10(Math.max(10,S.fans||10))-1.2));
 const p={id:'cp'+(++C.seq),d:S.day,hr:Math.floor(e.st=='done'&&S.day==e.doneDay?gsoJ(21,24):gsoJ(8,24)),gid,a:a.id,h:a.h,ag:a.gid!=null?a.gid:gid,i:'gso_'+kind,cat:'ge',imp:hot?2:1,en,th,tone,tag:null,top:'geso:'+e.id+':'+kind+(id!=null?':'+id:''),lb:{en:'General Election',th:'เลือกตั้ง'},rel:{m:id!=null?+id:null,s:null,t:null},lk:Math.round(gsoJ(8,70)*sc*(hot?gsoJ(2.5,5):1)),rp:[],ev:'geso:'+e.id};C.posts.push(p);
 try{const n=Math.floor(gsoJ(0,2.5)+(hot?2:0));if(n)cm3Reply(p,n)}catch(x){}if(id!=null)O.fc[id]=(O.fc[id]||0)+1;gsoArc(e,{k:'f',m:id!=null?+id:null,a:a.h,g:p.ag,h:p.hr,t:[en,th],lk:p.lk,tn:tone,i:p.i,c:p.id});if(hot&&m)gsoHot(e,kind,m,tone);return p}
// a discussion many people joined reaches the member: pressure or encouragement, and a little more public attention
function gsoHot(e,kind,m,tone){if(ui.t)return;const O=gsoS(e),last=O.fx.filter(x=>x[1]==m.id).at(-1);if(last&&S.day-last[0]<7||O.fx.filter(x=>x[0]==S.day).length>1)return;const se=(()=>{try{return relRp(m).sens||1}catch(x){return 1}})();let w='';
 try{if(tone=='n'&&kind!='af_mgmt'){wlAdj(m,{str:gsoJ(.6,2.2)*se,mh:-gsoJ(.2,1)*se},'General Election talk');pdyHeat(m.id,gsoJ(.5,2));bsKamiSegs(m.id).forEach(s=>{if((s.loy||50)>55){s.eng=Math.min(100,(s.eng||50)+gsoJ(.2,.8))}else if((s.loy||50)<35)s.loy=Math.max(0,s.loy-gsoJ(.1,.5))});w='n'}
  else if(tone=='p'){m.mor=cl((m.mor??60)+gsoJ(.5,2));pdyHeat(m.id,gsoJ(.5,1.8));w='p'}else{pdyHeat(m.id,gsoJ(.4,1.4));w='u'}}catch(x){console.error(x)}if(w){O.fx.push([S.day,m.id,w,kind]);if(O.fx.length>30)O.fx.shift()}}
// whom fans talk about: known members more often, but everybody gets a turn
function gsoSub(e,ids,n=1){const O=gsoS(e),L=ids.map(get).filter(m=>m&&m.status!='graduated').map(m=>[m.id,(12+(m.pop||0))*gsoJ(.4,1.6)/(1+1.5*(O.fc[m.id]||0))]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);return n==1?L[0]:L.slice(0,n)}
const gsoRv=(r,q)=>i=>({r:r?gqrO(r,!!i):'',q:q?gqrO(q,!!i):'',d:r&&q&&r!=q?Math.abs(q-r):''}),gsoLast=(e,id)=>{const p=gePrevDone(e),r=p&&p.final.rows.find(x=>x.id==id);return r&&r.rank||null};
function gsoPal(ids,id,min=52){let b=null,v=min;ids.forEach(x=>{if(x==id)return;const q=prBond(+id,+x)||0;if(q>v){v=q;b=x}});return b}
// ---- a candidate's own result (only when the election is over) ---------------------------------------------------------------------------
function gsoRes(e,r){if(!r.rank)return'af_out';const H=geHistOf(e,r),q=H.prevRank||null,k7=glsK7(e,r),n=(e.groups[0]||{}).size||16;if(r.rank==1)return'af_win';if(q==1)return'af_lost1';if(k7&&!(q&&q<=7))return'af_k7';if(r.gi==0&&q&&q>n)return'af_sen';
 if(!q){const m=gsoM(r.id),ev=m&&(m.geRec||[]).some(h=>h.eid!=e.id&&h.rank);return ev?'af_cb':r.gi==0&&gsoP(.5)?'af_sen':'af_first'}return q>r.rank?'af_up':q<r.rank?'af_dn':'af_same'}
function gsoDone(e){const O=gsoS(e);if(O.dn.done)return;O.dn.done=1;O.q=[];const R=e.final.rows.filter(r=>!r.withdrawn&&get(r.id)),K=r=>{const k=gsoRes(e,r),H=geHistOf(e,r);return[k,gsoRv(r.rank,H.prevRank)]},w=R.find(r=>r.rank==1),by=new Map(R.map(r=>[r.id,r])),ids=R.map(r=>r.id),go=id=>{const r=by.get(id),[k,V]=K(r);return gsoPost(e,k,id,k=='af_lost1'&&w?w.id:null,V)};
 if(w)go(w.id);const k7=R.filter(r=>glsK7(e,r)&&r.rank>1).map(r=>r.id);gsoWho(e,k7,Math.min(3,Math.ceil(k7.length/2))).forEach(go);gsoWho(e,ids.filter(i=>i!=(w||{}).id&&!k7.includes(i)),Math.round(gsoC(ids.length*.1,2,6))).forEach(go);
 const sty=id=>{const[k]=K(by.get(id));return k};gsoWho(e,ids,Math.round(gsoC(ids.length*.2,4,14))).forEach((id,i)=>O.q.push([S.day+1+Math.floor(i/4),sty(id),id,null]));
 // friends, and members who were not in the election, congratulate those who did well
 const nice=R.filter(r=>r.rank&&(r.rank<=7||['af_first','af_sen','af_up','af_k7'].includes(K(r)[0]))).map(r=>r.id),all=S.members.filter(m=>m.status!='graduated'&&bsDeb(m)).map(m=>m.id);gsoWho(e,all,6).forEach((id,i)=>{const o=gsoPal(nice,id,45);if(o!=null)O.q.push([S.day+Math.floor(i/3),'af_fr',id,o])});
 gsoFans7(e,0)}
function gsoFans7(e,d){const R=e.final.rows.filter(r=>!r.withdrawn&&get(r.id)),q=r=>geHistOf(e,r).prevRank||null,V=r=>gsoRv(r.rank,q(r)),F=(k,r,o)=>r&&gsoFan(e,k,r.id,o?o.id:null,V(r)),n0=(e.groups[0]||{}).size||16,w=R.find(r=>r.rank==1),of=f=>{const L=R.filter(f),id=L.length?gsoSub(e,L.map(r=>r.id)):null;return id==null?null:R.find(r=>r.id==id)};
 const up=()=>F('af_up',of(r=>r.rank&&q(r)&&q(r)-r.rank>=3)),lost=()=>F('af_lost',of(r=>r.rank&&q(r)&&r.rank-q(r)>=3)),sen=()=>F('af_sen1',of(r=>r.gi==0&&r.rank&&(!q(r)||q(r)>n0))),out=()=>F('af_out',of(r=>!r.rank)),k7=()=>gePrevDone(e)?F('af_k7',of(r=>glsK7(e,r)&&!(q(r)&&q(r)<=7))):0,sp=()=>F('af_speech',of(r=>r.rank)),mom=()=>{const a=of(r=>r.rank),b=a&&gsoPal(R.map(r=>r.id),a.id,30);if(a&&b!=null)F('af_mom',a,{id:b});else F('af_mom',a)},prev=()=>F('af_prev',of(r=>r.rank&&q(r)&&q(r)!=r.rank));
 if(!d){F('af_win',w);if(gsoP(.75))F('af_winx',w);sen();lost();up();out();if(gsoP(.7))k7();return}
 if(gsoP(gsoC(1.15-d*.08,.12,1))){const P=d<4?[sp,mom,prev,k7,lost,up,()=>F('af_winx',w),()=>gsoFan(e,'af_single',w&&w.id),()=>gsoFan(e,'af_mgmt')]:[()=>gsoFan(e,'af_single',w&&w.id),()=>gsoFan(e,'af_next',gsoSub(e,R.map(r=>r.id))),prev,sp,mom,()=>gsoFan(e,'af_mgmt')];const a=gkcShuf(P);a[0]();if(d<5)a[1]();if(d<3)a[2]()}}
// ---- every day -------------------------------------------------------------------------------------------------------------------------------
function gsoDay(e){const ph=gsoPh(e);if(!ph){if(e.st=='done'&&e.so&&!e.so.ar)gsoOld(e);return}const O=gsoS(e);if(O.l===S.day)return;O.l=S.day;const D=O.dn,ap=e.ap||null,once=(k,ok=1)=>{if(D[k])return 0;D[k]=1;return ok},cand=(e.parts||[]).filter(id=>{const m=get(id);return m&&m.status!='graduated'}),N=cand.length;
 // 1. announcement
 if(ap&&ap.st!='plan'){const d=S.day-(ap.open??S.day),pool=geaPool().filter(bsDeb).map(m=>m.id);
  if(once('ann',d<=2)&&pool.length){gsoPlan(e,'ann',pool,Math.round(gsoC(pool.length*.16,2,11)),4);gsoFan(e,'an_hype');gsoFan(e,'an_want',gsoSub(e,pool));if(gsoP(.8))gsoFan(e,'an_rule');if(gsoP(.7))gsoFan(e,'an_cost')}
  if(D.ann&&d<=3&&!D.done){const s=gsoSub(e,pool,2),k=gsoR(['an_hype','an_prev','an_prev','an_riv','an_cost','an_want','an_rule']);if(s[0]!=null)gsoFan(e,k,s[0],s[1],gsoRv(null,gsoLast(e,s[0])))}
  // 2. candidates
  if(d>=2&&ph==2&&ap.st=='open'&&gsoP(.5))gsoReg(e,pool);if(ap.st=='closed'&&once('reg',S.day-(ap.close??S.day)<=3)){gsoPlan(e,'reg',cand,Math.round(gsoC(N*.13,2,9)),4);const no=pool.filter(i=>!ap.c[i]);if(no.length){gsoPlan(e,'regno',no,Math.min(2,no.length),3);gsoFan(e,'rg_no',gsoSub(e,no))}gsoReg(e,pool);gsoReg(e,pool)}}
 // 3. posters and videos
 const F=e.cf;if(F&&F.c){const in_=Object.keys(F.c).map(Number).filter(i=>cand.includes(i));if(F.pr&&once('po',S.day-F.d<=2))gsoPlan(e,'po',in_,Math.round(gsoC(N*.16,2,12)),3);if(F.vr&&once('vi',S.day-F.vd<=2))gsoPlan(e,'vi',in_,Math.round(gsoC(N*.16,2,12)),3);
  if(F.vr&&['voting','producing','setup'].includes(e.st))in_.forEach(i=>{const c=F.c[i];if(c.vi&&S.day-F.vd<=8&&once('v'+i))O.q.push([S.day+1+Math.floor(gsoJ(0,3)),'vo_vi',i,null]);else if((c.q||c.V<30)&&S.day-F.vd<=8&&!D['v'+i]&&gsoP(.25)&&once('v'+i))O.q.push([S.day+1,'vo_cr',i,null])})}
 // 4. early results: statements and the first talk come from ge-pre.js; here friends, and comparisons
 gePre2(e).forEach(p=>{if(!once('pre'+p.n2,S.day-p.day<=2))return;const R=p.rows.filter(r=>r.rank&&cand.includes(r.id)),top=R.filter(r=>r.rank<=7||!gsoLast(e,r.id)||gsoLast(e,r.id)-r.rank>=4).map(r=>r.id);gsoWho(e,cand,8).forEach((id,i)=>{const o=gsoPal(top,id);if(o!=null&&O.q.filter(q=>q[1]=='pfr').length<3)O.q.push([S.day+Math.floor(i/3),'pfr',id,o])});
  const V=r=>gsoRv(r.rank,gsoLast(e,r.id)),cut=geRanges(e).slice(0,-1).map(z=>z[1]),ed=R.filter(r=>cut.some(c=>r.rank>c&&r.rank<=c+2));if(ed.length){const r=gsoR(ed);gsoFan(e,'pr_line',r.id,null,V(r))}const pv=R.filter(r=>gsoLast(e,r.id)&&gsoLast(e,r.id)!=r.rank);if(pv.length){const id=gsoSub(e,pv.map(r=>r.id)),r=pv.find(x=>x.id==id);gsoFan(e,'pr_prev',id,null,V(r))}});
 // 5. the long weeks of voting
 if(e.st=='voting'&&N){const d=S.day-e.vStart,left=e.vEnd-S.day,L=Math.max(1,e.vEnd-e.vStart);
  if(left==1&&once('end')){gsoPlan(e,'vo_end',cand,Math.round(gsoC(N*.08,2,6)),1);gsoFan(e,'vo_last',gsoSub(e,cand));gsoFan(e,'vo_last',gsoSub(e,cand))}
  else{if(gsoP(gsoC(.3+N/160,.3,.75)))gsoPlan(e,gsoR(['vo_day','vo_day','vo_day','vo_thx','vo_thx','vo_mind','vo_enj','vo_wal']),cand,1,1);
   const late=d/L>.55,K=['vo_strat','vo_two','vo_cas','vo_cas','vo_dir','vo_mob','vo_mob','vo_fight','vo_def','vo_money'].concat(late?['vo_tired','vo_tired','vo_money','vo_fight']:['vo_strat','vo_two']);if(gsoP(.72)){const s=gsoSub(e,cand,3);gsoFan(e,gsoR(K),s[0],s[1])}if(gsoP(.25)){const s=gsoSub(e,cand,4);gsoFan(e,gsoR(K),s[2],s[3])}}}
 if(['closed','scheduled'].includes(e.st)&&N){if(gsoP(.55))gsoPlan(e,'wait',cand,1,1);if(gsoP(.7)){const s=gsoSub(e,cand,2);gsoFan(e,'wt_pred',s[0],s[1])}}
 // 6. the day itself
 if(e.st=='ceremony'&&once('day',!(e.lv&&e.lv.on))){O.q=O.q.filter(q=>q[1]=='wait'?0:1);gsoWho(e,cand,Math.round(gsoC(N*.12,2,8))).forEach(id=>gsoPost(e,'d_pre',id));gsoFan(e,'dy_go');gsoFan(e,'dy_go');gsoFan(e,'dy_fear',gsoSub(e,cand));gsoFan(e,'dy_fear',gsoSub(e,cand));const s=gsoSub(e,cand,2);gsoFan(e,'wt_pred',s[0],s[1])}
 // 7. afterwards
 if(e.st=='done'&&e.final&&D.done){const d=S.day-e.doneDay;if(d>0){gsoFans7(e,d);if(d>=2&&gsoP(gsoC(.95-d*.06,.1,.9)))gsoPlan(e,gsoR(d<6?['la_mem','la_mem','la_sp','la_rest','la_vow']:['la_mem','la_vow','la_vow','la_rest']),e.final.rows.filter(r=>!r.withdrawn).map(r=>r.id),1,1)}}
 const now=O.q.filter(q=>q[0]<=S.day);O.q=O.q.filter(q=>q[0]>S.day);now.forEach(([,k,id,o])=>{try{gsoSay(e,k,id,o)}catch(x){console.error('election post',x)}});gsoSweep(e)}
// the post is written on the day, from what is true on that day
function gsoSay(e,k,id,o){const ap=e.ap||{c:{},no:{}},c=(ap.c||{})[id],l=gsoLast(e,id);if(k=='ann')k=c?c.t=='man'?'regman':'ann_run':(ap.no||{})[id]?gsoP(.5)?'regno':'ann_no':gsoP(.75)?'ann_idk':'ann_no';else if(k=='reg')k=c&&c.t=='man'?'regman':l&&gsoP(.65)?'regback':!l&&!((get(+id)||{}).geRec||[]).length&&gsoP(.7)?'reg1':'reg';
 if(e.st!='done'&&/^(af_|la_)/.test(k)||e.st=='done'&&!/^(af_|la_)/.test(k))return null;let V=gsoRv(null,l);if(e.st=='done'){const r=geRow(e,+id);if(r)V=gsoRv(r.rank,geHistOf(e,r).prevRank)}if(k=='af_fr'){const r=geRow(e,+o);if(!r||!r.rank)return null;const t=(e.groups[r.gi]||{}).name;V=()=>({t})}
 if(k=='af_lost1'){const w=e.final.rows.find(r=>r.rank==1);o=w&&w.id}return gsoPost(e,k,id,o,V)}
function gsoReg(e,pool){const ap=e.ap,C=Object.keys(ap.c).map(Number).filter(get);if(!C.length)return;const man=C.filter(i=>ap.c[i].t=='man'),new_=C.filter(i=>!(get(i).geRec||[]).length),vol=C.filter(i=>ap.c[i].t=='vol'),hi=C.filter(i=>{const l=gsoLast(e,i);return l&&l<=12});
 const P=[new_.length&&(()=>gsoFan(e,'rg_first',gsoSub(e,new_))),vol.length&&(()=>gsoFan(e,'rg_yes',gsoSub(e,vol))),man.length&&(()=>gsoFan(e,'rg_man',gsoSub(e,man))),hi.length&&(()=>{const i=gsoSub(e,hi);gsoFan(e,'rg_press',i,null,gsoRv(null,gsoLast(e,i)))})].filter(Boolean);if(P.length)gsoR(P)()}
// fan posts that other parts of the game wrote about this election join its archive
function gsoSweep(e){const O=gsoS(e),n=p=>+String(p.id).slice(2)||0;let mx=O.sw;cmS().posts.forEach(p=>{if(p.cat!='ge'&&p.cat!='prege'||n(p)<=O.sw)return;if(n(p)>mx)mx=n(p);if(/^gso_/.test(p.i)||!(String(p.top).split(':').includes(String(e.id))||String(p.ev).split(':').includes(String(e.id))))return;if(p.gid!=null&&!(e.parts||[]).some(i=>{const m=gsoM(i);return m&&m.group==p.gid})&&p.gid!=gsAg())return;
  const k={gecamp:3,gepre:4}[p.i];gsoArc(e,{k:'f',d:p.d,...(k?{ph:k}:{}),m:p.rel?p.rel.m:null,a:p.h,g:p.ag,h:p.hr,t:[p.en,p.th],lk:p.lk,tn:String(p.tone||'u')[0],i:p.i,c:p.id})});O.sw=mx}
// after some weeks only the texts are kept; older elections keep their best-known posts
function gsoOld(e){const O=e.so;O.ar=1;O.q=[];O.c={};O.fc={};O.mp={};const L=geS().list.filter(z=>z.st=='done'&&z.so&&z.so.ar).sort((a,b)=>a.doneDay-b.doneDay);L.slice(0,-3).forEach(z=>{if(z.so.p.length>36){const k=new Set(z.so.p.slice().sort((a,b)=>b.lk*(b.k=='m'?1.5:1)-a.lk*(a.k=='m'?1.5:1)).slice(0,36));z.so.p=z.so.p.filter(x=>k.has(x))}});L.slice(0,-5).forEach(z=>{try{gchThin(z)}catch(x){}})}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{(S.groups||[]).forEach(g=>{if(!g||g.dis)return;const G=gsCtx(g.id,'ge'),L=G&&G.list;if(L&&L.some(e=>gsoPh(e)||e.so&&!e.so.ar))gsWith(g.id,()=>geS().list.forEach(e=>{try{gsoDay(e)}catch(x){console.error('election social',x)}}))})}catch(x){console.error(x)}return r}}
{const f=geFinish;geFinish=function(e){const was=e&&e.st,r=f.apply(this,arguments);if(was=='ceremony'&&e.st=='done')try{gsoDone(e)}catch(x){console.error('election social',x)}return r}}
// ---- Bloom Social: the category, and posts that carry her real poster or video ------------------------------------------------------------
BS_CAT.ge=['Election posts','โพสต์ช่วงเลือกตั้ง'];BS_BG.ge=['#ffe3f1','#dccbff'];
{const f=bsPostCard;bsPostCard=function(p,full){let h=f.apply(this,arguments);try{if(p.ge){const e=gsoFind(p.ge.e,bsMem(p.m));if(p.ge.a&&e&&e.cm&&e.cm.c&&e.cm.c[p.m])h=h.replace('<footer>',()=>`<div class="gsopic ${p.ge.a}"><img alt="" data-gso="${esc(p.ge.e)}|${p.m}|${p.ge.a}">${p.ge.a=='vi'?`<i aria-hidden="true"></i>`:''}</div><footer>`);if(e)h=h.replace('<small>',()=>`<small><span class="gsotag">${esc(e.name)}</span> · `);gsoPics()}}catch(x){console.error(x)}return h}}
const gsoFind=(eid,m)=>{for(const g of S.groups||[]){const G=gsCtx(g.id,'ge'),e=G&&(G.list||[]).find(z=>z.id==eid&&(!m||(z.parts||[]).includes(m.id)||(z.snap||{})[m.id]));if(e)return e}return null};
let GSO_T=0;function gsoPics(){if(GSO_T)return;GSO_T=setTimeout(()=>{GSO_T=0;document.querySelectorAll('img[data-gso]:not([src])').forEach(im=>{const[x,id,a]=im.dataset.gso.split('|'),e=gsoFind(x,bsMem(+id));if(!e||!e.cm||!e.cm.c||!e.cm.c[id])return;try{(a=='po'?gkcArt:gkcThumb)(e,+id,a=='po'?440:480,u=>{if(u)im.src=u})}catch(y){console.error(y)}})},60)}
// ---- the archive card: everything that was said during one election ---------------------------------------------------------------------
function gsoCard(e){const O=e.so,ch=typeof gchCount=='function'?gchCount(e):0;if(!(O&&O.p&&O.p.length)&&!ch)return'';const U=ui.gso&&ui.gso.e==e.id?ui.gso:(ui.gso={e:e.id,k:'',ph:0,n:8}),T=gpT,P=(O&&O.p||[]),set=(k,v)=>`ui.gso.${k}=${v};ui.gso.n=8;render()`,x18=typeof x18On=='function'&&x18On();
 const F=P.filter(p=>(!U.k||p.k==U.k)&&(!U.ph||p.ph==U.ph)).slice().sort((a,b)=>b.d-a.d||b.h-a.h),phs=[...new Set(P.map(p=>p.ph))].sort(),live=x18?new Map(cmS().posts.map(p=>[p.id,p])):null;
 const tx=p=>{if(x18&&p.k=='f'){const q=live.get(p.c);if(q&&q.x)p.x=q.x;if(p.x)try{const s=x18Text(p.x,{rel:{m:p.m},gid:p.g,cat:'ge',i:p.i,en:p.t[0]},p.a,UIP.lang=='th'?'th':'en');if(s)return s}catch(y){}}return p.t[UIP.lang=='th'?1:0]};
 const row=p=>{const m=p.m!=null?gsoM(p.m):null,who=p.k=='m'?`<b>${esc(m?m.stage||m.name:'?')}</b><em>Bloom Social</em>`:`<b>@${esc(p.a)}</b>${m?`<em>${esc(gsoNm(p.m))}</em>`:''}`;return`<div class="gsor k-${p.k}">${p.k=='m'?(m?ptc(m,38):''):cmAv(p.a,p.g)}<div><div class="gsoh">${who}<small>${gpTr(jd(p.d))} · ${T(...(GSO_PH[p.ph]||['','']))}</small></div><p>${esc(tx(p)).replace(/\n/g,'<br>')}</p><small class="gsol">${CM_ICO.like}${cmFmt(p.lk)}</small></div></div>`};
 const fx=(O&&O.fx||[]).filter(x=>gsoM(x[1])).slice(-4).reverse();
 return`<section class="c gso" data-notr><h3>${T('What people said','กระแสโซเชียลของการเลือกตั้ง')}</h3><p class="st">${T('Posts of the members on Bloom Social and the talk of the fans, from the announcement until after the ceremony.','โพสต์ของเมมเบอร์ใน Bloom Social และสิ่งที่แฟนๆ คุยกัน ตั้งแต่วันประกาศจนหลังจบพิธี')}</p>
 ${ch?`<button class="b p" onclick="gchOpen('${esc(e.id)}')">${T(`Live comments of the ceremony (${ch})`,`คอมเมนต์สดในพิธีประกาศผล (${ch})`)}</button>`:''}
 ${P.length?`<div class="gsof">${[['',T('All','ทั้งหมด')],['m',T('Members','เมมเบอร์')],['f',T('Fans','แฟนคลับ')]].map(([k,l])=>`<button class="b s ${U.k==k?'on':''}" aria-pressed="${U.k==k}" onclick="${set('k',`'${k}'`)}">${l}</button>`).join('')}<select aria-label="${T('Part of the election','ช่วงของการเลือกตั้ง')}" onchange="ui.gso.ph=+this.value;ui.gso.n=8;render()"><option value="0">${T('Every part','ทุกช่วง')}</option>${phs.map(k=>`<option value="${k}" ${U.ph==k?'selected':''}>${T(...GSO_PH[k])}</option>`).join('')}</select></div>
 ${fx.length?`<p class="gsox">${T('Talk that reached the members: ','กระแสที่มีผลกับเมมเบอร์: ')}${fx.map(x=>`<span class="x-${x[2]}">${esc(gsoNm(x[1]))} · ${x[2]=='n'?T('more pressure','กดดันขึ้น'):x[2]=='p'?T('encouraged','ได้กำลังใจ'):T('more attention','คนสนใจมากขึ้น')}</span>`).join('')}</p>`:''}
 <div class="gsol2">${F.slice(0,U.n).map(row).join('')||`<p class="st">${T('Nothing in this selection.','ไม่มีโพสต์ในตัวกรองนี้')}</p>`}</div>${F.length>U.n?`<button class="b s" onclick="ui.gso.n+=12;render()">${T(`Show more (${F.length-U.n} left)`,`แสดงเพิ่ม (เหลือ ${F.length-U.n})`)}</button>`:''}`:''}</section>`}
{const f=V.gearch;V.gearch=function(){let h=f.apply(this,arguments);try{const D=geS().list.filter(z=>z.st=='done'),e=D.find(z=>z.id==ui.gea);if(e)h+=gsoCard(e)}catch(x){console.error(x)}return h}}
{const f=V.ge;V.ge=function(){let h=f.apply(this,arguments);try{const e=geCur();if(e&&e.st!='done')h+=gsoCard(e)}catch(x){console.error(x)}return h}}
