// =====================================================================================
//  MV Production Department — production cost and trip planning
// -------------------------------------------------------------------------------------
//  mvCost(o,v) keeps its shape ({rows,t,days,shoot,crew,people,trav,n,ovs}) and adds: grp (cost groups for the breakdown) and
//  trip (route, days, nights, legs). All scenes of one MV are ONE trip: the places are ordered into a route, the team flies out
//  once, travels between the stops, and flies home once — never a full return trip per destination.
//  Every number is an estimate from the reference table (mvp-data.js): season, distance, flight availability, local wages,
//  hotels, head count, filming hours, permits and access all change it. There is no "price tier" and no success bonus for cost.
// =====================================================================================
const mvpKm=(a,b)=>{const A=MVP_CITY[a],B=MVP_CITY[b];if(!A||!B||a==b)return 0;const r=Math.PI/180,x=Math.sin((B[1]-A[1])*r/2)**2+Math.cos(A[1]*r)*Math.cos(B[1]*r)*Math.sin((B[2]-A[2])*r/2)**2;return Math.round(12742*Math.asin(Math.sqrt(x)))};
const mvpMonth=d=>dayDate(d).getMonth()+1;
const mvpSeason=(m,south)=>['winter','spring','summer','autumn'][Math.floor(((m+(south?6:0))%12)/3)];
// the day filming starts: fixed once production runs, otherwise 14 days (or the permit time) after today
function mvpFilmDay(o,v){return v&&v.tl&&v.tl.film!=null?v.tl.film:S.day+14}
// one leg between two cities: [yen per person, hours, how]
function mvpLeg(a,b){const km=mvpKm(a,b);if(!km)return[0,0,''];const A=MVP_CITY[a],B=MVP_CITY[b],jp=A[0]=='JP'&&B[0]=='JP';
 if(A[0]!=B[0])return[Math.round(9000+km*(km<3500?13:11)),+(1.8+km/780).toFixed(1),'air'];
 const sea=/Okinawa|Jeju|Honolulu/.test(a+b);if(km<75)return[0,+(km/38+.3).toFixed(1),'van'];if(km<620&&!sea)return[Math.round(km*1.2*(jp?24:A[0]=='CH'||A[0]=='GB'?26:A[0]=='TH'?6:14)),+(km*1.2/(jp?190:110)+.6).toFixed(1),'rail'];
 return[Math.round(9500+km*(jp?14:12)),+(1.8+km/760).toFixed(1),'air']}
