// =====================================================================================
//  Pose and expression pickers (Cover Studio, Costume Studio) for the poses of js/art/poses-x.js
//  Only the open category is drawn, so a phone never renders the whole library at once.
// =====================================================================================
const psT=(en,th)=>`<span data-notr>${CV_T(en,th)}</span>`;
const psPoseNm=q=>PSX[q]?CV_T(PSX[q].en,PSX[q].th):null;
const psPoseCat=q=>PSX[q]?PSX[q].cat:'base';
const psPoseIds=c=>c=='base'?POSES.map((p,i)=>i):Object.keys(PSX).map(Number).filter(k=>PSX[k].cat==c);
const psChips=(L,cur,fn)=>`<div class="pschips">${L.map(([k,en,th])=>`<button class="cvchip ${k==cur?'on':''}" onclick="${fn}('${k}')">${psT(en,th)}</button>`).join('')}</div>`;
function psPoseTab(k){ui.psP=k;ui.psPi=ui.cvSel;render()}
function psExTab(k){ui.psE=k;ui.psEi=ui.cvSel;render()}
function psCoverPick(l,m){
 // the category of the chosen pose / face is open first; the player's choice of tab stays while the same member is edited
 if(ui.psFor!==l.id){ui.psFor=l.id;ui.psP=ui.psE=null}
 const c=ui.psP||psPoseCat(l.pose|0),x=l.ex==null||l.ex===''?null:+l.ex,g=ui.psE||(x==null?'base':EXS_GRP[x]||'base');
 const pb=q=>{const b=psBox(q),s=Math.max(b[2]/92,b[3]/148),w=92*s,h=148*s;return`${N2(b[0]+b[2]/2-w/2)} ${N2(b[1]+b[3]/2-h/2)} ${N2(w)} ${N2(h)}`};
 const eb=(i,nm)=>`<button class="tb ${String(x)==String(i)?'on':''}" onclick="chg('ex','${i==null?'':i}')"><svg viewBox="20 -3 60 64" width="58">${fig(m,{...l,pose:0,prop:0,ex:i==null?'':i})}</svg><small>${nm}</small></button>`;
 return`<div class="pshd">${psT('Pose','ท่าโพสต์')}</div>${psChips(PSX_CAT,c,'psPoseTab')}<div class="th cvposes">${psPoseIds(c).map(q=>`<button class="tb ${(l.pose|0)==q?'on':''}" onclick="setPose(${q})"><svg viewBox="${pb(q)}" width="58">${fig(m,{...l,pose:q,...(PSX[q]&&(x==null||l.exA)&&PSX[q].ex!=null?{ex:PSX[q].ex}:{})})}</svg><small ${PSX[q]?'data-notr':''}>${PSX[q]?esc(psPoseNm(q)):POSES[q][0]}</small></button>`).join('')}</div>
 <div class="pshd">${psT('Expression','สีหน้า')}</div>${psChips(EXS_CAT,g,'psExTab')}<div class="th cvexs">${g=='base'?eb(null,'Her usual expression'):''}${Object.keys(EXS_GRP).filter(i=>EXS_GRP[i]==g).map(i=>eb(+i,EXN[i])).join('')}</div>
 <p class="st">${psT('Expressions that use the hands show the hands with the pose “Standing confidently” or “Standing calmly”; with other poses only the face changes.','สีหน้าที่มีมือประกอบจะเห็นมือเมื่อใช้ท่า “ยืนมั่นใจ” (ท่าแรกของท่าเดิม) หรือ “ยืนตรงสงบนิ่ง” ส่วนท่าอื่นจะเปลี่ยนเฉพาะใบหน้า')}</p>`}
// a new pose brings the face that suits it, unless the player has chosen an expression
{const f=setPose;setPose=function(i){const l=SEL();if(!l)return;const P=PSX[i];if(!P&&!l.exA)return f.apply(this,arguments);snap();l.pose=i;if(P){if(l.ex==null||l.ex===''||l.exA){if(P.ex!=null){l.ex=P.ex;l.exA=1}else if(l.exA){l.ex='';delete l.exA}}}else{l.ex='';delete l.exA;if(POSES[i][6]&&!l.prop)l.prop=1}render()}}
{const f=chg;chg=function(k){if(k=='ex'){const l=SEL();if(l)delete l.exA}return f.apply(this,arguments)}}
// ---- Costume Studio: the same lists, grouped -----------------------------------------------------------------------------------------
const psOpts=(L,cur,ids,nm)=>L.map(([k,en,th])=>`<optgroup label="${CV_T(en,th)}">${ids(k).map(i=>`<option value="${i}" ${String(i)==String(cur)?'selected':''}>${nm(i)}</option>`).join('')}</optgroup>`).join('');
const psPoseOpts=cur=>psOpts(PSX_CAT,cur,psPoseIds,q=>PSX[q]?PSX[q].en:POSES[q][0]);
const psExOpts=cur=>psOpts(EXS_CAT,cur,g=>Object.keys(EXS_GRP).filter(i=>EXS_GRP[i]==g),i=>EXN[i]);
// wide poses: the preview shows the whole figure
{const f=czStageSvg;czStageSvg=function(){const s=f.apply(this,arguments),E=ui.czE,q=E&&E.pose|0;if(!PSX[q]||typeof s!='string')return s;try{if(ppInst(E.p))return s}catch(e){}const b=psBox(q),w=b[2]+10,h=Math.max(b[3]+14,w/1.4,110);return s.replace('viewBox="4 -4 92 204"',`viewBox="${N2(b[0]+b[2]/2-w/2)} ${N2(b[1]+b[3]+6-h)} ${N2(w)} ${N2(h)}"`)}}
// phones show figures as pictures with an empty margin: the selection frame of a new pose fits the figure itself
{const f=cvMeasure;cvMeasure=function(){const r=f.apply(this,arguments);try{if(PT_WK&&CVX.bb&&ui.cd)ui.cd.layers.forEach(l=>{if(l.t!='m'||!CVX.bb[l.id]||!PSX[l.pose|0])return;const b=psBox(l.pose|0);CVX.bb[l.id]={x:b[0]-50,y:b[1]-100,w:b[2],h:b[3]}})}catch(e){}return r}}
