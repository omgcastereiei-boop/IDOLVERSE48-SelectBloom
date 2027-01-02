// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Concert costumes: original positions, picture picker,
//                               member-by-member dressing (like the Theater)
// -------------------------------------------------------------------------------------
//  · "Original song costume": a member who takes a position of the original formation wears
//    the costume of that original position (position 1 → the costume of the original member in
//    position 1 …). Members of the original lineup keep their own costume.
//  · "One design for everyone": the design is chosen from a picture picker, sorted into
//    Single / Stage / Other designs and by group, three pictures per row.
//  · Dressing page for a concert song (like Stage Costumes): member strip, the Costume Designer
//    for the selected member, Save, Randomize, random for every member (same / different),
//    copy to the members without a costume, choose one of her existing costumes. Every member
//    can wear a different costume; it is saved for this concert song only.
// =====================================================================================
// ---- 1. original costumes follow the original positions ----------------------------------------------------------------
{const f=ccCzFor;ccCzFor=function(C,set,idx,mid,depth=0){const it=set&&set.items[idx];const r=f.apply(this,arguments);try{if(!it||it.k!='song')return r;const z=it.cz||{mode:'orig'};
  const useOrig=z.mode=='orig'||(z.mode=='mem'&&!(z.memP&&z.memP[mid])&&!(z.mem&&z.mem[mid]));if(!useOrig)return r;
  const o=ccSong(it.gid,it.song);if(!o)return r;let own=false;try{gsWith(it.gid,()=>{own=czMembers(o).some(m=>m.id==mid)})}catch(e){}if(own)return r;
  const k=(it.pos||[]).findIndex(p=>p.m==mid),om=k<0?null:it.orig&&it.orig[k]&&it.orig[k].m!=null?it.orig[k].m:it.pos[k].o??null;if(om==null){let q=null;try{q=ccCzFill(C,set,idx,mid,depth)}catch(e){}return q||r}let p=null;try{gsWith(it.gid,()=>{p=czFor(o,om)})}catch(e){}return p||r}catch(e){console.error(e);return r}}}
