// =====================================================================================
//  Thai names, places in the costume studio and random use of the 136 shoes, 40 skirts and 25 trousers (cz-shoes6*.js, cz-bottom6.js)
// =====================================================================================
Object.assign(I18N_TH,S6_TH);for(const k in S6_BTH)I18N_TH[k]=(/กางเกง|ขาสั้น/.test(S6_BTH[k])?'':'กระโปรง')+S6_BTH[k];
// trousers of the set are one garment: once the pose is known they replace the standing version in the skirt layer (hidden shorts and printed text included)
{const f=modOutfit;modOutfit=function(){const O=f.apply(this,arguments);if(!O||!O.pantsFn||!O.skirt||O.skirt.indexOf('<g class="s6pt">')<0)return O;const g=O.pantsFn,s0=O.skirt;
 O.pantsFn=LJ=>{const r=g(LJ),i=s0.indexOf('<g class="s6pt">'),j=s6End(s0,i);O.skirt=s0.slice(0,i)+r+s0.slice(j);return''};return O}}
function s6End(s,i){let d=0;const re=/<g[ >]|<\/g>/g;re.lastIndex=i;let m;while((m=re.exec(s))){d+=m[0]=='</g>'?-1:1;if(!d)return re.lastIndex}return s.length}
// random outfits also draw from the set, by style
{const A={idol:[[1,3,11,12,17,25,27,29,31,37],['a16','a32','b42','b61','c06','c13']],cute:[[1,9,11,13,23,25,31,35],['a11','a16','a32','c10','c22']],elegant:[[2,8,18,20,26,34],['a76','a12']],cool:[[4,6,10,14,32],['a21','a26','c08','c32'],[7,8,10,18,20,25]],street:[[12,24,29,36],['a36','c26','c08'],[2,4,6,9,11,13,19,20,21,23]],casual:[[22,24,28,30],['a31','a25'],[1,3,15,17,23,24]],school:[[12,29,36],['a31','a11','a12']],romantic:[[1,5,7,13,21,23],['a16','a32']],mature:[[2,4,16,20,26,30],['a76','a31'],[7,18,24,25]],stage:[[3,5,7,9,19,25,33,35,39,40],['a66','b42','b21','b86','c06'],[1,5,14,22]],winter:[[29,30,36],['a44','c22','a25'],[3,13,24]],gothic:[[10,18,29,32],['a51','b86','c32'],[8,14,22]]},z=n=>String(n).padStart(2,'0');
 for(const T of CZO_T){const a=A[T.k];if(!a)continue;if(T.b)T.b=[...T.b,...a[0].map(n=>'s6k'+z(n)),...(a[2]||[]).map(n=>'s6p'+z(n))].filter(t=>!/^s6/.test(t)||CZ_PHOTO.bottom[t]);if(T.sh)T.sh=[...T.sh,...a[1].map(n=>'s6'+n)].filter(t=>!/^s6/.test(t)||CZ_PHOTO.shoes[t])}}
// earrings that came with a random outfit or a preset are not worn: they leave the design when it is opened, and the random pools no longer use them
{const f=czGridHtml;czGridHtml=function(E){try{const A=E&&E.p&&E.p.a;if(A&&A.earrings&&!A.earrings.own)delete A.earrings}catch(e){}return f.apply(this,arguments)}}
for(const T of CZO_T)if(T.x)T.x=T.x.map(([c,L,p])=>[c,L.filter(k=>!/^(earrings|starear|pearlear|wmear|gtear|k2earst)$/.test(k)),p]).filter(x=>x[1].length);
