// =====================================================================================
//  Naevis — the legendary Ace of OMG4ki: one fixed signature look everywhere she appears
//  · Appearance: long pink hair in twin tails with a crown braid, pink eyes, straight bangs, ahoge.
//  · Signature costume: a classic, cute Japanese idol outfit in pink (frilled blouse with puff sleeves,
//    big chest ribbon, layered frilly skirt, white frilled knee socks, pink Mary Janes, hair bow).
//  · The title screen shows Naevis alone.
//  Her appearance is applied to the saved rival roster (S.ind) and to every drawing of her (rvPm), so
//  old saves pick it up automatically; nothing else in the roster changes.
// =====================================================================================
// back-hair style: twin tails with a crown braid (also selectable in the Character Creator)
const NV_BK=BKN.length;BKN.push('Crown-braid twin tails');
{const f=backHair;backHair=function(bk,D,seed){if(bk===NV_BK){const B=f.call(this,56,D,seed);return{...B,cbraid:1}}return f.apply(this,arguments)}}
try{Object.assign(I18N_TH,{'Crown-braid twin tails':'ทวินเทลถักเปียรอบหัว'})}catch(e){}
const NV_CD=(()=>{const P=czPiece,pk='#ff8fbf',lp='#ffd3e6',wh='#ffffff',gd='#f3c35c';
 return{top:P('blouse',lp,pk,gd,{v:1,dc:wh}),sleeve:P('lpuff',lp,pk),collar:P('frill',wh,0,0,{dc:pk}),outer:{t:'none'},
  bottom:P('layered',pk,wh,gd,{v:0,dc:wh,pat:'dots',pc:wh,ps:.8,pd:.55}),over:P('frillhem',wh),shoes:P('mary',pk,wh),legs:P('knee',wh,pk,0,{v:1}),
  x:{ribbon:P('ribbon','#ff5fa2'),sash:P('sash',wh,pk,pk)},a:{hbow:P('hbow','#ff5fa2'),earrings:P('earrings',pk,gd)}}})();
const NV_AP={bk:NV_BK,bkx:[{k:2},{m:1}],ft:11,hc:6,hcx:'#f2a7d3',hc2x:'#c7699f',ec:5,ecx:'#ef6fae',ey:13,br:1,bc:-1,mo:2,sk:1,ah:1,fs:0,sx:1,of:2,oh:330,ac:4,cd:NV_CD};
const nvIs=s=>s&&String(s.nm||s.name||'')=='Naevis';
function nvFix(a){try{if(a&&Array.isArray(a.mx))a.mx.forEach(s=>{if(nvIs(s)){s.ap={...czClone(NV_AP)};s.per='Genki'}})}catch(e){}}
{const f=rvPm;rvPm=function(a,s){const r=f.apply(this,arguments);try{if(nvIs(s)){r.ap=czClone(NV_AP);r.hue=330;r.pers='Genki'}}catch(e){}return r}}
{const f=rvRoster;rvRoster=function(a){const r=f.apply(this,arguments);nvFix(a);return r}}
{const f=indStars;indStars=function(a){nvFix(a);return f.apply(this,arguments)}}
// a stand-in member used outside a save (title screen)
const NV_M=()=>({id:771048,hue:330,name:'Naevis',pers:'Genki',ap:czClone(NV_AP),_x:1});

// ---- title screen: Naevis alone ------------------------------------------------------------------
ttCast=function(){return chFull(NV_M(),2,3)};
TT_CAST=null;
try{if(ui.t&&!S&&document.getElementById('app'))render()}catch(e){}
