// =====================================================================================
//  CD Cover Studio — picture filters, "Replace member"
//  · d.fx = {k: preset, a: strength 0–1, on: 'all'|'bg', br, ct, sa, wm, hu, fd, vg, gr, bl} (every field optional).
//    Colour changes are the standard filter functions (brightness, contrast, saturate, sepia, grayscale, hue-rotate): plain CSS
//    while editing, the same maths as SVG colour matrices in saved pictures, lists and the PNG export.
//    Washes, light leaks, grain, lines … are drawn on top of the cover (or of the background only).
//  · Covers without d.fx are drawn exactly as before.
// =====================================================================================
const CVFX_CATS=[['nat','Natural','ธรรมชาติ'],['film','Film','ฟิล์ม'],['retro','Retro','ย้อนยุค'],['mono','Black & white','ขาวดำ'],['soft','Dreamy','ชวนฝัน'],['mood','Light & mood','แสงและอารมณ์'],['tex','Texture','ลวดลาย']];
// [id, category, English, Thai, [[function, value]…], [[overlay, …]…]]
const CVFX=[
 ['clear','nat','Clear','สดใส',[['br',1.05],['ct',1.08],['sa',1.15]],[]],
 ['vivid','nat','Vivid','สีจัด',[['ct',1.12],['sa',1.5]],[]],
 ['bright','nat','Bright skin','ผิวสว่าง',[['br',1.12],['ct',.96],['sa',1.05]],[['wash','#fff1ea',.08]]],
 ['warm','nat','Warm','อุ่น',[['br',1.03],['sa',1.12]],[['wash','#ff9a3c',.14]]],
 ['cool','nat','Cool','เย็น',[['br',1.03],['sa',1.05]],[['wash','#4f9dff',.14]]],
 ['matte','nat','Matte','แมตต์',[['ct',.86],['sa',.85],['br',1.04]],[]],
 ['film1','film','Film 400','ฟิล์ม 400',[['ct',.93],['sa',.9],['br',1.05]],[['wash','#f6d7a8',.1],['grain',.35]]],
 ['film2','film','Green film','ฟิล์มเขียว',[['ct',1.04],['sa',.85]],[['wash','#4fae8e',.13],['grain',.3]]],
 ['film3','film','Faded film','ฟิล์มซีด',[['ct',.8],['sa',.7],['br',1.1]],[['wash','#f3e4d0',.12],['grain',.25]]],
 ['leak','film','Light leak','แสงรั่ว',[['ct',.95],['br',1.03]],[['leak',1],['grain',.25]]],
 ['insta','film','Instant photo','กล้องโพลารอยด์',[['ct',.9],['sa',.92],['br',1.06]],[['wash','#ffe6b8',.1],['vig','#3a2418',.35],['frame','#fffdf6']]],
 ['dust','film','Dust & scratches','ฝุ่นและรอยขีด',[['sa',.75],['ct',1.05]],[['wash','#e2c79a',.12],['grain',.4],['scratch',1]]],
 ['sepia','retro','Sepia','ซีเปีย',[['se',.85],['ct',.95]],[['vig','#3a2210',.35]]],
 ['showa','retro','Showa','โชวะ',[['se',.35],['sa',1.15],['ct',.92]],[['wash','#ff8a5c',.1],['vig','#4a1f1a',.35],['grain',.25]]],
 ['y2k','retro','Y2K','Y2K',[['ct',1.14],['sa',1.3],['br',1.06]],[['grad','#ff7ad9','#5ad1ff',.2]]],
 ['vhs','retro','VHS tape','เทป VHS',[['ct',1.08],['sa',1.3]],[['grad','#ff3f9e','#2f7bff',.12],['lines',.2]]],
 ['city','retro','City pop','ซิตี้ป็อป',[['ct',1.06],['sa',1.25]],[['grad','#ff6fae','#4b3bd6',.24]]],
 ['bw','mono','Black & white','ขาวดำ',[['gs',1],['ct',1.08]],[]],
 ['noir','mono','Noir','นัวร์',[['gs',1],['ct',1.4],['br',.92]],[['vig','#000000',.6]]],
 ['silver','mono','Silver','ซิลเวอร์',[['gs',1],['ct',.88],['br',1.12]],[['wash','#cfe0f5',.12]]],
 ['pinkm','mono','Pink tone','โทนชมพู',[['gs',1],['br',1.05]],[['wash','#ff5fa2',.36]]],
 ['bluem','mono','Blue tone','โทนน้ำเงิน',[['gs',1],['br',1.05]],[['wash','#2f63e0',.36]]],
 ['purpm','mono','Purple tone','โทนม่วง',[['gs',1],['br',1.05]],[['wash','#8a4fe0',.34]]],
 ['pastel','soft','Pastel','พาสเทล',[['ct',.84],['sa',.9],['br',1.12]],[['wash','#ffe3f2',.16]]],
 ['sakura','soft','Sakura','ซากุระ',[['br',1.06],['sa',1.05]],[['wash','#ff9ec4',.18],['petal','#ffc2da',1]]],
 ['dream','soft','Dream glow','ฝันละมุน',[['ct',.9],['br',1.08]],[['vig','#ffffff',.75],['bokeh','#ffffff',.8]]],
 ['cotton','soft','Cotton candy','สายไหม',[['ct',.92],['br',1.07]],[['grad','#ffb3dc','#a8d8ff',.32]]],
 ['spark','soft','Sparkle','ประกายวิบวับ',[['br',1.05],['sa',1.1]],[['stars','#ffffff',1]]],
 ['gold','mood','Golden hour','แสงทอง',[['sa',1.15],['br',1.03]],[['grad','#ffc14d','#ff6f4f',.24],['rays','#fff2c4',.5]]],
 ['sunset','mood','Sunset','พระอาทิตย์ตก',[['sa',1.15]],[['grad','#ff7b4a','#7a3fae',.32]]],
 ['night','mood','Night','กลางคืน',[['br',.78],['ct',1.1],['sa',.85]],[['wash','#1b2a78',.26],['vig','#050a2a',.5]]],
 ['neon','mood','Neon','นีออน',[['ct',1.2],['sa',1.45],['br',.92]],[['side','#ff2fa0','#19c8ff',.45]]],
 ['stage','mood','Stage light','แสงเวที',[['ct',1.12],['br',.95],['sa',1.15]],[['rays','#ffffff',.6],['vig','#0a0620',.55]]],
 ['sea','mood','Summer sea','ทะเลหน้าร้อน',[['br',1.08],['sa',1.2]],[['grad','#5fd4ff','#ffffff',.2]]],
 ['autumn','mood','Autumn','ใบไม้ร่วง',[['se',.25],['sa',1.2]],[['wash','#d9702a',.13]]],
 ['winter','mood','Winter','ฤดูหนาว',[['sa',.75],['br',1.1]],[['wash','#cfe6ff',.18],['snow','#ffffff',1]]],
 ['half','tex','Halftone','จุดฮาล์ฟโทน',[['ct',1.15],['sa',1.2]],[['dots','#1e1a3a',.2]]],
 ['scan','tex','Scan lines','เส้นสแกน',[['ct',1.06]],[['lines',.28]]],
 ['paper','tex','Paper','กระดาษ',[['ct',.9],['sa',.85]],[['wash','#f2e3c6',.14],['weave','#7a5a34',.16]]],
 ['grainy','tex','Heavy grain','เกรนหยาบ',[['ct',1.06]],[['grain',.9]]]];
