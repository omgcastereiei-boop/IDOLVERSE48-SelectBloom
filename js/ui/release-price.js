// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Retail price of a Single / Album
//  · The player sets the price during planning (p.price). It is fixed when production starts, saved with the release
//    (x.price) and used for its whole sales history: Total Revenue = CDs × retail price.
//  · What the company keeps of one CD = price − shops, distribution & royalties (a share of the price) − pressing the disc.
//    At the standard price this is exactly the ¥300 per CD the game always used, so an untouched price changes nothing.
//  · Demand: every fan type compares the price with what this release is worth to them (perceived value: song and Senbatsu
//    quality, Center and member popularity, size of the group, the previous release, the event ticket). Spending power and
//    loyalty decide how much they mind. Price is one factor among the others of cd-demand.js.
//  · Releases from before this system have no x.price and keep their old accounting. Special Releases keep the standard price.
// =====================================================================================
const CRP={single:{ref:1600,man:420,min:1000,max:5000},album:{ref:2800,man:960,min:2200,max:8000}},CR_FEE=.55;
const CR_S={casual:1.7,oshi:1.25,dedicated:.85,hardcore:.5,pub:1.8};
const crKind=p=>(p&&(p.kind=='album'||(typeof plAlb=='function'&&p.types&&plAlb(p))))?'album':'single';
const crNet=(k,P)=>Math.round(P*(1-CR_FEE)-CRP[k].man),crFee=P=>Math.round(P*CR_FEE);
const crNetX=x=>x&&x.price>0?crNet(crKind(x),x.price):SE_PRICE;           // company income per CD
const crBud=x=>x&&x.price>0?SE_PRICE*x.price/CRP[crKind(x)].ref:SE_PRICE;    // what a fan's CD budget is charged per CD
function crEarn(x,u,rev,l){if(!rev)return;FIN_GROSS=x&&x.price>0?u*x.price:null;try{earn(rev,l)}finally{FIN_GROSS=null}}
const crClamp=(k,v)=>Math.max(CRP[k].min,Math.min(CRP[k].max,Math.round((+v||CRP[k].ref)/10)*10));
// a draft always has a price; changing Single ↔ Album starts again from that kind's standard price
function crSync(p){if(!p||p.srx||p.status!='draft')return p;const k=crKind(p);if(!(p.price>0)||p.priceK!=k){p.price=CRP[k].ref;p.priceK=k}return p}
const crPrice=p=>p&&p.price>0?p.price:CRP[crKind(p)].ref;
// ---- demand ---------------------------------------------------------------------------------------------------------------------------
function crValue(p,ctx,M){const pop=M&&M.length?avg(M.map(m=>m.pop||0)):40,fans=Math.max(1000,(S.fans||0)),ev=p.hs&&p.hs.on?(p.hs.fmt=='two'?.08:.06):0;
 return CRP[crKind(p)].ref*Math.max(.88,Math.min(1.5,1+.5*((ctx.q??.55)-.55)+((ctx.cpop??50)-50)/400+(pop-50)/500+(Math.log10(fans)-5)*.07+(ctx.prevQ!=null?(ctx.prevQ-.55)*.2:0)+ev))}
