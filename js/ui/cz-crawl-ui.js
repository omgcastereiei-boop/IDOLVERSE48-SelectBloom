// =====================================================================================
//  "Sayonara Crawl": the four ready-made outfits, their preset group "Original 48 Costume" and the Thai names
//  (drawing: js/art/cz-crawl.js)
// =====================================================================================
const SC_LOOKS=(()=>{const N={t:'none'},W=SCW,B=SCB,Y=SCY,P=(t,v,o)=>({...czPiece(t,W,B,Y),v,...(o||{})}),m=(k,o)=>({...czPiece(k,...CZX[k].col),...(o||{})});
 const look=(v,bot,x)=>({top:P('scbod',v),sleeve:P('scslv',v),collar:{...N},outer:{...N},bottom:P(bot,0),over:{...N},shoes:czPiece('s6sc1',W,W,'#b9d3de'),legs:{...N},x:{},a:{},...x,sjew:{pearlear:m('pearlear'),...(x.sjew||{})}});
 return[look(0,'sctier',{belt:{scbelt:m('scbelt')},nck:{scrib:m('scrib')},hd:{scflow:m('scflow')}}),
  look(1,'scopen',{belt:{scbelt:m('scbelt')},hd:{scflow:m('scflow')},sjew:{scbang:m('scbang',{sd:'L'})}}),
  look(2,'scopen',{belt:{scbelt:m('scbelt',{v:1})},nck:{scrib:m('scrib',{v:1})},hd:{scflow:m('scflow')},sjew:{scbang:m('scbang',{sd:'L'})}}),
  look(3,'sctier',{belt:{scbelt:m('scbelt')},hd:{scflow:m('scflow',{v:1})},sjew:{scbang:m('scbang',{sd:'R',c1:'#ffffff',c2:'#e4f1f8'})}})].map((cd,i)=>[`Sayonara Crawl ${i+1}`,cd])})();
const SC_PRE=CZ_PRESETS.length;
SC_LOOKS.forEach(([n,cd])=>{CZ_PRESETS.push([n,cd]);CZ_PRESET_STYLE[CZ_PRESETS.length-1]='Photo';K2_LOOKS[CZ_PRESETS.length-1-K2_PRE0]=[n,n,cd]});
{const ph=K2_GRP.find(g=>g[0]=='photo'),f=ph[3],own=i=>i>=SC_PRE&&i<SC_PRE+SC_LOOKS.length;ph[3]=i=>f(i)&&!own(i);K2_GRP.splice(1,0,['lucia','Original 48 Costume','Original 48 Costume',own])}
Object.assign(I18N_TH,{'Eyelet lace bodice with ladder seams':'เสื้อลูกไม้ฉลุตะเข็บริบบิ้น','Strapless, double ruffle':'เกาะอก ระบายสองชั้น','Sheer yoke & shirt collar':'อกลูกไม้โปร่ง ปกเชิ้ต','Square neck, yellow buttons':'คอเหลี่ยม กระดุมเหลือง','Wide folded lapels':'ปกพับใหญ่',
'Eyelet lace sleeves, bare shoulder':'แขนลูกไม้เปิดไหล่','Wide double ruffle':'ระบายกว้างสองชั้น','Small lace sleeve, blue edge':'แขนลูกไม้สั้นขอบฟ้า','Folded band & lace puff':'ขอบพับต่อแขนพองลูกไม้','Flared lace sleeve, blue edge':'แขนลูกไม้บานขอบฟ้า',
'Lace tiers over a pleated skirt':'กระโปรงพลีทซ้อนระบายลูกไม้','Lace skirt under an open sheer overskirt':'กระโปรงลูกไม้คลุมผ้าโปร่งเปิดหน้า','Mesh belt with coloured edges':'เข็มขัดผ้าตาข่ายขอบสี','Ribbon loops at the side':'มีริบบิ้นห้อยข้าง','Thin ribbon tied in a bow':'ริบบิ้นเส้นเล็กผูกโบว์','On the chest, long tails':'ผูกที่อก ปลายยาว','Around the neck':'ผูกรอบคอ','Stacked thin bangles':'กำไลเส้นเล็กซ้อน','White flowers with a yellow bloom':'ดอกไม้ขาวแซมดอกเหลือง','Screen left':'ด้านซ้ายของจอ','Screen right':'ด้านขวาของจอ',...S6_TH});