// ---- 1b. nobody stays in her everyday clothes ---------------------------------------------------------------------------------
//  When a performer has no costume of her own for the song (e.g. a concert song set up before positions were saved, or a
//  Theater Stage song she never performed), she wears the costume of the original position she takes; failing that, the
//  costume of an original performer of the song (Center first), or of another performer of this song who has one.
//  "Same as the previous / another song" follows the source song member by member, so it uses the same rule.
function ccCzFill(C,set,idx,mid,depth){const it=set&&set.items[idx];if(!it||it.k!='song')return null;const z=it.cz||{mode:'orig'};
 if(!(z.mode=='orig'||!z.mode||(z.mode=='mem'&&!(z.memP&&z.memP[mid])&&!(z.mem&&z.mem[mid]))))return null;
 const o=ccSong(it.gid,it.song);if(!o)return null;let orig=(it.orig||[]).map(x=>x.m);if(!orig.some(x=>x!=null)){try{orig=ccOrigPos(o).map(x=>x.m)}catch(e){orig=[]}}
 const k=(it.pos||[]).findIndex(p=>p.m==mid),ids=[];if(k>=0&&it.pos[k].o!=null)ids.push(it.pos[k].o);if(k>=0&&orig[k]!=null&&!ids.includes(orig[k]))ids.push(orig[k]);
 const cen=new Set(o.centers||[]);
 // an added position (more performers than the original song): a non-Center original costume, from the back row, never the Center's
 if(k>=0&&it.pos[k].o==null&&orig[k]==null){const nc=orig.filter(x=>x!=null&&!cen.has(x));const extra=(it.pos||[]).slice(0,k).filter((p,j)=>p.o==null&&orig[j]==null).length;if(nc.length){const pick=nc[(nc.length-1-(extra%nc.length)+nc.length)%nc.length];if(pick!=null&&!ids.includes(pick))ids.push(pick);nc.slice().reverse().forEach(x=>{if(!ids.includes(x))ids.push(x)})}}
 [...orig.filter(x=>x!=null&&cen.has(x)),...orig,...(o.centers||[]),...((o.slots||[]).filter(Boolean))].forEach(x=>{if(x!=null&&x!=mid&&!ids.includes(x))ids.push(x)});
 for(const id of ids){const p=ccCzOrig(C,it,id);if(p)return p}
 if(depth<1)for(const id of ccPerf(it)){if(id==mid)continue;const p=ccCzOrig(C,it,id);if(p)return p}return null}
{const f=ccCzFor;ccCzFor=function(C,set,idx,mid,depth=0){const r=f.apply(this,arguments);if(r)return r;try{return ccCzFill(C,set,idx,mid,depth)}catch(e){console.error(e);return r}}}
// ---- 2. picture picker for "one design for everyone" ------------------------------------------------------------------------
function ccDzOpen(iid){ui.ccdz={iid,ty:'single',g:'all',q:''};ui.mod={t:'html',h:ccDzHtml()};render()}
function ccDzHtml(){const C=ccCur(),P=ui.ccdz,r=C&&P&&ccItem(C,P.iid);if(!r)return'';const m=get(ccPerf(r.it)[0])||S.members[0],a=ap(m),z=r.it.cz||{};
 const CM=typeof tf7CzMap=='function'?tf7CzMap():null,inf=d=>CM?tf7CzInfo(d,CM):{r:2,g:0,hd:''},q=(P.q||'').toLowerCase();
 const L=czLib().ds.filter(d=>d&&d.p).filter(d=>{const f=inf(d);return(d.sg||((P.ty=='all'||(P.ty=='single'&&f.r==0)||(P.ty=='stage'&&f.r==1)||(P.ty=='other'&&f.r==2))&&(P.g=='all'||f.g==S.groups.findIndex(g=>String(g.id)==String(P.g)))))&&(!q||String(d.name).toLowerCase().includes(q))});
 const chip=(k,v,n)=>`<button class="b s ${String(P[k])==String(v)?'p':''}" onclick="ui.ccdz.${k}='${v}';ui.mod.h=ccDzHtml();render()">${esc(n)}</button>`;
 return`<h2 class="ht">👗 Design · ${esc(r.it.title)}</h2><div class="row cctabs">${chip('ty','single','Single')}${chip('ty','stage','Stage')}${chip('ty','other','Other')}${chip('ty','all','All')}</div>${S.groups.length>1?`<div class="row">${chip('g','all','All groups')}${S.groups.map(g=>chip('g',g.id,g.name)).join('')}</div>`:''}
 <input class="ccpkq" placeholder="Search costume name" value="${esc(P.q||'')}" onchange="ui.ccdz.q=this.value;ui.mod.h=ccDzHtml();render()">
 ${csFold('dz',{keep:d=>L.includes(d),wear:1,cls:'czps ccdz3',card:(d,e,i,g)=>`<button class="czpsi ${z.mode=='one'&&z.d==d.id?'on':''}" onclick="ccDzPick('${d.id}')">${csImg(d.p,64,m)}<b>${esc(d.name)}</b><small class="st">${g.kind=='own'||g.kind=='ug'?'':csCap(e)}</small></button>`})}`}
function ccDzPick(did){const C=ccCur(),P=ui.ccdz,r=C&&P&&ccItem(C,P.iid);if(!ccEdit(C)||!r)return;r.it.cz={mode:'one',d:did};ui.mod=null;toast(`Design: ${(czD(did)||{}).name||''}`);render()}
{const f=ccCzHtml;ccCzHtml=function(C,s,it,i){let h=f.apply(this,arguments);try{const z=it.cz||{};
  // the design dropdown becomes a picture picker
  h=h.replace(/<label class="st">Design <select[\s\S]*?<\/select><\/label>/,`<button class="b s p" onclick="ccDzOpen('${it.id}')">🖼 ${z.d&&czD(z.d)?esc(czD(z.d).name):'Choose a design…'}</button>`);
  // member tiles open the dressing page; the old list picker stays as "Her costumes…"
  h=h.replace(/onclick="ccCzOpen\('([^']+)',(\d+)\)"/g,`onclick="ccDrOpen('$1',$2)"`).replace(/<p class="st">Tap a member to choose <b>her<\/b> costume[^<]*<\/p>/,`<p class="st">Tap a member to dress her (Costume Designer). Every member can wear her own costume.</p><div class="row"><button class="b s p" onclick="ccDrOpen('${it.id}')">👗 Dress members one by one</button></div>`)}catch(e){console.error(e)}return h}}
