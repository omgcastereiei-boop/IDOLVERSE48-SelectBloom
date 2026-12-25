// =====================================================================================
//  Open shirt necks: a shirt collar is part of the shirt. The top button is undone, skin shows in a V down the
//  neck, and the collar wings fold out from the sides of the neck. Ties and bows sit at the bottom of the V.
//  Used by every shirt-type collar (shirtc, ppcol, longpoint), built-in collars and dresses with a shirt collar.
//  Variant "Buttoned to the top" keeps the closed neck.
// =====================================================================================
const NK_SHUT={shirtc:1,longpoint:1,ppcol:2};                                      // variant index of the closed neck
{const C=CZ_CATS.find(c=>c.k=='collar');C.vars=C.vars||{};C.vars.shirtc=['Open neck','Buttoned to the top'];C.vars.longpoint=['Open neck','Buttoned to the top'];C.vars.ppcol=['Plain','Striped edge','Buttoned to the top']}
// neck pieces that sit at the bottom of the V: [depth of the V, how far the piece moves down, tie band around the neck]
const NK_PC={pptie:[54.4,0,1],ppribbon:[52.4,2.4,1],necktie:[51.6,5,1],k2tie:[51.6,5,1],stbow:[50.8,1.8,0],bowtie:[50.4,2.2,0],layrib:[50.8,1.8,1],fwbow:[50.8,1.4,0],ftbow:[50.8,1.6,1],jabot:[50,1,0],k2jabot:[50,1,0],mkjab:[50,1.4,0],chestbow:[53,0,0],rosette:[53,0,0],s5slim:[53,0,1],s5thin:[51.4,0,1]};
let NK_ON=0,NK_W=0;                                                                 // depth of the V while an outfit is drawn; extra neck width (male)
const nkX=(y,D)=>(4+NK_W)*Math.pow(Math.max(0,(D-y)/(D-44)),.92);                    // half width of the opening at height y
const nkOn=P=>!!(P&&P.t&&P.t!='none'&&!P.hid);
function nkCollar(cd){if(!cd)return null;if(nkOn(cd.collar))return cd.collar;try{const d=cd.dr;if(nkOn(d)&&CZX_DR[d.t]){const R=CZX_DR[d.t];return R.col?{...d,t:R.col,c1:R.colC?d[R.colC]:d.c1,v:0}:null}return cz3Builtin(cd).collar||null}catch(e){return null}}
function nkDepth(cd){const C=nkCollar(cd);if(!C||NK_SHUT[C.t]==null||(C.v|0)==NK_SHUT[C.t])return 0;let D=54.6;if(cd.nck)for(const k in cd.nck)if(NK_PC[k]&&cd.nck[k]&&!cd.nck[k].hid)D=Math.min(D,NK_PC[k][0]);if(cd.x&&nkOn(cd.x.ribbon))D=Math.min(D,50.4);return D}
// the opening: skin, shadow of the collar, hints of the collarbones, shirt edges
function nkOpen(D,sk,f,l){const X=y=>nkX(y,D),E=k=>[44,46.4,48.8,51].filter(y=>y<D-.8).map(y=>`${Q(50-k*X(y))} ${y}`),a=E(1),b=E(-1).reverse(),n=3+NK_W*.6;
 return`<path d="M${Q(50-n)} 43.6L${Q(50+n)} 43.6L${b.slice().reverse().join('L')}L50 ${D}L${a.slice().reverse().join('L')}Z" fill="${sk[0]}"/><path d="M${Q(50-n)} 42.2Q${Q(50-n-.2)} 44.600 ${Q(50-X(46))} 46M${Q(50+n)} 42.2Q${Q(50+n+.2)} 44.600 ${Q(50+X(46))} 46" stroke="${sk[2]}" stroke-width=".26" fill="none" opacity=".6"/>`
 +(D>51?`<path d="M49.4 48.400Q48.200 47.500 ${Q(50-X(47.2)+.3)} 47.2M50.600 48.400Q51.800 47.500 ${Q(50+X(47.2)-.3)} 47.2" stroke="${sk[2]}" stroke-width=".34" fill="none" stroke-linecap="round" opacity=".55"/>`:'')
 +`<path d="M${a.join('L')}L50 ${D}L${b.join('L')}" fill="none" stroke="${l}" stroke-width=".36" stroke-linejoin="round"/>`
 +`<path d="M50 ${D}V${Q(D+2.6)}" stroke="${l}" stroke-width=".28"/>`}
