// =====================================================================================
//  Title screen & New Game creation (replaces the old title layout; same save architecture)
//  · Two primary buttons only: CONTINUE (most recent save, disabled when none) and NEW GAME.
//  · NEW GAME → company creation (Producer, Company, First Group) → confirmation → new game.
//    An existing save is never overwritten silently: it is moved into the first free save slot
//    (or kept as the New-Game backup when every slot is used) before the new company is created.
//  · The new company starts with the existing balance (FIN_START) and NO idols.
// =====================================================================================
const TT_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
function ttSaveInfo(){try{const s=load();if(!s)return null;let date='';try{date=dayDate(s.day).toLocaleDateString(UIP.lang=='th'?'th-TH-u-ca-gregory':'en-US',{day:'numeric',month:'short',year:'numeric'})}catch(e){}return{co:s.co||'Agency',day:s.day|0,fans:+s.fans||0,pr:s.producer||'',date}}catch(e){return null}}
function ttCast(){return[[330,3,7,2,5,1],[260,4,2,1,2,3],[200,0,3,0,1,5],[30,8,12,3,6,6],[150,12,5,5,4,2]].map(([h,k,i,pz,of,ex])=>{const m={id:i,hue:h,hair:k,pers:['Genki','Cool','Elegant','Shy','Airhead'][i%5],name:'Idol'};m.ap=newAp(m,0,{bk:[8,2,5,12,3][i%5],ft:[7,1,4,5,2][i%5],hc:[6,15,3,1,14][i%5],of,ac:[2,5,3,1,0][i%5]});return chFull(m,pz,ex)}).join('')}
let TT_CAST=null,TT_SEEN=0;const TT_VER='2.0.0';
titleScreen=function(ok){ui._sec=null;const pg=ui.tpg||'menu';if(pg=='new'||pg=='confirm'){setScene('office');return ttNewHtml(pg)+modal()}
 setScene('title');const info=ttSaveInfo(),lang=typeof langSwitch=='function'?langSwitch():'',first=!TT_SEEN&&document.readyState!='loading';if(first)TT_SEEN=1;
 const rec=ui.recov&&SV.bad?`<div class="c svrec"><h3>${TT_T('Your save could not be read','อ่านเซฟไม่ได้')}</h3><p class="st">${TT_T('The saved data in this browser is damaged or incomplete. Nothing was deleted.','ข้อมูลเซฟในเบราว์เซอร์นี้เสียหายหรือไม่ครบ ไม่มีอะไรถูกลบ')}</p><div class="row"><button class="b p" onclick="svTryBackup()">${TT_T('Restore backup','กู้คืนแบ็กอัป')}</button><button class="b" onclick="svDownloadRaw(SV.bad,'IDOLVERSE48_raw_save.json')">${TT_T('Download raw save data','ดาวน์โหลดข้อมูลเซฟ')}</button></div></div>`:'';
 return`<div class="title tt2 tt3${first?' ttin':''}">${taBg()}${taRays()}<div class="ttfx" aria-hidden="true">${taFx()}</div>${lang}${S?`<button class="ttx" onclick="ui.t=false;ui.tpg=null;render()" aria-label="${TT_T('Back to game','กลับเข้าเกม')}">×</button>`:''}
 <h1 class="tlogo">${gameLogo()}</h1><div class="tcast">${taNaevis()}</div>
 <div class="ttplate" data-notr><span class="ttpn">Naevis</span><b>THE IDOL QUEEN</b><p>${TT_T('Welcome, Producer. The stage is waiting for you.','ยินดีต้อนรับ โปรดิวเซอร์ เวทีรอคุณอยู่')}</p></div>
 <div class="tpanel tt2p">${rec}<button class="ttbtn cont" ${info?'':'disabled'} onclick="ttContinue()"><b>${TT_T('CONTINUE','เล่นต่อ')}</b><small>${info?`${esc(info.co)} · ${TT_T('Day','วันที่')} ${info.day+1}${info.date?' · '+esc(info.date):''} · <span class="nw">♥ ${info.fans.toLocaleString()}</span>`:TT_T('No saved game yet','ยังไม่มีเกมที่บันทึกไว้')}</small></button>
 <button class="ttbtn ng" onclick="ttNew()"><b>${TT_T('NEW GAME','เริ่มเกมใหม่')}</b><small>${TT_T('Establish your own idol company','ก่อตั้งบริษัทไอดอลของคุณเอง')}</small></button></div><div class="tfoot">© ${GAME_T} · ${GAME_S} · Ver. ${TT_VER}</div></div>${modal()}`};
