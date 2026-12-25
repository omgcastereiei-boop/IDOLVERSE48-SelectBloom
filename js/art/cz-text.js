// =====================================================================================
//  Clothing text (Costume Studio · "Text" tool) — drawing part
// -------------------------------------------------------------------------------------
//  A design keeps its texts in p.TX = [ {id,n,t,f,z,x,y,s,r,c,o,…}, … ] (back → front).
//  Letters are drawn once with the web font on a canvas and traced into outlines, so a costume stays plain vector
//  shapes: sharp at any zoom, identical inside pictures (an SVG used as an image cannot load web fonts), and able to
//  bend with the body. Every text belongs to a printing area of a garment (front, chest, sleeve, skirt, leg, jacket …):
//  it follows that area in every pose and is cut by the garment's own shape.
// =====================================================================================
const ZTX_MAX=60,ZTX_NMAX=24;
// key, English, Thai, font families in order (the first one that has the letter is used), css2 families, weight, sample
const ZTX_FONTS=[
 ['sans','Sans Serif','ซานส์เซริฟ',['Montserrat','Kanit','Zen Kaku Gothic New','Noto Sans KR'],['Montserrat:wght@600;800','Kanit:wght@500;700','Zen+Kaku+Gothic+New:wght@500;900','Noto+Sans+KR:wght@500;800'],600],
 ['serif','Serif','เซริฟ',['Playfair Display','Trirong','Shippori Mincho','Nanum Myeongjo'],['Playfair+Display:wght@600;800','Trirong:wght@600;800','Shippori+Mincho:wght@600;800','Nanum+Myeongjo:wght@700;800'],600],
 ['round','Rounded','มนกลม',['Fredoka','Mitr','M PLUS Rounded 1c','Jua'],['Fredoka:wght@500;700','Mitr:wght@500;600','M+PLUS+Rounded+1c:wght@500;800','Jua'],500],
 ['hand','Handwritten','ลายมือ',['Caveat','Sriracha','Yomogi','Nanum Pen Script'],['Caveat:wght@600;700','Sriracha','Yomogi','Nanum+Pen+Script'],600],
 ['script','Script','ตัวเขียนต่อเนื่อง',['Pacifico','Charm','Yuji Syuku','Nanum Brush Script'],['Pacifico','Charm:wght@400;700','Yuji+Syuku','Nanum+Brush+Script'],400],
 ['bold','Bold Display','ตัวหนาเด่น',['Anton','Pattaya','Dela Gothic One','Black Han Sans'],['Anton','Pattaya','Dela+Gothic+One','Black+Han+Sans'],400],
 ['gothic','Japanese Gothic','โกธิคญี่ปุ่น',['Zen Kaku Gothic New','Bai Jamjuree','Noto Sans KR'],['Zen+Kaku+Gothic+New:wght@700;900','Bai+Jamjuree:wght@600;700','Noto+Sans+KR:wght@700;900'],700],
 ['mincho','Japanese Mincho','มินโจญี่ปุ่น',['Zen Old Mincho','Pridi','Song Myung'],['Zen+Old+Mincho:wght@600;900','Pridi:wght@500;700','Song+Myung'],600],
 ['kawaii','Cute / Kawaii','น่ารัก คาวาอี้',['Mochiy Pop One','Itim','Gaegu'],['Mochiy+Pop+One','Itim','Gaegu:wght@700'],400],
 ['vintage','Vintage','วินเทจ',['Abril Fatface','Chonburi','Kaisei Decol','Gugi'],['Abril+Fatface','Chonburi','Kaisei+Decol:wght@700','Gugi'],400],
 ['college','College','คอลเลจ',['Graduate','Prompt','RocknRoll One','Do Hyeon'],['Graduate','Prompt:wght@700;800','RocknRoll+One','Do+Hyeon'],400],
 ['brush','Street brush','พู่กันสตรีท',['Permanent Marker','Charmonman','Reggae One','East Sea Dokdo'],['Permanent+Marker','Charmonman:wght@700','Reggae+One','East+Sea+Dokdo'],400]];
