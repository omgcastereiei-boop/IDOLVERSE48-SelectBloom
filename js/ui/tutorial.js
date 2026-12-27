// =====================================================================================
//  Interactive tutorial — highlights the real interface, explains it in short steps and waits for
//  the player to press the highlighted button ("tap" steps) or "Next" (explanation steps).
//  · Never performs actions for the player that cost money or change the game; it only opens pages.
//  · Skip at any time; chapters can be replayed from the Guide (state S.tut = {done:[chapter ids]}).
//  · Overlay: a highlight ring (with a dim cut-out) around the target and a small dialogue panel.
// =====================================================================================
const TU_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const tuNav=k=>`.nav button[onclick="goSec('${k}')"]`,tuTab=v=>`.locb .tabb[onclick="goView('${v}')"]`;
// step: {go:view to open first, sel:CSS selector, tap:true when the player must press it, en, th}
const TU_CH=[
 {id:'company',en:'Your Company',th:'บริษัทของคุณ',steps:[
  {go:'dash',sel:'.desk',en:'This is your Producer Office. You are the Producer: you decide auditions, music, shows and money. Your company name and key numbers are here.',th:'นี่คือห้องโปรดิวเซอร์ คุณคือโปรดิวเซอร์ผู้ตัดสินใจทุกอย่าง ตั้งแต่ออดิชัน เพลง การแสดง ไปจนถึงเงิน ชื่อบริษัทและตัวเลขสำคัญอยู่ตรงนี้'},
  {sel:'.hud',en:'The bar at the top always shows the date, your funds (you start with ¥50,000,000), total fans and average popularity.',th:'แถบด้านบนแสดงวันที่ เงินทุน (เริ่มต้น ¥50,000,000) จำนวนแฟนทั้งหมด และความนิยมเฉลี่ยตลอดเวลา'},
  {sel:'.hdb',en:'Time moves only when you press Next day (or +7). Salaries, shows, releases and fan changes happen as days pass. You do not need to press it now.',th:'เวลาจะเดินก็ต่อเมื่อกด “วันถัดไป” (หรือ +7) เงินเดือน การแสดง การวางขาย และแฟนจะเปลี่ยนไปตามวันที่ผ่าน ตอนนี้ยังไม่ต้องกด'},
  {sel:'.nav',en:'The main menu: every section of the company. Each section has its own tabs at the top of the page.',th:'เมนูหลัก รวมทุกแผนกของบริษัท แต่ละแผนกมีแท็บย่อยอยู่ด้านบนของหน้า'},
  {sel:tuNav('company'),tap:1,en:'Tap Company.',th:'แตะ “บริษัท”'},
  {sel:'main .gscards,main .locb',en:'Company shows your groups, finances, calendar and reports. Later you can create Sister Groups here.',th:'หน้าบริษัทแสดงวงทั้งหมด การเงิน ปฏิทิน และรายงาน ภายหลังสร้างวงน้องสาวได้จากที่นี่'},
  {sel:tuTab('gsfin'),tap:1,en:'Tap Finances to see where money comes from and goes.',th:'แตะ “การเงิน” เพื่อดูรายรับรายจ่าย'},
  {sel:'main',en:'Income comes from CDs, tickets, events and media; expenses are salaries, production and operations. If funds run low, slow down spending.',th:'รายรับมาจากซีดี บัตร อีเวนต์ และสื่อ รายจ่ายคือเงินเดือน ค่าผลิต และค่าดำเนินงาน ถ้าเงินเหลือน้อยให้ชะลอการใช้จ่าย'}]},
 {id:'idols',en:'Your First Idols',th:'ไอดอลรุ่นแรก',steps:[
  {sel:tuNav('audition'),tap:1,en:'Your group has no members yet. Tap Audition.',th:'วงของคุณยังไม่มีเมมเบอร์ แตะ “ออดิชัน”'},
  {sel:'main .g2',en:'Choose an audition type. Each has a base cost plus a cost per candidate, and different chances of N, R, SR and UR idols. Street is cheapest; National and Worldwide find more SR and UR.',th:'เลือกประเภทออดิชัน แต่ละแบบมีค่าใช้จ่ายพื้นฐานบวกค่าต่อผู้สมัคร และโอกาสเจอไอดอล N, R, SR, UR ต่างกัน แบบ Street ถูกสุด ส่วน National และ Worldwide มีโอกาสเจอ SR และ UR มากกว่า'},
  {sel:'main .c:not(.ctdef)',en:'Set the number of candidates and their age range here. The cost updates as you change them. Rarity hints at a member’s starting skills and potential — every rarity can grow.',th:'ตั้งจำนวนผู้สมัครและช่วงอายุตรงนี้ ค่าใช้จ่ายจะเปลี่ยนตาม ระดับ N–UR บอกทักษะเริ่มต้นและศักยภาพ แต่ทุกระดับพัฒนาได้'},
  {sel:'main .ctdef',en:'New members sign the contract shown here. After an audition you pick who joins; they start as Trainees of your group.',th:'เมมเบอร์ใหม่จะเซ็นสัญญาตามที่ตั้งไว้ตรงนี้ หลังออดิชันคุณเลือกเองว่าจะรับใคร คนที่รับจะเริ่มเป็นเด็กฝึกของวง'},
  {sel:'main',en:'The tutorial will not spend your money. When you are ready, start an audition yourself and choose your first members. You need at least 5 active members to debut the group.',th:'บทสอนนี้จะไม่ใช้เงินของคุณ พร้อมเมื่อไหร่ก็เริ่มออดิชันเองแล้วเลือกเมมเบอร์รุ่นแรก ต้องมีเมมเบอร์ที่แอคทีฟอย่างน้อย 5 คนจึงจะเดบิวต์วงได้'},
  {sel:tuNav('members'),tap:1,en:'Tap Members to see your idols.',th:'แตะ “สมาชิก” เพื่อดูไอดอลของคุณ'},
  {sel:'main',en:'Every idol has a card. Tap a face to open her profile: skills, fans, history and contract. Trainees become full members when you put them in a team (Group & Team).',th:'ไอดอลทุกคนมีการ์ด แตะที่หน้าเพื่อเปิดโปรไฟล์ ดูทักษะ แฟน ประวัติ และสัญญา เด็กฝึกจะเป็นเมมเบอร์เต็มตัวเมื่อคุณจัดเข้าทีม (กลุ่มและทีม)'}]},
 {id:'manage',en:'Managing Your Members',th:'ดูแลเมมเบอร์',steps:[
  {sel:tuNav('training'),tap:1,en:'Tap Training.',th:'แตะ “ฝึกซ้อม”'},
  {sel:'main',en:'Skills: Vocal, Dance, Performance and Variety grow with lessons and real work. Passion, Morale and Buzz (trend) change with what happens to her. Members also train by themselves.',th:'ทักษะ ร้อง เต้น การแสดง และวาไรตี้ เพิ่มขึ้นจากการฝึกและการทำงานจริง ส่วนแพชชั่น ขวัญกำลังใจ และกระแส (Buzz) เปลี่ยนตามเหตุการณ์ เมมเบอร์ยังฝึกเองได้ด้วย'},
  {sel:'main',en:'Conditions: Energy (Stamina) is spent by lessons and work; Physical and Mental Health fall with overload and stress. At 0 a member must take leave, so watch the warnings.',th:'สภาพร่างกาย: พลังงาน (Stamina) ใช้ไปกับการฝึกและงาน ส่วนสุขภาพกายและสุขภาพใจลดลงเมื่อหนักเกินหรือเครียด ถ้าเหลือ 0 ต้องพักยาว คอยดูคำเตือนไว้'},
  {go:'members',sel:tuTab('care'),tap:1,en:'Tap Automatic Member Care.',th:'แตะ “ดูแลเมมเบอร์อัตโนมัติ”'},
  {sel:'main',en:'Member Care can rest tired members automatically so nobody breaks down while you are busy.',th:'ระบบดูแลเมมเบอร์ช่วยให้คนที่เหนื่อยได้พักอัตโนมัติ ไม่มีใครพังระหว่างที่คุณยุ่งอยู่'}]},
 {id:'group',en:'Building Your Group',th:'สร้างวง',steps:[
  {sel:tuNav('groups'),tap:1,en:'Tap Group & Team.',th:'แตะ “กลุ่มและทีม”'},
  {sel:'main',en:'Create teams and assign members. Members in a team are active; the rest are Trainees. Captains are chosen here too. Debut the group once it has 5 active members.',th:'สร้างทีมและจัดเมมเบอร์ คนที่อยู่ในทีมคือเมมเบอร์แอคทีฟ ที่เหลือคือเด็กฝึก เลือกกัปตันได้ที่นี่ เดบิวต์วงได้เมื่อมีเมมเบอร์แอคทีฟ 5 คน'},
  {sel:'.locb .sub',en:'Other tabs: Team Restructuring and Shuffle (move members between teams with an announcement), Units and Solo Artists.',th:'แท็บอื่น: ปรับโครงสร้างทีมและสับเปลี่ยนทีม (ย้ายเมมเบอร์พร้อมประกาศ) ยูนิต และศิลปินเดี่ยว'},
  {sel:tuNav('company'),en:'Sister Groups are created in Company › Groups when you are ready to expand.',th:'วงน้องสาวสร้างได้ที่ บริษัท › วง เมื่อพร้อมขยายกิจการ'}]},
 {id:'music',en:'Music Production',th:'ผลิตเพลง',steps:[
  {sel:tuNav('music'),tap:1,en:'Tap Music.',th:'แตะ “เพลง”'},
  {sel:'main .msteps',en:'A single is made in steps: release info and songs, Senbatsu & Center, costumes, MV, sales & editions, then the CD cover. Work through them in order.',th:'ซิงเกิลทำเป็นขั้น: ข้อมูลการวางขายและเพลง เซ็มบัตสึและเซ็นเตอร์ ชุด MV การขายและเอดิชัน แล้วปกซีดี ทำตามลำดับ'},
  {sel:'main .mbody',en:'The title track has a Senbatsu (the chosen lineup) and a Center. Coupling songs can use other members. Production takes 28 days after you start.',th:'เพลงหลักมีเซ็มบัตสึ (สมาชิกที่ถูกเลือก) และเซ็นเตอร์ เพลงรองใช้เมมเบอร์อื่นได้ เริ่มผลิตแล้วใช้เวลา 28 วัน'},
  {sel:'.locb .sub',en:'Song Library keeps every song, Costume Designer makes outfits, Music Videos and Special Releases (special singles/albums, CD or Digital) are here too.',th:'คลังเพลงเก็บทุกเพลง ห้องออกแบบชุดใช้สร้างชุด มิวสิกวิดีโอ และ Special Releases (ซิงเกิล/อัลบั้มพิเศษ แบบซีดีหรือดิจิทัล) ก็อยู่ที่นี่'}]},
 {id:'fans',en:'Fans & Popularity',th:'แฟนและความนิยม',steps:[
  {sel:tuNav('fans'),tap:1,en:'Tap Fans.',th:'แตะ “แฟน”'},
  {sel:'main',en:'Every fan has exactly one Kami Oshi (favourite member) and up to 5 Oshi. Member Supporters = Kami Oshi + Oshi + other supporters. Fans are Casual, Regular, Dedicated or Hardcore.',th:'แฟนทุกคนมีคามิโอชิ (คนที่ชอบที่สุด) 1 คน และโอชิได้สูงสุด 5 คน ผู้สนับสนุนของเมม = คามิโอชิ + โอชิ + ผู้สนับสนุนอื่น แฟนแบ่งเป็น Casual, Regular, Dedicated และ Hardcore'},
  {sel:tuNav('charts'),tap:1,en:'Tap Charts.',th:'แตะ “ชาร์ต”'},
  {sel:'main',en:'CD sales and the monthly chart compare you with rival groups. Music Awards and the year-end festival are here too.',th:'ยอดขายซีดีและชาร์ตรายเดือนเทียบกับวงคู่แข่ง รางวัลเพลงและเทศกาลปลายปีก็อยู่ที่นี่'}]},
 {id:'shows',en:'Activities & Performances',th:'กิจกรรมและการแสดง',steps:[
  {sel:tuNav('theater'),tap:1,en:'Tap Theater.',th:'แตะ “เธียเตอร์”'},
  {sel:'main',en:'Your group needs its own theater first: choose a design and build it. Then build a Stage (setlist, units, formation, costumes), debut it and perform it on a schedule.',th:'วงต้องมีเธียเตอร์ของตัวเองก่อน เลือกแบบแล้วสร้าง จากนั้นสร้างสเตจ (เซ็ตลิสต์ ยูนิต ฟอร์เมชัน ชุด) เปิดตัวแล้วแสดงตามตาราง'},
  {sel:tuNav('events'),tap:1,en:'Tap Events.',th:'แตะ “อีเวนต์”'},
  {sel:'main .evhub',en:'Roadshows, Concerts, Request Hour, the General Election and the Janken Tournament. Handshake events come with your singles.',th:'โรดโชว์ คอนเสิร์ต Request Hour เลือกตั้งทั่วไป และจังเก้นทัวร์นาเมนต์ งานจับมือมาพร้อมซิงเกิล'},
  {sel:tuNav('xevents'),en:'Bookings: TV, radio, magazine and brand offers for your members. Media holds your own shows, documentaries and dramas.',th:'งานจ้าง: ข้อเสนอทีวี วิทยุ นิตยสาร และแบรนด์สำหรับเมมเบอร์ ส่วนเมนูสื่อมีรายการของวงเอง สารคดี และละคร'}]},
 {id:'admin',en:'Company Management',th:'บริหารบริษัท',steps:[
  {go:'members',sel:tuTab('ctc'),tap:1,en:'Tap Contracts & Graduation.',th:'แตะ “สัญญาและการจบการศึกษา”'},
  {sel:'main',en:'Contracts have an end date; talks open 3 months before. Graduations are announced and end with a Graduation Stage.',th:'สัญญามีวันสิ้นสุด และเปิดเจรจาได้ 3 เดือนก่อนหมด การจบการศึกษาจะประกาศก่อน แล้วปิดท้ายด้วยสเตจจบการศึกษา'},
  {sel:tuNav('manage'),tap:1,en:'Tap Manage.',th:'แตะ “บริหาร”'},
  {sel:'main',en:'Save slots, export / import, language and display options live here. The game autosaves when you press Next day.',th:'ช่องเซฟ ส่งออก/นำเข้าเซฟ ภาษา และการแสดงผลอยู่ที่นี่ เกมเซฟอัตโนมัติทุกครั้งที่กดวันถัดไป'}]},
 {id:'adv',en:'Advanced Features',th:'ฟีเจอร์ขั้นสูง',steps:[
  {sel:tuNav('events'),en:'Later: the General Election (fans vote with CDs), Request Hour (fans rank songs) and the Janken Tournament live under Events.',th:'ภายหลัง: เลือกตั้งทั่วไป (แฟนโหวตด้วยซีดี) Request Hour (แฟนจัดอันดับเพลง) และจังเก้นทัวร์นาเมนต์ อยู่ในเมนูอีเวนต์'},
  {sel:tuNav('community'),en:'The Fan Community shows what fans say about every announcement, release and show.',th:'คอมมูนิตี้แฟนคลับแสดงสิ่งที่แฟนพูดถึงทุกประกาศ การวางขาย และการแสดง'},
  {sel:tuNav('media'),en:'Media: Group Media (your own variety, music and radio shows), Documentaries, Drama Studio and the BLOOM survival show.',th:'สื่อ: กรุ๊ปมีเดีย (รายการวาไรตี้ เพลง และวิทยุของวง) สารคดี สตูดิโอละคร และรายการ BLOOM'},
  {sel:'.gdbtn',en:'Whenever you need help, open the Guide. Every system is explained there, and you can replay these chapters.',th:'ถ้าต้องการความช่วยเหลือ เปิดคู่มือได้ตลอด ทุกระบบมีคำอธิบาย และเล่นบทสอนนี้ซ้ำได้'}]}];
