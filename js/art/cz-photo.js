// =====================================================================================
//  Costume pieces drawn from the player's reference photos
//  · Sleeves: ribbon-trimmed wing ruffle; wing ruffle + shirred striped arm ruffle (cold shoulder);
//    off-shoulder tulle tiers
//  · Skirt: floral & tulle tiers, short in front, with a long ruffle-edged train behind the legs
//  Picking one of them starts with the colours of the photo (CZ_PHOTO); every colour can then be changed.
// =====================================================================================
const CZ_PHOTO={
 sleeve:{wingrib:{c1:'#ffffff',c2:'#ffffff',c3:'#d9202e',pc:'#ffffff',dc:'#ffffff'},
  wingstripe:{c1:'#ffffff',c2:'#27325f',c3:'#d9202e',pc:'#ffffff',dc:'#ffffff'},
  tulletier:{c1:'#b79ae0',c2:'#fbf6f2',c3:'#2c3570',pc:'#e58fc0',dc:'#eeb0d2'}},
 bottom:{hilotrain:{c1:'#b79ae0',c2:'#fbf6f2',c3:'#2c3570',pc:'#e58fc0',dc:'#eeb0d2'}}};
const phP=(P,c)=>({c1:'#ffffff',c2:'#ffffff',c3:'#d9202e',pc:'#ffffff',dc:'#ffffff',...(P||{}),...c});
// a gathered edge from (x0,y0) to (x1,y1): n flutes of depth d, bent by bow (at right angles to the line); returns points + path
function phEdge(x0,y0,x1,y1,n,d,bow=0){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,at=t=>{const b=Math.sin(t*Math.PI)*bow;return[x0+dx*t+nx*b,y0+dy*t+ny*b]};
 let p='';const V=[at(0)];for(let i=0;i<n;i++){const m=at((i+.5)/n),e=at((i+1)/n),k=d*(i%2?1.35:1.9);p+=`Q${Q(m[0]+nx*k)} ${Q(m[1]+ny*k)} ${Q(e[0])} ${Q(e[1])}`;V.push(e)}return{p,V,m:`M${Q(x0)} ${Q(y0)}`}}