const ztxFont=k=>ZTX_FONTS.find(f=>f[0]==k)||ZTX_FONTS[0];
// printing areas: key, English, Thai, garment, side ('b' = back view), widest text, default size, default rotation
const ZTX_ZONES={
 front:['Front','ด้านหน้า','top','',19,4.4,0],chl:['Chest (left in picture)','อกซ้ายในภาพ','top','',7.4,1.8,0],chr:['Chest (right in picture)','อกขวาในภาพ','top','',7.4,1.8,0],back:['Back','ด้านหลัง','top','b',19,4.4,0],
 sll:['Sleeve (left in picture)','แขนซ้ายในภาพ','sleeve','',10,2.6,90],slr:['Sleeve (right in picture)','แขนขวาในภาพ','sleeve','',10,2.6,90],
 ofr:['Outerwear front','หน้าเสื้อนอก','outer','',19,4,0],ocl:['Outerwear chest (left)','อกซ้ายเสื้อนอก','outer','',6.6,1.7,0],ocr:['Outerwear chest (right)','อกขวาเสื้อนอก','outer','',6.6,1.7,0],obk:['Outerwear back','หลังเสื้อนอก','outer','b',19,4.4,0],
 skf:['Skirt front','หน้ากระโปรง','skirt','',18,4,0],skb:['Skirt back','หลังกระโปรง','skirt','b',18,4,0],
 lgl:['Trouser leg (left)','ขากางเกงซ้ายในภาพ','pants','',20,3.4,90],lgr:['Trouser leg (right)','ขากางเกงขวาในภาพ','pants','',20,3.4,90]};
