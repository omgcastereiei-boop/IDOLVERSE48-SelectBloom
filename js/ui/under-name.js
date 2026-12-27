// =====================================================================================
//  IDOLVERSE48: Select Bloom! — name of the members outside the Title Track Senbatsu ("Under Girls")
// -------------------------------------------------------------------------------------
//  Every group has its own name (g.ug, typed by the Producer). Without one the group type decides: Under Girls /
//  Under Boys / Under Members. All screens ask ugN(); election ranking groups and lineup names are stored texts, so
//  ugApply() renames them too: always in running elections, and in finished ones only when the old name was the game's own.
// =====================================================================================
const UG_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const UG_W={f:'Girls',m:'Boys',mix:'Members'},UG_DEF=['Under Girls','Under Boys','Under Members'];
const ugG=g=>g&&typeof g=='object'?g:grp(g??gsAg())||S.groups[0],ugW=g=>UG_W[gGd(ugG(g))]||'Girls';
const ugN=g=>{const x=ugG(g);return(x&&x.ug)||'Under '+ugW(x)};
const UG_SET=['Next','Future','Upcoming','Theater','Rising','Dream','Bloom'];
const ugNames=g=>['Senbatsu',ugN(g),...UG_SET.map(x=>x+' '+ugW(g))]; // suggested names for ranking groups and lineups
const ugIx=n=>{if(n==ugN()||UG_DEF.includes(n))return 1;const m=/^(\w+) (?:Girls|Boys|Members)$/.exec(n||''),i=m?UG_SET.indexOf(m[1]):-1;return i<0?(n=='Senbatsu'?0:-1):i+2};
// rename stored texts of one group: map = {old: new}
function ugApply(g,map){const has=k=>Object.prototype.hasOwnProperty.call(map,k);let n=0;const auto=k=>UG_DEF.includes(k)||/^(Next|Future|Upcoming|Theater|Rising|Dream|Bloom) (Girls|Boys|Members)$/.test(k);
 const set=(o,k,all)=>{const v=o&&o[k];if(typeof v=='string'&&has(v)&&map[v]!=v&&(all||auto(v))){o[k]=map[v];n++}};
 gsWith(g.id,()=>{const L=(S.ge&&S.ge.list)||[],run=new Set(L.filter(e=>e.st!='done').map(e=>e.id)),ids=new Set(L.map(e=>e.id));
  L.forEach(e=>{const all=run.has(e.id),used=new Set((e.groups||[]).map(q=>q.name));(e.groups||[]).forEach(q=>{if(!used.has(map[q.name]))set(q,'name',all)});if(e.final)(e.final.rows||[]).forEach(r=>set(r,'gname',all))});
  [...S.members,...(S.alumni||[])].forEach(m=>(Array.isArray(m.geRec)?m.geRec:[]).forEach(r=>{if(ids.has(r.eid))set(r,'gname',run.has(r.eid))}));
  Object.values(S.songs||{}).forEach(o=>{if(!o)return;const open=!o.rel;set(o,'sname',open);if(o.ge)set(o.ge,'name',open)})});
 // costumes the library saved by itself
 try{const H=new Set(csSongs().filter(x=>x.kind=='ug'&&x.gid==g.id).flatMap(x=>x.L.map(e=>e.h)));if(H.size)czLib().ds.forEach(d=>{if(!d||!d.auto||!H.has(csH(d.p)))return;for(const k in map)if(String(d.name).includes('— '+k)){d.name=d.name.replace('— '+k,()=>'— '+map[k]);break}})}catch(e){}
 return n}
function ugSet(gid,v){const g=ugG(gid);if(!g)return;const old=ugN(g),t=String(v||'').replace(/[<>"`\\]/g,'').replace(/\s+/g,' ').trim().slice(0,30);
 if(t&&t.toLowerCase()=='senbatsu'){toast(UG_T('Choose a name other than Senbatsu.','ใช้ชื่อ Senbatsu ไม่ได้ กรุณาตั้งชื่ออื่น'),'err');return render()}
 if(t)g.ug=t;else delete g.ug;const nw=ugN(g),map={};if(nw!=old)map[old]=nw;UG_DEF.forEach(d=>{if(d!=nw)map[d]=nw});ugApply(g,map);
 toast(UG_T(`${g.name}: members outside the Title Track Senbatsu are now called “${nw}”.`,`${g.name}: เมมที่ไม่ติดเซ็มเพลงหลักใช้ชื่อ “${nw}” แล้ว`));render()}
const ugIn=(g,lb)=>{const x=ugG(g);return`<label class="st ugin" data-notr>${lb===0?'':UG_T('Name of the non-Senbatsu lineup','ชื่อกลุ่มที่ไม่ติดเซ็ม')+' '}<input value="${esc(ugN(x))}" maxlength="30" placeholder="Under ${ugW(x)}" aria-label="${UG_T('Name of the non-Senbatsu lineup','ชื่อกลุ่มที่ไม่ติดเซ็ม')}" onchange="ugSet(${x.id},this.value)"></label>`};
// group page: next to the group type
if(typeof V.gsroster=='function'){const f=V.gsroster;V.gsroster=function(){const h=f.apply(this,arguments);try{return h.replace('<div class="row gstabs">',`<div class="row">${ugIn((grp(ui.gsv)||grp(gsAg())))}</div><div class="row gstabs">`)}catch(e){console.error(e);return h}}}
// boy groups of older saves: the game had written "… Girls" into their elections and lineups (once per group)
function ugMale(){(S.groups||[]).forEach(g=>{if(gGd(g)!='m'||g.ugm)return;g.ugm=1;const map={'Under Girls':ugN(g)};UG_SET.forEach(x=>map[x+' Girls']=x+' Boys');ugApply(g,map)})}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{if(S&&S.groups)ugMale()}catch(e){console.error('under name',e)}return r}}
{const f=gdrGroupSet;gdrGroupSet=function(gid,v){const g=grp(gid),a=g&&ugN(g),w=g&&ugW(g);const r=f.apply(this,arguments);try{if(g&&ugW(g)!=w){const map={};if(a!=ugN(g))map[a]=ugN(g);UG_SET.forEach(x=>map[x+' '+w]=x+' '+ugW(g));ugApply(g,map);render()}}catch(e){console.error(e)}return r}}
Object.assign(I18N_TH,{'Under Boys':'อันเดอร์บอยส์','Under Members':'อันเดอร์เมมเบอร์','Next Boys':'เน็กซ์บอยส์','Future Boys':'ฟิวเจอร์บอยส์','Upcoming Boys':'อัปคัมมิงบอยส์','Theater Boys':'เธียเตอร์บอยส์','Rising Boys':'ไรซิงบอยส์','Dream Boys':'ดรีมบอยส์','Bloom Boys':'บลูมบอยส์'});
