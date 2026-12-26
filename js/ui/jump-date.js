// =====================================================================================
//  Go to a date: pick day / month / year and the game plays every day up to it.
// -------------------------------------------------------------------------------------
//  · Every day is a normal "Next day" (adv(1)): nothing is skipped or simplified. The screen is not redrawn between the
//    days, a progress bar is shown and the player can stop at any day.
//  · Result windows that would have opened on the way are kept and listed at the end, with their dates.
//  · Option: stop on the first day that has a result window or an important notice.
// =====================================================================================
const JMP_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en,JMP_MAX=3653;
let JMP=null; // the running jump
const jmpFmt=(d,o)=>dayDate(d).toLocaleDateString(UIP.lang=='th'?'th-TH-u-ca-gregory':'en-GB',o||{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const jmpDim=(y,m)=>new Date(y,m+1,0).getDate();
const jmpDay=J=>dateDay(new Date(J.y,J.m,Math.min(J.d,jmpDim(J.y,J.m))));
function jmpSetDay(day){day=Math.max(S.day+1,Math.min(S.day+JMP_MAX,day));const t=dayDate(day);ui.jmp={y:t.getFullYear(),m:t.getMonth(),d:t.getDate()}}
function jmpRedraw(){if(ui.mod&&ui.mod.jmp=='pick'){ui.mod.h=jmpHtml();render()}}
function jmpOpen(){if(!S||JMP||ADVL_ON)return;if(!ui.jmp||jmpDay(ui.jmp)<=S.day)jmpSetDay(S.day+1);ui.mod={t:'html',jmp:'pick',h:jmpHtml()};render()}
function jmpSet(k,v){ui.jmp[k]=+v;ui.jmp.d=Math.min(ui.jmp.d,jmpDim(ui.jmp.y,ui.jmp.m));jmpRedraw()}
function jmpQuick(k){const t=dayDate(S.day);jmpSetDay(k=='eom'?dateDay(new Date(t.getFullYear(),t.getMonth()+(new Date(t.getFullYear(),t.getMonth(),t.getDate()+1).getMonth()!=t.getMonth()?2:1),0)):k=='m'?dateDay(new Date(t.getFullYear(),t.getMonth()+1,Math.min(t.getDate(),jmpDim(t.getFullYear(),t.getMonth()+1)))):k=='y'?dateDay(new Date(t.getFullYear()+1,t.getMonth(),Math.min(t.getDate(),jmpDim(t.getFullYear()+1,t.getMonth())))):S.day+(+k));jmpRedraw()}
function jmpAgenda(to){try{const E=gcalEvents(S.day+1,to),L=[];let th=0;Object.keys(E).map(Number).sort((a,b)=>a-b).forEach(d=>E[d].forEach(x=>{if(x.c=='th')th++;else{const p=L.find(z=>z.t==x.t&&z.d1==d-1);if(p)p.d1=d;else L.push({d,d1:d,t:x.t})}}));return{L,th}}catch(e){return{L:[],th:0}}}
function jmpHtml(){const J=ui.jmp,to=jmpDay(J),n=to-S.day,ok=n>0&&n<=JMP_MAX,y0=dayDate(S.day).getFullYear(),op=(v,l,s)=>`<option value="${v}" ${v==s?'selected':''}>${l}</option>`;
 const A=ok?jmpAgenda(to):{L:[],th:0},N=6;
 return`<h2 class="ht">${JMP_T('Go to a date','ไปยังวันที่')}</h2><p class="st">${JMP_T('Today','วันนี้')}: <b>${jmpFmt(S.day)}</b></p>
 <div class="jmpsel"><label>${JMP_T('Day','วัน')}<select onchange="jmpSet('d',this.value)">${[...Array(jmpDim(J.y,J.m)).keys()].map(i=>op(i+1,i+1,J.d)).join('')}</select></label>
 <label>${JMP_T('Month','เดือน')}<select onchange="jmpSet('m',this.value)">${[...Array(12).keys()].map(i=>op(i,new Date(2026,i,1).toLocaleDateString(UIP.lang=='th'?'th-TH':'en-GB',{month:'long'}),J.m)).join('')}</select></label>
 <label>${JMP_T('Year','ปี (ค.ศ.)')}<select onchange="jmpSet('y',this.value)">${[...Array(11).keys()].map(i=>op(y0+i,y0+i,J.y)).join('')}</select></label></div>
 <div class="row jmpq">${[['7',JMP_T('+7 days','+7 วัน')],['eom',JMP_T('End of month','สิ้นเดือน')],['m',JMP_T('+1 month','+1 เดือน')],['y',JMP_T('+1 year','+1 ปี')]].map(([k,l])=>`<button class="b s" onclick="jmpQuick('${k}')">${l}</button>`).join('')}</div>
 ${ok?`<div class="c jmpag"><b>${jmpFmt(to,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</b><p class="st">${JMP_T(`${n.toLocaleString()} day(s) will be played`,`เกมจะเดินไป ${n.toLocaleString()} วัน`)}${A.th?` · ${JMP_T(`${A.th} Theater show(s)`,`การแสดงเธียเตอร์ ${A.th} รอบ`)}`:''}</p>
 ${A.L.length?`<b class="jmpah">${JMP_T('Scheduled on the way','ตารางงานระหว่างทาง')}</b><ul class="ms">${A.L.slice(0,N).map(x=>`<li>${jmpFmt(x.d,{day:'numeric',month:'short'})}${x.d1>x.d?'–'+jmpFmt(x.d1,{day:'numeric',month:'short'}):''} · ${esc(x.t)}</li>`).join('')}${A.L.length>N?`<li>${JMP_T(`and ${A.L.length-N} more`,`และอีก ${A.L.length-N} รายการ`)}</li>`:''}</ul>`:''}</div>`
 :`<p class="st thwarn">${n<=0?JMP_T('Choose a date after today. To go back, use the Back button.','เลือกวันหลังจากวันนี้ ถ้าจะย้อนกลับให้กดปุ่มย้อนเวลา'):JMP_T('Up to 10 years at a time.','ไปได้ครั้งละไม่เกิน 10 ปี')}</p>`}
 <label class="plnm jmpst"><input type="checkbox" ${UIP.jmpStop?'checked':''} onchange="UIP.jmpStop=this.checked?1:0;try{localStorage.setItem('iv48ui',JSON.stringify(UIP))}catch(e){}"> ${JMP_T('Stop when there is a result or an important notice','หยุดเมื่อมีผลลัพธ์หรือเรื่องสำคัญ')}</label>
 ${dcnSetHtml()}
 <div class="row"><button class="b p" ${ok?'':'disabled'} onclick="jmpGo(${to})">${JMP_T('Go to this date','ไปวันนี้เลย')}</button></div>`}
// ---- playing the days --------------------------------------------------------------------------------------------------------
{const f=render;render=function(){if(JMP&&JMP.q)return;if(ui.mod&&ui.mod.jmp=='sum'&&ui.modNext&&ui.modNext.jmp=='sum')ui.modNext=null;return f.apply(this,arguments)}}
{const f=toast;toast=function(t,k){if(JMP&&JMP.q){const x=String(t);if(!JMP.msg.some(z=>z.t==x))JMP.msg.push({d:S.day,t:x,k});if(JMP.msg.length>60)JMP.msg.shift();return}return f.apply(this,arguments)}}
function jmpTake(J){let got=0;[ui.mod,ui.modNext].forEach(m=>{if(m){J.mods.push({d:S.day,m});got=1}});ui.mod=null;ui.modNext=null;return got}
function jmpGo(to){if(!S||JMP||ADVL_ON||!(to>S.day)||to>S.day+JMP_MAX)return;ADVL_ON=1;ui.mod=null;ui.modNext=null;const J=JMP={q:1,from:S.day,to,stop:0,mods:[],msg:[],money:S.money,fans:+S.fans||0,g:S,dk:dcnKnown(),dc:[]};tmbTake('j');
 let el=document.getElementById('advload');if(!el){el=document.createElement('div');el.id='advload';el.setAttribute('data-notr','1');document.body.appendChild(el)}
 el.innerHTML=`<div class="advlbox" role="status"><div class="advlspin"></div><b>${JMP_T('Going to','กำลังไปวันที่')} ${jmpFmt(to)}</b><span id="jmpnow">${jmpFmt(S.day)}</span><div class="jmpbar"><i id="jmpi"></i></div><small id="jmpleft">&nbsp;</small><button class="b" onclick="if(JMP)JMP.stop=1;this.disabled=true">${JMP_T('Stop here','หยุดตรงนี้')}</button></div>`;el.className='on';
 const NQ=()=>['geN','wlN','ssvN','blN'].reduce((a,k)=>a+((ui[k]||[]).length),0);let q0=NQ();const t0=performance.now();
 const step=()=>{const t=performance.now();
  try{while(S===J.g&&S.day<to&&!J.stop){const d=S.day;adv(1);if(S.day<=d){J.stop=2;break}
   const got=jmpTake(J),q=NQ();J.dc=dcnNew(J.dk);if(J.dc.length)J.stop=4;else if(UIP.jmpStop&&(got||q>q0))J.stop=3;if(!J.stop&&S.day<to&&to-S.day<400&&dt().getDate()==1)tmbTake('m');q0=q;if(performance.now()-t>90)break}}catch(e){console.error('jump',e);J.stop=2}
  if(S!==J.g||S.day>=to||J.stop)return setTimeout(()=>jmpEnd(J,el),30);
  const n=S.day-J.from,all=to-J.from,left=Math.ceil((performance.now()-t0)/n*(all-n)/1000),e=id=>document.getElementById(id);
  if(e('jmpnow')){e('jmpnow').textContent=jmpFmt(S.day);e('jmpi').style.width=(n/all*100).toFixed(1)+'%';e('jmpleft').textContent=`${n.toLocaleString()} / ${all.toLocaleString()} ${JMP_T('days','วัน')}${n>5?` · ${JMP_T(`about ${left}s left`,`เหลือประมาณ ${left} วินาที`)}`:''}`}
  setTimeout(step,12)};
 requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(step,16)))}
function jmpEnd(J,el){J.q=0;JMP=null;ADVL_ON=0;el.className='';setTimeout(()=>{if(!ADVL_ON)el.innerHTML=''},250);if(S!==J.g)return render();
 ui.jmpR=J;delete J.g;try{MB.stack=[];MB.from=null;MB.last=null}catch(e){}J.at=S.day;J.money1=S.money;J.fans1=+S.fans||0;ui.mod={t:'html',jmp:'sum',h:jmpSumHtml()};render()}
const jmpTitle=m=>{let x='';if(m.h){const q=/<h[23][^>]*>([\s\S]*?)<\/h[23]>/.exec(m.h);x=(q?q[1]:m.h).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,70)}return x||(m.t=='rsres'?JMP_T('Roadshow results','ผลโรดโชว์'):m.t=='hsres'&&m.P&&m.P.fmt=='two'?JMP_T('2-Shot Event results','ผลงาน 2-Shot'):m.t=='hsres'?JMP_T('Handshake event results','ผลงานจับมือ'):JMP_T('Results','ผลลัพธ์'))};
function jmpSumHtml(){const J=ui.jmpR,sg=(v,f)=>`<b class="${v<0?'dn':'up'}">${v<0?'−':'+'}${f(Math.abs(v))}</b>`,M=J.mods.slice(-60).reverse(),T=J.msg.slice(-30).reverse();
 return`<h2 class="ht">${jmpFmt(J.at,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</h2>
 <p class="st">${J.at>=J.to?JMP_T('Arrived at the chosen date.','ถึงวันที่เลือกแล้ว'):J.stop==4?JMP_T('Stopped: your decision is needed.','หยุดเพราะมีเรื่องที่ต้องตัดสินใจ'):J.stop==3?JMP_T('Stopped: something needs your attention.','หยุดเพราะมีผลลัพธ์หรือเรื่องสำคัญ'):J.stop==2?JMP_T('Stopped because of a problem.','หยุดเพราะมีข้อผิดพลาด'):JMP_T('Stopped by you.','หยุดตามที่คุณกด')} ${JMP_T(`${J.at-J.from} day(s) played.`,`เดินไป ${(J.at-J.from).toLocaleString()} วัน`)}</p>
 ${J.dc&&J.dc.length&&S.day==J.at?`<div class="dcnb">${dcnRows(J.dc)}</div>`:''}
 <div class="row jmpkv"><span>${JMP_T('Money','เงิน')} ${sg(J.money1-J.money,yen)}</span><span>${JMP_T('Fans','แฟนคลับ')} ${sg(J.fans1-J.fans,v=>v.toLocaleString())}</span></div>
 ${M.length?`<h3>${JMP_T('Results on the way','ผลลัพธ์ระหว่างทาง')} (${J.mods.length})</h3><div class="jmpl">${M.map(x=>`<button class="jmpi" onclick="jmpView(${J.mods.indexOf(x)})"><small>${jmpFmt(x.d,{day:'numeric',month:'short',year:'numeric'})}</small><b>${esc(tr(jmpTitle(x.m)))}</b><i>›</i></button>`).join('')}</div>`:''}
 ${T.length?`<details><summary>${JMP_T('Messages','ข้อความระหว่างทาง')} (${T.length})</summary><ul class="ms">${T.map(x=>`<li>${jmpFmt(x.d,{day:'numeric',month:'short'})} · ${esc(tr(x.t))}</li>`).join('')}</ul></details>`:''}
 <div class="row">${J.at<J.to?`<button class="b p" onclick="jmpGo(${J.to})">${JMP_T('Continue to','ไปต่อถึง')} ${jmpFmt(J.to,{day:'numeric',month:'short',year:'numeric'})}</button>`:''}</div>`}
// a kept window opens over the summary; closing it returns to the summary
function jmpView(i){const x=ui.jmpR&&ui.jmpR.mods[i];if(!x)return;ui.modNext={t:'html',jmp:'sum',h:jmpSumHtml()};ui.mod=x.m;render()}
// ---- header: calendar button next to +7, and the date itself -------------------------------------------------------------------
{const f=chrome;chrome=function(){let h=f.apply(this,arguments);try{const l=JMP_T('Go to a date','ไปยังวันที่');h=h.replace(/(<button class="b s" onclick="advUI\(7\)"[^>]*>\+7<\/button>)/,`$1<button class="b s jmpbtn" onclick="jmpOpen()" title="${l}" aria-label="${l}">${ico('cal')}</button>`).replace('<span class="hp cal"',`<span role="button" tabindex="0" onclick="jmpOpen()" class="hp cal"`)}catch(e){}return h}}
// the Community pop-up does not cover the progress screen or the summary (new posts stay marked in Community)
if(typeof nvCmPop=='function'){const f=nvCmPop;nvCmPop=function(){if(JMP||(ui.mod&&ui.mod.jmp))return;return f.apply(this,arguments)}}
{const f=jmpGo;jmpGo=function(){try{nvCmPopClose()}catch(e){}return f.apply(this,arguments)}}