function ttContinue(){if(document.readyState=='loading')return;const info=ttSaveInfo();if(!info)return;if(S&&ui.t){ui.t=false;ui.tpg=null;return render()}ui.tpg=null;cont()}
function ttNew(){ui.ng={pn:'',cn:'',gn:''};ui.ngErr=null;ui.tpg='new';render();try{window.scrollTo(0,0)}catch(e){}}
function ttSet(k,v){ui.ng=ui.ng||{};ui.ng[k]=v;if(ui.ngErr)ui.ngErr=ui.ngErr.filter(x=>x!=k)}
const TT_F=[['pn',['Producer Name','ชื่อโปรดิวเซอร์'],['You — the Producer who runs the company. Used in dialogue, documents and management screens.','ตัวคุณเอง โปรดิวเซอร์ผู้บริหารบริษัท ชื่อนี้จะปรากฏในบทสนทนา เอกสาร และหน้าการบริหาร'],['e.g. Aoi Takahashi','เช่น ทาคาฮาชิ อาโออิ']],
 ['cn',['Company Name','ชื่อบริษัท'],['Your entertainment company. Shown in reports, contracts, finances and announcements.','บริษัทบันเทิงของคุณ แสดงในรายงาน สัญญา การเงิน และประกาศต่าง ๆ'],['e.g. Pastel Star Productions','เช่น Pastel Star Productions']],
 ['gn',['First Group Name','ชื่อวงแรก'],['Your first official idol group. It starts with no members — you recruit them in Auditions.','วงไอดอลวงแรกอย่างเป็นทางการ เริ่มต้นยังไม่มีเมมเบอร์ คุณจะคัดเลือกเองจากออดิชัน'],['e.g. Pastel Dreams','เช่น Pastel Dreams']]];