const TU_ESS=3; // chapters 1–3 are the essential introduction
function tuS(){if(!S)return null;S.tut=S.tut&&typeof S.tut=='object'?S.tut:{done:[]};S.tut.done=Array.isArray(S.tut.done)?S.tut.done:[];return S.tut}
let TU=null; // {c: chapter index, i: step index}
function tuStart(c){if(!S)return;ui.mod=null;TU={c:c|0,i:0};render();tuGo()}
function tuGo(){const ch=TU_CH[TU.c],st=ch&&ch.steps[TU.i];if(!st)return tuChapterDone();if(st.go&&view!=st.go){view=st.go;render();try{window.scrollTo(0,0)}catch(e){}}tuDraw()}
function tuNext(){if(!TU)return;TU.i++;tuGo()}
function tuBack(){if(!TU||TU.i==0)return;TU.i--;const st=TU_CH[TU.c].steps[TU.i];tuDraw()}
function tuSkip(){TU=null;tuClear();toast(TU_T('Tutorial closed. You can replay any chapter from the Guide.','ปิดบทสอนแล้ว เล่นซ้ำได้จากคู่มือ'))}
function tuClear(){const o=document.getElementById('tuov');if(o)o.remove()}
function tuChapterDone(){const ch=TU_CH[TU.c],T=tuS();if(T&&!T.done.includes(ch.id))T.done.push(ch.id);const c=TU.c;TU=null;tuClear();
 const ess=TU_CH.slice(0,TU_ESS).every(x=>T&&T.done.includes(x.id)),justEss=c==TU_ESS-1&&ess,nx=TU_CH[c+1];
 ui.mod={t:'html',tut:1,h:`<div class="tudone">${justEss?`<h2 class="ht">${TU_T('Your journey as a Producer begins now!','เส้นทางโปรดิวเซอร์ของคุณเริ่มต้นแล้ว!')}</h2><p class="st">${TU_T('You know the essentials. The other chapters can wait until you need them — they are always in the Guide.','คุณรู้พื้นฐานครบแล้ว บทที่เหลือดูเมื่อต้องการได้ อยู่ในคู่มือเสมอ')}</p>`:`<h2 class="ht">${TU_T('Chapter complete','จบบทแล้ว')}: ${esc(TU_T(ch.en,ch.th))}</h2>`}
 <div class="row">${nx?`<button class="b p" onclick="tuStart(${c+1})">${TU_T('Next chapter','บทถัดไป')}: ${esc(TU_T(nx.en,nx.th))}</button>`:''}<button class="b" onclick="ui.mod=null;render()">${TU_T('Back to the game','กลับไปเล่นต่อ')}</button></div></div>`};render()}
