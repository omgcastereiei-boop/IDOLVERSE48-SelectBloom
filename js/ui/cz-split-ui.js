// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Costume Studio: "Parts of this garment" + catalogue rows for the parts
//  (engine: js/art/cz-split.js) and the three headwear categories: accessories, hats, twin tails / ponytails.
//  Display only: where a piece is stored in a design never changes.
// =====================================================================================
(function(){const at=k=>CZT.findIndex(u=>u[0]==k),row=k=>CZT[at(k)];
 // ---- three headwear categories ----
 const H=row('u_head'),A=row('u_hat'),R=row('u_hrb');if(H&&A&&R){
  ['u_hgirl','u_hboy','u_hboy2','u_h48','u_h2h'].forEach(k=>{const i=at(k);if(i<0)return;CZT.splice(i,1)[0][3].forEach(c=>{if(!H[3].includes(c))H[3].push(c)})});
  const mv=(u,x)=>{[H,A,R].forEach(q=>{if(q!=u)q[4]=q[4].filter(y=>y!=x)});if(!u[4].includes(x))u[4].push(x)};
  ['a.hat','a.mortar','hd.santahat','hd.witchhat','hd.miniwitch','hd.rbHat','hd.tnRose','hd.jsGold','hgirl.h7g13','hboy.h7b22','h48.o4h6','h48.o4h18','h48.o4h19'].forEach(x=>mv(A,x));
  H[3].forEach(c=>{const C=CZ_CATS.find(x=>x.k==c);if(C)C.items.forEach(([k])=>{if(CZX[k]&&CZX[k].full)mv(A,c+'.'+k)})});
  const g=row('u_glass');if(g&&CZX.hairscarf)mv(H,'sbeach.hairscarf');
  const fl=row('u_flower');if(fl&&!fl[4].includes('stro.corsage'))fl[4].push('stro.corsage');
  H[1]='Head accessories';A[1]='Hats';R[1]='Twin tails & ponytails';
  Object.assign(I18N_TH,{'Head accessories':'เครื่องประดับหัว','Hats':'หมวก','Twin tails & ponytails':'ทวินเทล / โพนี่เทล'})}
 // ---- rows for the parts ----
 if(!CZT_SEC.some(s=>s[0]=='part')){CZT_SEC.splice(1,0,['part','Costume parts']);I18N_TH['Costume parts']='ชิ้นส่วนชุด';CZZ_IC['Costume parts']=CZZ_IC['ชิ้นส่วนชุด']='split'}
 CZI.split='<path d="M8 4 4 6v5l3-1v9h4M16 4l4 2v5l-3-1v9h-4M12 3v2M12 8v2M12 13v2M12 18v2"/>';
 ['pzcol','pzbow','pzbtn','pzfrl','pztrm','pzpan','pzblt','pzdec','pzslv'].forEach(c=>{if(at('u_'+c)<0)CZT.push(['u_'+c,CZ_CATS.find(x=>x.k==c).n,'part',[c],[]])})})();
