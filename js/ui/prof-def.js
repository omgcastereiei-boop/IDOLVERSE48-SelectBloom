// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Default profile costume & election frame switch
//  · Audition page: every group can have a default profile costume (one for the female base, one for the male base).
//    A member of the group wears it on her profile until a release gives her a costume of her own.
//    S.pdc = { [group id]: { on, f:{p,day}, m:{p,day} } } — read live, so a changed design shows at once.
//  · New members never take over a costume of a single that was released before they joined (see profSync).
//  · Election frames on portraits can be switched off (S.set.noGef). The big Member Profile always keeps its frame.
// =====================================================================================
const PDC_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const pdcG=(gid,mk)=>{if(!S||gid==null)return null;if(mk){S.pdc=S.pdc||{};return S.pdc[gid]=S.pdc[gid]||{on:1}}return(S.pdc&&S.pdc[gid])||null};
const pdcSex=m=>{const a=m&&m.ap;return mlIs(a)||(!(a&&a.gd)&&mGd(m)=='m')?'m':'f'};
// the default costume this member would wear (null: none, or she is not a member of the company)
function pdcOf(m){if(!S||!S.pdc||!m||m.id==null||m.group==null)return null;const G=S.pdc[m.group];if(!G||!G.on)return null;const d=G[pdcSex(m)];if(!d||!d.p)return null;const x=get(m.id);return x&&x.group==m.group&&x.name==m.name?d.p:null}
{const f=apEff;apEff=function(m){const a=f.apply(this,arguments);try{if(!a||!m||m._x||(a.cd&&a.cd!==(m.ap||{}).cd))return a;/* male members carry a starter outfit in m.ap.cd: the default goes over it */const p=pdcOf(m);if(!p)return a;return{...a,cd:typeof mrTag=='function'?mrTag(m,a,p):p}}catch(e){return a}}}
// saves made before: a recruit who was dressed in a single from before she joined goes back to the default
function pdcFix(){let n=0;const old=(m,h)=>h&&h.rid&&h.kind=='single'&&m.joined!=null&&(h.day??0)<m.joined;S.members.forEach(m=>{if(old(m,m.profCz)){m.profCz=null;n++}if(Array.isArray(m.czHist)&&m.czHist.some(h=>old(m,h)))m.czHist=m.czHist.filter(h=>!old(m,h))});return n}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S&&S.members)pdcFix()}catch(e){console.error(e)}return r}}
// ---- the card on the Audition page -----------------------------------------------------------------------------------------------
function pdcModel(gid,sex){const L=S.members.filter(m=>m.group==gid&&m.status!='graduated'&&pdcSex(m)==sex);if(L.length)return L[L.length-1];
 ui.pdcX=ui.pdcX||{};if(!ui.pdcX[sex]){let a=rapp();if(sex=='m'&&typeof gdrMaleAp=='function')a=gdrMaleAp(a);ui.pdcX[sex]={id:-7,name:PDC_T('Model','หุ่นตัวอย่าง'),gender:sex,hue:330,group:null,aff:{},traits:[],ap:a}}return ui.pdcX[sex]}
const pdcSexes=g=>{const t=gGd(g);return t=='m'?['m']:t=='mix'?['f','m']:['f']};
function pdcFig(m,p,cls){const a=ap(m);return`<svg viewBox="10 -2 80 200" class="${cls||'pdcfig'}">${fig(m,{pose:0,of:a.of,oh:a.oh,ac:a.ac,ex:2,...(p?{cd:p}:{})})}</svg>`}
function pdcCard(gid){const g=grp(gid);if(!g)return'';const T=PDC_T,G=pdcG(gid)||{on:1},any=pdcSexes(g).some(x=>G[x]&&G[x].p),n=S.members.filter(m=>m.group==gid&&m.status!='graduated'&&!pczOn(m)&&!(m.profCz&&m.profCz.p)).length;
 return`<div class="c pdccard" data-notr><h3>${T('Default profile costume','ชุดโปรไฟล์เริ่มต้น')} · ${esc(g.name)}</h3><p class="st">${T('New members wear this on their profile from the day they join, until a release gives them a costume of their own.','เมมเบอร์ใหม่จะใส่ชุดนี้ในโปรไฟล์ตั้งแต่วันที่เข้าวง จนกว่าจะมีชุดของตัวเองจากผลงานใหม่')}</p>
 <div class="pdcrow">${pdcSexes(g).map(x=>{const d=G[x],m=pdcModel(gid,x);return`<div class="pdcb">${pdcFig(m,d&&d.p)}<div>${pdcSexes(g).length>1?`<b>${gdrName(x)}</b><br>`:''}<span class="tag ${d&&d.p?'tmain':''}">${d&&d.p?T('Set','ตั้งแล้ว'):T('Not set: basic outfit','ยังไม่ตั้ง: ใส่ชุดพื้นฐาน')}</span><div class="row"><button class="b s p" onclick="pdcOpen(${g.id},'${x}')">${d&&d.p?T('Edit costume','แก้ไขชุด'):T('Design costume','ทำชุด')}</button>${d&&d.p?`<button class="b s" onclick="pdcDel(${g.id},'${x}')">${T('Remove','ลบชุดนี้')}</button>`:''}</div></div></div>`}).join('')}</div>
 ${any?`<label class="pczlk"><input type="checkbox" ${G.on?'checked':''} onchange="pdcOn(${g.id},this.checked)"> ${T('Use the default costume','ใช้ชุดเริ่มต้น')}</label><p class="st">${T(`${n} current member(s) without a costume of their own wear it too.`,`เมมเบอร์ปัจจุบันที่ยังไม่มีชุดของตัวเอง ${n} คน จะใส่ชุดนี้ด้วย`)}</p>`:''}</div>`}
