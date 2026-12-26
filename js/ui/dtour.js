// =====================================================================================
//  DOMESTIC TOUR — multi-city tours built from the existing concerts
// -------------------------------------------------------------------------------------
//  · A tour stop IS a normal concert record (S.cc.list, C.tour = tour id): venue, dates, tickets, setlist, sales,
//    performance, fan response, growth, results and finance all run through the existing Concert System.
//  · The tour adds what a single concert does not have: route and travel between stops, hotels, a tour roster,
//    production level, promotion, regional demand, tour goods, tour totals and a permanent tour record.
//  · Regional data lives in the existing Regional Fanbase Growth records (S.rs.loc[prefecture].g of each group);
//    `aw` (awareness 0–100) and `cc` (past concerts there) are extra fields on the same records.
//  · Money: rental at booking, ticket money per show and other expenses at the end of a stop are booked by the existing
//    concert code. This file books only promotion, tour goods and their sales, each once.
//  · Travel, hotel, promotion and goods prices are in-game estimates, not quotes from real companies.
// =====================================================================================
function dtoS(){if(!S)return null;let X=S.tour;if(!X||typeof X!='object'||Array.isArray(X))X=S.tour={v:1,seq:0,list:[],inv:{}};X.list=Array.isArray(X.list)?X.list:[];X.inv=X.inv&&typeof X.inv=='object'?X.inv:{};X.seq=+X.seq||0;return X}
const dtoGet=id=>(dtoS().list||[]).find(t=>t.id==id)||null,dtoOf=C=>C&&C.tour?dtoGet(C.tour):null;
const dtoGid=T=>grp(T.gid),dtoN=x=>Math.round(x||0).toLocaleString(),dtoCl=(v,a,b)=>Math.max(a,Math.min(b,v));
const dtoStops=T=>(T.stops||[]).map(ccGet).filter(Boolean).sort((a,b)=>a.start-b.start||(a.id<b.id?-1:1));
const dtoAct=T=>dtoStops(T).filter(C=>C.status!='cancel');
// postings that carry their group and project go straight to the financial engine
const dtoIn=(a,l,o)=>finPost({...o,a,l});
function dtoOut(a,l,o){moneyOk();if(a>S.money){toast(CV_T(`Not enough money: need ${yen(a)}, you have ${yen(S.money)}.`,`เงินไม่พอ: ต้องใช้ ${yen(a)} มีอยู่ ${yen(S.money)}`),'err');return false}finPost({...o,a:-a,l});return true}
const DTO_OPEN=['conf','sales','live'];
function dtoTxt(v,n){return String(v||'').replace(/[<>]/g,'').replace(/\s+/g,' ').trim().slice(0,n||60)}

// ---- places and travel ---------------------------------------------------------------------------------------------------
const DTO_LL={Hokkaido:[43.06,141.35],Aomori:[40.82,140.74],Iwate:[39.7,141.15],Miyagi:[38.27,140.87],Akita:[39.72,140.1],Yamagata:[38.24,140.36],Fukushima:[37.75,140.47],Ibaraki:[36.37,140.47],Tochigi:[36.57,139.88],Gunma:[36.39,139.06],Saitama:[35.86,139.65],Chiba:[35.61,140.12],Tokyo:[35.69,139.69],Kanagawa:[35.45,139.64],Niigata:[37.9,139.02],Toyama:[36.7,137.21],Ishikawa:[36.59,136.63],Fukui:[36.07,136.22],Yamanashi:[35.66,138.57],Nagano:[36.65,138.18],Gifu:[35.42,136.76],Shizuoka:[34.98,138.38],Aichi:[35.18,136.91],Mie:[34.73,136.51],Shiga:[35,135.87],Kyoto:[35.02,135.76],Osaka:[34.69,135.52],Hyogo:[34.69,135.18],Nara:[34.69,135.83],Wakayama:[34.23,135.17],Tottori:[35.5,134.24],Shimane:[35.47,133.05],Okayama:[34.66,133.93],Hiroshima:[34.39,132.46],Yamaguchi:[34.19,131.47],Tokushima:[34.07,134.56],Kagawa:[34.34,134.04],Ehime:[33.84,132.77],Kochi:[33.56,133.53],Fukuoka:[33.59,130.4],Saga:[33.25,130.3],Nagasaki:[32.75,129.87],Kumamoto:[32.79,130.74],Oita:[33.24,131.61],Miyazaki:[31.91,131.42],Kagoshima:[31.56,130.56],Okinawa:[26.21,127.68]};
const DTO_HOME='Tokyo',DTO_NEAR=['Tokyo','Kanagawa','Saitama','Chiba'];
const DTO_SHIN=new Set('Aomori Iwate Miyagi Akita Yamagata Fukushima Tochigi Gunma Saitama Tokyo Kanagawa Shizuoka Aichi Gifu Shiga Kyoto Osaka Hyogo Okayama Hiroshima Yamaguchi Fukuoka Saga Kumamoto Kagoshima Niigata Nagano Toyama Ishikawa Fukui'.split(' '));
const DTO_NOAIR=new Set('Saitama Kanagawa Tochigi Gunma Yamanashi Gifu Shiga Nara Kyoto Mie Fukui'.split(' '));
const dtoPid=pref=>String(pref||'').toLowerCase();
function dtoKm(a,b){if(a==b)return 12;const A=DTO_LL[a],B=DTO_LL[b];if(!A||!B)return 300;const r=Math.PI/180,h=Math.sin((B[0]-A[0])*r/2)**2+Math.cos(A[0]*r)*Math.cos(B[0]*r)*Math.sin((B[1]-A[1])*r/2)**2;return Math.round(12742*Math.asin(Math.sqrt(h))*1.22)}
const DTO_MODE={fly:['Domestic flight','เครื่องบินในประเทศ'],shin:['Shinkansen','ชินคันเซ็น'],lim:['Limited express','รถไฟด่วนพิเศษ'],train:['Local trains','รถไฟธรรมดา'],bus:['Tour bus','รถบัสทัวร์'],van:['Private cars','รถส่วนตัว / รถตู้']};
const dtoModeN=k=>DTO_MODE[k]?CV_T(DTO_MODE[k][0],DTO_MODE[k][1]):'';
// every way to travel between two prefectures: hours door to door, cost for n people
function dtoModes(a,b,n){const km=dtoKm(a,b),sea=a!=b&&(a=='Okinawa'||b=='Okinawa'),hok=a!=b&&(a=='Hokkaido'||b=='Hokkaido'),out=[],add=(k,h,c)=>out.push({k,h:Math.round(h*10)/10,c:Math.round(c/100)*100});
 if(a!=b&&(km>=330||sea))add('fly',km/720+3.4+(DTO_NOAIR.has(a)?1.2:0)+(DTO_NOAIR.has(b)?1.2:0),n*(12000+km*14));
 if(sea)return{km,L:out};
 if(a!=b&&DTO_SHIN.has(a)&&DTO_SHIN.has(b)&&km>=70)add('shin',km/205+1.1,n*(2600+km*22));
 if(a!=b&&km>=45&&km<=900)add('lim',km/88+.9+(hok?1:0),n*(1300+km*18));
 add('train',km/48+.6,n*(200+km*11));
 if(!hok){add('bus',km/66+.6,Math.ceil(n/40)*(95000+km*330));add('van',km/74+.4,Math.ceil(n/7)*(32000+km*70))}
 return{km,L:out}}
