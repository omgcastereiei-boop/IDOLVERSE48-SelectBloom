// =====================================================================================
//  Producer character in the Appearance page (cas.js): same hair, face, eyes, make-up, body and clothes as a member
// -------------------------------------------------------------------------------------
//  The producer stays in S.prdc {gender, ap}; get(PRD_ID) gives a member-like object for it, only while the Appearance page is open.
//  Clothes: wardrobe S.wd.m[PRD_ID + 1 (men) / + 2 (women)]; W.cur = the outfit worn now (null = one of the producer's basic outfits, in ap.cd).
//  New game: there is no game yet, so the page runs on a temporary one (PRD.on). It is never saved and ends when the page closes; the
//  look goes to ui.ng.prd and the clothes to ui.ng.prdW until the company is founded.
// =====================================================================================
const PRD_ID=770001,PRD={on:0,S0:null,t0:null,m:new WeakMap()};
const prdIn=()=>typeof view!='undefined'&&view=='creator'&&!!S&&!!S.prdc,prdOn=()=>prdIn()&&ui.cm==PRD_ID;
function prdMem(){const P=S.prdc;let m=PRD.m.get(P);if(!m){m={id:PRD_ID,_pd:1,hue:210,age:30,pers:'Cool',status:'active',group:null,name:''};Object.defineProperty(m,'ap',{enumerable:true,get:()=>P.ap,set:v=>{P.ap=v}});Object.defineProperty(m,'gender',{enumerable:true,get:()=>P.gender});PRD.m.set(P,m)}m.name=String(S.producer||'').trim()||wdT('Producer','โปรดิวเซอร์');return m}
{const f=get;get=function(id){return id==PRD_ID&&prdIn()?prdMem():f.apply(this,arguments)}}
// the wardrobe follows the body being edited
const prdLive=m=>m&&m._pd&&ui.draft&&prdOn()?{...m,ap:ui.draft}:m;
{const f=wdOf;wdOf=function(m){if(!m||!m._pd)return f.apply(this,arguments);const a=prdOn()&&ui.draft||m.ap,W=f({...m,id:PRD_ID+(mlIs(a)?1:2),ap:a});if(W.cur!=null&&!W.o.some(o=>o.i==W.cur))W.cur=null;return W}}
{const f=wdPic;wdPic=function(m,...a){return f.call(this,prdLive(m),...a)}}
const prdCurOd=()=>{const U=casC(),W=wdOf(casM());return(U.oi??null)!==(W.cur??null)};
// the basic outfits of the producer
function prdOut(k){const U=casC(),d=ui.draft;ui.draft={...d,out:k,cd:gdrPrdCd(d.gd=='m'?'m':'f',k)};U.oi=null;U.op=[];U.o0=[];U.sel=null;render()}
function prdGender(g){const d=ui.draft;if(!d||(d.gd=='m'?'m':'f')==g)return;const n=gdrPrdDef(g).ap;if(d.hx)n.hx={...d.hx};['hc','ec','sk'].forEach(k=>{if(d[k]!=null)n[k]=d[k]});ui.draft=n;const U=casC();U.oi=null;U.op=[];U.o0=[];U.sel=null;U.pre=0;ui.apPk=null;render()}
const prdPic=(ap,cd)=>`<svg viewBox="8 0 84 196" aria-hidden="true">${fig({id:PRD_ID,hue:210,_x:1,ap:{...ap,cd}},{pose:0,cd})}</svg>`;
function prdBar(){const g=ui.draft.gd=='m'?'m':'f';return`<div class="prdgd" role="group" aria-label="${wdT('Gender','เพศ')}"><b>${wdT('Gender','เพศ')}</b>${[['m','Male','ชาย'],['f','Female','หญิง']].map(([k,a,b])=>casChip(g==k,`prdGender('${k}')`,wdT(a,b))).join('')}</div>`}
function prdOuts(){const d=ui.draft,U=casC(),g=d.gd=='m'?'m':'f';return`<h5>${wdT('Producer outfits','ชุดโปรดิวเซอร์')}</h5><div class="casol prdol">${GDR_PRD_OUT.map(([k,a,b])=>{const on=U.oi==null&&!U.op.length&&(d.out||'suit')==k;return`<div class="casoc ${on?'on':''}"><button class="casop" ${on?'aria-pressed="true"':''} onclick="prdOut('${k}')">${prdPic(d,gdrPrdCd(g,k))}</button><b>${wdT(a,b)}</b></div>`}).join('')}</div><h5>${wdT('Wardrobe','ตู้เสื้อผ้า')}</h5>`}
{const f=casBody;casBody=function(){const h=f.apply(this,arguments);return prdOn()?prdBar()+h:h}}
{const f=casWard;casWard=function(){const U=casC();if(prdOn()&&U.oc=='l')U.oc='d';const h=f.apply(this,arguments);return prdOn()&&!U.pre?prdOuts()+h:h}}
// saving: what the producer wears in the page is what the producer wears in the game
{const f=casSave;casSave=function(quiet){if(!prdOn())return f.apply(this,arguments);const U=casC(),P=S.prdc;if(U.op.length){ui.draft={...ui.draft,cd:wdCd(U.op)};delete ui.draft.out}else if(!ui.draft.cd)ui.draft={...ui.draft,cd:gdrPrdCd(ui.draft.gd=='m'?'m':'f','suit'),out:'suit'};
 f.call(this,1);const W=wdOf(casM());W.cur=U.oi??null;P.gender=P.ap.gd=='m'?'m':'f';CAS.last=casSnap();if(!quiet){toast(wdT('Producer saved.','บันทึกตัวละครโปรดิวเซอร์แล้ว'));render()}}}
{const f=casLoad;casLoad=function(m,c){const r=f.apply(this,arguments);if(m&&m._pd){const U=casC(),o=wdOf(m).cur;casOutfit(o??undefined);if(U.oc=='l'||o==null)U.oc='d'}return r}}
{const f=casBackO;casBackO=function(){if(!prdOn())return f.apply(this,arguments);const c=casC().oc;casOutfit(wdOf(casM()).cur??undefined);if(casC().oi==null)casC().oc=c}}
// the words "member", "her" do not fit here
const PRD_TX=[['ในตู้ของเธอ','ในตู้'],['กลับไปที่ชุดของเธอ','กลับไปที่ตู้เสื้อผ้า'],['ตู้เสื้อผ้าของเธอ','ตู้เสื้อผ้า'],['สไตล์ของเธอ','สไตล์'],['แต่งตัวสมาชิก','ตัวละครโปรดิวเซอร์'],['Her wardrobe','Wardrobe'],['her wardrobe','the wardrobe'],['her outfits','the outfits'],['Her styles','Styles'],['the outfit she is wearing','the outfit worn now'],['Dress a member','Dress the producer'],['<h2>Appearance</h2>','<h2>Producer</h2>'],['แต่งตัวสมาชิกแล้ว','แต่งตัวแล้ว'],['การสุ่มชุดและ Bloom Social','การสุ่มชุด'],['The randomizer and Bloom Social choose','The randomizer chooses']];
{const f=casHtml;casHtml=function(){let h=f.apply(this,arguments);if(!prdOn())return h;PRD_TX.forEach(([a,b])=>{h=h.split(a).join(b)});const U=casC();if(U.oi==null&&!U.op.length){const o=GDR_PRD_OUT.find(x=>x[0]==(ui.draft.out||''));h=h.replace(/(<div class="casnm"><em>[^<]*<\/em><b>)[^<]*(<\/b><small>)[^<·]*/,`$1${o?wdT(o[1],o[2]):wdT('Outfit worn now','ชุดที่ใส่อยู่')}$2${wdT('Producer outfit','ชุดโปรดิวเซอร์')} `)}
 return PRD.on?h.replace('class="casapp','class="casapp prdnew'):h}}
