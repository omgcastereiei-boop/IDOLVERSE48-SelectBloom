// =====================================================================================
//  Saves that went missing: never overwrite an unread save, and find every copy that is still in this browser
// -------------------------------------------------------------------------------------
//  · "main" is only ever replaced by a real save text. (A save that failed to be written on a phone short of memory could
//    end in an empty text being stored over the good one.)
//  · When the storage could not be read at the start, the game showed "no save"; importing a file or starting a new game
//    then replaced the unread save. It is now read again first and kept as "bak_main".
//  · Restore points of a timeline that was left (an older file was imported) are kept apart as another game. They were
//    hidden from "Go back in time" because their day lies after today.
//  · "Find old saves" lists every copy: autosave, backups, slots, eras, restore points. Opening one keeps the current game.
// =====================================================================================
const SF_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const SF={L:null,busy:0,host:''};
{const f=svPut;svPut=function(k,v){if(k=='main'&&!(typeof v=='string'&&v.length>200)){console.warn('empty autosave refused');return Promise.resolve(false)}return f.apply(this,arguments)}}
// the autosave as it is on the disk now; null when there is none
async function sfDisk(){if(!SV.db)await svOpen();let a=null,b=null;try{a=localStorage.getItem(KEY)}catch(e){}b=await svGet('main');return soTs(b)>=soTs(a)?b||a:a||b}
async function sfKeep(){const raw=await sfDisk();if(raw&&raw.length>200)return svPut('bak_main',raw);return true}
{const f=svImportNow;svImportNow=async function(s){if(!S)try{await sfKeep()}catch(e){console.error(e)}return f.apply(this,arguments)}}
{const f=ttStart;ttStart=async function(){try{if(!S&&!load())await sfKeep()}catch(e){console.error(e)}return f.apply(this,arguments)}}
function sfBranch(){if(!S||!S.tmid||!TMB.ix)return 0;let n=0;TMB.ix.forEach(x=>{if(x.g==S.tmid&&x.why!='fwd'&&x.day>S.day){x.g=S.tmid+'~'+(S._ts||0).toString(36);n++}});return n}
{const f=tmbTake;tmbTake=function(){try{sfBranch()}catch(e){console.error(e)}return f.apply(this,arguments)}}
const sfKeys=()=>new Promise(r=>{try{const q=SV.db.transaction('kv','readonly').objectStore('kv').getAllKeys();q.onsuccess=()=>r(q.result.map(String));q.onerror=()=>r([])}catch(e){r([])}});
const sfNap=()=>new Promise(r=>setTimeout(r,20));
async function sfRaw(x){let v=x.ls?localStorage.getItem(x.k):TMB.mem.get(x.k.slice(4))||await svGet(x.k);return v==null?null:tmbUnzip(v)}
async function sfScan(){const out=[];if(!SV.db)await svOpen();await tmbIx();await TMB.q;const cur=S||load(),K=SV.db?await sfKeys():[],ix=new Map(TMB.ix.map(x=>['tmb:'+x.id,x]));
 const add=async(k,ls)=>{const m=ix.get(k);if(m){out.push({k,t:'tmb',g:m.g,co:m.co,day:m.day,ts:m.ts,fans:m.fans,mem:m.mem,fwd:m.why=='fwd'});return}
  let s=null;try{s=svParse(await sfRaw({k,ls}))}catch(e){}if(!s)return;out.push({k,ls,t:k.startsWith('tmb:')?'tmb':k.startsWith('slot')||ls&&k!=KEY?'slot':k.startsWith('era_')?'era':k=='main'||k==KEY?'main':'bak',co:s.co||'',day:s.day,ts:+s._ts||0,fans:Math.round(+s.fans||0),mem:s.members.length,g:s.tmid});s=null;await sfNap()};
 for(const k of K)if(/^(main$|bak_|slot\d|era_|tmb:)/.test(k))await add(k,0);
 let N=[];try{N=Object.keys(localStorage)}catch(e){}for(const k of N){let v='';try{v=localStorage.getItem(k)||''}catch(e){}if(v.length>2000&&v.includes('"members"'))await add(k,1)}
 // the same moment stored twice is shown once; the game that is open now, and its ordinary restore points, are not "lost"
 const seen=new Set();SF.cur=cur?{co:cur.co,day:cur.day,g:cur.tmid,ts:+cur._ts||0}:null;
 SF.L=out.sort((a,b)=>b.ts-a.ts).filter(x=>{const id=[x.co,x.day,x.fans,x.mem].join('|');if(seen.has(id))return false;seen.add(id);return true});
 SF.per=null;try{SF.per=await navigator.storage.persisted()}catch(e){}return SF.L}
