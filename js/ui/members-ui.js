// =====================================================================================
//  Member information & sorting standard (game-wide)
// -------------------------------------------------------------------------------------
//  · Every member portrait carries data-mid. Tapping a member's face in a list opens
//    the existing Member Profile (profHtml) in an overlay ABOVE the current screen and modal,
//    so selections, formations and costume work in progress are never lost (ui.pov).
//  · Every list of member cards the player picks from gets the shared sort / filter bar (announcements and results do not). It only re-orders or hides
//    the cards on screen: data, selections and assignments never change. The setting is
//    remembered per screen (ui.mls).
//  · Uses the existing member stats (STATS / sv) and filters (teamOpts / teamMatch).
// =====================================================================================
{const f=pt;pt=function(m,s){const r=f.apply(this,arguments);if(!m||m.id==null)return r;return r.replace(/^<svg/,`<svg data-mid="${m.id|0}" data-ms="${s||0}"`)}}
const mlGet=id=>{id=+id;const m=S&&S.members.find(x=>x.id==id);if(m)return{m,cand:false};const c=typeof candById=='function'?candById(id):null;return c?{m:c,cand:true}:null};
function mpOpen(id){const r=mlGet(id);if(!r)return;ui.pov=+id;ui.ptab=ui.ptab||'stats';render()}
function mpClose(){ui.pov=null;render()}
function mpHtml(){if(!ui.pov)return'';const r=mlGet(ui.pov);if(!r){ui.pov=null;return''}let h='';try{h=profHtml(r.m,r.cand)}catch(e){console.error(e);h=`<h2 class="ht">${esc(r.m.name)}</h2>`}
 return`<div class="mod t-prof pov" onclick="if(event.target==this)mpClose()"><div role="dialog" aria-modal="true" aria-label="Member profile">${h}<div class="row" style="margin-top:10px"><button class="b p" onclick="mpClose()">◀ Back</button><span class="st">Your current screen is kept as it was.</span></div></div></div>`}
