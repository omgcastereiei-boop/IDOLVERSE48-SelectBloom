// =====================================================================================
//  IDOLVERSE48: Select Bloom! — rename a song after it was announced (or released)
// -------------------------------------------------------------------------------------
//  · Buttons: Single Production (songs of an announced single), the announcement page and every song of the Song Library.
//  · The name is copied into many places when a single is made (single, tracklists, covers, histories, calendar, finance
//    projects, charts, posts …) and some systems find each other by that name, so all copies change together (srnApply).
//  · When another song, release or artist has the same name, only records that belong to this song are changed (srnClash).
//  · Songs and results stay locked; lineups are edited in sa-edit.js. Earlier names are kept on the song (o.names).
// =====================================================================================
const SRN_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
// id: a song id · '@pj' the album being made · '@al:<id>' a released album
const srnAl=(gid,id)=>(gsCtx(gid,'albums')||[]).find(a=>a&&'@al:'+(a.id??a.rid)==id),srnIsAl=id=>String(id)[0]=='@';
const srnSong=(gid,id)=>id=='@pj'?gsCtx(gid,'pj'):srnIsAl(id)?srnAl(gid,id):(gsCtx(gid,'songs')||{})[id],srnEq=(a,b)=>String(a||'').trim().toLowerCase()==String(b||'').trim().toLowerCase();
const srnNpc=r=>!!(r&&typeof r.aid=='string'&&S.ind&&S.ind.A&&S.ind.A[r.aid]&&!/^P\d/.test(r.aid));
function srnOthers(gid,id){const L=[];(S.groups||[]).forEach(g=>{Object.values(gsCtx(g.id,'songs')||{}).forEach(o=>{if(o&&!(o.id==id&&g.id==gid))L.push(o.title)});(gsCtx(g.id,'albums')||[]).forEach(a=>{if(a&&!(g.id==gid&&(a.mainId==id||'@al:'+(a.id??a.rid)==id)))L.push(a.title)})});return L.filter(Boolean)}
const srnClash=(gid,id,t)=>srnOthers(gid,id).some(x=>srnEq(x,t))?2:Object.values((S.ind&&S.ind.R)||{}).some(r=>srnNpc(r)&&srnEq(r.t,t))?1:0;
const SRN_NPCR=new Set(['ind','aw','rw','cm','relHist']); // places that also hold records of other artists
// text fields that hold just the name; other fields with the same word (genre, team, person …) are left alone
const SRN_K=new Set(['title','rel','single','song','t','txt','s','lbl','l','label','en','th','text','sg','release','x','desc','org','src','lc']);
const SRN_SKIP=new Set(['names','genre','concept','costume','sname','lyT','px']),srnEsc=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function srnApply(gid,id,to){const o=srnSong(gid,id),old=o.title,clash=srnClash(gid,id,old),q=srnEsc(old),long=srnOthers(gid,id).filter(x=>x!=old&&x.includes(old)).sort((a,b)=>b.length-a.length);
 const RX=new RegExp(`(^|[“"「『‘'(:]|[:—–·-] )${q}(?=$|[”"」』’')]| [·—–(]|,|!)`,'g'),WD=new RegExp(`(^|[^\\p{L}\\p{N}])${q}(?=$|[^\\p{L}\\p{N}])`,'gu');
 const sub=(v,loose)=>{if(!v.includes(old))return v;const M=[];long.forEach((x,i)=>{if(v.includes(x)){v=v.split(x).join('\u0001'+i+'\u0002');M.push([i,x])}});v=v.replace(loose?WD:RX,(m,a)=>a+to);M.forEach(([i,x])=>{v=v.split('\u0001'+i+'\u0002').join(x)});return v};
 const rids=new Set(),pids=new Set(),mates=new Set();gsWith(gid,()=>{[...(S.singles||[]),S.cur,...(S.albums||[])].forEach(x=>{if(x&&x.mainId==id){(x.types||[]).forEach(t=>(t.songs||[]).forEach(i=>mates.add(i)));if(x.rid!=null)rids.add(x.rid);if(x.pid!=null)pids.add(x.pid)}});if(S.pj&&S.pj.mainId==id&&S.pj.id!=null)pids.add(S.pj.id);if(srnIsAl(id)){if(id=='@pj'){if(o.id!=null)pids.add(o.id);[o.mainId,...(o.coup||[])].forEach(i=>mates.add(i))}else{if(o.rid!=null)rids.add(o.rid);if(o.pid!=null)pids.add(o.pid);(o.tracks||[]).forEach(i=>mates.add(i))}}});const oid=srnIsAl(id)?(id=='@pj'?o:o.id??o.rid):id;
 // true: a record of this song or its single · 2: another song of that single (only the single's name in it changes)
 const mine=(v,on)=>{if(v===o||v.aid==='P'+gid&&v.t===old||v.mainId===oid||v.song===oid||v.sid===oid||v.id===oid)return true;if(typeof v.song=='string'&&/^s\d+$/.test(v.song)||typeof v.id=='string'&&/^s\d+$/.test(v.id)&&'title'in v)return mates.has(v.song??v.id)||(v.rid!=null&&rids.has(v.rid))?2:false;return on===true||(v.rid!=null&&rids.has(v.rid))||(v.pid!=null&&pids.has(v.pid))};
 const seen=new Set();let n=0;
 const walk=(v,root,on)=>{if(seen.has(v)||srnNpc(v))return;seen.add(v);const arr=Array.isArray(v),tight=clash==2||(clash==1&&SRN_NPCR.has(root));if(tight&&!arr)on=mine(v,on);const go=!tight||on===true,half=tight&&on===2,post=!arr&&go&&root=='cm'&&((v.lb&&typeof v.lb.en=='string'&&(' '+v.lb.en+' ').includes(' '+old+' '))||(v.rel&&typeof v.rel=='object'&&(v.rel.t==old||v.rel.s==old)));
  for(const k of Object.keys(v)){const x=v[k];if(SRN_SKIP.has(k))continue;
   if(typeof x=='string'){if(half&&x==old&&(k=='rel'||k=='single')){v[k]=to;n++}if(!go||!x.includes(old))continue;const y=x==old?(arr?(root=='bsoc'?to:x):SRN_K.has(k)?to:x):sub(x,post&&(k=='en'||k=='th'));if(y!==x){v[k]=y;n++}}
   else if(x&&typeof x=='object'){if(post&&k=='lb')for(const z in x)if(typeof x[z]=='string')x[z]=sub(x[z],1);walk(x,root,on)}
   if(!arr&&go&&k.includes(old)){const y=k==old?k:sub(k);if(y!==k){if(typeof v[y]=='number'&&typeof v[k]=='number')v[y]+=v[k];else if(!(y in v))v[y]=v[k];else continue;delete v[k];n++}}}};
 for(const k of Object.keys(S)){const x=S[k];if(!x||typeof x!='object'||k=='drama'||k=='songLib')continue;walk(x,k,false)}
 o.title=to;gsWith(gid,()=>{const p=S.pj;if(p&&p.mainId==id&&p.kind!='album'&&p.title==old)p.title=to});
 (o.names=o.names||[]).push({d:S.day,t:old});if(o.names.length>10)o.names.shift();
 try{SL_C={k:null,v:null}}catch(e){}try{if(S.fb)S.fb.ver=(S.fb.ver||0)+1;if(typeof fdCacheReset=='function')fdCacheReset()}catch(e){}return n}
