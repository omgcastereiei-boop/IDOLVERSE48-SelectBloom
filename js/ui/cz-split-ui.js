// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Costume Studio: garments are plain, their details are listed by category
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
 // ---- every part is listed in the category of what it is ----
 CZI.split='<path d="M8 4 4 6v5l3-1v9h4M16 4l4 2v5l-3-1v9h-4M12 3v2M12 8v2M12 13v2M12 18v2"/>';
 const add=(k,n,th)=>{if(at(k)<0)CZT.splice(Math.max(0,at('u_bod')),0,[k,n,'detail',[],[]]);I18N_TH[n]=th};
 add('u_bow','Bows & ribbons','โบว์และริบบิ้น');add('u_btn','Buttons & studs','กระดุมและหมุด');add('u_inner','Inner shirts & front panels','เสื้อตัวในและแผ่นหน้าอก');add('u_pock','Pockets & tabs','กระเป๋าและแถบ');
 const put=(k,x)=>{const u=row(k)||row('u_bod');if(!u[4].includes(x))u[4].push(x)},SK=new Set(['panel','body','frill','tier','hem','tail','fur','fringe']);
 const TO={collar:'u_collar',epaulette:'u_shd',belt:'u_belt',waistband:'u_belt',buckle:'u_belt',bow:'u_bow',btn:'u_btn',stud:'u_btn',ring:'u_btn',frill:'u_trim',tier:'u_trim',lace:'u_trim',hem:'u_trim',fur:'u_trim',fringe:'u_trim',trim:'u_trim',braid:'u_trim',cord:'u_trim',rib:'u_trim',strap:'u_trim',panel:'u_inner',shirt:'u_inner',body:'u_inner',pocket:'u_pock',flap:'u_pock',patch:'u_pock',tail:'u_bk',hood:'u_collar'};
 CZX_CAT.filter(c=>/^pz/.test(c.k)).forEach(c=>c.items.forEach(([k])=>{const{cat,t,id,vs}=CZX[k].sp,p=czspDef(cat,t,vs[0]).parts[id];put(cat=='sleeve'?'u_sleeve':(cat=='bottom'||cat=='dr')&&SK.has(p.kind)?'u_layer':TO[p.kind]||'u_bod',c.k+'.'+k)}));
 // bows that were spread over other categories
 ['bod','nck','sdet','belt','bk'].forEach(c=>{const C=CZ_CATS.find(x=>x.k==c);if(C)C.items.forEach(([k,n])=>{if(/\b(bows?|ribbon tie|neck ribbon)\b/i.test(n))put('u_bow',c+'.'+k)})})})();