const CVFX_AD=[['br','Brightness','ความสว่าง',-50,50],['ct','Contrast','คอนทราสต์',-50,50],['sa','Color intensity','ความสดของสี',-100,100],['wm','Cool / warm','เย็น / อุ่น',-100,100],['hu','Shift colors','เลื่อนเฉดสี',-180,180],['fd','Fade','สีซีด',0,100],['vg','Dark edges','ขอบมืด',0,100],['gr','Grain','เกรน',0,100],['bl','Blur background','เบลอพื้นหลัง',0,100]];
const cvFxDef=k=>CVFX.find(x=>x[0]==k)||null;
// ---- the colour steps: [[function, value]…]
function cvFxOps(F){const O=[];if(!F)return O;const P=cvFxDef(F.k),a=F.a==null?1:+F.a;if(P&&a>0)P[4].forEach(([k,v])=>O.push([k,k=='gs'||k=='se'?v*a:1+(v-1)*a]));
 if(+F.br)O.push(['br',1+F.br/100]);if(+F.ct)O.push(['ct',1+F.ct/100]);if(+F.sa)O.push(['sa',1+F.sa/100]);if(+F.hu)O.push(['hu',+F.hu]);return O}
const CVFX_CSS={br:'brightness',ct:'contrast',sa:'saturate',gs:'grayscale',se:'sepia',hu:'hue-rotate'};
const cvFxCss=F=>cvFxOps(F).map(([k,v])=>`${CVFX_CSS[k]}(${+v.toFixed(3)}${k=='hu'?'deg':''})`).join(' ');
function cvFxMat(k,v){const lum=(a,b,c)=>[a[0],a[1],a[2],0,0,b[0],b[1],b[2],0,0,c[0],c[1],c[2],0,0,0,0,0,1,0];
 if(k=='br'||k=='ct'){const o=k=='ct'?.5-.5*v:0;return[v,0,0,0,o,0,v,0,0,o,0,0,v,0,o,0,0,0,1,0]}
 if(k=='sa'||k=='gs'){const s=k=='gs'?1-Math.min(1,v):v,R=.213,G=.715,B=.072;return lum([R+(1-R)*s,G-G*s,B-B*s],[R-R*s,G+(1-G)*s,B-B*s],[R-R*s,G-G*s,B+(1-B)*s])}
 if(k=='se'){const s=1-Math.min(1,v);return lum([.393+.607*s,.769-.769*s,.189-.189*s],[.349-.349*s,.686+.314*s,.168-.168*s],[.272-.272*s,.534-.534*s,.131+.869*s])}
 const r=v*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return lum([.213+c*.787-s*.213,.715-c*.715-s*.715,.072-c*.072+s*.928],[.213-c*.213+s*.143,.715+c*.285+s*.14,.072-c*.072-s*.283],[.213-c*.213-s*.787,.715-c*.715+s*.715,.072+c*.928+s*.072])}
