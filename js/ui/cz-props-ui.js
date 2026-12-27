// =====================================================================================
//  Costume Studio — the Props category: one instrument at a time, one mic stand at a time, pose lock in every pose
//  picker, pictures of the pieces, ready-made band looks, Thai names (drawing: js/art/cz-props.js)
// =====================================================================================
const PP_T=(en,th)=>typeof UIP!='undefined'&&UIP.lang=='th'?th:en;
const PP_NM={ppeguitar:['Electric guitar','กีตาร์ไฟฟ้า'],ppaguitar:['Acoustic guitar','กีตาร์โปร่ง'],ppbass:['Electric bass','เบสไฟฟ้า'],ppdrums:['Drum kit','กลองชุด'],ppkeys:['Keyboard','คีย์บอร์ด'],ppstand:['Mic stand (straight)','ขาไมค์ตั้งตรง'],ppboom:['Mic stand (boom arm)','ขาไมค์แขนบูม']};
const ppNm=k=>PP_NM[k]?PP_T(...PP_NM[k]):k;
// ---- category -------------------------------------------------------------------------------------------------------------------
if(!CZT_SEC.some(s=>s[0]=='prop'))CZT_SEC.splice(3,0,['prop','Props']);
if(!CZT.some(u=>u[0]=='u_prop'))CZT.push(['u_prop','Instruments & mic stands','prop',['prop'],[]]);
CZI.guitar='<path d="M20.6 3.4 11.4 12.6M18.6 2.4l3 3"/><path d="M12.8 13.6c-.3 1.2-1.400 1.200-1.300 2.700.2 2.700-2.300 4.900-5 4.700-2.400-.2-3.700-2-3.500-4.200.2-2.500 2.200-4.300 4.800-4.200 1.400 0 1.500-1.100 2.700-1.400z"/><circle cx="7.600" cy="16.400" r="1.300"/>';
CZZ_IC['Props']='guitar';
// a prop has one fixed place: no size, move, rotate or layer order
[...PP_INST,...PP_MIC].forEach(k=>{const D=CZX[k];D.mv=0;D.sc=[1,1];D.rot=0});
{const f=czlKind;czlKind=function(cd,path){return/^prop\./.test(path)?(czlPiece(cd,path)?'limb':null):f.apply(this,arguments)}}
{const f=czxPlaceHtml;czxPlaceHtml=function(D,P){if(!D||D.cat!='prop')return f.apply(this,arguments);const ik=PP_INST.has(P.t);
 return`<p class="st pplock" data-notr>${ik?PP_T('The pose is locked to playing this instrument. Hand mics are not shown.','ล็อกท่าเป็นท่าเล่นเครื่องดนตรีนี้ เปลี่ยนท่าไม่ได้ และจะไม่ถือไมค์ตอนแสดง'):PP_T('The stand always stays in front of the member. Any pose can be used, and hand mics are not shown.','ขาไมค์ตั้งอยู่หน้าเมมเบอร์เสมอ ย้ายไม่ได้ แต่เลือกท่าได้ตามปกติ และจะไม่ถือไมค์ตอนแสดง')}</p>`}}
// one instrument, one mic stand
{const f=cz3Check;cz3Check=function(p,cat,key){const r=f.apply(this,arguments);if(cat!='prop'||!p||r.block)return r;const S=PP_INST.has(key)?PP_INST:PP_MIC;const rm=(r.rm||[]).slice();S.forEach(k=>{if(k!=key&&p.prop&&p.prop[k])rm.push('prop.'+k)});return{...r,rm}}}
{const f=cz3Resolve;cz3Resolve=function(p){const r=f.apply(this,arguments);try{if(r&&r.prop)[PP_INST,PP_MIC].forEach(S=>{let n=0;for(const k in r.prop)if(S.has(k)&&r.prop[k]&&n++)delete r.prop[k]})}catch(e){}return r}}
// pieces with their own fabric (tartan tie, ribbon) start with it
{const f=czItem;czItem=function(cat,t){const E=ui.czE,D=CZX[t],C=CZ_CATS.find(x=>x.k==cat);if(!E||!E.p||!C||!C.multi||!D||D.cat!=cat||!D.pat||!/^pp/.test(t)||czGetSlot(E.p,cat+'.'+t))return f.apply(this,arguments);
 const a=arguments,self=this,r=cz3Quiet(()=>f.apply(self,a)),P=czGetSlot(E.p,cat+'.'+t);if(P)Object.assign(P,{c1:D.col[0],c2:D.col[1],c3:D.col[2],pat:D.pat,pc:D.pc,dc:D.dc,ps:D.ps,pd:D.pd});render();return r}}