// days the equipment trucks need on the road after the night of the last show
function dtoTruckDays(a,b){if(a==b)return 0;if(a=='Okinawa'||b=='Okinawa')return 3;const km=dtoKm(a,b),h=a=='Hokkaido'||b=='Hokkaido';return(km>1500?2:km>560?1:0)+(h?1:0)}
const DTO_TRUCK={lh:1,hall:2,lhall:4,arena:10,stad:20,dome:24};
const DTO_PROD={basic:['Basic','พื้นฐาน',.7,-14,.96,0],std:['Standard','มาตรฐาน',1,0,1,0],prem:['Premium','พรีเมียม',1.5,14,1.05,0],large:['Large-Scale Production','โปรดักชันขนาดใหญ่',2.3,26,1.1,8000]}; // cost ×, stage impression, demand ×, min capacity
const DTO_HOTEL={eco:['Business hotel','โรงแรมธุรกิจ',7500,-2],std:['Standard hotel','โรงแรมมาตรฐาน',13000,1],prem:['High-class hotel','โรงแรมชั้นดี',26000,5]}; // yen / person / night, nightly recovery
const DTO_MEAL=4500,DTO_LOCAL=1500;
const dtoMgmt=n=>3+Math.ceil(n/8);
const dtoProdOf=C=>{const T=dtoOf(C);return DTO_PROD[C.tp]?C.tp:T&&DTO_PROD[T.prod]?T.prod:'std'};
// the route: one leg to each active stop. A longer gap means everybody goes home in between.
const DTO_GAP=4;
function dtoLegs(T,over){let L=dtoAct(T);if(over){L=L.filter(c=>c.id!=over.id).concat(over).sort((a,b)=>a.start-b.start)}L=L.filter(c=>ccV(c.vid));
 return L.map((C,i)=>{const V=ccV(C.vid),pv=L[i-1],nx=L[i+1],Sd=ccSched(C),ps=pv&&ccSched(pv),back=pv&&Sd.prepFrom-ps.last>DTO_GAP,from=pv&&!back?ccV(pv.vid).pref:DTO_HOME,to=V.pref;
  const mem=Math.max(1,C.parts.length),crew=Math.round(CC_CREW[V.cat]*.45),mg=dtoMgmt(mem),n=mem+mg+crew,M=dtoModes(from,to,n),free=pv&&!back?Sd.first-ps.last-1:9,avail=Math.max(0,free)*11;
  M.L.forEach(m=>{m.ok=m.h<=avail&&!(m.k=='train'&&m.h>9)&&!(m.k=='lim'&&m.h>11)&&!((m.k=='bus'||m.k=='van')&&m.h>15);m.why=m.ok?'':m.h>avail?CV_T('No time before the show','ไม่ทันก่อนวันแสดง'):CV_T('Too long for one trip','นานเกินไปสำหรับการเดินทางครั้งเดียว');m.sc=m.c+mem*m.h*m.h*900+n*m.h*900});
  const can=M.L.filter(m=>m.ok).sort((x,y)=>x.sc-y.sc),rec=can[0]||null,pick=M.L.find(m=>m.k==C.tm&&m.ok)||rec,td=pv?dtoTruckDays(ccV(pv.vid).pref,to):0,need=pv?ps.last+td+1:null;
  // the way home: after the last stop, or before a long break
  const nd=nx&&ccSched(nx).prepFrom-Sd.last<=DTO_GAP,H=!nd?dtoModes(to,DTO_HOME,n):null,hm=H?H.L.filter(m=>!((m.k=='train'&&m.h>9)||(m.k=='lim'&&m.h>11)||(m.k=='bus'||m.k=='van')&&m.h>15)).sort((x,y)=>x.c+n*x.h*x.h*400-(y.c+n*y.h*y.h*400))[0]:null;
  const gapN=pv&&!back?Math.max(0,Sd.first-1-ps.last):0,home=DTO_NEAR.includes(to),nights=home&&(!pv||back||DTO_NEAR.includes(from))?0:Sd.span+Math.max(1,Math.min(6,gapN||1));
  return{C,V,from,to,km:M.km,modes:M.L,rec,pick,mem,crew,mg,n,td,need,gap:pv&&!back?Sd.prepFrom-ps.last-1:null,free:pv?Sd.first-ps.last-1:null,ok:!pv||back||(Sd.prepFrom>=need&&!!pick),home:hm?{...hm,km:H.km}:null,nights,back,ps}})}
const dtoLeg=(T,C)=>dtoLegs(T,C).find(l=>l.C===C||l.C.id==C.id)||null;
function dtoLogi(T,C){const L=dtoLeg(T,C);if(!L)return null;const V=L.V,hb=dtoKm(L.to,DTO_HOME),trk=Math.max(1,Math.round(DTO_TRUCK[V.cat]*Math.sqrt(DTO_PROD[dtoProdOf(C)][2]))),tk=(a,b,km)=>trk*(48000+km*190+(a!=b&&[a,b].some(z=>z=='Hokkaido'||z=='Okinawa')?130000:0));
 const share=k=>k/L.n,mv=(L.pick?L.pick.c:0)+(L.home?L.home.c:0),ht=DTO_HOTEL[T.hotel]||DTO_HOTEL.std,Sd=ccSched(C),days=Math.max(L.nights,Sd.span);
 return{L,mtr:Math.round(mv*share(L.mem)),gtr:Math.round(mv*share(L.mg)),str:Math.round(mv*share(L.crew)),eq:Math.round(tk(L.from,L.to,L.km)+(L.home?tk(L.to,DTO_HOME,hb):0)),loc:Math.round((L.mem+L.mg)*DTO_LOCAL*days),mh:Math.round(L.mem*ht[2]*L.nights),gh:Math.round(L.mg*Math.min(ht[2],13000)*L.nights),sh:Math.round(L.crew*7500*L.nights),meal:Math.round(L.n*DTO_MEAL*days)}}
// stop costs: the concert's own calculation with the tour's travel, hotels, production level and base publicity
{const f=ccCost;ccCost=function(C){const K=f.apply(this,arguments);try{const T=K&&dtoOf(C);if(!T)return K;const Z=dtoLogi(T,C),G=K.G,P=DTO_PROD[dtoProdOf(C)];if(!Z)return K;const sum=g=>g.a=g.rows.reduce((a,r)=>a+r.a,0);
  G.prod.rows.forEach(r=>r.a=Math.round(r.a*P[2]));sum(G.prod);G.prod.n='Stage Production';
  G.tr={n:'Transportation',rows:[{k:'mtr',n:'Members: '+(Z.L.pick?DTO_MODE[Z.L.pick.k][0]:'no route'),a:Z.mtr},{k:'gtr',n:'Managers and staff travelling with the members',a:Z.gtr},{k:'str',n:'Production crew',a:Z.str},{k:'etr',n:'Equipment trucks',a:Z.eq},{k:'ltr',n:'Local transportation',a:Z.loc}]};sum(G.tr);
  G.acc={n:'Accommodation and meals',rows:[{k:'macc',n:`Member hotel (${Z.L.nights} nights)`,a:Z.mh},{k:'gacc',n:'Manager hotel',a:Z.gh},{k:'sacc',n:'Crew hotel',a:Z.sh},{k:'meal',n:'Meals',a:Z.meal}]};sum(G.acc);
  G.mkt.rows=[{k:'base',n:'Basic concert notices (campaigns are booked separately)',a:Math.round(G.mkt.a*.2)}];sum(G.mkt);
  let sub=0;['venue','prod','ops','tr','acc','mkt'].forEach(k=>sub+=G[k].a);const nm=Math.max(1,C.parts.length);G.misc.rows[0].a=Math.round((sub-K.rent.total)*.03);sum(G.misc);K.total=sub+G.misc.a;K.tour=Z;K.nm=nm}catch(e){console.error('tour cost',e)}return K}}

