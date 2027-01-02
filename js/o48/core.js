// =====================================================================================
//  OUT OF 48 · core: state, saves, clock, money, calendar
// -------------------------------------------------------------------------------------
//  A separate game mode. Everything lives in the global O48 and in its own database ("out48"); nothing here reads or writes S,
//  ui, view or the saves of the 48 Mode. Only drawing functions are shared (fig, pt, czr3Tpl, wdCd, lgSvg): they take a person
//  and give a picture. People here have ids above 48,000,000, so a picture can never point to a member of the 48 Mode.
//  State Z = {v, mode:'out48', slot, day, d0, nid, co, money, P people, A acts, G songs, R releases, T tracks on the charts, E events, ...}
// =====================================================================================
window.O48=(()=>{
const O={Z:null,D:{},EV:{},a:{},pg:{},ui:{},ver:1};
// ---- small tools -----------------------------------------------------------------------------------------------------------
O.th=()=>{try{return UIP.lang=='th'}catch(e){return true}};O.L=(en,th)=>O.th()?th:en;O.N=x=>Array.isArray(x)?O.L(x[0],x[1]):x;
O.rnd=()=>Math.random();O.ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));O.pk=L=>L[Math.floor(Math.random()*L.length)];O.ch=p=>Math.random()<p;
O.cl=(x,a,b)=>x<a?a:x>b?b:x;O.gs=(m=0,s=1)=>{let u=0;for(let i=0;i<6;i++)u+=Math.random();return m+s*(u-3)*1.414};
O.wp=(L,f)=>{let t=0;const W=L.map(x=>{const w=Math.max(0,f(x));t+=w;return w});let v=Math.random()*t;for(let i=0;i<L.length;i++)if((v-=W[i])<=0)return L[i];return L[L.length-1]};
O.sh=L=>{const a=L.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
O.sum=(L,f=x=>x)=>L.reduce((a,x)=>a+f(x),0);O.avg=(L,f=x=>x)=>L.length?O.sum(L,f)/L.length:0;
O.esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
O.seed=(s,f)=>{const o=Math.random;let h=(s*2654435761)>>>0||7;Math.random=()=>{h=(h+0x6D2B79F5)>>>0;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};try{return f()}finally{Math.random=o}};
O.n=x=>Math.round(x||0).toLocaleString('en-US');O.k=x=>{x=Math.round(x||0);const a=Math.abs(x);return a>=1e9?(x/1e9).toFixed(a>=1e10?1:2)+'B':a>=1e6?(x/1e6).toFixed(a>=1e7?1:2)+'M':a>=1e4?(x/1e3).toFixed(a>=1e5?0:1)+'K':O.n(x)};
O.y=x=>(x<0?'-':'')+'¥'+O.n(Math.abs(x));O.yk=x=>(x<0?'-':'')+'¥'+O.k(Math.abs(x));O.pc=x=>Math.round(x*100)+'%';
O.clean=(s,n=40)=>String(s||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,n);
// ---- dates -------------------------------------------------------------------------------------------------------------------
const MS=864e5;O.date=d=>new Date(O.Z.d0+d*MS);O.dOf=s=>Math.round((Date.parse(s+'T00:00:00Z')-O.Z.d0)/MS);O.iso=d=>O.date(d).toISOString().slice(0,10);
const MTH=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'],MEN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],DTH=['อา.','จ.','อ.','พ.','พฤ.','ศ.','ส.'],DEN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
O.mon=i=>O.L(MEN[i],MTH[i]);O.dow=d=>O.date(d).getUTCDay();O.dn=i=>O.L(DEN[i],DTH[i]);O.fd=(d,y=1)=>{const t=O.date(d);return t.getUTCDate()+' '+O.mon(t.getUTCMonth())+(y?' '+t.getUTCFullYear():'')};O.fdw=d=>O.dn(O.dow(d))+' '+O.fd(d);
O.ym=d=>O.iso(d).slice(0,7);O.yr=d=>O.date(d).getUTCFullYear();O.md=d=>O.date(d).getUTCDate();O.mo=d=>O.date(d).getUTCMonth();
O.ago=d=>{const n=O.Z.day-d;return n<=0?O.L('today','วันนี้'):n==1?O.L('yesterday','เมื่อวาน'):n<30?O.L(n+' days ago',n+' วันก่อน'):O.fd(d)};
// ---- saves: an own database, three slots and a backup of each ------------------------------------------------------------------
let DB=null;const open=()=>new Promise(ok=>{if(DB)return ok(DB);try{const r=indexedDB.open('out48',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(DB=r.result);r.onerror=()=>ok(null);setTimeout(()=>ok(DB),4000)}catch(e){ok(null)}});
const LS='out48_';O.get=async k=>{const d=await open();if(!d){try{return localStorage.getItem(LS+k)}catch(e){return null}}return new Promise(ok=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>ok(q.result??null);q.onerror=()=>ok(null)})};
O.put=async(k,v)=>{const d=await open();if(!d){try{v==null?localStorage.removeItem(LS+k):localStorage.setItem(LS+k,v);return true}catch(e){return false}}return new Promise(ok=>{const t=d.transaction('kv','readwrite');v==null?t.objectStore('kv').delete(k):t.objectStore('kv').put(v,k);t.oncomplete=()=>ok(true);t.onerror=t.onabort=()=>ok(false)})};
O.SLOTS=3;O.ok=z=>!!z&&z.mode==='out48'&&typeof z.day=='number'&&z.P&&z.A&&z.co;
let busy=null;O.save=async()=>{const Z=O.Z;if(!Z||!Z.slot)return false;const j=JSON.stringify(Z),run=async()=>{const old=await O.get('s'+Z.slot);if(old){let o=null;try{o=JSON.parse(old)}catch(e){}if(o&&o.uid&&o.uid!==Z.uid)await O.put('x'+Z.slot,old);else if(Z.day%7==0)await O.put('b'+Z.slot,old)}const r=await O.put('s'+Z.slot,j);await O.put('i'+Z.slot,JSON.stringify({co:Z.co.n,day:Z.day,d0:Z.d0,money:Z.money,uid:Z.uid,t:Date.now(),col:Z.co.col,acts:Object.values(Z.A).filter(a=>a.own&&a.st!='off').length}));return r};busy=(busy||Promise.resolve()).then(run,run);return busy};
O.info=async()=>{const L=[];for(let i=1;i<=O.SLOTS;i++){let q=null;try{q=JSON.parse(await O.get('i'+i))}catch(e){}L.push(q)}return L};
O.load=async i=>{for(const k of['s','b']){try{const z=JSON.parse(await O.get(k+i));if(O.ok(z)){z.slot=i;O.Z=z;O.fix();return true}}catch(e){console.error('o48 load',e)}}return false};
O.del=async i=>{for(const k of['s','b','i'])await O.put(k+i,null)};
O.exp=()=>JSON.stringify(O.Z);O.imp=async(txt,i)=>{const z=JSON.parse(txt);if(!O.ok(z))return false;z.slot=i;O.Z=z;O.fix();await O.save();return true};
// missing fields of older saves, and references to things that are gone
O.fix=()=>{const Z=O.Z,b=O.blank();for(const k in b)if(Z[k]==null)Z[k]=b[k];for(const id in Z.A){const a=Z.A[id];if(a.own){a.mem=(a.mem||[]).filter(p=>Z.P[p]);for(const p in a.pos||{})if(!a.mem.includes(+p))delete a.pos[p]}}Z.E=Z.E.filter(e=>!e.act||Z.A[e.act]);for(const id in Z.R)if(!Z.A[Z.R[id].act])delete Z.R[id];let mx=Z.nid;['P','A','G','R'].forEach(k=>Object.keys(Z[k]).forEach(i=>{if(+i>=mx)mx=+i+1}));Z.nid=mx};
O.blank=()=>({v:1,mode:'out48',uid:'',slot:0,day:0,d0:0,nid:48000001,co:null,money:0,P:{},A:{},G:{},R:{},T:[],E:[],C:[],aud:[],staff:[],cand:[],fac:{},loan:[],led:{},tx:[],news:[],soc:[],cm:[],dec:[],off:[],roles:[],brands:[],films:[],mer:[],con:[],tour:[],demo:[],forms:[],ch:{},wk:[],mn:[],ye:[],show:{},aw:[],trend:{},rep:{},reg:{},div:{},part:[],pr:[],bp:[],hist:[],set:{eval:1,auto:1},stat:{},inv:0,tw:{},tut:0});
O.id=()=>O.Z.nid++;
// ---- money: one ledger, by month and category -------------------------------------------------------------------------------
O.CAT={dig:['Digital licensing','ลิขสิทธิ์ดิจิทัล'],str:['Streaming','สตรีมมิง'],dl:['Downloads','ดาวน์โหลด'],phy:['Physical albums','อัลบั้ม'],tix:['Concert tickets','บัตรคอนเสิร์ต'],tour:['World tours','เวิลด์ทัวร์'],mer:['Merchandise','สินค้า'],fan:['Fan events','กิจกรรมแฟน'],mem:['Membership','ค่าสมาชิกแฟนคลับ'],brand:['Brand deals','งานแบรนด์'],ad:['Advertising','โฆษณา'],media:['Broadcast and media','งานสื่อ'],act:['Acting','งานแสดง'],ost:['OST','เพลงประกอบ'],lic:['Licensing','ค่าลิขสิทธิ์อื่น'],pub:['Music publishing','ค่าประพันธ์'],part:['Partnerships','พาร์ตเนอร์'],inv:['Investments','ผลตอบแทนการลงทุน'],loan:['Loans received','เงินกู้เข้า'],oth:['Other','อื่น ๆ'],
 sal:['Artist salaries','เงินเดือนศิลปิน'],share:['Artist revenue share','ส่วนแบ่งศิลปิน'],roy:['Royalties to creators','ค่าลิขสิทธิ์ผู้สร้างเพลง'],staff:['Staff salaries','เงินเดือนพนักงาน'],train:['Training','ค่าฝึก'],aud:['Auditions','ออดิชัน'],prod:['Music production','ทำเพลง'],mv:['Music videos','มิวสิกวิดีโอ'],vis:['Visual content','งานภาพ'],man:['Album manufacturing','ผลิตอัลบั้ม'],mkt:['Marketing','การตลาด'],ven:['Venue rental','ค่าสถานที่'],stage:['Concert production','โปรดักชันคอนเสิร์ต'],trav:['Travel','เดินทาง'],hotel:['Accommodation','ที่พัก'],fac:['Facilities','อาคารสถานที่'],law:['Legal','กฎหมาย'],tax:['Taxes','ภาษี'],int:['Loan interest','ดอกเบี้ย'],pay:['Loan repayment','ชำระเงินกู้'],merc:['Merchandise production','ผลิตสินค้า'],act2:['Activity costs','ค่าใช้จ่ายงาน'],biz:['Business expansion','ขยายธุรกิจ'],sign:['Signing fees','ค่าเซ็นสัญญา'],wel:['Care and health','ดูแลสุขภาพ']};
O.pay=(amt,cat,txt,ref)=>{amt=Math.round(amt);if(!amt)return;const Z=O.Z,m=O.ym(Z.day),q=Z.led[m]=Z.led[m]||{i:{},e:{},a:{}},w=amt>0?q.i:q.e;Z.money+=amt;w[cat]=(w[cat]||0)+Math.abs(amt);if(ref){const a=q.a[ref]=q.a[ref]||[0,0];a[amt>0?0:1]+=Math.abs(amt);const A=Z.A[ref];if(A){A.inc=(A.inc||0)+(amt>0?amt:0);A.exp=(A.exp||0)+(amt<0?-amt:0)}}if(txt&&Math.abs(amt)>=10000){Z.tx.unshift([Z.day,amt,cat,txt]);if(Z.tx.length>240)Z.tx.length=240}};
O.can=x=>O.Z.money>=x;
O.need=x=>{if(O.can(x))return true;O.toast(O.L(`Not enough money: ${O.yk(x)} needed, ${O.yk(O.Z.money)} in the account.`,`เงินไม่พอ ต้องใช้ ${O.yk(x)} มีอยู่ ${O.yk(O.Z.money)}`),1);return false};
// ---- reading people, acts ------------------------------------------------------------------------------------------------------
O.p=id=>O.Z.P[id];O.act=id=>O.Z.A[id];O.own=()=>Object.values(O.Z.A).filter(a=>a.own&&a.st!='off');O.live=()=>O.own().filter(a=>a.deb!=null&&a.deb<=O.Z.day);O.riv=()=>Object.values(O.Z.A).filter(a=>!a.own&&a.st!='off');
O.ppl=st=>Object.values(O.Z.P).filter(p=>p.st==st);O.age=(p,d=O.Z.day)=>{const t=O.date(d),b=p.bd.split('-').map(Number);let a=t.getUTCFullYear()-b[0];if(t.getUTCMonth()+1<b[1]||(t.getUTCMonth()+1==b[1]&&t.getUTCDate()<b[2]))a--;return a};
O.pn=p=>p?p.sn||p.n:'?';O.cur=a=>a.mem.filter(i=>{const p=O.p(i);return p&&p.st=='artist'});O.up=a=>O.cur(a).filter(i=>!O.p(i).hia);
O.mems=a=>a.own?O.cur(a).map(O.p):a.mem;
// ---- calendar: a day holds at most one full day of work per person -------------------------------------------------------------
// e = {id,k,d,n days,h load a day (0.35 / 0.5 / 1),who:[people],act,city,t title,x data}
O.evOn=(pid,d)=>O.Z.E.filter(e=>!e.off&&d>=e.d&&d<e.d+e.n&&e.who&&e.who.includes(pid));
O.dayL=(pid,d)=>O.sum(O.evOn(pid,d),e=>e.h);
O.clash=(who,d,n,h,city,skip)=>{const out=[],home=O.Z.co.hq;for(const pid of who)for(let i=0;i<n;i++){const L=O.evOn(pid,d+i).filter(e=>e.id!=skip);if(O.sum(L,e=>e.h)+h>1.001){out.push({p:pid,d:d+i,e:L[0],why:'busy'});break}
  const c=city||home,far=x=>(x||home)!=c;if(L.some(e=>e.h>0&&e.k!='rest'&&far(e.city))){out.push({p:pid,d:d+i,e:L.find(e=>far(e.city)),why:'city'});break}
  if(i==0||i==n-1){const side=i==0?d-1:d+n,Q=O.evOn(pid,side).filter(e=>e.id!=skip&&e.k!='rest'&&e.h>=.5&&far(e.city)&&(D_FAR(e.city||home)||D_FAR(c)));if(Q.length){out.push({p:pid,d:side,e:Q[0],why:'travel'});break}}}return out};
const D_FAR=c=>{const q=O.D.city&&O.D.city[c];return q?q.r!=(O.D.city[O.Z.co.hq]||{}).r:false};
O.clashT=c=>{const p=O.p(c.p),e=c.e;return`${O.pn(p)} · ${O.fd(c.d,0)} · ${e?O.evT(e):''} ${c.why=='travel'?O.L('(no time to travel)','(เดินทางไม่ทัน)'):c.why=='city'?O.L('(another city)','(อยู่คนละเมือง)'):''}`};
O.evT=e=>e.t?O.N(e.t):O.N((O.D.ek[e.k]||[e.k,e.k]));
O.add=(k,d,o={})=>{const e={id:O.id(),k,d,n:1,h:1,who:[],...o};O.Z.E.push(e);return e};
// first day from d on which everybody is free for n days
O.free=(who,d,n,h=1,city,max=120)=>{for(let i=0;i<max;i++)if(!O.clash(who,d+i,n,h,city).length)return d+i;return null};
// ---- one day --------------------------------------------------------------------------------------------------------------------
O.steps=[];O.onDay=(pri,f)=>{O.steps.push([pri,f]);O.steps.sort((a,b)=>a[0]-b[0])};O.MON=[];O.onMonth=f=>O.MON.push(f);
O.block=()=>{const Z=O.Z;return Z.dec.find(x=>x.until<=Z.day)||null};
O.tick=()=>{const Z=O.Z;Z.day++;O.note=[];Z.E.forEach(e=>{if(!e.off&&Z.day>=e.d&&Z.day<e.d+e.n){const h=O.EV[e.k];if(h&&h.day)try{h.day(e,Z.day-e.d)}catch(x){console.error('o48 event',e.k,x)}if(h&&h.end&&Z.day==e.d+e.n-1&&!e.done){e.done=1;try{h.end(e)}catch(x){console.error('o48 event',e.k,x)}}}});
 for(const[,f]of O.steps)try{f(Z.day)}catch(x){console.error('o48 day',x)}if(O.md(Z.day)==1)for(const f of O.MON)try{f(Z.day)}catch(x){console.error('o48 month',x)}
 if(Z.day%7==0)Z.E=Z.E.filter(e=>e.d+e.n>Z.day-45||e.keep)};
// advance: stops for decisions that end today and for what the player should see
O.run=async(n,stop)=>{const Z=O.Z;let i=0;O.stopT='';const t0=performance.now();for(;i<n;i++){if(O.block()){O.stopT='dec';break}O.tick();if(O.pop&&O.pop.length&&stop){i++;break}if(i%4==3&&performance.now()-t0>250)await new Promise(r=>setTimeout(r))}await O.save();return i};
O.pop=[];O.show=(o)=>{O.pop.push(o)};
O.hist=(ref,txt,k='')=>{const q=O.Z.A[ref]||O.Z.P[ref];if(!q)return;(q.hist=q.hist||[]).push([O.Z.day,txt,k])};
O.repu=(k,v)=>{const r=O.Z.rep;r[k]=O.cl((r[k]??40)+v,0,100)};O.REP={art:['Artist success','ความสำเร็จศิลปิน',.22],mus:['Music quality','คุณภาพเพลง',.16],man:['Management','การบริหาร',.12],care:['Artist treatment','การดูแลศิลปิน',.14],pub:['Public perception','ภาพลักษณ์',.14],fin:['Financial stability','ความมั่นคงการเงิน',.1],awd:['Awards','รางวัล',.12]};
O.rep=()=>{const r=O.Z.rep;let s=0;for(const k in O.REP)s+=(r[k]??(k=='awd'?5:35))*O.REP[k][2];return O.cl(s-(r.scan||0),0,100)};
O.toast=(t,bad)=>{const e=document.querySelector('.o48 .otoast');if(!e)return;e.textContent=t;e.className='otoast on'+(bad?' bad':'');clearTimeout(O._tt);O._tt=setTimeout(()=>e.className='otoast',3000)};
return O})();