const ztxArr=v=>Array.isArray(v)?v:(v&&typeof v=='object'?Object.values(v):[]);
const ztxC=(v,a,b,d=0)=>{v=+v;return isFinite(v)?Math.max(a,Math.min(b,v)):d};
const ztxHex=(c,d)=>/^#[0-9a-f]{6}$/i.test(c||'')?c:d;
// every field: [min, max, default] — values equal to the default are not stored
const ZTX_NUM={x:[-40,40,0],y:[-60,60,0],s:[.6,24,4],r:[-180,180,0],o:[.05,1,1],ls:[-.2,1.5,0],lh:[.5,3,1.1],cv:[-300,300,0],ow:[0,.3,0],o2w:[0,.3,0],hx:[-.5,.5,.07],hy:[-.5,.5,.07],ho:[0,1,.55],hb:[0,.4,0],gw:[0,.8,0],go:[0,1,.7],gx:[0,4,.6],gy:[0,4,.6]};
const ZTX_FLAG=['b','i','ho1','sh','vt','st','rp','sg','em','hid','lk','az'];
const ZTX_COL={c:'#3b3346',oc:'#ffffff',o2c:'#3b3346',hc:'#3b3346',gc:'#ff9ec4'};
// a safe copy of any stored / imported text list
function ztxClean(L){const out=[],ids=new Set();ztxArr(L).slice(0,ZTX_NMAX).forEach((v,i)=>{if(!v||typeof v!='object')return;const o={};let id=/^[\w-]{1,16}$/.test(v.id||'')?v.id:'t'+i;while(ids.has(id))id+='_';ids.add(id);o.id=id;
  const tx=s=>[...String(s==null?'':s).replace(/[\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/g,'')];o.t=tx(v.t).slice(0,ZTX_MAX).join('');if(v.n)o.n=tx(v.n).slice(0,24).join('');o.f=ztxFont(v.f)[0];o.z=Object.prototype.hasOwnProperty.call(ZTX_ZONES,v.z)?v.z:'front';if(v.al=='l'||v.al=='r')o.al=v.al;
  for(const k in ZTX_NUM)if(v[k]!=null){const[a,b,d]=ZTX_NUM[k];o[k]=ztxC(v[k],a,b,d)}ZTX_FLAG.forEach(k=>{if(v[k])o[k]=1});for(const k in ZTX_COL)if(ztxHex(v[k]))o[k]=v[k].toLowerCase();out.push(o)});return out}
const ztxV=(X,k)=>k in ZTX_NUM?ztxC(X[k]==null?ZTX_NUM[k][2]:X[k],...ZTX_NUM[k]):ztxHex(X[k],ZTX_COL[k]);

// ---- fonts -----------------------------------------------------------------------------------------------------------
const ZTX_FS={css:{},ok:{},busy:{},late:0,job:0};
function ztxCss(k){if(ZTX_FS.css[k])return ZTX_FS.css[k];return ZTX_FS.css[k]=new Promise(res=>{const l=document.createElement('link');l.rel='stylesheet';let d=0;const fin=v=>{if(!d){d=1;res(v)}};l.onload=()=>fin(1);l.onerror=()=>{delete ZTX_FS.css[k];fin(0)};
 l.href='https://fonts.googleapis.com/css2?'+ztxFont(k)[4].map(f=>'family='+f).join('&')+'&display=swap';document.head.appendChild(l);setTimeout(()=>fin(0),12000)})}
const ztxSpec=(k,b,px)=>{const F=ztxFont(k);return`${b?Math.min(900,F[5]+300):F[5]} ${px}px ${F[3].map(n=>`"${n}"`).join(',')},"Noto Sans Thai Looped","Noto Sans JP","Hiragino Sans",sans-serif`};
// true when every letter's font is here; otherwise it is requested and the pictures are redrawn when it arrives
function ztxReady(k,b,t){const key=k+(b?'b':''),S0=ZTX_FS.ok[key]=ZTX_FS.ok[key]||new Set(),need=[...new Set(t)].filter(c=>c.trim()&&!S0.has(c));if(!need.length)return true;
 const jk=key+need.join('');if(ZTX_FS.busy[jk])return false;ZTX_FS.busy[jk]=1;
 ztxCss(k).then(()=>{const sp=ztxSpec(k,b,40);return Promise.race([document.fonts?document.fonts.load(sp,need.join('')):0,new Promise(r=>setTimeout(r,12000))])}).catch(()=>{}).then(()=>{delete ZTX_FS.busy[jk];need.forEach(c=>S0.add(c));ztxFresh()});return false}
window.addEventListener('online',()=>{if(ZTX_FS.used){ZTX_FS.ok={};ZTX_G.clear();ZTX_L.clear();ztxFresh()}});
// pictures drawn with a stand-in font are thrown away and drawn again (never while someone is typing or dragging)
function ztxFresh(){clearTimeout(ZTX_FS.job);ZTX_FS.job=setTimeout(function go(){
 try{ZTX_L.clear();ART.cache.clear();if(typeof FIG_IMG!='undefined'){FIG_IMG.clear();PT_IMG.clear()}if(typeof CS_PIC!='undefined')CS_PIC.clear();if(typeof DC_IMG!='undefined')DC_IMG.clear()}catch(e){console.error(e)}
 const el=document.activeElement,typing=el&&(/^(TEXTAREA|SELECT)$/.test(el.tagName)||(el.tagName=='INPUT'&&!/^(button|checkbox|radio|color)$/.test(el.type)));
 if(typing||(typeof ZTX_DRAG!='undefined'&&ZTX_DRAG)){try{if(document.getElementById('czstage'))czLive()}catch(e){}ZTX_FS.late=1;return}
 ZTX_FS.late=0;try{if(typeof S!='undefined'&&S&&S.members)render()}catch(e){console.error(e)}},150)}
document.addEventListener('focusout',()=>{if(ZTX_FS.late){ZTX_FS.late=0;setTimeout(ztxFresh,350)}});

// ---- letters → outlines ---------------------------------------------------------------------------------------------
const ZTX_EM=120,ZTX_G=new Map(),ZTX_L=new Map();let ZTX_CV=null;
function ztxCtx(){if(!ZTX_CV){const c=document.createElement('canvas');c.width=c.height=340;ZTX_CV=c.getContext('2d',{willReadFrequently:true})}return ZTX_CV}
const ztxSplit=(()=>{let sg=null;try{sg=new Intl.Segmenter('th',{granularity:'grapheme'})}catch(e){}return s=>sg?[...sg.segment(s)].map(x=>x.segment):(s.match(/[\s\S](?:[\u0300-\u036f\u0e31\u0e34-\u0e3a\u0e47-\u0e4e\u3099\u309a\u200d\ufe0f])*/gu)||[])})();
// closed contours of the 50% level of an alpha picture (marching squares; the direction keeps holes as holes)
const ZTX_MS=[0,[3,2],[2,1],[3,1],[1,0],[1,0,3,2],[2,0],[3,0],[0,3],[0,2],[0,3,2,1],[0,1],[1,3],[1,2],[2,3]];
function ztxTrace(A,W,H){const nx=new Map(),pt=(x,y,e)=>{let x2=x,y2=y,x1=x,y1=y;if(e==0)x2++;else if(e==2){y1++;y2++;x2++}else if(e==1){x1++;x2++;y2++}else y2++;const a=A[y1*W+x1],b=A[y2*W+x2],t=(127.5-a)/((b-a)||1);return[x1+(x2-x1)*t,y1+(y2-y1)*t]},
  id=(x,y,e)=>e==0?2*(y*W+x):e==2?2*((y+1)*W+x):e==3?2*(y*W+x)+1:2*(y*W+x+1)+1;
 for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++){const i=y*W+x,k=(A[i]>127?8:0)|(A[i+1]>127?4:0)|(A[i+W+1]>127?2:0)|(A[i+W]>127?1:0);if(!k||k==15)continue;const s=ZTX_MS[k];for(let j=0;j<s.length;j+=2)nx.set(id(x,y,s[j]),[id(x,y,s[j+1]),pt(x,y,s[j])])}
 const out=[];while(nx.size){const st=nx.keys().next().value,P=[];let c=st;while(nx.has(c)){const[n,p]=nx.get(c);nx.delete(c);P.push(p);c=n}if(P.length>5)out.push(P)}return out}