// ---- regional records and demand -------------------------------------------------------------------------------------------
function dtoReg(gid,pref){const id=dtoPid(pref);let R=gsCtx(gid,'rs');if(!R||!R.loc){try{gsWith(gid,()=>{if(!S.rs||!S.rs.loc)rsMigrate()})}catch(e){}R=gsCtx(gid,'rs')}const l=R&&R.loc&&R.loc[id];if(!l)return{g:1,aw:3,cc:[]};if(!Number.isFinite(l.aw))l.aw=Math.round(dtoCl(l.g*1.1,2,45)*10)/10;if(!Array.isArray(l.cc))l.cc=[];return l}
const dtoTier=pref=>((RSL[dtoPid(pref)]||{}).tier)||1;
// how this city answers this group on that date (× the concert's own fan demand)
function dtoFac(C,T){T=T||dtoOf(C);const V=ccV(C.vid);if(!V)return{f:1,rows:[]};const R=dtoReg(C.host,V.pref),t=dtoTier(V.pref),rows=[],m=(k,en,th,v)=>{rows.push({k,n:CV_T(en,th),v});return v};let f=1;
 f*=m('pop','Regional popularity','ความนิยมในพื้นที่',.62+.98*Math.sqrt(dtoCl(R.g,0,100)/100));
 f*=m('aw','Awareness','การรับรู้ในพื้นที่',.86+.4*dtoCl(R.aw,0,100)/100);
 const past=R.cc.slice(-3),q=past.length?avg(past.map(z=>z.q)):null;f*=m('past','Previous concerts here','คอนเสิร์ตที่ผ่านมาในพื้นที่',q==null?1:dtoCl(.8+.42*q,.8,1.18));
 const km=dtoKm(DTO_HOME,V.pref);f*=m('dist','Distance from the home market','ระยะห่างจากตลาดหลัก',1-Math.min(.14,km/9000)*(1-Math.min(1,R.g/60)));
 f*=m('int','General interest and spending power','ความสนใจทั่วไปและกำลังซื้อ',[0,.93,1,1.06][t]);
 // other shows close by in time and place share the same audience
 let near=0;ccS().list.forEach(c=>{if(c.id==C.id||c.host!=C.host||c.status=='cancel'||(c.status=='plan'&&c.tour!=C.tour))return;const v=ccV(c.vid);if(!v)return;const dd=Math.abs(c.start-C.start);if(dd>120)return;near+=Math.exp(-dtoKm(v.pref,V.pref)/230)*(1-dd/160)*Math.min(1.6,.6+.4*c.pf.length)});
 const n=T?dtoAct(T).length:1;f*=m('near','Other shows nearby (shared audience)','รอบอื่นใกล้เคียง (แบ่งผู้ชมกัน)',Math.max(.3,1/(1+.38*near)/(1+.018*Math.max(0,n-1))));
 let pr=C.tpb||0;if(T&&['plan','conf'].includes(C.status))(T.promo||[]).forEach(p=>{if(!p.done&&dtoHits(T,p,C))pr+=dtoPromoB(T,p,C)*(1-(p.dn||0)/dtoPK(p)[3])*.9});
 f*=m('promo','Promotion','การโปรโมต',1+Math.min(.42,pr));f*=m('prod','Production level','ระดับโปรดักชัน',DTO_PROD[dtoProdOf(C)][4]);
 return{f:dtoCl(f,.15,1.7),rows,R}}
{const f=cvKey;cvKey=function(C){const k=f.apply(this,arguments);if(!k||!C||!C.tour)return k;try{return k+'#t'+dtoFac(C).f.toFixed(4)}catch(e){return k}}}
{const f=cvEvent;cvEvent=function(C){if(!C||!C.tour||!ccV(C.vid))return f.apply(this,arguments);const p=ccV(C.vid).pref,a=CC_ACC[p];try{const x=dtoFac(C).f;CC_ACC[p]=Math.min(1.25,(a||.75)*x);return f.apply(this,arguments)}finally{if(a==null)delete CC_ACC[p];else CC_ACC[p]=a}}}
// tour tickets: only the categories the room really has (standing room = standing tickets only)
{const f=ccTiers;ccTiers=function(C){const L=f.apply(this,arguments);if(!C||!C.tour)return L;const V=ccV(C.vid);if(!V)return L;if(C.vcfg=='stand')return['ga'];if(C.vcfg=='mix')return L.filter(k=>k!='vip');return L.filter(k=>k!='vip'&&(k!='ga'||['arena','stad','dome'].includes(V.cat)))}}
const dtoTixN=(C,k)=>k=='ga'?(C.vcfg=='seat'?CV_T('General Admission','บัตรทั่วไป'):CV_T('Standing Ticket','บัตรยืน')):k=='rs'?CV_T('Reserved Seat','บัตรระบุที่นั่ง'):k=='pr'?CV_T('Premium Seat','บัตรพรีเมียม'):k=='og'||k=='op'?CV_T(CC_OTIX[k],k=='og'?'ออนไลน์ทั่วไป':'ออนไลน์พรีเมียม'):CC_TIX[k]||k;
// production level changes how the stage is received (not the members' skill)
{const f=ccResponse;ccResponse=function(C){const T=dtoOf(C),V=T&&ccV(C.vid);if(!V)return f.apply(this,arguments);const p=V.prest;try{V.prest=p+DTO_PROD[dtoProdOf(C)][3];return f.apply(this,arguments)}finally{V.prest=p}}}

// ---- checks -------------------------------------------------------------------------------------------------------------------
const dtoRange=C=>{const d=ccSched(C);return[d.prepFrom,d.last]};
// another booking of the same hall on overlapping days (setup days included)
function dtoClash(C){if(!C.vid)return null;const[a,b]=dtoRange(C);return ccS().list.find(c=>c!==C&&c.id!=C.id&&c.vid==C.vid&&(DTO_OPEN.includes(c.status)||(c.status=='plan'&&c.tour&&c.tour==C.tour))&&(()=>{const[x,y]=dtoRange(c);return x<=b&&y>=a})())||null}
function dtoOver(C){const a=C.start,b=C.start+ccSpan(C)-1;return ccS().list.find(c=>c!==C&&c.id!=C.id&&c.host==C.host&&c.vid&&(DTO_OPEN.includes(c.status)||(c.status=='plan'&&c.tour&&c.tour==C.tour))&&c.start<=b&&c.start+ccSpan(c)-1>=a)||null}
{const f=ccErrs;ccErrs=function(C){const E=f.apply(this,arguments);try{if(!C||cvSpecial(C)||C.status!='plan')return E;const x=C.vid&&dtoClash(C);if(x)E.push(CV_T(`${ccV(C.vid).n} is already booked for “${x.name}” (${jd(dtoRange(x)[0])} – ${jd(dtoRange(x)[1])}, setup included).`,`${ccV(C.vid).n} ถูกจองแล้วสำหรับ “${x.name}” (${jd(dtoRange(x)[0])} – ${jd(dtoRange(x)[1])} รวมวันเตรียมงาน)`));
  const T=dtoOf(C);if(!T)return E;dtoStopErr(T,C).forEach(e=>E.push(e))}catch(e){console.error(e)}return[...new Set(E)]}}
const dtoOneADay=v=>!!v&&(v.cat=='dome'||v.cat=='stad'||ccCapOf(v)>=20000);
function dtoStopErr(T,C){const E=[],V=ccV(C.vid);if(C.start<S.day+CC_LEAD)E.push(CV_T(`The first show must be at least ${CC_LEAD} days ahead (${jd(S.day+CC_LEAD)} or later).`,`รอบแรกต้องล่วงหน้าอย่างน้อย ${CC_LEAD} วัน (ตั้งแต่ ${jd(S.day+CC_LEAD)})`));
 const last=C.start+ccSpan(C)-1;if(C.start<T.start||last>T.end)E.push(CV_T(`Outside the tour period (${jd(T.start)} – ${jd(T.end)}).`,`อยู่นอกช่วงเวลาทัวร์ (${jd(T.start)} – ${jd(T.end)})`));
 const o=dtoOver(C);if(o)E.push(CV_T(`Same group, same days as “${o.name}”.`,`วงเดียวกันมีงาน “${o.name}” ในวันเดียวกัน`));
 if(!V)return E;if(dtoOneADay(V)&&ccDays(C).some(d=>C.pf.filter(p=>p.d==d).length>1))E.push(CV_T('This venue takes one show a day (setup and audience exit take too long).','สถานที่นี้จัดได้วันละรอบ (เวลาเตรียมงานและปล่อยผู้ชมไม่พอ)'));
 if(dtoProdOf(C)=='large'&&ccCap(C)<DTO_PROD.large[5])E.push(CV_T(`Large-Scale Production needs a venue of ${dtoN(DTO_PROD.large[5])} or more.`,`โปรดักชันขนาดใหญ่ต้องใช้สถานที่ความจุ ${dtoN(DTO_PROD.large[5])} ขึ้นไป`));
 const L=dtoLeg(T,C);if(L&&L.need!=null&&ccSched(C).prepFrom<L.need)E.push(CV_T(`Not enough time after ${L.from}: the equipment arrives ${jd(L.need)}, but setup starts ${jd(ccSched(C).prepFrom)}. Earliest first show: ${jd(L.need+ccPrepN(C))}.`,`เวลาหลังรอบ ${L.from} ไม่พอ อุปกรณ์มาถึง ${jd(L.need)} แต่ต้องเริ่มเตรียมงาน ${jd(ccSched(C).prepFrom)} วันแสดงแรกที่เร็วที่สุดคือ ${jd(L.need+ccPrepN(C))}`));else if(L&&!L.pick)E.push(CV_T(`Nobody can travel from ${L.from} to ${L.to} in time.`,`เดินทางจาก ${L.from} ไป ${L.to} ไม่ทัน`));
 return E}
