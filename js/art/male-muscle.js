// =====================================================================================
//  Male physique — 20 body & muscle types (after the reference sheet), added to the existing body types
//  ap.bt 0–4 = the five earlier body types (unchanged), 5–24 = the types below. Each one changes the outline
//  (shoulders, chest, waist, hips, arms, neck) that all clothes are cut to, and draws collarbones, chest, abs,
//  sides and V-line on the skin wherever an outfit leaves it open. Under a plain fitted top the chest only
//  shows as a faint fold. Female base and old saves draw exactly as before.
// =====================================================================================
// [English, Thai, shoulders, waist, hips, legs, arms, neck, {c chest, ab abs, ob sides, v V-line, ch chest width added, bi arm swell, tw turned}]
const MM_L=[
 ['Lean / Slim','ผอมเพรียว',1.2,.98,1.03,.94,.1,2.9,{c:1}],
 ['Light Muscle','กล้ามเนื้อบาง ๆ',1.23,.99,1.04,.96,.3,3,{c:2,v:1}],
 ['Toned','กระชับ',1.26,.99,1.04,.98,.5,3.05,{c:2.4,ab:1,v:1}],
 ['Fit','ฟิต',1.29,1,1.05,1,.65,3.1,{c:2.8,ab:2,v:1,bi:.2}],
 ['Athletic build','ทรงนักกีฬา',1.32,1,1.05,1.03,.8,3.2,{c:3.2,ab:3,ob:1,v:1,bi:.4}],
 ['Broad Shoulders','ไหล่กว้าง (มีกล้าม)',1.44,1.02,1.06,1.02,.8,3.3,{c:2.4,v:.6,bi:.2}],
 ['Chiseled','คมชัด',1.32,1,1.05,1,.7,3.2,{c:3.2,ab:3,ob:1.6,v:1,bi:.4}],
 ['Muscular','มีกล้าม',1.38,1.03,1.07,1.05,1.1,3.4,{c:3.6,ab:3,ob:1.6,v:1,ch:.03,bi:.7}],
 ['Strong','แข็งแรง',1.42,1.06,1.09,1.08,1.35,3.6,{c:4,ab:3,ob:2,v:1,ch:.05,bi:.9}],
 ['Very Muscular','กล้ามแน่นมาก',1.49,1.06,1.09,1.12,1.7,3.9,{c:4.4,ab:4,ob:2.6,v:1.4,ch:.07,bi:1.3}],
 ['Lean + Abs','ผอม + ซิกซ์แพ็ก',1.24,.98,1.03,.97,.35,3,{c:2.4,ab:3,v:1.2}],
 ['Lean + Obliques','ผอม + กล้ามข้างลำตัว',1.25,.98,1.03,.97,.4,3,{c:2.6,ab:1.6,ob:2.4,v:1.8}],
 ['Ripped','กล้ามลีนคมชัด',1.33,.97,1.03,1,.85,3.2,{c:3.8,ab:4,ob:3,v:1.6,bi:.7}],
 ['Slim Muscular','เพรียวมีกล้าม',1.29,.98,1.03,.98,.65,3.1,{c:3,ab:1.8,ob:1.8,v:1.6,bi:.3}],
 ['Big Chest','อกใหญ่',1.4,1.03,1.07,1.03,1,3.4,{c:4.6,ab:.8,v:.8,ch:.09,bi:.5,big:1}],
 ['Soft Muscle','กล้ามนุ่ม',1.33,1.08,1.1,1.05,1,3.3,{c:2.6,ab:.6,ob:.6,v:.4,soft:1}],
 ['Bulk Up','ตัวหนา',1.46,1.14,1.15,1.12,1.7,3.8,{c:4,ab:1.2,ob:1.2,v:.6,ch:.08,bi:1.2}],
 ['Boxer Body','นักมวย',1.37,1.01,1.05,1.02,1.15,3.4,{c:3.2,ab:2,ob:3,v:1.4,ch:.02,bi:.9}],
 ['V-Line','วีไลน์',1.4,.95,1,.99,.8,3.2,{c:3,ab:2,ob:1.6,v:2.8,bi:.4}],
 ['Side View','มุมเฉียง',1.17,.97,1.02,.99,.7,3.1,{c:3,ab:2,ob:2.4,v:1.2,bi:.4,tw:1}]];