// ---- open and close -----------------------------------------------------------------------------------------------------------------------------------------
function prdOpen(){if(!S)return;if(!S.prdc||!S.prdc.ap)S.prdc=gdrPrdDef('m');const go=()=>{CAS.prev=view=='creator'?CAS.prev:view;ui.mod=null;view='creator';ui.cm=PRD_ID;ui.draft={...ap(prdMem())};ui.cas=null;ui.apCat='back';CAS.ac=undefined;casLoad(prdMem());ui.cas.g='hair';CAS.ac=ui.apCat;casCam('full');render()};go()}
// new game: a company that exists only while the page is open
function prdNew(){if(PRD.on)return;const g=ui.ng=ui.ng||{},keep=ui.ng,P=gdrPrd(),W=g.prdW;PRD.S0=S;PRD.v0=view;PRD.on=2;try{ui.ng={};newGame({pn:cleanName(keep.pn)||'',cn:'-',gn:'-'});S.prdc=P;S.wd={v:1,m:W||{}};ui.ng=keep;ui.t=false;prdOpen();PRD.on=1}catch(e){console.error('producer page',e);ui.ng=keep;prdEnd();render()}}
function prdEnd(){if(!PRD.on)return;const g=ui.ng=ui.ng||{};if(S&&S.prdc){g.prd=S.prdc;g.prdW=S.wd&&S.wd.m}PRD.on=0;S=PRD.S0;PRD.S0=null;view=PRD.v0||'office';ui.cas=null;ui.cm=null;ui.draft=null;ui.mod=null;ui.t=true;ui.tpg='new'}
{const f=casLeave;casLeave=function(){casGo(()=>{if(PRD.on){casFsOff();prdEnd();render();try{const e=document.querySelector('.gdprd');if(e)e.scrollIntoView({block:'center'})}catch(x){}return}const p=ui.cm==PRD_ID,v=CAS.prev&&CAS.prev!='creator'?CAS.prev:'members';casFsOff();view=v;if(p){ui.cm=null;ui.draft=null;ui.cas=null}render()},1)}}
// the temporary company is never written anywhere, and never stays when another page opens
{const f=save;save=function(){if(PRD.on)return;return f.apply(this,arguments)}}
{const f=svFlush;svFlush=function(){if(PRD.on)return Promise.resolve();return f.apply(this,arguments)}}
if(typeof oclUp=='function'){const f=oclUp;oclUp=async function(){if(PRD.on)return false;return f.apply(this,arguments)}}
{const f=render;render=function(){if(PRD.on==1&&(view!='creator'||ui.t))prdEnd();else if(!PRD.on&&ui.cm==PRD_ID&&view!='creator'){ui.cm=null;ui.draft=null;ui.cas=null}return f.apply(this,arguments)}}
{const f=newGame;newGame=function(){const g=ui.ng||{},W=PRD.on?null:g.prdW;const r=f.apply(this,arguments);if(W&&S&&typeof wdS=='function')[1,2].forEach(i=>{const w=W[PRD_ID+i];if(w)wdS().m[PRD_ID+i]=w});return r}}