const phTrim=(E,c,w)=>`<path d="${E.m}${E.p}" fill="none" stroke="${czLine(c)}" stroke-width="${Q(w+.35)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${E.m}${E.p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// local frame on the arm: origin on the limb at t, +y down the arm, -x away from the body (mirrored for the other arm)
const phOn=(J,t,side,k,svg)=>{const a=czxLimb(J,Math.max(.03,t));let r=a.ang-90;while(r>180)r-=360;while(r<-180)r+=360;return`<g transform="translate(${Q(a.x)} ${Q(a.y)}) rotate(${Q(r*k)})${side?' scale(-1 1)':''}">${svg}</g>`};
// the wing: a stiff ruffle standing out from the strap, its outer edge bound with ribbon
function phWing(P,s=1){const l=mixc(P.c1,'#4a4668',.42),E=phEdge(-7.8,-6.4,3,8.6,4,.7,4.6),V=E.V,o=[[5,-4.2],[5,-2.6],[4.8,-.8],[4.4,1.2],[3.8,3.6]];
 const fold=(k,q)=>{const[x,y]=V[k],[a,b]=o[k];return`Q${Q((x+a)/2-.4)} ${Q((y+b)/2-q)} ${Q(a)} ${Q(b)}`};
 return`<g transform="scale(${s})"><path d="M6 -4.6Q1 -5.8 -3 -7Q-5.6 -7.6 -7.8 -6.4${E.p}Q5.4 4 6 -4.6Z" fill="${P.c1}" stroke="${l}" stroke-width=".32" stroke-linejoin="round"/>${[1,2,3].map(k=>{const[x,y]=V[k],[a,b]=o[k],[x2,y2]=[x+(V[k+1][0]-x)*.42,y+(V[k+1][1]-y)*.42];return`<path d="M${Q(x)} ${Q(y)}${fold(k,.7)}L${Q(x2)} ${Q(y2)}Z" fill="${l}" opacity=".17"/><path d="M${Q(x)} ${Q(y)}${fold(k,.7)}" stroke="${l}" stroke-width=".3" fill="none" opacity=".85"/>`}).join('')}${[0,1,2,3].map(k=>{const x=(V[k][0]+V[k+1][0])/2,y=(V[k][1]+V[k+1][1])/2;return`<path d="M${Q(x)} ${Q(y)}L${Q(x+(o[k][0]-x)*.45)} ${Q(y+(o[k][1]-y)*.45)}" stroke="${l}" stroke-width=".2" opacity=".55"/>`}).join('')}${phTrim(E,P.c3,1.1)}</g>`}
CZX_SLV.wingrib=(J,a1,a2,O,side)=>phOn(J,.03,side,.45,phWing(phP(O.slp),1.06));
// shirred ruffle on the upper arm: small frilled header, elastic, striped flare with ribbon, wide plain ruffle
CZX_SLV.wingstripe=(J,a1,a2,O,side)=>{const P=phP(O.slp),n=P.c2,ln=czLine(n),lw=mixc(P.c1,'#4a4668',.42);
 const W=phEdge(-7.4,9.6,5.6,9.2,6,1,.9),S=phEdge(-6.2,6,4.8,5.6,5,.7,.7),H=phEdge(-3.7,-2.2,3.5,-2.2,7,-.55,-.2);
 let st='';for(let i=0;i<10;i++){const u=(i+.5)/10,xa=-3.3+6.4*u,xb=-6.1+10.8*u;st+=`<path d="M${Q(xa-.09)} 0L${Q(xb-.24)} ${Q(6.6+Math.sin(u*Math.PI)*.9)}H${Q(xb+.16)}L${Q(xa+.09)} 0Z" fill="${P.pc}"/>`}
 const up=`<path d="M-3.4 0L${H.m.slice(1)}${H.p}L3.2 0Q0 .8 -3.4 0Z" fill="${n}" stroke="${ln}" stroke-width=".25"/>${[...Array(8)].map((_,i)=>`<path d="M${Q(-3+i*.85)} -.1L${Q(-3.2+i*.92)} -2.1" stroke="${P.pc}" stroke-width=".28"/>`).join('')}`;
 const g=`<path d="M-5 4.6L-7.4 9.6${W.p}L4 4.4Z" fill="${P.c1}" stroke="${lw}" stroke-width=".32" stroke-linejoin="round"/>${W.V.slice(1,-1).map(([x,y])=>`<path d="M${Q(x)} ${Q(y)}L${Q(x*.8)} ${Q(y-2.8)}" stroke="${lw}" stroke-width=".26" opacity=".75"/>`).join('')}<path d="${W.m}${W.p}" fill="none" stroke="${lw}" stroke-width=".22" transform="translate(0 -.7)" opacity=".6"/>`
  +`<path d="M-3.4 0L-6.2 6${S.p}L3.2 0Q0 .8 -3.4 0Z" fill="${n}" stroke="${ln}" stroke-width=".3"/>${st}${phTrim(S,P.c3,.85)}${up}<path d="M-3.5 -.1Q0 .8 3.3 -.1" stroke="${ln}" stroke-width=".5" fill="none"/><path d="M-3.4 .7Q0 1.6 3.3 .7" stroke="${ln}" stroke-width=".25" fill="none" stroke-dasharray=".5 .35"/>`;
 return phOn(J,.3,side,1,g)+phOn(J,.03,side,.45,phWing(P,.82))};
// blossom print (white cloth with loose flowers and leaves)
const phFloral=(id,P)=>`<pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="${P.c2}"/><path d="M2.6 2.8Q4.2 4 4 5.8M6.6 6.8Q5.4 7.6 5.2 8.8" stroke="#8fb58a" stroke-width=".3" fill="none"/><path d="M4 4.6q1.3 -.7 1.8 .3q-1 .7 -1.8 -.3ZM5.4 8q-1.4 -.5 -1.6 .5q1 .5 1.6 -.5Z" fill="#8fb58a"/>${[[2.3,2.2,1.25,P.pc],[6.9,6.2,1.45,P.c1],[7.2,1.5,.75,P.pc],[1.2,7,.8,P.c1]].map(([x,y,r,c],k)=>`<g transform="translate(${x} ${y}) rotate(${k*23})">${[0,72,144,216,288].map(a=>`<ellipse cy="${-r*.6}" rx="${r*.42}" ry="${r*.62}" fill="${c}" opacity=".85" transform="rotate(${a})"/>`).join('')}<circle r="${r*.25}" fill="#f6d27a"/></g>`).join('')}</pattern>`;
const phTulle=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient>`;
let PH_N=0;
CZX_SLV.tulletier=(J,a1,a2,O,side)=>{const P=phP(O.slp),id='§ph'+side+(O.phid||'')+(++PH_N),l=mixc(P.c1,'#3a2a5a',.42),lp=mixc(P.dc,'#5a2a5a',.35);
 const tier=(y0,w0,y1,w1,n,f,ln,trim)=>{const E=phEdge(-w1-1.2,y1,w1,y1-.4,n,.95,.9);return`<path d="M${-w0} ${y0}Q${Q(-w1-1.8)} ${Q((y0+y1)/2)} ${Q(-w1-1.2)} ${y1}${E.p}Q${Q(w1+.4)} ${Q((y0+y1)/2)} ${w0} ${y0}Q0 ${Q(y0+1)} ${-w0} ${y0}Z" fill="${f}" stroke="${ln}" stroke-width=".3" stroke-linejoin="round"/>${E.V.slice(1,-1).map(([x,y])=>`<path d="M${Q(x)} ${Q(y)}L${Q(x*.72)} ${Q(y-(y1-y0)*.6)}" stroke="${ln}" stroke-width=".25" opacity=".6"/>`).join('')}${trim?phTrim(E,trim,.45):`<path d="${E.m}${E.p}" fill="none" stroke="#fff" stroke-width=".3" opacity=".6" transform="translate(0 -.55)"/>`}`};
 return phOn(J,.16,side,1,`<defs>${phFloral(id+'f',P)}${phTulle(id+'t',P.c1,P.dc)}</defs>`+tier(6.4,4.4,12.6,5.4,8,P.c1,l)+tier(3.4,4.2,9,5.6,7,`url(#${id}t)`,lp)+tier(.6,3.8,5.4,5,6,P.c1,l)+tier(-1.6,3.3,2,4.1,5,`url(#${id}f)`,czLine(P.c2),P.c3)
  +`<path d="M-3.5 -1.6Q0 -.4 3.4 -1.6" stroke="${P.c3}" stroke-width=".7" fill="none" stroke-linecap="round"/>`)};
