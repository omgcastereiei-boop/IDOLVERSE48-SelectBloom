// =====================================================================================
//  Repair of mixed-up costumes
// -------------------------------------------------------------------------------------
//  Until now a player on a slow connection could tap Continue before save-pack.js had arrived. The designs then stayed
//  packed ({$d:n}), and the next save wrote a second pool behind the old one: n pointed into the wrong pool, and almost
//  every costume became another one. The page now waits for all files (body.ldg). Here:
//  · a save text with two pools is read with the right one (svParse);
//  · a game that was already loaded and saved in the wrong state is compared once with such a text, if this browser still
//    has one (last load backup), then with the restore points. Its costumes are changed back only if they are clearly mixed up.
// =====================================================================================
const DPX_K='"_dp":[';
const dpxTwo=raw=>typeof raw=='string'&&raw.indexOf(DPX_K)!=raw.lastIndexOf(DPX_K);
// → {o: the save without pools, right: design of token n, wrong: design an ordinary read gave it}
function dpxRead(raw){const i=raw.lastIndexOf(DPX_K);const o=JSON.parse(raw.slice(0,i).split(DPX_K).join('"_dpo":[')+raw.slice(i)),N=o._dp,O=(o._dpo||[]).map(v=>v&&v.$d!=null?N[v.$d]:v);delete o._dp;delete o._dpo;return{o,N,O}}
const dpxTok=v=>v&&typeof v=='object'&&!Array.isArray(v)&&v.$d!=null&&Object.keys(v).length==1;
function dpxWalk(root,is,fn){const st=[root];while(st.length){const o=st.pop();for(const k in o){const v=o[k];if(!v||typeof v!='object')continue;if(is(v))fn(o,k,v);else st.push(v)}}}
{const f=svParse;svParse=function(raw){if(!dpxTwo(raw))return f.apply(this,arguments);try{const{o,N,O}=dpxRead(raw);dpxWalk(o,dpxTok,(p,k,v)=>{const d=v.$d<O.length?O[v.$d]:N[v.$d];if(d)p[k]=svClone(d)});return svValid(o)?svRepair(o):null}catch(e){console.error('save pools',e);return f.apply(this,arguments)}}}
try{SO.raw=null;SO.val=null}catch(e){}
// the last load backup is about to be replaced: keep the previous text for the check below
const DPX={old:null,busy:0};
{const f=svPut;let seen=0;svPut=function(k,v){if(k!='bak_load'||seen)return f.apply(this,arguments);seen=1;return svGet(k).then(r=>{if(dpxTwo(r))DPX.old=r}).then(()=>f(k,v))}}
// how many places of game s show the wrong / the right design of this text; then the way back
function dpxApply(s,raw){const{o,N,O}=dpxRead(raw),R=O.map(x=>JSON.stringify(x)),W=N.map(x=>JSON.stringify(x)),back=new Map();R.forEach((r,i)=>{if(W[i]!=null&&r!=W[i])back.set(W[i],O[i])});
 let bad=0,ok=0;const st=[[o,s]];while(st.length){const[a,b]=st.pop();for(const k in a){const x=a[k],y=b[k];if(!x||!y||typeof x!='object'||typeof y!='object')continue;if(dpxTok(x)){const n=x.$d;if(n<O.length&&W[n]!=null&&R[n]!=W[n]){const j=JSON.stringify(y);if(j==W[n])bad++;else if(j==R[n])ok++}}else st.push([x,y])}}
 if(bad<4||bad<ok*3)return 0;let n=0;dpxWalk(s,SVK_IS,(p,k,v)=>{const d=back.get(JSON.stringify(v));if(d){p[k]=svClone(d);n++}});return n}