function pdcOn(gid,on){pdcG(gid,1).on=on?1:0;render()}
function pdcDel(gid,x){ask(PDC_T('Remove this default costume? Members without a costume of their own go back to the basic outfit.','ลบชุดเริ่มต้นนี้ไหม? เมมเบอร์ที่ยังไม่มีชุดของตัวเองจะกลับไปใส่ชุดพื้นฐาน'),()=>{const G=pdcG(gid);if(G)delete G[x];render()},PDC_T('Remove','ลบ'))}
{const f=V.audition;V.audition=function(){const h=f.apply(this,arguments);try{const ss=audSess(),gid=ss?ss.gid:AU().gid,c=grp(gid)?pdcCard(gid):'';if(!c)return h;if(ss)return h+c;const i=h.indexOf('<div class="c" style="margin-top:8px"><h3>Summary</h3>');return i<0?h+c:h.slice(0,i)+c+h.slice(i)}catch(e){console.error(e);return h}}}
// ---- the editor: the shared Costume Studio ---------------------------------------------------------------------------------------
function pdcOpen(gid,x){const g=grp(gid);if(!g)return;czLib();const d=(pdcG(gid)||{})[x],m=pdcModel(gid,x);ui.pdcE={gid,x,back:view=='defcz'?'audition':view};ui.mod=null;ui.czE={did:null,p:czClone(d&&d.p?d.p:czStarter()),style:'',dirty:d&&d.p?0:1,cat:'top',sel:'top',mid:m.id,pose:0,ex:2,song:null,scz:1};view='defcz';render();try{window.scrollTo(0,0)}catch(e){}}
function pdcSave(){const E=ui.pdcE;if(!E||!ui.czE||!grp(E.gid))return;const p=czClone(ui.czE.p);delete p.hair;const G=pdcG(E.gid,1);G[E.x]={p,day:S.day};G.on=1;ui.czE.dirty=0;toast(PDC_T('Default profile costume saved. New members will wear it.','บันทึกชุดโปรไฟล์เริ่มต้นแล้ว เมมเบอร์ใหม่จะใส่ชุดนี้'));render()}
function pdcRevert(){const E=ui.pdcE,d=E&&(pdcG(E.gid)||{})[E.x];ui.czE.p=czClone(d&&d.p?d.p:czStarter());ui.czE.dirty=0;render()}
function pdcFrom(v){if(!v||!ui.czE)return;const[k,i]=[v.slice(0,3),v.slice(4)];let p=null;if(k=='new')p=czStarter();else if(k=='pre')p=(CZ_PRESETS[+i]||[])[1];else if(k=='lib'){const d=czD(i);p=d&&d.p}if(!p)return;ui.czE.p=czClone(p);ui.czE.dirty=1;render()}
function pdcBack(){czConfirmLeave(()=>{const b=(ui.pdcE||{}).back;ui.czE=null;ui.pdcE=null;view=b||'audition';render()})}
{const f=czPrevMember;czPrevMember=function(){if(view=='defcz'&&ui.pdcE)return pdcModel(ui.pdcE.gid,ui.pdcE.x);return f.apply(this,arguments)}}
V.defcz=function(){const G=ui.pdcE,g=G&&grp(G.gid),T=PDC_T;if(!g||!ui.czE)return`<div class="c" data-notr><p class="st">${T('Open this from the Audition page.','เปิดหน้านี้จากหน้าออดิชัน')}</p><button class="b" onclick="view='audition';render()">${T('Audition','ออดิชัน')}</button></div>`;
 const m=pdcModel(G.gid,G.x),E=ui.czE;E.mid=m.id;const lib=czLib().ds.filter(x=>x.p);
 const grid=czGridHtml(E,null,null,m).replace(/<label class="st">Model <select[\s\S]*?<\/select><\/label>/,'').replace('onclick="czSave()"','onclick="pdcSave()"').replace('onclick="czRevert()"','onclick="pdcRevert()"').replace('💾 Save design','💾 '+T('Save costume','บันทึกชุด'));
 return`<h2 class="ht" data-notr>${T('Default profile costume','ชุดโปรไฟล์เริ่มต้น')} · ${esc(g.name)}${pdcSexes(g).length>1?' · '+gdrName(G.x):''}</h2><div class="c plczh" data-notr><div class="row"><span class="st">${T('New members of this group wear it on their profile.','เมมเบอร์ใหม่ของวงนี้จะใส่ในโปรไฟล์')}</span><span style="flex:1"></span><button class="b" onclick="pdcBack()">◀ ${T('Back','กลับ')}</button></div>
 <div class="row"><button class="b s p" onclick="plCzRandom()">🎲 ${T('Randomize','สุ่มชุด')}</button><select onchange="pdcFrom(this.value)"><option value="">${T('Start from…','เริ่มจาก…')}</option><option value="new:0">${T('Basic T-shirt, shorts, sneakers','เสื้อยืด กางเกงขาสั้น รองเท้าผ้าใบ')}</option><optgroup label="${T('Presets','แบบสำเร็จรูป')}">${CZ_PRESETS.map(([n],i)=>`<option value="pre:${i}">${esc(n)}</option>`).join('')}</optgroup>${lib.length?`<optgroup label="${T('Costume library','คลังชุด')}">${lib.map(d=>`<option value="lib:${d.id}">${esc(d.name)}</option>`).join('')}</optgroup>`:''}</select></div></div>${grid}`};
{const f=plCzRandom;plCzRandom=function(){if(view=='defcz'&&ui.czE){ui.czE.p=czRandom();ui.czE.dirty=1;return render()}return f.apply(this,arguments)}}
CZZ_VIEWS.add('defcz');SC_VIEW.defcz='dressing';SUBLOC.defcz='Dressing Room · Default Profile Costume';
{const A=SECS.find(s=>s.k=='audition');if(A)A.hid=[...(A.hid||[]),'defcz']}
// ---- election frames on portraits: on / off ----------------------------------------------------------------------------------------
const gefOn=()=>!(S&&S.set&&S.set.noGef);let GEF_KEEP=0;
{const f=geDeco;geDeco=function(){return gefOn()||GEF_KEEP?f.apply(this,arguments):null}}
{const f=geSvgDeco;geSvgDeco=function(m,svg){return gefOn()?f.apply(this,arguments):svg}}
{const f=profHtml;profHtml=function(){GEF_KEEP++;try{return f.apply(this,arguments)}finally{GEF_KEEP--}}}
function gefTog(){S.set=S.set||{};if(S.set.noGef)delete S.set.noGef;else S.set.noGef=1;toast(gefOn()?PDC_T('Election frames are shown.','เปิดกรอบเลือกตั้งแล้ว'):PDC_T('Election frames are hidden. The big Member Profile keeps its frame.','ปิดกรอบเลือกตั้งแล้ว โปรไฟล์ใหญ่ยังมีกรอบเหมือนเดิม'));render()}
const gefBtn=()=>`<div class="row gefrow" data-notr><button class="b s ${gefOn()?'on':''}" role="switch" aria-checked="${gefOn()}" onclick="gefTog()">${PDC_T('Election frames','กรอบเลือกตั้ง')}: ${gefOn()?PDC_T('On','เปิด'):PDC_T('Off','ปิด')}</button></div>`;
['members','groups'].forEach(v=>{const f=V[v];if(f)V[v]=function(){const h=f.apply(this,arguments);try{const i=h.indexOf('</h2>');return i<0?gefBtn()+h:h.slice(0,i+5)+gefBtn()+h.slice(i+5)}catch(e){return h}}});
{const f=V.manage;V.manage=function(){return f.apply(this,arguments)+`<div class="c"><h3 data-notr>${PDC_T('Election frames on portraits','กรอบเลือกตั้งบนรูปเมมเบอร์')}</h3><p class="st" data-notr>${PDC_T('Off: no frame or TOP ribbon on small pictures. The big Member Profile always keeps its frame.','ปิด: รูปเล็กไม่มีกรอบและป้าย TOP · โปรไฟล์ใหญ่ยังมีกรอบเสมอ')}</p>${gefBtn()}</div>`}}
