// =====================================================================================
//  IDOLVERSE48: Select Bloom! — concerts: online ticket sale
// -------------------------------------------------------------------------------------
//  What was wrong: changing the venue configuration switched online tickets off, they could not be opened after the
//  concert was confirmed (also election concerts and tour stops), a postponed concert kept its old closing day, and
//  one broken concert stopped the ticket sale of all others.
//  Now the online sale has its own state, C.os = {off, to, d, last, log}:
//   off  closed by the player · to  chosen closing day (null = the day before the first performance)
//   d    number of days it was open (position on the sales curve) · last  last day that was counted
//  Its status is always worked out from the saved data, never stored, so it cannot get out of step.
//  Tickets sold only grow and never pass the capacity t.cap. Revenue is booked once, at the performance.
// =====================================================================================
const COT_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en,COT_K=['og','op'],COT_NM={og:['Online General','ออนไลน์ทั่วไป'],op:['Online Premium','ออนไลน์พรีเมียม']};
const cotHas=C=>!!(C&&Array.isArray(C.pf)&&C.pf.length&&!C.mat&&C.pf.every(p=>p.on&&p.on.og&&p.on.op));
const cotS=C=>(C.os=C.os&&typeof C.os=='object'?C.os:{off:0,to:null,d:0,last:null});
const cotLast=C=>C.start-1; // the last possible day: the day before the first performance
const cotTo=C=>{const t=cotS(C).to;return t==null?cotLast(C):Math.min(t,cotLast(C))};
const cotOn=(C,p,k)=>!!(p.on&&p.on[k]&&p.on[k].on);
const cotAny=C=>C.pf.some(p=>COT_K.some(k=>cotOn(C,p,k)));
const cotSold=(p,k)=>Math.max(0,((p.res&&p.res.sold||p.sold||{})[k])|0);
// default capacity of the stream: twice the hall, but never less than what the fans are expected to ask for
function cotCap(C,p,k){const t=p.on[k];if(!(t.cap>0)){let d=0;try{d=ccDemand(C,{...p,on:{og:{...p.on.og,on:1},op:{...p.on.op,on:1}}}).on[k]||0}catch(e){}t.cap=Math.max(k=='og'?2000:500,Math.ceil(Math.max(ccCap(C)*(k=='og'?2:.5),d*1.5,cotSold(p,k))/100)*100)}return t.cap=Math.max(t.cap|0,cotSold(p,k))}
const cotFull=C=>cotAny(C)&&C.pf.every(p=>COT_K.every(k=>!cotOn(C,p,k)||cotSold(p,k)>=cotCap(C,p,k)));
// off (not offered) · sched (opens later) · open · sold · closed
function cotStat(C){if(!cotAny(C))return'off';if(!['plan','conf','sales'].includes(C.status))return cotFull(C)?'sold':'closed';if(cotFull(C))return'sold';if(cotS(C).off||S.day>cotTo(C))return'closed';return C.status=='sales'?'open':'sched'}
const cotStN=s=>({off:COT_T('Not on sale','ไม่ได้เปิดขาย'),sched:COT_T('Opens later','รอเปิดขาย'),open:COT_T('Open','เปิดขาย'),sold:COT_T('Sold Out','ขายหมดแล้ว'),closed:COT_T('Closed','ปิดการขาย')})[s];
// demand of one ticket type, worked out once, when it is first offered during the sale
function cotDem(C,p,k){p.dem=p.dem||{};if(p.dem[k]!=null)return p.dem[k];let v=0;try{v=ccDemand(C,p).on[k]||0}catch(e){console.error(e)}return p.dem[k]=Math.max(0,Math.round(v*Math.exp(ccGauss()*.15)))}
// one day of online sale (each day is counted once)
function cotDay(C){if(!cotHas(C)||cotStat(C)!='open')return;const o=cotS(C);if(o.last!=null&&o.last>=S.day)return;o.last=S.day;o.d=(o.d|0)+1;const n=o.d+cotTo(C)-S.day,F=ccCurve(o.d-1,Math.max(1,n));
 C.pf.forEach(p=>{p.sold=p.sold||{};COT_K.forEach(k=>{if(!cotOn(C,p,k))return;const cap=cotCap(C,p,k),was=cotSold(p,k);p.sold[k]=Math.max(was,Math.min(cap,Math.round(cotDem(C,p,k)*F)))})});
 if(cotFull(C))ccLog(C,COT_T('Online tickets sold out.','บัตรออนไลน์ขายหมดแล้ว'))}