const sfName=x=>x.t=='tmb'?(x.fwd?SF_T('Before going back in time','ก่อนย้อนเวลา'):SF_T('Restore point','จุดย้อนเวลา')):x.t=='slot'?SF_T('Save slot','ช่องเซฟ')+' '+(x.k.match(/\d+$/)||[''])[0]:x.t=='era'?SF_T('Before an era change','ก่อนเปลี่ยนยุค'):x.t=='main'?SF_T('Autosave','เซฟอัตโนมัติ'):SF_T('Backup','แบ็กอัป');
const sfWhen=t=>t?new Date(t).toLocaleString(UIP.lang=='th'?'th-TH':'en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):SF_T('time unknown','ไม่ทราบเวลา');
function sfHtml(){const L=SF.L,c=SF.cur;const far=L&&L.filter(x=>!c||x.co!=c.co||x.day>c.day),old=L&&L.filter(x=>!far.includes(x));
 const row=x=>`<div class="sfi"><div><b>${esc(x.co||'—')} · ${SF_T('Day','วันที่')} ${(x.day|0)+1}</b><small>${jmpFmt(x.day)} · ${SF_T('Members','เมมเบอร์')} ${x.mem} · ♥ ${x.fans.toLocaleString()}</small><small>${sfName(x)} · ${SF_T('stored','เก็บเมื่อ')} ${sfWhen(x.ts)}</small></div><div class="row"><button class="b s p" onclick="sfAsk('${esc(x.k)}')">${SF_T('Open','เปิดเซฟนี้')}</button><button class="b s" onclick="sfDl('${esc(x.k)}')">${SF_T('Download','ดาวน์โหลด')}</button></div></div>`;
 return`<div data-notr><h2 class="ht">${SF_T('Find old saves','ค้นหาเซฟเก่าในเครื่องนี้')}</h2>${!L?`<p class="st">${SF_T('Searching everything stored in this browser…','กำลังค้นทุกอย่างที่เก็บไว้ในเบราว์เซอร์นี้…')}</p>`:
 `${c?`<p class="st">${SF_T('Now','ตอนนี้')}: <b>${esc(c.co||'')}</b> · ${SF_T('Day','วันที่')} ${(c.day|0)+1}</p>`:''}<h3>${SF_T('Further along than now, or another game','ไปไกลกว่าตอนนี้ หรือเป็นเกมอื่น')} (${far.length})</h3>${far.map(row).join('')||`<p class="st">${SF_T('None found.','ไม่พบ')}</p>`}${old.length?`<details class="sfo"><summary>${SF_T('Same game, up to today','เกมเดียวกัน ถึงวันปัจจุบัน')} (${old.length})</summary>${old.map(row).join('')}</details>`:''}`}
 <p class="st">${SF_T('Opening a save keeps the current game as a backup in this list.','เปิดเซฟไหน เกมปัจจุบันจะถูกเก็บเป็นแบ็กอัปในรายการนี้ให้ก่อน')}<br>${SF_T('Saves belong to one browser and one address','เซฟแยกตามเบราว์เซอร์และที่อยู่เว็บ')}: ${esc(location.host||'file')}${L&&SF.per!=null?`<br>${SF.per?SF_T('This browser has promised to keep the game data.','เบราว์เซอร์รับปากว่าจะไม่ลบข้อมูลเกมเอง'):SF_T('This browser may delete the game data by itself when the phone runs low on space. Save online to be safe.','เบราว์เซอร์นี้อาจลบข้อมูลเกมเองเมื่อเครื่องพื้นที่เหลือน้อย ควรเซฟออนไลน์ไว้ด้วย')}`:''}</p></div>`}
async function sfOpen(){if(SF.busy)return;SF.busy=1;SF.L=null;const M=ui.mod={t:'html',sf:1,h:sfHtml()};render();try{await sfScan()}catch(e){console.error('find saves',e);SF.L=SF.L||[]}finally{SF.busy=0}if(ui.mod&&ui.mod.sf){ui.mod.h=sfHtml();render()}}
const sfGet=k=>(SF.L||[]).find(x=>x.k==k);
function sfAsk(k){const x=sfGet(k);if(!x)return;ask(SF_T(`Open “${x.co}” day ${(x.day|0)+1}? The current game is kept as a backup.`,`เปิด “${x.co}” วันที่ ${(x.day|0)+1}? เกมปัจจุบันจะเก็บเป็นแบ็กอัปไว้`),()=>sfUse(k),SF_T('Open','เปิดเซฟนี้'))}
async function sfUse(k){const x=sfGet(k);if(!x)return;let s=null;try{s=svParse(await sfRaw(x))}catch(e){console.error(e)}if(!s)return toast(SF_T('That save could not be read.','อ่านเซฟนั้นไม่ได้'),'err');
 // keep the game that is open (or the autosave) before anything changes
 try{const ok=S?await svPut('bak_newgame',svPack(S)):await sfKeep();if(!ok)return toast(SF_T('The current game could not be kept, so nothing was changed.','เก็บเกมปัจจุบันไว้ไม่ได้ จึงยังไม่ได้เปลี่ยนอะไร'),'err')}catch(e){console.error(e);return toast(SF_T('Nothing was changed.','ยังไม่ได้เปลี่ยนอะไร'),'err')}
 if(x.t=='tmb'&&x.g)s.tmid=x.g;ui.tpg=null;ui.recov=null;await svImportNow(s)}
async function sfDl(k){const x=sfGet(k);if(!x)return;try{const raw=await sfRaw(x);if(!raw)throw 0;svDl(raw,`IDOLVERSE48_${(x.co||'save').replace(/[^\w-]+/g,'_')}_day${x.day}.json`)}catch(e){toast(SF_T('That save could not be read.','อ่านเซฟนั้นไม่ได้'),'err')}}
{const f=V.manage;V.manage=function(){return f.apply(this,arguments).replace('<button class="b" onclick="uiLoad()">',`<button class="b" data-notr onclick="sfOpen()">⌕ ${SF_T('Find old saves','ค้นหาเซฟเก่า')}</button><button class="b" onclick="uiLoad()">`)}}
{const f=titleScreen;titleScreen=function(){const h=f.apply(this,arguments);if((ui.tpg||'menu')!='menu'||!SV.ready)return h;return h.replace('<div class="tfoot">',`<div class="tfoot"><button class="ttfind" data-notr onclick="sfOpen()">${SF_T('Save missing? Find old saves','เซฟหาย? ค้นหาเซฟเก่าในเครื่องนี้')}</button><br>`)}}