function mvpRoute(cities){const L=[...cities],R=[];let cur='Tokyo';while(L.length){L.sort((a,b)=>{const ca=MVP_CITY[a][0],cb=MVP_CITY[b][0],cc=MVP_CITY[cur][0];return((ca==cc?0:1)-(cb==cc?0:1))||(mvpKm(cur,a)-mvpKm(cur,b))});cur=L.shift();R.push(cur)}return R}
const MVP_KG={perf:120,story:260,cine:420,concept:320,loc:280,sfx:380};
function mvpCalc(o,v,opt){opt=opt||{};const S1=MV_STY[v.style]||MV_STY.perf,St=mvStory(v.story),n=opt.n||Math.max(1,mvSen(o).length),scenes=mvxScenes(v).filter(s=>mvLoc(s.id)),ids=[...new Set(scenes.map(s=>s.id))],D=ids.map(mvpLoc).filter(Boolean),fd=opt.day!=null?opt.day:mvpFilmDay(o,v),mon=mvpMonth(fd);
 const G={travel:[],stay:[],loc:[],crew:[],equip:[],permit:[],meals:[],set:[],vfx:[],other:[]},add=(k,l,a)=>{a=Math.round(a);if(a)G[k].push([l,a])};
 const eqOn=MV_EQ.filter(e=>v.eq&&v.eq[e[0]]),cs=(MVP_CRW[v.crw|0]||MVP_CRW[0])[2];const crew=Math.max(4,Math.round((S1.crew+Math.ceil(n/4)+(St.cx>=2?2:0)+(v.vfx>=2?2:0))*cs)+eqOn.reduce((a,e)=>a+e[3],0)),cast=(v.cast|0)+(v.style=='story'?S1.cast||0:0);
 // filming time per place: the style's days are shared between the places; short permit hours, difficult access and small crew limits need more time
 const base=(S1.days+St.cx*.35+Math.max(0,scenes.length-ids.length)*.2)*(cs<1?1.12:cs>1?.92:1)/Math.max(1,ids.length);
 const T=D.map(d=>({d,t:Math.max(.4,base+(d.hrs&&d.hrs<=4?.35:d.hrs<=6?.12:0)+(d.dif>=5?.3:d.dif==4?.15:0)+(d.cap&&crew>d.cap?.3:0)+(ids.length>1?.15:0))}));
 const by={};T.forEach(x=>{(by[x.d.city]=by[x.d.city]||[]).push(x)});const abroad=c=>MVP_CITY[c][0]!='JP',far=c=>abroad(c)||mvpKm('Tokyo',c)>90;
 // the greater Tokyo area needs no hotel: its places share filming days
 const near=Object.keys(by).filter(c=>!far(c)),route=mvpRoute(Object.keys(by).filter(far));const stops=[];if(near.length)stops.push({c:'Tokyo',cs:near,home:1,x:near.flatMap(c=>by[c])});route.forEach(c=>stops.push({c,cs:[c],x:by[c]}));
 stops.forEach(s=>s.days=Math.max(1,Math.ceil(s.x.reduce((a,x)=>a+x.t,0)-.05)));const shoot=stops.reduce((a,s)=>a+s.days,0),days=+T.reduce((a,x)=>a+x.t,0).toFixed(1);
 const ctry=[...new Set(route.map(c=>MVP_CITY[c][0]))],oc=ctry.filter(c=>c!='JP'),ovs=oc.length>0;
 // who travels: everyone inside Japan; abroad about half of the crew flies and the rest is hired locally
 const mgr=2+(n>20?1:0),fly=Math.max(3,Math.ceil(crew*.45)),heads=n+mgr+cast+(ovs?fly:crew),locC=ovs?Math.max(3,crew-fly):0,people=n+mgr+cast+crew;
 // travel: one way out, legs between the stops, one way home
 let prev='Tokyo',nights=0,move=0;const legs=[];let air=0,dom=0;
 const fare=k=>{const C=MVP_CTRY[k];return C.fare*(C.peak.includes(mon)?1.35:1)*(1+(1-C.fl)*.18)};
 stops.filter(s=>!s.home).forEach((s,i)=>{const a=MVP_CITY[prev][0],b=MVP_CITY[s.c][0];let l;if(a=='JP'&&b!='JP'){l=[fare(b)/2,+(1.5+mvpKm('Tokyo',s.c)/800).toFixed(1),'air'];air+=l[0]*heads;const hub=Object.keys(MVP_CITY).find(c=>MVP_CITY[c][0]==b),x=mvpLeg(hub,s.c);if(x[0]&&MVP_CITY[s.c][4]>0){air+=0;dom+=x[0]*heads;l[1]=+(l[1]+x[1]).toFixed(1)}}else{l=mvpLeg(prev,s.c);if(a!=b)air+=l[0]*heads;else dom+=l[0]*heads}
  legs.push({f:prev,t:s.c,h:l[1],how:l[2],km:mvpKm(prev,s.c)});const long=l[1]>=9;s.nights=s.days+(abroad(s.c)&&(i==0||a!=b)?1:0)+(long?1:0);if(!abroad(s.c)&&i==0&&l[1]<3)s.nights=Math.max(1,s.days-1);move+=l[1]>=5?1:l[1]>=2.5?.5:0;nights+=s.nights;prev=s.c});
 if(prev!='Tokyo'){const b=MVP_CITY[prev][0];let l;if(b!='JP'){l=[fare(b)/2,+(1.5+mvpKm('Tokyo',prev)/800).toFixed(1),'air'];air+=l[0]*heads}else{l=mvpLeg(prev,'Tokyo');dom+=l[0]*heads}legs.push({f:prev,t:'Tokyo',h:l[1],how:l[2],km:mvpKm(prev,'Tokyo')});move+=l[1]>=9?1:.5}
 const away=nights>0,total=Math.max(shoot,Math.round((stops.some(s=>s.home)?stops[0].days:0)+(nights?nights+1:0)));
 const kg=(MVP_KG[v.style]||200)*cs+eqOn.length*45;
 if(air)add('travel',`International flights (${heads} people)`,air);if(ovs){const hop=legs.filter(l=>l.how=='air'&&MVP_CITY[l.f][0]!=MVP_CITY[l.t][0]).length;add('travel','Equipment air freight & customs carnet',kg*1450*hop/2*1.6+52000)}
 if(dom)add('travel',`Trains & domestic flights (${heads} people)`,dom);
 let van=0,hotel=0,meal=0,vat=0,part=0,locW=0,crowd=0,guard=0,boat=0,spec=0,rent=0,fee=0,hand=0,ins=0;
 stops.forEach(s=>{const k=MVP_CITY[s.c][0],C=MVP_CTRY[k],pk=C.peak.includes(mon)?1.25:1,vs=Math.ceil((heads+(k!='JP'?locC:0))/9)+1;van+=vs*C.van*C.rate*s.days*(s.home?.8:1);
  if(s.nights){const a=heads*MVP_CITY[s.c][3]*C.rate*s.nights*pk;hotel+=a;if(k!='JP')vat+=a*C.vat*.5}meal+=(heads*C.meal*(s.home?s.days:s.nights+1)+(k!='JP'?locC*C.meal*s.days*.5:0))*C.rate;if(k!='JP')meal+=heads*2500*(s.nights+1);
  if(k!='JP'){part+=C.coord*C.rate*(s.days+1);locW+=locC*C.crew*C.rate*s.days}
  s.x.forEach(x=>{const d=x.d,dd=Math.max(.5,Math.ceil(x.t*2)/2),pop=d.pop>=3&&C.peak.includes(mon)?1.2:1;rent+=d.rent*C.rate*dd*pop*(d.fl.includes('s')?1.25:1);fee+=d.fee*C.rate*Math.ceil(x.t);const P=MVP_PERMIT[d.permit]||MVP_PERMIT.none;hand+=P[3]*C.coord*C.rate*.6+(d.dif>=5?C.coord*C.rate:0);if(k!='JP')vat+=(d.rent*dd*C.rate)*C.vat;
   if(d.fl.includes('q'))crowd+=(d.pop>=3?5:3)*C.crew*C.rate*.7*dd;if(d.fl.includes('g'))guard+=1.5*C.crew*C.rate*dd;if(d.fl.includes('b'))boat+=(90000+heads*2200)*dd*(k=='JP'?1:.8);if(d.fl.includes('t'))spec+=60000+heads*2600;if(d.fl.includes('i'))ins+=48000*C.ins}); if(k!='JP')vat+=(C.van*vs*s.days+C.coord*(s.days+1))*C.rate*C.vat});
 add('travel','Local transport (vans & drivers)',van);add('travel','Boats for people and equipment',boat);add('travel','Mountain railway / 4WD transport',spec);
 add('stay',`Hotels · ${nights} night(s) × ${heads} people`,hotel);
 add('loc','Location rental',rent);add('loc','Crowd control staff',crowd);add('loc','Heritage supervisors',guard);
 add('permit','Permit fees',fee);add('permit','Permit applications & local coordination',hand);if(part)add('permit','Local production company',part);
 add('crew',`Production crew from Japan (${ovs?fly:crew})`,(ovs?fly:crew)*15500*(shoot+(ovs?move+1:move*.5)));if(locW)add('crew',`Local crew hired on site (${locC})`,locW);if(cast)add('crew',`Supporting cast (${cast})`,cast*22000*shoot);
 const nt=scenes.filter(s=>mvxType(s.id)!='studio'&&['evening','night','midnight'].includes(s.tod)).length;if(nt)add('crew','Night shoot overtime',nt*(22000+crew*2800));
 add('equip','Cameras, lenses, sound & lighting',(S1.eq||0)+scenes.length*14000+(ovs?70000*shoot:0));eqOn.forEach(e=>add('equip',e[1],e[2]*shoot));
 const outW=scenes.filter(s=>mvxType(s.id)=='out'),wx=outW.filter(s=>['rainy','heavy','snowy'].includes(s.wx)).length,fg=outW.filter(s=>['foggy','windy'].includes(s.wx)).length;if(wx&&!(v.eq&&v.eq.rain))add('equip','Rain / snow effects',45000*wx);if(fg)add('equip','Fog & wind machines',15000*fg);
 add('meals',`Meals & daily allowances (${heads} people)`,meal);
 add('set','Set dressing & art department',ids.reduce((a,id)=>a+(mvxType(id)=='studio'?46000:26000),0)*(S1.setF||1)*(ovs?1.25:1)+scenes.length*8000);add('set','Studio set construction',D.reduce((a,d)=>a+(d.build||0),0));
 if(v.dsn)add('set',`Design: ${MVP_DSN[v.dsn][0]}`,MVP_DSN[v.dsn][4]*(1+.55*(ids.length-1)));(v.prop||[]).forEach(p=>{const P=MVP_PROP.find(x=>x[0]==p);if(P)add('set',P[1],P[3]*(ovs?1.4:1))});
 // seasons and festivals outside their real time have to be recreated
 const off=[...new Set(scenes.filter(s=>s.se&&mvxCanSeason(s.id)&&s.se!=mvpSeason(mon,(MVP_CTRY[mvpLoc(s.id).c]||{}).south)).map(s=>s.id))];if(off.length)add('set',`Another season recreated (${off.length} place(s))`,off.length*165000);
 const fes=D.filter(d=>d.fest&&d.fest!=mon);if(fes.length)add('set',`Festival recreated outside its season (${fes.length})`,fes.length*620000);
 add('vfx','Visual effects & CGI',(S1.vfx||0)+(MV_VFX[v.vfx|0]||MV_VFX[0])[2]);add('vfx','Editing, colour & post-production',70000+shoot*24000+scenes.length*9000+(v.vfx|0)*22000+St.cx*18000);
 const sub=Object.values(G).flat().reduce((a,r)=>a+r[1],0);add('other','Production insurance',sub*.011*(ovs?Math.max(...oc.map(k=>MVP_CTRY[k].ins)):1)+ins);if(vat)add('other','Local taxes on services',vat);add('other','Contingency (weather, extra hours)',sub*.03);
 if(opt.fac!==0&&typeof finFac=='function'&&finFac('media')){const s=Object.values(G).flat().reduce((a,r)=>a+r[1],0);G.other.push(['In-house video team (−15%)',-Math.round(s*.15)])}
 const grp=MVP_CG.map(([k,en,th])=>({k,n:en,a:(G[k]||[]).reduce((a,r)=>a+r[1],0),rows:G[k]||[]})).filter(g=>g.rows.length),rows=grp.flatMap(g=>g.rows),t=rows.reduce((a,r)=>a+r[1],0);
 const prep=Math.max(0,...D.map(d=>(MVP_PERMIT[d.permit]||MVP_PERMIT.none)[2]+(d.c!='JP'&&d.dif>=4?3:0))),start=Math.max(14,prep),end=start+total-1,post=5+(v.vfx>=3?6:v.vfx==2?3:0)+(ovs?1:0);
 return{v:2,rows,grp,t,days,shoot,crew,people,trav:away?heads:0,n,ovs,trip:{total,nights,shoot,away:away?1:0,stops:stops.map(s=>({c:s.c,cs:s.cs,d:s.days,n:s.nights||0,ids:s.x.map(x=>x.d.id)})),legs,start,end,ready:Math.max(21,end+1+post),prep,ctry:oc,heads,fly:ovs?fly:0,loc:locC,mon}}}