function crFactor(k,P,V,ft,sp,loy){const s=(CR_S[ft]||1.6)*(k=='album'?1.4:1)*(1.25-.5*(sp??50)/100)*(1.15-.3*(loy??50)/100),a=P/V,b=CRP[k].ref/V;return Math.max(.03,Math.min(2.2,Math.exp(-s/2*(a*a-b*b))))}
function crFacFor(p,ctx,M){if(!p||p.srx||!(p.price>0))return null;const k=crKind(p),P=p.price;if(P==CRP[k].ref)return null;const V=crValue(p,ctx,M);return(ft,sp,loy)=>crFactor(k,P,V,ft,sp,loy)}
// ---- forecast ---------------------------------------------------------------------------------------------------------------------------
let CR_C=null;
function crCtx(p){const mn=S.songs[p.mainId];if(!mn||!S.fb)return null;const C=cddCtx(p,mn);C.M=C.L.map(get).filter(Boolean);C.V=crValue(p,C.ctx,C.M);return C}
// CDs over the whole sales period, from the release demand and the planned editions
function crUnits(p,C,P){if(!C)return 0;const k=crKind(p),pf=P==CRP[k].ref?null:(ft,sp,loy)=>crFactor(k,P,C.V,ft,sp,loy);const D=cddDemand(C.gid,C.L,{...C.ctx,pf,rnd:()=>.5});if(!D)return 0;let u=D.units;
 if(k=='single'&&!p.ge&&!p.srx){const SL=p.sale||seSale(p),nT=p.types.length;let t=0;if(SL&&SL.eds.length){SL.eds.forEach(e=>{const both=SL.eds.some(z=>z.ti==e.ti&&z.kind=='lim'),F=u/nT*(both?(e.kind=='lim'?.42:.58):1);t+=e.m=='pre'?F*(1+.45*Math.log(1+e.len/7)):Math.min(e.cap,F*1.3)});u=t}try{u*=fxDem('cd')}catch(e){}}
 return Math.min(CD_MAX,Math.round(u))}
function crTix(p){try{if(!p||p.srx)return 0;const C=crCtx(p);return crUnits(p,C,crPrice(p))}catch(e){console.error(e);return 0}}
const crBooking=p=>hsCostL(p,null).reduce((a,x)=>a+x[1],0);
function crEventCost(p,u){if(!hsOn(p)||!p.hs.fmt||p.srx||!hsElig(p).length)return 0;try{return Math.max(crBooking(p),hsExpect(p,Math.max(1,u)).cost)}catch(e){return crBooking(p)}}
// money for a number of CDs: revenue, every expense once, result
function crMoney(p,P,u){const k=crKind(p),fix=(typeof plAlb=='function'&&plAlb(p)?plAlbCost(p).t:cost(p).t)-crBooking(p),press=u*CRP[k].man,fee=u*P-press-u*crNet(k,P),ev=crEventCost(p,u),rev=u*P;return{rev,fix,press,fee,ev,exp:fix+press+fee+ev,net:rev-fix-press-fee-ev}}
const crPlanLine=p=>p.srx?'':`Retail price: ${yen(crPrice(p))}`;
// ---- release: albums and election singles are booked at once on Release Day ------------------------------------------------------------
{const f=doRelease;doRelease=function(){const p=S&&S.pj;if(!p||p.status!='producing'||p.srx||!(p.price>0)||(!p.ge&&crKind(p)!='album'))return f.apply(this,arguments);
 const n=S.singles.length,e0=earn,lab='Sales: '+p.title,ge=!!p.ge;let old=0;earn=function(a,l){if(String(l)==lab){old=a;return}return e0.apply(this,arguments)};let r;try{r=f.apply(this,arguments)}finally{earn=e0}
 try{const x=S.singles[n];if(!x)return r;const u=x.sales||0,rev=u*crNetX(x);x.rev=rev;const np=FX_NOPAY;FX_NOPAY=1;try{crEarn(x,u,rev,lab)}finally{FX_NOPAY=np}if(!ge&&u)fxPay('cd',u*crBud(x),u,{price:crBud(x)});
  if(ui.mod&&ui.mod.t=='html'&&ui.mod.h)ui.mod.h=ui.mod.h.replace(/Sales <b>[\d,]+<\/b>/,`Sales <b>${u.toLocaleString()}</b>`).replace(`Revenue <b>${yen(old)}</b>`,`Revenue <b>${yen(rev)}</b>`);if(typeof plAlbSync=='function')plAlbSync()}catch(e){console.error(e)}return r}}