// advice, never blocking
function dtoWarn(T,C){const W=[],L=dtoLeg(T,C);if(!L)return W;if(L.pick&&L.pick.h>=6)W.push(CV_T(`${L.pick.h} hours of travel from ${L.from}. Members will arrive tired.`,`เดินทางจาก ${L.from} ${L.pick.h} ชั่วโมง เมมเบอร์จะมาถึงแบบเหนื่อย`));if(L.free!=null&&L.free<=ccPrepN(C)&&!L.back)W.push(CV_T('No rest day between this stop and the previous one.','ไม่มีวันพักระหว่างรอบก่อนหน้ากับรอบนี้'));
 const k=dtoDense(T,C);if(k>=4)W.push(CV_T(`${k} shows within 7 days. Expect Energy and Physical Health to drop.`,`${k} รอบใน 7 วัน พลังงานและสุขภาพกายจะลดลงมาก`));
 const cf=ccConf(C).length;if(cf)W.push(CV_T(`${cf} member schedule conflict(s) on show days.`,`มีตารางงานเมมเบอร์ชนกัน ${cf} รายการในวันแสดง`));try{const F=dtoFc(C);if(F.dem<F.cap*.35)W.push(CV_T(`Expected attendance about ${dtoN(F.att)} of ${dtoN(F.cap)}. Consider a smaller venue.`,`คาดว่าผู้ชมราว ${dtoN(F.att)} จาก ${dtoN(F.cap)} ที่นั่ง ลองสถานที่เล็กกว่านี้`))}catch(e){}return W}
function dtoDense(T,C){const D=[];dtoAct(T).forEach(c=>c.pf.forEach(p=>D.push(ccPfDay(c,p))));const e=C.start+ccSpan(C)-1;return D.filter(d=>d<=e&&d>e-7).length}
function dtoFc(C){let att=0,rev=0,cap=0,dem=0,on=0;C.pf.forEach(p=>{ccTixDef(C,p);const F=ccForecast(C,p);att+=F.buyers;rev+=F.rev;on+=F.obuy;cap+=F.avail;dem+=Object.values(F.phys).reduce((a,x)=>a+x.dem,0)});return{att,rev,cap,dem,on}}
// booking status of a stop
function dtoBk(T,C){if(C.status=='cancel')return'x';if(C.status!='plan')return'ok';if(!C.vid)return'none';const v=ccV(C.vid);if(!v||jvBlock(C,v)||dtoClash(C)||cvTier(v)>cvVP(C.host).t)return'no';return ccErrs(C).length?'av':'pend'}
const DTO_BK={none:['No venue','ยังไม่เลือกสถานที่'],av:['Available','ว่าง'],pend:['Pending Confirmation','รอยืนยันการจอง'],ok:['Confirmed','ยืนยันแล้ว'],no:['Unavailable','จองไม่ได้'],x:['Cancelled','ยกเลิก']};
const DTO_ST={plan:['Planning','วางแผน'],book:['Booking','กำลังจอง'],conf:['Confirmed','ยืนยันแล้ว'],up:['Upcoming','ใกล้เริ่ม'],live:['Ongoing','กำลังทัวร์'],done:['Completed','จบแล้ว'],cancel:['Cancelled','ยกเลิก']};
function dtoStatus(T){if(T.rec)return T.rec.st;const L=dtoAct(T);if(T.cx||(!L.length&&T.stops.length&&dtoStops(T).length))return'cancel';if(!L.length)return'plan';const dn=L.filter(c=>c.status=='done').length;if(dn==L.length)return'done';if(dn||L.some(c=>c.status=='live'))return'live';if(L.every(c=>c.status!='plan'))return L[0].start-S.day<=30||L.some(c=>c.status=='sales')?'up':'conf';return L.some(c=>c.status!='plan')||L.every(c=>c.vid)?'book':'plan'}

// ---- create and edit -------------------------------------------------------------------------------------------------------------
const dtoGroups=()=>S.groups.filter(g=>!g.dis&&!g.ext&&g.type!='unit'&&g.type!='solo'&&S.members.some(m=>gsGid(m)==g.id&&isPlay(m)));
const dtoCan=m=>!!m&&m.status!='graduated'&&!wlAway(m);
const dtoPool=gid=>S.members.filter(m=>gsGid(m)==gid&&isPlay(m)&&dtoCan(m));
const dtoTrainees=gid=>S.members.filter(m=>gsGid(m)==gid&&m.status=='trainee'&&dtoCan(m));
function dtoCreate(o){const g=grp(+o.gid),nm=dtoTxt(o.name);if(!g||!dtoGroups().includes(g))return toast(CV_T('Choose an active group with members.','เลือกวงที่ยังทำกิจกรรมและมีเมมเบอร์'),'err'),null;if(!nm)return toast(CV_T('Enter the tour name.','กรอกชื่อทัวร์'),'err'),null;
 if(!(o.start>=S.day+CC_LEAD))return toast(CV_T(`The tour can start on ${jd(S.day+CC_LEAD)} at the earliest.`,`ทัวร์เริ่มได้เร็วที่สุดวันที่ ${jd(S.day+CC_LEAD)}`),'err'),null;if(!(o.end>=o.start))return toast(CV_T('The end date must be after the start date.','วันจบต้องอยู่หลังวันเริ่ม'),'err'),null;
 const X=dtoS(),T={id:'dt'+(++X.seq),name:nm,gid:g.id,gname:g.name,start:+o.start,end:+o.end,parts:dtoPool(g.id).map(m=>m.id),stops:[],prod:'std',hotel:'std',lead:45,pm:1,promo:[],goods:{},ord:[],hist:{},paid:{promo:0,goods:0},created:S.day,log:[]};X.list.push(T);dtoLog(T,CV_T('Tour created.','สร้างทัวร์'));return T}
function dtoLog(T,t){T.log.unshift({d:S.day,t});if(T.log.length>80)T.log.length=80}
function dtoNames(T){const n={};dtoStops(T).forEach(C=>{const v=ccV(C.vid),c=v?v.city:CV_T('new stop','รอบใหม่');n[c]=(n[c]||0)+1;if(C.status=='plan')C.name=`${T.name} — ${c}${n[c]>1?' '+n[c]:''}`})}
function dtoAddStop(T,start){if(dtoStops(T).length>=30)return toast(CV_T('A tour has at most 30 stops.','หนึ่งทัวร์มีได้สูงสุด 30 จุด'),'err'),null;const X=ccS(),id='cc'+(++X.seq),L=dtoAct(T),pv=L[L.length-1];
 const C={id,name:T.name,type:'reg',host:T.gid,anni:null,grad:[],vid:null,vcfg:'seat',start:start!=null?start:Math.max(S.day+CC_LEAD,pv?ccSched(pv).last+4:T.start),pf:[],parts:T.parts.slice(),sets:{},snap:{},status:'plan',created:S.day,log:[],tour:T.id};
 const src=L.find(c=>Object.values(c.sets).some(s=>s.items.length));if(src)C.sets=JSON.parse(JSON.stringify(src.sets));C.pf.push(ccPfNew(C,0,'e'));ccSnap(C);X.list.push(C);T.stops.push(id);dtoNames(T);return C}