// ---- skirt ------------------------------------------------------------------------------------------------------------
// one gathered tier; arch = how much higher the hem is in the middle than at the sides
function phTier(o){const{y0,w0,y1,w1,n,d,arch=0,f,ln,trim,lace,off=0}=o,hy=v=>y1-arch*(1-v*v);let p='';const V=[];
 for(let i=0;i<=n;i++){const t=Math.min(1,Math.max(0,(i+(i&&i<n?off:0))/n)),v=1-2*t;V.push([50+w1*v,hy(v)])}
 for(let i=0;i<n;i++){const a=V[i],b=V[i+1],k=d*(i%2?1.5:2.1);p+=`C${Q(a[0]-(a[0]-b[0])*.12)} ${Q(a[1]+k)} ${Q(b[0]+(a[0]-b[0])*.12)} ${Q(b[1]+k)} ${Q(b[0])} ${Q(b[1])}`}
 const m=`M${Q(V[0][0])} ${Q(V[0][1])}`,top=v=>[50+w0*v,y0+1.1*(1-v*v)];
 let s=`<path d="M${Q(50+w0)} ${y0}Q${Q(50+w1*.96)} ${Q(y0+(y1-y0)*.45)} ${Q(V[0][0])} ${Q(V[0][1])}${p}Q${Q(50-w1*.96)} ${Q(y0+(y1-y0)*.45)} ${Q(50-w0)} ${y0}Q50 ${Q(y0+2.2)} ${Q(50+w0)} ${y0}Z" fill="${f}" stroke="${ln}" stroke-width=".34" stroke-linejoin="round"/>`;
 V.slice(1,-1).forEach(([x,y],i)=>{const v=(x-50)/w1,T=top(v),q=i%2?.35:.6,xe=x+(T[0]-x)*q,ye=y+(T[1]-y)*q;s+=`<path d="M${Q(x)} ${Q(y)}Q${Q(x+(v>0?-.7:.7))} ${Q((y+ye)/2)} ${Q(xe)} ${Q(ye)}" stroke="${ln}" stroke-width=".32" fill="none" opacity=".7" stroke-linecap="round"/><path d="M${Q(x)} ${Q(y)}L${Q(x+1.3)} ${Q(y+d*.9)}L${Q(xe)} ${Q(ye)}Z" fill="${ln}" opacity=".2"/>`});
 if(trim)s+=`<path d="${m}${p}" fill="none" stroke="${trim}" stroke-width=".62" stroke-linejoin="round" stroke-linecap="round"/>`;
 if(lace)s+=`<path d="${m}${p}" fill="none" stroke="#fff" stroke-width=".4" opacity=".6" transform="translate(0 -.8)"/><path d="${m}${p}" fill="none" stroke="${ln}" stroke-width=".22" opacity=".6" stroke-dasharray=".5 .5" transform="translate(0 -1.7)"/>`;return s}