// tie band: follows both edges of the V and goes under the collar
const nkBand=(D,f,l)=>[1,-1].map(k=>{const X=y=>nkX(y,D);return`<path d="M${Q(50-k*(X(46)-.2))} 46L${Q(50-k*(X(49)-.1))} 49L50 ${Q(D-.3)}L${Q(50-k*.9)} ${Q(D+1.300)}L${Q(50-k*(X(49)+1.700))} 49.6L${Q(50-k*(X(46)+1.700))} 46Z" fill="${f}" stroke="${l}" stroke-width=".3" stroke-linejoin="round"/>`}).join('');
// one wing: from the side of the neck out over the shoulder line, down to the point, back along the V
function nkWing(k,D,f,l,o={}){const X=y=>nkX(y,D),yi=Math.min(o.yi||50,D-1.2),n=2.900+NK_W*.7,tx=o.tx||6.900,ty=o.ty||53,p=x=>Q(50-k*x);
 return`<path d="M${p(n)} 41.8Q${p(6.200+NK_W)} 42.900 ${p(7.700+NK_W)} 46.2L${p(tx+NK_W*.6)} ${ty}L${p(X(yi)+.1)} ${Q(yi)}Q${p(X(46)-.1)} 46.4 ${p(n)} 41.8Z" fill="${f}" stroke="${l}" stroke-width=".36" stroke-linejoin="round"/><path d="M${p(n+.9)} 43Q${p(5.400+NK_W)} 43.800 ${p(6.500+NK_W)} 46.2" stroke="${l}" stroke-width=".2" fill="none" opacity=".55"/>`}
const nkEdge=(k,D,c,w,m,o={})=>{const yi=Math.min(o.yi||50,D-1.2),tx=(o.tx||6.900)+NK_W*.6,ty=o.ty||53,x=nkX(yi,D),p=v=>Q(50-k*v);return`<path d="M${p(7.700+NK_W-m*.9)} 46.4L${p(tx-m*.55)} ${Q(ty-m*1.500)}L${p(x+m*.7)} ${Q(yi-m*.8)}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`};
CZX_COL.shirtc=(C,f,l)=>NK_ON?nkWing(1,NK_ON,f,l,{ty:52.4})+nkWing(-1,NK_ON,f,l,{ty:52.4}):'';
{const f0=CZX_COL.ppcol;CZX_COL.ppcol=(C,f,l,sk)=>NK_ON?[1,-1].map(k=>nkWing(k,NK_ON,f,l)+(C.v==1?nkEdge(k,NK_ON,C.c2,.42,.8)+nkEdge(k,NK_ON,C.c3,.36,1.7):'')).join(''):f0(C,f,l,sk)}
{const f0=CZX_COL.longpoint,o={tx:6.200,ty:61};CZX_COL.longpoint=(C,f,l,sk)=>NK_ON?[1,-1].map(k=>nkWing(k,NK_ON,f,l,o)+`<path d="M${Q(50-k*(7.300+NK_W))} 47L${Q(50-k*(6.300+NK_W*.6))} 59" stroke="${C.c2}" stroke-width=".9" stroke-linecap="round"/>`).join(''):f0(C,f,l,sk)}
Object.keys(NK_PC).forEach(k=>{const D=CZX[k];if(!D||!D.draw)return;const f=D.draw,dy=NK_PC[k][1];if(dy)D.draw=function(){const s=f.apply(this,arguments);return NK_ON&&s?`<g transform="translate(0 ${dy})">${s}</g>`:s}});
{const f=modOutfit;modOutfit=function(cd,id,D,sk){const p0=NK_ON,w0=NK_W;let d=0;try{d=nkDepth(cd)}catch(e){console.error(e)}NK_ON=d;NK_W=torsoD===torsoD0?0:.9;
 try{const O=f.apply(this,arguments);if(!d||!O)return O;const T=nkOn(cd.dr)?cd.dr:cd.top||{},l=czLine(T.c1||'#ffffff');let s=nkOpen(d,sk,O.sc,l);
  if(cd.nck)for(const k in cd.nck){const P=cd.nck[k],q=NK_PC[k];if(P&&!P.hid&&q&&q[2]&&!(k=='pptie'&&P.v==1)){const r=czPat(id+'nkb',P);if(r.d)O.defs=(O.defs||'')+r.d;s+=nkBand(d,r.f,k2D(P.c1||'#444444',.5));break}}
  // above the shirt itself, below everything worn on it
  const m=O.mid||'',i=O.midT?m.indexOf(O.midT):-1,j=i<0?0:i+O.midT.length;O.mid=m.slice(0,j)+s+m.slice(j);return O}
 finally{NK_ON=p0;NK_W=w0}}}
Object.assign(typeof I18N_TH!='undefined'?I18N_TH:{},{'Open neck':'เปิดคอ','Buttoned to the top':'ติดกระดุมถึงคอ'});