// ---- the text with two pools is gone: compare with restore points (time-back.js) ------------------------------------------
//  A plan is a Map: design object in the game → the design it should be. Songs, stages and pinned designs are compared
//  place by place (by id, group by group); every other place follows the pairs wrong → right found there.
const dpxPr=(m,a,b)=>{const q=m.get(a)||m.set(a,new Map()).get(a);q.set(b,(q.get(b)||0)+1)};
function dpxCore(s){const R={},g0=s.ag!=null?s.ag:s.groups[0]&&s.groups[0].id;(s.groups||[]).forEach(g=>{const c=g.id==g0?s:g.ctx||{};R['g'+g.id]={songs:c.songs||{},st:(c.th||{}).st||{},ver:(c.th||{}).ver||{}}});R.lib=(s.czLib||{}).ds||[];R.prd=s.prdc||{};return R}
const dpxKey=L=>{const k=['id','rid','mid'].find(q=>L.every(x=>x&&typeof x=='object'&&x[q]!=null)&&new Set(L.map(x=>x[q])).size==L.length);return k||null};
function dpxPairs(a,b,fn){if(Array.isArray(a)&&Array.isArray(b)){const k=a.length&&b.length&&dpxKey(a);if(k&&dpxKey(b)==k){const M=new Map(a.map(x=>[x[k],x]));b.forEach(y=>{const x=M.get(y[k]);if(x)one(x,y)});return}if(a.length!=b.length)return}
 else if(Array.isArray(a)!=Array.isArray(b))return;for(const k in b)if(a[k])one(a[k],b[k]);
 function one(x,y){if(!x||!y||typeof x!='object'||typeof y!='object')return;const p=SVK_IS(x),q=SVK_IS(y);if(p&&q)fn(x,y);else if(!p&&!q)dpxPairs(x,y,fn)}}
function dpxFrom(pt,s){const L=[],V=new Map();let same=0,diff=0;dpxPairs(dpxCore(pt),dpxCore(s),(x,y)=>{const a=JSON.stringify(x),b=JSON.stringify(y);if(a==b){same++;dpxPr(V,b,b)}else{diff++;L.push([y,x,b,a]);dpxPr(V,b,a)}});
 const J=new Map();L.forEach(([,x])=>J.set(JSON.stringify(x),x));const back=new Map();V.forEach((q,b)=>{const T=[...q].sort((x,y)=>y[1]-x[1]),n=T.reduce((t,x)=>t+x[1],0);if(T[0][0]!=b&&T[0][1]>=n*.6)back.set(b,J.get(T[0][0]))});
 // the mark of this bug: the wrong design is the one that stands k places earlier in saving order (new costumes made by the player are not)
 const O=dpxOrder(pt).I,vk={};L.forEach(([,,b,a])=>{const k=O.get(a)-O.get(b);if(k>0)vk[k]=(vk[k]||0)+1});const mv=Math.max(0,...Object.values(vk));
 const at=new Map(L.map(([y,x])=>[y,x]));
 return{at,same,diff,mv,kinds:back.size,get back(){return back},fill(){const C=new Set();dpxWalk(dpxCore(s),SVK_IS,(p,k,v)=>C.add(v));dpxWalk(s,SVK_IS,(p,k,v)=>{if(C.has(v))return;const d=back.get(JSON.stringify(v));if(d)at.set(v,d)});return this}}}
const dpxBad=P=>P.diff>=6&&P.kinds>=3&&P.diff>=P.same&&P.mv>=P.diff*.5;
// ---- no restore point either: the second pool was the first one moved by a few places, so the right design is the one that
//  follows k places later in saving order. Pinned stage designs (th.ver) carry a hash of the right design: they give k.
function dpxOrder(s){const L=[],I=new Map(),go=o=>{for(const k in o){const v=o[k];if(!v||typeof v!='object')continue;if(SVK_IS(v)){const j=JSON.stringify(v);if(!I.has(j)){I.set(j,L.length);L.push(v)}}else go(v)}};go(s);return{L,I}}
function dpxShift(s,k,O){O=O||dpxOrder(s);const at=new Map();dpxWalk(s,SVK_IS,(p,q,v)=>{const i=O.I.get(JSON.stringify(v)),d=O.L[i+k];if(d)at.set(v,d)});return{at}}
function dpxGuess(s){const H=[];Object.values(dpxCore(s)).forEach(c=>c.ver&&Object.values(c.ver).forEach(v=>{if(v.h&&v.p)H.push(v)}));if(H.length<3)return 0;const O=dpxOrder(s),h=O.L.map(x=>thHash(JSON.stringify(x))),vote={};let ok=0;
 H.forEach(v=>{const i=O.I.get(JSON.stringify(v.p));if(h[i]==v.h){ok++;return}const j=h.indexOf(v.h);if(j>i)vote[j-i]=(vote[j-i]||0)+1});const T=Object.entries(vote).sort((a,b)=>b[1]-a[1])[0];return T&&T[1]>=3&&T[1]>ok&&T[1]>=(H.length-ok)*.6?+T[0]:0}