// ---- 3. dressing page --------------------------------------------------------------------------------------------------------------
function ccDrCtx(){const C=ccCur(),D=ui.ccdr,r=C&&D&&ccItem(C,D.iid);if(!r)return null;const s=r.s,it=r.it,idx=s.items.indexOf(it),M=ccPerf(it);return{C,s,it,idx,M,D}}
function ccDrOpen(iid,mid){const C=ccCur(),r=C&&ccItem(C,iid);if(!r)return;const M=ccPerf(r.it);if(!M.length)return toast('Nobody performs this song yet — set the formation first.','err');
 const go=()=>{ui.ccSetY=ui.ccSetY??window.scrollY;ui.ccdr={iid,mid:M.includes(+mid)?+mid:M[0]};ccDrLoad();view='cccz';render();try{window.scrollTo(0,0)}catch(e){}};if(view=='cccz'&&ui.czE&&ui.czE.dirty)czConfirmLeave(go);else go()}
function ccDrMem(mid){if(ui.ccdr)ccDrOpen(ui.ccdr.iid,mid)}
function ccDrLoad(){const X=ccDrCtx();if(!X)return;const p=ccCzFor(X.C,X.s,X.idx,X.D.mid)||czStarter(),prev=ui.czE||{};ui.czE={did:null,p:czClone(p),style:'',dirty:0,cat:prev.cat||'top',sel:prev.sel||'top',mid:X.D.mid,pose:prev.pose??0,ex:prev.ex??2,song:null,scz:1,ccz:1}}
// switch the song to member-by-member costumes, keeping what everyone wears now
function ccDrMemMode(X){const z=X.it.cz=X.it.cz||{mode:'orig'};if(z.mode!='mem'){const cur={};X.M.forEach(id=>{const p=ccCzFor(X.C,X.s,X.idx,id);if(p)cur[id]=czClone(p)});X.it.cz={mode:'mem',mem:{},memP:cur}}return X.it.cz}
function ccDrSet(X,id,p){const z=ccDrMemMode(X);z.memP=z.memP||{};z.memP[id]=czClone(p);if(z.mem)delete z.mem[id];z.done=z.done||{};z.done[id]=1}
function ccDrSave(){const X=ccDrCtx();if(!X||!ccEdit(X.C))return;const m=get(X.D.mid);ccDrSet(X,m.id,ui.czE.p);ui.czE.dirty=0;toast(`Costume for ${m.name} in “${X.it.title}” saved.`);render()}
function ccDrRevert(){ccDrLoad();render()}
function ccDrRandom(){if(!ui.czE)return;const X=ccDrCtx();ui.czE.p=czRandom(X&&X.D&&X.D.mid);ui.czE.dirty=1;toast('Random costume generated. Edit any piece, then save (nothing is saved until you press Save).');render()}
function ccDrRandAll(diff){const X=ccDrCtx();if(!X||!ccEdit(X.C))return;const one=diff?null:czRandom(X.M[0]),each=diff?czRandomSet(X.M):null;X.M.forEach(id=>ccDrSet(X,id,diff?each[id]:one));ccDrLoad();toast(diff?`Every member (${X.M.length}) got her own random costume.`:`One random costume for all ${X.M.length} member(s).`);render()}
function ccDrCopyRest(){const X=ccDrCtx();if(!X||!ccEdit(X.C))return;const z=ccDrMemMode(X),D=X.M.filter(id=>id!=X.D.mid&&!(z.done&&z.done[id]));if(!D.length)return toast('Every member already has her own costume.','err');D.forEach(id=>ccDrSet(X,id,ui.czE.p));toast(`Current design copied to ${D.length} member(s).`);render()}
function ccDrLib(did){const d=czD(did);if(!d||!ui.czE)return;ui.czE.p=czClone(d.p);ui.czE.dirty=1;render()}
function ccDrBack(){czConfirmLeave(()=>{ui.czE=null;view='concert';render();const y=ui.ccSetY;ui.ccSetY=null;if(y!=null)requestAnimationFrame(()=>{try{window.scrollTo(0,y)}catch(e){}})})}
{const f=ccCzMemSet;ccCzMemSet=function(){const r=f.apply(this,arguments);try{if(view=='cccz'){const X=ccDrCtx();if(X){const z=X.it.cz;if(z){z.done=z.done||{};z.done[X.D.mid]=1}}ccDrLoad();render()}}catch(e){console.error(e)}return r}}
V.cccz=function(){const X=ccDrCtx();if(!X)return`<p class="st">No concert song selected. <button class="b" onclick="view='concert';render()">◀ Back</button></p>`;
 if(!X.M.includes(X.D.mid)){X.D.mid=X.M[0];ccDrLoad()}if(!ui.czE||!ui.czE.ccz||ui.czE.mid!=X.D.mid)ccDrLoad();
 const z=X.it.cz||{},E=ui.czE,m=get(X.D.mid),ed=ccEdit(X.C),L=czLib().ds.filter(d=>d.p),doneOf=id=>!!(z.mode=='mem'&&z.done&&z.done[id]),done=X.M.filter(doneOf).length;
 const strip=`<div class="plczs">${X.M.map(id=>{const x=get(id);if(!x)return'';const ok=doneOf(id);return`<button class="plczm ${id==m.id?'on':''} ${ok?'ok':''}" onclick="ccDrMem(${id})" title="${esc(x.name)}">${ptc(x,46)}<b>${esc(x.name.split(' ')[0])}</b><small>${ok?'✔ Own costume':'Original costume'}</small></button>`}).join('')}</div>`;
 const songs=X.s.items.filter(i=>i.k=='song');
 const tools=ed?`<button class="b s p" onclick="ccDrRandom()">🎲 Randomize Costume</button><button class="b s" onclick="ccDrRandAll(0)">🎲 Random for every member (same)</button><button class="b s" onclick="ccDrRandAll(1)">🎲 Random for every member (each different)</button><button class="b s p" onclick="ccDrLibOpen()">🖼 Costume Library</button><button class="b s" onclick="ccCzOpen('${X.it.id}',${m.id})">Her costumes…</button><button class="b s" onclick="ccDrCopyRest()">Copy to members without their own costume</button>`:'<span class="tag warn">🔒 This concert can no longer be edited</span>';
 let body=czGridHtml(E,null,null,m).replace(/<label class="st">Model <select[\s\S]*?<\/select><\/label>/,'').replace('onclick="czSave()"','onclick="ccDrSave()"').replace('onclick="czRevert()"','onclick="ccDrRevert()"').replace('💾 Save design','💾 Save costume');
 if(!doneOf(m.id)&&!E.dirty)body=body.replace('<span class="tag">Saved</span>','<span class="tag warn">Not saved yet</span>');
 return`<h2 class="ht">Concert Costumes · ${esc(X.it.title)}</h2><div class="c plczh"><div class="row"><b>${done} / ${X.M.length} members in their own costume</b><span class="st">${esc(X.C.name)} · ${esc(X.s.name)}. Each member can wear her own costume — saved for this concert song only.</span><span style="flex:1"></span><select aria-label="Song" onchange="ccDrOpen(this.value)">${songs.map(x=>`<option value="${x.id}" ${x.id==X.it.id?'selected':''}>${esc(x.title)}</option>`).join('')}</select><button class="b" onclick="ccDrBack()">◀ Back to Setlist</button></div>${strip}<div class="row">${tools}</div></div>${body}`};