const MM0=MB_K.length,mmOf=bt=>bt>=MM0&&MM_L[bt-MM0]?MM_L[bt-MM0][8]:null;
MM_L.forEach(([n,th,sh,wa,hp,lg,ar,nk,o])=>{MB_N.push([n,th]);MB_K.push([sh,wa,hp,lg,ar,nk]);const ch=o.ch||0,
 k=y=>{const b=y<=50?sh:y<=67?sh+(wa+.09-sh)*Math.pow((y-50)/17,1.45):y<=77?wa+.09+(hp-wa-.09)*(y-67)/10:hp;return b+ch*Math.max(0,1-Math.abs(y-55.4)/5.5)};
 MB_T.push(symShape(ML_TORSO_L.map(([x,y])=>[50+(x-50)*k(y),y])))});
mbBt=a=>{const v=a&&a.bt;return v>=0&&v<MB_K.length?v|0:2};
// arms with a shoulder cap, upper-arm and forearm swell
{const f=mlWith;mlWith=function(on,fn){const o=on&&mmOf(ML_BT);if(!o||!o.bi)return f.apply(this,arguments);return f.call(this,on,()=>{const a0=armProf,g=(t,c,w)=>Math.exp(-((t-c)*(t-c))/(w*w));armProf=t=>a0(t)+o.bi*(.55*g(t,.06,.1)+.95*g(t,.28,.13)+.55*g(t,.62,.1)-.25*g(t,.47,.05));try{return fn()}finally{armProf=a0}})}}
// ---- the muscle drawing (figure frame) -----------------------------------------------------------------------------------------------
function mmBody(o,sk){const w=y=>k2Hw(y),l=mixc(sk[2],'#7a4650',.22),sh=mixc(sk[1],sk[2],.16),cx=o.tw?45.4:50,X=(k,y,f)=>{const hw=w(y);return o.tw?(k>0?cx-(cx-(50-hw))*f:cx+((50+hw)-cx)*f):50-k*hw*f},A=v=>Q(Math.min(1,Math.max(0,v)));
 let s='';const S=(d,wd,op)=>op>0?k2S(d,l,wd,`opacity="${A(op)}"`):'',F=(d,op)=>op>0?`<path d="${d}" fill="${sh}" opacity="${A(op)}"/>`:'';
 const c=o.c||0,ab=o.ab||0,ob=o.ob||0,v=o.v||0,by=o.big?58.9:58.2,P=(k,y,f)=>`${Q(X(k,y,f))} ${Q(y)}`;
 // collarbones
 s+=[1,-1].map(k=>S(`M${P(k,47.9,.1)}Q${P(k,47.1,.34)} ${P(k,47.4,.66)}`,.26,.7)).join('')+S(`M${Q(cx-.9)} 48Q${Q(cx)} 49.200 ${Q(cx+.9)} 48`,.22,.6);
 // chest: soft shade under the muscle, lower edge, centre line
 [1,-1].forEach(k=>{const e=c/4.6,lo=by+(o.big?.5:0);s+=F(`M${P(k,55.2,.93)}Q${P(k,lo+.6,.78)} ${P(k,lo+.1,.42)}Q${P(k,lo-.2,.14)} ${P(k,by-1.9,.03)}Q${P(k,by+.4,.2)} ${P(k,by+1.5,.46)}Q${P(k,by+1.7,.8)} ${P(k,55.2,.93)}Z`,.22+e*.55);
  s+=S(`M${P(k,54.6,.97)}Q${P(k,lo+.2,.84)} ${P(k,lo+.1,.46)}`+(c>=2?`Q${P(k,lo-.1,.16)} ${P(k,by-2,.03)}`:''),o.soft?.26:.24+e*.16,.35+e*.6);if(c>=3)s+=S(`M${P(k,50.8,.86)}Q${P(k,52.6,.92)} ${P(k,54.6,.95)}`,.24,.3+e*.25)});
 if(c>=2)s+=S(`M${Q(cx)} ${Q(54.6-c*.55)}V${Q(by-1.4)}`,.24,.2+c*.13);
 // abdomen
 s+=S(`M${Q(cx)} 68V69.300`,.4,.95);
 if(ab>0){const e=Math.min(1,ab/4);s+=S(`M${Q(cx)} 60.300V66.600`,.24,.25+e*.6);const R=[[60.4,62.6,.44],[63,65.2,.42],[65.6,67.8,.38]];
  [1,-1].forEach(k=>{s+=S(`M${P(k,59.6,.42)}Q${P(k,63.5,.52)} ${P(k,68.6,.36)}`,.24,ab<1?0:.2+e*.45);if(ab>=1.5)R.forEach(([a,b,f],i)=>{if(ab<3&&i==2)return;s+=F(`M${P(k,b-.5,.05)}Q${P(k,b+.5,f*.6)} ${P(k,b-.9,f)}Q${P(k,b+.1,f*.6)} ${P(k,b-.9,.05)}Z`,.35+e*.5)+S(`M${P(k,b-.2,.05)}Q${P(k,b+.4,f*.6)} ${P(k,b-1,f)}`,.26,.3+e*.6)+(i==0?S(`M${P(k,a+.3,.08)}Q${P(k,a-.5,f*.6)} ${P(k,a+.9,f)}`,.22,.2+e*.5):'')})})}
 // sides: serratus steps and obliques
 if(ob>0){const e=Math.min(1,ob/3);[1,-1].forEach(k=>{for(let i=0;i<(ob>=2?3:2);i++){const y=59.6+i*1.7;s+=S(`M${P(k,y,.93-i*.02)}Q${P(k,y+.9,.8)} ${P(k,y+.7,.64)}`,.26,.25+e*.6)}s+=F(`M${P(k,60,.98)}Q${P(k,65,.7)} ${P(k,69.500,.86)}L${P(k,66,.98)}Z`,.2+e*.4);if(ob>=1.5)s+=S(`M${P(k,64.4,.72)}Q${P(k,67,.62)} ${P(k,69.4,.7)}`,.22,.2+e*.45)})}
 // V-line at the hips
 if(v>0){const e=Math.min(1,v/2.8);[1,-1].forEach(k=>{s+=S(`M${P(k,68.8,.92)}Q${P(k,71,.72)} ${P(k,75.6,.4)}`,.24+e*.14,.28+e*.65);if(v>=1.5)s+=F(`M${P(k,68.8,.92)}Q${P(k,71,.72)} ${P(k,75.6,.4)}Q${P(k,71,.56)} ${P(k,68.8,.92)}Z`,.3+e*.4)})}
 // turned a little: the far side is in shade
 if(o.tw)s+=F(`M${P(-1,52,.98)}Q${P(-1,60,.7)} ${P(-1,74,.8)}L${P(-1,74,1)}L${P(-1,60,1)}Z`,.6);
 return s}
{const f=bodyParts;bodyParts=function(m,a,pose,id,D,sk){const B=f.apply(this,arguments);try{const o=mlIs(a)&&(mmOf(ML_BT)||(a.cd&&a.cd.top&&a.cd.top.t=='mmnone'&&MM_18?{c:ML_BT>2?1.6:1}:null));if(o){const i=B.torso.indexOf('/>')+2,cid=id+'mmc';
  // faint chest fold on simple fitted tops
  let fold='';const T=a.cd&&a.cd.top;if(T&&MM_FIT.has(T.t)&&o.c>=3&&k2Dark(T.c1)==false){const e=(o.c-2)/2.6,l=k2D(T.c1,.3);fold=[1,-1].map(k=>k2S(`M${Q(50-k*k2Hw(55)*.86)} 55.600Q${Q(50-k*k2Hw(58)*.62)} 59.200 ${Q(50-k*1.4)} 57.400`,l,.34,`opacity="${Q(.3+e*.4)}"`)).join('')}
  const skin=B.torso.slice(0,i),rest=B.torso.slice(i),top=B.O&&B.O.top||'';
  B.torso=skin+`<clipPath id="${cid}"><path d="${torsoD}"/></clipPath><g clip-path="url(#${cid})">${mmBody(o,sk)}</g>`+(fold&&top&&rest.includes(top)?rest.replace(top,()=>top+fold):rest)}}catch(e){console.error(e)}return B}}