// a tulle cascade falling between the printed flounces
function phCasc(x,y0,y1,w,lean,f,ln){const b=x+lean*.55;return`<path d="M${Q(x-1)} ${y0}Q${Q(b-w*.9)} ${Q((y0+y1)/2)} ${Q(b-w*.62)} ${y1}Q${Q(b-w*.3)} ${Q(y1+2.6)} ${Q(b)} ${Q(y1+.4)}Q${Q(b+w*.3)} ${Q(y1+2.8)} ${Q(b+w*.62)} ${y1}Q${Q(b+w*.9)} ${Q((y0+y1)/2)} ${Q(x+1)} ${y0}Z" fill="${f}" stroke="${ln}" stroke-width=".3" stroke-linejoin="round"/><path d="M${Q(b)} ${Q(y1+.4)}L${Q(x)} ${y0+3}M${Q(b-w*.3)} ${Q(y1+1)}L${Q(x-.6)} ${y0+6}M${Q(b+w*.32)} ${Q(y1+1)}L${Q(x+.6)} ${y0+6}" stroke="${ln}" stroke-width=".25" opacity=".6"/><path d="M${Q(b-w*.62)} ${Q(y1-1)}Q${Q(b-w*.3)} ${Q(y1+1.6)} ${Q(b)} ${Q(y1-.6)}Q${Q(b+w*.3)} ${Q(y1+1.8)} ${Q(b+w*.62)} ${Q(y1-1)}" stroke="#fff" stroke-width=".35" opacity=".6" fill="none"/>`}
CZX_BOT.hilotrain=(B,f,l,id)=>{const P=phP(B),own=P.pat&&P.pat!='solid',a=own||P.fab&&P.fab!='cotton'?f:P.c1,la=mixc(P.c1,'#3a2a5a',.45),lp=mixc(P.dc,'#5a2a5a',.38),lf=mixc(P.c2,'#4a4668',.45),dk=mixc(P.c1,'#4a2f7a',.22),F=`url(#${id}phf)`,K=`url(#${id}pht)`;
 const svg=`<defs>${phFloral(id+'phf',P)}${phTulle(id+'pht',P.c1,P.dc)}</defs>`
  +phTier({y0:92,w0:20,y1:119.5,w1:32,n:11,d:2,arch:14.5,f:dk,ln:la,lace:1})
  +phTier({y0:88,w0:18,y1:114.4,w1:31.4,n:10,d:2.1,arch:12.6,f:K,ln:lp,lace:1})
  +phTier({y0:86,w0:17,y1:109,w1:29.6,n:9,d:1.9,arch:10.4,f:a,ln:la,lace:1})
  +phTier({y0:76,w0:12,y1:102.6,w1:28.4,n:6,d:3.1,arch:5.4,f:F,ln:lf,trim:P.c3})
  +phCasc(50-17.5,86,102,5.4,-7,K,lp)+phCasc(50-5.8,86,101,4.6,-2,a,la)+phCasc(50+6,86,101,4.6,2,K,lp)+phCasc(50+17.5,86,102,5.4,7,a,la)
  +phTier({y0:74,w0:12,y1:94.4,w1:25,n:9,d:1.8,arch:4.6,f:a,ln:la,lace:1})
  +phTier({y0:71,w0:10.5,y1:88,w1:21.4,n:8,d:1.7,arch:3.4,f:K,ln:lp,lace:1})
  +phTier({y0:69,w0:9.4,y1:81.8,w1:17,n:7,d:1.6,arch:2,f:a,ln:la,lace:1})
  +phTier({y0:68.8,w0:9.2,y1:76.4,w1:13.4,n:5,d:1.7,arch:.8,f:F,ln:lf,trim:P.c3})
  +`<path d="M40.7 68.4Q50 70.4 59.3 68.4V70.6Q50 72.6 40.7 70.6Z" fill="${P.c3}" stroke="${czLine(P.c3)}" stroke-width=".25"/>`
  +(B.nb?'':`<path d="M57.4 72Q59.6 82 58 93.6L59.4 92.8L60.4 94Q61.6 82 58.6 71.6ZM56.6 72Q54.6 80 55.2 88.4L56.4 87.6L57.6 88.6Q56.8 80 58 72Z" fill="${P.c3}" stroke="${czLine(P.c3)}" stroke-width=".22"/>${czxFlower(57.4,71.8,3.5,6,P.dc,P.c2)}${czxFlower(57.4,71.8,2.1,5,mixc(P.dc,'#ffffff',.4),'#f6d27a')}`);
 return{svg,hem:104}};
