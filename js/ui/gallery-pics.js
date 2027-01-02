// =====================================================================================
//  SELECT BLOOM! GALLERY — 2/3: what can be shared from this save, and its pictures
// -------------------------------------------------------------------------------------
//  glySrc(cat, typ)       → the things of this save that can be shared [{id, n, sub}]
//  glyFrom(cat, typ, id)  → {name, grp, tags, meta, d: package data or null, pics: [{k, n, w, h, make}]}
//  Pictures are drawn by the game from the player's own creation and turned into JPEG on this device. Photos from the
//  device are not accepted, so the Gallery shows creations of the game only.
// =====================================================================================
const glyImEl=u=>new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>ok(i);i.onerror=()=>no(new Error('picture'));i.src=u});
async function glySvgEl(s){const u=URL.createObjectURL(new Blob([svgFix(s)],{type:'image/svg+xml'}));try{const i=await glyImEl(u);try{await i.decode()}catch(e){}return i}finally{setTimeout(()=>URL.revokeObjectURL(u),4000)}}
const glyCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;cv2d(c);return c};
// JPEG as base64, small enough for the server (the quality goes down, then the size)
function glyJpg(c,max=270000){let q=.88,b='';for(let i=0;i<24;i++){b=c.toDataURL('image/jpeg',q).split(',')[1]||'';if(b.length>200&&b.length<=max)return b;if(q>.58)q-=.1;else{const d=glyCv(Math.round(c.width*.8),Math.round(c.height*.8));d.getContext('2d').drawImage(c,0,0,d.width,d.height);c=d;q=.8}}if(!b||b.length>max)throw new Error('picture');return b}
const GLY_ENV={},GLY_SP=36;
async function glyEnv(k,tall){const q=k+(tall?1:0);return GLY_ENV[q]||(GLY_ENV[q]=await glySvgEl(BENV.svg(k,tall)))}
// o: w, h, env (background place) or bg [colour, colour], g: () => SVG inside 0 0 w h, tx: lines of text
// pictures of the Gallery never carry the election frame / TOP ribbon
const glyNoGe=f=>{GEDX_OFF++;try{return f()}finally{GEDX_OFF--}};
async function glyPaint(o){if(o.g){const g=o.g;o={...o,g:function(){return glyNoGe(()=>g.apply(this,arguments))}}}const c=glyCv(o.w,o.h),x=c.getContext('2d');
 if(o.env){const e=await glyEnv(o.env,o.h>o.w),k=Math.max(o.w/e.width,o.h/e.height);x.drawImage(e,(o.w-e.width*k)/2,(o.h-e.height*k)*(o.ey==null?.5:o.ey),e.width*k,e.height*k);if(o.dim){x.fillStyle=o.dim;x.fillRect(0,0,o.w,o.h)}}
 else{const g=x.createLinearGradient(0,0,o.w,o.h),B=o.bg||['#fff4fa','#e6dbfb'];B.forEach((z,i)=>g.addColorStop(i/(B.length-1),z));x.fillStyle=g;x.fillRect(0,0,o.w,o.h)}
 if(o.g){PT_RAW++;PT_INLINE++;let s='';try{s=o.g()}finally{PT_RAW--;PT_INLINE--}x.drawImage(await glySvgEl(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${o.w} ${o.h}" width="${o.w}" height="${o.h}">${s}</svg>`),0,0,o.w,o.h)}
 if(o.tx){const F=`'M PLUS Rounded 1c','Mitr','Noto Sans Thai Looped',sans-serif`;try{await Promise.race([Promise.all(o.tx.map(t=>document.fonts.load(`800 40px ${F}`,t.t))),new Promise(r=>setTimeout(r,2500))])}catch(e){}o.tx.forEach(t=>{let s=t.s;x.font=`800 ${s}px ${F}`;while(s>12&&x.measureText(t.t).width>t.w){s-=2;x.font=`800 ${s}px ${F}`}x.textAlign='center';x.lineJoin='round';if(t.o){x.strokeStyle=t.o;x.lineWidth=s*.16;x.strokeText(t.t,t.x,t.y)}x.fillStyle=t.c||'#fff';x.fillText(t.t,t.x,t.y)})}
 return glyJpg(c)}
// figures standing in rows. P = [[member, design or null, pose]], the front row (most important) first
const glyFig=(m,cd,pose,x,y,s)=>{const a=ap(m);return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)}) translate(-50 -196)">${fig(m,{pose:pose||0,of:a.of,oh:a.oh,ac:a.ac,ex:2,...(cd?{cd}:{})})}</g>`};
function glyRows(P,w,h,o={}){const n=P.length,r=n<=5?1:n<=12?2:3,per=Math.ceil(n/r),R=[];let i=0;const sz=r==1?[n]:r==2?[Math.floor(n/2),Math.ceil(n/2)]:[Math.floor(n/3),Math.floor((n-Math.floor(n/3))/2),0];if(r==3)sz[2]=n-sz[0]-sz[1];sz.forEach(k=>{R.push(P.slice(i,i+k));i+=k});
 const mid=L=>{const q=[];L.forEach((z,j)=>j%2?q.push(z):q.unshift(z));return q},base=h*(o.fl||.97),s0=Math.min(h*(r==1?.9:r==2?.8:.7)/200,w*.94/(Math.max(...sz)*(n<3?56:44)));let out='';
 for(let j=R.length-1;j>=0;j--){const L=mid(R[j]),s=s0*(1-j*.05),y=base-j*s0*(r==3?36:42),g=Math.min(w*.92/L.length,s*60);out+=`<g${j?' opacity="1"':''}>${L.map((z,k)=>glyFig(z[0],z[1],z[2],w/2+(k-(L.length-1)/2)*g,y,s)).join('')}</g>`}return out}
const GLY_POSE=[0,1,0,2,0];
const glyLine=(L,n=18)=>L.slice(0,n).map((z,i)=>[z[0],z[1],GLY_POSE[i%5]]);
const glyNmA=m=>mcolTxt(m&&m.name,60),glyAlive=ids=>(ids||[]).map(id=>get(id)||(S.alumni||[]).find(m=>m.id==id)).filter(m=>m&&m.ap!==undefined);
// ---- a theater song on the stage of the player: her own building and stage light, the saved positions and the costumes --------------------
// r = {it} a song of the Stage as it is set up now, or {z} a song of a recorded performance (tb = [group, design] of that day).
// What is needed is read at once, so that the picture can be drawn later; null without performers.
function glyThSpec(gid,s,r,tb){return glyIn(gid,()=>{const it=r.it,z=r.z;let o=[],rows=[],nc=0,song,cz;if(it){const M=thMem(s,it),F=thForm(s,it,M),sc=thStageCz(s);o=F.o||[];rows=F.rows||[];nc=F.c2!=null?2:F.c!=null?1:0;song=it.song;cz=id=>(it.cz||it.cdz||!sc?thCzOf(it,id):thStageCzOf(s,id))||thCzOf(it,id)}else if(z){o=(z.mem||[]).slice();rows=z.rows&&z.rows.reduce((a,b)=>a+b,0)==o.length?z.rows:fxRows(o.length,1);nc=o.length<=2?0:z.c2!=null?2:1;song=z.song;cz=id=>gaSnapCz({z},{id})}
 const L=glyAlive(o);if(!L.length)return null;if(L.length!=o.length){o=L.map(m=>m.id);rows=fxRows(o.length,1)}
 const cm={};o.forEach(id=>{try{cm[id]=cz(id)||null}catch(e){}});const c0=!it&&tb&&TB_LAY[tb[1]]?{g:tb[0],l:tb[1],song}:tbCxOf(s.k,song);if(c0&&!S.songs[song]&&z)c0.t=z.title;
 const cx=c0?{...c0,mood:tbMood(c0.l,c0)}:null,df=S.songs[song]&&S.songs[song].df;
 return{gid,o,L,rows:rows.slice(),nc,song,cm,cx,sig:[o,rows,nc,o.map(id=>cm[id]),cx&&[cx.l,cx.mood,cx.g,(grp(cx.g)||{}).name],df&&df.pos&&o.map(id=>df.pos[id]),df&&df.stage]}})}
const GLY_TW=900,GLY_TH=506;
async function glyThImg(P){const svg=glyIn(P.gid,()=>{const add=P.L.filter(m=>!get(m.id));if(add.length)S.members.push(...add);try{const f=()=>thStageSvg(++PTC[0],P.o,P.rows,P.nc,id=>P.cm[id]||null,()=>null,0,null,null,null);return gaRaw(()=>P.cx?tbIn(P.cx,f):f())}finally{if(add.length)S.members=S.members.filter(m=>!add.includes(m))}});
 const v=(/viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg)||[0,GLY_TW,GLY_TH]);return glySvgEl(svg.replace('<svg ',`<svg xmlns:xlink="http://www.w3.org/1999/xlink" width="${v[1]*2}" height="${v[2]*2}" `))}
