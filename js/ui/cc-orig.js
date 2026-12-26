// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Original positions of a song in concerts
// -------------------------------------------------------------------------------------
//  · coSongs(): released songs whose lineup lost members (older versions emptied the place of a member who changed team,
//    graduated or went on leave) get them back from the members' own release history (song, release, position).
//  · coItem(): positions + original lineup of a song for a concert; Stage songs use their Stage lineup everywhere
//    (tours, election concerts, saved setlists), not only when added by hand.
//  · coStageRec(): a Stage that has ended, or whose Center is no longer in it, uses the record of its first performance.
//  · coConcerts(): concerts still to come take the repaired originals and put the members back in their places.
//  · "Original positions for every song" button on the setlist page.
// =====================================================================================
const CO_T=(en,th)=>typeof UIP!='undefined'&&UIP.lang=='th'?th:en;
const coReleases=()=>{const L=[];[...(S.singles||[]),...(S.albums||[]),...((S.srx&&S.srx.list)||[]).flatMap(z=>z?[z,z.rec]:[])].forEach(x=>{if(x)L.push(x.rid,x.id)});return new Set(L.filter(x=>x!=null).map(String))};
// one group (inside its own context)
function coSongs(){let n=0;const by={},R=coReleases(),ag=gsAg();[...(S.members||[]),...(S.alumni||[])].forEach(m=>(m&&m.hist||[]).forEach(h=>{if(h&&h.song!=null&&h.pos!=null&&h.rid!=null&&h.status!='removed')(by[h.song]=by[h.song]||[]).push([h,m.id])}));
 Object.values(S.songs||{}).forEach(o=>{if(!o||!(o.rel||o.relDay!=null)||!o.fm||!Array.isArray(o.fm.sl)||!by[o.id])return;let H=by[o.id].filter(([h])=>R.has(String(h.rid))&&(h.title==o.title||h.gid==ag));if(!H.length)return;
  const first=H.slice().sort((a,b)=>(a[0].day??0)-(b[0].day??0))[0][0].rid;H=H.filter(([h])=>h.rid==first);const known=new Set(H.map(x=>x[1]));let c=0;
  H.forEach(([h,id])=>{if(o.fm.sl.some(z=>z.m==id))return;const z=o.fm.sl.find(z=>z.n==h.pos&&z.r==h.row);if(!z||(z.m!=null&&z.m!==0&&known.has(z.m)))return;z.m=id;c++});
  if(c){n+=c;fmSync(o,o.fm.saved)}});return n}
const coLost=o=>{const p=ccOrigPos(o);return!p.length};
function coItem(C,gid,o){const it={gid,song:o.id,pos:ccCopyPos(C,o),orig:ccOrigPos(o).map(z=>({m:z.m,r:z.r,c:z.c}))};try{if(coLost(o))ccThApply(C,it)}catch(e){console.error(e)}return it}
// songs just put into a setlist by the game: Stage songs without positions take their Stage lineup
function coFix(C,items){(items||[]).forEach(it=>{if(it.k!='song'||(it.pos||[]).some(z=>z.m!=null||z.o!=null)||(it.rm||[]).length||(it.orig||[]).some(z=>z.m!=null))return;try{const o=ccSong(it.gid,it.song);if(o)ccThApply(C,it,it.thsid||null)}catch(e){console.error(e)}})}
// the first performance of a Stage song: {mem,cen,rows} — null while the Stage's own configuration is still valid
function coStageRec(s,it0,song){try{const fp=typeof rcEnsure=='function'?rcEnsure(s.id):null,z=fp&&(fp.items||[]).find(q=>q.k=='song'&&q.song==song);if(!z||!z.mem||!z.mem.length)return null;
 const cen=[z.center,z.c2].filter(x=>x!=null),rows=z.rows&&z.rows.reduce((a,b)=>a+b,0)==z.mem.length?z.rows.slice():null,R={mem:z.mem,cen,rows};if(!it0||s.status!='active')return R;
 const M=thMem(s,it0),set=it0.center!=null?it0.center:s.cmode=='setlist'?s.center:null;
 if(set!=null)return M.includes(set)?null:R; // the player's own Center choice, while she is in the Stage
 return cen.length&&M.length>2&&thCen(s,it0)!=cen[0]?R:null}catch(e){console.error(e);return null}}