function ztxSimp(P,tol){const n=P.length;let far=0,fd=-1;for(let i=1;i<n;i++){const d=(P[i][0]-P[0][0])**2+(P[i][1]-P[0][1])**2;if(d>fd){fd=d;far=i}}const Q=P.concat([P[0]]),keep=new Uint8Array(n+1);keep[0]=keep[far]=keep[n]=1;const st=[[0,far],[far,n]];
 while(st.length){const[a,b]=st.pop();if(b-a<2)continue;const[ax,ay]=Q[a],[bx,by]=Q[b],l=Math.hypot(bx-ax,by-ay)||1e-6;let m=0,k=-1;for(let i=a+1;i<b;i++){const d=Math.abs((bx-ax)*(ay-Q[i][1])-(ax-Q[i][0])*(by-ay))/l;if(d>m){m=d;k=i}}if(m>tol){keep[k]=1;st.push([a,k],[k,b])}}
 return Q.filter((p,i)=>keep[i]&&i<n)}
// one letter: contours in em units, baseline at y = 0, starting at x = 0
function ztxGlyph(k,b,ch,ready){const key=k+(b?'b|':'|')+ch;let g=ZTX_G.get(key);if(g)return g;const x=ztxCtx(),W=340;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,W);x.font=ztxSpec(k,b,ZTX_EM);x.textBaseline='alphabetic';x.fillStyle='#000';const w=x.measureText(ch).width,ox=Math.max(20,Math.min(110,(W-w)/2)),oy=210;x.fillText(ch,ox,oy);
 const d=x.getImageData(0,0,W,W).data,A=new Uint8Array(W*W);for(let i=0;i<W*W;i++)A[i]=d[i*4+3];for(let i=0;i<W;i++)A[i]=A[(W-1)*W+i]=A[i*W]=A[i*W+W-1]=0;
 g={w:w/ZTX_EM,p:ztxTrace(A,W,W).map(P=>ztxSimp(P,.42)).filter(P=>P.length>2).map(P=>P.map(([a,c])=>[(a+.5-ox)/ZTX_EM,(c+.5-oy)/ZTX_EM]))};if(ready){ZTX_G.set(key,g);if(ZTX_G.size>1500)ZTX_G.delete(ZTX_G.keys().next().value)}return g}
const ZTX_TURN=/^[ー〜～\-–—_~…()（）「」『』【】\[\]]$/;
// a whole text laid out around (0,0) in em units: contours + box
function ztxLayout(X){const v=k=>ztxV(X,k),f=ztxFont(X.f)[0],b=X.b?1:0,t=String(X.t||'').slice(0,ZTX_MAX*4),ls=v('ls'),lh=v('lh'),cv=v('cv')*Math.PI/180,key=JSON.stringify([f,b,X.i?1:0,t,ls,lh,cv,X.al||'',X.vt?1:0,X.st?1:0]);let L=ZTX_L.get(key);if(L)return L;
 ZTX_FS.used=1;const ready=ztxReady(f,b,t),x=ztxCtx(),sk=X.i?.22:0,out=[];x.font=ztxSpec(f,b,ZTX_EM);const m=s=>x.measureText(s).width/ZTX_EM;
 const lines=(X.st?t.split(/\s+/):t.split('\n')).map(s=>s.trim()).filter(Boolean);
 if(X.vt){const cg=lines.map(ztxSplit),step=1+ls,n=cg.length;cg.forEach((G,li)=>{const cx=((n-1)/2-li)*lh,h=G.length*step,mx=Math.max(...cg.map(q=>q.length))*step,y0=X.al=='l'?-mx/2:X.al=='r'?mx/2-h:-h/2;G.forEach((ch,i)=>{if(!ch.trim())return;const g=ztxGlyph(f,b,ch,ready),cy=y0+(i+.5)*step,rt=ZTX_TURN.test(ch);x.font=ztxSpec(f,b,ZTX_EM);
   g.p.forEach(P=>out.push(P.map(([a,c])=>{let u=a-g.w/2,w=c+.36;u-=sk*w;return rt?[cx-w,cy+u]:[cx+u,cy+w]})))})})}
 else{const R=lines.map(s=>{const G=ztxSplit(s),q=[];let pre='';x.font=ztxSpec(f,b,ZTX_EM);G.forEach((ch,i)=>{q.push([ch,m(pre)+i*ls]);pre+=ch});return{q,w:m(s)+ls*Math.max(0,G.length-1)}}),W=Math.max(.01,...R.map(r=>r.w));
  R.forEach((r,li)=>{const y0=(li-(R.length-1)/2)*lh+.36,x0=X.al=='l'?-W/2:X.al=='r'?W/2-r.w:-r.w/2;r.q.forEach(([ch,gx])=>{if(!ch.trim())return;const g=ztxGlyph(f,b,ch,ready),c0=x0+gx+g.w/2;
   if(Math.abs(cv)<.01)g.p.forEach(P=>out.push(P.map(([a,c])=>[x0+gx+a-sk*c,y0+c])));
   else{const Rd=W/cv,ph=c0/Rd,sn=Math.sin(ph),cs=Math.cos(ph);g.p.forEach(P=>out.push(P.map(([a,c])=>{const u=a-g.w/2-sk*c,rr=Rd-(y0+c);return[sn*rr+u*cs,Rd-cs*rr+u*sn]})))}})})}
 let a=1e9,c=1e9,d=-1e9,e=-1e9;out.forEach(P=>P.forEach(([p,q])=>{if(p<a)a=p;if(p>d)d=p;if(q<c)c=q;if(q>e)e=q}));if(a>d){a=c=-.3;d=e=.3}const mx=(a+d)/2,my=(c+e)/2;
 L={p:out.map(P=>P.map(([p,q])=>[p-mx,q-my])),w:d-a,h:e-c,ready};if(ready){ZTX_L.set(key,L);if(ZTX_L.size>300)ZTX_L.delete(ZTX_L.keys().next().value)}return L}