function ttCheck(){const f=ui.ng||{},err=TT_F.map(x=>x[0]).filter(k=>!cleanName(f[k]));ui.ngErr=err;return!err.length}
function ttNext(){if(!ttCheck()){toast(TT_T('Please fill in every name.','กรอกชื่อให้ครบทุกช่อง'),'err');return render()}ui.tpg='confirm';render()}
function ttFreeSlot(){for(let n=1;n<=(typeof FB_SLOTS!='undefined'?FB_SLOTS:3);n++){try{if(!slotInfo(n))return n}catch(e){}}return null}
function ttNewHtml(pg){const f=ui.ng||{},err=ui.ngErr||[],ex=ttSaveInfo(),slot=ex?ttFreeSlot():null;
 const fld=([k,lab,desc,ph],i)=>`<label class="ttfld ${err.includes(k)?'bad':''}"><span class="ttn">${i+1}</span><span class="ttl"><b>${TT_T(...lab)}</b><small>${TT_T(...desc)}</small><input value="${esc(f[k]||'')}" maxlength="30" placeholder="${esc(TT_T(...ph))}" oninput="ttSet('${k}',this.value)" ${i==0?'autofocus':''}></span></label>`;
 const head=`<div class="tthead"><small>${TT_T('NEW GAME · COMPANY REGISTRATION','เริ่มเกมใหม่ · จดทะเบียนบริษัท')}</small><h2>${TT_T('Establish your idol company','ก่อตั้งบริษัทไอดอลของคุณ')}</h2></div>`;
 if(pg=='new')return`<div class="ttnew">${head}<div class="ttdoc"><div class="ttstamp">${TT_T('REGISTRATION','จดทะเบียน')}</div>${TT_F.map(fld).join('')}
  <p class="st">${TT_T('Starting capital ¥50,000,000 · no idols yet — your first members come from Auditions.','ทุนเริ่มต้น ¥50,000,000 · ยังไม่มีไอดอล เมมเบอร์คนแรกจะมาจากออดิชัน')}</p>
  <div class="row ttbar"><button class="b" onclick="ui.tpg=null;render()">◀ ${TT_T('Back','กลับ')}</button><button class="b p" onclick="ttNext()">${TT_T('Next','ถัดไป')} ▶</button></div></div></div>`;
 return`<div class="ttnew">${head}<div class="ttdoc ttconf"><div class="ttstamp ok">${TT_T('CONFIRM','ยืนยัน')}</div><h3>${TT_T('Please check the details','ตรวจสอบรายละเอียด')}</h3>
  <dl class="ttdl"><dt>${TT_T('Producer','โปรดิวเซอร์')}</dt><dd>${esc(cleanName(f.pn))}</dd><dt>${TT_T('Company','บริษัท')}</dt><dd>${esc(cleanName(f.cn))}</dd><dt>${TT_T('First group','วงแรก')}</dt><dd>${esc(cleanName(f.gn))}</dd><dt>${TT_T('Capital','ทุนเริ่มต้น')}</dt><dd>${yen(FIN_START)}</dd><dt>${TT_T('Members','เมมเบอร์')}</dt><dd>0 · ${TT_T('recruit them in Auditions','คัดเลือกจากออดิชัน')}</dd></dl>
  ${ex?`<p class="st ttkeep">${slot?TT_T(`Your current save “${esc(ex.co)}” (day ${ex.day+1}) will be kept in save slot ${slot}. Load it any time from Management › Agency & Save.`,`เซฟปัจจุบัน “${esc(ex.co)}” (วันที่ ${ex.day+1}) จะถูกเก็บไว้ในช่องเซฟที่ ${slot} โหลดกลับได้ทุกเมื่อที่ บริหารและตั้งค่า › ค่ายและการเซฟ`):TT_T(`Every save slot is in use, so your current save “${esc(ex.co)}” is kept as the New-Game backup (restore it from the title screen if needed).`,`ช่องเซฟเต็มทุกช่อง เซฟปัจจุบัน “${esc(ex.co)}” จะถูกเก็บเป็นแบ็กอัปของการเริ่มเกมใหม่ (กู้คืนได้จากหน้าแรก)`)}</p>`:''}
  <div class="row ttbar"><button class="b" onclick="ui.tpg='new';render()">◀ ${TT_T('Edit','แก้ไข')}</button><button class="b p big" onclick="ttStart()">${TT_T('Establish the company','ก่อตั้งบริษัท')}</button></div></div></div>`}
async function ttStart(){if(!ttCheck()){ui.tpg='new';return render()}if(S){try{save()}catch(e){}}const f=ui.ng,ex=load();
 if(ex){const raw=JSON.stringify(ex),n=ttFreeSlot();let ok=false;if(n){try{ok=await svPut('slot'+n,raw);if(ok){if(typeof mlMeta=='function'&&typeof SV_SLOTM!='undefined'){const m=mlMeta(ex);SV_SLOTM[n]=m;SV_SLOT[n]=1;await svPut('slotmeta'+n,JSON.stringify(m))}else SV_SLOT[n]=raw}}catch(e){}}if(!ok){try{await svPut('bak_newgame',raw)}catch(e){}}}
 S=null;ui.ngOk=1;try{startNew()}finally{ui.ngOk=0}
 if(S){ui.tpg=null;ui.t=false;try{save()}catch(e){}ui.tutIntro=1;render()}}
// startup: show the title screen (Continue / New Game) instead of jumping into the save
const TT_BOOT=1;
try{if(ui.t&&!S&&document.getElementById('app'))render()}catch(e){}