// the same part used by several garments is listed once (the others stay available from their garment)
{const f=cztList;cztList=function(){const L=f.apply(this,arguments),E=ui.czE;L.forEach(u=>{if(u.sec=='part')u.items=u.items.filter(([c,k])=>!CZX[k].dup||(E&&E.p&&czGetSlot(E.p,c+'.'+k)))});return L}}
// ---- the garment being edited ------------------------------------------------------------------------------------------------------
const CZSP_ED=['top','outer','dr','bottom','sleeve'],czspSel=()=>{const E=ui.czE;if(!E||!E.p||!CZSP_ED.includes(E.sel))return null;const P=E.p[E.sel];if(!P||!P.t)return null;const d=czspDef(E.sel,P.t,P.v);return d&&{E,P,d,cat:E.sel}};
const czspNm=(x,p)=>{const k=CZSP_KIND[p.kind]||['Detail','รายละเอียด'],same=Object.values(x.d.parts).filter(q=>q.kind==p.kind),i=same.indexOf(p);return CZL_T(k[0],k[1])+(same.length>1?' '+(i+1):'')};
const czspP=(x)=>{const P=x.P;if(!P.pt||P.pt.k!=P.t)P.pt={k:P.t};return P.pt};
const czspClean=P=>{if(P.pt&&Object.keys(P.pt).length<2)delete P.pt};
function czspTog(id){const x=czspSel();if(!x||!czlEd())return;const pt=czspP(x);if(pt[id])delete pt[id];else pt[id]=1;czspClean(x.P);x.E.dirty=1;render()}
// the detached pieces of this garment that are worn now
function czspWorn(x){const L=[];for(const id in x.d.parts){const k=czspKey(x.cat,x.P.t,id),D=CZX[k];if(D&&x.E.p[D.cat]&&x.E.p[D.cat][k])L.push([id,D.cat,k])}return L}
function czspTake1(x,id,ord){const p=x.d.parts[id],k=czspKey(x.cat,x.P.t,id),D=CZX[k];if(!D)return false;const P=x.P,pt=czspP(x);if(pt[id]&&x.E.p[D.cat]&&x.E.p[D.cat][k])return false;pt[id]=1;
 const q=czPiece(k,...[0,1,2].map(i=>P[p.roles[i]]||['#ffffff','#ffffff','#f3c35c'][i]));q.v=Math.max(0,D.sp.vs.indexOf(Math.min(P.v|0,99)));if(q.v<0)q.v=0;
 if(p.roles[0]=='c1')['pat','ps','pd','pr','gc','ga','gh','fab','pc','dc'].forEach(f=>{if(P[f]!=null)q[f]=Array.isArray(P[f])?P[f].slice():P[f]});
 if(x.cat!='sleeve')['s','dx','dy','r'].forEach(f=>{if(P[f]!=null)q[f]=P[f]});
 // colours of the garment that the three colour boxes do not cover (shading taken from the main colour …)
 q.b={};['c1','c2','c3','pc','dc'].forEach(f=>{if(!p.roles.includes(f)&&P[f])q.b[f]=P[f]});
 (x.E.p[D.cat]=x.E.p[D.cat]||{})[k]=q;if(ord){const i=ord.indexOf(x.cat);if(p.under){ord.splice(Math.max(0,i),0,D.cat+'.'+k);return true}let j=i;while(ord[j+1]&&ord[j+1].includes('_'+P.t+'_'))j++;ord.splice(i<0?ord.length:j+1,0,D.cat+'.'+k)}return true}