const ztxFit=X=>{let Z=ZTX_ZONES[X.z];const L=ztxLayout(X);if(Z[2]=='pants'&&ui.czE&&ui.czE.p&&/short/.test((ui.czE.p.bottom||{}).t||''))Z=[0,0,'pants','',13,2.4];const lim=Z[2]=='sleeve'||Z[2]=='pants'?6:Z[4]*.9;return Math.max(.6,Math.round(Math.min(Z[5],Z[4]/Math.max(.2,L.w),lim/Math.max(.2,L.h))*100)/100)};

// ---- one text on its printing area -----------------------------------------------------------------------------------
let ZTX_REC=null;
// F = {x,y,a: centre and angle of the area in the figure, R: radius of the body there, k: hang of the cloth}
function ztxOne(X,F,id){const v=k=>ztxV(X,k),s=v('s'),L=ztxLayout(X);if(!L.p.length)return'';const n=z=>Math.round(z*1000)/1000,rr=v('r')*Math.PI/180,cr=Math.cos(rr),sr=Math.sin(rr),ca=Math.cos(F.a||0),sa=Math.sin(F.a||0),x0=v('x'),y0=v('y'),R=F.R,
  put=(x,y,wp)=>{let a=(x*cr-y*sr)*s+x0,b=(x*sr+y*cr)*s+y0;if(wp){const q=Math.max(-Math.PI/2,Math.min(Math.PI/2,a/R));b+=(F.k||0)*Math.min(a*a,R*R);a=R*Math.sin(q)}return[F.x+a*ca-b*sa,F.y+a*sa+b*ca]};
 if(ZTX_REC){const w=L.w/2+.12,h=L.h/2+.12;ZTX_REC.push({id:X.id,z:X.z,a:F.a||0,o:put(0,0,1),k:[[-w,-h],[w,-h],[w,h],[-w,h]].map(p=>put(p[0],p[1],0)),c0:put(0,0,0)})}
 const path=fn=>L.p.map(P=>{let d='';for(let i=0;i<P.length;i++){const[x,y]=fn(P[i][0],P[i][1]);d+=(i?'L':'M')+n(x)+' '+n(y)}return d+'Z'}).join('');
 const ow=X.ho1&&!v('ow')?.05:v('ow'),o2=v('o2w'),U=X.rp?1:s;
 const paint=d=>{let g='';const J='stroke-linejoin="round" stroke-linecap="round"',ed=(ow+o2)*2*U;
  if(v('gw')>0){const gw=v('gw')*2*U,c=v('gc'),o=v('go');g+=[1,.72,.46,.22].map((q,i)=>`<path d="${d}" fill="${c}" stroke="${c}" stroke-width="${n(ed+gw*q)}" ${J} opacity="${n(o*[.16,.22,.3,.42][i])}"/>`).join('')}
  if(X.sh){const c=v('hc'),o=v('ho'),bl=v('hb')*2*U,tf=`transform="translate(${n(v('hx')*U)} ${n(v('hy')*U)})"`;g+=bl>0?[1,.6,.25].map((q,i)=>`<path d="${d}" ${tf} fill="${c}" stroke="${c}" stroke-width="${n(ed+bl*q)}" ${J} opacity="${n(o*[.25,.35,.5][i])}"/>`).join(''):`<path d="${d}" ${tf} fill="${c}"${ed?` stroke="${c}" stroke-width="${n(ed)}" ${J}`:''} opacity="${n(o)}"/>`}
  let e='';if(o2>0)e+=`<path d="${d}" fill="none" stroke="${v('o2c')}" stroke-width="${n(ed)}" ${J}/>`;if(ow>0)e+=`<path d="${d}" fill="none" stroke="${X.ho1&&!ztxHex(X.oc)?v('c'):v('oc')}" stroke-width="${n(ow*2*U)}" ${J}/>`;
  if(X.ho1)return`<mask id="${id}h" maskUnits="userSpaceOnUse" x="-60" y="-60" width="240" height="330"><rect x="-60" y="-60" width="240" height="330" fill="#fff"/><path d="${d}" fill="#000"/></mask><g mask="url(#${id}h)">${g+e}</g>`;
  g+=e+`<path d="${d}" fill="${v('c')}"/>`;
  if(X.em){const c=v('c'),q=X.rp?.07:Math.max(.16,Math.min(.34,s*.07));g+=`<defs><pattern id="${id}e" width="${n(q*2)}" height="${n(q*2)}" patternUnits="userSpaceOnUse" patternTransform="rotate(62)"><rect width="${n(q)}" height="${n(q*2)}" fill="#fff" opacity=".42"/><rect x="${n(q)}" width="${n(q*.4)}" height="${n(q*2)}" fill="#1e1430" opacity=".3"/></pattern></defs><path d="${d}" fill="url(#${id}e)" stroke="${mixc(c,'#1e1430',.38)}" stroke-width="${n(q*.45)}" ${J}/>`}
  return g};
 let g;
 if(X.rp){const W=L.w+v('gx'),H=L.h+v('gy'),sg=X.sg?1:0,tw=W,th=H*(sg?2:1),at=(cx,cy)=>path((x,y)=>[x+cx,y+cy]),d=at(W/2,H/2)+(sg?at(0,H*1.5)+at(W,H*1.5):''),B=F.b||[-26,-40,52,90];
  g=`<defs><pattern id="${id}r" width="${n(tw)}" height="${n(th)}" patternUnits="userSpaceOnUse" patternTransform="translate(${n(F.x)} ${n(F.y)}) rotate(${n((F.a||0)*180/Math.PI)}) translate(${n(x0)} ${n(y0)}) rotate(${n(v('r'))}) scale(${n(s)}) translate(${n(-W/2)} ${n(-H/2)})">${paint(d)}</pattern></defs><g transform="translate(${n(F.x)} ${n(F.y)}) rotate(${n((F.a||0)*180/Math.PI)})"><rect x="${B[0]}" y="${B[1]}" width="${B[2]}" height="${B[3]}" fill="url(#${id}r)"/></g>`}
 else g=paint(path((x,y)=>put(x,y,1)));
 const o=v('o');return o<1?`<g opacity="${n(o)}">${g}</g>`:g}
