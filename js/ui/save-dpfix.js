// =====================================================================================
//  Repair of mixed-up costumes
// -------------------------------------------------------------------------------------
//  Until now a player on a slow connection could tap Continue before save-pack.js had arrived. The designs then stayed
//  packed ({$d:n}), and the next save wrote a second pool behind the old one: n pointed into the wrong pool, and almost
//  every costume became another one. The page now waits for all files (body.ldg). Here:
//  · a save text with two pools is read with the right one (svParse);
//  · a game that was already loaded and saved in the wrong state is compared once with such a text, if this browser still
//    has one (last load backup, restore points). Its costumes are changed back only if they are clearly the mixed-up ones.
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
async function dpxRun(){const s=S;if(!s||s.dpok||DPX.busy)return;DPX.busy=1;let n=0;try{const T=[];if(DPX.old)T.push(()=>DPX.old);
 const L=(await tmbIx()).filter(x=>x.g==s.tmid).sort((a,b)=>b.ts-a.ts);L.forEach(x=>T.push(async()=>{const v=TMB.mem.get(x.id)||await svGet('tmb:'+x.id);return v?await tmbUnzip(v):null}));
 for(const t of T){let raw=null;try{raw=await t()}catch(e){}if(S!==s)return;if(dpxTwo(raw))try{n+=dpxApply(s,raw)}catch(e){console.error('costume repair',e)}await new Promise(r=>setTimeout(r,30))}
 s.dpok=1;if(n){SVP.now=1;try{save()}finally{SVP.now=0}render();toast(UIP.lang=='th'?'กู้ชุดที่สลับกันกลับมาแล้ว':'Mixed-up costumes were restored.')}}catch(e){console.error('costume repair',e)}finally{DPX.busy=0}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);if(S&&!S.dpok)setTimeout(dpxRun,900);return r}}
