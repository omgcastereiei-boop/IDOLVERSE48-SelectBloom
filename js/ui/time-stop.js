// =====================================================================================
//  Playing several days (+7 / Go to a date) stops on the day something needs the producer's decision
// -------------------------------------------------------------------------------------
//  dcnList() reads what is waiting right now from the existing systems (nothing extra is stored): graduation requests,
//  contract talks, graduation stages to confirm, solo offers, the election ceremony, BLOOM applications, the year-end
//  festival invitation, special-single Centers, a release or a filming that is blocked, news and job offers.
//  Every item has a fixed key. After each played day the keys are compared with the day before: a NEW key stops the
//  days right there. Something that was already waiting never stops again, except for its own last reminder.
//  The Office lists everything that is still waiting. Which kinds stop the days is a setting (UIP.dcn).
// =====================================================================================
const DCN_K={mem:[1,'Members: graduation, contracts, long leave','เมมเบอร์: ขอแกรด สัญญา พักงานยาว'],show:[1,'Company: election, releases, BLOOM, festival, filming','งานของบริษัท: เลือกตั้ง วางขาย BLOOM เทศกาล ถ่ายทำ'],sc:[1,'Scandals and controversies','ข่าวฉาวและดราม่า'],news:[0,'Other news waiting for an answer','ข่าวทั่วไปที่รอคำตอบ'],offer:[0,'New direct job offers','งานจ้างที่ติดต่อเข้ามาโดยตรง']};
const dcnOn=k=>{const v=UIP.dcn&&UIP.dcn[k];return v==null?!!DCN_K[k][0]:!!v};
function dcnSet(k,v){UIP.dcn={...(UIP.dcn||{}),[k]:v?1:0};try{localStorage.setItem('iv48ui',JSON.stringify(UIP))}catch(e){}}
function dcnList(every){const L=[];if(!S||!S.members)return L;const add=(k,key,en,th,go,o)=>L.push({k,key,t:JMP_T(en,th),go,...(o||{})}),on=k=>every||dcnOn(k),tryIt=fn=>{try{fn()}catch(e){console.error('decision',e)}},d=x=>jmpFmt(x,{day:'numeric',month:'short',year:'numeric'});
 if(on('mem'))tryIt(()=>{S.members.forEach(m=>{const n=m.name,c=m.ct,G=m.grad,W=m.wel&&m.wel.leave;
   if(m.req&&!G){const left=Math.max(0,30-(S.day-m.req.day)),go=()=>{ui.mod={t:'html',h:ctReqHtml(m)};render()};add('mem','req:'+m.id,`${n} asks to graduate (answer within ${left} days)`,`${n} ขอจบการศึกษา (ตอบภายใน ${left} วัน)`,go,{mid:m.id});if(left<=7)add('mem','req7:'+m.id,`${n}: last days to answer the graduation request`,`${n}: ใกล้หมดเวลาตอบคำขอจบการศึกษา`,go,{mid:m.id,rem:1})}
   if(c&&c.talk&&!c.talk.res&&c.talk.end==c.end&&!G&&!c.next){const go=()=>ctTalkOpen(m.id);add('mem','ct:'+m.id+':'+c.end,`${n}'s contract ends on ${d(c.end)}: contract talk`,`สัญญาของ ${n} หมด ${d(c.end)} ต้องคุยเรื่องสัญญา`,go,{mid:m.id});if(c.talk.rem)add('mem','ct7:'+m.id+':'+c.end,`${n}: last days for the contract talk`,`${n}: ใกล้หมดเวลาคุยเรื่องสัญญา`,go,{mid:m.id,rem:1})}
   if(G&&!G.done){const prof=()=>{ui.ptab='stats';ui.mod={t:'prof',id:m.id};render()};add('mem','ann:'+m.id,`${n} announced her graduation (${d(G.target)})`,`${n} ประกาศจบการศึกษา (${d(G.target)})`,prof,{mid:m.id,info:1});
    const x=G.stage&&spShow(G.stage);if(x&&x.sp&&x.sp.auto&&!x.sp.ok&&x.st=='sched')add('mem','gst:'+m.id+':'+x.id,`Confirm ${n}'s Graduation Stage on ${d(x.day)}`,`ยืนยันสเตจจบการศึกษาของ ${n} วันที่ ${d(x.day)}`,()=>{ui.spx=x.id;goView('spst')},{mid:m.id})}
   if(W)add('mem','lv:'+m.id+':'+W.ret,`${n} is on mandatory leave until ${d(W.ret)}`,`${n} ต้องพักงานถึง ${d(W.ret)}`,()=>{ui.ptab='stats';ui.mod={t:'prof',id:m.id};render()},{mid:m.id,info:1})});
  (S.alumni||[]).forEach(m=>{if(m.career&&m.career.asked&&!m.career.v)add('mem','solo:'+m.id,`${m.name} (former member) proposes a solo career with the agency`,`${m.name} (อดีตเมมเบอร์) เสนอทำงานเดี่ยวกับค่าย`,()=>{ui.mod={t:'html',h:`<h2 class="ht">${esc(m.name)}</h2><p>${JMP_T('She proposes a <b>Solo Idol</b> career with your agency.','เสนอเป็น <b>ศิลปินเดี่ยว</b> กับค่ายของคุณ')}</p><div class="row"><button class="b p" onclick="ui.mod=null;ctSoloSign(${m.id},1)">${JMP_T('Approve and sign','อนุมัติและเซ็นสัญญา')}</button><button class="b" onclick="ui.mod=null;ctCareerSet(${m.id})">${JMP_T('Reject','ปฏิเสธ')}</button></div>`};render()})})});
 if(on('show')){(S.groups||[]).forEach(g=>{if(g.dis)return;tryIt(()=>gsWith(g.id,()=>{const at=v=>()=>{gsSelect(g.id);goView(v)},e=geCur(),p=S.pj;
    if(e&&e.st=='closed'&&!e.cer)add('show','gec:'+g.id+':'+e.id,`${e.name}: voting closed, book the ceremony`,`${e.name}: ปิดโหวตแล้ว ต้องจองวันประกาศผล`,at('ge'));
    if(e&&e.st=='ceremony')add('show','ged:'+g.id+':'+e.id,`${e.name}: the ranking ceremony is ready`,`${e.name}: ถึงวันประกาศผลแล้ว`,at('ge'));
    if(p&&p.status=='producing'&&p.releaseDay!=null&&S.day>=p.releaseDay){const r=readiness(p);if(r.length)add('show','rel:'+g.id+':'+(p.id||p.mainId),`“${p.title}” cannot be released: ${r.length} item(s) unfinished`,`“${p.title}” ยังวางขายไม่ได้ เหลือ ${r.length} รายการที่ยังไม่เสร็จ`,at('music'))}}))});
  tryIt(()=>{const B=S.bloom&&S.bloom.seasons;if(B)for(const y in B)if(B[y].st=='apply')add('show','bl:'+y,`BLOOM ${y}: applications are open until ${d(blDates(+y).a1)}`,`BLOOM ${y}: เปิดรับสมัครถึง ${d(blDates(+y).a1)}`,()=>goView('blapply'))});
  tryIt(()=>{const Y=S.rw&&rwCur();if(Y&&Y.inv&&Y.inv.st=='pending')add('show','rw:'+Y.y,`${RW_NAME}: answer the invitation by ${d(Y.inv.dl)}`,`${RW_NAME}: ตอบคำเชิญภายใน ${d(Y.inv.dl)}`,()=>goView('rwfest'))});
  tryIt(()=>((S.ssv&&S.ssv.list)||[]).forEach(c=>{if(c.st=='res'&&c.done.ask&&!c.srx)add('show','ssv:'+c.id,`“${c.title}”: choose the Center to start production`,`“${c.title}”: เลือกเซ็นเตอร์ก่อนเริ่มผลิต`,()=>ssvUi(c.id))}));
  tryIt(()=>((S.gm&&S.gm.progs)||[]).forEach(p=>p.eps.forEach(e=>{if(e.issue&&e.st=='plan')add('show',`gm:${p.id}:${e.id}:${e.issue.day}`,`${p.name} EP.${e.no}: ${(e.issue.msg||[])[0]||'not filmed'}`,`${p.name} EP.${e.no}: ${(e.issue.msg||[])[0]||'ยังไม่ได้ถ่ายทำ'}`,()=>goView('gmedia'))})))}
 tryIt(()=>((S.nz&&S.nz.q)||[]).forEach(n=>{const k=n.cat=='sc'?'sc':'news';if(on(k))add(k,'nz:'+n.id,n.hl.en,n.hl.th,()=>nzOpen(n.id),{mid:n.mid})}));
 if(on('offer'))tryIt(()=>xeS().list.forEach(r=>{if(r.ch=='direct'&&r.status=='open')add('offer','xe:'+r.id,`Job offer: ${r.name}`,`งานจ้าง: ${r.name}`,()=>goView('xedirect'))}));
 return L}