function dtoDrop(T,C){if(C.status!='plan')return;ccS().list=ccS().list.filter(c=>c!==C);T.stops=T.stops.filter(x=>x!=C.id);dtoNames(T)}
function dtoVenue(C,vid){const T=dtoOf(C),v=ccV(vid);if(!T||C.status!='plan'||!v)return false;if(cvTier(v)>cvVP(C.host).t||jvBlock(C,v))return false;C.vid=vid;if(!v.cap[C.vcfg]&&!(C.vcfg=='mix'&&v.cap.seat&&v.cap.stand))C.vcfg=v.cap.seat?'seat':'stand';C.tm=null;dtoTixDef(T,C);dtoNames(T);return true}
function dtoTixDef(T,C){C.pf.forEach(p=>{const on=p.on;ccTixDef(C,p,1);if(on)p.on=on;Object.values(p.tix).forEach(t=>t.price=Math.max(1000,Math.round(t.price*(T.pm||1)/500)*500))})}
// best-fitting hall of a prefecture that can really be booked on the stop's dates
function dtoFit(C,pref){const L=CC_V.filter(v=>v.pref==pref&&cvTier(v)<=cvVP(C.host).t&&ccCapOf(v)>0&&!jvBlock(C,v)&&!dtoClash({...C,vid:v.id}));let best=null,bs=1e9;L.forEach(v=>{try{const E=ccVenueEst(C,v),r=E.dem/Math.max(1,E.cap);if(!E.cap)return;const s=Math.abs(Math.log(Math.max(.02,r)/1.08))+(v.src=='quo'?0:-.02);if(s<bs){bs=s;best=v}}catch(e){}});return best}
// place every plan stop one after another: truck time, setup, wanted rest days, weekends preferred
function dtoAuto(T){const L=dtoAct(T);let pv=null,miss=0;L.forEach(C=>{if(C.status!='plan'){pv=C;return}let d=Math.max(T.start,S.day+CC_LEAD);const n=ccPrepN(C),vp=C.vid?ccV(C.vid).pref:null;if(pv){const a=ccSched(pv),td=vp&&pv.vid?dtoTruckDays(ccV(pv.vid).pref,vp):0;d=Math.max(d,a.last+td+n+1+(T.rest==null?1:T.rest))}
  let pick=d;for(let i=0;i<6;i++)if(ccWE(d+i)){pick=d+i;break}C.start=pick;for(let i=0;i<40&&(dtoClash(C)||dtoOver(C)||(C.vid&&jvBlock(C,ccV(C.vid))));i++)C.start++;pv=C});
 const e=dtoAct(T).reduce((a,C)=>Math.max(a,C.start+ccSpan(C)-1),0);if(e>T.end)miss=e;T.stops.sort((a,b)=>((ccGet(a)||{}).start||0)-((ccGet(b)||{}).start||0));L.forEach(C=>{if(C.status=='plan'&&C.vid)dtoTixDef(T,C)});dtoNames(T);return miss}
// roster: one list for the tour, copied to every stop that is still being planned
function dtoRoster(T,ids){T.parts=[...new Set(ids)].filter(id=>{const m=get(id);return m&&dtoCan(m)&&gsGid(m)==T.gid});dtoStops(T).forEach(C=>{if(C.status!='plan')return;C.parts.filter(id=>!T.parts.includes(id)).forEach(id=>ccDropMember(C,id));C.parts=T.parts.slice();ccSnap(C);try{ccRefill(C)}catch(e){}})}
// a setlist from the group's own released songs; empty positions are filled so every member performs
function dtoSetAuto(T){const all=ccSongsAll().filter(x=>x.gid==T.gid);if(!all.length)return toast(CV_T('This group has no released song yet.','วงนี้ยังไม่มีเพลงที่ปล่อยแล้ว'),'err'),false;const plan=dtoStops(T).filter(c=>c.status=='plan');if(!plan.length)return false;
 const L=all.map(x=>[ccSongPop(x.gid,x.o.id)+Math.random()*8,x]).sort((a,b)=>b[0]-a[0]).slice(0,16).map(z=>z[1]),hit=L.shift();for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}L.push(hit);
 plan.forEach(C=>{const items=[];const seen=new Set();L.forEach((x,i)=>{const X0=coItem(C,x.gid,x.o),pos=X0.pos,orig=X0.orig,used=new Set(pos.map(z=>z.m).filter(z=>z!=null)),q=C.parts.filter(id=>!used.has(id)).sort((a,b)=>(seen.has(a)?1:0)-(seen.has(b)?1:0));if(!pos.length)q.splice(0,Math.min(16,q.length)).forEach((m,k)=>pos.push({m,r:k>7?1:0,c:k==0,o:null,why:''}));pos.forEach(z=>{if(z.m==null&&q.length){z.m=q.shift();z.f=1}});pos.forEach(z=>z.m!=null&&seen.add(z.m));items.push({id:ccIid(),k:'song',gid:x.gid,song:x.o.id,title:x.o.title,pos,orig,...(X0.thsid?{thsid:X0.thsid}:{}),cz:{mode:'orig'}});if(i==0||(i%5==4&&i<L.length-2))items.push({id:ccIid(),k:'mc',name:'MC '+(items.filter(z=>z.k=='mc').length+1),all:true,mem:[]})});
  const id='s1_'+Date.now().toString(36).slice(-4);C.sets={[id]:{id,name:CV_T('Tour setlist','เซ็ตลิสต์ทัวร์'),items}};C.pf.forEach(p=>p.set=id)});return true}
function dtoSetCopy(T,C){dtoStops(T).forEach(c=>{if(c===C||c.status!='plan')return;const old=c.pf.map(p=>p.set);c.sets=JSON.parse(JSON.stringify(C.sets));const k=Object.keys(c.sets)[0];c.pf.forEach((p,i)=>p.set=c.sets[old[i]]?old[i]:c.sets[(C.pf[i]||C.pf[0]).set]?(C.pf[i]||C.pf[0]).set:k)})}
// run an existing action that normally asks first (the tour asked once for everything)
function dtoQuiet(fn){const a=ask,t=toast,r=render;let err=null;ask=(m,cb)=>cb();toast=(m,k)=>{if(k=='err')err=m};render=()=>{};try{fn()}finally{ask=a;toast=t;render=r}return err}
function dtoBook(T,L){const bad=[];let n=0;const cc=ui.cc,op=ui.ccopen,tab=ui.cct;L.forEach(C=>{const E=ccErrs(C);if(E.length)return bad.push([C,E[0]]);const e=dtoQuiet(()=>{ui.cc=C.id;ui.ccopen=Math.max(S.day+1,C.start-(T.lead||45));ccConfirm()});if(C.status=='plan')bad.push([C,e||'']);else{n++;dtoLog(T,CV_T(`Booked ${ccV(C.vid).n} for ${jd(C.start)} (${yen(C.paid.venue)}).`,`จอง ${ccV(C.vid).n} วันที่ ${jd(C.start)} (${yen(C.paid.venue)})`))}});ui.cc=cc;ui.ccopen=op;ui.cct=tab;dtoReEst(T);return{n,bad}}
// after a change in the route, the travel estimate of booked stops is recalculated (rental already paid stays)
function dtoReEst(T){dtoStops(T).forEach(C=>{if(!['conf','sales'].includes(C.status)||!C.est)return;try{const K=ccCost(C),v=C.est.G.venue;C.est.G=JSON.parse(JSON.stringify(K.G));C.est.G.venue=v;C.est.total=Object.values(C.est.G).reduce((a,g)=>a+g.a,0)}catch(e){console.error(e)}})}
function dtoCancelStop(T,C){dtoQuiet(()=>ccCancel(C.id));if(C.status=='cancel')dtoLog(T,CV_T(`Cancelled ${ccV(C.vid)?ccV(C.vid).n:''} (${jd(C.start)}). Refund ${yen((C.fin||{}).refund||0)}.`,`ยกเลิก ${ccV(C.vid)?ccV(C.vid).n:''} (${jd(C.start)}) ได้เงินคืน ${yen((C.fin||{}).refund||0)}`));T.stops=T.stops.filter(x=>ccGet(x));dtoReEst(T)}
const dtoRefund=C=>C.status=='plan'?0:Math.round(((C.paid||{}).venue||0)*(ccSched(C).prepFrom-S.day>=30?.5:0));
{const f=ccCancel;ccCancel=function(id){const C=ccGet(id),T=dtoOf(C);const r=f.apply(this,arguments);if(T&&ui.mod&&ui.mod.t=='cf'){const g=ui.mod.fn;ui.mod.fn=()=>{g();T.stops=T.stops.filter(x=>ccGet(x));dtoReEst(T);render()}}return r}}