try{const ev=SECS.find(s=>s.v.some(x=>x[0]=='concert'));if(ev){ev.hid=[...(ev.hid||[]),'cccz']}SUBLOC.cccz='Concert · Costumes';if(typeof SC_VIEW!='undefined')SC_VIEW.cccz='dressing'}catch(e){}

// ---- 4. dressing page: choose from the Costume Library with pictures (Single / Stage / Other, by group) -----------------------
function ccDrLibOpen(){if(!ui.czE)return;ui.ccdl={ty:'single',g:'all',q:''};ui.mod={t:'html',h:ccDrLibHtml()};render()}
function ccDrLibHtml(){const X=ccDrCtx(),P=ui.ccdl;if(!X||!P)return'';const m=get(X.D.mid),a=ap(m),CM=typeof tf7CzMap=='function'?tf7CzMap():null,inf=d=>CM?tf7CzInfo(d,CM):{r:2,g:0,hd:''},q=(P.q||'').toLowerCase();
 const L=czLib().ds.filter(d=>d&&d.p).filter(d=>{const f=inf(d);return(d.sg||((P.ty=='all'||(P.ty=='single'&&f.r==0)||(P.ty=='stage'&&f.r==1)||(P.ty=='other'&&f.r==2))&&(P.g=='all'||f.g==S.groups.findIndex(g=>String(g.id)==String(P.g)))))&&(!q||String(d.name).toLowerCase().includes(q))});
 const chip=(k,v,n)=>`<button class="b s ${String(P[k])==String(v)?'p':''}" onclick="ui.ccdl.${k}='${v}';ui.mod.h=ccDrLibHtml();render()">${esc(n)}</button>`;
 return`<h2 class="ht">🖼 Costume Library · ${esc(m.name)}</h2><p class="st">Tap a design: ${esc(m.name)} wears it in the Costume Designer. Edit it if you like, then press Save.</p><div class="row cctabs">${chip('ty','single','Single')}${chip('ty','stage','Stage')}${chip('ty','other','Other')}${chip('ty','all','All')}</div>${S.groups.length>1?`<div class="row">${chip('g','all','All groups')}${S.groups.map(g=>chip('g',g.id,g.name)).join('')}</div>`:''}
 <input class="ccpkq" placeholder="Search costume name" value="${esc(P.q||'')}" onchange="ui.ccdl.q=this.value;ui.mod.h=ccDrLibHtml();render()">
 ${csFold('dl',{keep:d=>L.includes(d),wear:1,cls:'czps ccdz3',card:(d,e,i,g)=>`<button class="czpsi " onclick="ccDrLibPick('${d.id}')">${csImg(d.p,64,m)}<b>${esc(d.name)}</b><small class="st">${g.kind=='own'||g.kind=='ug'?'':csCap(e)}</small></button>`})}`}
