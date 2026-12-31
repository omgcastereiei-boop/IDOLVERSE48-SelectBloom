// =====================================================================================
//  One look for the whole game: icons and the game logo (pictures only; css/bloom-ui.css holds the styles)
// -------------------------------------------------------------------------------------
//  Icons: one family for navigation, page titles and the top bar: soft filled shape + clear line + a small sparkle.
//  No button, action, page or value is changed here.
// =====================================================================================
(()=>{const f=(d)=>`<path d="${d}" fill="currentColor" fill-opacity=".28"/>`,l=d=>`<path d="${d}"/>`,sp=(x,y,r=2.2)=>`<path d="M${x} ${y-r}q.25 ${r*.75} ${r} ${r}q-${r*.75} .25 -${r} ${r}q-.25 -${r*.75} -${r} -${r}q${r*.75} -.25 ${r} -${r}z" fill="currentColor" stroke="none"/>`,
 fl='M12 12c-2.700-1.200-3.300-5.200 0-7c3.300 1.800 2.700 5.800 0 7z';
 Object.assign(ICO,{
 office:f('M4 20.500V10l8-6 8 6v10.500z')+l('M3 11l9-7 9 7M5 9.800v10.700h14V9.800')+l('M9.500 20.500v-4.700a2.500 2.500 0 0 1 5 0v4.700')+sp(12,10.200),
 company:f('M4 20.500V7l8-3.500L20 7v13.500z')+l('M4 20.500V7l8-3.500L20 7v13.500M2.500 20.500h19')+l('M8 10.500h2M14 10.500h2M8 14h2M14 14h2M10.500 20.500v-3h3v3'),
 members:f('M3 20c.5-4 2.900-6 6-6s5.500 2 6 6z')+`<circle cx="9" cy="8.500" r="3.500" fill="currentColor" fill-opacity=".28"/>`+l('M3 20c.5-4 2.900-6 6-6s5.500 2 6 6M5.500 8q3.500.2 5-2.500q.6 1.800 2 2.200')+l('M17 20h4c-.3-3-1.700-4.700-4-5')+sp(18.300,7.500,3),
 groups:f('M7 20c.3-4 2.200-6 5-6s4.700 2 5 6z')+`<circle cx="12" cy="9" r="3" fill="currentColor" fill-opacity=".28"/><circle cx="4.800" cy="11.200" r="2"/><circle cx="19.200" cy="11.200" r="2"/>`+l('M7 20c.3-4 2.200-6 5-6s4.700 2 5 6M2 19c.1-2 .9-3.500 2.500-3.900M22 19c-.1-2-.9-3.500-2.500-3.900')+sp(12,3.400,1.900),
 training:f('M8.500 21l2-7-1.500-4 4-1.500 3 3-2.500 3 1.500 6.500z')+`<circle cx="12.500" cy="4.800" r="2.200" fill="currentColor" fill-opacity=".28"/>`+l('M9 10l4-1.500 2.500 2.500L19.500 8M9 10L4.500 7.500M9 10l1.500 4L8 21M10.500 14l4 1.500 1 5.500')+sp(4.500,15.500),
 music:f('M9 18V6.500l10-2.200v11.400a2.500 2.300 0 1 1-1.900-2.200V8.500L9 10z')+l('M9 18V6.500l10-2.200v11.400M9 10l10-2.200')+`<circle cx="6.600" cy="18" r="2.400" fill="currentColor" fill-opacity=".28"/><circle cx="16.600" cy="15.700" r="2.400" fill="currentColor" fill-opacity=".28"/>`+sp(5,6.500),
 theater:f('M3 4h18v3H3zM3 7c3 4 3 8 .5 13H3zM21 7c-3 4-3 8-.5 13h.5z')+l('M3 4h18v3H3zM3 7v13M21 7v13M7.500 7c0 5-1.500 9-4.500 11M16.500 7c0 5 1.500 9 4.500 11M3 20.500h18')+sp(12,14,3.200),
 events:f('M9 4h6v8a3 3 0 0 1-6 0z')+`<rect x="9" y="3" width="6" height="11.500" rx="3"/>`+l('M6 11.500a6 6 0 0 0 12 0M12 17.500V21M8.500 21h7M9 7.500h2M9 10h2')+sp(19.500,5),
 xevents:f('M4 8h16v11.500H4z')+l('M4 8h16v11.500H4zM9 8V5.500h6V8M4 13h16')+l('M10.500 13v2h3v-2')+sp(19.500,4.300,1.900),
 fans:f('M12 20S4 15 4 9.500A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.500C20 15 12 20 12 20z')+l('M12 20S4 15 4 9.500A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.500C20 15 12 20 12 20z')+sp(12,12.200,2.600),
 community:f('M4 6.500A2.500 2.500 0 0 1 6.500 4h11A2.500 2.500 0 0 1 20 6.500v7a2.500 2.500 0 0 1-2.500 2.500H11l-4.500 4v-4A2.500 2.500 0 0 1 4 13.500z')+l('M4 6.500A2.500 2.500 0 0 1 6.500 4h11A2.500 2.500 0 0 1 20 6.500v7a2.500 2.500 0 0 1-2.500 2.500H11l-4.500 4v-4A2.500 2.500 0 0 1 4 13.500z')+`<path d="M12 13.200c-3-1.900-3.600-3.200-2.900-4.500c.8-1.200 2.400-.8 2.900.3c.5-1.100 2.100-1.500 2.900-.3c.7 1.300.1 2.600-2.900 4.500z" fill="currentColor" stroke="none"/>`,
 charts:f('M4 13h4v7H4zM10 8h4v12h-4zM16 11h4v9h-4z')+l('M4 13h4v7H4zM10 8h4v12h-4zM16 11h4v9h-4zM2.500 20.500h19')+l('M10 5.500L9.500 2.800l1.500 1L12 2l1 1.800l1.500-1L14 5.500z'),
 audition:f('M12 3l2.700 5.600 6.100.8-4.500 4.200 1.100 6.100L12 16.800 6.600 19.700l1.100-6.100L3.200 9.400l6.100-.8z')+l('M12 3l2.700 5.600 6.100.8-4.500 4.200 1.100 6.100L12 16.800 6.600 19.700l1.100-6.100L3.200 9.400l6.100-.8z')+l('M9.800 11.900l1.600 1.600 3-3.100'),
 media:f('M3.500 8h17v11.500h-17z')+`<rect x="3.500" y="8" width="17" height="11.500" rx="2.500"/>`+l('M8.500 3.500L12 8l3.500-4.500')+`<path d="M10.300 11v5.500l4.500-2.750z" fill="currentColor"/>`,
 manage:f('M12 7.200a4.800 4.800 0 1 1 0 9.600a4.800 4.800 0 1 1 0-9.600z')+`<circle cx="12" cy="12" r="5.800"/>`+l('M12 2.500v3.700M12 17.800v3.700M2.500 12h3.700M17.800 12h3.700M5.300 5.300l2.600 2.600M16.100 16.100l2.600 2.600M18.700 5.300l-2.600 2.600M7.900 16.100l-2.600 2.600')+sp(12,12,2.800),
 coin:`<circle cx="12" cy="12" r="8.500" fill="currentColor" fill-opacity=".28"/><circle cx="12" cy="12" r="8.500"/>`+l('M8.500 7.500l3.500 4.700 3.500-4.700M12 12.200V17M9 12.700h6M9 15h6'),
 heart:f('M12 20S4 15 4 9.500A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.500C20 15 12 20 12 20z')+l('M12 20S4 15 4 9.500A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.500C20 15 12 20 12 20z'),
 cal:f('M4 6h16v4.500H4z')+`<rect x="4" y="5.500" width="16" height="15" rx="2.500"/>`+l('M4 10.500h16M8.500 3v4M15.500 3v4')+sp(12,15.500,2.600)})})();
// the game's own logo in the top bar and in the side navigation
{const f=chrome;chrome=function(){const h=f.apply(this,arguments);try{const im=gameLogo('bklogo');
 return h.replace(/<div class="logo"><span class="lg1">[^<]*<\/span><span class="lg2">[^<]*<\/span><\/div>/,`<div class="logo">${im}</div>`).replace(/<div class="brand"><span class="crest">[\s\S]*?<\/div>/,`<div class="brand">${im}</div>`)}catch(e){console.error(e);return h}}}

// the bottom navigation keeps its sideways place, and the page you are on is always in sight
{const f=render;let x=0,v='';render=function(){const a=document.querySelector('.nav');if(a)x=a.scrollLeft;const r=f.apply(this,arguments);try{const n=document.querySelector('.nav'),o=n&&n.querySelector('button.on');if(n&&n.scrollWidth>n.clientWidth+4){n.scrollLeft=x;if(o&&v!==view){const l=o.offsetLeft,w=o.offsetWidth;if(l<n.scrollLeft+8||l+w>n.scrollLeft+n.clientWidth-8)n.scrollLeft=l-(n.clientWidth-w)/2}v=view}}catch(e){}return r}}