// election singles: a dearer CD is a dearer vote
{const f=geProf;geProf=function(e,s){const P=f.apply(this,arguments);try{const x=P&&e&&crGeX(e);if(x&&x.price>0&&x.price!=CRP.single.ref&&s){const g=crFactor('single',x.price,CRP.single.ref*1.2,s.ft=='collector'?'hardcore':s.ft,s.sp,s.loy);P.p=Math.min(.97,P.p*g)}}catch(z){console.error(z)}return P}}
function crGeX(e){return(S.singles||[]).find(x=>x.ge&&(x.ge==e.id||x.ge===e))||(e.pid?(S.singles||[]).find(x=>x.pid==e.pid):null)}
['startSingle'].forEach(n=>{const f=window[n];if(typeof f!='function')return;window[n]=function(){try{crSync(S.pj)}catch(e){}return f.apply(this,arguments)}});
// ---- pricing section ---------------------------------------------------------------------------------------------------------------------
const CR_FT=[['casual','Casual','แฟนขาจร'],['oshi','Regular','แฟนประจำ'],['dedicated','Dedicated','แฟนทุ่มเท'],['hardcore','Hardcore','แฟนฮาร์ดคอร์'],['pub','General public','คนทั่วไป']];
function crSet(v,live){const p=S.pj;if(!p||p.srx)return;if(p.status!='draft')return toast(CV_T('The price is fixed once production has started.','เริ่มผลิตแล้ว เปลี่ยนราคาไม่ได้'),'err');const k=crKind(p);if(live&&!(+v>=CRP[k].min&&+v<=CRP[k].max))return;const w=crClamp(k,v);p.price=w;p.priceK=k;if(!live){if(+v&&(+v<CRP[k].min||+v>CRP[k].max))toast(CV_T(`The price can be ${yen(CRP[k].min)} to ${yen(CRP[k].max)}.`,`ตั้งราคาได้ ${yen(CRP[k].min)} ถึง ${yen(CRP[k].max)}`),'err');CR_C=null;return render()}
 clearTimeout(crSet.t);crSet.t=setTimeout(()=>{const el=document.getElementById('crlive');if(!el||!S||S.pj!==p)return;el.innerHTML=crLive(p,CR_C&&CR_C.p===p?CR_C.C:null);document.querySelectorAll('[data-crp]').forEach(z=>z.textContent=yen(p.price));document.querySelectorAll('.crin').forEach(z=>{if(z!==document.activeElement)z.value=p.price})},live==2?0:40)}