function ccDrLibPick(did){ui.mod=null;ui.ccdl=null;ccDrLib(did);toast('Design applied — press 💾 Save costume to keep it.')}
// ---- 5. "Costume from library" on the song card: pictures by group, then Single / Stage / Other ---------------------------------
function ccLibOpen(iid){const C=ccCur(),gi=C?S.groups.findIndex(g=>g.id==C.host):-1;ui.ccdz={iid,ty:'single',g:gi>=0?S.groups[gi].id:'all',q:'',lib:1};ui.mod={t:'html',h:ccDzHtml()};render()}
{const f=ccDzHtml;ccDzHtml=function(){let h=f.apply(this,arguments);try{const P=ui.ccdz;if(!P||!P.lib)return h;
  // the group row first (วง), then the type row; the heading names the picker
  h=h.replace(/<h2 class="ht">👗 Design · /,'<h2 class="ht">🖼 Costume from library · ').replace(/(<div class="row cctabs">[\s\S]*?<\/div>)(<div class="row">[\s\S]*?<\/div>)/,'$2$1')
   .replace('<div class="csfold">','<p class="st">The chosen costume is worn by every performer of this song. To dress members one by one, tap a member below the song.</p><div class="csfold">')}catch(e){console.error(e)}return h}}
{const f=ccCzHtml;ccCzHtml=function(C,s,it,i){let h=f.apply(this,arguments);try{if(ccEdit(C)){const b=`<button class="b s p" onclick="ccLibOpen('${it.id}')">🖼 Costume from library</button>`;
  h=h.includes(`onclick="ccCzRandom('${it.id}')"`)?h.replace(`<button class="b s" onclick="ccCzRandom('${it.id}')"`,`${b}<button class="b s" onclick="ccCzRandom('${it.id}')"`):h.replace(/(<div class="ccczb"><div class="row">)/,`$1${b}`)}}catch(e){console.error(e)}return h}}