const cvFxFilter=(id,ops,H,bl)=>`<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="512" height="${H}" color-interpolation-filters="sRGB">${bl?`<feGaussianBlur stdDeviation="${bl}"/>`:''}${ops.map(([k,v])=>`<feColorMatrix type="matrix" values="${cvFxMat(k,v).map(n=>+n.toFixed(4)).join(' ')}"/>`).join('')}</filter>`;
// ---- what is drawn on top
function cvFxLayers(F){const L=[];if(!F)return L;const P=cvFxDef(F.k),a=F.a==null?1:+F.a;if(P&&a>0)P[5].forEach(o=>{const q=o.slice(),i=q.length-1;if(q[0]=='frame')q.push(a);else q[i]=q[i]*a;L.push(q)});
 if(+F.wm)L.push(['wash',F.wm>0?'#ff9a3c':'#3f8dff',Math.abs(F.wm)/100*.32]);if(+F.fd)L.push(['wash','#f3ece4',F.fd/100*.45]);if(+F.gr)L.push(['grain',F.gr/100]);if(+F.vg)L.push(['vig','#0a0616',F.vg/100*.85]);
 return L.sort((x,y)=>(x[0]=='frame')-(y[0]=='frame'))}
const CVFX_SPK='M0-10C.8-2 2-.8 10 0 2 .8 .8 2 0 10-.8 2-2 .8-10 0-2-.8-.8-2 0-10Z';
function cvFxOver(L,H){return L.map(o=>{const u='cx'+(++PTC[0]),[t,c]=o,v=+o[o.length-1],r=mulb(77),R=(a,z)=>a+r()*(z-a),N=x=>+x.toFixed(1),full=(f,op)=>`<rect width="512" height="${H}" fill="${f}" opacity="${+op.toFixed(3)}"/>`;if(!(v>0))return'';
 if(t=='wash')return full(c,v);
 if(t=='grad'||t=='side')return`<defs><linearGradient id="${u}" x1="0" y1="0" x2="${t=='side'?1:.25}" y2="${t=='side'?0:1}"><stop offset="0" stop-color="${c}"/>${t=='side'?`<stop offset=".45" stop-color="${c}" stop-opacity="0"/><stop offset=".55" stop-color="${o[2]}" stop-opacity="0"/>`:''}<stop offset="1" stop-color="${o[2]}"/></linearGradient></defs>`+full(`url(#${u})`,v);
 if(t=='vig')return`<defs><radialGradient id="${u}" cx=".5" cy=".48" r=".74"><stop offset=".5" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}"/></radialGradient></defs>`+full(`url(#${u})`,v);
 if(t=='leak')return`<defs><radialGradient id="${u}a" cx="1" cy=".2" r=".62"><stop offset="0" stop-color="#ffb347" stop-opacity=".85"/><stop offset=".45" stop-color="#ff5b3a" stop-opacity=".42"/><stop offset="1" stop-color="#ff3a6a" stop-opacity="0"/></radialGradient><radialGradient id="${u}b" cx="0" cy=".95" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".6"/><stop offset="1" stop-color="#ff5b8a" stop-opacity="0"/></radialGradient></defs>`+full(`url(#${u}a)`,v)+full(`url(#${u}b)`,v);
 if(t=='rays'){let p='';for(let i=0;i<6;i++){const a=R(-.2,1.15),w=R(.035,.09),q=(k,x)=>`${N(k+x*H*1.15)} ${N(H*1.05)}`;p+=`<path d="M${N(150+i*30)} -10L${q(150+i*30,a-w)}L${q(150+i*30,a+w)}Z" opacity="${N(R(.4,1))}"/>`}return`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><g fill="url(#${u})" opacity="${+v.toFixed(3)}">${p}</g>`}
 if(t=='grain'){let a='',b='';const n=Math.round(1500*H/512);for(let i=0;i<n;i++){const s=`M${N(R(0,512))} ${N(R(0,H))}h1.3v1.3h-1.3Z`;i%2?a+=s:b+=s}return`<path d="${a}" fill="#fff" opacity="${+(v*.5).toFixed(3)}"/><path d="${b}" fill="#000" opacity="${+(v*.42).toFixed(3)}"/>`}
 if(t=='lines'||t=='dots'||t=='weave'){const S0=t=='dots'?7:4,B=t=='lines'?'<rect width="4" height="1.6" fill="#050510"/>':t=='dots'?`<circle cx="3.5" cy="3.5" r="1.9" fill="${c}"/>`:`<path d="M0 0h4M0 2h2" stroke="${c}" stroke-width=".8"/><path d="M1 0v4" stroke="#fff" stroke-width=".7"/>`;return`<defs><pattern id="${u}" width="${S0}" height="${S0}" patternUnits="userSpaceOnUse"${t=='dots'?' patternTransform="rotate(30)"':''}>${B}</pattern></defs>`+full(`url(#${u})`,v)}
 if(t=='scratch'){let p='',d='';for(let i=0;i<9;i++){const x=R(10,502),y=R(-20,H*.6);p+=`M${N(x)} ${N(y)}q${N(R(-3,3))} ${N(R(40,120))} ${N(R(-4,4))} ${N(R(140,300))}`}for(let i=0;i<46;i++){const x=R(0,512),y=R(0,H),q=R(.6,2.2);d+=`M${N(x)} ${N(y)}q${N(q)} ${N(-q)} ${N(q*2)} 0t${N(-q)} ${N(q)}Z`}return`<path d="${p}" fill="none" stroke="#fff" stroke-width=".8" opacity="${+(v*.4).toFixed(3)}"/><path d="${d}" fill="#fff" opacity="${+(v*.65).toFixed(3)}"/>`}
 if(t=='frame'){const w=22,b=Math.round(H*.13);return`<path d="M0 0H512V${H}H0ZM${w} ${w}V${H-b}H${512-w}V${w}Z" fill="${c}" fill-rule="evenodd" opacity="${v>=.5?1:+(v*2).toFixed(2)}"/>`}
 let p='';const n={bokeh:22,stars:34,petal:26,snow:70}[t]|0;
 for(let i=0;i<n;i++){const x=N(R(0,512)),y=N(R(0,H)),op=N(R(.35,.95));p+=t=='bokeh'?`<circle cx="${x}" cy="${y}" r="${N(R(8,34))}" opacity="${N(R(.08,.32))}"/>`:t=='snow'?`<circle cx="${x}" cy="${y}" r="${N(R(1,4.2))}" opacity="${op}"/>`:t=='stars'?`<path d="${CVFX_SPK}" transform="translate(${x} ${y}) scale(${N(R(.3,1.7))})" opacity="${op}"/>`:`<path d="M0-8C5-6 7 0 2 7L0 5L-2 7C-7 0-5-6 0-8Z" transform="translate(${x} ${y}) rotate(${Math.round(R(0,360))}) scale(${N(R(.6,1.5))})" opacity="${op}"/>`}
 return`<g fill="${c}" opacity="${+v.toFixed(3)}">${p}</g>`}).join('')}
