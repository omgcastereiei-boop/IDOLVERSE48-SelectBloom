// =====================================================================================
//  IDOLVERSE48: Select Bloom! — member pictures are drawn on background threads
// -------------------------------------------------------------------------------------
//  Phones (PT_WK) show every member as a bitmap. The browser can only turn an SVG into a bitmap on the main thread, one
//  after another: a stage with 35 members took seconds, and the game could not react meanwhile. The character art uses a
//  small part of SVG, so it is drawn here by our own renderer (Canvas 2D) inside Web Workers: several members at once,
//  while the page stays free.
//  · The renderer is strict: a tag, attribute or value it does not know (text, logos, filters, masks…) makes it answer
//    "no", and that picture is drawn by the browser as before. The same happens on devices without OffscreenCanvas.
//  · ptRaster(svg, w, h) → Promise<Blob | null> can be used by any screen that needs a bitmap of a picture.
// =====================================================================================
function ptWorkerMain(){
 const NO=m=>{throw new Error('no:'+m)},NUM=/^\s*[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?(px)?\s*$/i;
 const num=(v,d)=>{if(v==null)return d;if(!NUM.test(v))NO('number '+v);return parseFloat(v)};
 const AT={svg:'viewBox overflow xmlns xmlns:xlink width height',g:'',use:'href xlink:href',path:'d',rect:'x y width height rx ry',circle:'cx cy r',ellipse:'cx cy rx ry',defs:'',clipPath:'',linearGradient:'x1 y1 x2 y2 gradientUnits gradientTransform',radialGradient:'cx cy r gradientUnits gradientTransform',stop:'offset stop-color stop-opacity',pattern:'x y width height patternUnits patternTransform'},
  PA='id class transform clip-path fill stroke stroke-width stroke-linejoin stroke-linecap stroke-dasharray stroke-miterlimit opacity fill-opacity stroke-opacity fill-rule clip-rule'.split(' '),OK={};
 for(const k in AT)OK[k]=new Set([...AT[k].split(' '),...PA]);
 // ---- reading ----
 function parse(s){const ids=new Map(),root={t:'',a:{},c:[]},st=[root];s=s.replace(/<!--[\s\S]*?-->/g,'');const re=/<(\/?)([\w:]+)((?:\s+[\w:-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>/g,ar=/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;let m,at=0;
  while((m=re.exec(s))){if(m.index>at&&s.slice(at,m.index).trim())NO('text');at=re.lastIndex;if(m[1]){const x=st.pop();if(!x||x.t!=m[2])NO('tree');continue}
   const t=m[2],ok=OK[t];if(!ok)NO('tag '+t);if(t=='svg'&&st.length>1)NO('nested svg');const a={};let q;ar.lastIndex=0;while((q=ar.exec(m[3]))){if(!ok.has(q[1]))NO(t+' '+q[1]);if(!(q[1]in a))a[q[1]]=q[2]!=null?q[2]:q[3]}
   const n={t,a,c:[]};if(a.id&&!ids.has(a.id))ids.set(a.id,n);st[st.length-1].c.push(n);if(!m[4])st.push(n)}
  if(st.length!=1||s.slice(at).trim())NO('end');if(root.c.length!=1||root.c[0].t!='svg')NO('root');return{svg:root.c[0],ids}}
 // ---- matrices [a,b,c,d,e,f] ----
 const mul=(m,n)=>[m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]],DM=m=>({a:m[0],b:m[1],c:m[2],d:m[3],e:m[4],f:m[5]});
 const TC=new Map();function tf(v){if(!v)return null;let r=TC.get(v);if(r)return r;r=[1,0,0,1,0,0];const re=/\s*,?\s*(\w+)\s*\(([^)]*)\)/y;re.lastIndex=0;let m,at=0;
  while((m=re.exec(v))){at=re.lastIndex;const p=m[2].trim().split(/[\s,]+/).map(z=>num(z)),k=m[1];let x;if(k=='translate')x=[1,0,0,1,p[0],p[1]||0];else if(k=='scale')x=[p[0],0,0,p.length>1?p[1]:p[0],0,0];else if(k=='rotate'){const a=p[0]*Math.PI/180,c=Math.cos(a),s=Math.sin(a);x=[c,s,-s,c,0,0];if(p.length>2)x=mul(mul([1,0,0,1,p[1],p[2]],x),[1,0,0,1,-p[1],-p[2]])}else if(k=='matrix'&&p.length==6)x=p;else if(k=='skewX')x=[1,0,Math.tan(p[0]*Math.PI/180),1,0,0];else if(k=='skewY')x=[1,Math.tan(p[0]*Math.PI/180),0,1,0,0];else NO('transform '+k);r=mul(r,x)}
  if(v.slice(at).trim())NO('transform '+v);if(TC.size>4000)TC.clear();TC.set(v,r);return r}
 // ---- shapes ----
 function shape(n){if(n.p)return n.p;const a=n.a,p=new Path2D();if(n.t=='path'){const d=a.d||'';if(/[^\d\s.,+\-eEMmLlHhVvCcSsQqTtAaZz]/.test(d))NO('path '+d.slice(0,40));return n.p=new Path2D(d)}
  if(n.t=='rect'){const x=num(a.x,0),y=num(a.y,0),w=num(a.width,0),h=num(a.height,0);if(w<=0||h<=0)return n.p=p;let rx=a.rx==null?num(a.ry,0):num(a.rx),ry=a.ry==null?rx:num(a.ry);rx=Math.min(rx,w/2);ry=Math.min(ry,h/2);if(rx>0&&ry>0){p.moveTo(x+rx,y);p.lineTo(x+w-rx,y);p.ellipse(x+w-rx,y+ry,rx,ry,0,-Math.PI/2,0);p.lineTo(x+w,y+h-ry);p.ellipse(x+w-rx,y+h-ry,rx,ry,0,0,Math.PI/2);p.lineTo(x+rx,y+h);p.ellipse(x+rx,y+h-ry,rx,ry,0,Math.PI/2,Math.PI);p.lineTo(x,y+ry);p.ellipse(x+rx,y+ry,rx,ry,0,Math.PI,Math.PI*1.5);p.closePath()}else p.rect(x,y,w,h);return n.p=p}
  const cx=num(a.cx,0),cy=num(a.cy,0),rx=num(n.t=='circle'?a.r:a.rx,0),ry=n.t=='circle'?rx:num(a.ry,0);if(rx>0&&ry>0){p.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);p.closePath()}return n.p=p}
 // box of a shape (for gradients in shape units)
 function box(n){if(n.b)return n.b;const a=n.a;if(n.t=='rect')return n.b=[num(a.x,0),num(a.y,0),num(a.width,0),num(a.height,0)];
  if(n.t!='path'){const cx=num(a.cx,0),cy=num(a.cy,0),rx=num(n.t=='circle'?a.r:a.rx,0),ry=n.t=='circle'?rx:num(a.ry,0);return n.b=[cx-rx,cy-ry,rx*2,ry*2]}
  let x0=1/0,y0=1/0,x1=-1/0,y1=-1/0;const P=(x,y)=>{if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y},ex=(a,b,c,d,f)=>{const A=-a+3*b-3*c+d,B=2*(a-2*b+c),C=b-a,go=t=>{if(t>0&&t<1)f(t)};if(Math.abs(A)<1e-9){if(Math.abs(B)>1e-9)go(-C/B)}else{const D=B*B-4*A*C;if(D>=0){const q=Math.sqrt(D);go((-B+q)/2/A);go((-B-q)/2/A)}}},at=(a,b,c,d,t)=>{const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d};
  const cub=(ax,ay,bx,by,cx,cy,dx,dy)=>{P(ax,ay);P(dx,dy);const f=t=>P(at(ax,bx,cx,dx,t),at(ay,by,cy,dy,t));ex(ax,bx,cx,dx,f);ex(ay,by,cy,dy,f)},qua=(ax,ay,bx,by,cx,cy)=>cub(ax,ay,ax+2/3*(bx-ax),ay+2/3*(by-ay),cx+2/3*(bx-cx),cy+2/3*(by-cy),cx,cy);
  const arc=(ax,ay,rx,ry,ro,la,sw,x,y)=>{P(ax,ay);P(x,y);rx=Math.abs(rx);ry=Math.abs(ry);if(!rx||!ry||ax==x&&ay==y)return;const f=ro*Math.PI/180,c=Math.cos(f),s=Math.sin(f),dx=(ax-x)/2,dy=(ay-y)/2,u=c*dx+s*dy,v=-s*dx+c*dy,l=u*u/rx/rx+v*v/ry/ry;if(l>1){rx*=Math.sqrt(l);ry*=Math.sqrt(l)}const q=Math.sqrt(Math.max(0,(rx*rx*ry*ry-rx*rx*v*v-ry*ry*u*u)/(rx*rx*v*v+ry*ry*u*u)))*(la==sw?-1:1),e=q*rx*v/ry,g=-q*ry*u/rx,X=c*e-s*g+(ax+x)/2,Y=s*e+c*g+(ay+y)/2,t0=Math.atan2((v-g)/ry,(u-e)/rx);let dt=Math.atan2((-v-g)/ry,(-u-e)/rx)-t0;if(sw&&dt<0)dt+=2*Math.PI;if(!sw&&dt>0)dt-=2*Math.PI;for(let i=1;i<64;i++){const t=t0+dt*i/64;P(X+rx*Math.cos(t)*c-ry*Math.sin(t)*s,Y+rx*Math.cos(t)*s+ry*Math.sin(t)*c)}};
  const d=a.d||'',re=/[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/y;let i=0,x=0,y=0,sx=0,sy=0,cx=0,cy=0,pc='',c='';const sk=()=>{while(i<d.length&&/[\s,]/.test(d[i]))i++},N=()=>{sk();re.lastIndex=i;const m=re.exec(d);if(!m)NO('path number');i=re.lastIndex;return+m[0]},F=()=>{sk();const v=d[i++];if(v!='0'&&v!='1')NO('path flag');return+v};
  for(;;){sk();if(i>=d.length)break;if(/[a-zA-Z]/.test(d[i]))c=d[i++];else if(!c||/z/i.test(c))NO('path');else if(c=='M')c='L';else if(c=='m')c='l';const r=c>='a',X=r?x:0,Y=r?y:0,C=c.toUpperCase();
   if(C=='M'){x=N()+X;y=N()+Y;sx=x;sy=y;P(x,y)}else if(C=='L'){x=N()+X;y=N()+Y;P(x,y)}else if(C=='H'){x=N()+X;P(x,y)}else if(C=='V'){y=N()+Y;P(x,y)}else if(C=='Z'){x=sx;y=sy}
   else if(C=='C'||C=='S'){let a1,b1;if(C=='C'){a1=N()+X;b1=N()+Y}else{const k=/[CS]/.test(pc);a1=k?2*x-cx:x;b1=k?2*y-cy:y}const a2=N()+X,b2=N()+Y,e=N()+X,f=N()+Y;cub(x,y,a1,b1,a2,b2,e,f);cx=a2;cy=b2;x=e;y=f}
   else if(C=='Q'||C=='T'){let a1,b1;if(C=='Q'){a1=N()+X;b1=N()+Y}else{const k=/[QT]/.test(pc);a1=k?2*x-cx:x;b1=k?2*y-cy:y}const e=N()+X,f=N()+Y;qua(x,y,a1,b1,e,f);cx=a1;cy=b1;x=e;y=f}
   else if(C=='A'){const rx=N(),ry=N(),ro=N(),la=F(),sw=F(),e=N()+X,f=N()+Y;arc(x,y,rx,ry,ro,la,sw,e,f);x=e;y=f}pc=C}
  return n.b=x1<x0?[0,0,0,0]:[x0,y0,x1-x0,y1-y0]}
 // ---- colours, gradients, patterns ----
 const CO=/^(#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})|(rgb|hsl)a?\([\d\s.,%/-]+\)|white|black|red|gold|gray|grey|pink|transparent)$/i;
 const pct=v=>/%\s*$/.test(v)?parseFloat(v)/100:num(v),cc=v=>{if(!CO.test(v))NO('colour '+v);return v};
 let pr=null;const alphaCol=(c,o)=>{if(o>=1)return c;if(!pr)pr=new OffscreenCanvas(1,1).getContext('2d');pr.fillStyle='#000';pr.fillStyle=c;const s=pr.fillStyle;if(s[0]=='#')return`rgba(${parseInt(s.slice(1,3),16)},${parseInt(s.slice(3,5),16)},${parseInt(s.slice(5,7),16)},${o})`;const m=s.match(/[\d.]+/g);return`rgba(${m[0]},${m[1]},${m[2]},${+m[3]*o})`};
 const stops=(g,n)=>{let last=0;n.c.forEach(s=>{if(s.t!='stop')NO('gradient child');last=Math.max(last,Math.min(1,pct(s.a.offset||'0')));g.addColorStop(last,alphaCol(cc((s.a['stop-color']||'black').trim()),Math.max(0,Math.min(1,num(s.a['stop-opacity'],1)))))});return g};
 function paint(R,x,v,n,k){if(v[0]!='u')return{s:cc(v)};const id=(v.match(/^url\(#([^)]+)\)$/)||[])[1],g=id&&R.ids.get(id);if(!g)NO('paint '+v);const a=g.a;
  if(g.t=='linearGradient'||g.t=='radialGradient'){if(a.gradientTransform)NO('gradientTransform');if(!g.c.length)NO('no stops');const us=a.gradientUnits=='userSpaceOnUse';
   if(g.t=='linearGradient'){let x1=pct(a.x1||'0'),y1=pct(a.y1||'0'),x2=pct(a.x2==null?'1':a.x2),y2=pct(a.y2||'0');if(us&&(/%/.test((a.x1||'')+(a.y1||'')+(a.x2||'')+(a.y2||''))||a.x2==null))NO('user %');
    if(!us){const b=box(n);if(!(b[2]>0&&b[3]>0))return null;const gx=x2-x1,gy=y2-y1,L=gx*gx+gy*gy;if(!L)NO('flat gradient');const nx=gx/b[2]/L,ny=gy/b[3]/L,q=nx*nx+ny*ny;x1=b[0]+b[2]*x1;y1=b[1]+b[3]*y1;x2=x1+nx/q;y2=y1+ny/q}else if(x1==x2&&y1==y2)NO('flat gradient');
    return{s:stops(x.createLinearGradient(x1,y1,x2,y2),g)}}
   const cx=pct(a.cx||'.5'),cy=pct(a.cy||'.5'),r=pct(a.r||'.5');if(us){if(a.cx==null||a.cy==null||a.r==null)NO('user %');return{s:stops(x.createRadialGradient(cx,cy,0,cx,cy,r),g)}}
   const b=box(n);if(!(b[2]>0&&b[3]>0))return null;if(k=='stroke')NO('radial stroke');return{s:stops(x.createRadialGradient(cx,cy,0,cx,cy,r),g),m:[b[2],0,0,b[3],b[0],b[1]]}}
  if(g.t=='pattern'){if(a.patternUnits!='userSpaceOnUse')NO('pattern units');const w=num(a.width),h=num(a.height),px=num(a.x,0),py=num(a.y,0);if(!(w>0&&h>0))return null;const P=tf(a.patternTransform)||[1,0,0,1,0,0],M=mul(R.M,P),sx=Math.hypot(M[0],M[1]),sy=Math.hypot(M[2],M[3]),W=Math.max(1,Math.min(1024,Math.ceil(w*sx-1e-3))),H=Math.max(1,Math.min(1024,Math.ceil(h*sy-1e-3))),key=id+'|'+W+'|'+H;let c=R.pat.get(key);
   if(!c){c=new OffscreenCanvas(W,H);const q=c.getContext('2d',{willReadFrequently:true});const m0=[W/w,0,0,H/h,-px*W/w,-py*H/h];const R2={...R,W,H,M:m0,pool:[]};q.setTransform(...m0);kids(R2,q,g,{...INI});R.pat.set(key,c)}
   const p=x.createPattern(c,'repeat');p.setTransform(DM(mul(P,[w/W,0,0,h/H,px,py])));return{s:p}}
  NO('paint '+g.t)}
 // ---- drawing ----
 const INI={fill:'black',stroke:'none','stroke-width':'1','stroke-linejoin':'miter','stroke-linecap':'butt','stroke-dasharray':'none','stroke-miterlimit':'4','fill-opacity':'1','stroke-opacity':'1','fill-rule':'nonzero','clip-rule':'nonzero'},IK=Object.keys(INI);
 const sty=(s,a)=>{let r=s;for(const k of IK){const v=a[k];if(v!=null&&v!=='inherit'){if(r===s)r=Object.create(s);r[k]=v.trim()}}return r};
 // a transparent sheet of the same size, for group opacity and compound clips
 function layer(R,x,f,o,mask){const c=R.pool.pop()||new OffscreenCanvas(R.W,R.H),q=c.getContext('2d',{willReadFrequently:true});q.save();q.setTransform(...R.M);f(q);q.restore();if(mask){const e=R.pool.pop()||new OffscreenCanvas(R.W,R.H),z=e.getContext('2d',{willReadFrequently:true});z.save();mask(z);z.restore();q.save();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-in';q.drawImage(e,0,0);q.restore();z.setTransform(1,0,0,1,0,0);z.clearRect(0,0,R.W,R.H);R.pool.push(e)}
  x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=o;x.drawImage(c,0,0);x.restore();q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,R.W,R.H);R.pool.push(c)}
 function clipOf(R,v){const id=(v.match(/^url\(#([^)]+)\)$/)||[])[1],c=id&&R.ids.get(id);if(!c)return null;if(c.t!='clipPath')NO('clip');if(c.k)return c.k;if(c.a['clip-path']||c.a.transform)NO('clip of clip');const L=c.c.map(n=>{if(!/^(path|rect|circle|ellipse)$/.test(n.t)||n.a['clip-path'])NO('clip child '+n.t);let p=shape(n);const m=tf(n.a.transform);if(m){const q=new Path2D();q.addPath(p,DM(m));p=q}return[p,(n.a['clip-rule']||c.a['clip-rule'])=='evenodd'?'evenodd':'nonzero']});return c.k=L}
 function kids(R,x,n,s){for(const c of n.c)node(R,x,c,s)}
 function node(R,x,n,s){const t=n.t,a=n.a;if(t=='defs'||t=='clipPath'||t=='linearGradient'||t=='radialGradient'||t=='pattern')return;if(t=='stop'||t=='svg')NO('place '+t);
  // a copy of another part (many hairstyles draw the front hair once and use it again): drawn like a group with that part in it
  const G=t=='g'||t=='use';if(t=='use'&&!n.c.length){const q=R.ids.get((a.href||a['xlink:href']||'').slice(1));if(!q)NO('use');n.c=[q]}
 
  const o=a.opacity==null?1:Math.max(0,Math.min(1,num(a.opacity)));if(o<=0)return;const st=sty(s,a),m=tf(a.transform),M0=R.M;if(m)R.M=mul(M0,m);
  const cv=a['clip-path']&&a['clip-path']!='none'?clipOf(R,a['clip-path'].trim()):null;let mask=null;if(cv){if(!cv.length){R.M=M0;return}if(cv.length>1){const Q=R.M;mask=z=>{z.setTransform(...Q);z.fillStyle='#000';cv.forEach(([p,r])=>z.fill(p,r))}}}
  x.save();if(m)x.transform(...m);if(cv&&!mask)x.clip(cv[0][0],cv[0][1]);
  try{if(G){if(o<1||mask){if(!mask&&n.c.length==1&&n.c[0].t!='g'&&n.c[0].t!='use'&&one(n.c[0],st)){R.al=o;node(R,x,n.c[0],st)}else layer(R,x,q=>kids(R,q,n,st),o,mask)}else kids(R,x,n,st)}
   else{const al=R.al||1;R.al=0;if(mask)layer(R,x,q=>draw(R,q,n,st,1),o*al,mask);else if(o<1&&!one(n,s))layer(R,x,q=>draw(R,q,n,st,1),o*al);else draw(R,x,n,st,o*al)}}finally{x.restore();R.M=M0}}
 // only one paint: the opacity can be applied to it directly
 function one(n,s){const f=(n.a.fill||s.fill).trim()!='none',w=n.a['stroke-width']||s['stroke-width'],k=(n.a.stroke||s.stroke).trim()!='none'&&parseFloat(w)>0;return!(f&&k)}
 function draw(R,x,n,s,o){const p=shape(n);if(s.fill!='none'){const f=paint(R,x,s.fill,n,'fill');if(f){x.globalAlpha=o*Math.max(0,Math.min(1,num(s['fill-opacity'])));x.fillStyle=f.s;const r=s['fill-rule']=='evenodd'?'evenodd':'nonzero';if(f.m){const m=f.m,q=new Path2D();q.addPath(p,DM([1/m[0],0,0,1/m[3],-m[4]/m[0],-m[5]/m[3]]));x.save();x.transform(...m);x.fill(q,r);x.restore()}else x.fill(p,r)}}
  if(s.stroke!='none'){const w=num(s['stroke-width']);if(w>0){const f=paint(R,x,s.stroke,n,'stroke');if(f){x.globalAlpha=o*Math.max(0,Math.min(1,num(s['stroke-opacity'])));x.strokeStyle=f.s;x.lineWidth=w;x.lineJoin=s['stroke-linejoin'];x.lineCap=s['stroke-linecap'];x.miterLimit=num(s['stroke-miterlimit']);const d=s['stroke-dasharray'];x.setLineDash(d=='none'?[]:d.split(/[\s,]+/).map(z=>num(z)));x.stroke(p)}}}}
 const main={c:null};
 function render(svg,W,H){const{svg:r,ids}=parse(svg),vb=(r.a.viewBox||'').trim().split(/[\s,]+/).map(z=>num(z));if(vb.length!=4||!(vb[2]>0&&vb[3]>0))NO('viewBox');const k=Math.min(W/vb[2],H/vb[3]),M=[k,0,0,k,(W-vb[2]*k)/2-vb[0]*k,(H-vb[3]*k)/2-vb[1]*k];
  if(!main.c||main.c.width!=W||main.c.height!=H){main.c=new OffscreenCanvas(W,H);main.x=main.c.getContext('2d',{willReadFrequently:true});main.p=[]}const x=main.x;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,W,H);x.save();x.setTransform(...M);
  try{kids({ids,W,H,M,pool:main.p,pat:new Map(),al:0},x,r,sty(INI,r.a))}finally{x.restore()}return main.c}
 self.onmessage=async e=>{const{i,svg,w,h}=e.data;try{const b=await render(svg,w,h).convertToBlob({type:'image/png'});if(!b||!b.size)NO('blob');self.postMessage({i,b})}catch(x){main.c=null;self.postMessage({i,no:String(x&&x.message||x).slice(0,120)})}};
}
// ---- the page's side -----------------------------------------------------------------------------------------------------------
const PTW={W:[],J:new Map(),n:0,ok:0,no:0,done:0,why:{}};
function ptwKill(){PTW.ok=0;PTW.W.forEach(w=>{try{w.terminate()}catch(e){}});PTW.W=[];const L=[...PTW.J.values()];PTW.J.clear();L.forEach(j=>{clearTimeout(j.t);j.f(null)})}
function ptwBoot(){try{if(typeof Worker=='undefined'||typeof OffscreenCanvas=='undefined'||typeof Path2D=='undefined'||/[?&]ptw=0/.test(location.search))return;
 const hc=navigator.hardwareConcurrency||4,ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,n=ios?2:Math.max(1,Math.min(4,hc-1)),u=URL.createObjectURL(new Blob(['('+ptWorkerMain+')()'],{type:'text/javascript'}));
 for(let i=0;i<n;i++){const w=new Worker(u);w.q=0;w.onmessage=e=>{const d=e.data,j=PTW.J.get(d.i);if(!j)return;PTW.J.delete(d.i);w.q--;clearTimeout(j.t);if(d.b)PTW.done++;else{PTW.no++;PTW.why[d.no]=(PTW.why[d.no]||0)+1}j.f(d.b||null)};w.onerror=e=>{e.preventDefault&&e.preventDefault();ptwKill()};PTW.W.push(w)}PTW.ok=1;
 // a small picture first: a device where the workers do not draw keeps the old way
 ptRaster('<svg viewBox="0 0 8 8"><defs><linearGradient id="a"><stop offset="0" stop-color="#f00"/><stop offset="1" stop-color="#f00"/></linearGradient><clipPath id="b"><rect width="4" height="8"/></clipPath></defs><path clip-path="url(#b)" d="M0 0H8V8H0Z" fill="url(#a)"/></svg>',8,8).then(async b=>{if(!b)return ptwKill();try{const im=await createImageBitmap(b),c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const p=x.getImageData(1,4,1,1).data,q=x.getImageData(6,4,1,1).data;if(!(p[0]>240&&p[3]>240&&q[3]<10))ptwKill()}catch(e){ptwKill()}})}catch(e){PTW.ok=0;PTW.W=[]}}
function ptRaster(svg,w,h){if(!PTW.ok)return Promise.resolve(null);return new Promise(f=>{const i=++PTW.n,k=PTW.W.slice().sort((a,b)=>a.q-b.q)[0];k.q++;PTW.J.set(i,{f,t:setTimeout(()=>{/* a worker that does not answer (closed by the phone): back to the old way */ptwKill()},15000)});try{k.postMessage({i,svg,w,h})}catch(e){ptwKill()}})}
if(PT_WK){ptwBoot();
 const f=ptPng1;ptPng1=function(y,fin){if(!PTW.ok)return f(y,fin);let s;try{s=y.mk()}catch(e){console.error(e);y.bad=1;return fin()}
  const sc=ptNeed(y);ptRaster(s,Math.round(y.cb[0]*sc),Math.round(y.cb[1]*sc)).then(b=>{if(!b){const mk=y.mk;y.mk=()=>s;try{return f(y,fin)}finally{y.mk=mk}}if(!y.dead){y.sc=sc;ptShow(y,URL.createObjectURL(b));pdSave(y,b)}fin()})}}
// ---- pictures made ahead -----------------------------------------------------------------------------------------------------------
// while nothing else is drawn and the player is not tapping, the portraits of the members are prepared one at a time, so that
// the member lists open with their faces already there (the finished pictures stay on the device)
if(PT_WK){let L=null,i=0,sig='',busy=0,on=null;
 try{['pointerdown','touchmove','keydown','wheel'].forEach(e=>document.addEventListener(e,()=>{busy=Date.now()},{passive:true,capture:true}))}catch(e){}
 const step=()=>{on=null;try{if(!PTW.ok||!S||ui.t)return;if(document.hidden||Date.now()-busy<1200||PT_Q.length||PT_QN||PD_IN){on=setTimeout(step,900);return}
  const g=S.members.length+'|'+S.day;if(g!=sig){sig=g;L=S.members.filter(m=>m&&m.status!='graduated').slice(0,150).map(m=>m.id);i=0}
  const t=performance.now();while(i<L.length&&performance.now()-t<4&&!PT_Q.length){const m=get(L[i++]);if(m)pt(m,60)}
  if(i<L.length)on=setTimeout(step,60)}catch(e){console.error(e)}};
 const f=render;render=function(){const r=f.apply(this,arguments);if(!on)on=setTimeout(step,1500);return r}}