const MVP_CG=[['travel','Travel & transport','การเดินทางและขนส่ง'],['stay','Accommodation','ที่พัก'],['loc','Location fees','ค่าสถานที่'],['crew','Production crew & cast','ทีมงานและนักแสดง'],['equip','Equipment','อุปกรณ์ถ่ายทำ'],['permit','Permits & local partners','ใบอนุญาตและพาร์ตเนอร์ท้องถิ่น'],['meals','Meals & allowances','ค่าอาหารและเบี้ยเลี้ยง'],['set','Sets, design & props','ฉาก งานออกแบบ และพร็อพ'],['vfx','VFX & editing','เอฟเฟกต์และตัดต่อ'],['other','Insurance, taxes & other','ประกัน ภาษี และอื่น ๆ']];
mvCost=function(o,v){return mvpCalc(o,v||mvOf(o))};
// places that cannot be filmed at, and what the plan still needs
{const f=mvErr;mvErr=function(o){const v=mvOf(o),r=o&&o.retro?mvpRetroErr(o):f.apply(this,arguments);try{if(v.on||(o&&o.retro))[...new Set(mvxScenes(v).map(s=>s.id))].forEach(id=>{const d=mvpLoc(id);if(d&&d.no)r.push(MVP_T(`"${o.title}" MV: ${mvpLocN(id)} does not accept commercial filming. Choose another place${d.alt.length?` (for example ${d.alt.map(mvpLocN).join(', ')})`:''}.`,`MV "${o.title}": ${mvpLocN(id)} ไม่รับถ่ายทำเชิงพาณิชย์ เลือกที่อื่นแทน${d.alt.length?` (เช่น ${d.alt.map(mvpLocN).join(', ')})`:''}`))})}catch(e){}return r}}