// top overlay of a whole cover ('' when the filter only touches the background)
function cvFxTop(d){const F=d&&d.fx;if(!F||F.on=='bg')return'';return cvFxOver(cvFxLayers(F),cvHt(d))}
// pieces coverSvg0 puts around the background (b…c) and around everything (a…z)
function cvFxParts(d,o){const F=d.fx,H=cvHt(d),ops=cvFxOps(F),bg=F.on=='bg',bl=+F.bl?+(F.bl*.16).toFixed(2):0,P={a:'',b:'',c:'',z:''};
 if(!o.nobg&&(bl||(bg&&ops.length))){const u='cf'+(++PTC[0]),k=1+bl*.012;P.b=`<defs>${cvFxFilter(u,bg?ops:[],H,bl)}</defs><g filter="url(#${u})">${bl?`<g transform="translate(256 ${H/2}) scale(${+k.toFixed(3)}) translate(-256 ${-H/2})">`:''}`;P.c=(bl?'</g>':'')+'</g>'}
 if(bg&&!o.nobg)P.c+=cvFxOver(cvFxLayers(F),H);
 // the editor filters the whole picture with CSS (its objects must stay direct children) and has its own overlay element
 if(!bg&&!o.ed){if(ops.length&&!o.fxTop){const u='cf'+(++PTC[0]);P.a=`<defs>${cvFxFilter(u,ops,H,0)}</defs><g filter="url(#${u})">`;P.z='</g>'}if(!o.only||o.fxTop)P.z+=cvFxTop(d)}
 return P}
{const f=coverSvg;coverSvg=function(d,o){const s=f.apply(this,arguments);if(!o||!o.ed||!d||!d.fx||d.fx.on=='bg')return s;const c=cvFxCss(d.fx);return c?s.replace('style="',`style="-webkit-filter:${c};filter:${c};`):s}}
// ---- editing -------------------------------------------------------------------------------------------------------------------------
function cvFxTidy(d){const F=d&&d.fx;if(!F)return;Object.keys(F).forEach(k=>{if(k!='k'&&k!='a'&&k!='on'&&!+F[k])delete F[k]});if(!F.k){delete F.k;delete F.a}if(!Object.keys(F).some(k=>k!='on'))delete d.fx}
function cvFxPick(k){if(!ui.cd)return;snap();const F=ui.cd.fx=ui.cd.fx||{};if(k){if(F.k!=k)F.a=1;F.k=k}else delete F.k;cvFxTidy(ui.cd);render()}
function cvFxOn(v){if(!ui.cd||!ui.cd.fx)return;snap();if(v=='bg')ui.cd.fx.on='bg';else delete ui.cd.fx.on;render()}
function cvFxSet(k,v){const d=ui.cd;if(!d)return;d.fx=d.fx||{};d.fx[k]=v;if(CVX.fxr)return;CVX.fxr=requestAnimationFrame(()=>{CVX.fxr=0;if(view!='cover'||!ui.cd)return;const F=ui.cd.fx||{},s=cvSvgEl(),o=document.getElementById('cvfxo');if(!s)return;
 if(F.on=='bg'||k=='bl')drawCv();else{const c=cvFxCss(F);s.style.webkitFilter=c;s.style.filter=c;if(o&&!/^(br|ct|sa|hu)$/.test(k))o.innerHTML=cvFxTop(ui.cd)}})}
