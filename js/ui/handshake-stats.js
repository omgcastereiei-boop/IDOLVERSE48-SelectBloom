// =====================================================================================
//  Handshake Events — individual member statistics
// -------------------------------------------------------------------------------------
//  · Handshake Sessions (จำนวนครั้ง): every completed interaction with a member.
//  · Unique Visitors (จำนวนคน): distinct people who met that member at least once.
//  · Total unique attendees: distinct people at the whole event (never the sum of the
//    members' unique visitors, because one fan can meet several members).
//  · Tickets, sessions and visitors come from the event itself (hsGo in game-systems.js: totals per member and per
//    fan cohort). Results saved by older versions get an estimate from their recorded totals.
//  · Formats: Individual → statistics per member (one session per ticket at her booth);
//    Group Handshake → statistics per booth (members of a booth share them);
//    Group Hi-Touch (High-Five Event) → no handshake statistics at all.
//  · The result is stored with the event (P.hsx) and never recomputed, so save/load does
//    not change or duplicate it.
// =====================================================================================
// different people behind `cap` sessions per booth: a fan with several tickets mostly returns to the same booth (totals only —
// the same cost for 500 and for 500,000 sessions)
function hsxEst(cap,att){const T=cap.reduce((a,b)=>a+b,0),A=Math.max(0,Math.min(att|0,T)),k=A?T/A:1;return{att:A,uv:cap.map(c=>Math.min(c,A,Math.round(c/(1+(k-1)*.72))))}}
// statistics by format: Individual → per member · Group → per booth · Hi-Touch (High-Five) → none
const hsxOn=fmt=>fmt=='ind'||fmt=='grp';
function hsxCalc(P){const rows=P.rows||[],fmt=P.fmt;if(!hsxOn(fmt))return null;
 if(fmt=='grp'){const G=(P.groups||[]).map(g=>({name:g.name,m:(g.m||[]).filter(id=>rows.some(r=>r.mid==id))})).filter(g=>g.m.length),cap=G.map(g=>(rows.find(r=>r.mid==g.m[0])||{}).inter||0),R=hsxEst(cap,P.att);
  const booths=G.map((g,i)=>({name:g.name,m:g.m.slice(),ses:cap[i],uv:(rows.find(r=>r.mid==g.m[0])||{}).uv??R.uv[i]}));return{v:2,fmt,att:R.att,ses:booths.reduce((a,b)=>a+b.ses,0),booths,made:S?S.day:null}}
 const cap=rows.map(r=>r.inter||0),R=hsxEst(cap,P.att),mem=rows.map((r,i)=>({mid:r.mid,name:r.name,ses:cap[i],uv:r.uv??R.uv[i]}));return{v:2,fmt,att:R.att,ses:mem.reduce((a,x)=>a+x.ses,0),mem,made:S?S.day:null}}
