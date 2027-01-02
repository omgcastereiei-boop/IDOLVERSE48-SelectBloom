// =====================================================================================
//  Thai voice for male members ("ครับ / ผม")
//  Every Thai line members say is written once, in the female voice (ค่ะ / คะ, หนู / ฉัน). After the screen is
//  rendered and translated, lines spoken by a male member (m.gender 'm', male NPC idols too) are turned into the
//  male voice. The speaker is data-vm="member id" on the element, else the member named on the same card, or the name in front of the line ("Ren: …").
//  Lines of female members, the ceremony hosts and fans are not touched, and nothing is written into the save.
// =====================================================================================
const VM_RE=/ค่ะ|คะ(?!แนน)|ค่าา|หนู|ฉัน(?!ท)/;
const vmConv=s=>s.replace(/(?:ห-หนู|ฉ-ฉัน)/g,'ผ-ผม').replace(/ดิฉัน|หนู(?!น้อย)|ฉัน(?!ท)/g,'ผม').replace(/ค่ะ|คะ(?!แนน)|ค่าา+/g,'ครับ');
// names the player typed in Thai (a song called “ฉันรักเธอ”) stay as typed inside the line
function thMan(s,own){const L=(own||[]).filter(n=>s.includes(n));if(!L.length)return vmConv(String(s));return s.split(new RegExp('('+L.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')')).map((x,i)=>i%2?x:vmConv(x)).join('')}
// who is male among everybody who can speak: name → 1 (male) / 0
let VM_N={k:null,m:null,re:null,any:false};
function vmNames(){const M=new Map();let any=false;const add=(n,g)=>{n=typeof n=='string'?n.trim():'';if(n.length>1&&!M.has(n))M.set(n,g)};
 [...(S.members||[]),...(S.alumni||[])].forEach(m=>{const g=m.gender=='m'?1:0;if(g)any=true;add(m.stage,g);add(m.name,g)});
 (S.auds||[]).forEach(a=>(a.cands||[]).forEach(c=>{const g=c.gender=='m'?1:0;if(g)any=true;add(c.name,g)}));
 const A=S.ind&&S.ind.A;if(A)Object.values(A).forEach(a=>{if(!a)return;const g=a.sex=='m'?1:0;(a.mx||[]).forEach(x=>add(x&&x.nm,x&&x.sex?(x.sex=='m'?1:0):g))});
 try{const E=[null,...(((S.ge||{}).list)||[])];E.forEach(e=>{add(gehSpec(e,'f').n,0);add(gehSpec(e,'m').n,1)})}catch(x){}
 // documentaries and radio talk use the given name alone
 const F=new Map();[...(S.members||[]),...(S.alumni||[])].forEach(m=>[m.stage,m.name].forEach(n=>{const w=String(n||'').trim().split(/\s+/)[0],g=m.gender=='m'?1:0;if(w.length>1)F.set(w,F.has(w)&&F.get(w)!=g?-1:g)}));F.forEach((g,n)=>{if(g>=0)add(n,g)});
 const k=[...M].map(x=>x[0]+x[1]).join('|');if(k===VM_N.k)return VM_N;const E=[...M.keys()].sort((a,b)=>b.length-a.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
 return VM_N={k,m:M,re:E.length?new RegExp('(?:^|[^A-Za-z0-9])('+E.join('|')+')(?![A-Za-z0-9])','g'):null,any:any||[...M.values()].includes(1)}}
const vmLast=(t,N)=>{let r=null,x;N.re.lastIndex=0;while((x=N.re.exec(t)))r=x[1];return r};
const vmFirst=(t,N)=>{N.re.lastIndex=0;const x=N.re.exec(t);return x?x[1]:null};
// fans' posts and comments, the interviewer's questions and BLOOM SOCIAL (it has its own male voice) stay as they are
const VM_SKIP='.gls,.gehcards,svg,script,style,textarea,input,select,.orgfan,.cmt,.cmx,.cmrp,.cmreps,.cmtopic,.cmpop,.svtalk,.dcq,[class^="bs"],#guide,[data-fan]';
function vmSpeaker(n,N,root){const own=/^\s*([^:“”]{2,40}):\s/.exec(n.nodeValue);if(own){const w=vmFirst(own[1],N);if(w)return w}
 let c=n,e=n.parentElement;for(let i=0;e&&i<9;i++,c=e,e=e.parentElement){let b='',a='',seen=false;for(const z of e.childNodes){if(z===c){seen=true;continue}if(z.nodeName=='svg'||z.nodeName=='SCRIPT')continue;if(seen)a+=' '+z.textContent;else b+=' '+z.textContent}
  const w=vmLast(b,N)||vmFirst(a,N);if(w)return w;if(e===root)break}
 const t=n.nodeValue,q=t.search(/[“"]/);return q>0?vmLast(t.slice(0,q),N):null}
function vmApply(root){try{if(i18nLang()!='th'||!S||!S.members)return;root=root||document.getElementById('app');if(!root)return;let N=null;
 const W=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,n=>n.nodeName=='svg'||n.nodeName=='SCRIPT'||n.nodeName=='STYLE'?NodeFilter.FILTER_REJECT:n.nodeType==3?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP),L=[];while(W.nextNode())if(VM_RE.test(W.currentNode.nodeValue))L.push(W.currentNode);if(!L.length)return;N=vmNames();if(!N.any||!N.re)return;let own=[];try{const[H,Q]=i18nNameList(VM_RE);own=[...H,...Q].sort((a,b)=>b.length-a.length)}catch(e){}
 L.forEach(n=>{const p=n.parentElement;if(!p||p.closest(VM_SKIP)||(p.closest('button,h1,h2,h3,h4,label,.locb')&&!/ค่ะ|คะ(?!แนน)/.test(n.nodeValue)))return;const vm=p.closest('[data-vm]');if(vm){const id=+vm.dataset.vm,m=S.members.find(z=>z.id==id)||(S.alumni||[]).find(z=>z.id==id);if(m){if(m.gender=='m')n.nodeValue=thMan(n.nodeValue,own);return}}const aw=p.closest('.awsp');if(aw&&aw.querySelector('.awini.host'))return;const w=vmSpeaker(n,N,root);if(window.VMLOG)VMLOG.push([w,n.nodeValue.slice(0,90),(()=>{let q=p,o=[];for(let i=0;q&&i<4;i++,q=q.parentElement)o.push(q.tagName.toLowerCase()+'.'+q.className);return o.join(' < ')})()]);if(w&&N.m.get(w))n.nodeValue=thMan(n.nodeValue,own)})}catch(e){console.error(e)}}
// every change of the page (screens, pop-ups, ceremony overlays, messages) is checked once before it is painted
{const go=()=>{vmApply(document.body);ob.takeRecords()},ob=new MutationObserver(R=>{if(i18nLang()!='th')return;for(const r of R){const t=r.target;if(!(t.nodeType==1?t:t.parentElement||document.body).closest('svg'))return go()}});
 ob.observe(document.body,{childList:true,subtree:true,characterData:true})}