function cvFxEnd(){if(!ui.cd)return;cvFxTidy(ui.cd);render()}
function cvFxClear(){if(!ui.cd||!ui.cd.fx)return;snap();delete ui.cd.fx;render()}
function cvFxAll(){const F=ui.cd&&ui.cd.fx;let n=0;EDS.forEach(e=>{const c=S.cov[e];if(e==ui.ed||!c)return;if(F)c.fx=JSON.parse(JSON.stringify(F));else delete c.fx;n++});toast(n?CVM_T(`The same filter is now on ${n} other cover(s).`,`ใส่ฟิลเตอร์เดียวกันให้ปกอื่นแล้ว ${n} ปก`):CVM_T('The other editions have no cover yet.','เวอร์ชันอื่นยังไม่มีปก'),n?'':'err');render()}
{const f=drawCv;drawCv=function(){const r=f.apply(this,arguments);const o=document.getElementById('cvfxo');if(o&&ui.cd)o.innerHTML=cvFxTop(ui.cd);return r}}
function cvFxPanel(d){const F=d.fx||{},cat=ui.cvFxC||(cvFxDef(F.k)||['','nat'])[1],H=cvHt(d),nm=x=>CV3_T(x[2],x[3]),base={...d,fx:F.bl?{bl:F.bl}:undefined},pic=cvPic(base,{w:96});
 const card=(k,n,fx)=>`<button class="cvfxb ${(F.k||'')==k?'on':''}" onclick="cvFxPick('${k}')"><span class="cvfxt" style="height:${Math.round(96*H/512)}px"><span class="cvfxi" style="${fx?`-webkit-filter:${cvFxCss(fx)};filter:${cvFxCss(fx)}`:''}">${pic}</span>${fx?`<svg viewBox="0 0 512 ${H}" xmlns="http://www.w3.org/2000/svg">${cvFxOver(cvFxLayers(fx),H)}</svg>`:''}</span><small>${esc(n)}</small></button>`;
 const rg=(k,n,a,b,v)=>`<label class="cvrg"><span>${n}<b>${v}</b></span><input type="range" min="${a}" max="${b}" step="1" value="${v}" data-fx="${k}" onpointerdown="snap()" oninput="this.previousElementSibling.lastChild.textContent=this.value;cvFxSet('${k}',${k=='a'?'this.value/100':'+this.value'})" onchange="cvFxEnd()"></label>`;
 return`<div class="cvsec" data-notr><div class="cvchips cvscroll">${CVFX_CATS.map(c=>`<button class="cvchip ${cat==c[0]?'on':''}" onclick="ui.cvFxC='${c[0]}';render()">${CV3_T(c[1],c[2])}</button>`).join('')}</div>
 <div class="cvfxg">${card('',CV3_T('No filter','ไม่ใส่ฟิลเตอร์'),null)}${CVFX.filter(x=>x[1]==cat).map(x=>card(x[0],nm(x),{k:x[0],a:1})).join('')}</div>${F.k?rg('a',CV3_T('Filter strength','ความเข้มของฟิลเตอร์'),0,100,Math.round((F.a==null?1:F.a)*100)):''}
 ${d.fx?`<div class="cvchips"><button class="cvchip ${F.on=='bg'?'':'on'}" onclick="cvFxOn('all')">${CV3_T('Whole cover','ทั้งปก')}</button><button class="cvchip ${F.on=='bg'?'on':''}" onclick="cvFxOn('bg')">${CV3_T('Background only','เฉพาะพื้นหลัง')}</button></div>`:''}</div>
 <div class="cvsec" data-notr><h4>${CV3_T('Adjust','ปรับแต่งเอง')}</h4>${CVFX_AD.map(([k,e,t,a,b])=>rg(k,CV3_T(e,t),a,b,+F[k]||0)).join('')}<div class="cvchips">${d.fx?`<button class="cvchip" onclick="cvFxClear()">${CV3_T('Remove filter and adjustments','ล้างฟิลเตอร์และการปรับทั้งหมด')}</button>`:''}${EDS.length>1?`<button class="cvchip" onclick="cvFxAll()">${CV3_T('Use on the other covers','ใช้กับปกเวอร์ชันอื่นด้วย')}</button>`:''}</div></div>`}
