// =====================================================================================
//  IDOLVERSE48: Select Bloom! — glasses: frames, lenses and how they sit on the face
// -------------------------------------------------------------------------------------
//  One drawing for two places:
//   · Appearance (part of the member): ap.gl frame id · glc frame colour · glt lens colour (white = clear) ·
//     glS size · glW width · glX / glY position · glF 1 = under the fringe
//   · Costume pieces: category `gls`, key 'gl_'+id (c1 frame, c2 lens, c3 arms), worn with that costume only
//  Rules: a costume with its own worn glasses hides the member's glasses; cd.glx = [member ids] who take their own glasses
//  off in that costume. The glasses follow eye position and spacing. Drawn in headParts by js/ui/glasses-ui.js.
// =====================================================================================
const GL_pts=(n,rx,ry,fx)=>[...Array(44)].map((_,i)=>{const a=i*Math.PI/22,c=Math.cos(a),s=Math.sin(a),p=[Math.sign(c)*Math.pow(Math.abs(c),2/n)*rx,Math.sign(s)*Math.pow(Math.abs(s),2/n)*ry];return fx?fx(p[0],p[1],rx,ry):p});
const GL_poly=(L,k=4)=>L.flatMap(([x,y],i)=>{const[u,v]=L[(i+1)%L.length];return[...Array(k)].map((_,j)=>[x+(u-x)*(.08+j/k*.9),y+(v-y)*(.08+j/k*.9)])});
// id, English, Thai, points of the lens on the right of the picture (outer side = +x), rim (full/top/low/none/brow), rim width, colour, lens, tags
const GL_S=[
 ['round','Round, thin metal','ทรงกลมขอบบาง',()=>GL_pts(2,12.4,12),'full',.8,'#8d7a5a','#ffffff'],
 ['roundb','Round, thick frame','ทรงกลมขอบหนา',()=>GL_pts(2.15,12.8,11.8),'full',1.7,'#2b2530','#ffffff'],
 ['big','Oversized round','ทรงกลมใหญ่',()=>GL_pts(2.3,13.7,13.6),'full',1.2,'#5a3a2c','#ffffff'],
 ['oval','Oval','ทรงรี',()=>GL_pts(2.1,12.9,9.4),'full',1,'#6b3f4c','#ffffff'],
 ['rect','Slim rectangle','ทรงเหลี่ยมแคบ',()=>GL_pts(4.4,13.1,7.6,(x,y,a)=>[x,y-x/a*.7]),'full',1.35,'#33303f','#ffffff'],
 ['square','Square, thick frame','ทรงเหลี่ยมขอบหนา',()=>GL_pts(4.2,13.1,10.4,(x,y,a,b)=>[x*(1-.07*(y/b+1)/2),y]),'full',1.9,'#221d27','#ffffff'],
 ['boston','Boston (panto)','ทรงบอสตัน',()=>GL_pts(2.7,13,11.4,(x,y,a,b)=>[x*(1-.17*Math.pow((y/b+1)/2,1.6)),y]),'full',1.35,'#7a4b2c','#ffffff'],
 ['cat','Cat-eye','ทรงตาแมว',()=>GL_pts(2.6,13,9.8,(x,y,a,b)=>{const u=Math.max(0,x/a),v=Math.max(0,-y/b);return[x+u*v*2.6,y-u*u*(.6+v)*2.7]}),'full',1.6,'#a3243f','#ffffff'],
 ['hexa','Hexagon metal','ทรงหกเหลี่ยม',()=>GL_poly([[-13,0],[-7,-10.8],[7,-10.8],[13,0],[7,10.8],[-7,10.8]],6),'full',.9,'#c79a4a','#ffffff'],
 ['octa','Octagon','ทรงแปดเหลี่ยม',()=>GL_poly([[-13,-4.6],[-6.600,-10.8],[6.600,-10.8],[13,-4.6],[13,4.6],[6.600,10.8],[-6.600,10.8],[-13,4.6]],5),'full',1,'#9aa2ae','#ffffff'],
 ['half','Half rim','ขอบครึ่งบน',()=>GL_pts(3.4,13,8.8,(x,y,a)=>[x,y-x/a*.5]),'top',1.4,'#3a3346','#ffffff'],
 ['under','Under rim','ขอบครึ่งล่าง',()=>GL_pts(2.8,12.9,9.4),'low',1.2,'#d8436b','#ffffff'],
 ['none','Rimless','ไร้ขอบ',()=>GL_pts(3,12.8,9),'none',.5,'#b9bec8','#ffffff'],
 ['brow','Browline','ทรงโบรว์ไลน์',()=>GL_pts(2.6,12.9,10.2),'brow',.8,'#4a2c22','#ffffff'],
 ['avi','Aviator','ทรงนักบิน',()=>GL_pts(2.5,13,11.6,(x,y,a,b)=>{const v=(y/b+1)/2;return[x*(1-.14*v)+v*v*1.6,y+Math.max(0,x/a)*v*1]}),'full',.8,'#c79a4a','#ffffff'],
 ['heart','Heart','ทรงหัวใจ',()=>[...Array(44)].map((_,i)=>{const t=i*Math.PI/22;return[13*Math.pow(Math.sin(t),3),-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.82-1]}),'full',1.5,'#f0508c','#ffd0e2'],
 ['star','Star','ทรงดาว',()=>GL_poly([...Array(10)].map((_,i)=>{const a=i*Math.PI/5-Math.PI/2,r=i%2?8.7:14.6;return[Math.cos(a)*r*.96,Math.sin(a)*r]}),4),'full',1.4,'#e8b92f','#fff2b8']];