const crStep=d=>crSet(crPrice(S.pj)+d);
const crSg=v=>`<span class="${v<0?'crneg':'crpos'}">${v<0?'−':'+'}${yen(Math.abs(v))}</span>`;
function crLive(p,C){const k=crKind(p),R=CRP[k],P=crPrice(p),net=crNet(k,P),fee=crFee(P),pc=v=>(100*v/P).toFixed(1);let u=0;try{u=crUnits(p,C,P)}catch(e){console.error(e)}const m=crMoney(p,P,u),V=C?Math.round(C.V/10)*10:R.ref,K=(l,v,s)=>`<div><small>${l}</small><b>${v}</b>${s?`<em>${s}</em>`:''}</div>`;
 const vols=[.5,1,1.5].map(q=>Math.round(u*q)).filter(n=>n>0),be=net>0?Math.ceil((m.fix+m.ev)/net):0;
 return`<div class="crk">${K(CV_T('Retail price','ราคาขาย'),yen(P))}${K(CV_T('Cost per CD','ต้นทุนต่อแผ่น'),yen(P-net))}${K(CV_T('Profit per CD','กำไรต่อแผ่น'),crSg(net))}${K(CV_T('Projected sales','ยอดขายที่คาด'),u?u.toLocaleString():'—',p.ge?CV_T('release day only','เฉพาะวันวางขาย'):CV_T('CDs','แผ่น'))}${K(CV_T('Projected revenue','รายรับที่คาด'),u?yen(m.rev):'—')}${K(CV_T('Projected net profit','กำไรสุทธิที่คาด'),u?crSg(m.net):'—')}</div>
 <div class="crbar" role="img" aria-label="${CV_T('Where the price goes','ราคาหนึ่งแผ่นแบ่งไปที่ไหน')}"><i class="b1" style="flex:${pc(fee)}"></i><i class="b2" style="flex:${pc(R.man)}"></i><i class="b3" style="flex:${pc(Math.max(0,net))}"></i></div>
 <div class="crleg"><span><i class="b1"></i>${CV_T('Shops, distribution, royalties','ร้านค้า จัดจำหน่าย ค่าลิขสิทธิ์')} <b>${yen(fee)}</b></span><span><i class="b2"></i>${CV_T('Pressing and packaging','ผลิตแผ่นและบรรจุภัณฑ์')} <b>${yen(R.man)}</b></span><span><i class="b3"></i>${CV_T('Kept by the company','บริษัทได้รับ')} <b>${yen(net)}</b></span></div>
 <div class="crg"><div><h4>${CV_T('How fans react to this price','แฟนตอบรับราคานี้อย่างไร')}</h4><p class="st">${CV_T(`Fans feel this ${k} is worth about ${yen(V)}. Compared with the standard price of ${yen(R.ref)}:`,`แฟนมองว่า${k=='album'?'อัลบั้ม':'ซิงเกิล'}นี้คุ้มที่ราคาราว ${yen(V)} เทียบกับราคามาตรฐาน ${yen(R.ref)}:`)}</p>
 ${CR_FT.map(([t,a,b])=>{const g=crFactor(k,P,V,t,50,50),d=Math.round((g-1)*100);return`<div class="crft"><span>${CV_T(a,b)}</span><div><i style="width:${Math.min(100,g*50).toFixed(1)}%"></i></div><b>${d>0?'+':d<0?'−':'±'}${Math.abs(d)}%</b></div>`}).join('')}</div>
 <div><h4>${CV_T('Result at different sales','ผลลัพธ์ตามยอดขาย')}</h4>${vols.length?`<table class="crt"><tr><th>${CV_T('CDs','แผ่น')}</th><th>${CV_T('Revenue','รายรับ')}</th><th>${CV_T('Expenses','ค่าใช้จ่าย')}</th><th>${CV_T('Net profit','กำไรสุทธิ')}</th></tr>${vols.map(n=>{const z=crMoney(p,P,n);return`<tr class="${n==u?'on':''}"><td>${n.toLocaleString()}</td><td>${yen(z.rev)}</td><td>${yen(z.exp)}</td><td>${crSg(z.net)}</td></tr>`}).join('')}</table>`:`<p class="st">${CV_T('The group has no buyers yet, so there is no forecast.','วงยังไม่มีแฟนที่ซื้อแผ่น จึงยังคาดการณ์ไม่ได้')}</p>`}
 <dl class="crd"><div><dt>${CV_T('Production (paid once)','ค่าผลิตผลงาน (จ่ายครั้งเดียว)')}</dt><dd>${yen(m.fix)}</dd></div><div><dt>${CV_T('Pressing the projected CDs','ผลิตแผ่นตามยอดที่คาด')}</dt><dd>${yen(m.press)}</dd></div><div><dt><b>${CV_T('Total production cost','ต้นทุนการผลิตรวม')}</b></dt><dd><b>${yen(m.fix+m.press)}</b></dd></div><div><dt>${CV_T('Release event','อีเวนต์ของผลงาน')}</dt><dd>${yen(m.ev)}</dd></div>${be?`<div><dt>${CV_T('Costs covered from about','คุ้มทุนที่ราว')}</dt><dd>${be.toLocaleString()} ${CV_T('CDs','แผ่น')}</dd></div>`:''}</dl></div></div>`}