// ---- Replace member: B takes A's layer; pose, face, place, size, angle, flip, crop, prop, transparency, group and lock all stay ----------
function cvSwapDress(l){delete l.cd;delete l.czSrc;const n=mkM(l.mid);['of','oh','ac'].forEach(k=>l[k]=n[k]);inh(l,ui.cd);
 try{if(typeof RCCV!='undefined'&&RCCV){const p=srGet(RCCV.pid),fp=p&&rcS().fps[p.sid],c=fp&&rcCzOf(fp,l.mid,p.tracks?p.tracks.map(t=>t.i):p.sel);if(c)l.cd=c}}catch(e){console.error(e)}}
function cvSwapMem(id,mid){const l=cvL(id),m=get(mid);if(!l||l.t!='m'||!m||l.mid==mid)return;if(!cvPoolIds().includes(mid))return toast(CVM_T('This member cannot be on this cover.','เมมเบอร์คนนี้ขึ้นปกนี้ไม่ได้'),'err');
 const A=l.mid,a=get(A),o=ui.cd.layers.find(x=>x!==l&&x.t=='m'&&x.mid==mid),short=x=>x?x.name.split(' ')[0]:'',put=(x,to,from)=>{const auto=!x.name||x.name==='Member: '+short(from);x.mid=to.id;if(auto)x.name='Member: '+short(to);cvSwapDress(x)};
 snap();put(l,m,a);if(o&&a)put(o,a,m);ui.mod=null;ui.sel=id;ui.cvMulti=null;
 toast(o&&a?CVM_T(`${m.name} and ${a.name} swapped places.`,`สลับที่ ${m.name} กับ ${a.name} แล้ว`):CVM_T(`${m.name} takes the place of ${a?a.name:'the member'}. Pose, expression, position and size are unchanged.`,`${m.name} แทนที่ ${a?a.name:'เมมเบอร์เดิม'} แล้ว ท่าทาง สีหน้า ตำแหน่ง และขนาดเหมือนเดิม`));render()}