// a list of texts cut by the garment they are printed on (g = the garment's own drawing, box = where it can be)
function ztxPrint(L,F,id,g,box,after=''){let s='';L.forEach((X,i)=>{s+=ztxOne(X,F(X),id+i)});if(!s||!g)return{g,s:''};
 return{g:`<g id="${id}g">${g}</g>`,s:`<mask id="${id}m" maskUnits="userSpaceOnUse" x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" style="mask-type:alpha"><use href="#${id}g"/></mask><g mask="url(#${id}m)">${s}${after}</g>`}}

// ---- into the outfit --------------------------------------------------------------------------------------------------
const ztxList=(cd,gm)=>ztxArr(cd&&cd.TX).filter(X=>X&&!X.hid&&X.t&&ZTX_ZONES[X.z]&&ZTX_ZONES[X.z][2]==gm&&(!ZTX_ZONES[X.z][3]==!(cd&&cd._bk)));
{const f=modOutfit;modOutfit=function(cd,id,D,sk){const O=f.apply(this,arguments);if(!cd||!O)return O;try{
  if(cd._bk){O.collar='';O.mid='';const U=cd.outer;if(U&&U.t&&U.t!='none'){const P=czPat(id+'ZobK',U),l=czLine(U.c1),yb={cardigan:84,bolero:57}[U.t]||72.5;O.defs=(O.defs||'')+P.d;
    const bk=O.back||'';O.back='';O.outer=bk+`<clipPath id="${id}bko"><path d="${torsoD}" transform="translate(50 0) scale(1.14 1) translate(-50 0)"/></clipPath><g clip-path="url(#${id}bko)"><path d="M20 38H80V${yb-1}Q50 ${yb+1.4} 20 ${yb-1}Z" fill="${P.f}" stroke="${l}" stroke-width=".4"/><path d="${torsoD}" transform="translate(50 0) scale(1.14 1) translate(-50 0)" fill="none" stroke="${l}" stroke-width=".8" clip-path="url(#${id}bkp)"/></g><clipPath id="${id}bkp"><rect x="0" y="0" width="100" height="${yb-.6}"/></clipPath><path d="M50 49V${yb}" stroke="${l}" stroke-width=".25" opacity=".4"/><path d="M45 45.4Q50 48 55 45.4" stroke="${l}" stroke-width=".5" fill="none"/>`}}
  if(!ztxArr(cd.TX).length)return O;const w=SHR[0]-50;
  const fy=typeof czFy=='function'?czFy(cd.top||{}):46,hem=O.topHem||71,yc=(Math.max(47,fy)+hem)/2,area=(z,y)=>/l$/.test(z)&&z!='sll'?{x:50-w*.5,y,R:w*.9,k:0}:/r$/.test(z)&&z!='ofr'?{x:50+w*.5,y,R:w*.9,k:0}:{x:50,y,R:w+.8,k:.004};
  let L=ztxList(cd,'top');if(L.length&&O.top&&!(cd.top&&cd.top.t=='none'&&!cd.dr)){const skin=(O.top.match(/<path[^>]*\/>/g)||[]).filter(q=>q.includes(`fill="${sk[0]}"`)).join(''),lite=`<path d="M54 45H68V${hem}H54Z" fill="#2e2038" opacity=".06"/>`;
   const r=ztxPrint(L,X=>area(X.z,X.z=='front'||X.z=='back'?yc:Math.min(yc-1,Math.max(53.5,fy+3))),id+'tA',O.top,[16,34,68,70],lite);O.top=r.g+r.s+(r.s?skin:'')}
  L=ztxList(cd,'outer');if(L.length&&O.outer){const r=ztxPrint(L,X=>area(X.z=='ocl'?'l':X.z=='ocr'?'r':X.z,X.z=='ofr'||X.z=='obk'?60:54),id+'tB',O.outer,[8,34,84,130]);O.outer=r.g+r.s}
  L=ztxList(cd,'skirt');const tr=O.pantsFn&&!O.hemY;if(L.length&&O.skirt&&!tr){const h=Math.max(80,O.skB&&O.skB.y>74?O.skB.y:O.hemY||90),y=71+(h-71)*.56,r=ztxPrint(L,()=>({x:50,y,R:11+(y-69)*.5,k:.006,b:[-40,-40,80,130]}),id+'tC',O.skirt,[4,64,92,136]);O.skirt=r.g+r.s}
  L=ztxList(cd,'pants');if(L.length&&tr){const Lp=L,f0=O.pantsFn,sh=/short/.test((cd.bottom||{}).t||'');O.pantsFn=LJ=>{const g=f0(LJ);try{const r=ztxPrint(Lp,X=>{const J=LJ[X.z=='lgl'?0:1],S2=limbPts(J,legProf,32),t0=sh?.155:.27,q=S2.reduce((a,b)=>Math.abs(b.t-t0)<Math.abs(a.t-t0)?b:a),i=t0<.5?0:1,an=Math.atan2(J[i+1][1]-J[i][1],J[i+1][0]-J[i][0])-Math.PI/2;return{x:q.p[0],y:q.p[1],a:an,R:q.w/2+1,k:0,b:[-9,-40,18,110]}},id+'tD',g,[0,64,100,136]);return r.g+r.s}catch(e){console.error(e);return g}}}
  L=ztxList(cd,'sleeve');if(L.length&&O.sleeve&&O.sleeve!='none')O.tx={L,id:id+'tE'}
 }catch(e){console.error(e)}return O}}
