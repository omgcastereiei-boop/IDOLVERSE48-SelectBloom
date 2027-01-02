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
 const lf=H.D&&H.D.lf||1;const long=/class="s6pt"/.test(B.torso+B.legs)?0:O.hemY||0;return{hem:long,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${CRG_W} ${CRG_H}" width="${CRG_W}" height="${CRG_H}"><defs>${H.defs}${(K2.H||{}).defs||''}${cl}</defs>${bd}${s}</svg>`.split('§').join('rg'),lf,pants,has:Object.fromEntries(Object.keys(C).map(k=>[k,!!C[k]])),sk:H.sk&&H.sk[0]}}

// ---- the dance library ----------------------------------------------------------------------------------------------
// one arm: [upper arm, forearm, length of the upper arm] degrees from hanging, outward = plus. The left arm is the mirror image.
const CRG_A={dn:[9,3],sk:[27,16],hip:[54,-42],bl:[20,-14],ch:[24,-108],hh:[28,-122],cl:[26,-146],chi:[28,-157],ci:[40,-165],fa:[50,-170],cat:[40,170],he:[146,-148],ear:[70,-172],wv:[96,164],w:[58,152],W:[78,168],up:[164,174],hv:[150,166],v:[136,148],ul:[146,154],ui:[186,196],T:[84,84],low:[46,52],re:[64,74],pt:[108,112],ps:[58,62],in:[10,-40],sw:[30,64],ro:[34,-100],s1:[36,112],fo:[40,-40,.8],cr:[14,-84],cx:[-4,-60],el:[74,-98],lk:[62,-118],hb:[122,-156],lo:[20,10],sb:[26,26],mi:[34,-140],hd:[112,-170]};
// both legs: [left thigh, left shin, lengths of both, right thigh, right shin, lengths of both]; outward = plus. Seen from the front a knee that bends comes
// towards the audience, so it gets shorter and never points outward: knees stay together and the feet under the body, and skirts keep their shape
const CRG_L={n:[1.5,1.5,1,1,1.5,1.5,1,1],b:[-.5,4,.94,.98,-.5,4,.94,.98],w:[6,5,1,1,6,5,1,1],sq:[1,6,.86,.96,1,6,.86,.96],ds:[5,9,.8,.94,5,9,.8,.94],kl:[1,-1,.66,.86,1,1,1,1],kr:[1,1,1,1,1,-1,.66,.86],
 pl:[10,13,1,1,0,2,.97,1],pr:[0,2,.97,1,10,13,1,1],wl:[3,2,1,1,-5,8,.95,.98],wr:[-5,8,.95,.98,3,2,1,1],fl:[13,18,1,.97,0,1,1,1],fr:[0,1,1,1,13,18,1,.97],cl:[-5,-4,1,1,3,1,.98,1],cr:[3,1,.98,1,-5,-4,1,1],xl:[8,7,1,1,-2,6,.95,.98],xr:[-2,6,.95,.98,8,7,1,1],il:[-6,10,.95,.97,1,1,1,1],ir:[1,1,1,1,-6,10,.95,.97],hl:[0,4,.97,.56,1,0,1,1],hr:[1,0,1,1,0,4,.97,.56]};
// body: [hips to the side, hips tilt, torso lean, head tilt, step to the side, turn in degrees, chest up]
const CRG_B={c:[0,0,0,0,0,0,0],l:[-2.5,1.5,-3,-5,0,0,0],r:[2.5,-1.5,3,5,0,0,0],L:[-4,2.5,-5,-8,0,0,0],R:[4,-2.5,5,8,0,0,0],sl:[-2,1.5,-2,-5,-11,0,0],sr:[2,-1.5,2,5,11,0,0],tl:[-1,1,-4,-10,0,0,0],tr:[1,-1,4,10,0,0,0],d:[0,0,0,0,0,0,-2],u:[0,0,0,0,0,0,2],yl:[-2,1.5,-3,-5,0,-16,0],yr:[2,-1.5,3,5,0,16,0],hl:[-4,3,2,-3,0,0,0],hr:[4,-3,-2,3,0,0,0]};
const DNC_CAT={cute:['Cute','น่ารัก'],cool:['Cool','เท่'],ener:['Energetic','มีพลัง'],eleg:['Elegant','สง่างาม'],sexy:['Stylish & confident','เซ็กซี่มั่นใจ'],idol:['Idol Standard','ไอดอลมาตรฐาน']};
// h: how long a position is held (0 = flowing) · bo: bounce · sw: sway of hips and shoulders · hd: head on the beat
const DNC_LOOPS={
 cu1:{c:'cute',n:['Ribbon Step','สเต็ปริบบิ้น'],b:16,h:0.2,bo:2.2,sw:1,k:'ci|bl.wl.l bl|ci.wr.r ci.b.tl ci.n.tr fa|hip.pl.sl fa|hip.n.sl hip|fa.pr.sr hip|fa.n.sr hh.b.c re.n.u hh.b.c re.n.u cl.wl.l cl.wr.r chi.b.d chi.n.tl'},
 cu2:{c:'cute',n:['Kitty Hop','แมวเหมียวกระโดด'],b:16,h:0.24,bo:2.6,sw:0.9,k:'cat|hip.hl.l cat|hip.n.l hip|cat.hr.r hip|cat.n.r cat.wl.tl cat.wr.tr cat.b.d cat.n.u sk.pl.sl sk.n.sl sk.pr.sr sk.n.sr cat|ch.wl.l ch|cat.wr.r he.b.d he.n.u'},
 cu3:{c:'cute',n:['Heart Parade','พาเหรดหัวใจ'],b:8,h:0.2,bo:2.2,sw:1.1,k:'hh.b.c hh.n.u re|hh.wl.l hh|re.wr.r he.b.d he.n.tl he.n.tr hh.b.d'},
 co1:{c:'cool',n:['Night Runner','ไนต์รันเนอร์'],b:16,h:0.44,bo:1.4,sw:0.9,k:'pt|hip.xl.l pt|hip.w.l hip|pt.xr.r hip|pt.w.r cr.b.d ps.w.u cr.b.d ps.w.u hip|hd.wl.tl hip|hd.w.c hd|hip.wr.tr hd|hip.w.c re|ch.pl.sl ch.n.c ch|re.pr.sr ch.n.c'},
 co2:{c:'cool',n:['Blade Line','เบลดไลน์'],b:16,h:0.48,bo:1.1,sw:0.7,k:'up|dn.w.u ch|dn.b.d dn|up.w.u dn|ch.b.d T|ch.pl.l T|ch.n.l ch|T.pr.r ch|T.n.r lk.w.c low.w.u lk.w.c low.w.u hip.wl.l hip.wr.r cr.b.d hip.w.u'},
 co3:{c:'cool',n:['Street Groove','สตรีทกรูฟ'],b:8,h:0.3,bo:2.4,sw:1.5,k:'sw|in.wl.l in|sw.wr.r sw|in.wl.l in|sw.wr.r ro.b.d ps.w.u ro.b.d hip.w.u'},
 en1:{c:'ener',n:['Jump Start','จัมป์สตาร์ต'],b:16,h:0.18,bo:3,sw:1.1,k:'up|hip.hl.l hip.n.c hip|up.hr.r hip.n.c ro.kl.l ro.kr.r ro.kl.l ro.kr.r cl.b.d hv.w.u cl.b.d hv.w.u ul|ui.pl.l ul|ui.n.l ui|ul.pr.r ui|ul.n.r'},
 en2:{c:'ener',n:['Running Star','วิ่งสู่ดาว'],b:8,h:0.12,bo:2.8,sw:1.2,k:'sw|in.kl.l in|sw.kr.r sw|in.kl.l in|sw.kr.r pt|hip.pl.sl W.b.d hip|pt.pr.sr W.b.d'},
 en3:{c:'ener',n:['Festival Shout','เฟสติวัลเชาต์'],b:16,h:0.22,bo:3,sw:1,k:'up|hip.w.l W|hip.b.l up|hip.w.l W|hip.b.l hip|up.w.r hip|W.b.r hip|up.w.r hip|W.b.r ul|ui.wl.l ui|ul.wr.r ul|ui.wl.l ui|ul.wr.r cl.b.d cl.n.c cl.b.d hv.w.u'},
 el1:{c:'eleg',n:['Moonlit Waltz','วอลตซ์ใต้แสงจันทร์'],b:16,h:0.04,bo:1,sw:1.4,k:'ch.n.c low|ch.pl.l re|ch.pl.l ch.n.c ch|low.pr.r ch|re.pr.r ch.n.c low.b.d v.n.u v.wl.tl v.wr.tr low.b.d sk.cl.l sk.n.c sk.cr.r sk.n.c'},
 el2:{c:'eleg',n:['Silk Breeze','สายลมผ้าไหม'],b:16,h:0.02,bo:0.9,sw:1.6,k:'sk.n.l sk.wl.l sk.n.r sk.wr.r wv|sk.pl.sl low|sk.n.sl sk|wv.pr.sr sk|low.n.sr hh.b.d hh.n.tl re.n.u hh.b.tr up|ch.wl.l ch|up.wr.r v.n.u low.b.d'},
 el3:{c:'eleg',n:['Petal Fall','กลีบดอกไม้โปรย'],b:8,h:0.06,bo:1.2,sw:1.4,k:'hv.n.u v.wl.l low.b.d ch.n.tl hv.n.u v.wr.r low.b.d ch.n.tr'},
 se1:{c:'sexy',n:['Velvet Sway','เวลเวตสเวย์'],b:16,h:0.16,bo:1.2,sw:2.4,k:'hip.xl.hl hip.xr.hr hip|hd.xl.hl hip|hd.n.c hip.xr.hr hip.xl.hl hd|hip.xr.hr hd|hip.n.c ch.wl.tl ch.wr.tr low.w.u low.b.d lk.xl.hl lk.xr.hr hip.b.d hip.w.u'},
 se2:{c:'sexy',n:['Midnight Walk','มิดไนต์วอล์ก'],b:8,h:0.22,bo:1.4,sw:2.2,k:'hip|lo.cl.hl hip|lo.n.c lo|hip.cr.hr lo|hip.n.c ch.b.d ps|hip.xl.l ch.b.d hip|ps.xr.r'},
 se3:{c:'sexy',n:['Slow Burn','สโลว์เบิร์น'],b:16,h:0.1,bo:1,sw:2.6,k:'lo.xl.hl hip.xr.hr lo.xl.hl hip.xr.hr hd|ch.wl.l hd|ch.n.c ch|hd.wr.r ch|hd.n.c low.sq.d low.b.d hip.w.u hip.w.c re|hip.xl.hl re|hip.n.c hip|re.xr.hr hip|re.n.c'},
 id1:{c:'idol',n:['Bloom Standard','บลูมสแตนดาร์ด'],b:16,h:0.22,bo:2.4,sw:1,k:'up|hip.pl.sl W|hip.n.sl hip|up.pr.sr hip|W.n.sr cl.wl.l cl.wr.r hh.b.d re.n.u ul|ui.wl.l ui|ul.wr.r ul|ui.wl.l ui|ul.wr.r ci|hip.hl.tl hip|ci.hr.tr he.b.d hv.n.u'},
 id2:{c:'idol',n:['Theater Classic','เธียเตอร์คลาสสิก'],b:16,h:0.2,bo:2.4,sw:1.1,k:'cl.pl.sl cl.n.sl cl.pr.sr cl.n.sr W.b.d up.n.u W.b.d up.n.u pt|hip.wl.l ch|hip.n.c hip|pt.wr.r hip|ch.n.c sk.hl.l sk.hr.r hh.b.d re.n.u'},
 id3:{c:'idol',n:['Fan Call','แฟนคอล'],b:8,h:0.2,bo:2.6,sw:1,k:'ear|hip.pl.sl ear|hip.n.sl hip|ear.pr.sr hip|ear.n.sr wv|hip.wl.l hip|wv.wr.r wv.b.d hv.n.u'},
 id4:{c:'idol',n:['Spring Line','สปริงไลน์'],b:16,h:0.2,bo:2.3,sw:1.1,k:'low|ch.pl.sl T|ch.n.sl ch|low.pr.sr ch|T.n.sr fa.wl.tl fa.wr.tr fa.b.d fa.n.u ro.hl.l ro.hr.r ro.hl.l ro.hr.r hh.b.d re|hh.n.l hh|re.n.r hv.n.u'}};
function dncPrep(D){if(D.P)return D.P;const T=D.k.split(' ');if(T.length!=D.b)console.error('loop',D.n[0],T.length);const ch=[...Array(21)].map(()=>[]);
 T.forEach(t=>{const[a,l,b]=t.split('.'),[x,y]=a.includes('|')?a.split('|'):[a,a],A=CRG_A[x]||CRG_A.dn,C=CRG_A[y]||CRG_A.dn,L=CRG_L[l]||CRG_L.n,B=CRG_B[b]||CRG_B.c;if(!CRG_A[x]||!CRG_A[y]||!CRG_L[l]||!CRG_B[b])console.error('dance word',t);
  [-A[0],-A[1],A[2]||1,C[0],C[1],C[2]||1,-L[0],-L[1],L[2],L[4],L[5],L[6],...B,L[3],L[7]].forEach((v,i)=>ch[i].push(v))});
 // forearms take the short way round; a full turn goes on turning, so the last beat flows into the first
 const un=(L,lim)=>{const o=[L[0]];for(let i=1;i<L.length;i++){let v=L[i];while(v-o[i-1]>lim)v-=360;while(v-o[i-1]<-lim)v+=360;o.push(v)}let e=L[0];while(e-o.at(-1)>lim)e-=360;while(e-o.at(-1)<-lim)e+=360;return{v:o,dr:e-L[0]}};
 const P=ch.slice(0,21).map((L,i)=>i==1||i==4||i==17?un(L,i==17?181:180):{v:L,dr:0});return D.P=P}
const dncVal=(c,N,i)=>{const q=Math.floor(i/N);return c.v[i-q*N]+q*c.dr};
const crgHash=(a,b)=>{let h=(a*374761393+b*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
// o: {id, sk 0–1 dance skill, cen center, ph extra delay}. Everything is a function of the beat, so pausing, jumping and restarting stay in step.
function dncPose(k,beat,o={}){const D=DNC_LOOPS[k]||DNC_LOOPS.id1,C=dncPrep(D),N=D.b,id=o.id|0,sk=Math.max(0,Math.min(1,o.sk==null?.7:o.sk)),loose=1-sk,bar=Math.floor(beat/4);
 // less trained members are a little early or late and their movements a little smaller; it changes slowly from bar to bar
 const r=j=>crgHash(id*7+j,bar)*(1-crgSm((beat/4-bar)))+crgHash(id*7+j,bar+1)*crgSm(beat/4-bar),late=(crgHash(id,3)-.5)*.05+loose*((r(1)-.5)*.34+.05),t=beat-late,i=Math.floor(t),u=t-i,h=D.h*(.7+.3*sk),e0=Math.max(0,Math.min(1,u/(1-h))),e=crgSm(e0);
 const amp=(.9+.14*crgHash(id,5))*(.8+.2*sk)*(o.cen?1.06:1),V=C.map((c,n)=>{const a=dncVal(c,N,i-1),b=dncVal(c,N,i);return a+(b-a)*e});
 const pi=Math.PI,bt=Math.abs(Math.sin(pi*(t+.5))),S=Math.sin(pi*t),S2=Math.sin(pi*t/2),bo=D.bo*(.86+.28*crgHash(id,9)),sw=D.sw;
 const P={la:V[0],lb:V[1],lf:V[2],ra:V[3],rb:V[4],rf:V[5],Lt:V[6],Ls:V[7],Ll:V[8],Rt:V[9],Rs:V[10],Rl:V[11],hx:V[12]+S*sw*.55,pr:V[13]+S*sw*.9,tr:V[14]-S*sw*.5,ht:V[15]+S2*2.2,sx:V[16],yaw:V[17],cu:V[18],Lm:V[19],Rm:V[20],ss:0,hair:0,sing:0};
 P.la*=amp>1?1:amp;P.ra*=amp>1?1:amp;
 // the arms never stop: they breathe with the beat, and the forearms follow the upper arms a moment later
 const w=1.6+sw*.5;P.la-=S*w;P.ra-=S*w;P.lb-=Math.sin(pi*(t-.18))*w*1.5;P.rb-=Math.sin(pi*(t-.18))*w*1.5;
 // knees give on every beat; the whole body goes down and up with them
 const kn=bt*bo;P.Ll-=kn*.013;P.Rl-=kn*.013;P.Ls-=kn*.5;P.Rs+=kn*.5;P.Lt+=kn*.25;P.Rt-=kn*.25;P.tr+=(crgHash(id,11)-.5)*2;
 if(D.hd)P.ht+=Math.sin(pi*(t+.5)*2)*1.2;if(o.cen){const q=Math.sin(pi*beat/8);P.ht+=q*4;P.hx+=q*1.2;P.cu+=1}
 // clothes and hair swing behind the movement
 const d=(n,l)=>{const q=t-l,j=Math.floor(q),f=crgSm(Math.min(1,(q-j)/(1-h)));const a=dncVal(C[n],N,j-1),b=dncVal(C[n],N,j);return a+(b-a)*f};
 P.ss=(d(12,.22)+d(16,.22)-V[12]-V[16])*.9+Math.sin(pi*(t-.3))*sw*.9-S*sw*.55;P.hair=(d(14,.3)+d(15,.3)-V[14]-V[15])*.55-Math.sin(pi*(t-.35))*(1.2+sw*.4);
 P.lift=Math.max(0,Math.sin(2*pi*(t+.25)))*bo*.16;P.sing=(crgHash(id,Math.floor(beat*2))<.62)?1:0;return P}


// ---- pose → triangles: [x, y, u, v] in figure units (x from the middle, y up from the floor); nx for the light -------------------------------------
const CRG_D=Math.PI/180;
function crgMesh(A,P,out){if(A.hem>98){ // in a long skirt the legs take small steps, so the skirt is never pulled apart
  const q=Math.max(.16,1-(A.hem-98)/52),o=P;P={...P,Lt:o.Lt*q,Ls:o.Ls*q,Rt:o.Rt*q,Rs:o.Rs*q};for(const k of ['Ll','Rl','Lm','Rm'])P[k]=1-(1-(o[k]==null?1:o[k]))*q}
 const lf=A.lf||1,T=47*lf,gy=80+2*T+9.4,yaw=P.yaw||0,cy=Math.cos(yaw*CRG_D),bk=cy<0,sx=Math.sign(cy||1)*Math.max(.4,Math.abs(cy)),has=A.has;let n=0;
 const leg=(a,b,l,m=1)=>Math.cos(a*CRG_D)*T*l+Math.cos(b*CRG_D)*T*m,lo=Math.max(leg(P.Lt,P.Ls,P.Ll,P.Lm)+Math.sin(P.pr*CRG_D)*-4.2,leg(P.Rt,P.Rs,P.Rl,P.Rm)+Math.sin(P.pr*CRG_D)*4.2),hy=80+2*T-lo-(P.lift||0),hx=P.hx+P.sx;
 const rot=(x,y,a)=>{const c=Math.cos(a*CRG_D),s=Math.sin(a*CRG_D);return[x*c-y*s,x*s+y*c]};
 // the upper body bends between hips and chest
 const body=(x,y)=>{const dy=y-80;let a=dy<-26?P.tr:dy<0?P.tr*(-dy/26)+P.pr*.6*(1+dy/26):P.pr*.6;const[q,r]=rot(x-50,dy,a);let sk=0;if(dy>4)sk=(dy-4)*.022*(P.ss||0);return[hx+q+sk,hy+r-(dy<-8?P.cu||0:0)*Math.min(1,-(dy+8)/20)]};
 const strip=(col,x0,x1,y0,y1,rows,f,nz)=>{const[u,v,cx,cyy]=CRG_C[col];let p=null;const Ys=rows.length?rows:null,nr=Ys?Ys.length-1:rows;for(let i=0;i<=nr;i++){const y=Ys?Ys[i]:y0+(y1-y0)*i/rows,a=f(x0,y),b=f(x1,y),t=(v+y-cyy)/CRG_H,q=[a,b,t];if(p){const U0=(u+x0-cx)/CRG_W,U1=(u+x1-cx)/CRG_W,V=(z,uu,tt,k)=>{out.push(z[0]*sx,gy-z[1],uu,tt,k*(nz||1)*Math.sign(sx))};V(p[0],U0,p[2],-1);V(p[1],U1,p[2],1);V(a,U0,t,-1);V(a,U0,t,-1);V(p[1],U1,p[2],1);V(b,U1,t,1);n+=6}p=q}};
 // elbow and knee: the limb turns along a small curve, so its width and the sleeve stay whole in any bend
 const limb=(col,x0,x1,y0,y1,rows,jx,jy,root,a,b,l1,ln,bl,l2=1)=>{const k=jy+ln,R=CRG_D,A0=a*R,dA=(((b-a+540)%360+360)%360-180)*R,L=2*bl,s0=(ln-bl)*l1,Ys=[];for(let i=0;i<=3;i++)Ys.push(y0+(k-bl-y0)*i/3);for(let i=1;i<=8;i++)Ys.push(k-bl+L*i/8);for(let i=1;i<=3;i++)Ys.push(k+bl+(y1-k-bl)*i/3);
  const arc=t=>{const th=A0+dA*t/L;return Math.abs(dA)<1e-3?[Math.sin(A0)*t,Math.cos(A0)*t,th]:[(Math.cos(A0)-Math.cos(th))*L/dA,(Math.sin(th)-Math.sin(A0))*L/dA,th]},E=arc(L);
  strip(col,x0,x1,y0,y1,Ys,(x,y)=>{const o=x-jx;let px,py,th;if(y<=k-bl){const d=(y-jy)*(y<jy?1:l1);px=Math.sin(A0)*d;py=Math.cos(A0)*d;th=A0}else{px=Math.sin(A0)*s0;py=Math.cos(A0)*s0;if(y<k+bl){const q=arc(y-k+bl);px+=q[0];py+=q[1];th=q[2]}else{const d=y-k-bl,m=ln-bl,d2=l2==1?d:Math.min(d,m)*l2+Math.max(0,d-m);th=E[2];px+=E[0]+Math.sin(th)*d2;py+=E[1]+Math.cos(th)*d2}}return[root[0]+px+Math.cos(th)*o,root[1]+py-Math.sin(th)*o]},.8)};
 const nk=body(50,40),head=(x,y)=>{const[q,r]=rot(x-50,y-40,P.tr+P.ht*.9);return[nk[0]+q,nk[1]+r]},hairF=(x,y)=>{const e=Math.max(0,y-44)/60,[q,r]=rot(x-50,y-40,P.tr*(1-Math.min(1,e)*.7)+P.ht*.9*(1-Math.min(1,e)*.6)+e*(P.hair||0)*2.2);return[nk[0]+q,nk[1]+r]};
 const arms=()=>{const L=body(37.4,49.4),R=body(62.6,49.4);limb('arms',22,49.8,40,104,9,37.4,49.4,L,P.la,P.lb,P.lf,18.6,4.4);limb('arms',50.2,78,40,104,9,62.6,49.4,R,P.ra,P.rb,P.rf,18.6,4.4)};
 const hL=body(45.8,80),hR=body(54.2,80),pl=P.pr*CRG_D;
 if(has.back&&!bk)strip('back',-30,130,-25,190,10,body);if(has.hair&&!bk)strip('hair',-10,110,-25,190,10,hairF);if(P.ab)arms();
 const lg=()=>{const by=Math.min(204,80+2*T+22);limb('legs',20,50,70,by,12,45.8,80,hL,P.Lt,P.Ls,P.Ll,T,6,P.Lm);limb('legs',50,80,70,by,12,54.2,80,hR,P.Rt,P.Rs,P.Rl,T,6,P.Rm);if(A.pants)strip('legs',30,70,67,90,3,body)};
 lg();if(has.torso)strip('torso',-10,110,-25,190,14,body);
 if(bk){if(has.back)strip('back',-30,130,-25,190,10,body);if(!P.ab)arms();strip('hb',-10,110,-30,62,3,head);if(has.hair)strip('hair',-10,110,-25,190,10,hairF)}
 else{strip(P.sing?'h2':'h1',-10,110,-30,75,2,head);if(!P.ab)arms();if(has.over)strip('over',-10,110,10,115,5,body)}
 return n}