function cvSwapOpen(){const l=SEL();if(!l||l.t!='m')return toast(CVM_T('Select a member on the cover first.','เลือกเมมเบอร์บนปกก่อน'),'err');if(ui.cvCrop)cvCropDone(1);
 const PL=cvPool();if(!PL.ok)return toast(PL.msg,'err');const a=get(l.mid),on=new Set(ui.cd.layers.filter(x=>x.t=='m').map(x=>x.mid)),L=cvPoolIds().filter(id=>id!=l.mid).sort((x,y)=>on.has(x)-on.has(y));
 ui.mod={t:'html',h:`<h2 class="ht" data-notr>${CVM_T('Replace','แทนที่')} ${esc(a?a.name:'')}</h2><p class="st" data-notr>${CVM_T('The new member keeps the same pose, expression, position, size, angle and crop. Choosing somebody who is already on the cover swaps the two.','คนใหม่จะได้ท่าทาง สีหน้า ตำแหน่ง ขนาด มุม และการครอปเหมือนเดิมทั้งหมด ถ้าเลือกคนที่อยู่บนปกแล้ว ทั้งสองคนจะสลับที่กัน')}</p>${L.length>8?`<input class="cvswq" data-notr placeholder="${CVM_T('Search name','ค้นหาชื่อ')}" oninput="const q=this.value.toLowerCase();document.querySelectorAll('.cvswg .cvmem').forEach(b=>b.hidden=!b.dataset.n.includes(q))">`:''}
 <div class="cvmems cvswg">${L.map(id=>{const m=get(id);return`<button class="cvmem ${on.has(id)?'on':''}" data-n="${esc(m.name.toLowerCase())}" onclick="cvSwapMem('${l.id}',${id})" style="${cardSt(m)}">${ptc(m,46)}<small data-notr>${esc(m.name.split(' ')[0])}</small><em data-notr>${on.has(id)?CVM_T('On cover','อยู่บนปก'):PL.tag(id)||''}</em></button>`}).join('')||`<p class="st" data-notr>${CVM_T('No other member can be on this cover.','ไม่มีเมมเบอร์คนอื่นที่ขึ้นปกนี้ได้')}</p>`}</div>`};render()}