function crPriceHtml(p){crSync(p);const k=crKind(p),R=CRP[k],P=crPrice(p),dis=p.status!='draft'?'disabled':'';let C=null;try{C=crCtx(p)}catch(e){console.error(e)}CR_C={p,C};const cv=S.cov[p.types[0]&&p.types[0].name],alb=k=='album';
 return`<section class="crbox ${k}" data-notr><header><h3>${alb?CV_T('Album price','ราคาอัลบั้ม'):CV_T('Single price','ราคาซิงเกิล')}</h3><p class="st">${dis?CV_T('Production has started, so the price is fixed.','เริ่มผลิตแล้ว ราคาจึงเปลี่ยนไม่ได้'):CV_T('One price for every edition. It can be changed until production starts.','ราคาเดียวกันทุกฉบับ เปลี่ยนได้จนกว่าจะเริ่มผลิต')}</p></header>
 <div class="crtop"><div class="crcase"><div class="crcv">${cv?coverSvg(cv,{size:168}):`<div class="crnc">${esc(String(p.title||'').trim()||CV_T('Untitled','ยังไม่ตั้งชื่อ'))}</div>`}</div><div class="crobi"><span>${alb?'ALBUM':'SINGLE'}</span><b data-crp>${yen(P)}</b></div></div>
 <div class="crset"><label for="crn">${CV_T('Retail price per CD','ราคาขายต่อแผ่น')}</label><div class="crrow"><button class="b" ${dis} aria-label="−100" onclick="crStep(-100)">−</button><span class="cryen">¥<input id="crn" class="crin" type="number" inputmode="numeric" min="${R.min}" max="${R.max}" step="10" value="${P}" ${dis} oninput="crSet(this.value,1)" onchange="crSet(this.value)"></span><button class="b" ${dis} aria-label="+100" onclick="crStep(100)">+</button></div>
 <input class="crin crrg" type="range" min="${R.min}" max="${R.max}" step="50" value="${P}" ${dis} aria-label="${CV_T('Retail price','ราคาขาย')}" oninput="crSet(this.value,2)" onchange="crSet(this.value)"><div class="crmm"><span>${yen(R.min)}</span><button class="b s" ${dis} onclick="crSet(${R.ref})">${CV_T('Standard','มาตรฐาน')} ${yen(R.ref)}</button><span>${yen(R.max)}</span></div></div></div>
 <div id="crlive" aria-live="polite">${crLive(p,C)}</div>
 <p class="st">${CV_T('A forecast from the current fans, Senbatsu and plan. Real sales can be higher or lower.','ประเมินจากแฟนคลับ เซ็มบัตสึ และแผนตอนนี้ ยอดจริงอาจมากหรือน้อยกว่านี้')}</p></section>`}
// ---- release history --------------------------------------------------------------------------------------------------------------------
function crRelBox(x){if(!x||x.fmt=='digital'||!x.cd)return'';const k=crKind(x),P=x.price||CRP[k].ref,u=x.sales||0,net=crNetX(x),e=x.hs&&x.hs.on,r=(x.promo||[]).find(y=>y.type=='handshake'&&y.res&&y.res.cost),ev=r?Math.max(0,r.res.cost-(r.res.pre||0)):0,C=(l,v)=>`<div><dt>${l}</dt><dd>${v}</dd></div>`;
 return`<div class="c crrel" data-notr><h3>${CV_T('Price and result','ราคาและผลประกอบการ')}</h3><dl class="crd">${C(CV_T('Retail price','ราคาขาย'),x.price?yen(P):`${yen(P)} (${CV_T('standard','มาตรฐาน')})`)}${C(CV_T('CDs sold','ขายได้'),u.toLocaleString())}${C(CV_T('Total revenue','รายรับรวม'),yen(u*P))}${C(CV_T('Shops, royalties and pressing','ร้านค้า ลิขสิทธิ์ และผลิตแผ่น'),'−'+yen(Math.max(0,u*P-u*net)))}${C(CV_T('Production and event booking','ค่าผลิตและค่าจองอีเวนต์'),'−'+yen(x.cost||0))}${e?C(CV_T('Paid on the event days','จ่ายในวันงาน'),r?'−'+yen(ev):CV_T('not held yet','ยังไม่จัด')):''}${C(`<b>${CV_T('Net profit so far','กำไรสุทธิถึงตอนนี้')}</b>`,`<b>${crSg(u*net-(x.cost||0)-ev)}</b>`)}</dl></div>`}
{const f=showEds;showEds=function(i){const r=f.apply(this,arguments);try{const x=S.singles[i];if(x&&ui.mod&&ui.mod.t=='html'){ui.mod.h+=crRelBox(x);render()}}catch(e){console.error(e)}return r}}