function dpxDo(s,plan){let n=0;const at=plan.at,W=[];dpxWalk(s,SVK_IS,(p,k,v)=>{const d=at.get(v);if(d&&JSON.stringify(d)!=JSON.stringify(v))W.push([p,k,JSON.stringify(d)])});W.forEach(([p,k,j])=>{p[k]=JSON.parse(j);n++});return n}
async function dpxPts(s){return(await tmbIx()).filter(x=>x.why!='fwd'&&(x.g==s.tmid||x.co&&x.co==s.co)).sort((a,b)=>b.ts-a.ts)}
async function dpxLoad(x){const v=TMB.mem.get(x.id)||await svGet('tmb:'+x.id),raw=v?await tmbUnzip(v):null,p=raw&&svParse(raw);if(p&&p._dp)svUnpack(p);return p}
const dpxNap=()=>new Promise(r=>setTimeout(r,30));
async function dpxRun(){const s=S;if(!s||s.dpok>1||DPX.busy)return;DPX.busy=1;let n=0;const keep=async()=>{if(!n)await tmbTake('fwd')};
 try{if(dpxTwo(DPX.old))try{const k=dpxApply(s,DPX.old);n+=k}catch(e){console.error('costume repair',e)}
  // the oldest comparable point first: when it agrees with the game nothing is wrong and nothing else is read
  const Q=await dpxPts(s);for(let round=0;round<3;round++){let lo=-1,P=null;for(let i=Q.length-1;i>=0&&i>=Q.length-3;i--){const pt=await dpxLoad(Q[i]).catch(()=>null);await dpxNap();if(S!==s)return;if(!pt)continue;const z=dpxFrom(pt,s);if(z.same+z.diff<8)continue;if(dpxBad(z)){lo=i;P=z}break}
   if(lo<0)break;let a=0,b=lo;while(a<b){const m=(a+b)>>1,pt=await dpxLoad(Q[m]).catch(()=>null);await dpxNap();if(S!==s)return;const z=pt&&dpxFrom(pt,s);if(z&&dpxBad(z)){b=m;P=z}else a=m+1}
   await keep();if(S!==s)return;const k=dpxDo(s,P.fill());n+=k;if(!k)break}
  if(!n){const k=dpxGuess(s);if(k){await keep();if(S!==s)return;n+=dpxDo(s,dpxShift(s,k))}}
  s.dpok=2;if(n)dpxDone(dpxT('Mixed-up costumes were restored.','กู้ชุดที่สลับกันกลับมาแล้ว'))}catch(e){console.error('costume repair',e)}finally{DPX.busy=0}}
function dpxDone(t){SVP.now=1;try{save()}finally{SVP.now=0}render();toast(t)}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);if(S&&!(S.dpok>1))setTimeout(dpxRun,900);return r}}
// ---- by hand: choose the source, compare the pictures, then change only the costumes ---------------------------------------
const dpxT=(e,t)=>UIP.lang=='th'?t:e;
// up to 4 works: the stages on now, then the newest songs with the most changes
function dpxShow(s,plan){const C=dpxCore(s),L=[];Object.keys(C).forEach(k=>{const c=C[k];if(!c.st)return;const add=(t,mem,w)=>{const M=Object.entries(mem||{}).map(([id,z])=>[+id,z&&z.own&&z.own.p]).filter(z=>z[1]&&ctMem(z[0]));if(!M.length)return;const ch=M.filter(z=>{const d=plan.at.get(z[1]);return d&&JSON.stringify(d)!=JSON.stringify(z[1])}).length;L.push({t,M,w:w+(ch?1e6:0)})};
  Object.values(c.st).forEach(x=>{if(x.status!='active')return;const it=[...(x.items||[]),...((x.enc||{}).items||[])].find(i=>i.k=='song'&&i.cdz&&Object.keys(i.cdz.mem||{}).length>4);if(it)add(`${x.name} · ${((c.songs||{})[it.song]||{}).title||''}`,it.cdz.mem,5e5)});
  Object.values(c.songs).forEach(o=>o.cdz&&add(o.title,o.cdz.mem,o.rel||0))});return L.sort((a,b)=>b.w-a.w).slice(0,4)}
