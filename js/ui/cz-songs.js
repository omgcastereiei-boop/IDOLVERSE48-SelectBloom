// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Costume Library by song
// -------------------------------------------------------------------------------------
//  1. Pictures are drawn only when they are on screen (library designs and the pieces of the studio), a few per
//     frame, and library pictures are kept as small bitmaps. A library of hundreds of designs costs nothing
//     until a song is opened.
//  2. The library is grouped by song: the costumes really worn in each song (Title Track, coupling, Under Girls,
//     Theater songs, saved sets), Center first, then the others by position.
//  3. "Wear this song's costumes": members of that song wear their own costume again; of the others, the Center wears
//     the Center costume and everybody else the remaining costumes in position order, repeating.
//  4. csSync: every costume really worn is in the library (also when it was only copied); automatically saved
//     designs that no song wears any more leave it (the last ones can be brought back from "Not used").
//     Designs made by the player in the Costume Studio are never removed.
// =====================================================================================
const CS_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
// ---- 1. pictures on demand ------------------------------------------------------------------------------------------
const CS_NIL='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const CS_WM=new WeakMap(),CS_PIC=new Map(),CS_JOB=new Map(),CS_LAST={};
const csHr=p=>{const j=JSON.stringify(p);return j.length.toString(36)+thHash(j)};
const csH=p=>{let h=CS_WM.get(p);if(!h){h=csHr(p);CS_WM.set(p,h)}return h};
const csKeep=(k,u)=>{CS_PIC.set(k,u);while(CS_PIC.size>900)CS_PIC.delete(CS_PIC.keys().next().value)};
const csMod=()=>{const E=ui.czE;return(E&&E.mid&&get(E.mid))||S.members.find(x=>isAct(x))||S.members[0]};
const csTag=(k,cls,w,h,sl)=>`<img class="${cls} cslz" data-cs="${k}"${sl?` data-sl="${sl}"`:''} src="${CS_PIC.get(k)||(sl&&CS_LAST[sl])||CS_NIL}" alt="" draggable="false" decoding="async"${w?` width="${w}" height="${h}"`:''}>`;
// picture of a design on a member
function csImg(p,w=64,m){m=m||csMod();if(!p||!m)return'';let a='';try{a=thHash(JSON.stringify(ap(m)))}catch(e){}const k=csH(p)+'.'+m.id+'.'+a;
 if(!CS_PIC.has(k)){CS_JOB.set(k,{p,m});if(CS_JOB.size>3000)CS_JOB.delete(CS_JOB.keys().next().value)}return csTag(k,'ptth',w,Math.round(w*2.5))}