// streaming is only paid when something is streamed
function cotStream(C){if(!C.est)return;const sold=C.pf.reduce((a,p)=>a+COT_K.reduce((b,k)=>b+cotSold(p,k),0),0);C.est.stream=(cotS(C).off||S.day>cotTo(C))&&!sold?{rows:[],a:0,n:0}:ccStreamCost(C)}

// ---- the daily sale ---------------------------------------------------------------------------------------------------
// physical tickets: sold tickets are never taken back; online tickets are handled by cotDay
ccSalesDay=function(C){const n=Math.max(1,C.sale.close-C.sale.open+1),i=Math.max(0,Math.min(n-1,S.day-C.sale.open)),F=ccCurve(i,n);C.pf.forEach(p=>{p.sold=p.sold||{};for(const k in p.dem||{})if(k in CC_TIX){const cap=((p.tix||{})[k]||{}).qty|0;p.sold[k]=Math.min(cap,Math.max(p.sold[k]|0,Math.round(p.dem[k]*F)))}});cotDay(C)};
{const cl0=function(C){C.pf.forEach(p=>{p.sold=p.sold||{};for(const k in p.dem||{})if(k in CC_TIX)p.sold[k]=Math.min(((p.tix||{})[k]||{}).qty|0,Math.max(p.sold[k]|0,p.dem[k]|0))})};ccSalesClose=function(C){if(cotAny(C))ccLog(C,COT_T('Online ticket sale closed.','ปิดการขายบัตรออนไลน์'));cl0(C);try{cvRedistribute(C)}catch(e){console.error(e)}}}
// the opening keeps the demand worked out for online tickets and starts with nothing sold
{const f=ccSalesOpen;ccSalesOpen=function(C){const r=f.apply(this,arguments);if(cotHas(C)){const o=cotS(C);o.d=0;o.last=null}return r}}
// one concert with a problem no longer stops the others
{const f=ccDaily;ccDaily=function(){const X=ccS(),L=X.list,bad=[];L.forEach(C=>{try{cotRepair(C);if(C.status=='conf'&&C.sale&&S.day>=C.sale.open)ccSalesOpen(C);if(C.status=='sales'&&S.day<C.start)ccSalesDay(C)}catch(e){console.error('concert sale',C.id,e);bad.push(C)}});
 if(!bad.length)return f.apply(this,arguments);X.list=L.filter(C=>!bad.includes(C));try{return f.apply(this,arguments)}finally{X.list=[...X.list.filter(C=>!L.includes(C)),...L.filter(C=>bad.includes(C)||X.list.includes(C))]}}}
// closing day follows a moved concert; missing ticket data of older saves is completed
function cotRepair(C){if(!C||!Array.isArray(C.pf)||!['conf','sales'].includes(C.status)||C.start==null)return;if(!C.sale)C.sale={open:Math.max(0,Math.min(S.day,C.start-1)),close:C.start-1};C.sale.close=C.start-1;if(!C.mat)C.pf.forEach(p=>{if(!p.tix||!p.on||!p.on.og||!p.on.op)ccTixDef(C,p)});
 if(cotHas(C)&&!C.os){const o=cotS(C);if(C.status=='sales'){o.d=Math.max(0,S.day-C.sale.open);C.pf.forEach(p=>COT_K.forEach(k=>{if(cotOn(C,p,k))cotCap(C,p,k)}))}}
 if(cotHas(C))C.pf.forEach(p=>COT_K.forEach(k=>{if(p.sold&&p.sold[k]!=null&&!(p.sold[k]>=0))p.sold[k]=0}))}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S&&S.cc)ccS().list.forEach(C=>{try{cotRepair(C)}catch(e){console.error(e)}})}catch(e){console.error(e)}return r}}
{const f=rhfPostpone;rhfPostpone=function(id){const r=f.apply(this,arguments);try{cotRepair(ccGet(id));render()}catch(e){console.error(e)}return r}}
// a new venue configuration resets the seats, not the online tickets
{const f=ccTixDef;ccTixDef=function(C,p,force){const on=p.on;const r=f.apply(this,arguments);if(force&&on&&on.og&&on.op)p.on=on;return r}}