// ---- promotion ---------------------------------------------------------------------------------------------------------------------
// [en, th, cost, days, awareness, demand, local?, members needed]
const DTO_PR={web:['Website announcement','ประกาศบนเว็บไซต์',100000,14,2,.01,0],sns:['Social media campaign','แคมเปญโซเชียลมีเดีย',600000,21,5,.03,0],mag:['Magazine feature','ลงนิตยสาร',1500000,30,4,.025,0],tv:['Local television','โทรทัศน์ท้องถิ่น',4000000,7,14,.075,1],radio:['Local radio','วิทยุท้องถิ่น',900000,14,6,.03,1],paper:['Local newspaper advertisement','โฆษณาหนังสือพิมพ์ท้องถิ่น',700000,7,6,.024,1],stn:['Train station advertisement','โฆษณาในสถานีรถไฟ',2500000,14,10,.05,1],fly:['Posters and flyers','โปสเตอร์และใบปลิว',300000,14,4,.018,1],press:['Local media partnership','ความร่วมมือกับสื่อท้องถิ่น',1200000,10,8,.04,1],appear:['Member promotional appearance','เมมเบอร์ไปโปรโมตในพื้นที่',500000,3,9,.05,1,1]};
const dtoPK=p=>DTO_PR[p.k];
const dtoHits=(T,p,C)=>C.status!='cancel'&&C.status!='done'&&(!p.pref||(ccV(C.vid)||{}).pref==p.pref);
const dtoPop=T=>{const M=T.parts.map(get).filter(Boolean).sort((a,b)=>b.pop-a.pop).slice(0,7);return M.length?avg(M.map(m=>m.pop)):30};
// demand effect for one stop: popular groups get more from the same money; a repeated campaign gives half each time
function dtoPromoB(T,p,C){const P=dtoPK(p),V=ccV(C.vid);if(!V)return 0;return P[5]*(.55+dtoPop(T)/110)*(P[6]?[0,1.12,1,.9][dtoTier(V.pref)]:1)*(p.rep?Math.pow(.5,p.rep):1)*(p.lk||1)}
function dtoPromoAdd(T,k,pref,day){const P=DTO_PR[k];if(!P)return false;if(P[6]&&!pref)return toast(CV_T('Choose a city for this campaign.','เลือกเมืองสำหรับแคมเปญนี้'),'err'),false;pref=P[6]?pref:null;const S0=dtoAct(T).filter(C=>C.status!='done'&&(!pref||(ccV(C.vid)||{}).pref==pref));if(!S0.length)return toast(CV_T('There is no upcoming stop for this campaign.','ไม่มีรอบที่กำลังจะมาถึงสำหรับแคมเปญนี้'),'err'),false;
 const last=Math.max(...S0.map(C=>C.start)),d=Math.max(S.day+1,+day||S.day+1);if(d>=last)return toast(CV_T('The campaign must start before the show.','แคมเปญต้องเริ่มก่อนวันแสดง'),'err'),false;
 const rep=T.promo.filter(q=>q.k==k&&(q.pref||null)==pref&&!q.fail).length;T.promo.push({id:'p'+Date.now().toString(36)+T.promo.length,k,pref,day:d,cost:P[2],rep,dn:0,lk:1});return true}
function dtoPromoDay(T){let ch=0;(T.promo||[]).forEach(p=>{if(p.done||p.fail||S.day<p.day)return;const P=dtoPK(p),L=dtoAct(T).filter(C=>dtoHits(T,p,C)&&C.start>S.day);
  if(!p.on){const bk=L.filter(C=>C.status!='plan');if(!bk.length){if(!L.length){p.fail=1;dtoLog(T,CV_T(`${P[0]} was dropped: no show left.`,`ยกเลิก${P[1]} เพราะไม่มีรอบเหลือ`))}else p.day=S.day+1;return}
   if(S.money<p.cost){p.fail=1;dtoLog(T,CV_T(`${P[0]} was not started: not enough money.`,`ไม่ได้เริ่ม${P[1]} เพราะเงินไม่พอ`));return}dtoOut(p.cost,`Tour promotion: ${T.name} · ${P[0]}${p.pref?' ('+p.pref+')':''}`,{cat:'mkt',gid:T.gid,proj:'tour:'+T.name});T.paid.promo+=p.cost;p.on=S.day;p.lk=.7+Math.random()*.55;dtoLog(T,CV_T(`Campaign started: ${P[0]}${p.pref?' · '+p.pref:''}.`,`เริ่มแคมเปญ ${P[1]}${p.pref?' · '+p.pref:''}`));
   if(P[7]){p.mem=T.parts.map(get).filter(m=>m&&dtoCan(m)&&m.en>=20).sort((a,b)=>b.pop-a.pop).slice(0,3).map(m=>m.id);p.mem.forEach(id=>{const m=get(id);m.en=Math.max(0,m.en-10)});wlWork(p.mem,{load:4,str:1},'tour promotion')}}
  const fr=1/P[3],prefs=new Set;L.forEach(C=>{const b=dtoPromoB(T,p,C)*fr,pf=ccV(C.vid).pref;p.gain=(p.gain||0)+b/L.length;if(C.status=='sales'){C.pf.forEach(q=>{for(const k in q.dem||{})q.dem[k]=Math.round(q.dem[k]*(1+b)+(Math.random()-.5))})}else C.tpb=(C.tpb||0)+b;prefs.add(pf)});
  prefs.forEach(pf=>{const R=dtoReg(T.gid,pf);R.aw=dtoCl(R.aw+P[4]*fr*(.6+dtoPop(T)/120)*(p.rep?Math.pow(.5,p.rep):1)*(1-R.aw/130),0,100)});p.dn++;ch=1;if(p.dn>=P[3]||!L.length)p.done=S.day});return ch}

// ---- tour goods: one stock for the whole tour, leftovers go to the company stock --------------------------------------------------
// [en, th, usual price, making cost, share of the audience that buys, per member?]
const DTO_GD={mph:['Member photocards','โฟโต้การ์ดเมมเบอร์',500,90,.34,1],gph:['Group photocards','โฟโต้การ์ดวง',500,90,.2],tee:['Tour T-shirt','เสื้อยืดทัวร์',3500,1100,.15],twl:['Towel','ผ้าเช็ดตัว',2200,600,.17],acr:['Acrylic stand','อะคริลิกสแตนด์',1600,420,.14,1],key:['Keychain','พวงกุญแจ',900,220,.12],pos:['Poster','โปสเตอร์',1000,180,.08],pst:['Photo set','เซ็ตรูป',1500,260,.13,1],slg:['Member slogan','สโลแกนเมมเบอร์',1200,280,.09,1],ltd:['Limited tour goods','สินค้าทัวร์จำนวนจำกัด',5000,1700,.06]};
const DTO_MAKE=14;
function dtoGoodsOrder(T,L){let c=0;L=L.filter(([k,n])=>DTO_GD[k]&&(n=Math.floor(+n))>0);L.forEach(([k,n])=>c+=Math.floor(+n)*DTO_GD[k][3]);if(!c)return toast(CV_T('Enter how many to make.','กรอกจำนวนที่จะผลิต'),'err'),false;if(!dtoOut(c,`Production — tour goods: ${T.name}`,{cat:'prod',gid:T.gid,proj:'tour:'+T.name}))return false;T.paid.goods+=c;const ready=S.day+DTO_MAKE;L.forEach(([k,n])=>{n=Math.floor(+n);T.ord.push({k,n,ready});const G=T.goods[k]=T.goods[k]||{price:DTO_GD[k][2],stock:0,made:0,sold:0,rev:0,net:0,cost:0,mem:{}};G.made+=n;G.cost+=n*DTO_GD[k][3]});dtoLog(T,CV_T(`Ordered tour goods for ${yen(c)}. Ready ${jd(ready)}.`,`สั่งผลิตสินค้าทัวร์ ${yen(c)} พร้อมวันที่ ${jd(ready)}`));return true}
function dtoGoodsUse(T,k,n){const X=dtoS(),I=(X.inv[T.gid]||{})[k];n=Math.min(Math.floor(+n)||0,I?I.n:0);if(n<=0)return false;I.n-=n;const G=T.goods[k]=T.goods[k]||{price:DTO_GD[k][2],stock:0,made:0,sold:0,rev:0,net:0,cost:0,mem:{}};G.stock+=n;G.from=(G.from||0)+n;return true}
// suggested order: expected buyers of every remaining show at the usual rate, minus what is already there
function dtoGoodsSug(T){let att=0;dtoAct(T).forEach(C=>{if(C.status=='done'||!C.vid)return;if(C.status=='plan'||C.status=='conf')att+=dtoFc(C).att;else C.pf.forEach(p=>{if(!p.res)att+=Object.keys(p.dem||{}).filter(k=>k in CC_TIX).reduce((a,k)=>a+Math.min(p.dem[k],(p.tix[k]||{}).qty|0),0)})});const o={};Object.entries(DTO_GD).forEach(([k,D])=>{const G=T.goods[k]||{stock:0},w=T.ord.filter(z=>z.k==k).reduce((a,z)=>a+z.n,0);o[k]=Math.max(0,Math.round(att*D[4]*.85/10)*10-G.stock-w)});return{o,att}}
FIN_RULES.unshift([/^Tour goods: /,'merch',{d:.1,dl:'Venue sales commission & payment fees'}]);
function dtoSell(T,C,p){const res=p.res,att=res.phys+Math.round(res.onl*.12);if(!(att>0))return;const M=C.parts.map(get).filter(Boolean),sat=((res.resp||{}).all||{all:55}).all,pf=.62+dtoPop(T)/125,ctx={};
 // shared stock: a show may use its share of what is left, by seats still to come
 let left=0,me=ccCap(C);dtoAct(T).forEach(c=>c.pf.forEach(q=>{if(!q.res&&q!==p)left+=ccCap(c)}));const share=me/(me+left)*1.25,fans={};const seg=fbState();if(seg)seg.segs.forEach(s=>{if(s.k!=null)fans[s.k]=(fans[s.k]||0)+s.n});const W=M.filter(m=>(res.mem[m.id]||{}).songs>0).map(m=>[m.id,Math.max(1,fans[m.id]||0)+m.pop*5]),WT=W.reduce((a,z)=>a+z[1],0)||1;
 let rev=0,net=0,u=0;const rows={};Object.entries(T.goods).forEach(([k,G])=>{const D=DTO_GD[k];if(!D||G.stock<=0)return;const el=dtoCl(Math.pow(D[2]/Math.max(100,G.price),1.7),.03,1.6),want=att*D[4]*pf*el*(.55+sat/130)*(.88+Math.random()*.24),n=Math.min(G.stock,Math.round(want),T.alloc=='free'?1e9:Math.ceil(G.stock*Math.min(1,share)));if(n<=0)return;G.stock-=n;G.sold+=n;const y=n*G.price;G.rev+=y;rev+=y;u+=n;rows[k]={n,y,want:Math.round(want)};if(D[5]){let r=n;W.forEach(([id,w],i)=>{const c=i==W.length-1?r:Math.min(r,Math.round(n*w/WT));r-=c;G.mem[id]=(G.mem[id]||0)+c})}});
 if(rev){dtoIn(rev,`Tour goods: ${C.name} · Performance ${p.no}`,{gid:T.gid,proj:'concert:'+C.name});net=rev-Math.round(rev*.1);Object.entries(rows).forEach(([k,z])=>T.goods[k].net+=Math.round(z.y*.9))}p.gd={u,rev,net,rows}}