const GL_ID={};GL_S.forEach(s=>GL_ID[s[0]]=s);const GL_PT={};
const glHex=c=>/^#[0-9a-f]{6}$/i.test(c||''),glP=k=>GL_PT[k]||(GL_PT[k]=GL_ID[k][3]());
const glLum=c=>{const h=hx(c);return(h[0]*.3+h[1]*.59+h[2]*.11)/255};
// a white lens is clear glass; a dark colour is a sunglass lens; everything else is a tint that keeps the eyes visible
const glOp=c=>{const h=hx(c),mx=Math.max(...h),mn=Math.min(...h),l=glLum(c);return l>.9&&mx-mn<20?.07:l<.32?.8:l<.55?.5:.34};
// o: {k frame id, c frame colour, lens, arm colour, half distance between the lenses, sc size, w width}
function glDraw(o,part){const s=GL_ID[o.k];if(!s)return'';const q=N2,kind=s[4],rw=s[5],R=glP(o.k),fit=Math.min(1,(o.h-.9-rw*.5)/13.1),sc=o.sc||1,kx=fit*(o.w||1),P=R.map(([x,y])=>[x*kx,y]),L=(A,z)=>'M'+A.map(p=>q(p[0])+' '+q(p[1])).join('L')+(z?'Z':'');
 const c=o.c,dk=mixc(glHex(c)?c:o.c0,'#140a16',.55),hi=mixc(glHex(c)?c:o.c0,'#ffffff',.55),arm=o.arm||c,ak=mixc(glHex(arm)?arm:o.c0,'#140a16',.55),all=L(P,1),st=(d,k,w,x='')=>`<path d="${d}" fill="none" stroke="${k}" stroke-width="${q(w)}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
 const half=f=>{let i=P.findIndex((p,j)=>f(p[1])&&!f(P[(j+P.length-1)%P.length][1]));if(i<0)i=0;const A=[];for(let j=0;j<P.length;j++){const p=P[(i+j)%P.length];if(!f(p[1]))break;A.push(p)}return L(A)},top=half(y=>y<=.6),low=half(y=>y>=-1.5);
 const ox=Math.max(...P.map(p=>p[0])),up=P.filter(p=>p[0]>ox*.8).reduce((a,p)=>Math.min(a,p[1]),9),ay=Math.max(-6.500,up*.75),hh=P.reduce((a,p)=>Math.max(a,-p[1]),0);
 // the lens and its reflection
 let g=`<path d="${all}" fill="${o.lens}" fill-opacity="${glOp(o.lens)}"/><path d="M${q(ox*.56)} ${q(-hh*.66)}L${q(ox*.2)} ${q(-hh*.12)}M${q(ox*.76)} ${q(-hh*.42)}L${q(ox*.56)} ${q(-hh*.12)}" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round" fill="none" opacity="${glOp(o.lens)>.6?.3:.34}"/>`;
 // the arm runs to the side of the head: always under the hair (part 'arms')
 const ex=Math.max(ox+.5,31/sc-o.h),wrap=(z,m='')=>`<g transform="translate(${q(o.x)} ${q(o.y)}) scale(${q(sc)})">${m}<g transform="translate(${q(o.h)} 0)">${z}</g><g transform="translate(${q(-o.h)} 0) scale(-1 1)">${z}</g>`;
 if(part=='arms')return wrap(`<path d="M${q(ox-.6)} ${q(ay)}L${q(ex)} ${q(ay+1.2)}" fill="none" stroke="${ak}" stroke-width="${q(Math.max(1.3,rw+.5))}" stroke-linecap="round"/><path d="M${q(ox-.6)} ${q(ay)}L${q(ex)} ${q(ay+1.2)}" fill="none" stroke="${arm}" stroke-width="${q(Math.max(.7,rw-.2))}" stroke-linecap="round"/>`)+'</g>';
 if(kind=='full')g+=st(all,dk,rw+.75)+st(all,c,rw)+(rw>.9?st(top,hi,rw*.26,'opacity=".55"'):'');
 else if(kind=='none')g+=st(all,dk,.42,'opacity=".6"')+`<circle cx="${q(ox-1.3)}" cy="${q(ay)}" r=".75" fill="${c}" stroke="${dk}" stroke-width=".25"/><circle cx="${q(-ox+1.3)}" cy="-1.400" r=".75" fill="${c}" stroke="${dk}" stroke-width=".25"/>`;
 else if(kind=='brow')g+=st(all,dk,rw+.6)+st(all,mixc(glHex(c)?c:o.c0,'#d8b26a',.72),rw)+st(top,dk,3.3)+st(top,c,2.5)+st(top,hi,.45,'opacity=".5"');
 else{const m=kind=='top'?top:low;g+=st(all,dk,.35,'opacity=".5"')+st(m,dk,rw+.75)+st(m,c,rw)+st(m,hi,rw*.26,'opacity=".5"')}
 const b0=o.h-ox+.2,by=kind=='low'?1.2:o.k=='rect'||o.k=='half'?-2.4:-3.2,br=`M${q(-b0)} ${q(by)}Q0 ${q(by-2.1)} ${q(b0)} ${q(by)}`,bw=Math.max(.9,Math.min(1.5,rw)),bt=o.k=='avi'?`M${q(-b0-2)} -7.400Q0 -8.400 ${q(b0+2)} -7.400`:'';
 return wrap(g,bt?st(bt,dk,1.35)+st(bt,c,.7):'')+st(br,dk,bw+.75)+st(br,c,bw)+'</g>'}
