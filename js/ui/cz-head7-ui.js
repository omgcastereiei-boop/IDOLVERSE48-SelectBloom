// =====================================================================================
//  Costume Studio: groups for the 76 headpieces of js/art/cz-head7.js and the "one hat at a time" rule
//  Character Creator: "Body & muscles" page (male base only) for the types of js/art/male-muscle.js
// =====================================================================================
(function(){const at=k=>CZT.findIndex(u=>u[0]==k);let i=at('u_hat')+1;[['u_hgirl',"Girls' headpieces",'hgirl'],['u_hboy',"Boys' hats & headbands",'hboy'],['u_hboy2',"Boys' ribbons, clips & hats",'hboy2']].forEach(([k,n,c])=>{if(at(k)<0)CZT.splice(i++,0,[k,n,'head',[c],[]])})})();
Object.assign(CZ_CROP,{hgirl:'23 -14 54 51',hboy:'23 -14 54 51',hboy2:'23 -14 54 51'});
const H7_CATS=['hgirl','hboy','hboy2'];
const h7Full=(c,k)=>H7_CATS.includes(c)&&!!(CZX[k]&&CZX[k].full);
// every full hat in a design except `but`
const h7Worn=(p,but)=>{const L=[];['a.hat','a.mortar'].forEach(q=>{if(cz3On(p,q))L.push(q)});['hat','shat'].forEach(c=>Object.keys(p[c]||{}).forEach(k=>{if(p[c][k]&&cz3IsHat(c+'.'+k))L.push(c+'.'+k)}));['santahat','witchhat','miniwitch'].forEach(k=>{if(cz3On(p,'hd.'+k))L.push('hd.'+k)});H7_CATS.forEach(c=>Object.keys(p[c]||{}).forEach(k=>{if(p[c][k]&&h7Full(c,k))L.push(c+'.'+k)}));return L.filter(q=>q!=but)};
{const f=cz3Check;cz3Check=function(p,cat,key){const r=f.apply(this,arguments);try{if(r&&!r.block&&p&&key!='none'&&(h7Full(cat,key)||cz3IsHat(cat+'.'+key)))r.rm=[...new Set([...(r.rm||[]),...h7Worn(p,cat+'.'+key)])];if(r&&!r.block&&p&&cat=='top'&&key=='mmnone')r.rm=[...new Set([...(r.rm||[]),...['sleeve','collar'].filter(q=>cz3On(p,q))])]}catch(e){console.error(e)}return r}}
{const f=cz3Resolve;cz3Resolve=function(p){const r=f.apply(this,arguments);try{if(r)h7Worn(r).slice(0,-1).forEach(q=>cz3Take(r,q))}catch(e){console.error(e)}return r}}
// ---- body types ------------------------------------------------------------------------------------------------------------------
{const f=apBody;apBody=function(cat){if(cat!='body')return f.apply(this,arguments);const d=ui.draft,m=get(ui.cm);if(!d||!m||!mlIs(d))return'';const D=dz({...m,_x:1,ap:d}),cur=mbBt(d),
 card=i=>`<button class="tb mmc ${cur==i?'on':''}" aria-pressed="${cur==i}" onclick="apPick('bt',${i})">${mmCard(i,d,D)}<small data-notr>${esc(GDR_T(MB_N[i][0],MB_N[i][1]))}</small></button>`,N=MB_N.map((_,i)=>i);
 return`<div class="c" data-notr><b>${GDR_T('Muscle types','ลักษณะกล้ามเนื้อ')}</b><p class="st">${GDR_T('Changes shoulders, chest, waist and arms in every outfit. Muscle lines show wherever the clothes leave the skin open.','เปลี่ยนไหล่ อก เอว และแขนในทุกชุด ส่วนเส้นกล้ามเนื้อจะเห็นตรงที่ชุดเปิดให้เห็นผิว')}</p><div class="th apth mmg">${N.filter(i=>i>=MM0).map(card).join('')}</div></div><div class="c" data-notr><b>${GDR_T('Basic builds','รูปร่างพื้นฐาน')}</b><div class="th apth mmg">${N.filter(i=>i<MM0).map(card).join('')}</div></div>`}}
{const f=V.creator;V.creator=function(){try{const m=get(ui.cm)||S.members[0],on=!!m&&mlIs(ui.draft&&get(ui.cm)?ui.draft:ap(m)),i=AP_CATS.findIndex(c=>c[0]=='body');if(on&&i<0){const j=AP_CATS.findIndex(c=>c[0]=='skin');AP_CATS.splice(j<0?AP_CATS.length:j,0,['body','Body & muscles'])}else if(!on&&i>=0)AP_CATS.splice(i,1)}catch(e){console.error(e)}return f.apply(this,arguments)}}
try{Object.assign(I18N_TH,{'Body & muscles':'รูปร่างและกล้ามเนื้อ'})}catch(e){}