// sleeves: the part of the arm drawing that a sleeve adds is the printing area
{const f=armBuild;armBuild=function(sh,a1,a2,sk,O){const r=f.apply(this,arguments);const T=O&&O.tx;if(!T)return r;try{const lf=sh[0]<50,L=T.L.filter(X=>(X.z=='sll')==lf);if(!L.length)return r;
  const o=f.call(this,sh,a1,a2,sk,{...O,sleeve:'none',tx:null}).s,s=r.s;let a=0;while(a<o.length&&s[a]===o[a])a++;let b=0;while(b<o.length-a&&s[s.length-1-b]===o[o.length-1-b])b++;a=s.lastIndexOf('<',a<s.length&&s[a]=='<'?a:a-1);if(a<0)a=0;let e=s.length-b;const gt=s.indexOf('<',e);if(s[e-1]!='>')e=gt<0?s.length:gt;
  let mid=s.slice(a,e);const bal=(mid.match(/<g[ >]/g)||[]).length==(mid.match(/<\/g>/g)||[]).length;if(!mid||!bal||!/^<\w/.test(mid)){const S2=limbPts([sh,r.e,r.h],armProf,12);mid=`<path d="${limbPath(S2,0,/long|bell|osl/.test(O.sleeve)?.86:.3,.8)}" fill="#000"/>`;a=-1}
  const dx=r.e[0]-sh[0],dy=r.e[1]-sh[1],l=Math.hypot(dx,dy)||1,t=/puff/.test(O.sleeve)?3:/short/.test(O.sleeve)?5.4:9,F={x:sh[0]+dx/l*t,y:sh[1]+dy/l*t,a:Math.atan2(dy,dx)-Math.PI/2,R:/puff/.test(O.sleeve)?4.4:3.4,k:0,b:[-10,-14,20,50]};
  const q=ztxPrint(L,()=>F,T.id+(lf?'l':'r'),mid,[-40,-20,180,150]);if(!q.s)return r;return{...r,s:a<0?s+`<defs>${q.g}</defs>`+q.s:s.slice(0,a)+q.g+q.s+s.slice(e)}}catch(e){console.error(e);return r}}}
