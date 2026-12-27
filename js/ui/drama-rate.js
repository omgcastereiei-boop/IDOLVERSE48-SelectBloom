// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Drama Studio: Top / Bottom of the BL / GL leads, and the 18+ rating
// -------------------------------------------------------------------------------------
//  · cast[].tb = 't' | 'b' | 'v' (Main Roles of BL / GL Series only). Only for adult actors in a story about adults:
//    never for someone under 18, a Youth story or a school concept. A matching couple adds a little interest.
//  · p.r18 = 1: the 18+ rating (mature themes such as violence and crime; nothing explicit is ever shown). Every cast member
//    must be 18 or older, stories about school or teenagers cannot use it, and viewers under 18 are not admitted: a smaller
//    audience, a late-night slot on TV. Outside productions (Acting Booking) can be rated 18+ as well (b.r18).
// =====================================================================================
const RT_TB={t:['Top','รุก'],b:['Bottom','รับ'],v:['Versatile','ได้ทั้งสองแบบ']};
const RT_TEEN=/school|classmate|student|dorm|teen|exam year|graduation summer|magical girl|โรงเรียน|นักเรียน|มัธยม|วัยรุ่น|ชมรม/i;
const rtAge=m=>m&&m.age!=null?+m.age:0,rtAdult=id=>rtAge(drM(id))>=18;
const rtTeen=p=>p.genre=='Youth'||RT_TEEN.test(p.concept||'');
const rtLove=p=>p&&(p.type=='bl'||p.type=='gl');
const rtTb=(p,c)=>rtLove(p)&&c.role=='lead'&&RT_TB[c.tb]&&!rtTeen(p)&&rtAdult(c.mid)?c.tb:null;
function rtMatch(p){const L=drCast(p,'lead').map(c=>rtTb(p,c));if(L.length<2||L.some(x=>!x))return false;return L.some((x,i)=>x!='b'&&L.some((y,j)=>j!=i&&y!='t'))}
// ---- 18+ ------------------------------------------------------------------------------------------------------------------------------
const RT_AUD={tv:.68,stream:.88,screen:.82,cinema:.8},RT_GN={Crime:1.06,Horror:1.06,Mystery:1.04,Drama:1.04,Romance:1};
{const f=drInterest;drInterest=function(p){let i=f.apply(this,arguments);if(rtMatch(p))i+=.03;if(p.r18)i*=(RT_AUD[p.plat]||.85)*(RT_GN[p.genre]||.96);return Math.max(.08,Math.min(1.2,i))}}
{const f=drDistCost;drDistCost=function(p){const c=f.apply(this,arguments);return p.r18&&p.plat=='tv'?c*.8:c}} // late-night slot
{const f=drErrs;drErrs=function(d,step){const E=f.apply(this,arguments);if(!d.r18)return E;if(step>=2&&rtTeen(d))E.unshift(AT('An 18+ production cannot be a Youth or school story. Change the genre or the concept.','เรื่องเรต 18+ เป็นแนววัยรุ่นหรือเรื่องในโรงเรียนไม่ได้ กรุณาเปลี่ยนแนวหรือคอนเซปต์'));
 if(step>=3){const Y=d.cast.filter(c=>!rtAdult(c.mid));if(Y.length)E.unshift(AT(`18+ production: ${Y.map(c=>drNm(drM(c.mid))).slice(0,4).join(', ')} must be 18 or older.`,`เรื่องเรต 18+: ${Y.map(c=>drNm(drM(c.mid))).slice(0,4).join(', ')} อายุยังไม่ถึง 18 ปี`))}return E}}
