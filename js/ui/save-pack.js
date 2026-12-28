// =====================================================================================
//  Smaller saves without losing anything: costume designs are stored once
// -------------------------------------------------------------------------------------
//  The same costume design is copied into many places (each member of a song, every Stage item, Theater and concert
//  snapshots, profiles, pictures). A day-642 save held 7,193 complete designs but only 238 different ones — about a third
//  of the file. When the game is saved (or exported), each design is written once into a pool and every place points to
//  it; when a save is loaded, every place gets its own full copy back, exactly as before (a plain save round-trip).
//  Older saves load as they are; this build reads both. Loaded first by migrate (this file is the last script).
// =====================================================================================
const SVK_IS=v=>v&&typeof v=='object'&&!Array.isArray(v)&&v.x&&typeof v.x=='object'&&v.top&&typeof v.top=='object'&&('bottom' in v)&&v.$d==null;
function svPack(o){if(o&&o._dp)svUnpack(o);const M=new Map(),pool=[];const rep=function(k,v){if(SVK_IS(v)){const s=JSON.stringify(v);let i=M.get(s);if(i==null){i=pool.length;pool.push(v);M.set(s,i)}return{$d:i}}return v};
 const j=JSON.stringify(o,rep);if(!pool.length||j[j.length-1]!='}')return j.length?j:JSON.stringify(o);return j.slice(0,-1)+(j.length>2?',':'')+'"_dp":'+JSON.stringify(pool)+'}'}
const svClone=typeof structuredClone=='function'?x=>structuredClone(x):x=>JSON.parse(JSON.stringify(x));
function svUnpack(s){if(!s||typeof s!='object'||!Array.isArray(s._dp))return s;const P=s._dp;delete s._dp;const tok=v=>v&&typeof v=='object'&&!Array.isArray(v)&&v.$d!=null&&Object.keys(v).length==1&&P[v.$d];
 const st=[s];while(st.length){const o=st.pop();if(Array.isArray(o)){for(let i=0;i<o.length;i++){const v=o[i];if(v&&typeof v=='object'){if(tok(v))o[i]=svClone(P[v.$d]);else st.push(v)}}}
  else{for(const k in o){const v=o[k];if(v&&typeof v=='object'){if(tok(v))o[k]=svClone(P[v.$d]);else st.push(v)}}}}return s}
// every load path ends in migrate(): restore the designs before any other migration reads the save
{const f=migrate;migrate=function(){try{if(S&&S._dp)svUnpack(S)}catch(e){console.error('svUnpack',e)}return f.apply(this,arguments)}}
if(typeof S!='undefined'&&S&&S._dp)svUnpack(S);