// ---- the player's controls --------------------------------------------------------------------------------------------
const cotEdit=C=>C&&cotHas(C)&&['plan','conf','sales'].includes(C.status);
function cotAct(cid,k,a,b,c){const C=ccGet(cid);if(!cotEdit(C))return toast(COT_T('The online sale of this concert is over.','คอนเสิร์ตนี้หมดช่วงขายบัตรออนไลน์แล้ว'),'err');const o=cotS(C),live=C.status=='sales';
 if(k=='open'){if(S.day>cotLast(C))return toast(COT_T('The first performance is today, so the sale cannot open.','ถึงวันแสดงรอบแรกแล้ว เปิดขายไม่ได้'),'err');if(!cotAny(C))C.pf.forEach(p=>{p.on.og.on=1});if(o.to!=null&&o.to<S.day)o.to=null;const was=cotStat(C);o.off=0;if(cotFull(C))toast(COT_T('Every ticket is sold. Raise the capacity to sell more.','บัตรขายหมดแล้ว เพิ่มจำนวนบัตรก่อนจึงขายต่อได้'),'err');else{if(was!='open'&&was!='sched')ccLog(C,COT_T('Online ticket sale opened.','เปิดขายบัตรออนไลน์'));toast(live?COT_T(`Online tickets are on sale until ${tbDate(cotTo(C))}.`,`เปิดขายบัตรออนไลน์แล้ว ถึงวันที่ ${tbDate(cotTo(C))}`):COT_T('Online tickets will go on sale with the concert tickets.','บัตรออนไลน์จะเปิดขายพร้อมบัตรคอนเสิร์ต'))}}
 else if(k=='close'){if(o.off)return;o.off=1;ccLog(C,COT_T('Online ticket sale closed by the producer.','โปรดิวเซอร์ปิดขายบัตรออนไลน์'));toast(COT_T('Online ticket sale closed. Tickets already sold stay valid.','ปิดขายบัตรออนไลน์แล้ว บัตรที่ขายไปยังใช้ได้'))}
 else if(k=='to'){const d=ccDateIn(a);if(d==null)return;const lo=Math.max(S.day,(C.sale||{}).open||S.day);if(d<lo||d>cotLast(C))toast(COT_T(`Choose a day from ${tbDate(lo)} to ${tbDate(cotLast(C))}.`,`เลือกวันระหว่าง ${tbDate(lo)} ถึง ${tbDate(cotLast(C))}`),'err');else{o.to=d==cotLast(C)?null:d;if(S.day<=d)toast(COT_T(`Online sale closes on ${tbDate(d)}.`,`ปิดขายบัตรออนไลน์วันที่ ${tbDate(d)}`))}}
 else{const p=C.pf.find(z=>z.id==a),t=p&&p.on[b];if(!t)return;if(k=='on'){if(!c&&cotSold(p,b))return toast(COT_T('Tickets of this type are already sold. Close the sale instead.','บัตรประเภทนี้ขายไปแล้ว ใช้ปุ่มปิดขายแทน'),'err');t.on=c?1:0}
  else{const v=Math.max(0,Math.round(+c||0));if(k=='price'){if(cotSold(p,b))toast(COT_T('The price is fixed once tickets are sold.','ขายบัตรไปแล้ว เปลี่ยนราคาไม่ได้'),'err');else{t.price=Math.max(500,Math.min(500000,v));if(p.dem)delete p.dem[b]}}
   if(k=='cap'){t.cap=Math.max(1,cotSold(p,b),Math.min(1000000,v));if(t.cap!=v)toast(COT_T(`${cotSold(p,b).toLocaleString()} tickets are already sold; the capacity cannot be lower.`,`ขายไปแล้ว ${cotSold(p,b).toLocaleString()} ใบ ตั้งจำนวนต่ำกว่านี้ไม่ได้`),'err')}}}
 cotStream(C);render()}
