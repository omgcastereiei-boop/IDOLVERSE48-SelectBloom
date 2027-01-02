// =====================================================================================
//  Costume Studio — the bottoms in two categories: Skirts, and Trousers & shorts
// -------------------------------------------------------------------------------------
//  Display only: every piece is still saved as design.bottom, so saved costumes, presets and random costumes do not change.
//  A piece belongs to the trousers when its English name says so; pieces that already have a place of their own
//  (Private clothes) stay there. "No bottom" is offered in both.
// =====================================================================================
const CZB_RX=/\b(shorts|pants|trousers|joggers|sweatpants|leggings|jeans|slacks|cargos|culottes|overalls|dungarees|breeches|bloomers|hakama|skort|bikini bottom)\b/i;
const czbPants=()=>CZ_CATS.find(c=>c.k=='bottom').items.filter(i=>CZB_RX.test(i[1])).map(i=>i[0]);
(function(){const at=CZT.findIndex(u=>u[0]=='u_bottom');if(at<0)return;const own=new Set(CZT.flatMap(u=>u[4]));CZT[at][1]='Skirts';
 CZT.splice(at+1,0,['u_pants','Trousers & shorts','cloth',[],czbPants().map(k=>'bottom.'+k).filter(x=>!own.has(x))]);
 Object.assign(I18N_TH,{'Skirts':'กระโปรง','Trousers & shorts':'กางเกง'})})();
{const f=cztList;cztList=function(){const L=f.apply(this,arguments),s=L.find(u=>u.k=='u_bottom'),p=L.find(u=>u.k=='u_pants'),z=s&&s.items.find(i=>i[1]=='nobot');if(z&&p)p.items.push(z);return L}}
// the heading above the pieces names the open category
{const f=czGridHtml;czGridHtml=function(E){const h=f.apply(this,arguments);if(!E||E.cat!='bottom')return h;let u=null;try{const L=cztList();u=L.find(x=>x.k==cztCur(E,L))}catch(e){}return u?h.replace(/(<h\d[^>]*>)Bottoms\b/,'$1'+u.n):h}}
