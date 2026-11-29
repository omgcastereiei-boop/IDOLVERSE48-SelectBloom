// BLOOM contestants who are still in their group's General Election and are ranked take part in that election's
// single: the GE single's Senbatsu keeps them (eligibility and BLOOM schedule do not block them for it).
function blgIds(){const s=new Set();try{const p=S.pj;if(!p)return s;(usedSongs(p)||[]).forEach(i=>{const o=S.songs[i];if(o&&o.ge)(o.fm&&o.fm.sl||[]).forEach(z=>{if(z.m!=null)s.add(z.m)})});
 const eid=p.ge||p.geNext;if(eid){const e=(geS().list||[]).find(z=>z.id==eid);if(e&&e.final)geLineups(e).forEach(L=>L.ids.forEach(id=>s.add(id)))}}catch(e){}return s}
if(typeof gsElig=='function'){const f=gsElig;gsElig=function(o0){const r=f.apply(this,arguments);try{const o=o0||S.songs[ui.es];if(!(o&&o.ge)&&!(S.pj&&(S.pj.ge||S.pj.geNext)))return r;const add=blgIds(),have=new Set(r.map(m=>m.id));add.forEach(id=>{const m=get(id);if(m&&!have.has(id)&&m.status!='graduated')r.push(m)})}catch(e){}return r}}
{const f=gsCommits;gsCommits=function(mid){const L=f.apply(this,arguments);try{if(blgIds().has(+mid))return L.filter(x=>x.type!='bloom')}catch(e){}return L}}