function tuFind(sel){for(const s of String(sel).split(',')){try{const el=[...document.querySelectorAll(s.trim())].find(e=>e.offsetParent||e.getClientRects().length);if(el)return el}catch(e){}}return null}
function tuDraw(){if(!TU)return tuClear();const ch=TU_CH[TU.c],st=ch.steps[TU.i];let o=document.getElementById('tuov');if(!o){o=document.createElement('div');o.id='tuov';document.body.appendChild(o)}
 const el=st.sel?tuFind(st.sel):null;let r=null;if(el){const b=el.getBoundingClientRect();const sk=TU.c+':'+TU.i;if(TU.sk!==sk&&(b.top<60||b.bottom>innerHeight-90)){el.scrollIntoView({block:'center'})}TU.sk=sk;const c=el.getBoundingClientRect();r={x:c.left-6,y:c.top-6,w:c.width+12,h:c.height+12}}
 const tap=st.tap&&el;const big=r&&(r.h>innerHeight*.6||r.w*r.h>innerWidth*innerHeight*.55);
 o.innerHTML=`${r&&!big?`<div class="tuhole ${tap?'tap':''}" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px"></div>`:'<div class="tudim"></div>'}${tap&&!big?`<div class="tuarrow" style="left:${r.x+r.w/2-14}px;top:${r.y+r.h+4}px"></div>`:''}
 <div class="tubox ${r&&!big&&r.y+r.h/2<innerHeight/2?'low':'high'}"><div class="tuhd"><span>${TU_T('Tutorial','บทสอน')} · ${TU.c+1}/${TU_CH.length} ${esc(TU_T(ch.en,ch.th))}</span><button onclick="tuSkip()">${TU_T('Skip','ข้าม')}</button></div>
 <p>${esc(TU_T(st.en,st.th))}</p><div class="tuft"><span class="tudots">${ch.steps.map((_,k)=>`<i class="${k==TU.i?'on':k<TU.i?'ok':''}"></i>`).join('')}</span>${TU.i>0?`<button class="b s" onclick="tuBack()">◀</button>`:''}${tap?`<span class="tuhint">${TU_T('Tap the highlighted button','แตะปุ่มที่ไฮไลต์')}</span><button class="b s" onclick="tuNext()">${TU_T('Next','ถัดไป')}</button>`:`<button class="b s p" onclick="tuNext()">${TU_T('Next','ถัดไป')} ▶</button>`}</div></div>`}
// a tap on the highlighted element completes a "tap" step (the click itself does its normal job)
document.addEventListener('click',e=>{if(!TU)return;const st=TU_CH[TU.c].steps[TU.i];if(!st||!st.tap)return;const el=tuFind(st.sel);if(el&&(el===e.target||el.contains(e.target))){setTimeout(()=>{if(TU){TU.i++;tuGo()}},60)}},true);
{const f=render;render=function(){const r=f.apply(this,arguments);try{if(TU&&!ui.t)requestAnimationFrame(tuDraw);else if(!TU)tuClear();if(S&&!ui.t&&ui.tutIntro&&!ui.mod){ui.tutIntro=0;tuIntro()}}catch(e){console.error(e)}return r}}
window.addEventListener('resize',()=>{if(TU)tuDraw()});window.addEventListener('scroll',()=>{if(TU)requestAnimationFrame(tuDraw)},{passive:true});
function tuIntro(){view='dash';ui.mod={t:'html',tut:1,h:`<div class="tuintro"><div class="tuintrohd">IDOLVERSE48 · ${GAME_S}</div><h2 class="ht">${TU_T('Welcome, Producer','ยินดีต้อนรับ โปรดิวเซอร์')} ${esc(S.producer||'')}</h2>
 <p>${TU_T('You are now the Producer of your own idol entertainment company.','ตอนนี้คุณคือโปรดิวเซอร์ของบริษัทบันเทิงไอดอลของคุณเอง')}</p><p>${TU_T('Your journey begins with an empty group, no idols, and a dream of building one of Japan’s most successful idol groups.','การเดินทางเริ่มจากวงที่ยังว่างเปล่า ไม่มีไอดอลสักคน และความฝันที่จะสร้างวงไอดอลที่ประสบความสำเร็จที่สุดวงหนึ่งของญี่ปุ่น')}</p>
 <p>${TU_T('Recruit your first members, produce music, organize performances, develop your idols, and build a legendary idol empire.','คัดเลือกเมมเบอร์รุ่นแรก ผลิตเพลง จัดการแสดง พัฒนาไอดอล และสร้างอาณาจักรไอดอลในตำนาน')}</p><p><b>${TU_T('Welcome to IDOLVERSE48: Select Bloom!','ยินดีต้อนรับสู่ IDOLVERSE48: Select Bloom!')}</b></p>
 <div class="row"><button class="b p big" onclick="tuStart(0)">${TU_T('Start Tutorial','เริ่มบทสอน')}</button><button class="b" onclick="ui.mod=null;render()">${TU_T('Skip Tutorial','ข้ามบทสอน')}</button></div></div>`};render()}
