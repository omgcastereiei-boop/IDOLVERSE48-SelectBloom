// =====================================================================================
//  Character Creator: "Fairy party" looks — picking one sets back hair + its front hair (colour stays the player's own;
//  one button applies the picture's colour), and the look's headband / ties / bow can be recoloured or hidden.
// =====================================================================================
const hpFull=(d,i)=>({...d,bk:HP_BK+i,ft:HP_FT+i,bkx:undefined,sx:0});
function hpPick(i){const d=ui.draft;if(!d)return;const L=ui.apLay!=null&&bhStack(d)[ui.apLay];if(L&&!L.m)return bhPick(HP_BK+i);d.ft=HP_FT+i;d.sx=0;delete d.hac;bhPick(HP_BK+i)}
function hpCol(){const d=ui.draft,x=d&&hpOf(d.bk);if(!x)return;d.hcx=x.hc[0];d.hc2x=x.hc[1];render()}
function hpSetAc(v){const d=ui.draft;if(!d)return;if(!v)delete d.hac;else d.hac=v;render()}
function hpHtml(){const d=ui.draft,x=hpOf(d.bk),m=get(ui.cm),T=HX_T,b=(on,cl,t)=>`<button class="b s ${on?'p':''}" onclick="${cl}">${t}</button>`;
 const opt=x?`<div class="c hxopt"><b>${esc(T(x.n,x.th))}</b><div class="row">${b(0,'hpCol()',T('Use the picture\'s hair colour','ใช้สีผมตามภาพ'))}${d.ft!=HP_FT+HP.indexOf(x)?b(0,`apPick('ft',${HP_FT+HP.indexOf(x)})`,T('Use the matching front hair','ใช้ผมหน้าที่เข้าชุด')):''}</div>${x.ac?`<div class="row"><span class="st">${T('Hair accessory','ของตกแต่งผม')}</span>${b(d.hac!='none','hpSetAc()',T('Show','แสดง'))}${b(d.hac=='none',"hpSetAc('none')",T('Hide','ซ่อน'))}${d.hac=='none'?'':`<label class="st">${T('Colour','สี')} <input type="color" value="${apOkHex(d.hac)?d.hac:x.ac}" onchange="hpSetAc(this.value)"></label>`}</div>`:''}</div>`:'';
 return opt+`<h4 class="bhg">${T(HP_G,I18N_TH[HP_G])}</h4><div class="th apth">${HP.map((z,i)=>`<button class="tb ${d.bk==HP_BK+i?'on':''}" onclick="hpPick(${i})">${pt({...m,_x:1,ap:{...hpFull(d,i),hcx:z.hc[0],hc2x:z.hc[1],hac:undefined}},64,0)}<small>${esc(T(z.n,z.th))}</small></button>`).join('')}</div>`}
{const f=bhUiHtml;bhUiHtml=function(){const k=BH_GROUPS.findIndex(g=>g[0]==HP_G),G=k>=0?BH_GROUPS.splice(k,1)[0]:null;let h;try{h=f.apply(this,arguments)}finally{if(G)BH_GROUPS.splice(k,0,G)}
 try{const i=mlIs(ui.draft)?-1:h.indexOf('<h4 class="bhg">');return i<0?h+hpHtml():h.slice(0,i)+hpHtml()+h.slice(i)}catch(e){console.error(e);return h}}}
{const f=bxGrid;bxGrid=function(){const d=ui.draft;return`<h4 class="bhg">${HX_T(HP_G,I18N_TH[HP_G])}</h4><div class="th apth">${HP.map((x,i)=>`<button class="tb ${d.ft===HP_FT+i?'on':''}" onclick="apPick('ft',${HP_FT+i})">${pt(apPM({ft:HP_FT+i}),64,0,'8 -4 84 78')}<small>${esc(HX_T(x.n,x.th))}</small></button>`).join('')}</div>`+f.apply(this,arguments)}}
