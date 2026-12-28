// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Mafia Debt Collection (monthly popup)
// -------------------------------------------------------------------------------------
//  On the last day of a month the boss of the Kurogane family visits when the outstanding loans (finLiab().debt, the same
//  number as in Company › Finances) are at least MAF_MIN and have stayed there for more than three calendar months.
//  Only a picture and a line: nothing here writes to anything but S.maf (visit history and used lines), and Math.random
//  is not used, so the game plays exactly the same with or without it.
//  S.maf = {since: day the debt reached MAF_MIN (null = below), n: visits in this streak, log:[{ym,day,debt,l,ex,pr,bg}], used:[line]}
// =====================================================================================
const MAF_MIN=100000000,MAF_T=(en,th)=>UIP.lang=='th'?th:en;let MAF_Q=[],MAF_IN=0;
const mafDebt=()=>{try{return Math.max(0,Math.round(finLiab().debt)||0)}catch(e){return 0}},mafYm=d=>{const t=dayDate(d);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')},mafLast=d=>dayDate(d+1).getDate()==1;
// same day three months later (31 Jan → 30 Apr)
const mafPlus=(d,n)=>{const t=dayDate(d),x=new Date(t.getFullYear(),t.getMonth()+n,1),e=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();return dateDay(new Date(x.getFullYear(),x.getMonth(),Math.min(t.getDate(),e)))};
const mafMonths=d=>{let n=0;while(n<1200&&mafPlus(d,n+1)<=S.day)n++;return n};
// old saves: when did the loans still open today reach the limit? (their monthly balances are kept with each loan)
function mafSince(){const L=(finS().loans||[]).filter(l=>l&&l.st=='active');if(mafDebt()<MAF_MIN)return null;const ev=new Set([S.day]);L.forEach(l=>{ev.add(l.start);(l.hist||[]).forEach(h=>{const[y,m]=h.ym.split('-').map(Number);ev.add(dateDay(new Date(y,m-1,1)))})});
 const at=d=>L.reduce((a,l)=>{if(l.start>d)return a;const k=mafYm(d);let b=l.P;(l.hist||[]).forEach(h=>{if(h.ym<=k)b=h.bal});return a+b},0);let s=S.day;for(const d of[...ev].filter(d=>d<=S.day).sort((a,b)=>b-a)){if(at(d)<MAF_MIN)break;s=d}return s}
function mafS(){let M=S.maf;if(!M||typeof M!='object'||Array.isArray(M))M=S.maf={since:mafSince(),n:0,log:[],used:[]};if(!Array.isArray(M.log))M.log=[];if(!Array.isArray(M.used))M.used=[];M.n=+M.n||0;return M}
function mafTrack(){if(!S)return;const M=mafS();if(mafDebt()<MAF_MIN){M.since=null;M.n=0}else if(M.since==null)M.since=S.day}
const mafDue=()=>{const M=mafS();return M.since!=null&&mafDebt()>=MAF_MIN&&mafLast(S.day)&&S.day>mafPlus(M.since,3)&&!M.log.some(x=>x.ym==mafYm(S.day))};
// ---- what he says -------------------------------------------------------------------------------------------------------------
const mafLv=n=>n<=2?1:n<=6?2:3;
const mafRnd=k=>{let h=2166136261;for(const c of String(k))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return(h>>>0)/4294967296};
function mafLine(n){const M=mafS(),lv=String(mafLv(n)),has={mv:Object.values(S.songs||{}).some(o=>o&&o.mv&&o.mv.st=='published'),cc:(S.cal||[]).some(e=>e&&e.type=='concert'&&e.result)};
 const all=MAF_L.map((l,i)=>i).filter(i=>MAF_L[i][1].includes(lv)&&(!MAF_L[i][3]||has[MAF_L[i][3]]));let L=all.filter(i=>!M.used.includes(i));
 // everything of this level was said: the lines heard longest ago come back first
 if(!L.length)L=all.slice().sort((a,b)=>M.used.lastIndexOf(a)-M.used.lastIndexOf(b)).slice(0,Math.ceil(all.length/3));
 const last=M.log.length?(MAF_L[M.log[M.log.length-1].l]||[])[0]:'',o=L.filter(i=>MAF_L[i][0]!=last);if(o.length)L=o;
 const C=[...new Set(L.map(i=>MAF_L[i][0]))],k=S.day+'|'+(S.co||'')+'|'+M.used.length,c=C[Math.floor(mafRnd('c'+k)*C.length)],P=L.filter(i=>MAF_L[i][0]==c);return P[Math.floor(mafRnd('l'+k)*P.length)]}
const MAF_EX={A:['cold','glare','teeth'],B:['cold','bored','shut'],C:['smirk','grin','bored'],D:['cold','glare','smirk','shut'],E:['rage','teeth','rage'],F:['cold','bored','glare']};
function mafLook(l){const M=mafS(),p=M.log[M.log.length-1]||{},t=MAF_L[l],k=S.day+'|'+l,pk=(L,no,s)=>{const o=L.filter(x=>x!=no);return(o.length?o:L)[Math.floor(mafRnd(s+k)*(o.length||L.length))]},ex=t[0]=='E'&&t[2].includes('!')?'rage':pk(MAF_EX[t[0]],p.ex,'e');
 return{ex,pr:pk(MFA_PR.filter(x=>!(x=='cigar'&&['rage','teeth','grin'].includes(ex))&&!(x=='shades'&&(ex=='shut'||ex=='rage'))),p.pr,'p'),bg:pk(MFA_BG,p.bg,'b')}}
function mafVisit(){const M=mafS();M.n++;const l=mafLine(M.n),x={ym:mafYm(S.day),day:S.day,debt:mafDebt(),n:M.n,m:mafMonths(M.since),l,...mafLook(l)};M.log.push(x);M.used=M.used.filter(i=>i!=l);M.used.push(l);if(M.log.length>240)M.log=M.log.slice(-240);return x}
// ---- the popup -----------------------------------------------------------------------------------------------------------------
function mafHtml(x){const t=(MAF_L[x.l]||MAF_L[0])[2].replace(/\{n\}/g,x.n).replace(/\{m\}/g,x.m),lv=mafLv(x.n);
 return`<div class="mafp" data-notr><div class="mafpic">${mfaSvg({ex:x.ex,pr:x.pr,bg:x.bg,tl:Math.round(mafRnd('t'+x.day)*4-2),zm:1.04+mafRnd('z'+x.day)*.14})}<div class="mafcap"><small>${MAF_T('Kurogane Family · Third Boss','ตระกูลคุโรกาเนะ · หัวหน้ารุ่นที่สาม')}</small><b>${MAF_T('Kurogane Tetsuo','คุโรกาเนะ เท็ตสึโอะ')}</b></div><span class="mafseal" aria-hidden="true">取<br>立</span></div>
 <div class="mafbd"><h2>${lv==1?MAF_T('Debt Collection Notice','แจ้งทวงหนี้'):lv==2?MAF_T('Overdue Debt Notice','ทวงหนี้ค้างชำระ'):MAF_T('Final-Patience Debt Notice','ทวงหนี้ ความอดทนหมดแล้ว')}</h2><p class="mafdt">${jmpFmt(x.day,{day:'numeric',month:'long',year:'numeric'})} · ${MAF_T(`Visit ${x.n}`,`มาเยือนครั้งที่ ${x.n}`)}</p>
 <blockquote lang="th">“${esc(t)}”</blockquote>
 <div class="mafdb"><span>${MAF_T('Outstanding debt','หนี้คงค้าง')}<small>${MAF_T(`unpaid for ${x.m} months`,`ค้างมา ${x.m} เดือน`)}</small></span><b>${yen(x.debt)}</b></div>
 <button class="mafok" onclick="ui.mod=null;render()">${MAF_T('Understood','รับทราบ')}</button></div></div>`}
{const f=modal;modal=function(){const M=ui.mod;if(M&&M.maf)return`<div class="mod t-maf" onclick="if(event.target==this){ui.mod=null;render()}"><div class="mafw" role="dialog" aria-modal="true">${M.h}</div></div>`;return f.apply(this,arguments)}}
// ---- when ----------------------------------------------------------------------------------------------------------------------
{const f=tick;tick=function(){const r=f.apply(this,arguments);try{if(S){mafTrack();if(mafDue())MAF_Q.push({s:S,day:S.day,m:{t:'html',maf:1,h:mafHtml(mafVisit())}})}}catch(e){console.error('mafia',e)}return r}}
// a loan repaid and taken again on the same day starts a new count
{const f=finLoanRepayAll;finLoanRepayAll=function(){const r=f.apply(this,arguments);try{mafTrack()}catch(e){console.error(e)}return r}}
{const f=finLoanTake;finLoanTake=function(){try{mafTrack()}catch(e){console.error(e)}const r=f.apply(this,arguments);try{mafTrack()}catch(e){console.error(e)}return r}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S)mafS()}catch(e){console.error(e)}return r}}
// the day's own results are shown first; with "go to a date" the visit is listed in the summary and does not stop the days
function mafNext(){MAF_Q=MAF_Q.filter(q=>q.s===S);if(!MAF_Q.length||MAF_IN||ui.t||ui.mod||ui.modNext||typeof JMP!='undefined'&&JMP||typeof SAO!='undefined'&&SAO||document.body.classList.contains('gecer-on'))return false;ui.mod=MAF_Q.shift().m;return true}
{const f=adv;adv=function(){MAF_IN++;let r;try{r=f.apply(this,arguments)}finally{MAF_IN--}try{if(typeof JMP!='undefined'&&JMP&&JMP.q){MAF_Q.forEach(q=>{if(q.s===S)JMP.mods.push({d:q.day,m:q.m})});MAF_Q=[]}else if(MAF_Q.length&&mafNext())render()}catch(e){console.error(e)}return r}}
{const f=render;render=function(){try{if(MAF_Q.length&&S)mafNext()}catch(e){console.error(e)}return f.apply(this,arguments)}}
