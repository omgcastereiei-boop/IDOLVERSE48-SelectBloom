// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Singles that sold 0 CDs
// -------------------------------------------------------------------------------------
//  A pre-order opening is kept as "days after Release Day", so it moves with the release. An opening after Release Day
//  sells nothing until then.
//   · The Sales & Editions card says so and has a button that opens it on Release Day.
//   · A released single whose editions have not opened yet has an "Open now" button.
//   · Once per save: a released single with 0 sales (editions not open yet, or sales data missing) starts selling today.
//     Sales data that is missing or unreadable is also rebuilt on any later day.
// =====================================================================================
const SFX_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const sfxDead=x=>!!x&&!x.ge&&!x.srx&&x.fmt!='digital'&&!!x.mainId&&x.relDay!=null&&x.relDay<=S.day&&!(x.sales>0);
const sfxBad=x=>!x.sale||!Array.isArray(x.sale.eds)||!x.sale.eds.length||x.sale.eds.some(e=>!Number.isFinite(e.F)||e.F<=0||(e.m=='pre'&&!(Number.isFinite(e.P)&&e.P>0)));
function sfxDem(x){if(x.dem>0)return x.dem;if(x.cdd&&x.cdd.units>0)return x.cdd.units;const o=S.songs[x.mainId]||{},L=(o.slots||[]).filter(Boolean);let u=0;try{const D=cddDemand(gsAg(),L,{types:(x.types||[]).length||1,hs:!!x.seHs,center:o.center});u=D&&D.units||0}catch(e){}return Math.max(100,Math.round(u))}
// sales start today, with the planned length
function sfxOpen(x,all){const bad=sfxBad(x);if(!bad&&!(all&&x.sale.eds.some(e=>e.st=='upcoming')))return 0;
 if(bad){const dem=x.dem=sfxDem(x),T=(x.types||[]).length?x.types:[{name:'Type A'}],old=x.sale&&Array.isArray(x.sale.eds)?x.sale.eds:[],eds=old.length?old:T.map(t=>({id:'ed'+(++S.sid),type:t.name,kind:'reg',name:`${t.name} — Regular Edition`,cover:t.name,m:'pre',cap:null,sold:0,fr:0}));
  eds.forEach(e=>{const both=eds.some(z=>z.type==e.type&&z.kind=='lim'),F=Math.max(1,dem/T.length*(both?(e.kind=='lim'?.42:.58):1)),len=e.close-e.open+1,n=len>=1&&len<=SE_MAXPRE?len:30;e.F=Math.round(F);e.sold=+e.sold||0;e.fr=0;if(e.m=='pre'){e.P=Math.round(F*cePre(n,(x.cdd||{}).reach));e.open=S.day;e.close=S.day+n-1;e.st='open'}else{if(!(e.cap>=1))e.cap=Math.max(1000,Math.round(F));e.st='selling'}});
  x.sale={eds,last:null,fc:0}}
 else x.sale.eds.forEach(e=>{if(e.m!='pre'||e.st!='upcoming')return;const n=Math.max(1,e.close-e.open+1);e.open=S.day;e.close=S.day+n-1;e.st='open'});
 x.sales=+x.sales||0;x.rev=+x.rev||0;x.fans=+x.fans||0;x.dsl=x.dsl||{};x.cd=x.cd||{units:0,orders:0,tickets:0};['units','orders','tickets'].forEach(k=>x.cd[k]=+x.cd[k]||0);x.sale.last=null;return seDay(x,S.day)}
function sfxRun(all){const out=[];(S.groups||[]).forEach(g=>gsWith(g.id,()=>(S.singles||[]).forEach(x=>{try{if(!sfxDead(x)||(x.dem==null&&!x.sale)||S.day-x.relDay>200)return;const n=sfxOpen(x,all);if(n>0)out.push([x.title,n])}catch(e){console.error('sale fix',e)}})));return out}
const sfxMsg=L=>SFX_T(`${L.map(z=>`“${z[0]}”`).join(', ')} had not started selling. Sales begin today.`,`${L.map(z=>`“${z[0]}”`).join(', ')} ยังไม่ได้เริ่มขาย เปิดขายให้แล้วตั้งแต่วันนี้`);
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S&&S.groups&&!S.sfx1){S.sfx1=1;const L=sfxRun(1);if(L.length)setTimeout(()=>toast(sfxMsg(L)),1200)}}catch(e){console.error('sale fix',e)}return r}}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{sfxRun(0)}catch(e){console.error('sale fix',e)}return r}}
function sfxNow(gid,rid){gsWith(gid,()=>{const x=(S.singles||[]).find(z=>z.rid==rid);if(x&&x.sale&&x.sale.eds.some(e=>e.st=='upcoming')){sfxOpen(x,1);toast(sfxMsg([[x.title]]))}});ui.mod=null;render()}
{const f=seSaleBox;seSaleBox=function(x){let h=f.apply(this,arguments);try{if(h&&x.sale.eds.some(e=>e.st=='upcoming')&&x.relDay<=S.day)h+=`<div class="row" data-notr><button class="b p" onclick="sfxNow(${gsAg()},'${x.rid}')">${SFX_T('Open the sale now','เปิดขายเลย')}</button><span class="st">${SFX_T('Nothing is sold before the pre-order opens.','ก่อนถึงวันเปิดพรีออเดอร์จะยังขายไม่ได้')}</span></div>`}catch(e){}return h}}
function sfxPlan(){const p=S.pj;if(!p||p.status=='released'||!p.sale)return;p.sale.eds.forEach(e=>{if(e.m=='pre')e.od=0});render()}
{const f=seCardHtml;seCardHtml=function(p){const h=f.apply(this,arguments);try{const L=p&&p.sale&&p.status!='released'?p.sale.eds.filter(e=>e.m=='pre'&&e.od>0):[];if(!h||!L.length)return h;const R=seRel(p);
 return h.replace(/<div class="setype">/,`<div class="c geerr" data-notr><b>${SFX_T('Pre-orders open after Release Day','พรีออเดอร์เปิดหลังวันวางขาย')}</b><p class="st">${L.map(e=>`${esc(p.types[e.ti].name)}: ${mvpJd(R+e.od)}`).join(' · ')}<br>${SFX_T(`Release Day is ${mvpJd(R)}. These editions sell 0 CDs until they open.`,`วันวางขายคือ ${mvpJd(R)} ก่อนถึงวันเปิดจะขายได้ 0 แผ่น`)}</p><button class="b p" onclick="sfxPlan()">${SFX_T('Open on Release Day','เปิดขายตั้งแต่วันวางขาย')}</button></div>$&`)}catch(e){return h}}}