// new items since the last call (K = Set of known keys, updated in place)
function dcnKnown(){return new Set(dcnList().map(x=>x.key))}
function dcnNew(K){const L=dcnList(),N=L.filter(x=>!K.has(x.key)).map(x=>x.key);K.clear();L.forEach(x=>K.add(x.key));return N}
function dcnGo(key){const x=dcnList(1).find(z=>z.key==key);ui.mod=null;ui.modNext=null;try{nvCmPopClose()}catch(e){}if(!x){toast(JMP_T('This has already been decided.','เรื่องนี้ตัดสินใจไปแล้ว'));return render()}x.go()}
const dcnRow=x=>{const m=x.mid!=null&&get(x.mid);return`<button class="dcni" onclick="dcnGo('${x.key}')">${m?ptc(m,38):`<span class="dcnx">${ico('cal')}</span>`}<b>${esc(tr(x.t))}</b><span class="dcng">${x.info?JMP_T('View','ดู'):JMP_T('Decide','ตัดสินใจ')}</span></button>`};
const dcnRows=keys=>{const M=new Map(dcnList(1).map(x=>[x.key,x]));return keys.map(k=>M.get(k)).filter(Boolean).map(dcnRow).join('')};
// ---- +7: the loop in adv() (game-base.js) asks dcnStop() after each day; the result window tells why it stopped -----------------
let DCN=null;
function dcnBegin(n){DCN=n>1?{from:S.day,to:S.day+n,K:dcnKnown(),N:[]}:null}
function dcnStop(){if(!DCN)return false;DCN.N=dcnNew(DCN.K);return DCN.N.length>0}
{const f=adv;adv=function(){DCN=null;const r=f.apply(this,arguments),D=DCN;DCN=null;try{if(D&&D.N.length&&S.day<D.to){const left=D.to-S.day;ui.dcnAt=S.day;const 
  h=`<div class="dcnb" data-notr><b class="dcnh">${JMP_T(`Stopped on ${jmpFmt(S.day)}`,`หยุดที่วันที่ ${jmpFmt(S.day)}`)}</b><small>${JMP_T(`${S.day-D.from} of ${D.to-D.from} days played. This needs your decision:`,`เดินไป ${S.day-D.from} จาก ${D.to-D.from} วัน มีเรื่องที่ต้องตัดสินใจ`)}</small>${dcnRows(D.N)}<button class="b s" onclick="ui.mod=null;ui.modNext=null;advUI(${left})">${JMP_T(`Continue ${left} more day(s)`,`เดินต่ออีก ${left} วัน`)}</button></div>`;
  if(ui.mod&&ui.mod.t=='html')ui.mod.h=h+ui.mod.h;else{if(ui.mod)ui.modNext=ui.mod;ui.mod={t:'html',h:`<h2 class="ht">${JMP_T('Your decision is needed','มีเรื่องที่ต้องตัดสินใจ')}</h2>${h}`}}render()}}catch(e){console.error(e)}return r}}