function rtSet(v){const d=drDraft();if(v){if(d.genre=='Youth')return toast(AT('Youth stories cannot be rated 18+. Choose another genre first.','แนววัยรุ่นตั้งเรต 18+ ไม่ได้ เลือกแนวอื่นก่อน'),'err');d.r18=1;if(rtTeen(d))d.concept='';
  const Y=d.cast.filter(c=>!rtAdult(c.mid));if(Y.length){d.cast=d.cast.filter(c=>rtAdult(c.mid));toast(AT(`Removed from the cast (under 18): ${Y.map(c=>drNm(drM(c.mid))).join(', ')}`,`นำออกจากทีมนักแสดงเพราะอายุไม่ถึง 18: ${Y.map(c=>drNm(drM(c.mid))).join(', ')}`))}}else delete d.r18;render()}
{const f=drSet;drSet=function(k,v){const d=drDraft();if(d.r18&&(k=='genre'&&v=='Youth'||k=='concept'&&RT_TEEN.test(v||''))){toast(AT('Not available for an 18+ production.','ใช้กับเรื่องเรต 18+ ไม่ได้'),'err');return render()}return f.apply(this,arguments)}}
{const f=drRole;drRole=function(mid){const d=drDraft();if(d.r18&&!d.cast.some(c=>c.mid==mid)&&!rtAdult(mid))return toast(AT(`${drNm(drM(mid))} is under 18 and cannot appear in an 18+ production.`,`${drNm(drM(mid))} อายุไม่ถึง 18 ปี แสดงเรื่องเรต 18+ ไม่ได้`),'err');return f.apply(this,arguments)}}
{const f=drMemCard;drMemCard=function(m,d){const h=f.apply(this,arguments);return d.r18&&rtAge(m)<18?h.replace('class="drmem','class="drmem rtno').replace(/<\/button>$/,`<u data-notr>${AT('Under 18','อายุไม่ถึง 18')}</u></button>`):h}}
{const f=drStart;drStart=function(){(drDraft().cast||[]).forEach(c=>{if(c.tb&&!rtTb(drDraft(),c))delete c.tb});return f.apply(this,arguments)}}
// who watches: share of each age group (display); viewers under 18 are never admitted to 18+ works
function rtAges(p){const r=mulb(acHash(p.id+'age')|0);r();const y={Youth:1.5,Fantasy:1.2,Comedy:1.1,Crime:.6,Family:.8}[p.genre]||1,k=p.plat=='tv'?[.7,.8,1,1.2,1.4]:p.plat=='stream'?[1.1,1.3,1.1,.8,.5]:[.8,1.2,1.2,.9,.6];
 const W=[16*y,24,27,20,13].map((x,i)=>(p.r18&&!i?0:x*k[i]*(.88+r()*.24))),T=W.reduce((a,b)=>a+b,0),Q=W.map(x=>Math.round(x/T*100));Q[2]+=100-Q.reduce((a,b)=>a+b,0);return Q}
const RT_AG=[['Under 18','ต่ำกว่า 18'],['18–24','18–24'],['25–34','25–34'],['35–49','35–49'],['50+','50 ขึ้นไป']];
function rtAgeHtml(p){if(!p.air||!p.air.eps||!p.air.eps.length)return'';const Q=rtAges(p);return`<div class="c" data-notr><h3>${AT('Audience by age','ผู้ชมแยกตามอายุ')}</h3><div class="rtages">${Q.map((q,i)=>`<div class="${!i&&p.r18?'no':''}"><span>${AT(...RT_AG[i])}</span><i><u style="width:${q}%"></u></i><b>${!i&&p.r18?AT('Not admitted','ห้ามรับชม'):q+'%'}</b></div>`).join('')}</div></div>`}
const rtTag=p=>p.r18?` <span class="tag rt18" data-notr>18+</span>`:'';
const rtRule=()=>AT('Mature themes such as violence, crime and intense suspense; no explicit scenes. Every cast member must be 18 or older, and nobody under 18 may watch: a smaller audience, and a cheaper late-night slot on TV. Crime, Horror, Mystery and Drama suit this rating best.','เนื้อหาสำหรับผู้ใหญ่ เช่น ความรุนแรง อาชญากรรม และความระทึกเข้มข้น ไม่มีฉากโจ่งแจ้ง นักแสดงทุกคนต้องอายุ 18 ปีขึ้นไป และคนดูอายุไม่ถึง 18 รับชมไม่ได้ ฐานคนดูจึงเล็กลง ส่วนทีวีจะฉายช่วงดึกซึ่งค่าเวลาถูกกว่า เหมาะกับแนวอาชญากรรม สยองขวัญ ลึกลับ และดราม่า');
{const f=drStep2;drStep2=function(d){let h=f.apply(this,arguments);if(d.r18)h=h.replace(/<button class="cvchip[^>]*>([^<]*)<\/button>/g,(x,t)=>RT_TEEN.test(t)?'':x).replace(/<button class="drgen[^>]*>Youth<\/button>/,'');
 return h.replace('<div class="drf2">',()=>`<div class="drf" data-notr><span>${AT('Age rating','เรตอายุ')}</span><div class="cvchips"><button class="cvchip ${d.r18?'':'on'}" onclick="rtSet(0)">${AT('General audience','ทั่วไป')}</button><button class="cvchip ${d.r18?'on':''}" onclick="rtSet(1)">🔞 18+</button></div>${d.r18?`<p class="acwarn soft">${rtRule()}</p>`:''}</div><div class="drf2">`)}}