try{Object.assign(I18N_TH,{'Planning an Album: one new Main Song, new songs and released songs, up to 20 songs per track type.':'กำลังวางแผนอัลบั้ม: เพลงหลักใหม่ 1 เพลง รวมเพลงใหม่และเพลงที่เคยวางจำหน่ายได้สูงสุด 20 เพลงต่อประเภท','Planning a Single.':'กำลังวางแผนซิงเกิล','Filters':'ฟิลเตอร์','Replace':'แทนที่','⇄ Replace member':'⇄ แทนที่เมมเบอร์','To front':'หน้าสุด','To back':'หลังสุด',"Only members of the album's Title Track Senbatsu can be on the cover. They wear the album's confirmed costume.":'เฉพาะสมาชิกเซ็มบัตสึของเพลงไตเติลในอัลบั้มนี้เท่านั้นที่ขึ้นปกได้ และจะสวมชุดที่ยืนยันแล้วของอัลบั้ม','👗 Costume: the confirmed costume of this album (set in Costume Production).':'👗 ชุด: ชุดที่ยืนยันแล้วของอัลบั้มนี้ (ตั้งค่าได้ในหน้าผลิตชุด)'})}catch(e){}
{const s=document.createElement('style');s.textContent='.cvx.cvmob .cvprops.cvfxon{display:none}.cvfxg{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:6px;margin:4px 0 8px}.cvfxb{border:2px solid transparent;background:#fffdf8;border-radius:12px;padding:3px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;color:var(--ink);min-width:0}.cvfxb.on{border-color:#ef6fa8;box-shadow:0 0 0 2px #ffd6e8}.cvfxb small{font:800 11px Quicksand,sans-serif;line-height:1.25;text-align:center}.cvfxt{display:block;position:relative;width:96px;max-width:100%;overflow:hidden;border-radius:8px}.cvfxi{display:block}.cvfxt>svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.cvswq{width:100%;margin:4px 0 8px}.cvswg .cvmem[hidden]{display:none}';document.head.appendChild(s)}
// phones show a member as a picture with an empty margin: measure the drawn figure itself (once per look), so the selection frame,
// the tap area and the first crop frame are as tight as on a computer
const CVFX_BB=new Map();
function cvFigBox(l){const m=get(l.mid);if(!m)return null;const k=JSON.stringify([l.mid,ap(m),l.pose|0,l.ex,l.prop|0,l.ear|0,l.neck|0,l.of,l.oh,l.ac,l.cd||0]);let b=CVFX_BB.get(k);if(b)return b;let g;PT_RAW++;try{g=fig(m,l)}finally{PT_RAW--}
 const h=document.createElement('div');h.style.cssText='position:absolute;left:-9999px;top:0;width:100px;height:200px;visibility:hidden;pointer-events:none';h.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 200" width="100" height="200"><g>${g}</g></svg>`;document.body.appendChild(h);
 try{const q=h.firstChild.firstChild.getBBox();b={x:q.x-50,y:q.y-100,w:q.width,h:q.height}}finally{h.remove()}if(!(b.w>5&&b.h>5))return null;if(CVFX_BB.size>400)CVFX_BB.clear();CVFX_BB.set(k,b);return b}
if(PT_WK){const f=cvMeasure;cvMeasure=function(){const r=f.apply(this,arguments);try{if(ui.cd)ui.cd.layers.forEach(l=>{if(l.t!='m'||l.hide||!CVX.bb[l.id]||PSX[l.pose|0])return;const b=cvFigBox(l);if(b)CVX.bb[l.id]={...b}})}catch(e){console.error(e)}return r}}