function dtoStockHome(T){const X=dtoS(),I=X.inv[T.gid]=X.inv[T.gid]||{};Object.entries(T.goods).forEach(([k,G])=>{const w=T.ord.filter(z=>z.k==k).reduce((a,z)=>a+z.n,0),n=G.stock+w;G.left=n;if(n>0){const z=I[k]=I[k]||{n:0};z.n+=n;z.from=T.name}G.stock=0});T.ord=[]}
// clearance of company stock: below making cost, so overproduction always loses money
function dtoClear(gid,k){const I=(dtoS().inv[gid]||{})[k];if(!I||I.n<=0)return;const a=Math.round(I.n*DTO_GD[k][3]*.6);dtoIn(a,`Tour goods: clearance of ${I.n} × ${DTO_GD[k][0]}`,{gid});I.n=0;return a}

// ---- shows, condition and results ----------------------------------------------------------------------------------------------------
{const f=ccPerform;ccPerform=function(C,p){const T=dtoOf(C);if(!T)return f.apply(this,arguments);const n0=(finLedger().tx||[]).length,r=f.apply(this,arguments);try{const res=p.res;if(res&&!res.err){p.jp=finLedger().tx.slice(n0).filter(t=>t.cat=='mjob').reduce((a,t)=>a+t.amt,0);dtoSell(T,C,p);dtoLocal(T,C,p);
  // consecutive show days wear the members out (existing Physical / Mental Health and workload)
  const D=new Set();dtoAct(T).forEach(c=>c.pf.forEach(q=>{if(q.res)D.add(ccPfDay(c,q))}));let run=0;for(let d=ccPfDay(C,p);D.has(d);d--)run++;const ids=Object.keys(res.mem).map(Number).filter(id=>!res.out[id]&&res.mem[id].songs);if(run>1)wlWork(ids,{load:3*(run-1),str:1.5*(run-1),ph:-.5*(run-1),mh:-.3*(run-1)},'tour schedule');
  dtoLog(T,CV_T(`${ccV(C.vid).n} show ${p.no}: ${dtoN(res.phys)} people, tickets ${yen(res.revP+res.revO)}, goods ${yen((p.gd||{}).rev||0)}.`,`${ccV(C.vid).n} รอบ ${p.no}: ผู้ชม ${dtoN(res.phys)} คน ค่าบัตร ${yen(res.revP+res.revO)} สินค้า ${yen((p.gd||{}).rev||0)}`))}}catch(e){console.error('tour show',e)}return r}}
// the city's answer: real attendance, occupancy and satisfaction only
function dtoLocal(T,C,p){const res=p.res,V=ccV(C.vid),R=dtoReg(T.gid,V.pref),sat=((res.resp||{}).all||{all:50}).all,occ=res.cap?res.phys/Math.max(1,Math.min(res.cap,ccPhysQty(p)||res.cap)):0,q=dtoCl(.55*Math.min(1,occ)+.45*(sat-30)/50,0,1),size=[0,1.25,1,.75][dtoTier(V.pref)];
 let g=0;if(sat>=50&&occ>=.4)g=Math.min(5,Math.sqrt(res.phys)/22*(sat-42)/26*size*(.5+occ/2))*(1-R.g/115);else if(sat<44||occ<.3)g=-Math.min(2,((44-sat)/18>0?(44-sat)/18:0)+(occ<.3?.6:0));
 const a=res.phys>0?Math.min(16,(2+Math.sqrt(res.phys)/14)*size)*(1-R.aw/125):0,g0=R.g,a0=R.aw;R.g=Math.round(dtoCl(R.g+g,.1,100)*10)/10;R.aw=dtoCl(R.aw+a,0,100);R.cc.push({d:S.day,t:T.id,n:C.name,v:V.n,att:res.phys,occ:Math.round(occ*100)/100,sat:Math.round(sat),q:Math.round(q*100)/100});if(R.cc.length>12)R.cc.splice(0,R.cc.length-12);p.loc={g0,g1:R.g,a0:Math.round(a0),a1:Math.round(R.aw)}}
// travel days and hotels act on the existing Energy, workload and stress
function dtoRoad(T){dtoLegs(T).forEach(L=>{const C=L.C;if(!['conf','sales','live'].includes(C.status))return;const ids=C.parts.filter(id=>dtoCan(get(id))),Sd=ccSched(C);
  if(S.day==Sd.first-1&&L.pick&&C.tvd!=S.day){C.tvd=S.day;const h=L.pick.h;if(h>1.5){ids.forEach(id=>{const m=get(id);m.en=Math.max(0,Math.round(m.en-h*(L.pick.k=='bus'||L.pick.k=='train'?1.5:1)))});wlWork(ids,{load:h*.9,str:h*.5},'tour travel')}dtoLog(T,CV_T(`Travelled ${L.from} to ${L.to} by ${dtoModeN(L.pick.k).toLowerCase()} (${h} h).`,`เดินทาง ${L.from} ไป ${L.to} ด้วย${dtoModeN(L.pick.k)} (${h} ชม.)`))}
  if(L.nights&&S.day>=Sd.first-1&&S.day<=Sd.last){const b=(DTO_HOTEL[T.hotel]||DTO_HOTEL.std)[3];ids.forEach(id=>{const m=get(id);m.en=Math.round(dtoCl(m.en+b,0,100))});if(b!=1)wlWork(ids,{str:b>0?-1.5:1.2,mh:b>0?.15:-.1},'tour hotel')}})}
function dtoDaily(){const X=dtoS();if(!X||!X.list.length)return;if(S.day%30==0)S.groups.forEach(g=>{const R=gsCtx(g.id,'rs');if(R&&R.loc)Object.values(R.loc).forEach(l=>{if(Number.isFinite(l.aw)&&l.aw>l.g)l.aw=Math.round((l.aw-(l.aw-l.g)*.07)*10)/10})});
 X.list.forEach(T=>{if(T.rec)return;const g=grp(T.gid);if(!g||g.dis){dtoStops(T).forEach(C=>{if(C.status!='done'&&C.status!='live')dtoCancelStop(T,C)});if(!dtoAct(T).some(c=>c.status=='live')){dtoLog(T,CV_T('The group no longer performs, so the remaining stops were cancelled.','วงไม่ได้ทำกิจกรรมแล้ว จึงยกเลิกรอบที่เหลือ'));dtoClose(T);return}}
  T.ord=T.ord.filter(o=>{if(S.day<o.ready)return true;T.goods[o.k].stock+=o.n;return false});dtoPromoDay(T);
  const act=dtoAct(T);act.forEach(C=>{if(C.status=='sales'||C.status=='live'){const n=C.pf.reduce((a,p)=>a+cvPhysSold(p),0),H=T.hist[C.id]=T.hist[C.id]||[];if(C.status=='sales'&&H.length<120)H.push(n)}});
  dtoRoad(T);if(act.length&&act.every(c=>c.status=='done'))dtoClose(T)})}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{dtoDaily()}catch(e){console.error('tour',e)}return r}}