const MM_FIT=new Set(['tee','plaintee','s5tee','s5teein','sleeveless','tank','tanktop','ptee','ctee','crop','camisole']);
// ---- picture for the picker: neck to waist, no face --------------------------------------------------------------------------------------
const mmShoulder=(k,sk)=>{const x=v=>Q(50-k*(50-SHL[0]+v));return`<path d="M${x(2.500)} 52.300Q${x(2.200)} 49.300 ${x(-1)} 48.400Q${x(-4.500)} 47.600 ${x(-7.500)} 47.600L${x(-6.500)} 53Q${x(-3.900)} 54.200 ${x(-3.300)} 52.600Z" fill="${sk[0]}"/>`};
function mmCard(bt,a,D,s=92){const sk=apSkinC(a,D),b0=ML_BT;ML_BT=bt;try{return mlWith(true,()=>{const O={sleeve:'none'},K=MB_K[bt],o=mmOf(bt)||{c:bt==3||bt==4?1.4:1},l=sk[2],tw=!!o.tw,arm=armBuild(SHL,-4,-2,sk,O).s,arr=armBuild(SHR,4,2,sk,O).s,id='mc'+bt+'_'+(++PTC[0]);
  return`<svg viewBox="26 35.500 48 41" width="${s}" xmlns="http://www.w3.org/2000/svg"><clipPath id="${id}"><path d="${torsoD}"/></clipPath><g${tw?' transform="translate(50 0) scale(.9 1) translate(-50 0)"':''}><path d="M${50-K[5]} 34L${50+K[5]} 34L${50+K[5]+1.2} 46.500L${50-K[5]-1.2} 46.500Z" fill="${sk[0]}" stroke="${l}" stroke-width=".3"/><path d="${torsoD}" fill="${sk[0]}" stroke="${l}" stroke-width=".34"/><path d="M${50-K[5]-.7} 45.200L${50+K[5]+.7} 45.200L${50+K[5]+1.400} 47.200Q50 48.600 ${50-K[5]-1.4} 47.200Z" fill="${sk[0]}"/><path d="M${50-K[5]+.2} 35L${50+K[5]-.2} 35L${50+K[5]-.2} 38Q50 42 ${50-K[5]+.2} 38Z" fill="${sk[1]}"/><g clip-path="url(#${id})">${mmBody(o,[sk[0],mixc(sk[1],sk[2],.3),mixc(sk[2],'#5a2f38',.4)])}<path d="M20 73.200H80V84H20Z" fill="#4a4763"/><path d="M20 73.200H80M20 75.800H80" stroke="#2f2c45" stroke-width=".35"/></g>${arm}${arr}${mmShoulder(1,sk)+mmShoulder(-1,sk)}</g></svg>`})}finally{ML_BT=b0}}