// ---- window --------------------------------------------------------------------------------------------------------------------
function srnOpen(id,gid){gid=gid??gsAg();const o=srnSong(gid,id);if(!o)return toast(SRN_T('This song could not be found.','หาเพลงนี้ไม่เจอ'),'err');ui.srn={id,gid,v:String(o.title||'')};ui.mod={t:'html',srn:1,h:srnHtml()};render();const e=document.getElementById('srnin');if(e)try{e.focus();e.select()}catch(x){}}
function srnHtml(){const R=ui.srn,o=srnSong(R.gid,R.id),g=grp(R.gid);return`<div data-notr class="srn"><h2 class="ht">${srnIsAl(R.id)?SRN_T('Rename album','แก้ชื่ออัลบั้ม'):SRN_T('Rename song','แก้ชื่อเพลง')}</h2><p class="st">${g?esc(g.name)+' · ':''}${SRN_T('Current name','ชื่อตอนนี้')}: <b>${esc(o.title)}</b></p>
 <label class="fl">${SRN_T('New name','ชื่อใหม่')}<input id="srnin" maxlength="100" value="${esc(R.v).replace(/"/g,'&quot;')}" oninput="ui.srn.v=this.value" onkeydown="if(event.key=='Enter')srnSave()"></label>
 ${R.err?`<p class="st" role="alert" style="color:var(--err)">${esc(R.err)}</p>`:''}<p class="st">${srnIsAl(R.id)?SRN_T('The new name is used everywhere: covers, histories, charts and posts. Song names do not change.','ชื่อใหม่จะเปลี่ยนให้ทุกที่ ทั้งปก ประวัติ ชาร์ต และโพสต์ ส่วนชื่อเพลงในอัลบั้มเหมือนเดิม'):SRN_T('The new name is used everywhere: the single, tracklists, covers, histories, charts and posts. If this is the title track, the single is renamed too. Members, Center and results do not change.','ชื่อใหม่จะเปลี่ยนให้ทุกที่ ทั้งซิงเกิล รายชื่อเพลง ปก ประวัติ ชาร์ต และโพสต์ ถ้าเป็นเพลงหลัก ชื่อซิงเกิลจะเปลี่ยนตาม ส่วนสมาชิก เซ็นเตอร์ และผลงานเหมือนเดิม')}</p>
 ${(o.names||[]).length?`<p class="st">${SRN_T('Earlier names','ชื่อเดิม')}: ${o.names.map(x=>`“${esc(x.t)}”`).join(', ')}</p>`:''}
 <div class="row"><button class="b" onclick="srnRand()">${SRN_T('Random name','สุ่มชื่อ')}</button><button class="b p" onclick="srnSave()">${SRN_T('Save new name','บันทึกชื่อใหม่')}</button></div></div>`}