// fills w × h; only the old stage without a building has another shape and is cut at the sides
async function glyThDraw(x,P,X,Y,w,h){const i=await glyThImg(P),k=Math.max(w/i.width,h/i.height);x.imageSmoothingQuality='high';x.drawImage(i,X+(w-i.width*k)/2,Y+(h-i.height*k)/2,i.width*k,i.height*k)}
const glyThPic=(k,n,P)=>glyPic(k,n,1280,720,async()=>{const c=glyCv(1280,720);await glyThDraw(c.getContext('2d'),P,0,0,1280,720);return glyJpg(c)});
// the small picture of one song in a setlist
const glySongPic=(k,n,P)=>glyPic(k,n,640,360,async()=>{const c=glyCv(640,360);await glyThDraw(c.getContext('2d'),P,0,0,640,360);return glyJpg(c,90000)});
const glyPic=(k,n,w,h,make)=>({k,n,w,h,make}),glyShot=(k,n,w,h,o)=>glyPic(k,n,w,h,()=>glyPaint({w,h,...o}));
const glyCovPic=(k,n,d)=>{const r=cvHt(d)/512;return glyPic(k,n,640,Math.round(640*r),async()=>{const i=await glyImEl(await exportCov(d,640)),c=glyCv(640,Math.round(640*r)),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);return glyJpg(c)})};
const glyPop=L=>L.slice().sort((a,b)=>(b.pop||0)-(a.pop||0));
const glyEach=f=>{const L=[];S.groups.forEach(g=>{try{glyIn(g.id,()=>f(g,L))}catch(e){console.error(e)}});return L};
const glyRelSongs=x=>[...new Set([x.mainId,...(x.types||[]).flatMap(t=>t.songs||[])].filter(Boolean))].map(id=>S.songs[id]).filter(Boolean);
const glySongSen=o=>{const sl=((o&&o.fm&&o.fm.sl)||[]).filter(z=>z.m);return sl.length?sl.slice().sort((a,b)=>(a.n||99)-(b.n||99)).map(z=>z.m):((o&&o.slots)||[]).filter(Boolean)};

