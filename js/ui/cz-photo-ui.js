// Pieces from the player's photos (cz-photo.js) in the Costume Studio: photo colours when first picked, Thai names, random outfits
const phDef=(cat,t)=>(CZ_PHOTO[cat]||{})[t]||null;
{const f=czItem;czItem=function(cat,t){const D=phDef(cat,t),E=ui.czE;if(!D||!E||!E.p||(E.p[cat]||{}).t==t)return f.apply(this,arguments);
 const a=arguments,self=this,r=cz3Quiet(()=>f.apply(self,a));const P=E.p[cat];if(P&&P.t==t)Object.assign(P,D,{pat:'solid'});render();return r}}
{const f=czThumb;czThumb=function(cat,t){const D=phDef(cat,t),E=ui.czE;if(!D||!E||!E.p||(E.p[cat]||{}).t==t)return f.apply(this,arguments);
 const old=E.p[cat];E.p[cat]={...czPiece(t,D.c1,D.c2,D.c3),...D};try{return f.apply(this,arguments)}finally{E.p[cat]=old}}}
CZ3_SLV_OK.add('tulletier'); // off the shoulder: also fits strapless tops
try{CZO_T.forEach(T=>{if(['idol','idold','cute','romantic','stage'].includes(T.k)){if(T.sl)T.sl.push('wingrib',T.k=='romantic'?'tulletier':'wingstripe');if(T.b&&T.k!='stage')T.b.push('hilotrain')}})}catch(e){console.error(e)}
try{Object.assign(I18N_TH,{'Ribbon-trimmed wing ruffle':'แขนระบายปีกขลิบริบบิ้น','Wing ruffle & striped arm ruffle':'แขนระบายปีก + ระบายลายทางรัดแขน','Off-shoulder tulle tiers':'แขนระบายผ้าโปร่งเปิดไหล่','Floral tulle tiers with long train':'กระโปรงระบายดอกไม้ หน้าสั้นหลังยาว'})}catch(e){}