// a confirmed concert keeps its setlist editable (like the other setlist actions): the picture pickers and the dressing page too
['ccDzOpen','ccDzHtml','ccDzPick','ccDrOpen','ccDrMem','ccDrSave','ccDrRevert','ccDrRandom','ccDrRandAll','ccDrCopyRest','ccDrLib','ccDrLibOpen','ccDrLibHtml','ccDrLibPick','ccLibOpen'].forEach(n=>{const f=window[n];if(typeof f!='function')return;window[n]=function(){const p=CC_SETOK;CC_SETOK=1;try{return f.apply(this,arguments)}finally{CC_SETOK=p}}});
{const f=V.cccz;V.cccz=function(){const p=CC_SETOK;CC_SETOK=1;try{return f.apply(this,arguments)}finally{CC_SETOK=p}}}
// ---- 6. "Single costumes": the costumes of one single — Title Track members wear their own Title Track costume,
//         everyone else her Single Costume (Under Girls) of that single ------------------------------------------------------
function ccSglOf(C,z){let gid=z.sg&&z.sg.gid,rid=z.sg&&z.sg.rid;if(gid==null){gid=C.host;try{gsWith(gid,()=>{const x=latestSingle();rid=x&&x.rid})}catch(e){}}return{gid,rid}}
function ccSglCz(C,z,mid){const{gid,rid}=ccSglOf(C,z);if(gid==null||rid==null)return null;let p=null;
 try{gsWith(gid,()=>{const x=(S.singles||[]).find(s=>s.rid==rid);if(!x)return;const mn=S.songs[x.mainId];if(!mn)return;const tt=new Set((x.tt&&x.tt.members)||(mn.slots||[]).filter(Boolean));
  if(tt.has(mid)){p=czFor(mn,mid);return}
  const sc=(x.scz&&x.scz.cdz&&x.scz.cdz.mem)||{},v=sc[mid];if(v&&v.own&&v.ok){p=v.own.p;return}
  // everyone else (sister-group members included) wears the single's Under Girls costume — not a coupling song's
  const cz=x.scz&&x.scz.cdz;if(cz&&cz.main){const d=czD(cz.main);if(d&&d.p){p=d.p;return}}
  const any=Object.values(sc).find(q=>q&&q.own&&q.own.p&&q.ok);if(any){p=any.own.p;return}
  for(const i of [...(x.coup||[]),...((x.types||[]).flatMap(t=>t.songs||[]))]){const o=S.songs[i];if(o&&i!=x.mainId&&(o.slots||[]).includes(mid)){try{p=czFor(o,mid)}catch(e){}if(p)return}}})}catch(e){console.error(e)}return p}
{const f=ccCzFor;ccCzFor=function(C,set,idx,mid,depth=0){const it=set&&set.items[idx],z=it&&it.cz;if(!it||it.k!='song'||!z||z.mode!='sgl')return f.apply(this,arguments);
  const p=ccSglCz(C,z,mid);if(p)return p;const keep=it.cz;it.cz={mode:'orig'};try{return f.apply(this,arguments)}finally{it.cz=keep}}}
function ccSglList(){const L=[];S.groups.forEach(g=>{try{gsWith(g.id,()=>{(S.singles||[]).slice().sort((a,b)=>(b.relDay??b.day??0)-(a.relDay??a.day??0)).forEach(x=>{if(x.mainId&&S.songs[x.mainId])L.push({gid:g.id,g:g.name,rid:x.rid,t:x.title})})})}catch(e){}});return L}
function ccCzSgl(iid,v){const C=ccCur(),r=C&&ccItem(C,iid);if(!ccEdit(C)||!r)return;const[g,rid]=String(v).split('|');r.it.cz={mode:'sgl',sg:{gid:isNaN(+g)?g:+g,rid}};render()}
{const f=ccCzSet;ccCzSet=function(iid,k,v){if(k=='mode'&&v=='sgl'){const C=ccCur(),r=C&&ccItem(C,iid);if(!ccEdit(C)||!r)return;const s=ccSglOf(C,{});r.it.cz={mode:'sgl',sg:{gid:s.gid,rid:s.rid}};return render()}return f.apply(this,arguments)}}
{const f=ccCzHtml;ccCzHtml=function(C,s,it,i){let h=f.apply(this,arguments);try{const z=it.cz||{},on=z.mode=='sgl',ed=ccEdit(C);
  h=h.replace('<option value="one"',`<option value="sgl" ${on?'selected':''}>${UG_T('Single costumes (Title Track + ','ชุดซิงเกิ้ล (เพลงหลัก + ')}${esc(ugN())})</option><option value="one"`);
  if(on){const cur=ccSglOf(C,z),L=ccSglList(),G=[...new Set(L.map(x=>x.g))];
   const sel=`<label class="st">Single <select ${ed?'':'disabled'} onchange="ccCzSgl('${it.id}',this.value)">${G.map(g=>`<optgroup label="${esc(g)}">${L.filter(x=>x.g==g).map(x=>`<option value="${x.gid}|${esc(x.rid)}" ${x.gid==cur.gid&&x.rid==cur.rid?'selected':''}>${esc(x.t)}</option>`).join('')}</optgroup>`).join('')}</select></label>`;
   h=h.replace(/(<label class="st">Costume <select[\s\S]*?<\/select><\/label>)/,`$1${sel}<p class="st">${UG_T(`Title Track Senbatsu of that single wear their own Title Track costume; everyone else wears the ${esc(ugN())} costume of that single.`,`เมมเซ็มบัตสึเพลงหลักของซิงนั้นใส่ชุดเพลงหลักของตัวเอง ส่วนคนอื่นใส่ชุด ${esc(ugN())} ของซิงนั้น`)}</p>`)}}catch(e){console.error(e)}return h}}