function dpxPv(s,plan){const row=(M,on)=>`<div class="dpxr">${M.slice(0,6).map(([id,p])=>{const m=ctMem(id),a=ap(m),d=on&&plan.at.get(p)||p;return`<svg viewBox="10 -2 80 200">${fig(m,{pose:0,of:a.of,oh:a.oh,ac:a.ac,ex:2,cd:d})}</svg>`}).join('')}</div>`;const L=dpxShow(s,plan);
 return L.length?L.map(x=>`<section class="dpxs"><b>${esc(x.t)}</b><div><small>${dpxT('Now','ตอนนี้')}</small>${row(x.M,0)}</div><div class="on"><small>${dpxT('After','หลังกู้')}</small>${row(x.M,1)}</div></section>`).join(''):`<p class="st">${dpxT('No costumes to compare.','ไม่มีชุดให้เทียบ')}</p>`}
async function dpxOpen(){if(!S||DPX.busy||TMB.busy||ADVL_ON||JMP)return;DPX.q=await dpxPts(S);DPX.plan=null;ui.mod={t:'html',dpx:1,h:dpxHtml('')};render()}
function dpxHtml(b,on){const Q=DPX.q||[];return`<div data-notr><h2 class="ht">${dpxT('Restore costumes only','กู้เฉพาะชุด')}</h2><p class="st">${dpxT('Dates, money, fans and results stay as they are. Choose a day on which the costumes were still right and compare the pictures. If no day is right, try “Calculated”.','วันที่ เงิน แฟน และผลงานอยู่เหมือนเดิม เลือกวันที่ชุดยังถูกอยู่ แล้วเทียบภาพก่อนกด ถ้าไม่มีวันไหนถูก ลอง “คำนวณใหม่”')}</p>
 <div class="dpxq">${Q.map(x=>`<button class="b s ${on==x.id?'p':''}" onclick="dpxPick('${x.id}')">${jmpFmt(x.day)}</button>`).join('')}${[1,2,3].map(k=>`<button class="b s ${on=='k'+k?'p':''}" onclick="dpxPick('k${k}')">${dpxT('Calculated','คำนวณใหม่')} ${k}</button>`).join('')}</div>${b}</div>`}
async function dpxPick(id){const s=S;if(DPX.busy)return;DPX.busy=1;const mine=()=>S===s&&ui.mod&&ui.mod.dpx;try{ui.mod.h=dpxHtml(`<p class="st">${dpxT('Reading…','กำลังอ่าน…')}</p>`,id);render();await dpxNap();let P;if(id[0]=='k'&&id.length==2)P=dpxShift(s,+id[1]);else{const pt=await dpxLoad(DPX.q.find(x=>x.id==id));if(!pt)throw new Error('point');P=dpxFrom(pt,s).fill()}
  if(!mine())return;DPX.plan=P;ui.mod.h=dpxHtml(dpxPv(s,P)+`<div class="row"><button class="b p" onclick="dpxUse()">${dpxT('Use these costumes','ใช้ชุดเหล่านี้')}</button><span class="st">${dpxT('Can be undone from “Go back in time”.','ยกเลิกได้จากเมนู “ย้อนเวลา”')}</span></div>`,id);render()}
 catch(e){console.error('costume repair',e);if(mine()){ui.mod.h=dpxHtml(`<p class="st">${dpxT('This day could not be read.','อ่านข้อมูลวันนี้ไม่ได้')}</p>`,id);render()}}finally{DPX.busy=0}}
async function dpxUse(){const s=S,P=DPX.plan;if(!P||DPX.busy)return;DPX.busy=1;try{const k=await tmbTake('fwd');if(!k||S!==s)return toast(dpxT('Today could not be kept, so nothing was changed.','เก็บข้อมูลก่อนแก้ไว้ไม่ได้ จึงยังไม่ได้เปลี่ยน'),'err');const n=dpxDo(s,P);DPX.plan=null;s.dpok=2;ui.mod=null;dpxDone(n?dpxT('Costumes restored.','กู้ชุดเรียบร้อยแล้ว'):dpxT('The costumes are already the same.','ชุดเหมือนเดิมอยู่แล้ว'))}finally{DPX.busy=0}}
{const f=tmbHtml;tmbHtml=function(){return f.apply(this,arguments).replace('</h2>',`</h2><button class="b s p" onclick="dpxOpen()">${dpxT('Wrong costumes? Restore costumes only','ชุดผิดเพลง? กู้เฉพาะชุด ไม่ย้อนวัน')}</button>`)}}
{const f=V.manage;V.manage=function(){return f.apply(this,arguments).replace(/(<button class="b" data-notr onclick="tmbOpen\(\)">)/,`<button class="b" data-notr onclick="dpxOpen()">${dpxT('Restore costumes only','กู้เฉพาะชุด')}</button>$1`)}}