function glySrc(cat,typ){
 if(cat=='group')return S.groups.map(g=>({id:String(g.id),n:g.name,sub:GLY_T(`${S.members.filter(m=>m.group==g.id&&isAct(m)).length} members`,`เมมเบอร์ ${S.members.filter(m=>m.group==g.id&&isAct(m)).length} คน`)}));
 if(cat=='member')return glyPop(S.members).map(m=>({id:String(m.id),n:m.name,sub:((grp(m.group)||{}).name||''),m}));
 if(typ=='single')return glyEach((g,L)=>(S.singles||[]).forEach((x,i)=>{if(x.covers&&fc(x))L.push({id:g.id+':'+(x.rid||x.num||i),n:x.title,sub:g.name+(x.num?' · '+ordN(x.num)+' Single':''),d:fc(x)})})).reverse();
 if(typ=='album')return glyEach((g,L)=>(S.albums||[]).forEach((x,i)=>{if(x.covers&&fc(x))L.push({id:g.id+':'+(x.rid||x.id||i),n:String(x.title||'').replace(/^Album: /,''),sub:g.name,d:fc(x)})})).reverse();
 if(typ=='rh')return rhS().hist.filter(h=>(h.rank||[]).length).map(h=>({id:String(h.eid),n:h.name,sub:GLY_T(`${h.rank.length} songs`,`${h.rank.length} เพลง`)})).reverse();
 if(cat=='stage')return glyStages(typ).map(q=>({id:q.id,n:q.u?q.u.name:q.s.name,sub:[q.u?q.s.name:'',(grp(q.K.gid)||{}).name,glyIn(q.K.gid,()=>thLabel(q.s.k))+(q.s.no?' · '+ordN(q.s.no)+' Stage':'')].filter(Boolean).join(' · ')}));
 if(typ=='song')return csGroups().filter(g=>g.kind!='own'&&g.it.length).map(g=>({id:g.key,n:g.t,sub:g.sub+' · '+GLY_T(`${g.it.length} costumes`,`${g.it.length} ชุด`),p:g.it[0].p}));
 if(typ=='set')return czLib().ds.filter(d=>d.p).map(d=>({id:d.id,n:d.name,sub:d.style||'',p:d.p})).reverse();
 if(cat=='cover'){const L=[];Object.entries(S.cov||{}).forEach(([k,d])=>{if(d&&d.layers&&d.layers.length)L.push({id:'c:'+k,n:k,sub:GLY_T('Cover in production','ปกที่กำลังทำ'),d})});return L.concat(glyEach((g,A)=>[...(S.singles||[]),...(S.albums||[])].forEach((x,i)=>Object.entries(x.covers||{}).forEach(([k,d])=>{if(d&&d.layers&&d.layers.length)A.push({id:g.id+':'+(x.rid||x.id||i)+':'+k,n:String(x.title||'').replace(/^Album: /,''),sub:g.name+' · '+k,d})}))).reverse())}
 if(cat=='concert')return ccS().list.filter(C=>C.vid&&C.parts&&C.parts.length).map(C=>({id:C.id,n:C.name,sub:[(ccV(C.vid)||{}).n,jd(C.start)].filter(Boolean).join(' · ')})).reverse();
 return[]}