// the same part used by several garments is listed once
{const f=cztList;cztList=function(){const L=f.apply(this,arguments),E=ui.czE;L.forEach(u=>{u.items=u.items.filter(([c,k])=>!/^pz/.test(c)||(!CZX[k].dup&&!(CZX[k].sp&&czspKeep(CZX[k].sp.cat,CZX[k].sp.t,CZX[k].sp.id)))||(E&&E.p&&czGetSlot(E.p,c+'.'+k)))});return L}}
// ---- choosing a garment gives the plain garment; its details are chosen in their own categories --------------------------------------
const CZSP_ONE=new Set(['top','outer','dr','bottom','collar','sleeve']);
{const f=czThumb;czThumb=function(cat,t){const o=CZSP_TH;CZSP_TH=CZSP_ONE.has(cat)?{cat,t}:null;try{return f.apply(this,arguments)}finally{CZSP_TH=o}}}
{const f=czItem;czItem=function(cat,t){const E=ui.czE,p=E&&E.p,a=arguments,self=this;if(!p||!czlEd())return f.apply(this,a);
  if(CZSP_ONE.has(cat)){const b=(p[cat]||{}).t;if(b==t||!CZSP[cat+'.'+t])return f.apply(this,a);const r=cz3Quiet(()=>f.apply(self,a)),P=ui.czE&&ui.czE.p&&ui.czE.p[cat];if(P&&P.t==t)P.pt={k:t,all:1};render();return r}
  // a part of the garment worn now: its place, its order and its colours
  const D=CZX[t];if(D&&D.sp&&D.cat==cat&&!czGetSlot(p,cat+'.'+t)&&p[D.sp.cat]&&p[D.sp.cat].t==D.sp.t){const r=cz3Quiet(()=>f.apply(self,a)),q=ui.czE.p;if(q[cat]&&q[cat][t]){delete q[cat][t];const P=q[D.sp.cat],d=czspDef(D.sp.cat,P.t,P.v),x={E:ui.czE,P,d,cat:D.sp.cat};if(d&&d.parts[D.sp.id]){const ord=czspOrd(x);czspTake1(x,D.sp.id,ord);if(ord)q.LY=ord}else q[cat][t]=czPiece(t,...D.col)}render();return r}
  return f.apply(this,a)}}
{const f=cz3BowHas;cz3BowHas=function(path,P){return P&&P.pt&&P.pt.all&&P.pt.k==P.t?false:f.apply(this,arguments)}}
// ---- the garment being edited ------------------------------------------------------------------------------------------------------
const CZSP_ED=['top','outer','dr','bottom','sleeve'],czspSel=()=>{const E=ui.czE;if(!E||!E.p||!CZSP_ED.includes(E.sel))return null;const P=E.p[E.sel];if(!P||!P.t)return null;const d=czspDef(E.sel,P.t,P.v);return d&&{E,P,d,cat:E.sel}};
const czspNm=(x,p)=>{const k=CZSP_KIND[p.kind]||['Detail','รายละเอียด'],same=Object.values(x.d.parts).filter(q=>q.kind==p.kind),i=same.indexOf(p);return CZL_T(k[0],k[1])+(same.length>1?' '+(i+1):'')};
const czspP=(x)=>{const P=x.P;if(!P.pt||P.pt.k!=P.t)P.pt={k:P.t};return P.pt};
const czspClean=P=>{if(P.pt&&Object.keys(P.pt).length<2)delete P.pt};
// the detached pieces of this garment that are worn now
function czspWorn(x){const L=[];for(const id in x.d.parts){const k=czspKey(x.cat,x.P.t,id),D=CZX[k];if(D&&x.E.p[D.cat]&&x.E.p[D.cat][k])L.push([id,D.cat,k])}return L}
function czspTake1(x,id,ord){const p=x.d.parts[id],k=czspKey(x.cat,x.P.t,id),D=CZX[k];if(!D)return false;const P=x.P,pt=czspP(x);if(x.E.p[D.cat]&&x.E.p[D.cat][k])return false;if(!pt.all)pt[id]=1;
 const q=czPiece(k,...[0,1,2].map(i=>P[p.roles[i]]||['#ffffff','#ffffff','#f3c35c'][i]));q.v=Math.max(0,D.sp.vs.indexOf(Math.min(P.v|0,99)));if(q.v<0)q.v=0;
 if(p.roles[0]=='c1')['pat','ps','pd','pr','gc','ga','gh','fab','pc','dc'].forEach(f=>{if(P[f]!=null)q[f]=Array.isArray(P[f])?P[f].slice():P[f]});
 if(x.cat!='sleeve')['s','dx','dy','r'].forEach(f=>{if(P[f]!=null)q[f]=P[f]});
 // colours of the garment that the three colour boxes do not cover (shading taken from the main colour …)
 q.b={};['c1','c2','c3','pc','dc'].forEach(f=>{if(!p.roles.includes(f)&&P[f])q.b[f]=P[f]});
 (x.E.p[D.cat]=x.E.p[D.cat]||{})[k]=q;if(ord){const i=ord.indexOf(x.cat);if(p.under){ord.splice(Math.max(0,i),0,D.cat+'.'+k);return true}const ids=czspIds(x),n=ids.indexOf(id);let j=i<0?ord.length-1:i;ids.slice(0,n).forEach(o=>{const kk=czspKey(x.cat,x.P.t,o),z=CZX[kk]?ord.indexOf(CZX[kk].cat+'.'+kk):-1;if(z>j)j=z});ord.splice(j+1,0,D.cat+'.'+k)}return true}
const czspM=p=>!!(p&&p.top&&T4X[p.top.t]&&!czlOnT(p.dr));
function czspOrd(x){if(x.cat=='sleeve')return null;const p=x.E.p,cov=czlCover(x.E)||czspM(p);if(czlArr(p.LY).length||(x.cat=='top'&&!cov)||(x.cat=='bottom'&&cov)||czlOnT(p.collar)||(czlOnT(p.outer)&&x.cat!='outer')||Object.values(x.d.parts).some(q=>q.under))return czlOrder(p,cov);return null}
// a top with pieces in front of the skirt keeps them there when layers are used
{const f=czlNat;czlNat=function(cd,cover){return f.call(this,cd,cover||czspM(cd))}}
// shapes of a garment are drawn back to front: detach in that order
const czspIds=x=>Object.keys(x.d.parts).filter(id=>!czspKeep(x.cat,x.P.t,id)||(x.P.pt&&x.P.pt.k==x.P.t&&x.P.pt[id])).sort((a,b)=>{const m=id=>{const c=Object.entries(x.d.parts[id].ch)[0];return(c[0][0]=='M'?1e4:0)+Math.min(...c[1])};return m(a)-m(b)});
// wear / take off one detail; wear all of them
function czspTap(id){const x=czspSel();if(!x||!czlEd())return;const k=czspKey(x.cat,x.P.t,id),D=CZX[k],W=x.E.p[D.cat]&&x.E.p[D.cat][k];
 if(W){delete x.E.p[D.cat][k];if(x.E.p.LY)x.E.p.LY=czlArr(x.E.p.LY).filter(q=>q!=D.cat+'.'+k)}else if(!czspIsPlain(x)&&!(x.P.pt&&x.P.pt[id])){czspP(x)[id]=1}else{const ord=czspOrd(x);czspTake1(x,id,ord);if(ord)x.E.p.LY=ord}x.E.dirty=1;render()}