const ML_RAR={UR:4,SR:3,R:2,N:1};
const ML_KEYS=()=>[['','Default order'],['name','Name'],...STATS.map(x=>[x[0],x[1]]),...(S&&S.groups&&S.groups.length>1?[['grp','Group']]:[]),['gen','Generation'],['team','Team'],['trend','Trend (Buzz)']];
function mlVal(m,k){if(k=='name')return String(m.name||'');if(k=='age')return ageV(m);if(k=='rar')return ML_RAR[rar(m)]||0;if(k=='grp'){const g=S.groups.find(x=>x.id==m.group);return g?g.name:'~'}if(k=='gen')return m.gen||1;if(k=='team'){const t=teamOf(m);return m.status=='trainee'?'~':t?t.name:'~~'}if(k=='trend')return m.buzz||0;const v=sv(m,k);return typeof v=='number'?v:+v||0}
function mlSet(key,f,v){const st=ui.mls=ui.mls||{},c=st[key]=st[key]||{k:'',d:'d',team:'all',gen:'all',rar:'all',grp:'all'};if(f=='d')c.d=c.d=='a'?'d':'a';else c[f]=v;render()}
const ML_SKIP='.gdfs,.tws,.rebox,.bkpush,.mat,.lineup,.apcr,.ccfstage,.ccczg,.rtpm,.plczs,.hsxt,.throw,.thstagef,.geprg,.gecer,.gearch .gear,.stage,.mvsen,.pov,.mlbar,.trg,.trg2,.trsf,.trsl,.czlineup,.xepos,.xeczl,.ccshmem,.gesup,.dpwho,.drchs,.dpcrew,.dpcast,.dpcos,.geagr';
function mlDecorate(){const app=document.getElementById('app');if(!app||!S||ui.t)return;const P=[...app.querySelectorAll('svg[data-mid]')];
 // member faces open the profile
 const HS=[];P.forEach(sv0=>{const ms=+sv0.dataset.ms;if(ms&&ms<28)return;if(sv0.closest('.mvpm,.ccm3,.pov,.mc,.mpi,.mod.t-prof,.thart,.gephbig,.thpic'))return;const host=sv0.parentElement;if(!host||HS.some(x=>x[0]===host))return;HS.push([host,sv0])});
 HS.forEach(([host,sv0])=>{sv0.classList.add('mpf');sv0.setAttribute('role','button');sv0.setAttribute('aria-label','Member profile')}); // tap the face → profile
 // sort / filter bars on member lists
 const seen=new Set(),conts=[];P.forEach(sv0=>{const ms=+sv0.dataset.ms;if(ms&&ms<28)return;let el=sv0;while(el&&el.parentElement&&el.parentElement!==app){const par=el.parentElement;if(par.children.length>=4&&!seen.has(par)){const kids=[...par.children].filter(ch=>ch.matches('svg[data-mid]')?false:ch.querySelectorAll('svg[data-mid]').length==1);if(kids.length>=4&&kids.length>=par.children.length*.6){seen.add(par);conts.push([par,kids]);break}}el=par}});
 let idx=0;const ownSort=par=>{let h=par.parentElement;for(let n=0;h&&n<2;n++,h=h.parentElement){if([...h.querySelectorAll('select')].some(x=>!x.closest('.mlbar')&&/\.(sort|sk|attr)=this\.value/.test(x.getAttribute('onchange')||'')&&!par.contains(x)))return true}return false};
 conts.forEach(([par,kids])=>{if(par.closest(ML_SKIP)||ownSort(par)||kids.some(k=>k.matches('.slot,.thpos')||k.querySelector('.slot,.thpos')))return;if(view=='members'&&!ui.mod&&kids.every(k=>k.matches('.mc')))return;
  // only lists the player picks from get the bar; announcements and results (faces only) do not
  const act=k=>k.matches('button,a,label,[onclick]')||!!k.querySelector('button,a,label,input,select,[onclick]');if(kids.filter(act).length<kids.length*.5)return;
  const items=kids.map(k=>{const s=k.querySelector('svg[data-mid]'),r=s&&mlGet(s.dataset.mid);return r?{el:k,m:r.m}:null}).filter(Boolean);if(items.length<4)return;
  const key=`${view}|${ui.mod?ui.mod.t:''}|${idx++}`,c=(ui.mls||{})[key]||{k:'',d:'d',team:'all',gen:'all',rar:'all',grp:'all'};
  if(c.k){const sorted=items.slice().sort((a,b)=>{const x=mlVal(a.m,c.k),y=mlVal(b.m,c.k);let r=typeof x=='string'?String(x).localeCompare(String(y)):(y-x);if(c.d=='a')r=-r;return r||0});const marks=items.map(it=>{const cm=document.createComment('');it.el.before(cm);return cm});items.forEach(it=>it.el.remove());marks.forEach((cm,i)=>cm.replaceWith(sorted[i].el))}
  if(c.k=='hsTm'||c.k=='hsPp')items.forEach(it=>{if(!it.el.matches('tr,li')&&!it.el.querySelector('.hslv')){const t=document.createElement('small');t.className='hslv';t.textContent='🤝 '+hslS(it.m,c.k);it.el.appendChild(t)}});
  par.dataset.mlsort=c.k||'';let shown=0;items.forEach(it=>{const m=it.m,ok=teamMatch(m,c.team)&&(c.gen=='all'||(m.gen||1)==+c.gen)&&gsGrpOk(m,c.grp);it.el.classList.toggle('mlhide',!ok);if(ok)shown++});
  const gens=gensOf(items.map(i=>i.m)),op=(l,v)=>l.map(([k,n])=>`<option value="${esc(String(k))}" ${String(k)==String(v)?'selected':''}>${esc(n)}</option>`).join('');
  const bar=document.createElement('div');bar.className='mlbar';bar.dataset.mlk=key;
  bar.innerHTML=`<label>Sort <select aria-label="Sort members" onchange="mlSet('${key}','k',this.value)">${op(ML_KEYS(),c.k)}</select></label><button class="b s" type="button" onclick="mlSet('${key}','d')" aria-label="Sort direction">${c.d=='a'?'↑ Reverse order':'↓ Highest first / A→Z'}</button><select aria-label="Team filter" onchange="mlSet('${key}','team',this.value)">${op(teamOpts(),c.team)}</select>${gens.length>1?`<select aria-label="Generation filter" onchange="mlSet('${key}','gen',this.value)">${op([['all','All Generations'],...gens.map(g=>[g,ord(g)+' Generation'])],c.gen)}</select>`:''}${S.groups.length>1?`<select aria-label="Group filter" onchange="mlSet('${key}','grp',this.value)">${op([['all','All Groups'],...S.groups.map(g=>[g.id,g.name])],c.grp||'all')}</select>`:''}<span class="st">${shown}/${items.length} shown</span>`;
  ['onclick','onmousedown','onchange'].forEach(t=>bar.setAttribute(t,'event.stopPropagation()'));
  if(par.tagName=='TBODY'||par.tagName=='TABLE'){const tb=par.closest('table');tb.before(bar)}else par.before(bar)})}
{const f=render;render=function(){const r=f.apply(this,arguments);try{if(S&&!ui.t){const a=document.getElementById('app');if(a&&ui.pov)a.insertAdjacentHTML('beforeend',mpHtml());mlDecorate()}}catch(e){console.error(e)}return r}}
// one delegated listener (no per-render closures): tapping a face opens the profile without triggering the card it sits on
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('svg.mpf');if(!b)return;e.stopPropagation();e.preventDefault();mpOpen(b.dataset.mid)},true);