// concerts that have not been held: originals from the repaired songs, then everybody back in her place
function coConcerts(){const X=typeof ccS=='function'?ccS():null;let n=0;((X&&X.list)||[]).forEach(C=>{if(!C||!C.sets||['done','cancel','live'].includes(C.status))return;const P=new Set(C.parts||[]);
 Object.values(C.sets).forEach(s=>(s.items||[]).forEach(it=>{if(it.k!='song'||!Array.isArray(it.pos))return;const o=ccSong(it.gid,it.song);if(!o)return;
  if(!it.thsid){const F=ccOrigPos(o);if(!F.length){const had=(it.orig||[]).some(z=>z.m!=null);if(!had){if(it.pos.some(z=>z.m!=null)){const T=ccThPos(C,it.gid,null,it.song);if(T){it.orig=T.pos.map(z=>({m:z.o,r:z.r,c:z.c}));it.thsid=T.sid}}else coFix(C,[it])}}
   else{const O=it.orig=it.orig||[];if(!O.length)it.orig=F.map(z=>({m:z.m,r:z.r,c:z.c}));else if(O.length==F.length)F.forEach((z,i)=>{const q=O[i];if(q.m==null&&z.m!=null&&q.r==z.r){q.m=z.m;q.c=z.c;const p=it.pos.length==F.length?it.pos[i]:null;if(p&&p.r==z.r&&p.o==null){p.o=z.m;if(p.m==null){p.c=z.c;p.why=P.has(z.m)?'':'not in this concert'}}}})}}
  else if(!it.coF&&!(it.rm||[]).length&&(it.orig||[]).length==it.pos.length&&it.pos.every((z,i)=>z.m==null||z.m==it.orig[i].m)){const c0=it.orig.filter(z=>z.c).map(z=>z.m).join(),T=ccThPos(C,it.gid,it.thsid,it.song);if(T&&T.pos.filter(z=>z.c).map(z=>z.o).join()!=c0){it.pos=T.pos;it.orig=T.pos.map(z=>({m:z.o,r:z.r,c:z.c}));n++}}
  // an older version could seat the Center in another place and leave the Center's place empty
  if(!it.coF){it.coF=1;const O=it.orig||[];if(O.length==it.pos.length)O.forEach((o,i)=>{const z=it.pos[i];if(!o.c||o.m==null||!z||!z.c||z.m!=null||z.r!=o.r)return;const j=it.pos.findIndex(q=>q.m==o.m);if(j<0||it.pos[j].c)return;it.pos[j].m=null;if(it.pos[j].o==o.m)it.pos[j].o=O[j].m??null;z.m=o.m;z.o=o.m;z.why='';n++})}}));
 n+=ccRefill(C)});return n}
function coRepair(){let n=0;(S.groups||[]).forEach(g=>{try{n+=gsWith(g.id,coSongs)||0}catch(e){console.error(e)}});let c=0;try{c=coConcerts()}catch(e){console.error(e)}return[n,c]}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S)coRepair()}catch(e){console.error(e)}return r}}
// saved setlists: Stage songs keep the Stage lineup
{const f=ccLibUse;ccLibUse=function(){const r=f.apply(this,arguments);try{const C=ccCur(),s=C&&C.sets[ui.ccs];if(s&&ccEdit(C)){s.items.forEach(it=>{if(it.k!='song')return;it.rm=[];if(it.thsid){it.orig=[];const o=ccSong(it.gid,it.song);if(o)ccThApply(C,it,it.thsid)}});coFix(C,s.items);render()}}catch(e){console.error(e)}return r}}
// a member the player puts somewhere is not a stand-in any more
{const f=ccPosSet;ccPosSet=function(iid,k){const r=f.apply(this,arguments);try{const C=ccCur(),q=C&&ccItem(C,iid),z=q&&q.it.pos[k];if(z)delete z.f}catch(e){}return r}}
// ---- every song of the setlist back to its original positions ------------------------------------------------------------------
function coAll(){const C=ccCur(),s=C&&C.sets[ui.ccs];if(!s)return;ask(CO_T('Put every song of this setlist back to its original positions and Center? Members you placed yourself are replaced. Members who are not in this concert leave their place empty.','คืนทุกเพลงในเซ็ตลิสต์นี้เป็นตำแหน่งและเซ็นเตอร์ต้นฉบับไหม? ตำแหน่งที่คุณจัดเองจะถูกแทนที่ ส่วนคนที่ไม่ได้ร่วมคอนเสิร์ตนี้จะเว้นตำแหน่งว่างไว้'),()=>{
 const t=toast,d=render,p=CC_SETOK;let n=0;toast=()=>{};render=()=>{};CC_SETOK=1;try{s.items.filter(x=>x.k=='song').forEach(x=>{ccPosReset(x.id);n++})}finally{toast=t;render=d;CC_SETOK=p}
 toast(CO_T(`${n} song(s) back to the original positions.`,`คืนตำแหน่งต้นฉบับแล้ว ${n} เพลง`));render()},CO_T('Original positions','ใช้ตำแหน่งต้นฉบับ'))}
{const f=ccSetHtml;ccSetHtml=function(C){let h=f.apply(this,arguments);try{const s=C&&C.sets[ui.ccs],p=CC_SETOK;CC_SETOK=1;let ed;try{ed=ccEdit(C)}finally{CC_SETOK=p}
 if(s&&ed&&!C.rh&&s.items.some(x=>x.k=='song')){const b=`<div class="row coall"><button class="b s" onclick="coAll()">↺ ${CO_T('Original positions for every song','ใช้ตำแหน่งต้นฉบับทุกเพลง')}</button></div>`;const i=h.search(/<(ol|ul)\b/);h=i<0?h+b:h.slice(0,i)+b+h.slice(i)}}catch(e){console.error(e)}return h}}