const czspIsPlain=x=>!!(x.P.pt&&x.P.pt.k==x.P.t&&x.P.pt.all);
function czspAll(){const x=czspSel();if(!x||!czlEd())return;const ord=czspOrd(x),plain=czspIsPlain(x),pt=x.P.pt&&x.P.pt.k==x.P.t?{...x.P.pt}:{};czspIds(x).forEach(id=>{if(plain||!pt[id])czspTake1(x,id,ord)});x.P.pt={k:x.P.t,all:1};if(ord)x.E.p.LY=ord;x.E.dirty=1;render()}
function czspPlain(){const x=czspSel();if(!x||!czlEd())return;const gone=czspWorn(x).map(([,c,k])=>{delete x.E.p[c][k];return c+'.'+k});x.P.pt={k:x.P.t,all:1};if(x.E.p.LY)x.E.p.LY=czlArr(x.E.p.LY).filter(q=>!gone.includes(q));x.E.dirty=1;render()}
function czspTh(x,id){try{const k=czspKey(x.cat,x.P.t,id),D=CZX[k],p=x.d.parts[id];if(!D||!D.draw)return czIco('split');const bb=czlBBox(D.cat,k),P=czPiece(k,...[0,1,2].map(i=>x.P[p.roles[i]]||'#ffffff'));P.v=Math.max(0,D.sp.vs.indexOf(x.P.v|0));const s=D.draw({P,f:P.c1});if(!s)return czIco('split');let vb='18 36 64 64';if(bb){const w=Math.max(bb[2]-bb[0],bb[3]-bb[1],8)*1.15;vb=[(bb[0]+bb[2]-w)/2,(bb[1]+bb[3]-w)/2,w,w].map(N2).join(' ')}return`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`}catch(e){return czIco('split')}}
function czspHtml(){const x=czspSel();if(!x)return'';const ids=czspIds(x).filter(id=>CZX[czspKey(x.cat,x.P.t,id)]);if(!ids.length)return'';const ed=czlEd()?'':'disabled',pl=czspIsPlain(x),pt=x.P.pt&&x.P.pt.k==x.P.t?x.P.pt:{},W=new Set(czspWorn(x).map(w=>w[0])),on=id=>W.has(id)||(!pl&&!pt[id]),all=ids.every(id=>W.has(id)),none=pl&&!W.size;
 return`<div class="czspx" data-notr><div class="czsub">${CZL_T('Details made for this piece','รายละเอียดที่เข้าชุดกับชิ้นนี้')}</div><p class="st">${CZL_T('Tap to wear or take off. The same pieces are in their own categories (collars, bows, buttons, waist, trims …) and fit any garment.','แตะเพื่อใส่หรือถอด ชิ้นเดียวกันนี้อยู่ในหมวดของมันด้วย (ปก โบว์ กระดุม เอว ขอบแต่ง ฯลฯ) และใส่กับชุดอื่นได้')}</p>
 <div class="row"><button class="b s" ${ed||all?'disabled':''} onclick="czspAll()">${CZL_T('Wear all','ใส่ครบทุกชิ้น')}</button><button class="b s" ${ed||none?'disabled':''} onclick="czspPlain()">${CZL_T('Take all off','ถอดทั้งหมด')}</button></div>
 <div class="czspg">${ids.map(id=>`<button class="czspi ${on(id)?'sep':''}" ${ed} onclick="czspTap('${id}')" aria-pressed="${on(id)}"><span class="czspt">${czspTh(x,id)}</span><b>${esc(czspNm(x,x.d.parts[id]))}${on(id)?' ✓':''}</b></button>`).join('')}</div></div>`}
{const f=czGridHtml;czGridHtml=function(E){let h=f.apply(this,arguments);try{const s=E===ui.czE?czspHtml():'';if(s){const i=h.indexOf('<div class="czedit">'),j=i<0?-1:h.indexOf('</h3>',i);if(j>=0)h=h.slice(0,j+5)+s+h.slice(j+5)}}catch(e){console.error(e)}return h}}