// designs using layers are drawn piece by piece: each piece brings its own texts
{const f=czlSub;czlSub=function(cd,path){const c=f.apply(this,arguments);if(c&&cd&&cd.TX){const g={top:['top'],dr:['top','skirt'],outer:['outer'],bottom:['skirt']}[path];if(g){const L=ztxArr(cd.TX).filter(X=>X&&ZTX_ZONES[X.z]&&g.includes(ZTX_ZONES[X.z][2]));if(L.length)c.TX=L}}return c}}

// ---- the same outfit seen from behind (Costume Studio preview) ----------------------------------------------------------
function ztxBack(p){const T=p.top||{},t=T.t||'blouse',keep=['tube','offshoulder','cami','sleeveless'],bt=/crop/.test(t)?'croptee':keep.includes(t)?t:/hood|sweat|over|zip|track/.test(t)?'pteeover':'pteeslim',dr=p.dr&&p.dr.t&&p.dr.t!='none',bi=typeof cz3Builtin=='function'?cz3Builtin(p):{},n={t:'none'};
 const c={top:{...T,t:bt,v:0,ig:0},sleeve:p.sleeve&&p.sleeve.t&&p.sleeve.t!='none'?p.sleeve:bi.sleeve||n,collar:n,outer:p.outer||n,bottom:p.bottom||n,over:p.over||n,shoes:p.shoes||n,legs:p.legs||n,x:{},a:{},_bk:1};if(bt=='croptee')c.collar=n;if(dr)c.dr=p.dr;
 c.TX=ztxArr(p.TX);return c}
{const f=figBuild;figBuild=function(m,l,id){if(!l||!l.cd||!l.cd._bk)return f.apply(this,arguments);const a={...ap(m),cd:l.cd},go=()=>{const mm={...m,_x:1,ap:a},D=dz(m),sk=apSkinC(a,D),H=headParts(mm,l.ex,id,{a}),B=bodyParts(m,a,0,id,D,sk),hb=apHairC(a),ln=mixc(hb[1],'#1e1430',.45),G=s=>`<g transform="translate(${N2(HTX)} ${HTY}) scale(${HK})">${s}</g>`;
  const cap=`<path d="M12.4 46C11.4 21 27 6.6 50 6.6C73 6.6 88.6 21 87.6 46C88 66 78 84 66 87Q50 92 34 87C22 84 12 66 12.4 46Z" fill="${hb[1]}" stroke="${ln}" stroke-width=".9"/><path d="M50 8Q30 30 28 84M50 8Q42 40 42 88M50 8Q58 40 58 88M50 8Q70 30 72 84M44 9Q18 26 18 66M56 9Q82 26 82 66" stroke="${ln}" stroke-width=".7" fill="none" opacity=".35"/><path d="M22 34Q34 24 50 24Q66 24 78 34Q66 29 50 29Q34 29 22 34Z" fill="#fff" opacity=".22"/>`;
  return`<defs>${H.defs}<clipPath id="${id}bkh"><rect x="-120" y="-80" width="340" height="184"/></clipPath></defs>${B.back}${B.legs}${B.neck}${B.torso}${B.arms}${(B.O&&B.O.over)||''}${G(`<g clip-path="url(#${id}bkh)">${H.back}</g>`+cap)}`};
 return typeof mlIs=='function'&&mlIs(a)?mlNeck(mlWith(true,go)):go()}}
// imported designs: texts keep every language but only known, safe values
if(typeof mcolClean=='function'){const f=mcolClean;mcolClean=function(v){const r=f.apply(this,arguments);if(v&&typeof v=='object'&&!Array.isArray(v)&&v.TX&&r&&typeof r=='object'){const L=ztxClean(v.TX);if(L.length)r.TX=L;else delete r.TX}return r}}
