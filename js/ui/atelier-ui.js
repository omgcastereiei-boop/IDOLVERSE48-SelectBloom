// =====================================================================================
//  Idol Design Atelier: the look of the Character Creator (pictures and fitting only)
// -------------------------------------------------------------------------------------
//  · AT_IC / atIc(k)  line icons of the category tabs and the three action buttons
//  · atFit()          after each render: keeps the preview and the category row under the top bar on phones, and the
//                     category row where the player left it
//  Options, colours, randomize, reset and save are untouched: appearance-ui.js and its extensions. Picture of the place:
//  BENV atelier() in js/scenes/bloom-env.js. Style: css/bloom-ui.css, section "idol design atelier" (everything under .atl).
// =====================================================================================
const AT_GRP=new Set(['face','bangs','skin','body','brows','lens','mouth','outfit']);
const AT_IC={
 gen:'<path d="M4 20L14.500 9.500M12.500 7.500l4 4"/><path d="M18 2.500v4M16 4.500h4M8 3.500v3M6.500 5h3M20 13v3M18.500 14.500h3"/>',
 face:'<path d="M5.500 9.500C5.500 5 8.500 3 12 3s6.500 2 6.500 6.500c0 5.500-3.500 11.500-6.500 11.500S5.500 15 5.500 9.500z"/><path d="M9 11v.6M15 11v.6M10.200 16q1.800 1.300 3.600 0"/>',
 bangs:'<path d="M4 15C3 7 7 3.500 12 3.500S21 7 20 15"/><path d="M5 12q3-1 4-5 .5 3.500 3 5 2.500-1.500 3-5 1 4 4 5"/>',
 side:'<path d="M7 4C4 8 4 14 6.500 20M10 4.500C7.500 9 7.800 14 9 18M17 4c3 4 3 10 .5 16M14 4.500c2.500 4.500 2.200 9.500 1 13.500"/>',
 back:'<path d="M12 3C7 3 5 6.500 5 11c0 4-1 7-2 9.500h18c-1-2.500-2-5.500-2-9.500 0-4.500-2-8-7-8z"/><path d="M9 9c0 5-.5 8-1.500 11.500M15 9c0 5 .5 8 1.500 11.500M12 8v12.500"/>',
 ahoge:'<path d="M4 20c0-5 3.500-8 8-8s8 3 8 8"/><path d="M12 12C10 8 11.500 4 16.500 3.500c2 2.500-.5 4.500-2 3"/>',
 hair:'<path d="M12 3c3.500 4.500 6 7.300 6 11a6 6 0 0 1-12 0c0-3.700 2.500-6.500 6-11z"/><path d="M9 14.500a3 3 0 0 0 2.500 2.800"/>',
 skin:'<path d="M4 17.500C7 21 17 21 20 17.500M7 4.500h10v5.500a5 5 0 0 1-10 0z"/><path d="M10 7.500h4M12 15v4"/>',
 body:'<circle cx="12" cy="5" r="2.500"/><path d="M6 21l1.500-7L5 10.500 9 9h6l4 1.500-2.500 3.500L18 21M9.500 13.500h5"/>',
 brows:'<path d="M2.500 10.500Q6 6.500 10.500 9M13.500 9Q18 6.500 21.500 10.500"/><path d="M5 15q2.300-2 4.600 0M14.400 15q2.300-2 4.600 0"/>',
 eyes:'<path d="M2.500 12.500C6 7 18 7 21.500 12.500 18 18 6 18 2.500 12.500z"/><circle cx="12" cy="12.500" r="2.800"/><path d="M4 8.500L2.500 6.500M8 6.500l-.7-2M16 6.500l.7-2M20 8.500l1.500-2"/>',
 eyeadj:'<path d="M5.500 12C8 8.500 16 8.500 18.500 12 16 15.500 8 15.500 5.500 12z"/><circle cx="12" cy="12" r="1.600"/><path d="M12 2.500v3M10.500 4L12 2.500 13.500 4M12 21.500v-3M10.500 20l1.500 1.500 1.500-1.500M1.500 12h1.500M21 12h1.500"/>',
 eyecol:'<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3.200"/><path d="M12 3.500v4M12 16.500v4M3.500 12h4M16.500 12h4M6 6l2.800 2.800M15.200 15.200L18 18M18 6l-2.800 2.800M8.800 15.200L6 18"/>',
 lens:'<path d="M3 9c0 7 4 11 9 11s9-4 9-11"/><ellipse cx="12" cy="9" rx="9" ry="3.500"/><path d="M17.500 2.500v3M16 4h3"/>',
 glasses:'<circle cx="6.800" cy="14" r="4"/><circle cx="17.200" cy="14" r="4"/><path d="M10.800 13.500q1.200-1 2.400 0M2.800 13L5 7M21.200 13L19 7"/>',
 mouth:'<path d="M2.500 12C6 9 9 7 12 9c3-2 6 0 9.500 3-3.500 5-6.500 6-9.500 6s-6-1-9.500-6z"/><path d="M2.500 12q9.500 2.500 19 0"/>',
 browadj:'<path d="M3 14Q7 9 11.500 12.500M12.500 12.500Q17 9 21 14"/><path d="M12 2.500v4M10.500 4L12 2.500 13.500 4M12 21.500v-4M10.500 20l1.500 1.500 1.500-1.500"/>',
 mouthadj:'<path d="M5 12q7 5.500 14 0"/><path d="M12 2.500v4M10.500 4L12 2.500 13.500 4M12 21.500v-3M10.500 20l1.500 1.500 1.500-1.500M3 9l-1.500 1.500L3 12M21 9l1.500 1.500L21 12"/>',
 outfit:'<path d="M8.500 3l1 4.500L7 11l-3 9.500h16L17 11l-2.500-3.500 1-4.500M9.500 3.500Q12 7 14.500 3.500M7 11h10"/>',
 rnd:'<rect x="3.500" y="3.500" width="17" height="17" rx="4.500"/><path d="M8.300 8.300v.01M15.700 8.300v.01M12 12v.01M8.300 15.700v.01M15.700 15.700v.01" stroke-width="2.800"/>',
 rst:'<path d="M4.500 12a7.500 7.500 0 1 0 2.600-5.700L4.500 8.500"/><path d="M4.500 4v4.500H9"/>',
 sav:'<path d="M12 20.500C5 15.500 3 12 3 8.700 3 5.800 5 4 7.400 4c2 0 3.600 1 4.600 3 1-2 2.600-3 4.600-3C19 4 21 5.800 21 8.700c0 3.300-2 6.800-9 11.800z"/><path d="M8.300 11.300l2.700 2.700 4.700-4.700"/>'};