const glF=(a,k,lo=-10,hi=10)=>{const v=+(a&&a[k]);return Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):0};
// where the eyes of this face are (spacing and position adjustments included)
const glFit=(a,D)=>({h:14.6+D.sp+glF(a,'feSp')*.32,x:50+glF(a,'feX')*.3,y:62+glF(a,'feY')*.3});
const glOwnS=a=>a&&a.gl&&GL_ID[a.gl]?GL_ID[a.gl]:null;
// worn over the eyes by the costume itself
const GL_WORN=['sbeach.sunglasses','sbeach.k2sportg'];
const glCdWorn=cd=>{if(!cd)return[];const L=Object.keys(cd.gls||{}).filter(k=>cd.gls[k]&&CZX[k]).map(k=>'gls.'+k);GL_WORN.forEach(p=>{const[c,k]=p.split('.');if(cd[c]&&cd[c][k])L.push(p)});return L};
const glOff=(cd,id)=>!!(cd&&Array.isArray(cd.glx)&&cd.glx.includes(id));
// {arms: under the hair, s: lenses and rims, under: 1 = these too are under the fringe}
function glHead(m,a,D){const F=glFit(a,D),cd=a.cd;let s='',arms='',under=0;
 if(cd&&cd.gls)Object.keys(cd.gls).forEach(k=>{const P=cd.gls[k],C=CZX[k];if(!P||!C||!C.gl)return;const defs=[],E=czxE(P,C,'§h',k,defs),o={k:C.gl,c:E.f,c0:E.c1,lens:glHex(E.c2)?E.c2:'#ffffff',arm:E.c3,...F},fin=g=>E.op<1?`<g opacity="${N2(E.op)}">${czxTf(P,C,g)}</g>`:czxTf(P,C,g);arms+=(defs.length?`<defs>${defs.join('')}</defs>`:'')+fin(glDraw(o,'arms'));s+=fin(glDraw(o))});
 const S=glOwnS(a);if(S&&!glCdWorn(cd).length&&!glOff(cd,m.id)){const c=glHex(a.glc)?a.glc:S[6],o={k:S[0],c,c0:c,lens:glHex(a.glt)?a.glt:S[7],h:F.h,x:F.x+glF(a,'glX')*.3,y:F.y+glF(a,'glY')*.4,sc:1+glF(a,'glS')*.02,w:1+glF(a,'glW')*.015};under=a.glF==1&&a.feD!=1;arms=glDraw(o,'arms');s=glDraw(o)}
 return{s,arms,under}}
// ---- costume pieces -----------------------------------------------------------------------------------------------------------------------
czxCat('gls','Glasses','眼鏡',{tags:['Glasses']});
GL_S.forEach(s=>czxAdd('gls','gl_'+s[0],s[1],{z:'head',ax:50,ay:62,sc:[.75,1.3],mv:8,rot:15,crop:'32 15 36 27',tags:['Cute','Cool','Casual'],col:[s[6],s[7],s[6]],gl:s[0],head:()=>''}));