function hsxOf(P){if(!P||!Array.isArray(P.rows))return null;if(!hsxOn(P.fmt)){if(P.hsx)delete P.hsx;return null}const X=P.hsx;
 if(X&&X.v===2&&X.fmt==P.fmt)return X;
 // statistics saved by the first version: Group events become booth statistics (same numbers, no recount); Individual stays as it was
 if(X&&X.v===1&&X.fmt==P.fmt){if(P.fmt=='grp'){const by=new Map();(X.mem||[]).forEach(m=>{const k=m.booth||'Booth';if(!by.has(k))by.set(k,{name:k,m:[],ses:m.ses,uv:m.uv});by.get(k).m.push(m.mid)});const booths=[...by.values()];P.hsx={v:2,fmt:'grp',att:X.att,ses:booths.reduce((a,b)=>a+b.ses,0),booths,made:X.made,ev:X.ev,day:X.day,day2:X.day2,late:X.late}}else P.hsx={...X,v:2};return P.hsx}
 P.hsx=hsxCalc(P);if(P.hsx&&P.r2done==null)P.hsx.late=1;return P.hsx}
{const f=hsRun2;hsRun2=function(ev,part){const r=f.apply(this,arguments);try{if(part==2&&ev&&ev.done&&ev.plan&&!ev.plan.hsx&&hsxOn(ev.plan.fmt)){const P=ev.plan;P.hsx=hsxCalc(P);P.hsx.ev=ev.id;P.hsx.day=ev.day;P.hsx.day2=ev.day2;P.r2done=1}}catch(e){console.error(e)}return r}}
function hsxSort(k){const s=ui.hss=ui.hss||{k:'ses',d:'d'};if(s.k==k)s.d=s.d=='d'?'a':'d';else{s.k=k;s.d=k=='name'?'a':'d'}render()}
function hsxHtml(P){if(!P||!hsxOn(P.fmt)||(P.v==3&&P.fmt=='ind'))return''; // Individual: the member cards carry these numbers
 const X=hsxOf(P);if(!X)return'';const s=ui.hss=ui.hss||{k:'ses',d:'d'},F=HSF[P.fmt]||{n:''},grpM=P.fmt=='grp',dir=s.d=='a'?1:-1,arrow=k=>s.k==k?(s.d=='a'?' ▲':' ▼'):'';
 const items=grpM?X.booths.map(b=>({...b,key:b.name})):X.mem.map(x=>{const m=get(x.mid);return{...x,name:m?m.name:x.name}});
 const L=items.slice().sort((a,b)=>s.k=='name'?dir*String(a.name).localeCompare(String(b.name)):(dir*(a[s.k]-b[s.k])||b.ses-a.ses||String(a.name).localeCompare(String(b.name))));
 const topS=items.slice().sort((a,b)=>b.ses-a.ses)[0],topU=items.slice().sort((a,b)=>b.uv-a.uv)[0],same=topS&&topU&&topS===topU,unit=grpM?'booth':'member',isTS=x=>topS&&x.name==topS.name&&x.ses>0,isTU=x=>topU&&x.name==topU.name&&x.uv>0;
 const K=(a,b,c)=>`<div class="c hsxk"><small>${a}</small><b>${b}</b>${c?`<span class="st">${c}</span>`:''}</div>`;
 const who=x=>grpM?`<span class="hsxm"><span class="hsxfs">${x.m.slice(0,6).map(id=>{const m=get(id);return m?ptc(m,30):''}).join('')}${x.m.length>6?`<i>+${x.m.length-6}</i>`:''}</span><span><b>${esc(x.name)}</b><small class="st">${x.m.map(id=>esc((get(id)||{}).name||'')).join(', ')}</small>${badge(x)}</span></span>`:(()=>{const m=get(x.mid);return`<span class="hsxm">${m?ptc(m,34):''}<span><a class="hsxn" onclick="${m?`mpOpen(${m.id})`:''}">${esc(x.name)}</a>${badge(x)}</span></span>`})();
 function badge(x){const a=isTS(x),b=isTU(x);return same&&a?'<span class="tag hsxb">★ Most sessions &amp; visitors</span>':a?'<span class="tag hsxb">★ Most sessions</span>':b?'<span class="tag hsxb u">★ Most unique visitors</span>':''}
 return`<div class="hsx"><h3>${grpM?'Booth handshake statistics':'Individual handshake statistics'}</h3><p class="st" data-notr>${HS_T(`<b>Handshake Sessions</b> count every completed handshake, including repeat visits. <b>Unique Visitors</b> count each person once per ${unit}.${grpM?" The members of a booth share that booth's statistics; they are not split between them.":''} The event total counts each person once.`,`<b>จำนวนครั้ง</b> นับทุกครั้งที่จับมือ รวมคนที่มาซ้ำ <b>จำนวนคน</b> นับแต่ละคนครั้งเดียวต่อ${grpM?'บูธ เมมเบอร์ในบูธเดียวกันใช้สถิติร่วมกัน ไม่หารแบ่ง':'เมมเบอร์'} ส่วนยอดรวมของงานนับแต่ละคนครั้งเดียว`)}</p>
 <div class="hsxks">${K('Total Handshake Sessions',X.ses.toLocaleString(),grpM?'all booths':'all members')}${K('Total unique fan attendees',X.att.toLocaleString(),'each person once')}${grpM?K('Booths',X.booths.length,`${X.booths.reduce((a,b)=>a+b.m.length,0)} members`):K('Participating members',X.mem.length)}${K(grpM?'Booth with most sessions':'Most Handshake Sessions',topS?esc(topS.name):'—',topS?topS.ses.toLocaleString()+' sessions':'')}${K(grpM?'Booth with most visitors':'Most Unique Visitors',topU?esc(topU.name):'—',topU?topU.uv.toLocaleString()+' people':'')}</div>
 <div class="hsxt" role="table"><div class="hsxr hsxh" role="row"><button class="hsxs" onclick="hsxSort('name')">${grpM?'Booth':'Member'}${arrow('name')}</button><button class="hsxs" onclick="hsxSort('ses')">Handshake Sessions${arrow('ses')}</button><button class="hsxs" onclick="hsxSort('uv')">Unique Visitors${arrow('uv')}</button></div>
 ${L.map(x=>`<div class="hsxr ${isTS(x)||isTU(x)?'top':''}" role="row">${who(x)}<b class="hsxv">${x.ses.toLocaleString()}</b><b class="hsxv">${x.uv.toLocaleString()}</b></div>`).join('')}</div>
 <p class="st">Saved with this event${X.late?' (reconstructed from the recorded event results)':''}.</p></div>`}
{const f=hsResHtml;hsResHtml=function(P){const h=f.apply(this,arguments);try{const x=hsxHtml(P);if(!x)return h;const i=h.indexOf('<h3>Members</h3>');return i>=0?h.slice(0,i)+x+h.slice(i):h+x}catch(e){console.error(e);return h}}}