function cotHtml(C){if(!cotHas(C)||C.status=='cancel')return'';cotS(C);const st=cotStat(C),ed=cotEdit(C),T=C.pf.reduce((a,p)=>{COT_K.forEach(k=>{const n=cotSold(p,k);if(!cotOn(C,p,k)&&!n)return;a.cap+=cotCap(C,p,k);a.n+=n;a.rev+=n*(p.on[k].price||0)});return a},{cap:0,n:0,rev:0}),n=x=>Math.round(x).toLocaleString(),open=C.sale?C.sale.open:ui.ccopen!=null?+ui.ccopen:S.day+1,cost=ccStreamCost(C).a;
 const why={off:COT_T('Tick at least one ticket type or press “Open online sale”.','ติ๊กเลือกบัตรอย่างน้อยหนึ่งประเภท หรือกด “เปิดขายบัตรออนไลน์”'),sched:COT_T(`Opens on ${tbDate(open)}.`,`เปิดขายวันที่ ${tbDate(open)}`),open:COT_T(`On sale every day until ${tbDate(cotTo(C))}.`,`ขายทุกวันถึงวันที่ ${tbDate(cotTo(C))}`),sold:COT_T('No tickets left. Raise the capacity to continue.','ไม่มีบัตรเหลือ เพิ่มจำนวนบัตรเพื่อขายต่อได้'),closed:ed?cotS(C).off?COT_T('Closed by you. You can open it again.','คุณปิดการขายไว้ เปิดใหม่ได้'):COT_T('The closing date has passed. Choose a later date to continue.','เลยวันปิดขายแล้ว เลือกวันใหม่เพื่อขายต่อได้'):COT_T('The sale ended.','จบช่วงขายแล้ว')}[st];
 return`<div class="c osp" data-notr><div class="row"><h3>${COT_T('Online ticket sale','ขายบัตรออนไลน์')}</h3><span class="tbst ${st=='open'?'done':st=='sold'||st=='sched'?'build':''}">${cotStN(st)}</span></div><p class="st">${why}${st=='sold'&&!ed?'':''}</p>
 <div class="tbinfo"><div><small>${COT_T('Total ticket capacity','จำนวนบัตรทั้งหมด')}</small><b>${n(T.cap)}</b></div><div><small>${COT_T('Tickets sold','ขายแล้ว')}</small><b>${n(T.n)}</b></div><div><small>${COT_T('Remaining tickets','เหลือ')}</small><b>${n(T.cap-T.n)}</b></div><div><small>${COT_T('Sale start date','วันเปิดขาย')}</small><b>${tbDate(open)}</b></div><div><small>${COT_T('Sale closing date','วันปิดขาย')}</small><b>${tbDate(cotTo(C))}</b></div><div><small>${COT_T('Online ticket revenue','รายได้บัตรออนไลน์')}</small><b>${yen(T.rev)}</b></div></div>
 ${ed?`<div class="row">${st=='open'||st=='sched'?`<button class="b s" onclick="cotAct('${C.id}','close')">${COT_T('Close online sale','ปิดขายบัตรออนไลน์')}</button>`:st=='sold'?'':`<button class="b s p" onclick="cotAct('${C.id}','open')">${COT_T('Open online sale','เปิดขายบัตรออนไลน์')}</button>`}<label class="st">${COT_T('Closing date','วันปิดขาย')} <input type="date" value="${ccDateStr(cotTo(C))}" min="${ccDateStr(Math.max(S.day,open))}" max="${ccDateStr(cotLast(C))}" onchange="cotAct('${C.id}','to',this.value)"></label></div>`:''}
 ${ccPfOrder(C).map(p=>COT_K.map(k=>{const t=p.on[k],s=cotSold(p,k);if(!ed&&!t.on&&!s)return'';return`<div class="osr"><b>${COT_T('Show','รอบ')} ${p.no} · ${COT_T(...COT_NM[k])}</b>${ed?`<label><span><input type="checkbox" ${t.on?'checked':''} onchange="cotAct('${C.id}','on','${p.id}','${k}',this.checked)"> ${COT_T('offer','เปิดขาย')}</span></label><label>${COT_T('Price','ราคา')}<input type="number" min="500" step="100" value="${t.price}" ${s?'disabled':''} onchange="cotAct('${C.id}','price','${p.id}','${k}',this.value)"></label><label>${COT_T('Capacity','จำนวนบัตร')}<input type="number" min="1" step="100" value="${cotCap(C,p,k)}" onchange="cotAct('${C.id}','cap','${p.id}','${k}',this.value)"></label>`:''}<span>${n(s)} / ${n(cotCap(C,p,k))}</span></div>`}).join('')).join('')}
 <p class="st">${COT_T(`Streaming costs ${yen(cost)} and is paid when the concert ends. Ticket money is booked at each performance.`,`ค่าสตรีม ${yen(cost)} จ่ายเมื่อจบคอนเสิร์ต ส่วนเงินค่าบัตรลงบัญชีในวันแสดงแต่ละรอบ`)}</p></div>`}
{const f=ccSalesHtml;ccSalesHtml=function(C){const h=f.apply(this,arguments);try{return cotHtml(C)+h}catch(e){console.error(e);return h}}}
{const f=ccTixHtml;ccTixHtml=function(C){const h=f.apply(this,arguments);try{return ccV(C.vid)?h+cotHtml(C):h}catch(e){console.error(e);return h}}}
// the forecast respects the capacity of the stream
{const f=ccForecast;ccForecast=function(C,p){const R=f.apply(this,arguments);try{if(cotHas(C))for(const k in R.on){const r=R.on[k],cap=p.on[k].cap;if(cap>0&&r.sold>cap){const d=r.sold-cap;r.sold=cap;r.rev-=d*p.on[k].price;R.rev-=d*p.on[k].price;R.obuy-=d}}}catch(e){}return R}}