// ---- money: every figure comes from what was really paid or received -------------------------------------------------------------------
const DTO_EX={venue:['Venue rental','ค่าเช่าสถานที่'],tr:['Transportation and equipment transport','ค่าเดินทางและขนอุปกรณ์'],acc:['Accommodation and meals','ที่พักและอาหาร'],prod:['Stage, sound, lighting and LED','เวที เสียง แสง และ LED'],ops:['Staff, security, medical, cleaning, utilities','ทีมงาน รักษาความปลอดภัย การแพทย์ ทำความสะอาด สาธารณูปโภค'],mkt:['Basic concert notices','ประกาศคอนเสิร์ตพื้นฐาน'],job:['Member appearance pay','ค่าตัวเมมเบอร์'],misc:['Additional facility and unexpected costs','ค่าใช้จ่ายสถานที่เพิ่มเติมและฉุกเฉิน'],stream:['Streaming','สตรีมมิง'],tixfee:['Ticketing fees','ค่าธรรมเนียมบัตร'],gfee:['Goods sales commission','ค่าธรรมเนียมขายสินค้า'],promo:['Promotion campaigns','แคมเปญโปรโมต'],goods:['Tour goods production','ค่าผลิตสินค้าทัวร์']};
function dtoFin(C){const o={rev:{tix:0,prem:0,on:0,goods:0},exp:{},sold:0,cap:0,att:0,shows:0,done:C.status=='done'};C.pf.forEach(p=>{const r=p.res;o.cap+=ccPhysQty(p);if(!r||r.err)return;o.shows++;o.att+=r.phys;o.sold+=r.phys+r.onl;const pr=(r.sold.pr|0)*((p.tix.pr||{}).price||0);o.rev.prem+=pr;o.rev.tix+=r.revP-pr;o.rev.on+=r.revO;if(p.gd){o.rev.goods+=p.gd.rev;o.exp.gfee=(o.exp.gfee||0)+p.gd.rev-p.gd.net}if(p.jp)o.exp.job=(o.exp.job||0)+p.jp});
 if(C.status=='done'&&C.fin&&C.fin.exp)Object.entries(C.fin.exp).forEach(([k,r])=>{o.exp[k]=(o.exp[k]||0)+r.a});else if(C.paid&&C.paid.venue)o.exp.venue=C.paid.venue-((C.fin||{}).refund||0);
 o.r=Object.values(o.rev).reduce((a,b)=>a+b,0);o.x=Object.values(o.exp).reduce((a,b)=>a+b,0);o.net=o.r-o.x;return o}
function dtoTot(T){if(T.rec)return T.rec.tot;const o={rev:{tix:0,prem:0,on:0,goods:0},exp:{},att:0,cap:0,shows:0,all:0,sold:0};dtoStops(T).forEach(C=>{const F=dtoFin(C);for(const k in F.rev)o.rev[k]+=F.rev[k];for(const k in F.exp)o.exp[k]=(o.exp[k]||0)+F.exp[k];if(F.shows)C.pf.forEach(p=>{if(p.res&&!p.res.err)o.cap+=ccPhysQty(p)});o.att+=F.att;o.sold+=F.sold;o.shows+=F.shows;if(C.status!='cancel')o.all+=C.pf.length});
 if(T.paid.promo)o.exp.promo=T.paid.promo;if(T.paid.goods)o.exp.goods=T.paid.goods;o.r=Object.values(o.rev).reduce((a,b)=>a+b,0);o.x=Object.values(o.exp).reduce((a,b)=>a+b,0);o.net=o.r-o.x;return o}
// forecast of the whole tour while planning
function dtoPlanFin(T){const o={r:0,x:0,rent:0,att:0,cap:0,rows:{}};dtoAct(T).forEach(C=>{if(!C.vid)return;const K=ccCost(C),F=dtoFc(C);o.r+=F.rev;o.att+=F.att;o.cap+=F.cap;Object.entries(K.G).forEach(([k,g])=>o.rows[k]=(o.rows[k]||0)+g.a);o.rows.tixfee=(o.rows.tixfee||0)+Math.round(F.rev*CC_FEE_TIX);o.rent+=C.status=='plan'?K.rent.total:0});const pr=T.promo.filter(p=>!p.fail).reduce((a,p)=>a+p.cost,0);if(pr)o.rows.promo=pr;if(T.paid.goods)o.rows.goods=T.paid.goods;o.x=Object.values(o.rows).reduce((a,b)=>a+b,0);o.net=o.r-o.x;return o}

// ---- permanent record ---------------------------------------------------------------------------------------------------------------------
function dtoClose(T){if(T.rec)return;const tot=dtoTot(T),st=dtoStops(T).some(c=>c.status=='done')?'done':'cancel';dtoStockHome(T);const nm={},sh={};
 const stops=dtoStops(T).map(C=>{const V=ccV(C.vid)||{},F=dtoFin(C);return{id:C.id,st:C.status,name:C.name,venue:V.n||'',vj:(V.jp||{}).j||'',city:V.city||'',pref:V.pref||'',cap:V.n?ccCap(C):0,start:C.start,fin:F,refund:(C.fin||{}).refund||0,
  pf:ccPfOrder(C).map(p=>{const r=p.res&&!p.res.err?p.res:null;if(r)Object.keys(r.mem).forEach(id=>{if(!r.out[id]&&(r.mem[id].songs||r.mem[id].mc)){sh[id]=(sh[id]||0)+1;nm[id]=ccNm(C,+id)}});return{no:p.no,day:ccPfDay(C,p),sl:p.sl,cap:ccPhysQty(p),att:r?r.phys:0,on:r?r.onl:0,rev:r?r.revP+r.revO:0,gd:(p.gd||{}).rev||0,gu:(p.gd||{}).u||0,eff:r?r.eff:null,sat:r&&r.resp&&r.resp.all?r.resp.all.all:null,loc:p.loc||null}})}});
 const gd={};Object.entries(T.goods).forEach(([k,G])=>gd[k]={made:G.made,sold:G.sold,rev:G.rev,cost:G.cost,left:G.left||0,price:G.price});const C0=grp(T.gid)||{};
 T.rec={st,day:S.day,name:T.name,gname:C0.name||T.gname,start:T.start,end:T.end,tot,stops,gd,mem:Object.entries(sh).map(([id,n])=>({id:+id,name:nm[id],n})).sort((a,b)=>b.n-a.n),roster:T.parts.map(id=>{const m=capMem(id);return m?m.name:''}).filter(Boolean),promo:T.promo.filter(p=>p.on).map(p=>({k:p.k,pref:p.pref,cost:p.cost,day:p.on}))};T.hist={};
 dtoLog(T,st=='done'?CV_T(`Tour completed. Net ${yen(tot.net)}.`,`จบทัวร์ กำไรสุทธิ ${yen(tot.net)}`):CV_T('Tour cancelled.','ยกเลิกทัวร์'));if(st=='done')toast(CV_T(`“${T.name}” is complete. The tour report is ready.`,`ทัวร์ “${T.name}” จบแล้ว ดูรายงานได้เลย`))}
function dtoCancel(T){dtoStops(T).forEach(C=>{if(['plan','conf','sales'].includes(C.status))dtoCancelStop(T,C)});T.promo.forEach(p=>{if(!p.on)p.fail=1});if(!dtoStops(T).some(c=>c.status=='live')){T.cx=1;dtoClose(T)}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S&&S.tour){const X=dtoS();X.list=X.list.filter(T=>T&&T.id);X.list.forEach(T=>{['stops','promo','ord','log','parts'].forEach(k=>{if(!Array.isArray(T[k]))T[k]=[]});T.goods=T.goods||{};T.hist=T.hist||{};T.paid=T.paid||{promo:0,goods:0}})}}catch(e){console.error(e)}return r}}
