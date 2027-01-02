// =====================================================================================
//  CONCERT STAGE — members with joints: the picture of a member is taken apart once (hair, head, torso, arms, legs, clothes) and put together
//  again many times a second, so the whole body dances while every costume stays exactly as designed
// -------------------------------------------------------------------------------------
//  crgAtlas(m,cd)       → {svg,W,H}: every part of a member in one picture (drawn once per member and costume)
//  DNC_LOOPS            → the dance library: seamless loops of 8 or 16 beats. One word per beat: arms.legs.body
//                        arms: CRG_A (L|R for two different arms) · legs: CRG_L · body: CRG_B
//  dncPose(loop,beat,o) → the joints at a moment of the song (beat = song position, never a timer of its own)
//  crgMesh(A,P,out)     → triangles of that pose. No song sections here: a loop runs from the first to the last beat of a song.
// =====================================================================================
let CRG_CAP=null,CRG_N=0;
const crgSm=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
{const f=bodyParts;bodyParts=function(){const B=f.apply(this,arguments);if(CRG_CAP)CRG_CAP.B=B;return B}}
{const f=headParts;headParts=function(){const H=f.apply(this,arguments);if(CRG_CAP)CRG_CAP.H=H;return H}}
const CRG_P={id:199,L:[0,0],R:[0,0],gL:'relax',gR:'relax',tilt:0,legs:[[[45.8,127],[45.8,174]],[[54.2,127],[54.2,174]]],hips:[[45.8,80],[54.2,80]]};
// columns of the picture: [x in the picture, y in the picture, x, y, w, h in figure units]
const CRG_C={back:[0,0,-30,-25,160,215],hair:[160,0,-10,-25,120,215],arms:[280,0,-10,36,120,70],legs:[280,72,-10,66,120,140],torso:[400,0,-10,-25,120,215],h1:[520,0,-10,-30,120,106],h2:[520,108,-10,-30,120,106],hb:[640,0,-10,-30,120,106],over:[640,108,-10,10,120,106]},CRG_W=760,CRG_H=215;
function crgParts(m,cd,ex){const a=ap(m),raw=PT_RAW;CRG_CAP={};PT_RAW=1;PSX[197]=CRG_P;NPOSE[197]=NPOSE[199];try{ART.cache.delete('');fig(m,{pose:197,of:a.of,oh:a.oh,ac:a.ac,ex,prop:100+(++CRG_N%1e6),...(cd?{cd}:{})});return CRG_CAP}finally{CRG_CAP=null;PT_RAW=raw;delete PSX[197]}}
function crgAtlas(m,cd){const K=crgParts(m,cd,2),K2=crgParts(m,cd,49);if(!K.B||!K.H)return null;const B=K.B,H=K.H,O=B.O||{},G=s=>s?`<g transform="translate(${N2(HTX)} ${HTY}) scale(${HK})">${s}</g>`:'';
 const sp=s=>{const i=(s||'').lastIndexOf('</defs>');return i<0?['',s||'']:[s.slice(0,i+7),s.slice(i+7)]},[bd,bk]=sp(B.back);let torso=B.torso,legs=B.legs,pants=0;const i=torso.indexOf('<g class="s6pt">');
 if(i>=0&&typeof s6End=='function'){const j=s6End(torso,i);legs+=torso.slice(i,j);torso=torso.slice(0,i)+torso.slice(j);pants=1}else if(O.pantsFn)pants=1;
 const hd=h=>G(h.face+h.feat+h.brow+h.bangs+h.acc+h.ties)+G(h.sl+h.over+(h.top||'')),hb=`<ellipse cx="50" cy="42" rx="27.5" ry="31" fill="${mixc(apHairC(ap(m))[1],apHairC(ap(m))[2],.5)}"/>`;
 const C={back:bk,hair:G(H.back),arms:(B.aL||'')+(B.aR||''),legs,torso:B.neck+torso+B.collar,h1:hd(H),h2:hd(K2.H||H),hb:G(hb+H.back),over:O.over||''};let cl='',s='';
 for(const k in C){if(!C[k])continue;const[u,v,x,y,w,h]=CRG_C[k];cl+=`<clipPath id="rg${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`;s+=`<g transform="translate(${u-x} ${v-y})"><g clip-path="url(#rg${k})">${C[k]}</g></g>`}
 const lf=H.D&&H.D.lf||1;return{svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CRG_W} ${CRG_H}" width="${CRG_W}" height="${CRG_H}"><defs>${H.defs}${(K2.H||{}).defs||''}${cl}</defs>${bd}${s}</svg>`.split('§').join('rg'),lf,pants,has:Object.fromEntries(Object.keys(C).map(k=>[k,!!C[k]])),sk:H.sk&&H.sk[0]}}

// ---- the dance library ----------------------------------------------------------------------------------------------
// one arm: [upper arm, forearm, length of the upper arm] degrees from hanging, outward = plus. The left arm is the mirror image.
const CRG_A={dn:[10,4],lo:[22,10],hip:[40,-32],hp2:[48,-44],T:[90,90],low:[52,58],v:[140,152],up:[166,176],W:[92,172],w:[62,150],ch:[24,-112],he:[150,-142],chi:[30,-158],fa:[56,-164],cat:[46,168],pt:[116,112],ps:[64,64],cr:[14,-82],cx:[-6,-58],be:[30,-14],bk:[34,12],s1:[40,120],s2:[70,20],ro:[36,-96],hd:[120,-172],ear:[78,-170],wv:[104,158],in:[8,-34],fr:[20,-4,.5],fo:[52,-20,.6],hb:[128,-150],el:[88,-88],sw:[34,70],sb:[28,30],hv:[152,168],mi:[34,-140],lk:[72,-112],ox:[84,-130]};
// both legs: [left thigh, left shin, left length, right thigh, right shin, right length]; outward = plus; a short thigh is a knee lifted to the front
const CRG_L={n:[3,2,1,3,2,1],b:[15,-8,1,15,-8,1],w:[17,11,1,17,11,1],sq:[32,-16,1,32,-16,1],ds:[44,-24,.96,44,-24,.96],kl:[8,0,.4,4,2,1],kr:[4,2,1,8,0,.4],pl:[30,33,1,9,-4,1],pr:[9,-4,1,30,33,1],wl:[14,-6,1,-7,-16,1],wr:[-7,-16,1,14,-6,1],fl:[46,50,1,6,0,1],fr:[6,0,1,46,50,1],cl:[-12,-14,1,8,4,1],cr:[8,4,1,-12,-14,1],xl:[24,-10,1,20,18,1],xr:[20,18,1,24,-10,1],il:[-3,16,1,5,2,1],ir:[5,2,1,-3,16,1],hl:[4,-58,.9,5,1,1],hr:[5,1,1,4,-58,.9]};
// body: [hips to the side, hips tilt, torso lean, head tilt, step to the side, turn in degrees, chest up]
const CRG_B={c:[0,0,0,0,0,0,0],l:[-5,5,-3,-6,0,0,0],r:[5,-5,3,6,0,0,0],L:[-9,10,-7,-9,0,0,0],R:[9,-10,7,9,0,0,0],sl:[-3,3,-4,-5,-15,0,0],sr:[3,-3,4,5,15,0,0],tl:[-2,2,-9,-12,0,0,0],tr:[2,-2,9,12,0,0,0],d:[0,0,0,0,0,0,-3],u:[0,0,0,0,0,0,3],yl:[-3,4,-4,-6,0,-34,0],yr:[3,-4,4,6,0,34,0],hl:[-7,9,4,-4,0,-14,0],hr:[7,-9,-4,4,0,14,0],q1:[0,0,0,0,0,90,2],q2:[0,0,0,0,0,180,2],q3:[0,0,0,0,0,270,2],q4:[0,0,0,0,0,360,0],g1:[3,-3,4,5,8,0,0],g2:[-3,3,-4,-5,-8,0,0]};
const DNC_CAT={cute:['Cute','น่ารัก'],cool:['Cool','เท่'],ener:['Energetic','มีพลัง'],eleg:['Elegant','สง่างาม'],sexy:['Stylish & confident','เซ็กซี่มั่นใจ'],idol:['Idol Standard','ไอดอลมาตรฐาน']};
// h: how long a position is held (0 = flowing) · bo: bounce · sw: sway of hips and shoulders · hd: head on the beat
const DNC_LOOPS={
 cu1:{c:'cute',n:['Ribbon Step','สเต็ปริบบิ้น'],b:16,h:.16,bo:3.4,sw:2,k:'chi.wl.l chi.wr.r fa.wl.tl fa.wr.tr he.b.u he.kl.l he.b.u he.kr.r hip|cat.pl.sl hip|cat.n.l cat|hip.pr.sr cat|hip.n.r wv.b.l wv.b.r chi.b.d he.n.u'},
 cu2:{c:'cute',n:['Kitty Hop','แมวเหมียวกระโดด'],b:16,h:.2,bo:4.2,sw:1.6,k:'cat|hip.kr.r hip|cat.kl.l cat|hip.kr.r hip|cat.kl.l fa.b.tl fa.b.tr fa.il.tl fa.ir.tr be.hl.sl be.hr.sl be.hl.sr be.hr.sr up|hip.wl.l hip|up.wr.r he.b.d he.n.u'},
 cu3:{c:'cute',n:['Heart Parade','พาเหรดหัวใจ'],b:8,h:.1,bo:3,sw:2.4,k:'he.pl.sl he.n.l he.pr.sr he.n.r ch.wl.tl ch.wr.tr W.b.d hv.n.u'},
 co1:{c:'cool',n:['Night Runner','ไนต์รันเนอร์'],b:16,h:.42,bo:1.8,sw:1.4,hd:1,k:'pt|hip.xl.L cr.b.d hip|pt.xr.R cr.b.d ox.w.c ps|ox.xl.L ox.w.c ox|ps.xr.R up|dn.w.l cx.sq.d dn|up.w.r cx.sq.d el.pl.yl el.b.c el.pr.yr dn.w.u'},
 co2:{c:'cool',n:['Blade Line','เบลดไลน์'],b:16,h:.46,bo:1.4,sw:1,k:'T.w.c ch.b.d T|ch.xl.hl ch|T.xr.hr el.w.c W.w.u lk.sq.d low.w.c hd|hip.cl.l hd|hip.w.r hip|hd.cr.r hip|hd.w.l s2.sq.d ps.w.u cr.b.c dn.n.c'},
 co3:{c:'cool',n:['Street Groove','สตรีทกรูฟ'],b:8,h:.24,bo:3.6,sw:3,hd:1,k:'sb|cr.xl.L cr|sb.xr.R sb|cr.xl.L ro.sq.d pt|be.pl.sl ro.b.c be|pt.pr.sr ro.b.c'},
 en1:{c:'ener',n:['Jump Start','จัมป์สตาร์ต'],b:16,h:.12,bo:5.6,sw:2,k:'up|hip.kl.l hip|up.kr.r up|hip.kl.l hip|up.kr.r v.w.u W.b.d v.w.u W.b.d ro.pl.sl ro.cr.sl ro.pr.sr ro.cl.sr hv.ds.d hv.w.u up.fl.l up.fr.r'},
 en2:{c:'ener',n:['Running Star','วิ่งสู่ดาว'],b:8,h:.06,bo:5,sw:2.4,k:'sw|in.hl.l in|sw.hr.r sw|in.hl.l in|sw.hr.r pt|up.fl.L W.b.d up|pt.fr.R W.b.d'},
 en3:{c:'ener',n:['Festival Shout','เฟสติวัลเชาต์'],b:16,h:.2,bo:5,sw:1.6,k:'up|hip.w.l up|hip.b.r up|hip.w.l W|hip.b.r hip|up.w.r hip|up.b.l hip|up.w.r hip|W.b.l T.pl.sl T.cr.sl T.pr.sr T.cl.sr ro.kl.c ro.kr.c hv.ds.d hv.w.u'},
 el1:{c:'eleg',n:['Moonlit Waltz','วอลตซ์ใต้แสงจันทร์'],b:16,h:0,bo:1.4,sw:3,k:'low|ch.pl.l T|ch.pl.sl v|ch.n.sl T.cr.l ch|low.pr.r ch|T.pr.sr ch|v.n.sr T.cl.r he.b.c hv.n.u T.q.q1 low.n.q2 low.n.q3 lo.n.q4 ch.wl.tl ch.wr.tr'},
 el2:{c:'eleg',n:['Silk Breeze','สายลมผ้าไหม'],b:16,h:0,bo:1.2,sw:3.4,k:'lo.n.l wv|lo.pl.l v|low.pl.tl T.n.c lo.n.r lo|wv.pr.r low|v.pr.tr T.n.c mi.wl.tl ch.wl.l mi.wr.tr ch.wr.r he.b.d up.n.u v.w.u low.b.c'},
 el3:{c:'eleg',n:['Petal Fall','กลีบดอกไม้โปรย'],b:8,h:.04,bo:1.8,sw:2.8,k:'hv.n.u v.b.l T.pl.sl low.n.l hv.n.u v.b.r T.pr.sr low.n.r'},
 se1:{c:'sexy',n:['Velvet Sway','เวลเวตสเวย์'],b:16,h:.1,bo:1.6,sw:5,k:'hip.xl.hl hip.xr.hr hip|hd.xl.hl hip|hd.xr.hr lo.wl.L lo.wr.R ear|hip.xl.hl ear|hip.xr.hr cr.cl.yl cr.w.c cr.cr.yr cr.w.c hb.b.hl hb.b.hr hp2.sq.d hip.w.u'},
 se2:{c:'sexy',n:['Midnight Walk','มิดไนต์วอล์ก'],b:8,h:.18,bo:2,sw:4.6,k:'hip|lo.cl.hl lo|hip.cr.hr hip|lo.cl.hl ch.b.d ps|hip.xl.L hd|hip.w.c hip|ps.xr.R hip|hd.w.c'},
 se3:{c:'sexy',n:['Slow Burn','สโลว์เบิร์น'],b:16,h:.06,bo:1.2,sw:5.4,k:'lo.w.hl hip.w.hr ch.xl.hl lk.xr.hr hd|ch.wl.L hd|ch.wr.R ch|hd.wr.R ch|hd.wl.L low.ds.d hip.sq.c hip.w.u ear.w.c v|hip.xl.hl T|hip.xr.hr hip|v.xr.hr hip|T.xl.hl'},
 id1:{c:'idol',n:['Bloom Standard','บลูมสแตนดาร์ด'],b:16,h:.16,bo:3.8,sw:2,k:'up|hip.pl.sl W|hip.n.l hip|up.pr.sr hip|W.n.r ro.kl.l ro.kr.r v.w.u ch.b.d pt|ch.pl.sl ch.n.l ch|pt.pr.sr ch.n.r wv.b.l wv.b.r he.b.d hv.n.u'},
 id2:{c:'idol',n:['Theater Classic','เธียเตอร์คลาสสิก'],b:16,h:.14,bo:4,sw:2.2,k:'s1|be.wl.l be|s1.wr.r s1|be.wl.l be|s1.wr.r W.b.d up.n.u W.b.d up.n.u T.pl.sl ch.cr.sl T.pr.sr ch.cl.sr T.n.q1 low.n.q2 low.n.q3 hip.w.q4'},
 id3:{c:'idol',n:['Fan Call','แฟนคอล'],b:8,h:.1,bo:4.4,sw:2,k:'ear|up.pl.l ear|W.n.c up|ear.pr.r W|ear.n.c ro.kl.l ro.kr.r wv.b.d hv.w.u'},
 id4:{c:'idol',n:['Spring Line','สปริงไลน์'],b:16,h:.12,bo:3.6,sw:2.4,k:'low|T.pl.sl T|low.cr.sl low|T.pl.sl W.b.d T|low.pr.sr low|T.cl.sr T|low.pr.sr W.b.d fa.wl.tl fa.wr.tr hip|cat.kr.r cat|hip.kl.l he.b.d he.w.u v.fl.l v.fr.r'}};
CRG_L.q=CRG_L.n;
function dncPrep(D){if(D.P)return D.P;const T=D.k.split(' ');if(T.length!=D.b)console.error('loop',D.n[0],T.length);const ch=[...Array(20)].map(()=>[]);
 T.forEach(t=>{const[a,l,b]=t.split('.'),[x,y]=a.includes('|')?a.split('|'):[a,a],A=CRG_A[x]||CRG_A.dn,C=CRG_A[y]||CRG_A.dn,L=CRG_L[l]||CRG_L.n,B=CRG_B[b]||CRG_B.c;if(!CRG_A[x]||!CRG_A[y]||!CRG_L[l]||!CRG_B[b])console.error('dance word',t);
  [-A[0],-A[1],A[2]||1,C[0],C[1],C[2]||1,-L[0],-L[1],L[2],L[3],L[4],L[5],...B].forEach((v,i)=>ch[i].push(v))});
 // forearms take the short way round; a full turn goes on turning, so the last beat flows into the first
 const un=(L,lim)=>{const o=[L[0]];for(let i=1;i<L.length;i++){let v=L[i];while(v-o[i-1]>lim)v-=360;while(v-o[i-1]<-lim)v+=360;o.push(v)}let e=L[0];while(e-o.at(-1)>lim)e-=360;while(e-o.at(-1)<-lim)e+=360;return{v:o,dr:e-L[0]}};
 const P=ch.slice(0,19).map((L,i)=>i==1||i==4||i==17?un(L,i==17?181:180):{v:L,dr:0});return D.P=P}
const dncVal=(c,N,i)=>{const q=Math.floor(i/N);return c.v[i-q*N]+q*c.dr};
const crgHash=(a,b)=>{let h=(a*374761393+b*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
// o: {id, sk 0–1 dance skill, cen center, ph extra delay}. Everything is a function of the beat, so pausing, jumping and restarting stay in step.
function dncPose(k,beat,o={}){const D=DNC_LOOPS[k]||DNC_LOOPS.id1,C=dncPrep(D),N=D.b,id=o.id|0,sk=Math.max(0,Math.min(1,o.sk==null?.7:o.sk)),loose=1-sk,bar=Math.floor(beat/4);
 // less trained members are a little early or late and their movements a little smaller; it changes slowly from bar to bar
 const r=j=>crgHash(id*7+j,bar)*(1-crgSm((beat/4-bar)))+crgHash(id*7+j,bar+1)*crgSm(beat/4-bar),late=(crgHash(id,3)-.5)*.05+loose*((r(1)-.5)*.34+.05),t=beat-late,i=Math.floor(t),u=t-i,h=D.h*(.7+.3*sk),e0=Math.max(0,Math.min(1,u/(1-h))),e=crgSm(e0);
 const amp=(.9+.14*crgHash(id,5))*(.8+.2*sk)*(o.cen?1.06:1),V=C.map((c,n)=>{const a=dncVal(c,N,i-1),b=dncVal(c,N,i);return a+(b-a)*e});
 const pi=Math.PI,bt=Math.abs(Math.sin(pi*(t+.5))),S=Math.sin(pi*t),S2=Math.sin(pi*t/2),bo=D.bo*(.86+.28*crgHash(id,9)),sw=D.sw;
 const P={la:V[0],lb:V[1],lf:V[2],ra:V[3],rb:V[4],rf:V[5],Lt:V[6],Ls:V[7],Ll:V[8],Rt:V[9],Rs:V[10],Rl:V[11],hx:V[12]+S*sw*.55,pr:V[13]+S*sw*.9,tr:V[14]-S*sw*.5,ht:V[15]+S2*2.2,sx:V[16],yaw:V[17],cu:V[18],ss:0,hair:0,sing:0};
 P.la*=amp>1?1:amp;P.ra*=amp>1?1:amp;
 // the arms never stop: they breathe with the beat, and the forearms follow the upper arms a moment later
 const w=2.6+sw*.5;P.la-=S*w;P.ra-=S*w;P.lb-=Math.sin(pi*(t-.18))*w*1.5;P.rb-=Math.sin(pi*(t-.18))*w*1.5;
 // knees give on every beat; the whole body goes down and up with them
 const kn=bt*bo*2.1;P.Lt-=kn;P.Ls+=kn*.85;P.Rt+=kn;P.Rs-=kn*.85;P.tr+=(crgHash(id,11)-.5)*2;
 if(D.hd)P.ht+=Math.sin(pi*(t+.5)*2)*1.2;if(o.cen){const q=Math.sin(pi*beat/8);P.ht+=q*4;P.hx+=q*1.6;P.cu+=1}
 // clothes and hair swing behind the movement
 const d=(n,l)=>{const q=t-l,j=Math.floor(q),f=crgSm(Math.min(1,(q-j)/(1-h)));const a=dncVal(C[n],N,j-1),b=dncVal(C[n],N,j);return a+(b-a)*f};
 P.ss=(d(12,.22)+d(16,.22)-V[12]-V[16])*.9+Math.sin(pi*(t-.3))*sw*.9-S*sw*.55;P.hair=(d(14,.3)+d(15,.3)-V[14]-V[15])*.55-Math.sin(pi*(t-.35))*(1.2+sw*.4);
 P.lift=Math.max(0,Math.sin(2*pi*(t+.25)))*bo*.16;P.sing=(crgHash(id,Math.floor(beat*2))<.62)?1:0;return P}


// ---- pose → triangles: [x, y, u, v] in figure units (x from the middle, y up from the floor); nx for the light -------------------------------------
const CRG_D=Math.PI/180;
function crgMesh(A,P,out){const lf=A.lf||1,T=47*lf,gy=80+2*T+9.4,yaw=P.yaw||0,cy=Math.cos(yaw*CRG_D),bk=cy<0,sx=Math.sign(cy||1)*Math.max(.4,Math.abs(cy)),has=A.has;let n=0;
 const leg=(a,b,l)=>Math.cos(a*CRG_D)*T*l+Math.cos(b*CRG_D)*T,lo=Math.max(leg(P.Lt,P.Ls,P.Ll)+Math.sin(P.pr*CRG_D)*-4.2,leg(P.Rt,P.Rs,P.Rl)+Math.sin(P.pr*CRG_D)*4.2),hy=80+2*T-lo-(P.lift||0),hx=P.hx+P.sx;
 const rot=(x,y,a)=>{const c=Math.cos(a*CRG_D),s=Math.sin(a*CRG_D);return[x*c-y*s,x*s+y*c]};
 // the upper body bends between hips and chest
 const body=(x,y)=>{const dy=y-80;let a=dy<-26?P.tr:dy<0?P.tr*(-dy/26)+P.pr*.6*(1+dy/26):P.pr*.6;const[q,r]=rot(x-50,dy,a);let sk=0;if(dy>4)sk=(dy-4)*.022*(P.ss||0);return[hx+q+sk,hy+r-(dy<-8?P.cu||0:0)*Math.min(1,-(dy+8)/20)]};
 const strip=(col,x0,x1,y0,y1,rows,f,nz)=>{const[u,v,cx,cyy]=CRG_C[col];let p=null;for(let i=0;i<=rows;i++){const y=y0+(y1-y0)*i/rows,a=f(x0,y),b=f(x1,y),t=(v+y-cyy)/CRG_H,q=[a,b,t];if(p){const U0=(u+x0-cx)/CRG_W,U1=(u+x1-cx)/CRG_W,V=(z,uu,tt,k)=>{out.push(z[0]*sx,gy-z[1],uu,tt,k*(nz||1)*Math.sign(sx))};V(p[0],U0,p[2],-1);V(p[1],U1,p[2],1);V(a,U0,t,-1);V(a,U0,t,-1);V(p[1],U1,p[2],1);V(b,U1,t,1);n+=6}p=q}};
 const limb=(col,x0,x1,y0,y1,rows,jx,jy,root,a,b,l1,ln,bl)=>strip(col,x0,x1,y0,y1,rows,(x,y)=>{const k=jy+ln,e=Math.max(0,Math.min(1,(y-(k-bl))/(2*bl))),d1=(y-jy)*(y<jy?1:l1),A1=rot(x-jx,d1,-a),K=rot(0,ln*l1,-a),B1=rot(x-jx,y-k,-b),q=[A1[0]*(1-e)+(K[0]+B1[0])*e,A1[1]*(1-e)+(K[1]+B1[1])*e];return[root[0]+q[0],root[1]+q[1]]},.8);
 const nk=body(50,40),head=(x,y)=>{const[q,r]=rot(x-50,y-40,P.tr+P.ht*.9);return[nk[0]+q,nk[1]+r]},hairF=(x,y)=>{const e=Math.max(0,y-44)/60,[q,r]=rot(x-50,y-40,P.tr*(1-Math.min(1,e)*.7)+P.ht*.9*(1-Math.min(1,e)*.6)+e*(P.hair||0)*2.2);return[nk[0]+q,nk[1]+r]};
 const arms=()=>{const L=body(37.4,49.4),R=body(62.6,49.4);limb('arms',22,49.8,40,104,9,37.4,49.4,L,P.la,P.lb,P.lf,18.6,3.2);limb('arms',50.2,78,40,104,9,62.6,49.4,R,P.ra,P.rb,P.rf,18.6,3.2)};
 const hL=body(45.8,80),hR=body(54.2,80),pl=P.pr*CRG_D;
 if(has.back&&!bk)strip('back',-30,130,-25,190,10,body);if(has.hair&&!bk)strip('hair',-10,110,-25,190,10,hairF);if(P.ab)arms();
 const lg=()=>{const by=Math.min(204,80+2*T+22);limb('legs',20,50,70,by,12,45.8,80,hL,P.Lt,P.Ls,P.Ll,T,6);limb('legs',50,80,70,by,12,54.2,80,hR,P.Rt,P.Rs,P.Rl,T,6);if(A.pants)strip('legs',30,70,67,90,3,body)};
 lg();if(has.torso)strip('torso',-10,110,-25,190,14,body);
 if(bk){if(has.back)strip('back',-30,130,-25,190,10,body);if(!P.ab)arms();strip('hb',-10,110,-30,62,3,head);if(has.hair)strip('hair',-10,110,-25,190,10,hairF)}
 else{strip(P.sing?'h2':'h1',-10,110,-30,75,2,head);if(!P.ab)arms();if(has.over)strip('over',-10,110,10,115,5,body)}
 return n}