// the train: lining seen behind the legs, gathered ruffle all along its edge
function phTrain(B){const P=phP(B),la=mixc(P.c1,'#3a2a5a',.45),lin=mixc(P.c1,'#ffffff',.38),dk=mixc(P.c1,'#4a2f7a',.16),R=[],N=34;
 for(let i=0;i<=N;i++){const t=i/N,h=Math.PI*t,c=Math.cos(h),s=Math.sin(h);/* right side -> bottom -> left side */const x=50+27.5*Math.sign(c)*Math.pow(Math.abs(c),1.05),y=104+59*Math.pow(s,.86);R.push([x,y])}
 const ins=R.map(([x,y])=>[50+(x-50)*.86,104+(y-104)*.945]),pth=A=>A.map(([x,y],i)=>(i?'L':'M')+Q(x)+' '+Q(y)).join('');
 let ruf='M'+Q(R[0][0])+' '+Q(R[0][1]);for(let i=0;i<N;i++){const a=R[i],b=R[i+1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L,k=i%2?1.7:2.5;/* outward */const o=(mx-50)*nx+(my-125)*ny>0?1:-1;ruf+=`Q${Q(mx+nx*k*o)} ${Q(my+ny*k*o)} ${Q(b[0])} ${Q(b[1])}`}
 ruf+=ins.slice().reverse().map(([x,y])=>`L${Q(x)} ${Q(y)}`).join('')+'Z';
 return`<path d="M40 74L60 74L${Q(R[0][0])} 104${R.map(([x,y])=>`L${Q(x)} ${Q(y)}`).join('')}Z" fill="${lin}" stroke="${la}" stroke-width=".3"/><path d="M36 106Q39 134 43 160M64 106Q61 134 57 160M50 104V162" stroke="${la}" stroke-width=".35" fill="none" opacity=".35"/><path d="M27 104Q50 126 73 104L70 118Q50 134 30 118Z" fill="${la}" opacity=".16"/>`
  +`<path d="${ruf}" fill="${dk}" stroke="${la}" stroke-width=".32" stroke-linejoin="round"/>${R.map(([x,y],i)=>i%1==0?`<path d="M${Q(x)} ${Q(y)}L${Q(ins[i][0])} ${Q(ins[i][1])}" stroke="${la}" stroke-width=".24" opacity=".6"/>`:'').join('')}<path d="${pth(ins)}" fill="none" stroke="${P.dc}" stroke-width=".7"/>`}
CZ3_UL_HIPONLY.add('hilotrain');
{const f=modOutfit;modOutfit=function(cd,id){const O=f.apply(this,arguments);try{if(O&&cd){if(cd.sleeve&&CZ_PHOTO.sleeve[cd.sleeve.t]&&O.sleeve==cd.sleeve.t)O.slp=cd.sleeve;
 const dr=cd.dr&&cd.dr.t&&cd.dr.t!='none';if(!dr&&cd.bottom&&cd.bottom.t=='hilotrain'&&!(cd.top&&cd.top.t=='dress'))O.back=(O.back||'')+phTrain(cd.bottom)}}catch(e){console.error(e)}return O}}
CZ_CATS.find(c=>c.k=='sleeve').items.push(['wingrib','Ribbon-trimmed wing ruffle'],['wingstripe','Wing ruffle & striped arm ruffle'],['tulletier','Off-shoulder tulle tiers']);
CZ_CATS.find(c=>c.k=='bottom').items.push(['hilotrain','Floral tulle tiers with long train']);
