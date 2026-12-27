// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Units: Senbatsu of a unit / solo release
//   · the default Senbatsu name of every song is the unit's own name (it can still be renamed)
//   · the main song is always sung by every active member of the unit: nobody is picked or left out,
//     only positions, rows and Centers are arranged. The lineup follows the unit's roster while the plan is a draft
//   · inside a unit's costume / Senbatsu / cover pages the way back leads to the unit's own Single Production
//  Coupling songs keep their free choice among the unit's members.
// =====================================================================================
const uSenName=g=>String(g.name||'').replace(/[<>"'`\\]/g,'').replace(/\s+/g,' ').trim().slice(0,30)||'Senbatsu';
// the main song of the unit's draft (decided lineups — votes, elections, reused songs — are left alone)
function uFixed(o){const g=uCur(),p=S&&S.pj;return!!(g&&p&&o&&o.fm&&o.id==p.mainId&&p.status=='draft'&&!p.ssv&&!o.ge&&!o.jk&&!plReused(p,o)&&!lockedSong(o.id))}
function uFixLine(o){const E=elig(o);if(!E.length)return;const f=o.fm,want=E.map(m=>m.id),W=new Set(want),have=f.sl.map(x=>x.m).filter(Boolean),H=new Set(have);let ch=false;
 if(o.tm){o.tm=null;ch=true}
 if(f.sl.length!=want.length||have.length!=want.length||H.size!=have.length||have.some(id=>!W.has(id))){ch=true;const seen=new Set();f.sl.forEach(x=>{if(x.m&&(!W.has(x.m)||seen.has(x.m)))x.m=null;if(x.m)seen.add(x.m)});
  const n=want.length,nc=Math.min(f.nc??1,CFG.maxCenters,n),add=E.filter(m=>!seen.has(m.id)).sort((a,b)=>b.pop-a.pop||a.id-b.id).map(m=>m.id);
  if(f.sl.length!=n||f.nc!=nc){const P=planReshape(f,defRows(n,nc),nc);f.sl=P.sl;f.nc=nc;P.dropped.forEach(id=>{if(id&&!add.includes(id))add.unshift(id)})}
  f.size=f.sl.length;slotOrder(f).forEach(k=>{if(!f.sl[k].m&&add.length)f.sl[k].m=add.shift()});if(ui.es==o.id){ui.fslot=null;ui.sw=null}}
 if(ch||!f.saved){fmSync(o,!fmCheck(o).length);syncSaved()}}
function uPlanSync(){const g=uCur(),p=S&&S.pj;if(!g||!p||p.status!='draft')return;const nm=uSenName(g);
 [p.mainId,...(p.coup||[])].forEach(i=>{const o=S.songs[i];if(!o||plReused(p,o)||o.ge||o.jk||p.ssv)return;if(o.sname=='Senbatsu'||!o.sname||(o.usn&&o.sname==o.usn))o.sname=nm;o.usn=nm;if(o.tm)o.tm=null});
 const o=S.songs[p.mainId];if(uFixed(o))uFixLine(o)}
const uPlanTry=()=>{try{uPlanSync()}catch(e){console.error(e)}};
{const f=newPj;newPj=function(){const r=f.apply(this,arguments);uPlanTry();return r}}
{const f=render;render=function(){uPlanTry();return f.apply(this,arguments)}}
{const f=startSingle;startSingle=function(){uPlanTry();return f.apply(this,arguments)}}
// ---- editing: same members, other places ----------------------------------------------------------------------------------------
const uFixMsg=()=>toast(UT('The main song is sung by every member of the unit. Arrange positions and Center only.','เพลงหลักของยูนิตใช้เมมเบอร์ทุกคนเสมอ จัดได้เฉพาะตำแหน่งและเซ็นเตอร์'),'err');
const uFixCur=()=>S&&ui.es&&uFixed(S.songs[ui.es]);
['fmRemove','fmClear','setSize','fmRandom','fmAuto'].forEach(n=>{const f=window[n];if(typeof f!='function')return;window[n]=function(){if(uFixCur()){uFixMsg();return render()}return f.apply(this,arguments)}});
{const f=openCp;openCp=function(id){if(uFixed(S.songs[id]))return uFixMsg();return f.apply(this,arguments)}}
// tapping / dropping a member moves her to the chosen position; the two members trade places
function uFixPut(id,k){const o=S.songs[ui.es],a=o.fm.sl.findIndex(x=>x.m==id);if(a<0)return;if(k==null||!o.fm.sl[k]){ui.fslot=a;return render()}if(a==k)return;fmSwap(a,k)}
{const f=fmAssign;fmAssign=function(id){if(uFixCur())return uFixPut(id,ui.fslot);return f.apply(this,arguments)}}
{const f=fmDrop;fmDrop=function(e,k){if(uFixCur()){const d=(e.dataTransfer&&e.dataTransfer.getData('text/plain'))||'';if(d.startsWith('m:')){if(e.preventDefault)e.preventDefault();return uFixPut(+d.slice(2),k)}}return f.apply(this,arguments)}}
// rows: a position added to one row comes from another row, so the number of members never changes
const uRowTake=(R,not,nc)=>{let t=-1;R.forEach((n,r)=>{if(r!=not&&n>(r==0?Math.max(1,nc):1)&&(t<0||n>R[t]||(n==R[t]&&r>0)))t=r});return t};
function uRows(R,msg){const o=S.songs[ui.es];applyReshape(o,R,o.fm.nc,msg)}
{const f=rowAdj;rowAdj=function(r,d){if(!uFixCur())return f.apply(this,arguments);const o=S.songs[ui.es],nc=o.fm.nc,R=rowsOf(o.fm.sl);
 if(d>0){const t=uRowTake(R,r,nc);if(t<0)return toast(UT('No other row can give a position.','ไม่มีแถวอื่นที่ย้ายตำแหน่งมาได้'),'err');R[t]--;R[r]++}
 else{if(R[r]<=(r==0?Math.max(1,nc):1))return toast(UT('This row cannot be smaller.','แถวนี้ลดลงอีกไม่ได้'),'err');if(R.length<2)return toast(UT('Add a row first.','เพิ่มแถวก่อน'),'err');const t=r+1<R.length?r+1:r-1;R[r]--;R[t]++}
 uRows(R,UT(`Rows: ${R.join('-')} (front first).`,`แถว ${R.join('-')} (เริ่มจากแถวหน้า)`))}}
{const f=addRow;addRow=function(){if(!uFixCur())return f.apply(this,arguments);const o=S.songs[ui.es],R=rowsOf(o.fm.sl);if(R.length>=CFG.maxRows)return f.apply(this,arguments);const t=uRowTake(R,-1,o.fm.nc);if(t<0)return toast(UT('Not enough members for another row.','เมมเบอร์ไม่พอสำหรับแถวใหม่'),'err');R[t]--;R.push(1);uRows(R,UT(`Rows: ${R.join('-')} (front first).`,`แถว ${R.join('-')} (เริ่มจากแถวหน้า)`))}}
{const f=rmRow;rmRow=function(r){if(!uFixCur())return f.apply(this,arguments);const o=S.songs[ui.es],R=rowsOf(o.fm.sl);if(R.length<2||r==0)return f.apply(this,arguments);const n=R.splice(r,1)[0];R[r-1]+=n;uRows(R,UT(`Rows: ${R.join('-')} (front first).`,`แถว ${R.join('-')} (เริ่มจากแถวหน้า)`))}}
// ---- pages ------------------------------------------------------------------------------------------------------------------------
{const f=autoPanel;autoPanel=function(){return uFixCur()?'':f.apply(this,arguments)}}
{const f=selUI;selUI=function(){if(!uFixCur())return f.apply(this,arguments);const o=S.songs[ui.es];
 return`<p class="st">${UT('Tap a position above, then a member: the two members trade places.','แตะตำแหน่งด้านบน แล้วแตะเมมเบอร์ ทั้งสองคนจะสลับที่กัน')}</p><div class="upick">${o.fm.sl.slice().sort((a,b)=>a.n-b.n).map(x=>{const m=get(x.m);return m?`<button class="upk ${o.fm.sl[ui.fslot]===x?'on':''}" onclick="fmAssign(${m.id})">${ptc(m,48)}<b>${esc(m.name)}</b><small>#${x.n}${x.c?' ★':''}</small></button>`:''}).join('')}</div>`}}
{const f=V.senbatsu;V.senbatsu=function(){let h=f.apply(this,arguments);try{h=h.replace(`view=ui.back||'music';render()">Back</button>`,`view=ui.back||'music';render()">◀ ${UT('Back','กลับ')}</button>`);const o=S.songs[ui.es];if(!uCur()||!o)return h;const dis=lockedSong(o.id)?'disabled':'';h=h.split(partUI(o,dis)).join('');if(!uFixed(o))return h;
 h=h.replace(/<button class="b s"[^>]*onclick="fmClear\(\)">[^<]*<\/button>/,'').replace(/<label>Members <select[\s\S]*?<\/select><\/label>/,`<span class="tag">${UT(`All ${o.fm.size} members of the unit`,`เมมเบอร์ทั้งยูนิต ${o.fm.size} คน`)}</span>`).replace(/<button class="b s"[^>]*onclick="fmRemove\([^"]*">[^<]*<\/button>/,'')
  .replace(/<div class="c"><h3>Senbatsu tools<\/h3>[\s\S]*?<\/button><\/div><\/div>/,'').replace('Pick members, choose the Center, arrange Front / Middle / Back rows, then save and return.',UT('Every member of the unit sings the main song. Arrange positions, rows and Center.','เพลงหลักร้องโดยเมมเบอร์ทุกคนในยูนิต จัดตำแหน่ง แถว และเซ็นเตอร์ได้')).replace('⚡ Auto-select',UT('⚡ Arrange by popularity','⚡ จัดตามความนิยม'))}catch(e){console.error(e)}return h}}
{const f=plSenBox;plSenBox=function(p,o){let h=f.apply(this,arguments);try{if(uFixed(o))h=h.replace(/<button class="b s"[^>]*onclick="openCp\([^"]*"[^>]*>[^<]*<\/button>/g,'').replace('👥 Select Senbatsu',UT('👥 Positions & Center','👥 จัดตำแหน่งและเซ็นเตอร์')).replace('<div class="plsenb">',`<div class="plsenb"><div class="st">${UT('Main song: every member of the unit.','เพลงหลัก: เมมเบอร์ทุกคนในยูนิต')}</div>`)}catch(e){console.error(e)}return h}}