const czspM=p=>!!(p&&p.top&&T4X[p.top.t]&&!czlOnT(p.dr));
function czspOrd(x){if(x.cat=='sleeve')return null;const p=x.E.p,cov=czlCover(x.E)||czspM(p);if(czlArr(p.LY).length||(x.cat=='top'&&!cov)||(x.cat=='bottom'&&cov)||czlOnT(p.collar)||(czlOnT(p.outer)&&x.cat!='outer')||Object.values(x.d.parts).some(q=>q.under))return czlOrder(p,cov);return null}
// a top with pieces in front of the skirt keeps them there when layers are used
{const f=czlNat;czlNat=function(cd,cover){return f.call(this,cd,cover||czspM(cd))}}
// shapes of a garment are drawn back to front: detach in that order
const czspIds=x=>Object.keys(x.d.parts).sort((a,b)=>{const m=id=>{const c=Object.entries(x.d.parts[id].ch)[0];return(c[0][0]=='M'?1e4:0)+Math.min(...c[1])};return m(a)-m(b)});
function czspDetach(id){const x=czspSel();if(!x||!czlEd())return;const ord=czspOrd(x);if(!czspTake1(x,id,ord))return;if(ord)x.E.p.LY=ord;x.E.dirty=1;toast(CZL_T('Detached. It is now a piece of its own in the list of worn pieces.','แยกแล้ว ตอนนี้เป็นชิ้นอิสระ อยู่ในรายการชิ้นที่สวมอยู่'));render()}
function czspAll(){const x=czspSel();if(!x||!czlEd())return;const ord=czspOrd(x),pt=x.P.pt||{};let n=0;czspIds(x).forEach(id=>{if(!pt[id]&&czspTake1(x,id,ord))n++});czspClean(x.P);if(!n)return;if(ord)x.E.p.LY=ord;x.E.dirty=1;toast(CZL_T(`${n} parts are now pieces of their own.`,`แยกเป็นชิ้นอิสระ ${n} ชิ้นแล้ว`));render()}
function czspPlain(){const x=czspSel();if(!x||!czlEd())return;const pt=czspP(x);for(const id in x.d.parts)pt[id]=1;x.E.dirty=1;render()}
function czspBack(){const x=czspSel();if(!x||!czlEd())return;const gone=czspWorn(x).map(([,c,k])=>{delete x.E.p[c][k];return c+'.'+k});delete x.P.pt;if(x.E.p.LY)x.E.p.LY=czlArr(x.E.p.LY).filter(q=>!gone.includes(q));x.E.dirty=1;render()}
function czspTh(x,id){try{const k=czspKey(x.cat,x.P.t,id),D=CZX[k],p=x.d.parts[id];if(!D||!D.draw)return czIco('split');const bb=czlBBox(D.cat,k),P=czPiece(k,...[0,1,2].map(i=>x.P[p.roles[i]]||'#ffffff'));P.v=Math.max(0,D.sp.vs.indexOf(x.P.v|0));const s=D.draw({P,f:P.c1});if(!s)return czIco('split');let vb='18 36 64 64';if(bb){const w=Math.max(bb[2]-bb[0],bb[3]-bb[1],8)*1.15;vb=[(bb[0]+bb[2]-w)/2,(bb[1]+bb[3]-w)/2,w,w].map(N2).join(' ')}return`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`}catch(e){return czIco('split')}}
function czspHtml(){const x=czspSel();if(!x)return'';const ids=czspIds(x),ed=czlEd()?'':'disabled',pt=x.P.pt&&x.P.pt.k==x.P.t?x.P.pt:{},W=new Set(czspWorn(x).map(w=>w[0])),any=ids.some(i=>pt[i]),left=ids.some(i=>!pt[i]&&CZX[czspKey(x.cat,x.P.t,i)]);
 return`<div class="czspx" data-notr><div class="czsub">${CZL_T('Parts of this garment','ชิ้นย่อยของชิ้นนี้')} <small>${ids.length}</small></div><p class="st">${CZL_T('Hide a part, or detach it to recolour, move, resize, layer and combine it on its own.','ซ่อนทีละชิ้นได้ หรือกด “แยก” ให้เป็นชิ้นอิสระ แล้วเปลี่ยนสี ย้าย ย่อขยาย สลับเลเยอร์ได้เอง')}</p>
 <div class="row"><button class="b s" ${ed||!left?'disabled':''} onclick="czspAll()">${CZL_T('Detach all','แยกทั้งหมด')}</button><button class="b s" ${ed} onclick="czspPlain()">${CZL_T('Plain garment','ตัวเปล่า')}</button><button class="b s" ${ed||!(any||W.size)?'disabled':''} onclick="czspBack()">${CZL_T('Put back together','คืนเป็นชิ้นเดิม')}</button></div>
 <div class="czspg">${ids.map(id=>{const p=x.d.parts[id],off=!!pt[id],w=W.has(id),can=!!CZX[czspKey(x.cat,x.P.t,id)];return`<div class="czspi ${off?'off':''} ${w?'sep':''}"><span class="czspt">${czspTh(x,id)}</span><b>${esc(czspNm(x,p))}</b><span class="czspr">${w?`<button class="b s" onclick="cz3Edit('${CZX[czspKey(x.cat,x.P.t,id)].cat}.${czspKey(x.cat,x.P.t,id)}')">${CZL_T('Edit','แก้ไข')}</button>`:`<button class="b s" ${ed} onclick="czspTog('${id}')">${off?CZL_T('Show','แสดง'):CZL_T('Hide','ซ่อน')}</button>${can&&!off?`<button class="b s p" ${ed} onclick="czspDetach('${id}')">${CZL_T('Detach','แยก')}</button>`:''}`}</span></div>`}).join('')}</div></div>`}
{const f=czGridHtml;czGridHtml=function(E){let h=f.apply(this,arguments);try{const s=E===ui.czE?czspHtml():'';if(s){const i=h.indexOf('<div class="czedit">'),j=i<0?-1:h.indexOf('</h3>',i);if(j>=0)h=h.slice(0,j+5)+s+h.slice(j+5)}}catch(e){console.error(e)}return h}}