function srnDraw(){if(!ui.mod||!ui.mod.srn)return;ui.mod.h=srnHtml();render()}
function srnRand(){ui.srn.v=cleanTitle(genTitle('any','any'));ui.srn.err='';srnDraw()}
function srnSave(){const R=ui.srn,o=R&&srnSong(R.gid,R.id);if(!o)return;const t=cleanTitle(R.v),bad=m=>{R.err=m;srnDraw()};if(!t)return bad(SRN_T('Enter a name.','ใส่ชื่อเพลงก่อน'));if(t===o.title){ui.mod=null;return render()}
 if((srnIsAl(R.id)?(S.groups||[]).flatMap(g=>(gsCtx(g.id,'albums')||[]).filter(a=>a&&a!==o).map(a=>a.title)):srnOthers(R.gid,R.id)).some(x=>srnEq(x,t)))return bad(SRN_T(`Another song or album is already named “${t}”.`,`มีเพลงหรืออัลบั้มชื่อ “${t}” อยู่แล้ว`));
 const old=o.title;try{srnApply(R.gid,R.id,t)}catch(e){console.error('rename',e);o.title=t}ui.mod=null;ui.srn=null;toast(SRN_T(`“${old}” is now “${t}”.`,`เปลี่ยนชื่อ “${old}” เป็น “${t}” แล้ว`));render();try{svAct()}catch(e){}}
const srnBtn=(id,gid,t)=>`<button type="button" class="b s srnb" data-notr onclick="srnOpen('${id}',${gid==null?'null':gid})">${t||SRN_T('Rename song','แก้ชื่อเพลง')}</button>`;
// ---- where the button is shown -----------------------------------------------------------------------------------------------------
// after the announcement (also when a lineup lost a member) and during production
const srnLocked=p=>!!(p&&(p.status!='draft'||(saDone(p)&&!p.sa.old)));
// a locked name field opens the window too, so a tap on the name itself is never without an answer
const srnField=(t,id,gid)=>t.replace(/ disabled(="[^"]*")?/,'').replace(/ on(input|change)="[^"]*"/g,'').replace('<input ',`<input readonly class="srnf" onclick="srnOpen('${id}',${gid})" `);
{const f=V.music;V.music=function(){let h=f.apply(this,arguments);try{const p=S.pj,g=gsAg();if(!srnLocked(p))return h;
 h=h.replace(/<input [^>]*oninput="plTitle\('([^']+)',this\.value\)"[^>]*>/g,(t,id)=>srnField(t,id,g)+srnBtn(id,g)).replace(/<button class="b s"[^>]*onclick="openTt\('[^']+'\)"[^>]*>[^<]*<\/button>/g,'');
 h=h.replace(/<input [^>]*oninput="plAlbTitle\(this\.value\)"[^>]*>/,t=>srnField(t,'@pj',g)+srnBtn('@pj',g,SRN_T('Rename album','แก้ชื่ออัลบั้ม')));
 if(p.kind!='album')h=h.replace(/(<b id="plrelname">[\s\S]*?<\/b>)<span class="st">[^<]*<\/span>/,(t,b)=>b+srnBtn(p.mainId,g));
 [p.mainId,...(p.coup||[])].map(i=>S.songs[i]).filter(o=>o&&plReused(p,o)).forEach(o=>{const q=`<b>${esc(o.title)}</b><span class="tag">From the Song Library`;h=h.split(q).join(`<b>${esc(o.title)}</b>${srnBtn(o.id,g)}<span class="tag">From the Song Library`)})}catch(e){console.error(e)}return h}}
{const f=V.senann;V.senann=function(){let h=f.apply(this,arguments);try{const p=S.pj;if(srnLocked(p)){const L=[p.mainId,...(p.coup||[])].map(i=>S.songs[i]).filter(Boolean),i=h.lastIndexOf('<div class="mnav"');if(L.length&&i>=0)h=h.slice(0,i)+`<div class="c" data-notr><h3>${SRN_T('Song names','ชื่อเพลง')}</h3>${L.map(o=>`<div class="row"><b style="flex:1 1 140px;min-width:0;overflow-wrap:anywhere">${esc(o.title)}</b>${srnBtn(o.id,gsAg())}</div>`).join('')}</div>`+h.slice(i)}}catch(e){console.error(e)}return h}}
{const f=slSong;slSong=function(it){const h=f.apply(this,arguments);try{return h.replace('<div class="slrel">',()=>`<div class="slrel">${srnBtn(it.o.id,it.gid)}`)}catch(e){return h}}}
{const f=slSingle;slSingle=function(it){const h=f.apply(this,arguments);try{return h.replace('<h3 class="slh3">',t=>`<div class="slrel">${srnBtn(it.x.mainId,it.gid)}</div>`+t)}catch(e){return h}}}
{const f=slAlbum;slAlbum=function(it){const h=f.apply(this,arguments);try{return h.replace('<h3 class="slh3">',t=>`<div class="slrel">${srnBtn('@al:'+(it.a.id??it.a.rid),it.gid,SRN_T('Rename album','แก้ชื่ออัลบั้ม'))}</div>`+t)}catch(e){return h}}}