// what one thing of this save looks like in the Gallery
function glyFrom(cat,typ,id){
 if(cat=='group'){const g=grp(+id)||S.groups.find(x=>String(x.id)==id);return g&&glyIn(g.id,()=>glyFromGroup(g))}
 if(cat=='member'){const m=S.members.find(x=>String(x.id)==id);if(!m)return null;const a=ap(m),L=glyLookOf(m),none={...m,ap:{...a}},c1=`hsl(${m.hue|0} 78% 93%)`,c2=`hsl(${(m.hue+50)|0} 66% 86%)`;
  return{name:GLY_T(`${m.name} look`,`รูปลักษณ์ของ ${m.name}`),grp:'',tags:[],meta:{},d:L,pics:[
   glyPic('face',GLY_T('Portrait','ใบหน้า'),720,864,()=>glyPaint({w:720,h:864,bg:[c1,c2],g:()=>pt(none,0,0,'2 -4 96 115.2').replace('<svg ','<svg width="720" height="864" ')})),
   glyShot('full',GLY_T('Full body','เต็มตัว'),720,1080,{bg:[c1,'#ffffff',c2],g:()=>glyFig(none,null,0,360,1050,5)}),
   glyPic('exp',GLY_T('Expressions','สีหน้า'),900,600,()=>glyPaint({w:900,h:600,bg:['#fff6fb','#efe6ff'],g:()=>[0,1,2,3,4,5].map(i=>`<g transform="translate(${12+(i%3)*296} ${10+(i/3|0)*294})">${pt(none,0,0,'14 22 72 72',i).replace('<svg ','<svg width="284" height="284" ')}</g>`).join('')}))]}}
 if(typ=='single'||typ=='album'){const[g,r]=id.split(':');return glyIn(+g,()=>{const A=typ=='single'?S.singles:S.albums,x=(A||[]).find((z,i)=>String(z.rid||(typ=='single'?z.num:z.id)||i)==r);return x?glyFromRel(x,typ):null})}
 if(typ=='rh'){const h=rhS().hist.find(x=>String(x.eid)==id);if(!h)return null;const E=glyRhPack(h),R=(h.rank||[]).slice().sort((a,b)=>a.r-b.r),W=glyAlive(R[0].mem),g=grp(h.gid);
  return{name:h.name,grp:(h.groups||[]).map(z=>z.name).join(', '),tags:['request hour'],meta:{kind:glyTypN('stage','rh'),date:jd(h.date),set:E.items.map((i,n)=>({k:'song',t:i.t,g:i.g,c:i.c,l:i.l,r:E.items.length-n}))},d:E,pics:[glyShot('win',GLY_T('The winning song','เพลงอันดับหนึ่ง'),960,600,{env:'concert',g:()=>glyRows(glyLine(W.map(m=>[m,null])),960,600)}),
   ...R.slice(1,3).filter(z=>glyAlive(z.mem).length).map(z=>glyShot('r'+z.r,'#'+z.r+' '+z.title,960,600,{env:'concert',g:()=>glyRows(glyLine(glyAlive(z.mem).map(m=>[m,null])),960,600)}))]}}
 if(cat=='stage'){const q=glyStages(typ).find(z=>z.id==id);if(!q)return null;const d=glyStagePack(q),T=glyTypN('stage',typ);return glyIn(q.K.gid,()=>{const s=q.s,its=thAll(s).filter(it=>!q.u||thPt(it)=='unit'&&String(it.unit)==String(q.u.id));
   const seen=new Set(),pics=[],sp=[],by=new Map();its.forEach(it=>{let P=null;try{P=glyThSpec(q.K.gid,s,{it})}catch(e){console.error(e)}if(!P)return;const o=S.songs[it.song];/* songs that look exactly the same share one picture */const g=JSON.stringify(P.sig);let x=sp.find(z=>z.g==g);if(!x&&sp.length<GLY_SP)sp.push(x={...glySongPic('m'+it.id,(o&&o.title)||T,P),g});if(x)by.set(it,x.k);if(pics.length>=6)return;const k=P.o.slice(0,3).map(id=>id+csH(P.cm[id]||{})).join();if(seen.has(k))return;seen.add(k);pics.push(glyThPic('s'+it.id,(o&&o.title)||T,P))});
   // the rows of the package and the songs of the Stage are in the same order
   const used=new Set(),find=i=>{const it=its.find(z=>!used.has(z)&&S.songs[z.song]&&mcolTxt(S.songs[z.song].title)==mcolTxt(i.t));if(it)used.add(it);return it?by.get(it):null};
   const row=(i,e)=>({...(i.k=='song'?{sk:find(i)}:{}),k:i.k,t:i.t||i.name,g:i.g,c:i.c,l:i.l,u:i.u!=null&&d.un[i.u]?d.un[i.u].n:'',...(e?{e:1}:{})});
   return{name:q.u?q.u.name:s.name,grp:(grp(q.K.gid)||{}).name||'',tags:[],meta:{kind:T+(q.u?' · '+s.name:s.no?' · '+thLabel(s.k)+' '+ordN(s.no)+' Stage':' · '+thLabel(s.k)),set:[...d.items.map(i=>row(i)),...(d.enc.on?d.enc.items.map(i=>row(i,1)):[])],units:d.un.map(u=>u.n),pcs:[]},d,pics,sp}})}
 if(typ=='song'){const g=csGroups().find(x=>x.key==id);if(!g)return null;const ds=g.it.slice(0,64).map(e=>({p:glyCzCut(e.p),name:mcolTxt(e.d.name)||'Costume',c:e.c?1:0,o:e.o?1:0})),M=glyPop(S.members.filter(isAct)).concat(S.members);
  return{name:g.t,grp:(String(g.sub||'').split(' · ')[0]||''),tags:[],meta:{song:mcolTxt(g.t,100),pcs:[...new Set(ds.flatMap(x=>glyCzPieces(x.p)))].slice(0,40)},d:{song:mcolTxt(g.t,100),ds},pics:glyCzPics(ds,M)}}
 if(typ=='set'){const ids=id.split(','),L=ids.map(i=>czLib().ds.find(d=>d.id==i)).filter(d=>d&&d.p);if(!L.length)return null;const ds=L.slice(0,30).map(d=>({p:glyCzCut(d.p),name:mcolTxt(d.name)||'Costume',style:mcolTxt(d.style,20)}));
  return{name:L[0].name,grp:'',tags:[],meta:{pcs:[...new Set(ds.flatMap(x=>glyCzPieces(x.p)))].slice(0,40)},d:{cz:ds},pics:glyCzPics(ds,glyPop(S.members.filter(isAct)).concat(S.members))}}
 if(cat=='cover'){let d=null;const x=glySrc(cat,typ).find(z=>z.id==id);if(x)d=x.d;if(!d)return null;const P=glyCovPack(d);if(!P)return null;const nm=d.layers.filter(l=>l.t!='m');
  return{name:GLY_T(`${x.n} cover layout`,`เลย์เอาต์ปก ${x.n}`),grp:'',tags:[],meta:{pcs:[GLY_T('Background','พื้นหลัง'),P.layers.some(l=>l.t=='x')&&GLY_T('Text placement and styles','ตำแหน่งและสไตล์ตัวอักษร'),P.layers.some(l=>l.t=='m')&&GLY_T(`${P.layers.filter(l=>l.t=='m').length} member places`,`ตำแหน่งเมมเบอร์ ${P.layers.filter(l=>l.t=='m').length} จุด`),P.layers.some(l=>l.t=='s')&&GLY_T('Graphics and decorations','กราฟิกและของตกแต่ง'),P.fx&&GLY_T('Picture filter','ฟิลเตอร์ภาพ')].filter(Boolean)},d:P,pics:[glyCovPic('cov',GLY_T('Finished cover','ปกที่ทำเสร็จ'),d),glyCovPic('lay',GLY_T('Layout without members','เลย์เอาต์ไม่มีเมมเบอร์'),{...d,layers:nm})]}}
 if(cat=='concert'){const C=ccGet(id);if(!C)return null;const V=ccV(C.vid)||{},g=grp(C.host),p0=(C.pf||[])[0],set=ccSetOf(C,p0)||Object.values(C.sets||{})[0]||{items:[]},M=glyPop(glyAlive(C.parts));
  const song=set.items.map((it,i)=>[it,i]).filter(z=>z[0].k=='song').slice(0,40),sh=[];song.forEach(([it,i])=>{if(sh.length>=4)return;const P=glyAlive((it.pos||[]).map(z=>z.m)).map(m=>{let c=null;try{c=ccCzFor(C,set,i,m.id)}catch(e){}return[m,c]});if(P.length)sh.push(glyShot('c'+i,it.title,960,600,{env:'concert',g:()=>glyRows(glyLine(P),960,600)}))});
  return{name:C.name,grp:g?g.name:'',tags:[],meta:{kind:glyCatN('concert'),venue:V.n||'',date:jd(C.start),mem:M.map(glyNmA),set:set.items.map(it=>({k:it.k=='mc'?'mc':'song',t:it.k=='mc'?it.name||'MC':it.title}))},d:null,pics:[glyPic('post',GLY_T('Poster','โปสเตอร์'),720,1018,()=>glyPaint({w:720,h:1018,env:'concert',dim:'rgba(46,16,84,.18)',g:()=>glyRows(glyLine(M.map(m=>[m,null]),7),720,1018,{fl:.84}),tx:[{t:C.name,x:360,y:930,w:660,s:58,c:'#fff',o:'#7a3fb0'},{t:[V.n,jd(C.start)].filter(Boolean).join('  ·  '),x:360,y:978,w:660,s:26,c:'#ffeecb',o:'#3a1a6c'}]})),...sh]}}
 return null}