try{Object.assign(I18N_TH,Object.fromEntries(MM_L.map(x=>[x[0],x[1]])))}catch(e){}
// ---- a shirt worn open, so the muscles can be seen in the game. Only on the male base of members aged 18 or over;
//      everybody else wears a plain tank top (second colour) under the same shirt ------------------------------------------------
let MM_18=false;
{const f=bodyParts;bodyParts=function(m,a){const b=MM_18;MM_18=!!(m&&mlIs(a)&&(+m.age||0)>=18);try{return f.apply(this,arguments)}finally{MM_18=b}}}
k2Top('mmopen','Shirt worn open (tank top under 18)','blouse','#2a2c40','#f8f7fb','#cfd4dc',{},(T,f,l,h,sk)=>{const half=(T.v|0)==1,y1=half?63:h+1,on=MM_18,w=y=>half?Math.max(.2,6.6*(1-Math.pow(Math.max(0,(y-46)/(y1-46)),1.6))):5.6+Math.sin(Math.min(1,(y-45)/26)*Math.PI)*1.5,ys=[44,48,52,56,60,63,67,71,y1].filter((y,i,A)=>y<=y1&&A.indexOf(y)==i),
  L=ys.map(y=>`${Q(50-w(y))} ${y}`),R=ys.slice().reverse().map(y=>`${Q(50+w(y))} ${y}`),d=`M${L.join('L')}L${R.join('L')}Z`,o=mmOf(ML_BT)||{c:1.4},hi=k2D(T.c1,k2Dark(T.c1)?.5:.2);
  return`<path d="M40 44H60V${h+1}H40Z" fill="${f}"/><path d="${d}" fill="${on?sk[0]:T.c2}"/>`+(on?`<clipPath id="§mmo"><path d="${d}"/></clipPath><g clip-path="url(#§mmo)">${mmBody(o,sk)}</g>`:k2S(`M${Q(50-w(50))} 49Q50 54 ${Q(50+w(50))} 49`,k2D(T.c2,.2),.4))
   +[1,-1].map(k=>{const e=ys.map(y=>`${Q(50-k*w(y))} ${y}`).join('L'),e2=ys.map(y=>`${Q(50-k*(w(y)+1.7))} ${y}`).join('L');return k2S('M'+e,l,.5)+k2S('M'+e2,hi,.35)+(half?'':[53,58,63,68].map(y=>k==1?`<circle cx="${Q(50-w(y)-.85)}" cy="${y}" r=".42" fill="${T.c3}"/>`:k2S(`M${Q(50+w(y)+.85)} ${y-.4}v.9`,hi,.35)).join(''))+k2S(`M${Q(50-k*(w(56)+4))} 55Q${Q(50-k*(w(60)+3))} 61 ${Q(50-k*(w(66)+4))} 67`,hi,.4,'opacity=".6"')}).join('')+(half?[65.5,69].map(y=>`<circle cx="50" cy="${y}" r=".45" fill="${T.c3}"/>`).join('')+k2S(`M50 63V${h}`,l,.35):'')},null,['Open to the waist','Half open']);
try{Object.assign(I18N_TH,{'Shirt worn open (tank top under 18)':'เชิ้ตเปิดหน้าโชว์กล้าม (ต่ำกว่า 18 มีเสื้อกล้าม)','Open to the waist':'เปิดถึงเอว','Half open':'เปิดครึ่งอก'})}catch(e){}