// the Community pop-up does not cover the decision (new posts stay marked in Community)
{const f=nvCmPop;nvCmPop=function(){if(ui.dcnAt===S.day&&ui.mod)return;return f.apply(this,arguments)}}
// ---- settings (in "Go to a date") and the list in the Office ---------------------------------------------------------------------
const dcnSetHtml=()=>`<details class="dcns"><summary>${JMP_T('Stop the days (+7 and this page) when a decision is needed','หยุดวันเมื่อมีเรื่องให้ตัดสินใจ (ใช้กับ +7 และหน้านี้)')}</summary>${Object.entries(DCN_K).map(([k,x])=>`<label class="plnm jmpst"><input type="checkbox" ${dcnOn(k)?'checked':''} onchange="dcnSet('${k}',this.checked)"> ${JMP_T(x[1],x[2])}</label>`).join('')}</details>`;
{const f=V.dash;V.dash=function(){const h=f.apply(this,arguments);try{const L=dcnList().filter(x=>!x.info&&!x.rem);if(!L.length)return h;return`<div class="c dcnc" data-notr><h3>${JMP_T('Waiting for your decision','รอการตัดสินใจของคุณ')} <span class="tag">${L.length}</span></h3>${L.slice(0,4).map(dcnRow).join('')}${L.length>4?`<details><summary>${JMP_T(`${L.length-4} more`,`อีก ${L.length-4} เรื่อง`)}</summary>${L.slice(4,60).map(dcnRow).join('')}</details>`:''}</div>`+h}catch(e){console.error(e);return h}}}
