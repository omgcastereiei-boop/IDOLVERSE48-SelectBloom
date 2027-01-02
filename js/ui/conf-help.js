// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Ways out of a schedule conflict when a single / album starts production
// -------------------------------------------------------------------------------------
//  The conflict window of “Start production” offers what can solve it:
//   · move the MV filming of the other group to its nearest free days (the release day, or premiere concert, is kept)
//   · use the nearest release day on which every member is free (a concert premiere becomes a normal release)
//   · start anyway (voted lineups, or no free day at all)
// =====================================================================================
const CFH_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const cfhClash=p=>gsProdPlan(p).flatMap(a=>gsConf(a.ids,a.day,a.s,a.e,gsAg()));
// nearest release day without any clash
function cfhDay(p){if(!p||p.status!='draft')return null;const old=p.relPick,mn=seRelMin();try{for(let d=mn;d<mn+90;d++){p.relPick=d;if(!seRelConf(p,d).length&&!cfhClash(p).length)return d}}catch(e){console.error(e)}finally{if(old==null)delete p.relPick;else p.relPick=old}return null}
// the other group's filming: where it could go. taken = days this release needs, per member
function cfhMvPlan(p){const C=cfhClash(p);if(!C.length||C.some(c=>c.src!='res'||c.type!='mv'))return null;const own=gsProdPlan(p),out=[],R=gsSched().res;
 for(const act of new Set(C.map(c=>c.id))){const rows=R.filter(r=>r.act==act&&r.st=='ok');if(!rows.length)return null;const gid=rows[0].gid,song=String(act).slice(String(act).indexOf(':')+1),q=gsCtx(gid,'pj'),o=(gsCtx(gid,'songs')||{})[song],v=o&&o.mv;
  if(!v||!q||q.status!='producing'||(v.st&&!['plan','confirmed'].includes(v.st)))return null;const ds=rows.map(r=>r.day),a=Math.min(...ds);if(a<=S.day)return null;const lag=v.tl?Math.max(v.tl.end,v.tl.ready)-v.tl.film:Math.max(...ds)-a,last=Math.max(q.releaseDay-lag-1,v.tl&&v.tl.ready>=q.releaseDay?a:0);
  const free=dd=>rows.every(r=>{const d=r.day+dd;if(own.some(w=>w.day==d&&w.ids.includes(r.mid)&&w.s<r.e&&r.s<w.e))return false;return!gsCommits(r.mid,d,d).some(c=>c.id!=act&&c.s<r.e&&r.s<c.e)});
  let to=null;for(let k=1;k<60&&to==null;k++)for(const dd of[k,-k]){const d=a+dd;if(d<=S.day||d>last)continue;if(free(dd)){to=dd;break}}if(to==null)return null;out.push({act,gid,v,rows,dd:to,t:o.title,from:a})}
 return out}
function cfhMv(){const p=S.pj,L=p&&p.status=='draft'?cfhMvPlan(p):null;if(!L||!L.length)return toast(CFH_T('The filming cannot be moved.','ย้ายวันถ่าย MV ไม่ได้'),'err');
 L.forEach(z=>{z.rows.forEach(r=>{r.day+=z.dd});if(z.v.fd!=null)z.v.fd+=z.dd;if(z.v.tl){['film','end','ready'].forEach(k=>{z.v.tl[k]+=z.dd})}});ui.mod=null;
 toast(CFH_T(`MV filming moved: ${L.map(z=>`“${z.t}” → ${jd(z.from+z.dd)}`).join(', ')}. Press Start production again.`,`ย้ายวันถ่าย MV แล้ว: ${L.map(z=>`“${z.t}” → ${jd(z.from+z.dd)}`).join(', ')} กดเริ่มผลิตอีกครั้งได้เลย`));render()}
function cfhRel(d){const p=S.pj;if(!p||p.status!='draft'||!(d>=seRelMin()))return;if(p.ccPrem){const P=cpPremOf(p);if(P&&!P.bad)p.ccShow=p.ccPrem;delete p.ccPrem}p.relPick=d;ui.mod=null;toast(CFH_T(`Release day: ${jd(d)}. Press Start production again.`,`วันวางขาย: ${jd(d)} กดเริ่มผลิตอีกครั้งได้เลย`));render()}
// Start although somebody is busy: offered when the lineup is fixed by a vote (nobody can be swapped) or when no free day exists within 90 days,
// so that a release can never get stuck. Her other activity stays as it is; theater shows find a substitute on the day.
let CFH_GO=0;
function cfhGo(){const p=S.pj;if(!p||p.status!='draft')return;ui.mod=null;CFH_GO=1;try{confirmProd()}finally{CFH_GO=0}}
{const f=startSingle;startSingle=function(){const p=S.pj,r=f.apply(this,arguments);try{if(p&&p.status=='draft'&&ui.mod&&ui.mod.t=='html'&&/class="gscfl"/.test(ui.mod.h)&&!/class="c cfh"/.test(ui.mod.h)){const L=cfhMvPlan(p),d=cfhDay(p);let h='';
  if(L&&L.length)h+=`<button class="b p" onclick="cfhMv()">${CFH_T('Move the MV filming','ย้ายวันถ่าย MV')}</button><p class="st">${L.map(z=>`${esc((grp(z.gid)||{}).name||'')} · “${esc(z.t)}”: ${mvpJd(z.from)} → <b>${mvpJd(z.from+z.dd)}</b>`).join('<br>')}<br>${CFH_T('The release day stays','วันวางขายคงเดิม')} (${mvpJd(seRel(p))})</p>`;
  if(d!=null)h+=`<button class="b ${h?'':'p'}" onclick="cfhRel(${d})">${CFH_T('Release on','วางขายวันที่')} ${mvpJd(d)}</button><p class="st">${CFH_T('The nearest day on which every member is free.','วันใกล้ที่สุดที่ทุกคนว่าง')}${p.ccPrem&&d>seRel(p)?' '+CFH_T('The songs can still be performed at the concert before the release.','ยังแสดงเพลงในคอนก่อนวางขายได้'):''}</p>`;
  if(p.ssv||d==null&&!(L&&L.length))h+=`<button class="b ${h?'':'p'}" onclick="cfhGo()">${CFH_T('Start anyway','เริ่มผลิตเลย')}</button><p class="st">${p.ssv?CFH_T('The lineup comes from the vote and cannot be changed, so the busy members take part in both.','ไลน์อัปมาจากผลโหวตและเปลี่ยนไม่ได้ เมมเบอร์ที่ติดงานจะทำทั้งสองงาน'):CFH_T('No day within 90 days suits everyone, so the busy members take part in both.','ไม่มีวันที่ทุกคนว่างภายใน 90 วัน เมมเบอร์ที่ติดงานจะทำทั้งสองงาน')}</p>`;
  if(h){ui.mod.h+=`<div class="c cfh" data-notr><h3>${CFH_T('Solve it','วิธีแก้')}</h3>${h}</div>`;render()}}}catch(e){console.error('conflict help',e)}return r}}
