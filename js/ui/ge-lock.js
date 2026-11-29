// General Election × contracts
//  · A member registered in a confirmed General Election cannot graduate until its results are announced (ceremony):
//    graduation announcements wait, an announced last day is moved after the ceremony, a contract that would end
//    before it is extended to 30 days after the ceremony.
//  · A member whose contract ends within 3 months (and is not renewed) cannot register.
const GEL_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const gelCtOut=m=>!!(m&&m.ct&&!m.ct.next&&m.ct.end!=null&&m.ct.end-S.day<=90&&m.status!='graduated');
function gelCer(e){return(e.cer&&e.cer.day)||e.cerDay||e.vEnd||S.day}
function gelRun(mid){try{return(geS().list||[]).find(e=>e&&e.st!='done'&&e.st!='setup'&&(e.parts||[]).includes(mid))||null}catch(x){return null}}
{const f=geTog;geTog=function(id){const m=get(id),e=geActive();if(gelCtOut(m)&&e&&!e.parts.includes(id))return toast(GEL_T(`${m.name}'s contract ends within 3 months — she cannot run in a General Election.`,`สัญญาของ ${m.name} จะหมดภายใน 3 เดือน จึงลงเลือกตั้งไม่ได้`),'err');return f.apply(this,arguments)}}
{const f=geAll;geAll=function(on){const r=f.apply(this,arguments);try{const e=geActive();if(on&&e&&e.st=='setup'){e.parts=e.parts.filter(id=>!gelCtOut(get(id)));render()}}catch(x){}return r}}
{const f=geSetupHtml;geSetupHtml=function(e){try{if(e&&e.st=='setup')e.parts=e.parts.filter(id=>!gelCtOut(get(id)))}catch(x){}let h=f.apply(this,arguments);
 try{S.members.filter(gelCtOut).forEach(m=>{if(e&&e.parts.includes(m.id))return;h=h.replace(new RegExp(`(<button class="gepm[^"]*")([^>]*onclick="geTog\\(${m.id}\\)">[\\s\\S]*?)<i>[^<]*</i></button>`),`$1 disabled$2<i>${GEL_T('Contract ends soon','สัญญาใกล้หมด')}</i></button>`)})}catch(x){console.error(x)}return h}}
{const f=ctAnnounce;ctAnnounce=function(m,o){try{const e=m&&gelRun(m.id);if(e&&!(o&&o.kind=='dismiss')){const cd=gelCer(e);if(m.ct&&m.ct.end<cd+30)m.ct.end=cd+30;
  if(!(o&&o.quiet))toast(GEL_T(`${m.name} is running in the General Election — she can graduate only after the results (${jd(cd)}).`,`${m.name} ลงเลือกตั้งอยู่ จะแกรดได้หลังประกาศผล (${jd(cd)})`),'err');return null}}catch(x){console.error(x)}return f.apply(this,arguments)}}
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{(geS().list||[]).forEach(e=>{if(!e||e.st=='done'||e.st=='setup')return;const cd=gelCer(e);(e.parts||[]).forEach(id=>{const m=get(id);if(!m)return;if(m.grad&&m.status!='graduated'&&m.grad.target!=null&&m.grad.target<=cd)m.grad.target=cd+1;if(m.ct&&m.ct.end<cd+30)m.ct.end=cd+30})})}catch(x){console.error('ge-lock',x)}return r}}