const atIc=k=>AT_IC[k]?`<svg class="atic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AT_IC[k]}</svg>`:'';
let AT_X=0,AT_CAT=null;
function atFit(){const a=document.querySelector('.atl');if(!a){AT_X=0;AT_CAT=null;return}
 const hd=document.querySelector('header.hd,.hd'),sd=a.querySelector('.apside'),sel=a.querySelector('.atsel'),nv=a.querySelector('.apnav');if(!sd||!nv)return;
 const h=hd?Math.round(hd.getBoundingClientRect().height)+3:60,c=sel?Math.round(sel.getBoundingClientRect().height)+10:0;a.style.setProperty('--ath',h+'px');a.style.setProperty('--atc',c+'px');a.style.setProperty('--atp',Math.round(sd.getBoundingClientRect().height)-c+'px');
 // the category row stays where it was; a category chosen from elsewhere is brought into view
 if(nv.scrollWidth>nv.clientWidth+4){nv.scrollLeft=AT_X;const on=nv.querySelector('.on');if(on){const l=on.offsetLeft-nv.offsetLeft,r=l+on.offsetWidth;if(AT_CAT!==ui.apCat||l<nv.scrollLeft||r>nv.scrollLeft+nv.clientWidth){const x=Math.max(0,l-(nv.clientWidth-on.offsetWidth)/2);try{nv.scrollTo({left:x,behavior:AT_CAT==null?'auto':'smooth'})}catch(e){nv.scrollLeft=x}AT_X=x}}AT_CAT=ui.apCat;nv.onscroll=()=>{AT_X=nv.scrollLeft}}}
{const f=render;render=function(){const r=f.apply(this,arguments);try{if(typeof view!='undefined'&&view=='creator')atFit();else AT_CAT=null}catch(e){console.error(e)}return r}}
if(typeof window!='undefined')window.addEventListener('resize',()=>{try{if(view=='creator')atFit()}catch(e){}});
I18N_TH['Idol Design Atelier']='ห้องออกแบบไอดอล';