function glyCzPics(ds,M){const U=[...new Set(M)],who=i=>U[i%Math.max(1,U.length)],one=(x,i)=>glyShot('d'+i,x.name,720,960,{bg:['#fff8fc','#f3e6fb','#e3ecff'],g:()=>glyFig(who(i),x.p,i%2?1:0,360,930,4.5)});const L=ds.length>1?[glyShot('all',GLY_T('All costumes','ทุกชุด'),960,600,{env:'atelier',g:()=>glyRows(ds.slice(0,16).map((x,i)=>[who(i),x.p,GLY_POSE[i%5]]),960,600)})]:[];return L.concat(ds.slice(0,8).map(one))}
const txtCut=(s,n)=>String(s||'').replace(/[<>]/g,'').trim().slice(0,n);
function glyFromRel(x,typ){const al=typ=='album',SG=al?(x.tracks||[]).map(i=>S.songs[i]).filter(Boolean):glyRelSongs(x),mn=S.songs[x.mainId]||SG[0]||{},sen=glyAlive(glySongSen(mn)),cen=glyAlive((mn.centers&&mn.centers.length?mn.centers:[mn.center]).filter(Boolean)),g=grp(gsAg()),cz=m=>{try{return czFor(mn,m.id)}catch(e){return null}},pics=Object.entries(x.covers||{}).filter(z=>z[1]).slice(0,4).map(([k,d])=>glyCovPic('v'+k,k,d));
 if(sen.length)pics.push(glyShot('sen',GLY_T('Senbatsu','เซ็มบัตสึ'),1080,675,{env:'concert',g:()=>glyRows(glyLine(sen.map(m=>[m,cz(m)]),20),1080,675)}));if(cen.length)pics.push(glyShot('cen',GLY_T('Center','เซ็นเตอร์'),720,960,{bg:['#ffffff','#ffe3f0','#e6dcff'],g:()=>cen.slice(0,2).map((m,i)=>glyFig(m,cz(m),0,cen.length>1?220+i*280:360,930,cen.length>1?4:4.6)).join('')}));
 return{name:String(x.title||'').replace(/^Album: /,''),grp:g?g.name:'',tags:[mn.genre,mn.concept].filter(Boolean).map(s=>String(s).toLowerCase()),meta:{kind:al?glyTypN('single','album'):(x.num?ordN(x.num)+' Single':glyTypN('single','single')),concept:'',center:cen.map(glyNmA).join(', '),sen:sen.map(glyNmA),set:SG.map(o=>({k:'song',t:o.title,g:o.genre,c:o.concept,l:o.lyT}))},d:null,pics}}