// pictures: other pieces are shown without the props; a prop is shown as it is worn
{const f=czThumb;czThumb=function(cat,t){const E=ui.czE;if(!E||!E.p)return f.apply(this,arguments);const old=E.p,D=CZX[t];let p=old;
 if(cat=='prop'){const c=CZX[t].col;p={...old,prop:{[t]:old.prop&&old.prop[t]?{...old.prop[t],hid:0}:czPiece(t,...c)}}}
 else{if(old.prop){p={...old};delete p.prop}if(D&&D.cat==cat&&D.pat&&/^pp/.test(t)&&!czGetSlot(old,cat+'.'+t))p={...p,[cat]:{...(p[cat]||{}),[t]:{...czPiece(t,...D.col),pat:D.pat,pc:D.pc,dc:D.dc,ps:D.ps,pd:D.pd}}}}
 if(p===old)return f.apply(this,arguments);E.p=p;try{const s=f.apply(this,arguments);
  // pictures are drawn later (cz-songs.js): the drawing job keeps this version of the outfit
  const k=(/data-cs="([^"]+)"/.exec(s)||[])[1],J=k&&CS_JOB.get(k);if(J&&J.f&&!J.pp){const g=J.f;J.pp=1;J.f=(c,x)=>{const E2=ui.czE,o=E2.p;E2.p=p;try{return g(c,x)}finally{E2.p=o}}}return s}finally{E.p=old}}}
// text on clothes: the garment must be visible while its text is edited
{const f=czStageSvg;czStageSvg=function(){const E=ui.czE;if(!E||!E.p||!E.p.prop||!ztxOpen())return f.apply(this,arguments);const old=E.p;E.p={...old};delete E.p.prop;try{return f.apply(this,arguments)}finally{E.p=old}}}
// ---- pose lock ----------------------------------------------------------------------------------------------------------------------
const ppLockMsg=k=>PP_T(`Pose locked: ${ppNm(k)} is worn. Take the instrument off to change the pose.`,`ล็อกท่าไว้: ใส่${ppNm(k)}อยู่ ถอดเครื่องดนตรีก่อนจึงจะเปลี่ยนท่าได้`);
{const f=czGridHtml;czGridHtml=function(E){const h=f.apply(this,arguments),k=E&&E.p&&ppLock(E.p);if(!k)return h;
 return h.replace(/<label class="st">Pose <select onchange="ui\.czE\.pose=\+this\.value;render\(\)">[\s\S]*?<\/select><\/label>/,`<label class="st pplk">Pose <select disabled data-notr title="${esc(ppLockMsg(k))}"><option>🔒 ${esc(PP_T('Playing: ','กำลังเล่น')+ppNm(k))}</option></select></label>`)}}
{const f=setPose;setPose=function(i){const l=SEL(),m=l&&get(l.mid),k=l&&l.t=='m'&&ppLock(ppCd(m,l));if(k)return toast(ppLockMsg(k),'err');return f.apply(this,arguments)}}
{const f=cvProps;cvProps=function(){let h=f.apply(this,arguments);try{const l=SEL();if(!l||l.t!='m')return h;const cd=ppCd(get(l.mid),l),k=ppInst(cd),mk=ppMic(cd);if(!k&&!mk)return h;
 if(k&&!ppFree(cd))h=h.replace(/<div class="th cvposes">[\s\S]*?<\/div>/,`<p class="st pplock" data-notr>🔒 ${esc(ppLockMsg(k))}</p>`);
 h=h.replace(/<label class="st">Prop <select[\s\S]*?<\/select><\/label>/,k?'':`<label class="st">Prop <select onchange="chg('prop',+this.value)">${[[0,'None'],[2,'Light stick']].map(([i,n])=>`<option value="${i}" ${l.prop==i?'selected':''}>${n}</option>`).join('')}</select></label>`)}catch(e){console.error(e)}return h}}
// ---- ready-made looks from the stage photos ---------------------------------------------------------------------------------------
const PP_LOOKS=(()=>{const N={t:'none'},W='#ffffff',PK='#f9dfe2',NVY='#1c2036',CR='#a11a26',DK='#8f1b26',L=[];
 const one=(cat,t,c1,c2,c3,o)=>{const D=CZ_PHOTO[cat]&&CZ_PHOTO[cat][t]||{};return{...czPiece(t,c1||D.c1||W,c2||D.c2||W,c3||D.c3||'#f3c35c'),...Object.fromEntries(Object.entries(D).filter(([k])=>!/^c[123]$/.test(k))),...(o||{})}};
 const mul=(k,o)=>{const D=CZX[k];return{...czPiece(k,...D.col),...(D.pat?{pat:D.pat,pc:D.pc,dc:D.dc,ps:D.ps,pd:D.pd}:{}),...(o||{})}};
 const look=(n,th,s)=>L.push([n,th,{top:s.top,sleeve:s.sleeve||{...N},collar:s.collar||one('collar','ppcol'),outer:s.outer||{...N},bottom:s.bottom,over:{...N},shoes:one('shoes','loafers','#1b1a22','#3a3844'),legs:one('legs','knee','#1a1c2c','#1a1c2c'),x:{},a:{},...(s.nck?{nck:s.nck}:{}),...(s.prop?{prop:s.prop}:{})}]);
 const sk=(v,c)=>one('bottom','ppskirt',c,0,0,{v:v|0}),bl=v=>one('outer','ppblazer',0,0,0,{v:v|0}),tie=(v,o)=>({pptie:mul('pptie',{v:v|0,...(o||{})})}),rib=v=>({ppribbon:mul('ppribbon',{v:v|0})});
 const sh=(c)=>one('top','ppplain',c||W),pc=c=>one('collar','ppcol',c||W);
 look('Band blazer · ruffle front','สูทวงดนตรี · ระบายข้างเดียว',{top:sh(),outer:bl(0),bottom:sk(0),nck:tie(1)});
 look('Band blazer · dark tartan panel','สูทวงดนตรี · กระโปรงแบ่งลายเข้ม',{top:sh(PK),collar:pc(PK),outer:bl(2),bottom:sk(1),nck:tie(1)});
 look('Bib shirt & ribbon bow','เสื้อแถบโค้งสามเส้น + โบว์ยาว',{top:one('top','ppbib'),sleeve:one('sleeve','ppfrill'),bottom:sk(1,CR),nck:rib(0)});
 look('Pink striped shirt & tie','เสื้อชมพูแถบตั้ง + เนกไท',{top:one('top','ppstrip'),collar:pc(PK),sleeve:one('sleeve','ppcap'),bottom:sk(0),nck:tie(2,{c1:'#7c1a26'})});
 look('Square bib shirt & long tie','เสื้อแถบเหลี่ยม + เนกไทยาว',{top:one('top','ppbib',0,0,0,{v:1}),sleeve:one('sleeve','pppuff'),bottom:sk(2,DK),nck:tie(0)});
 look('Pink shirt, wide tartan cuffs','เสื้อชมพูพับแขนลายสก็อต',{top:one('top','ppplain',PK,PK,0,{v:1}),collar:one('collar','ppcol',PK,0,0,{v:1}),sleeve:one('sleeve','ppcuffed',PK),bottom:sk(3),nck:rib(2)});
 look('Guitarist','มือกีตาร์',{top:sh(),outer:bl(0),bottom:sk(0),nck:tie(1),prop:{ppeguitar:mul('ppeguitar'),ppboom:mul('ppboom')}});
 look('Acoustic guitarist','มือกีตาร์โปร่ง',{top:sh(PK),collar:pc(PK),outer:bl(2),bottom:sk(1),nck:tie(1),prop:{ppaguitar:mul('ppaguitar')}});
 look('Bassist','มือเบส',{top:sh(),outer:bl(1),bottom:sk(1),nck:tie(1),prop:{ppbass:mul('ppbass')}});
 look('Drummer','มือกลอง',{top:sh(),outer:bl(2),bottom:sk(0),nck:tie(1),prop:{ppdrums:mul('ppdrums')}});
 look('Keyboardist','มือคีย์บอร์ด',{top:sh(PK),collar:pc(PK),outer:bl(0),bottom:sk(0),nck:tie(1),prop:{ppkeys:mul('ppkeys')}});
 look('Lead vocal with mic stand','นักร้องนำ + ขาไมค์',{top:sh(),outer:bl(0),bottom:sk(0),nck:tie(1),prop:{ppstand:mul('ppstand')}});
 return L})();
PP_LOOKS.forEach(([n,th,cd])=>{CZ_PRESETS.push([n,cd]);CZ_PRESET_STYLE[CZ_PRESETS.length-1]='Photo';K2_LOOKS.push([n,th,cd]);I18N_TH[n]=th});
// random outfits may use the new school / stage pieces (never the props)
try{CZO_T.forEach(T=>{if(T.k=='school'){T.b.push('ppskirt');T.ou.push('ppblazer');T.co.push('ppcol')}if(T.k=='idol'){T.b.push('ppskirt');T.t.push('ppbib','ppstrip')}})}catch(e){console.error(e)}
// ---- Thai -----------------------------------------------------------------------------------------------------------------------------
Object.values(PP_NM).forEach(([en,th])=>I18N_TH[en]=th);
Object.assign(I18N_TH,{'Save design':'บันทึกชุด','Props':'พร็อพ','Instruments & mic stands':'เครื่องดนตรีและขาไมค์','On a stool':'นั่งบนเก้าอี้สตูล','Standing with strap':'ยืนสะพาย','Round base':'ฐานกลม','Tripod base':'ฐานสามขา','Stage tartan (diagonal)':'สก็อตเฉียง (เวที)','Dark stage tartan':'สก็อตเข้ม (เวที)',
'Buttoned stage blazer':'สูทติดกระดุม','Ruffle on one side':'ระบายข้างเดียว','Ruffle on the other side':'ระบายอีกข้าง','No ruffle':'ไม่มีระบาย','Ruffles on both sides':'ระบายสองข้าง','Short shirt with striped bib':'เสื้อแถบสามเส้นที่อก','Rounded bib':'แถบโค้ง','Square bib':'แถบเหลี่ยม','Short shirt with vertical stripes':'เสื้อแถบตั้งสองข้าง','Short shirt, small red buttons':'เสื้อเชิ้ตกระดุมแดงเล็ก','Pintucks':'ตีเกล็ด','Pointed shirt collar':'ปกเชิ้ตแหลม','Striped edge':'ขอบแถบสี',
'Cap sleeves with tartan frill':'แขนล้ำระบายสก็อต','Tartan cap sleeves':'แขนล้ำลายสก็อต','Short sleeves, wide tartan cuff':'แขนสั้นพับสก็อต','Short puff with piping':'แขนพองสั้นขลิบสี','Tartan necktie':'เนกไทลายสก็อต','Long, over the shirt':'ยาว บนเสื้อเชิ้ต','Loose, under a blazer':'หลวม ใส่ในสูท','Long, swung to the side':'ยาว สะบัดข้าง','Long tartan ribbon bow':'โบว์ริบบิ้นสก็อต','Bow with long tails':'โบว์หางยาว','Short tails':'หางสั้น','Untied, hanging loose':'ไม่ผูก ปล่อยห้อย','Gathered tartan mini':'กระโปรงสั้นจีบรูดลายสก็อต','Gathered':'จีบรูด','Dark panel on one side':'แบ่งลายเข้มข้างหนึ่ง','Small frill on the hem':'ระบายเล็กที่ชาย','Wrap front with a side bow':'ป้ายหน้า ผูกโบว์ข้าง'});