czDesignThumb=(d,m,w=70)=>!d||!m?'':csImg(d.p,w,m);
// pieces of the studio: the previous picture stays until the new one is ready
{const f=czThumb;czThumb=function(cat,t){const E=ui.czE;if(!E||!E.p)return f.apply(this,arguments);const m=czPrevMember(),k='t.'+csHr(E.p)+'.'+(m&&m.id)+'.'+cat+'.'+t;if(!CS_PIC.has(k)&&!CS_JOB.has(k)){CS_JOB.set(k,{f,cat,t,E:E.p});if(CS_JOB.size>3000)CS_JOB.delete(CS_JOB.keys().next().value)}return csTag(k,'ptth ptsq',0,0,cat+'.'+t)}}
const csUrl=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(/xmlns=/.test(s.slice(0,200))?s:s.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'));
function csSet(k,u){document.querySelectorAll(`img.cslz[data-cs="${k}"]`).forEach(i=>{i.src=u;if(i.dataset.sl)CS_LAST[i.dataset.sl]=u})}
function csDraw(k){const J=CS_JOB.get(k);if(!J)return;CS_JOB.delete(k);
 if(J.f){const E=ui.czE;if(!E||!E.p)return;let s='';const o=CZSP_TH;CZSP_TH=CZSP_ONE.has(J.cat)?{cat:J.cat,t:J.t}:null;try{s=J.f(J.cat,J.t)}catch(e){console.error(e)}finally{CZSP_TH=o}const u=(/^<img[^>]*? src="([^"]+)"/.exec(s)||[])[1]||(s.indexOf('<svg')==0?csUrl(s):'');if(u){if(csBmp(k,u))return;csKeep(k,u);csSet(k,u)}return}
 const raw=PT_RAW;let u='';PT_RAW=1;try{const a=ap(J.m);u=csUrl(`<svg viewBox="10 -2 80 200" width="128" height="320">${fig(J.m,{pose:0,of:a.of,oh:a.oh,ac:a.ac,ex:2,cd:J.p})}</svg>`)}catch(e){console.error(e)}finally{PT_RAW=raw}if(!u)return;
 if(csBmp(k,u,128,320))return;
 const im=new Image();im.onload=()=>{let r=u;try{const c=document.createElement('canvas');c.width=128;c.height=320;c.getContext('2d').drawImage(im,0,0,128,320);const q=c.toDataURL('image/webp',.88);if(q.length>200)r=q}catch(e){}csKeep(k,r);csSet(k,r)};im.onerror=()=>csSet(k,u);im.src=u}
// phones: the background threads (pt-worker.js) turn the drawing into a small bitmap, so the page neither draws nor carries the full SVG
let CS_BN=0;
function csBmp(k,u,w,h){if(!PT_WK||typeof PTW=='undefined'||!PTW.ok)return 0;let s;try{s=decodeURIComponent(u.slice(u.indexOf(',')+1))}catch(e){return 0}
 if(!w){const v=(/viewBox="([^"]+)"/.exec(s)||[])[1],b=v&&v.trim().split(/[\s,]+/).map(Number);if(!b||!(b[2]>0&&b[3]>0))return 0;const q=Math.min(480,Math.round(80*Math.min(3,Math.max(2,window.devicePixelRatio||2))));w=q;h=Math.round(q*b[3]/b[2]);if(h>w*3)return 0}
 CS_BN++;const old=()=>{csKeep(k,u);csSet(k,u)},end=()=>{CS_BN--;csGo()};
 ptRaster(s,w,h).then(b=>{if(!b){old();return end()}const f=new FileReader();f.onload=()=>{csKeep(k,f.result);csSet(k,f.result);end()};f.onerror=()=>{old();end()};f.readAsDataURL(b)});return 1}
let CS_Q=[],CS_RUN=0;
// pictures scrolled past before their turn wait until they are on screen again
function csPump(){CS_RUN=0;if(CS_Q.length>12&&CS_IO){const H=innerHeight;CS_Q=CS_Q.filter(i=>{if(!i.isConnected||CS_PIC.has(i.dataset.cs))return false;const r=i.getBoundingClientRect();if(r.width&&(r.bottom<-200||r.top>H+200)){CS_IO.observe(i);return false}return true})}
 const t=performance.now();while(CS_Q.length&&CS_BN<8&&performance.now()-t<10){const i=CS_Q.shift();if(i.isConnected&&!CS_PIC.has(i.dataset.cs))csDraw(i.dataset.cs)}if(CS_Q.length&&CS_BN<8)csGo()}
function csGo(){if(!CS_RUN){CS_RUN=1;requestAnimationFrame(()=>setTimeout(csPump,0))}}
const CS_IO=typeof IntersectionObserver=='undefined'?null:new IntersectionObserver(L=>{L.forEach(e=>{if(!e.isIntersecting)return;CS_IO.unobserve(e.target);CS_Q.push(e.target)});csGo()},{rootMargin:'160px'});
let CS_SC=0;
function csScan(){CS_SC=0;document.querySelectorAll('img.cslz:not([data-ob])').forEach(i=>{i.dataset.ob=1;const u=CS_PIC.get(i.dataset.cs);if(u){if(i.getAttribute('src')!=u)i.src=u;if(i.dataset.sl)CS_LAST[i.dataset.sl]=u;return}if(CS_IO)CS_IO.observe(i);else{CS_Q.push(i);csGo()}})}
new MutationObserver(()=>{if(!CS_SC){CS_SC=1;requestAnimationFrame(csScan)}}).observe(document.documentElement,{childList:true,subtree:true});

// ---- 2. costumes really worn ----------------------------------------------------------------------------------------
const csIds=o=>{const L=((o.fm&&o.fm.sl)||[]).filter(x=>x&&x.m).slice().sort((a,b)=>(a.n||999)-(b.n||999)||(a.r|0)-(b.r|0)).map(x=>x.m);(o.slots||[]).forEach(i=>{if(i&&!L.includes(i))L.push(i)});return L};
const csCen=o=>{const s=new Set((o.centers||[]).filter(x=>x!=null));if(!s.size)((o.fm&&o.fm.sl)||[]).forEach(x=>{if(x&&x.c&&x.m)s.add(x.m)});if(!s.size&&o.center!=null)s.add(o.center);return s};
function csP(o,id){const mm=((o.cdz||{}).mem||{})[id];if(mm&&mm.own&&mm.own.p)return mm.own.p;const p=czFor(o,id);if(p&&p.hair&&typeof hzOf=='function'&&hzOf(o,id)){const q={...p};delete q.hair;return q}return p}
// [{h,p,c: worn by a Center,o: worn by someone else,n: members}] — Center costumes first, then position order
function csSetOf(ids,cen,pf){const M=new Map();ids.forEach((id,ix)=>{const p=pf(id,ix);if(!p||typeof p!='object')return;const h=csH(p),e=M.get(h)||{h,p,c:0,o:0,n:0,m:[]};e.m.push(id);if(cen.has(id))e.c++;else e.o++;e.n++;M.set(h,e)});const L=[...M.values()];return[...L.filter(e=>e.c),...L.filter(e=>!e.c)]}
function csSongs(){const G=[],GL=(S.groups&&S.groups.length)?S.groups:[{id:null,name:''}],multi=GL.length>1;
 const pjs=()=>{const L=[S.pj];try{const X=S.srx;if(X){if(X.stash&&X.stash.pj)L.push(X.stash.pj);(X.list||[]).forEach(z=>L.push(z.pj))}}catch(e){}return L.filter(Boolean)};
 const add=(g,o,rank,sub,kind)=>{if(!o||!o.cdz)return;const L=csSetOf(csIds(o),csCen(o),id=>csP(o,id));if(L.length)G.push({key:'s'+(g.id??'')+'_'+o.id,kind:kind||'song',gid:g.id,t:o.title||'Untitled',sub:[sub,multi?g.name:''].filter(Boolean).join(' · '),rank,L})};
 const ug=(g,x,rank,t)=>{const z=x&&x.scz&&x.scz.cdz;if(!z)return;/* costumes dealt out from the Title Track are listed with the Title Track */const M=[];if(z.one&&z.one.p)M.push([null,z.one.p]);Object.entries(z.mem||{}).forEach(([i,v])=>{if(v&&v.ok&&v.own&&v.own.p&&!(v.au&&v.au==csH(v.own.p)))M.push([+i,v.own.p])});if(!M.length&&z.main){const d=czD(z.main);if(d&&d.p)M.push([null,d.p])}const L=csSetOf(M.map(x=>x[0]),new Set(),(i,k)=>M[k][1]);if(L.length)G.push({key:'u'+(g.id??'')+'_'+(x.rid||x.id||rank),kind:'ug',gid:g.id,t:t||ugN(g),sub:[ugN(g),multi?g.name:''].filter(Boolean).join(' · '),rank,L})};
 GL.forEach((g,gi)=>{const run=()=>{const seen=new Set();pjs().forEach((p,pi)=>{[p.mainId,...(p.coup||[])].forEach((id,i)=>{const o=S.songs[id];if(!o||seen.has(id))return;seen.add(id);add(g,o,gi*1e6+pi*100+i,`${CS_T('In planning','กำลังทำ')}${i?'':' · '+CS_T('Title Track','เพลงหลัก')}`)});ug(g,p,gi*1e6+pi*100+90,(S.songs[p.mainId]||{}).title||p.title)});
   const R=[...(S.singles||[]),...(S.albums||[])].map((x,i)=>({x,d:x.relDay??x.day??0,i})).sort((a,b)=>b.d-a.d||b.i-a.i);
   R.forEach(({x},k)=>{const ids=[x.mainId,...(x.coup||[]),...((x.types||[]).flatMap(t=>t.songs||[])),...((x.trk||[]).map(t=>t&&t.id)),...(x.tracks||[])];let j=0;ids.forEach(id=>{const o=S.songs[id];if(!o||seen.has(id))return;seen.add(id);add(g,o,gi*1e6+1e4+k*100+Math.min(j++,89),`${x.title||''}${id==x.mainId?' · '+CS_T('Title Track','เพลงหลัก'):''}`)});ug(g,x,gi*1e6+1e4+k*100+90,x.title)});
   Object.values(S.songs||{}).forEach(o=>{if(o&&!seen.has(o.id)&&o.cdz)add(g,o,gi*1e6+9e5,'')})};try{g.id==null?run():gsWith(g.id,run)}catch(e){console.error(e)}});
 // Theater: the costumes of each song of each Stage
 const ST={};try{Object.values((S.th&&S.th.st)||{}).forEach((s,si)=>{const K=thKeysAll().find(x=>x.key==s.k),go=()=>[...(s.items||[]),...((s.enc&&s.enc.items)||[])].forEach((it,i)=>{if(!it||it.k!='song')return;const mem=(it.cdz&&it.cdz.mem)||{},fo=((it.form||s.gform||{}).o||[]),ids=Object.keys(mem).map(Number).sort((a,b)=>((fo.indexOf(a)+1)||999)-((fo.indexOf(b)+1)||999)),cn=new Set([it.center,it.center2,...(it.center==null?[s.center,s.center2]:[])].filter(x=>x!=null));
   let L=csSetOf(ids,cn,id=>{const v=mem[id];return v&&v.ok&&v.own&&v.own.p});if(!L.length&&it.cz){const p=thCzP(it.cz);if(p)L=csSetOf([0],new Set(),()=>p)}if(!L.length)return;G.push({key:'t'+s.id+'_'+it.id,kind:'stage',gid:K?K.gid:null,sid:s.id,t:(S.songs[it.song]||{}).title||'Song',sub:`${s.name||'Stage'} · ${thLabel(s.k)}`,rank:5e8+(1e4-si)*100+i,L})});K?gsWith(K.gid,go):go()})}catch(e){console.error(e)}
 return G.sort((a,b)=>a.rank-b.rank)}
// keep the library equal to what is really worn
let CS_SYT=0,CS_SYS=null;
function csSync(force){if(!S||(!force&&CS_SYS===S&&Date.now()-CS_SYT<2500))return;CS_SYS=S;CS_SYT=Date.now();try{const Z=czLib(),G=csSongs(),worn=new Set(),have=new Map();Z.ds.forEach(d=>{if(d&&d.p&&!have.has(csH(d.p)))have.set(csH(d.p),d)});
  G.forEach(g=>g.L.forEach(e=>{worn.add(e.h);if(have.has(e.h))return;const b=(g.kind=='ug'?`${g.t} — ${ugN(g.gid)}`:e.c?`${g.t} — Center`:g.t).slice(0,34),d={id:czId(),name:b,p:czClone(e.p),style:'',created:S.day,updated:S.day,auto:1,...(g.sid?{stg:g.sid,from:g.sub}:{})};Z.ds.push(d);d.name=plCzNum(b,d);have.set(e.h,d)}));
  // automatically saved designs nobody wears and nothing refers to
  let C=Z.ds.filter(d=>d&&d.auto&&d.p&&!worn.has(csH(d.p))&&!(ui.czE&&ui.czE.did==d.id));
  if(C.length){let j='';const k=S.czLib;try{S.czLib=null;j=JSON.stringify(S)}finally{S.czLib=k}C=C.filter(d=>!j.includes(`"${d.id}"`))}
  if(C.length){const s=new Set(C);Z.ds=Z.ds.filter(d=>!s.has(d));Z.bin=[...C.reverse(),...(Z.bin||[])].slice(0,60)}
  return G}catch(e){console.error(e)}}
function csBack(id){const Z=czLib(),d=(Z.bin||[]).find(x=>x.id==id);if(!d)return;Z.bin=Z.bin.filter(x=>x!==d);delete d.auto;Z.ds.push(d);toast(CS_T(`“${d.name}” is back in the library and stays there.`,`นำ “${d.name}” กลับเข้าคลังแล้ว และจะไม่ถูกเอาออกอีก`));render()}
// groups shown in the library: worn sets, sets loaded from My Collection, the player's own designs
function csGroups(){const Gs=csSync()||csSongs(),B=new Map();czLib().ds.forEach(d=>{if(d&&d.p&&!B.has(csH(d.p)))B.set(csH(d.p),d)});const used=new Set();
 const G=Gs.map(g=>({...g,it:g.L.map(e=>{const d=B.get(e.h);if(d)used.add(d.id);return{...e,d}}).filter(e=>e.d)})).filter(g=>g.it.length);
 const M=new Map();czLib().ds.forEach(d=>{if(!d||!d.p||!d.sg)return;used.add(d.id);const g=M.get(d.sg.id)||{key:'c'+d.sg.id,kind:'set',gid:null,t:d.sg.t,sub:CS_T('Set from My Collection','ชุดทั้งเพลงจากคลังของฉัน'),rank:8e8,it:[]};g.it.push({d,p:d.p,h:csH(d.p),c:d.sg.c?1:0,o:d.sg.o?1:0,n:0,k:d.sg.n|0});M.set(d.sg.id,g)});
 M.forEach(g=>{g.it.sort((a,b)=>a.k-b.k);G.push(g)});const own=czLib().ds.filter(d=>d&&d.p&&!used.has(d.id));if(own.length)G.push({key:'own',kind:'own',gid:null,t:CS_T('My designs','ชุดที่ออกแบบเอง'),sub:CS_T('Not worn in a song','ยังไม่ได้ใช้ในเพลงไหน'),rank:9e8,it:own.slice().reverse().map(d=>({d,p:d.p,h:csH(d.p),c:0,o:0,n:0}))});return G}

// ---- 3. "wear this song's costumes" -----------------------------------------------------------------------------------
// who gets what: a member of that song wears her own costume again. The others: Center → Center costume(s); everybody
// else → first the costumes whose wearer is not here, then all of them in position order, repeating
function csPlan(it,ids,cen){const own=new Map(),here=new Set(ids);it.forEach(e=>(e.m||[]).forEach(id=>{if(id&&!own.has(id))own.set(id,e)}));const gone=e=>e.m&&e.m.some(id=>!here.has(id)),C=it.filter(e=>e.c),O=it.filter(e=>e.o||!e.c),c=C.length?C:it.slice(0,1),o=O.length?O:c,o1=o.filter(gone),o2=[...o1,...o.filter(e=>!o1.includes(e))];let i=0,j=0;
 return ids.map(id=>{const w=own.get(id),k=cen.has(id)?1:0;return w?{id,c:k,p:w.p,own:1}:k?{id,c:1,p:c[i++%c.length].p}:{id,c:0,p:o2[j++%o2.length].p}})}
const csTg={
 song(id){const o=S.songs[id];if(!o||lockedSong(id)||(S.pj&&plReused(S.pj,o)))return null;const ids=czMembers(o).map(m=>m.id);if(!ids.length)return null;return{t:o.title||'Untitled',ids,cen:csCen(o),has:i=>{const v=((o.cdz||{}).mem||{})[i];return!!(v&&v.own&&v.ok)},put(i,p){const z=czSongZ(o),mm=z.mem[i]=z.mem[i]||{};mm.own={name:`${o.title} — ${get(i).name}`,p:czClone(p),updated:S.day};mm.ok=true},end(){o.czOk=false;czSync(o);if(view=='songcz'&&ui.scz)plCzLoad()}}},
 th(){const X=thCzCtx();if(!X)return null;const ids=thForm(X.s,X.it,X.M).o.slice();return{t:(S.songs[X.it.song]||{}).title||'Song',ids,cen:new Set([thCen(X.s,X.it),thCen2(X.s,X.it)].filter(x=>x!=null)),has:i=>!!thCzOf(X.it,i),ok:()=>thCzG(X),put:(i,p)=>thSetOwn(X.it,i,p),end:thCzLoad}},
 cc(iid){const C=ccCur(),r=C&&ccItem(C,iid);if(!r)return null;const it=r.it,X={C,s:r.s,it,idx:r.s.items.indexOf(it),M:ccPerf(it)};return{t:it.title,ids:X.M.slice(),cen:new Set((it.pos||[]).filter(z=>z.c&&z.m!=null).map(z=>z.m)),has:i=>!!(it.cz&&it.cz.done&&it.cz.done[i]),ok:()=>{const p=CC_SETOK;CC_SETOK=1;try{if(ccEdit(C))return true}finally{CC_SETOK=p}toast(CS_T('This concert can no longer be edited.','คอนเสิร์ตนี้แก้ไขไม่ได้แล้ว'),'err');return false},put:(i,p)=>ccDrSet(X,i,p),end(){if(view=='cccz')ccDrLoad()}}}};
function csTarget(sc,arg){if(sc=='pick')return ui.czpk&&ui.czpk.ctx=='th'?csTg.th():ui.scz&&ui.scz.song!='__single'?csTg.song(ui.scz.song):null;if(sc=='dz')return ui.ccdz&&csTg.cc(ui.ccdz.iid);if(sc=='dl')return ui.ccdr&&csTg.cc(ui.ccdr.iid);if(sc=='lib')return arg!=null?csTg.song(arg):null;return null}
const csTargets=()=>czSongs().map(x=>x[0]).filter(o=>csTg.song(o.id));
function csWear(sc,key,arg){const g=csGroups().find(x=>x.key==key);if(!g)return;
 if(sc=='lib'&&arg==null){const L=csTargets();if(!L.length)return toast(CS_T('No song is being prepared (or its Senbatsu is not chosen yet). Stage and concert songs: open their dressing page and use “Costume Library”.','ยังไม่มีเพลงที่กำลังทำอยู่ หรือยังไม่ได้เลือกเซ็ม (ถ้าจะใส่ให้เพลงสเตจ/คอนเสิร์ต ให้เปิดหน้าแต่งตัวของเพลงนั้นแล้วกดคลังชุด)'),'err');
  if(L.length>1){ui.mod={t:'html',h:`<h2 class="ht">${CS_T('Which song wears it?','ให้เพลงไหนใส่?')}</h2><div class="cspk">${L.map(o=>`<button class="b" onclick="csWear('lib','${key}',${esc(JSON.stringify(o.id))})">${esc(o.title||'Untitled')}</button>`).join('')}</div>`};return render()}arg=L[0].id}
 const T=csTarget(sc,arg);if(!T||!T.ids.length)return toast(CS_T('This song cannot be dressed now.','เพลงนี้ใส่ชุดตอนนี้ไม่ได้'),'err');const P=csPlan(g.it,T.ids,T.cen),n=P.filter(x=>T.has(x.id)).length;ui.csw={sc,arg,T,P,g};
 ui.mod={t:'html',h:`<h2 class="ht">${CS_T('Wear the costumes of','สวมชุดจากเพลง')} “${esc(g.t)}”</h2><p class="st">${CS_T(`Song: “${esc(T.t)}”. Members who were in that song wear the same costume again. The others wear the remaining costumes in position order (a new Center: the Center costume).`,`ใส่ให้เพลง “${esc(T.t)}” คนที่เคยอยู่ในเพลงนั้นใส่ชุดเดิมของตัวเอง คนอื่นใส่ชุดที่เหลือเรียงตามตำแหน่ง (เซ็นเตอร์คนใหม่ใส่ชุดเซ็นเตอร์)`)}${n?` <b>${CS_T(`${n} costume(s) already chosen will be replaced.`,`ชุดที่ตั้งไว้แล้ว ${n} คนจะถูกแทนที่`)}</b>`:''}</p>
 <div class="cswg">${P.map((x,i)=>{const m=get(x.id);return m?`<div class="${x.c?'cen':''}">${csImg(x.p,54,m)}<b>${esc(m.name.split(' ')[0])}</b><small>${x.c?CS_T('Center','เซ็นเตอร์'):'#'+(i+1)}</small></div>`:''}).join('')}</div>
 <div class="row csfoot"><button class="b p" onclick="csWearGo()">${CS_T('Wear','สวมชุด')}</button><button class="b" onclick="ui.mod=null;render()">${CS_T('Cancel','ยกเลิก')}</button></div>`};render()}
function csWearGo(){const W=ui.csw;if(!W)return;if(W.T.ok&&!W.T.ok())return;W.P.forEach(x=>{if(get(x.id))W.T.put(x.id,x.p)});W.T.end();ui.csw=null;ui.mod=null;ui.czpk=null;CS_SYT=0;toast(CS_T(`${W.P.length} member(s) of “${W.T.t}” wear the costumes of “${W.g.t}”.`,`เมม ${W.P.length} คนในเพลง “${W.T.t}” ใส่ชุดจาก “${W.g.t}” แล้ว`));render()}

// ---- folded list by song (used by the studio, both pickers and My Collection) ---------------------------------------------
const CS_FD={};
const csCap=(e,i)=>e.c&&!e.o?CS_T('Center','เซ็นเตอร์'):e.c?CS_T('Center + others','เซ็นเตอร์และคนอื่น'):CS_T('Senbatsu','เซ็มบัตสึ');
function csBody(sc,g){const F=CS_FD[sc];return`${F.top?F.top(g):''}<div class="${F.cls}">${g.it.map((e,i)=>F.card(e.d,e,i,g)).join('')}</div>`}
// sc: list name · keep(d): filter · card(d,e,i,g): one design · top(g): buttons above the designs
function csFold(sc,{keep,card,top,cls,wear,all}){const G=csGroups().map(g=>keep?{...g,it:g.it.filter(e=>keep(e.d))}:g).filter(g=>g.it.length);CS_FD[sc]={G,card,top,cls:cls||'csgrid'};ui.csO=ui.csO||{};
 return`<div class="csfold">${G.map(g=>{const on=ui.csO[sc]==g.key;return`<div class="csg ${on?'on':''}" data-g="${esc(g.key)}"><div class="csh"><button class="cshb" onclick="csTog('${sc}','${esc(g.key)}')" aria-expanded="${on}">${csImg(g.it[0].p,26)}<span><b>${esc(g.t)}</b><small>${esc(g.sub)} · ${g.it.length} ${CS_T('design(s)','แบบ')}</small></span><i></i></button>${wear&&g.kind!='own'?`<button class="b s p" onclick="csWear('${sc}','${esc(g.key)}')">${CS_T('Wear this set','สวมชุดเพลงนี้')}</button>`:''}</div><div class="csb">${on?csBody(sc,g):''}</div></div>`}).join('')||`<p class="st">${CS_T('No costume here yet.','ยังไม่มีชุดในหมวดนี้')}</p>`}</div>`}
// open / close without redrawing the page
function csTog(sc,key){const F=CS_FD[sc];if(!F)return;const was=ui.csO[sc]==key;ui.csO[sc]=was?null:key;document.querySelectorAll('.csg').forEach(el=>{if(el.closest('.mod')?sc=='lib':sc!='lib')return;const on=!was&&el.dataset.g==key,g=on&&F.G.find(x=>x.key==key);el.classList.toggle('on',on);el.querySelector('.cshb').setAttribute('aria-expanded',on);el.querySelector('.csb').innerHTML=on?csBody(sc,g):''});
 try{const R={pick:()=>czPickHtml(),dz:()=>ccDzHtml(),dl:()=>ccDrLibHtml(),mc:()=>mcolHtml()}[sc];if(R&&ui.mod&&ui.mod.t=='html')ui.mod.h=R()}catch(e){console.error(e)}}
// the library card of the Costume Studio
const csShut=t=>czzMob()&&(ui.czzView!='costume'||(ui.czzT||'items')!=t);
function csLibCards(d){if(csShut('closet'))return'<div data-csw="1"></div>';const Z=czLib();
 return csFold('lib',{wear:1,cls:'csgrid',top:g=>g.kind=='own'?'':`<div class="row"><button class="b s" onclick="mcolStSave('${esc(g.key)}')">${CS_T('Save this set on this device','บันทึกชุดทั้งเพลงลงเครื่อง')}</button></div>`,
  card:(x,e,i,g)=>`${g.key=='kept'?'<div class="czkc">':''}<button class="czcardb ${ui.czE&&ui.czE.did==x.id?'on':''}" onclick="czPick('${x.id}')">${csImg(x.p,48)}<b>${esc(x.name)}</b><small>${g.kind=='own'||g.kind=='ug'?'':csCap(e)}${e.n?` · ${e.n} ${CS_T('member(s)','คน')}`:''}</small></button>${g.key=='kept'?`<button class="b s" onclick="czKeepDel('${x.id}')">${CS_T('Delete','ลบ')}</button></div>`:''}`})
 +((Z.bin||[]).length?`<details class="csbin"><summary>${CS_T('Not used in any song','ชุดที่ไม่ได้ใช้จริง')} (${Z.bin.length})</summary><p class="st">${CS_T('Saved while planning but not worn in the end. Tap one to keep it in the library.','เคยบันทึกตอนทำเพลงแต่สุดท้ายไม่มีใครใส่ แตะเพื่อนำกลับเข้าคลัง')}</p><div class="csgrid">${Z.bin.map(x=>`<button class="czcardb" onclick="csBack('${x.id}')">${csImg(x.p,48)}<b>${esc(x.name)}</b></button>`).join('')}</div></details>`:'')}
{const f=czAssignPanel;czAssignPanel=function(){return csShut('assign')?'<div class="c czasg" data-csw="1"></div>':f.apply(this,arguments)}}
{const f=czzTab;czzTab=function(t,g){const r=f.apply(this,arguments);if(t!='items'&&document.querySelector(`.czzpanel [data-tab="${t}"] [data-csw]`))render();return r}}
// a new song set must be seen at once
['plCzSave','plCzCpGo','czPickUse','thCzSave','doRelease'].forEach(n=>{const f=window[n];if(typeof f=='function')window[n]=function(){const r=f.apply(this,arguments);CS_SYT=0;return r}});
{const f=doRelease;doRelease=function(){const r=f.apply(this,arguments);csSync(1);return r}}
['czPickOpen','ccDzOpen','ccLibOpen','ccDrLibOpen','mcolOpen'].forEach(n=>{const f=window[n];if(typeof f=='function')window[n]=function(){csSync(1);return f.apply(this,arguments)}});