// ---- Top / Bottom --------------------------------------------------------------------------------------------------------------------------
const rtOpen=p=>!p.id||['pre','film','post','ready'].includes(p.status);
function rtTbSet(id,mid,v){const p=id?drGet(id):drDraft(),c=p&&drCast(p,'lead').find(c=>c.mid==mid);if(!c||!rtLove(p)||!rtOpen(p)||rtTeen(p)||!rtAdult(mid))return;if(c.tb==v)delete c.tb;else c.tb=v;render()}
function rtTbRandom(id){const p=id?drGet(id):drDraft();if(!p||!rtOpen(p)||rtTeen(p))return;const o=Math.random()<.5?1:0;drCast(p,'lead').filter(c=>rtAdult(c.mid)).forEach((c,i)=>{c.tb=i>1&&Math.random()<.3?'v':(i+o)%2?'b':'t'});render()}
function rtTbHtml(p){if(!rtLove(p))return'';const L=drCast(p,'lead'),open=rtOpen(p),id=p.id||'';if(!L.length)return'';
 if(rtTeen(p))return open?`<p class="acwarn soft" data-notr>${AT('Top / Bottom is only available for stories about adults, not for Youth or school stories.','Top / Bottom ใช้ได้เฉพาะเรื่องของตัวละครผู้ใหญ่ ไม่ใช้กับแนววัยรุ่นหรือเรื่องในโรงเรียน')}</p>`:'';if(!open&&!L.some(c=>rtTb(p,c)))return'';
 const ps=[...L].sort((a,b)=>'tvb'.indexOf(rtTb(p,a)||'v')-'tvb'.indexOf(rtTb(p,b)||'v')),nm=c=>esc(String(c.ch||drNm(drM(c.mid))).split(' ')[0]);
 return`<div class="c rttb" data-notr><div class="row"><h3>${AT('Top & Bottom of the Main Roles','Top & Bottom ของตัวหลัก')}</h3>${open&&L.some(c=>rtAdult(c.mid))?`<button class="b s" onclick="rtTbRandom('${id}')">🎲 ${AT('Random','สุ่ม')}</button>`:''}</div>
 ${L.map(c=>{const m=drM(c.mid),ok=rtAdult(c.mid),v=rtTb(p,c);return`<div class="rtrow">${drFace(c.mid,38)}<div><b>${esc(c.ch||drNm(m))}</b><small>${esc(drNm(m))}</small></div>${!ok?`<em>${AT('Only for actors aged 18 or older','เลือกได้เมื่อนักแสดงอายุ 18 ปีขึ้นไป')}</em>`:open?`<span class="cvchips">${Object.entries(RT_TB).map(([k,x])=>`<button class="cvchip ${v==k?'on':''}" aria-pressed="${v==k}" onclick="rtTbSet('${id}',${c.mid},'${k}')">${AT(x[0],k=='v'?x[1]:`${x[0]} (${x[1]})`)}</button>`).join('')}</span>`:`<em class="on">${v?AT(...RT_TB[v]):'—'}</em>`}</div>`}).join('')}
 ${rtMatch(p)?`<p class="rtpair">💞 ${ps.map(c=>`<b>${nm(c)}</b> <small>${AT(...RT_TB[rtTb(p,c)])}</small>`).join(' × ')}</p><p class="st">${AT('The roles match: fans are a little more interested in this couple.','ตำแหน่งเข้าคู่กัน แฟน ๆ จะสนใจคู่นี้เพิ่มขึ้นเล็กน้อย')}</p>`:open?`<p class="st">${AT('Optional. When every lead has a role and they match, fans are a little more interested.','ไม่บังคับ ถ้าเลือกครบทุกตัวหลักและเข้าคู่กัน แฟน ๆ จะสนใจเพิ่มขึ้นเล็กน้อย')}</p>`:''}</div>`}
{const f=drStep3;drStep3=function(d){let h=f.apply(this,arguments);const a=d.r18?`<p class="acwarn soft" data-notr>🔞 ${AT('18+ production: only actors aged 18 or older.','เรื่องเรต 18+: เลือกได้เฉพาะนักแสดงอายุ 18 ปีขึ้นไป')}</p>`:'';return h.replace('<div class="row"><input placeholder="Search name"',()=>a+rtTbHtml(d)+'<div class="row"><input placeholder="Search name"')}}
{const f=drStep6;drStep6=function(d){return f.apply(this,arguments).replace('<h3>Production Budget</h3>',x=>(d.r18?`<p class="acwarn soft" data-notr>🔞 ${rtRule()}</p>`:'')+x)}}
{const f=V.drdet;V.drdet=function(){let h=f.apply(this,arguments);try{const p=drGet(ui.drd);if(p){const t=`<span class="tag">${DR_TYPES[p.type].n}</span>`;if(p.r18)h=h.replace(t,()=>t+rtTag(p));h=h.replace(/<div class="c"><h3>Production log<\/h3>/,x=>rtTbHtml(p)+rtAgeHtml(p)+x)}}catch(e){console.error(e)}return h}}
// ---- posters: 18+ mark -----------------------------------------------------------------------------------------------------------------------
const rtMark=(p,W=300)=>p.r18?`<g transform="translate(${W-34} 52)"><circle r="17" fill="#d6284b" stroke="#fff" stroke-width="2.5"/><text y="4.5" text-anchor="middle" font-family="Quicksand,sans-serif" font-weight="800" font-size="13" fill="#fff">18+</text></g>`:'';
{const f=drPosterSvg;drPosterSvg=function(p,W){return f.apply(this,arguments)+rtMark(p,W)}}
{const f=acbPosterSvg;acbPosterSvg=function(p,W){return f.apply(this,arguments)+rtMark(p,W)}}
// ---- Acting Booking: outside productions rated 18+ ---------------------------------------------------------------------------------------------
{const f=acbNew;acbNew=function(o){const b=f.apply(this,arguments);try{if(b&&(o&&o.r18||['Crime','Horror','Drama'].includes(b.genre)&&Math.random()<.24)){b.r18=1;b.reach=+Math.max(.08,b.reach*(RT_AUD[b.plat]||.85)).toFixed(2);
  b.roles.forEach(r=>{r.age=r.age?[Math.max(18,r.age[0]),Math.max(21,r.age[1])]:[18,99];if(r.role=='extra'&&r.ar==1)r.ar=0;if(r.role!='extra'&&r.role!='guest'&&r.ar==8)r.ar=2});
  b.ap=b.ap.filter(a=>rtAdult(a.mid)&&!acbReq(b,acbRole(b,a.rk),get(a.mid)).length);if(b.dir&&!b.ap.length)delete b.dir}}catch(e){console.error(e)}return b}}
{const f=acbReq;acbReq=function(b,r,m){const E=f.apply(this,arguments);if(b&&b.r18&&rtAge(m)<18&&!r.age)E.push(AT('Age 18+','อายุ 18 ปีขึ้นไป'));return E}}
{const f=V.xeactd;V.xeactd=function(){let h=f.apply(this,arguments);try{const b=acbGet(ui.acb);if(b&&b.r18)h=h.replace('<div class="acfacts">',()=>`<p class="acwarn soft">🔞 ${AT('Rated 18+: cast and viewers must be 18 or older. Mature themes, no explicit scenes.','เรต 18+: นักแสดงและผู้ชมต้องอายุ 18 ปีขึ้นไป เนื้อหาสำหรับผู้ใหญ่ ไม่มีฉากโจ่งแจ้ง')}</p><div class="acfacts">`)}catch(e){console.error(e)}return h}}
