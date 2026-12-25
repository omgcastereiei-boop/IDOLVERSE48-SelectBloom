// =====================================================================================
//  Costume Studio — Props (instruments, mic stands) and the band-uniform garments from the player's stage photos
// -------------------------------------------------------------------------------------
//  Props live in design.prop = { pieceKey: piece } like every other multi category.
//  · Instrument (one at a time): the figure takes that instrument's playing pose whatever pose a screen asks for,
//    and never holds a hand mic or a light stick.
//  · Mic stand: always stands in front of the member at mouth height; the pose stays free, the hand mic is not drawn.
//  Props are drawn in full figures only (portraits show the costume without them).
// =====================================================================================
czxCat('prop','Props','プロップ',{tags:['Stage']});
const PP={};                                                                     // key → {inst,pose,...}
const PP_INST=new Set(),PP_MIC=new Set();
function ppAdd(key,n,col,o){PP[key]=o;(o.mic?PP_MIC:PP_INST).add(key);czxAdd('prop',key,n,{z:'arm',mv:0,sc:[1,1],rot:0,col,tags:['Stage'],crop:o.crop||'4 24 92 164',vars:o.vars,arm:()=>''})}
// props are drawn by the figure composer, not with the outfit
{const f=czxPieces;czxPieces=function(){return f.apply(this,arguments).filter(x=>x[1].cat!='prop')}}
const ppCd=(m,l)=>(l&&l.cd)||(m&&ap(m).cd)||null;
function ppFind(cd,set){const M=cd&&cd.prop;if(!M||typeof M!='object')return null;for(const k in M)if(set.has(k)&&M[k]&&M[k].t!='none'&&!M[k].hid)return k;return null}
const ppInst=cd=>ppFind(cd,PP_INST),ppMic=cd=>ppFind(cd,PP_MIC);
// ---- poses: hands are placed on the instrument (two-link arms; works for every body base) ------------------------------
function ppIK(sh,x,y,out){const a=18.6,b=18.4,dx=x-sh[0],dy=y-sh[1],d=Math.max(2,Math.min(a+b-.2,Math.hypot(dx,dy))),t=Math.atan2(dx,dy)*180/Math.PI,k=Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d))))*180/Math.PI,a1=t+out*k,[ex,ey]=ep(sh[0],sh[1],a,a1);return[Q(a1),Q(Math.atan2(x-ex,y-ey)*180/Math.PI)]}
const ppPose=(tilt,L,R,leg,dn)=>()=>[tilt,ppIK(SHL,L[0],L[1],-1),ppIK(SHR,R[0],R[1],dn?-1:1),leg];
const ppLoc=(o,x,y)=>{const r=o[2]*Math.PI/180;return[o[0]+x*Math.cos(r)-y*Math.sin(r),o[1]+x*Math.sin(r)+y*Math.cos(r)]};
const PP_G={eg:[40,75,-25],ag:[42,75.5,-22],bs:[38.5,76.5,-27]};                  // origin + angle of each guitar
NPOSE[40]=ppPose(3,ppLoc(PP_G.eg,-3,-1),ppLoc(PP_G.eg,33,1),0,1);
NPOSE[41]=ppPose(3,ppLoc(PP_G.ag,-3,-1),ppLoc(PP_G.ag,31,1),4,1);
NPOSE[42]=ppPose(3,ppLoc(PP_G.ag,-3,-1),ppLoc(PP_G.ag,31,1),0,1);
NPOSE[43]=ppPose(-3,ppLoc(PP_G.bs,-3,-1),ppLoc(PP_G.bs,38,1),1,1);
NPOSE[44]=ppPose(0,[33,75],[67,73],4);
NPOSE[45]=ppPose(0,[35,79],[65,79],0);
// ---- drawing ----------------------------------------------------------------------------------------------------------------------
const ppAt=(o,g)=>`<g transform="translate(${o[0]} ${o[1]}) rotate(${o[2]})">${g}</g>`;
const PP_SV='#c9ced8',PP_SL='#6f7684';
const ppGrad=(id,a,b,c)=>`<radialGradient id="${id}" cx=".46" cy=".5" r=".62"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${b}"/><stop offset=".82" stop-color="${c}"/><stop offset="1" stop-color="${k2D(c,.45)}"/></radialGradient>`;
// neck with frets, position dots and strings from x0 to x1 (half height h)
function ppNeck(x0,x1,h,c,n,str,mk){const l=k2D(c,.5);let s=k2P(`M${x0} ${-h}L${x1} ${Q(-h*.8)}V${Q(h*.8)}L${x0} ${h}Z`,c,l,.3);const L=x1-x0;let p=0;for(let i=1;i<n;i++){p=1-Math.pow(.945,i);const x=x1-L*p/(1-Math.pow(.945,n));s+=`<path d="M${Q(x)} ${Q(-h*.92)}V${Q(h*.92)}" stroke="#e9e4d6" stroke-width=".2"/>`;if([3,5,7,9,12,15].includes(i))s+=`<circle cx="${Q(x+L*.018)}" cy="0" r=".42" fill="${mk}"/>`}return s}
const ppStr=(x0,x1,h,n,c='#f2efe6')=>[...Array(n)].map((_,i)=>{const y=Q(-h*.78+h*1.56*i/(n-1));return`M${x0} ${y}L${x1} ${Q(y*.84)}`}).join('').replace(/^(.*)$/,`<path d="$1" stroke="${c}" stroke-width=".13" fill="none"/>`);
const ppPegs=L=>L.map(([x,y,k])=>`<path d="M${x} ${y}v${k*1.5}" stroke="${PP_SL}" stroke-width=".5"/><ellipse cx="${x}" cy="${Q(y+k*2)}" rx=".85" ry=".62" fill="${PP_SV}" stroke="${PP_SL}" stroke-width=".18"/>`).join('');
// strap: over the wearer's left shoulder to the body of the guitar, drawn on the outfit
const ppStrap=(o,x,y,c,txt)=>{const p=ppLoc(o,x,y),sx=SHR[0]-5.4,l=k2D(c,.4),mx=(p[0]+sx)/2+1.2,my=(p[1]+46)/2;return k2P(`M${Q(sx-1.7)} 45.4Q${Q(mx-2)} ${Q(my)} ${Q(p[0]-.9)} ${Q(p[1]+.6)}L${Q(p[0]+1.7)} ${Q(p[1]+1)}Q${Q(mx+1.6)} ${Q(my+.8)} ${Q(sx+1.8)} 46.4Z`,c,l,.3)+(txt?[0,1,2].map(i=>{const t=.3+i*.18,x1=p[0]+(sx-p[0])*t+.7,y1=p[1]+(46-p[1])*t;return`<path d="M${Q(x1-.5)} ${Q(y1+.6)}l.5 -1.2 .5 1.2" stroke="#fff" stroke-width=".28" fill="none"/>`}).join(''):'')};
// fretting fingers: over the front of the neck
const ppFing=(o,x,h,sk,gl)=>ppAt(o,[0,1.5,3,4.5].map((d,i)=>`<path d="M${Q(x-2.2+d)} ${Q(h+1.5)}Q${Q(x-2.7+d)} ${Q(h*.2)} ${Q(x-2+d)} ${Q(-h*.35+(i%2)*.5)}" stroke="${sk[2]}" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M${Q(x-2.2+d)} ${Q(h+1.5)}Q${Q(x-2.7+d)} ${Q(h*.2)} ${Q(x-2+d)} ${Q(-h*.35+(i%2)*.5)}" stroke="${gl||sk[0]}" stroke-width="1.05" stroke-linecap="round" fill="none"/>`).join(''));
function ppElectric(E){const c=E.c1,l=k2D(c,.5),n=E.c3;return ppNeck(8,42,1.55,n,16,6,'#3a2a20')
 +k2P('M41.6 -1.3Q43 -1.8 43.6 -3.4Q46 -4.4 50.4 -3.3Q53.4 -2.4 52.6 -.6Q51.8 .7 50 .2Q47.4 1.6 44.6 1.7Q42.6 1.7 41.6 1.3Z',n,k2D(n,.5),.3)+ppPegs([[44.6,-3.5,-1],[46.1,-3.7,-1],[47.6,-3.7,-1],[49.1,-3.5,-1],[50.5,-3.2,-1],[51.8,-2.7,-1]])
 +k2P('M-15.4 -4.4C-16 -10.4 -10 -12.2 -5 -10.6C-1 -9.4 1.6 -8 5.4 -9.8C9 -11.6 13.6 -12.2 14.2 -10C14.5 -8 10.6 -6.4 9.4 -3.4L9.4 3C10 5.4 12.8 6.6 12.4 8.4C11.6 10.4 7.6 9.6 4.4 8.4C1.4 7.4 -2 9.8 -6 11.4C-12 13.2 -16.6 9.2 -16.2 2.4Q-16 -1 -15.4 -4.4Z',E.f,l,.45)
 +`<path d="M-14 -5C-14.2 -9.4 -9.6 -10.8 -5 -9.3C-1 -8 2 -6.8 6 -8.6" stroke="${k2W(c,.55)}" stroke-width=".7" fill="none" stroke-linecap="round" opacity=".75"/>`
 +k2P('M8.6 -7.8C10.4 -9.2 12.4 -9.8 12.6 -9.2C12 -7.6 9.8 -6 9 -3L9 2.8C9.4 5 11 6.6 10.6 7.4C8.6 8.4 5.6 7 3.4 6.2C.4 5.6 -2.6 7.8 -6.4 8.6C-9 8.8 -9.8 6.6 -7.8 5.4C-5.4 3.8 -8.6 2 -8.4 -1C-8.2 -4.6 -5.6 -5.4 -2 -5C2 -4.6 5.4 -5 8.6 -7.8Z',E.c2,k2D(E.c2,.35),.26)
 +k2P('M8 -1.55H11V1.55H8Z',n,null)+[-6,-1.4,3.4].map((x,i)=>`<rect x="${x}" y="-2.5" width="1.5" height="5" rx=".7" fill="#f7f4ec" stroke="#8d8778" stroke-width=".18" transform="rotate(${i?0:-10} ${x} 0)"/>`).join('')
 +`<rect x="-11.4" y="-2.3" width="2.4" height="4.6" rx=".4" fill="${PP_SV}" stroke="${PP_SL}" stroke-width=".22"/><path d="M-9.6 2.2Q-6 4.2 -3.6 7" stroke="${PP_SV}" stroke-width=".4" fill="none"/>`
 +[[-4,5.4],[-1,6],[2.2,4.6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".8" fill="#f7f4ec" stroke="#8d8778" stroke-width=".18"/>`).join('')+ppStr(-10.2,44,1.5,6)}
function ppBass(E,id){const n=E.c3,l=k2D(E.c2,.5);return`<defs>${ppGrad(id+'pg',E.c1,k2D(E.c1,.28),E.c2)}</defs>`+ppNeck(9,47,1.5,n,18,4,'#3a2a20')
 +k2P('M46.6 -1.2Q48 -1.6 48.6 -3Q51 -3.8 55 -2.8Q58.6 -1.8 57.8 0Q57 1 55 .6Q52 1.7 49.6 1.7Q47.6 1.6 46.6 1.2Z',n,k2D(n,.5),.3)+[[49.8,-3.2],[52,-3.3],[54.2,-3],[56.4,-2.3]].map(([x,y])=>`<path d="M${x} ${y}v-1.6" stroke="#1b1a20" stroke-width=".6"/><ellipse cx="${x}" cy="${Q(y-2.2)}" rx="1" ry=".72" fill="#1b1a20" stroke="#5a5a66" stroke-width=".18"/>`).join('')
 +k2P('M-16.4 -2C-17.4 -8.6 -12.6 -11.6 -7 -10.2C-2 -8.8 2 -7.8 6.4 -9.4C10.8 -11.2 16.6 -12.6 17 -10.2C17 -8 12 -6.8 10.4 -3.2L10.4 3C11 5 14 6.6 13.4 8.6C12.2 10.4 8 9.2 4.6 7.8C1 6.6 -2.4 9.6 -7.4 11.2C-13.4 12.6 -16.4 8 -16.2 3Q-16 0 -16.4 -2Z',E.P.pat&&E.P.pat!='solid'?E.f:`url(#${id}pg)`,l,.45)
 +`<path d="M-15 -4C-15 -8.6 -11.6 -10 -7 -8.9C-2 -7.6 3 -6.6 7.4 -8.2" stroke="#fff" stroke-width=".55" fill="none" stroke-linecap="round" opacity=".45"/>`
 +k2P('M9.4 -1.5H12V1.5H9.4Z',n,null)+`<rect x="2.4" y="-2.6" width="2" height="5.2" rx=".5" fill="#1b1a20" stroke="#4b4b56" stroke-width=".2"/><rect x="-5.4" y="-2.6" width="2" height="5.2" rx=".5" fill="#1b1a20" stroke="#4b4b56" stroke-width=".2"/><rect x="-12.4" y="-2.4" width="3" height="4.8" rx=".4" fill="${PP_SV}" stroke="${PP_SL}" stroke-width=".22"/>`
 +[[-9,6.6],[-6,6.4],[-3,5.6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".85" fill="#1b1a20" stroke="#6a6a76" stroke-width=".18"/>`).join('')+ppStr(-10.6,49,1.4,4,'#dcd9d0')}
function ppAcoustic(E,id){const n=E.c3,l=k2D(E.c2,.5);return`<defs>${ppGrad(id+'pg',E.c1,k2D(E.c1,.22),E.c2)}</defs>`
 +k2P('M12.6 0C12.6 -6.4 10.4 -9.6 5.6 -9.6C1.6 -9.6 .4 -7 -2.6 -7.6C-5 -8.4 -7 -12.6 -12.6 -12.6C-19 -12.6 -21.2 -6.4 -21.2 0C-21.2 6.4 -19 12.6 -12.6 12.6C-7 12.6 -5 8.4 -2.6 7.6C.4 7 1.6 9.6 5.6 9.6C10.4 9.6 12.6 6.4 12.6 0Z',E.P.pat&&E.P.pat!='solid'?E.f:`url(#${id}pg)`,l,.45)
 +`<path d="M11.7 0C11.7 -6 9.8 -8.7 5.6 -8.7C1.8 -8.7 .6 -6 -2.8 -6.7C-5.6 -7.4 -7.4 -11.7 -12.6 -11.7C-18.4 -11.7 -20.3 -6 -20.3 0C-20.3 6 -18.4 11.7 -12.6 11.7C-7.4 11.7 -5.6 7.4 -2.8 6.7C.6 6 1.8 8.7 5.6 8.7C9.8 8.7 11.7 6 11.7 0Z" fill="none" stroke="#f3e7c8" stroke-width=".35" opacity=".85"/>`
 +`<circle cx="1" cy="0" r="3.9" fill="#f0dfb8" stroke="${l}" stroke-width=".2"/><circle cx="1" cy="0" r="3.2" fill="#1a1210"/>`+k2P('M-1.4 3.8Q-3 7.6 -7.6 7.2Q-9 5 -5 3.4Q-3 2.8 -2 2.4Z','#1d1512',null)
 +`<rect x="-14" y="-3.8" width="1.9" height="7.6" rx=".6" fill="#2a1a14" stroke="#150c08" stroke-width=".2"/><path d="M-12.8 -2.6V2.6" stroke="#f7f4ec" stroke-width=".35"/>`
 +ppNeck(4,39,1.5,k2D(n,.62),17,6,'#f3efe2')+k2P('M39 -1.3L40.6 -2.4L49.4 -2.7Q50.6 0 49.4 2.7L40.6 2.4L39 1.3Z',n,k2D(n,.5),.3)+ppPegs([[42.4,-2.4,-1],[45,-2.5,-1],[47.6,-2.6,-1],[42.4,2.4,1],[45,2.5,1],[47.6,2.6,1]])+ppStr(-13,41.6,1.45,6)}
const ppStool=(g,c='#8a5a34')=>{const y=g-93,l=k2D(c,.5);return`<path d="M43 ${Q(y)}L34 ${Q(g)}M57 ${Q(y)}L66 ${Q(g)}M47.4 ${Q(y)}L45 ${Q(g-3)}M52.6 ${Q(y)}L55 ${Q(g-3)}" stroke="#3a3a44" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M39.4 139.6H60.6M37 ${Q(g-20)}H63" stroke="#5b5c68" stroke-width="1.3" stroke-linecap="round"/><ellipse cx="50" cy="${Q(y)}" rx="16" ry="3.6" fill="${c}" stroke="${l}" stroke-width=".4"/>`};
// drum kit on the ground line g (front view, the drummer sits behind it)
function ppDrums(E,g){const c=E.f,c1=E.c1,l=k2D(c1,.55),hd=E.c2,cy=E.c3,cl=k2D(cy,.45),hp='#d6dae2',hl='#7c8290';
 const leg=(x0,y0,x1,y1,w=.9)=>`<path d="M${x0} ${Q(y0)}L${x1} ${Q(y1)}" stroke="#a9afbb" stroke-width="${w}" stroke-linecap="round"/>`;
 const drum=(x,y,rx,h,r=0)=>`<g transform="translate(${x} ${Q(y)}) rotate(${r})"><path d="M${-rx} 0V${h}Q0 ${h+rx*.42} ${rx} ${h}V0Z" fill="${c}" stroke="${l}" stroke-width=".4"/><path d="M${Q(-rx*.7)} ${Q(rx*.2)}V${Q(h+rx*.1)}" stroke="#fff" stroke-width="${Q(rx*.16)}" opacity=".28"/><path d="M${-rx} ${h-1}Q0 ${Q(h-1+rx*.42)} ${rx} ${h-1}" stroke="${hp}" stroke-width="1.1" fill="none"/>${[-.8,-.3,.3,.8].map(u=>`<path d="M${Q(u*rx)} ${Q(1.2+(1-u*u)*rx*.2)}V${Q(h-1+(1-u*u)*rx*.2)}" stroke="${hp}" stroke-width=".5"/>`).join('')}<ellipse rx="${rx}" ry="${Q(rx*.3)}" fill="${hd}" stroke="${hl}" stroke-width=".3"/><ellipse rx="${rx}" ry="${Q(rx*.3)}" fill="none" stroke="${hp}" stroke-width=".9"/></g>`;
 const cym=(x,y,rx,r=0)=>`<g transform="translate(${x} ${Q(y)}) rotate(${r})"><ellipse rx="${rx}" ry="${Q(rx*.2)}" fill="${cy}" stroke="${cl}" stroke-width=".35"/><ellipse rx="${Q(rx*.66)}" ry="${Q(rx*.12)}" fill="none" stroke="${cl}" stroke-width=".2" opacity=".6"/><path d="M${Q(-rx*.7)} ${Q(-rx*.05)}Q${Q(-rx*.3)} ${Q(-rx*.16)} ${Q(rx*.1)} ${Q(-rx*.15)}" stroke="#fff" stroke-width=".5" fill="none" opacity=".7"/><ellipse cy="${Q(-rx*.08)}" rx="${Q(rx*.2)}" ry="${Q(rx*.1)}" fill="${k2W(cy,.25)}" stroke="${cl}" stroke-width=".25"/><path d="M0 ${Q(-rx*.16)}v-1.6" stroke="${hl}" stroke-width=".7"/></g>`;
 const by=g-19.6;return leg(17,g-76,17,g-8)+leg(17,g-14,10,g)+leg(17,g-14,24,g)+leg(83.5,g-78,83.5,g-8)+leg(83.5,g-14,77,g)+leg(83.5,g-14,90,g)
 +cym(17,g-77,12.4,8)+cym(83.5,g-79,12,-9)
 +leg(90,g-51,90,g-6)+leg(90,g-12,85,g)+leg(90,g-12,94,g)+cym(90,g-49.4,7.6,0)+cym(90,g-51.4,7.6,0)
 +leg(76,g-30,70,g)+leg(76,g-30,82,g)+drum(76,g-38,9.4,6.4,0)
 +leg(13.6,g-28,12.6,g,1.1)+leg(33,g-28,34,g,1.1)+drum(23.4,g-35,10.6,22)
 +leg(46,g-42,41,g-50)+leg(54,g-42,59,g-50)+drum(39,g-50,8.8,10,-6)+drum(61,g-50,8.8,10,6)
 +`<circle cx="50" cy="${Q(by)}" r="19.6" fill="${c}" stroke="${l}" stroke-width=".5"/><circle cx="50" cy="${Q(by)}" r="18.4" fill="none" stroke="${hp}" stroke-width="1"/><circle cx="50" cy="${Q(by)}" r="17" fill="${hd}" stroke="${hl}" stroke-width=".35"/>`
 +[...Array(8)].map((_,i)=>{const a=(i+.5)*Math.PI/4;return`<path d="M${Q(50+Math.cos(a)*16.6)} ${Q(by+Math.sin(a)*16.6)}L${Q(50+Math.cos(a)*20)} ${Q(by+Math.sin(a)*20)}" stroke="${hp}" stroke-width="1.5" stroke-linecap="round"/>`}).join('')
 +`<path d="M37 ${Q(by-7)}Q42 ${Q(by-14)} 51 ${Q(by-14)}" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".7"/>`+[0,72,144,216,288].map(a=>`<ellipse cx="50" cy="${Q(by-5)}" rx="3.3" ry="5" fill="${c1}" opacity=".9" transform="rotate(${a} 50 ${Q(by)})"/>`).join('')+`<circle cx="50" cy="${Q(by)}" r="2.2" fill="${cy}"/>`}
const ppStick=(a,b)=>`<path d="M${a.map(Q).join(' ')}L${b.map(Q).join(' ')}" stroke="#8a6236" stroke-width="1.35" stroke-linecap="round"/><path d="M${a.map(Q).join(' ')}L${b.map(Q).join(' ')}" stroke="#e9c993" stroke-width=".85" stroke-linecap="round"/><circle cx="${Q(b[0])}" cy="${Q(b[1])}" r=".85" fill="#f4deb4" stroke="#8a6236" stroke-width=".2"/>`;
function ppKeys(E,g){const c=E.c1,l=k2Dark(c)?'#08080c':k2D(c,.5),hi=k2W(c,.28);let s=`<path d="M27 91L71 ${Q(g-1)}M73 91L29 ${Q(g-1)}" stroke="#101016" stroke-width="2.6" stroke-linecap="round"/><path d="M27 91L71 ${Q(g-1)}M73 91L29 ${Q(g-1)}" stroke="#4a4b58" stroke-width="1.1" stroke-linecap="round"/><path d="M23 ${Q(g)}H35M65 ${Q(g)}H77" stroke="#101016" stroke-width="2.2" stroke-linecap="round"/><circle cx="50" cy="${Q((91+g-1)/2)}" r="1.6" fill="${PP_SV}" stroke="#101016" stroke-width=".4"/>`;
 s+=k2P('M14 76.4H86L88.6 86.6H11.4Z',E.f,l,.45)+k2P('M11.4 86.6H88.6V92.2Q88.6 93.2 87.6 93.2H12.4Q11.4 93.2 11.4 92.2Z',k2Dark(c)?mixc(c,'#000',.25):k2D(c,.18),l,.45);
 const n=30,X=(t,y)=>{const w=35+(y-77.2)*.26;return Q(50-w+2*w*t)};s+=k2P(`M${X(0,77.2)} 77.2H${X(1,77.2)}L${X(1,82.2)} 82.2H${X(0,82.2)}Z`,E.c2,'#5b5866',.25);
 for(let i=1;i<n;i++)s+=`<path d="M${X(i/n,77.2)} 77.2L${X(i/n,82.2)} 82.2" stroke="#8d8a98" stroke-width=".16"/>`;
 // the player's side is at the top: black keys grow from the panel side
 for(let i=0;i<n;i++)if([0,1,3,4,5].includes(i%7)&&i<n-1){const t=(i+1)/n;s+=`<path d="M${Q(X(t,82.2)-.72)} 82.2L${Q(X(t,79.2)-.64)} 79.2H${Q(X(t,79.2)+.64)}L${Q(X(t,82.2)+.72)} 82.2Z" fill="#15141b"/>`}
 s+=`<path d="M${X(0,82.7)} 82.7H${X(1,82.7)}" stroke="${E.c3}" stroke-width=".7"/><rect x="42" y="83.6" width="11" height="2" rx=".4" fill="#9fd8e8" stroke="#08080c" stroke-width=".2"/>`+[20,23,26,29,58,61,64,67].map(x=>`<circle cx="${x}" cy="84.7" r=".75" fill="${hi}" stroke="#08080c" stroke-width=".18"/>`).join('')+[71,73.6,76.2,78.8].map(x=>`<rect x="${x}" y="84" width="1.8" height="1.2" rx=".3" fill="${E.c3}" opacity=".9"/>`).join('');
 return s+`<path d="M13 87.6H87" stroke="${hi}" stroke-width=".4" opacity=".7"/><path d="M42 90.4h16" stroke="${hi}" stroke-width=".9" stroke-linecap="round"/>`+[18,22,78,82].map(x=>`<circle cx="${x}" cy="90.4" r=".7" fill="#08080c" stroke="${hi}" stroke-width=".2"/>`).join('')}
// microphone on a stand: head at (x,y), the handle points to a (degrees, 0 = straight down)
const ppMicHd=(x,y,a,E)=>{const b=E.c2;return`<g transform="translate(${Q(x)} ${Q(y)}) rotate(${a})"><path d="M-1.35 2L-.95 10.4H.95L1.35 2Z" fill="#26242e" stroke="#0d0c12" stroke-width=".25"/><path d="M-.5 3V9.6" stroke="#fff" stroke-width=".3" opacity=".4"/><circle r="2.35" fill="${b}" stroke="${k2D(b,.45)}" stroke-width=".35"/><path d="M-2 -1Q0 -.2 2 -1M-2.2 .6Q0 1.4 2.2 .6M-1 -2Q-.4 0 -1 2M1 -2Q.4 0 1 2" stroke="${k2D(b,.35)}" stroke-width=".2" fill="none"/><path d="M-1.9 1.5H1.9" stroke="${k2D(b,.3)}" stroke-width=".7"/><circle cx="-.8" cy="-.9" r=".6" fill="#fff" opacity=".7"/></g>`};
const ppPole=(x0,y0,x1,y1,w,c)=>`<path d="M${Q(x0)} ${Q(y0)}L${Q(x1)} ${Q(y1)}" stroke="${k2Dark(c)?'#05050a':k2D(c,.5)}" stroke-width="${Q(w+.5)}" stroke-linecap="round"/><path d="M${Q(x0)} ${Q(y0)}L${Q(x1)} ${Q(y1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${Q(x0-w*.2)} ${Q(y0)}L${Q(x1-w*.2)} ${Q(y1)}" stroke="#fff" stroke-width="${Q(w*.22)}" opacity=".4"/>`;
const ppTri=(x,g,c)=>ppPole(x,g-9,x-10,g+1.6,1,c)+ppPole(x,g-9,x+10,g+1.6,1,c)+ppPole(x,g-9,x+1.6,g+3.4,1,c)+`<circle cx="${x}" cy="${Q(g-9)}" r="1.5" fill="${c}" stroke="#05050a" stroke-width=".3"/>`;
const ppBaseR=(x,g,c)=>`<ellipse cx="${x}" cy="${Q(g+1.4)}" rx="9" ry="2.6" fill="${k2D(c,.3)}" stroke="#05050a" stroke-width=".35"/><ellipse cx="${x}" cy="${Q(g+.5)}" rx="9" ry="2.5" fill="${c}" stroke="#05050a" stroke-width=".35"/><path d="M${x-6} ${Q(g-.2)}Q${x} ${Q(g-1.6)} ${x+5} ${Q(g-.4)}" stroke="#fff" stroke-width=".4" fill="none" opacity=".45"/>`;
const PP_MY=39.4;
function ppStraight(E,g,dy){const y=PP_MY+dy,c=E.c1,jy=(y+g)/2+4;return ppPole(50,g,50,jy,1.7,c)+ppPole(50,jy,50,y+11,1.15,c)+`<rect x="48.7" y="${Q(jy-2)}" width="2.6" height="4" rx=".7" fill="${E.c3}" stroke="#05050a" stroke-width=".25"/>`+(E.v==1?ppTri(50,g,c):ppBaseR(50,g,c))+`<rect x="48.6" y="${Q(y+7.6)}" width="2.8" height="4" rx=".8" fill="${E.c3}" stroke="#05050a" stroke-width=".25"/>`+ppMicHd(50,y,0,E)}
function ppBoom(E,g,dy){const y=PP_MY+dy,c=E.c1,x=23,jy=y+23,mx=48.6,my=y+.6,a=Math.atan2(jy-(my+7),x-(mx-5));return ppTri(x,g,c)+ppPole(x,g-9,x,(jy+g)/2,1.7,c)+ppPole(x,(jy+g)/2,x,jy,1.15,c)+ppPole(x-7.6,jy+5.2,42.6,y+8.6,1.05,c)+k2P(`M${x-9.6} ${Q(jy+5.2)}l3.4 -2.3 1.5 2.2 -3.4 2.3Z`,k2D(c,.1),'#05050a',.3)+`<rect x="${Q((x+42)/2-1.4)}" y="${Q((jy+y+8.6)/2-1.6)}" width="2.8" height="3" rx=".6" fill="${E.c3}" stroke="#05050a" stroke-width=".25" transform="rotate(-37 ${Q((x+42)/2)} ${Q((jy+y+8.6)/2)})"/><circle cx="${x}" cy="${Q(jy)}" r="1.7" fill="${E.c3}" stroke="#05050a" stroke-width=".3"/>`+ppMicHd(mx,my,42,E)}
// ---- catalogue -------------------------------------------------------------------------------------------------------------------
ppAdd('ppeguitar','Electric guitar',['#d3202f','#ffffff','#c98a4e'],{pose:()=>40,crop:'14 30 80 80'});
ppAdd('ppaguitar','Acoustic guitar',['#d58a3c','#2a1410','#d9b27c'],{pose:v=>v==1?42:41,vars:['On a stool','Standing with strap'],crop:'10 30 84 100'});
ppAdd('ppbass','Electric bass',['#c9742c','#2a1410','#e2b878'],{pose:()=>43,crop:'12 28 84 84'});
ppAdd('ppdrums','Drum kit',['#b01f2e','#fbf7ee','#e2bb4c'],{pose:()=>44,crop:'2 60 96 130'});
ppAdd('ppkeys','Keyboard',['#1b1a22','#fdfbf6','#e2455f'],{pose:()=>45,crop:'6 34 88 154'});
ppAdd('ppstand','Mic stand (straight)',['#1d1c24','#c9ced8','#8b8f9c'],{mic:1,vars:['Round base','Tripod base'],crop:'10 10 80 180'});
ppAdd('ppboom','Mic stand (boom arm)',['#1d1c24','#c9ced8','#8b8f9c'],{mic:1,crop:'10 10 80 180'});
// ---- composing the figure (called by figBuild) ---------------------------------------------------------------------------------
function ppFig(cd,B,D,sk,id){const ik=ppInst(cd),mk=ppMic(cd);if(!ik&&!mk)return null;const g=N2(80+94*D.lf+9.4),R={defs:'',open:'',arms:B.arms,front:'',close:''},defs=[],EE=k=>czxE(cd.prop[k],CZX[k],id,'P'+k,defs);let dy=0;
 if(ik){const E=EE(ik),gl=B.O&&B.O.glove&&/^#/.test(B.O.glove)?B.O.glove:null;
  if(ik=='ppeguitar'||ik=='ppbass'||ik=='ppaguitar'){const k=ik=='ppeguitar'?'eg':ik=='ppbass'?'bs':'ag',o=PP_G[k],st=ik!='ppaguitar'||E.v==1;
   const art=k=='eg'?ppElectric(E):k=='bs'?ppBass(E,E.id):ppAcoustic(E,E.id);
   R.arms=(st?ppStrap(o,k=='ag'?8:12.4,k=='ag'?-8.6:-10.4,k=='eg'?'#f3efe6':'#1a1920',k=='bs'):'')+B.aR+ppAt(o,art)+B.aL+ppFing(o,k=='bs'?38:k=='ag'?31:33,1.5,sk,gl);if(ik=='ppaguitar'&&E.v!=1)R.open=ppStool(g)}
  else if(ik=='ppdrums'){dy=N2(g-137.4);const T=`<g transform="translate(0 ${dy})">`;R.open=T;R.close='</g>';
   const h=NPOSE[44](),p=(s,q)=>{const e=ep(s[0],s[1],18.6,q[0]);return ep(e[0],e[1],18.4,q[1])},a=p(SHL,h[1]),b=p(SHR,h[2]);
   R.arms='</g>'+ppDrums(E,g)+T+ppStick([a[0]-1.5,a[1]-2.4],[a[0]+9.4,a[1]+9.4])+ppStick([b[0]+1.6,b[1]-2.4],[b[0]+8,b[1]+15.6])+B.arms}
  else if(ik=='ppkeys')R.arms=ppKeys(E,g)+B.arms}
 if(mk){const E=EE(mk);R.front=mk=='ppboom'?ppBoom(E,g,dy):ppStraight(E,g,dy)}
 R.defs=defs.join('');return R}
// an instrument decides the pose; instrument or mic stand: nothing is held in the hand
{const f=figBuild;figBuild=function(m,l,id){const cd=ppCd(m,l),ik=ppInst(cd);if(ik){const v=cd.prop[ik].v|0;l={...l,pose:PP[ik].pose(v),prop:0,_pp:1}}else if(ppMic(cd))l={...l,prop:l.prop==1?0:l.prop,_pp:1,_nomic:1};return f.call(this,m,l,id)}}

// =====================================================================================
//  Garments of the photos: tartans, blazer, bib / striped shirts, sleeves, collar, tie, ribbon, gathered tartan mini
// =====================================================================================
const PP_BIAS=(W,g)=>`<g transform="rotate(45)">${g(W*Math.SQRT1_2)}</g>`;
const ppBand=(p,x,w,c,o)=>{let d='';for(let i=-2;i<3;i++)d+=`M${Q(x+i*p)} ${Q(-2.2*p)}V${Q(2.6*p)}M${Q(-2.2*p)} ${Q(x+i*p)}H${Q(2.6*p)}`;return`<path d="${d}" stroke="${c}" stroke-width="${w}" opacity="${o}" fill="none"/>`};
// red ground, wide faded band edged in dark navy, thin yellow line in the band, thin white line in the red field
czxPatAdd('pptart','Stage tartan (diagonal)',8,(c,d)=>PP_BIAS(8,p=>ppBand(p,1.3,2,mixc(c,'#b9ad92',.72),.58)+ppBand(p,.24,.44,c,.8)+ppBand(p,2.36,.44,c,.8)+ppBand(p,1.3,.2,d,1)+ppBand(p,4.1,.22,c,.55)+ppBand(p,3.75,.13,'#ffffff',.55)));
// dark ground with paired red lines, thin yellow and white
czxPatAdd('pptartd','Dark stage tartan',9,(c,d)=>`<path d="M0 1.6H9M1.6 0V9" stroke="${mixc(c,'#000',.1)}" stroke-width="1.5" opacity=".62"/><path d="M0 4.4H9M4.4 0V9" stroke="${c}" stroke-width=".42"/><path d="M0 5.4H9M5.4 0V9" stroke="${c}" stroke-width=".42"/><path d="M0 7.4H9M7.4 0V9" stroke="${d}" stroke-width=".24"/><path d="M0 1.6H9M1.6 0V9" stroke="${d}" stroke-width=".18"/><path d="M0 .2H9M.2 0V9" stroke="#000" stroke-width=".9" opacity=".35"/>`);
const PP_RED='#c2182a',PP_NV='#1c2036',PP_YL='#ecd993',PP_TT={pat:'pptart',pc:PP_NV,dc:PP_YL,pd:1};
// trims are always cut from the tartan; their ground colour is a colour of the piece
const ppTr=(c,ps=.62,pat='pptart')=>{const k=/^#[0-9a-f]{6}$/i.test(c||'')?c:PP_RED,dk=pat=='pptartd',r=czPat('§pt'+pat.slice(6)+k.slice(1)+Math.round(ps*100),{c1:k,pc:dk?PP_RED:PP_NV,dc:PP_YL,pat,ps,pd:1});return{d:`<defs>${r.d}</defs>`,f:r.f,l:k2D(k,.5)}};
// ---- blazer -----------------------------------------------------------------------------------------------------------------------
CZX_SLV.ppslim=(J,a,b,O)=>{const[F,s]=k2Base(J,O,t=>.95+t*.35,.92,0);return s+k2S(F.cross(.885),O.sln,.26,'opacity=".6"')+[.86,.88].map(t=>{const p=F.at(t,.62);return k2Btn(p.x,p.y,.34,'#8f8c86')}).join('')};
// gathered strip: rippling edges, short gathers from the stitch line in the middle
const ppRuf=(X,y0,y1,w,f,l)=>{const n=30,st=(y1-y0)/n,rip=(y,p)=>w*(1+.2*Math.sin(y*2.05+p)+.1*Math.sin(y*3.7+p*2)),A=[],Z=[];for(let i=0;i<=n;i++){const y=y0+i*st;A.push(`${Q(X(y)-rip(y,0))} ${Q(y)}`);Z.unshift(`${Q(X(y)+rip(y,2.4))} ${Q(y+.3)}`)}
 let m='',h='';for(let y=y0+.8,i=0;y<y1-.8;y+=1.32,i++){const a=X(y);m+=`M${Q(a-.15)} ${Q(y)}Q${Q(a-w*.5)} ${Q(y-.35)} ${Q(a-rip(y,0)*(i%2?.9:.62))} ${Q(y+.5)}M${Q(a+.15)} ${Q(y+.5)}Q${Q(a+w*.5)} ${Q(y+.1)} ${Q(a+rip(y,2.4)*(i%2?.6:.9))} ${Q(y+.95)}`;if(i%2)h+=`M${Q(a-w*.35)} ${Q(y+.5)}L${Q(a-w*.75)} ${Q(y+.95)}M${Q(a+w*.35)} ${Q(y+1)}L${Q(a+w*.75)} ${Q(y+1.3)}`}
 return k2P('M'+A.join('L')+'L'+Z.join('L')+'Z',f,l,.3)+k2S(m,l,.24,'opacity=".9"')+k2S(h,k2W(/^#/.test(f)?f:'#555a80',.3),.26,'opacity=".7"')};
k2Out('ppblazer','Buttoned stage blazer','#272a45','#333758','#8f8c86',{},(U,f,l0)=>{const v=U.v|0,l=k2Dark(U.c1)?mixc(U.c1,'#000',.55):czLine(U.c1),hi=k2W(U.c1,.16),e=y=>1.35+(y>66?(y-66)*.16:0),y1=75.4;
 const pan=k=>k2P(k2Panel(k,y1,e,k==1?[[7,y1+2.6,-1.3,y1+1.6],[-1.3,61],[5.6,45]]:[[7,y1+2.6,1,y1+1.8],[1,61],[5.6,45]]),f,l,.42);
 const lap=k=>k2P(`M${50-k*5.6} 43.8L${50-k*8.4} 45.4L${50-k*9.6} 50.6L${50-k*7.6} 51.4L${50-k*9} 53.6Q${50-k*5.4} 58 ${k==1?51.3:49} 61.8Q${50-k*3.4} 54.6 ${50-k*5.6} 43.8Z`,U.c1,l,.36)+k2S(`M${50-k*7.6} 51.4L${50-k*4.9} 50.2`,l,.3)+k2S(`M${50-k*8} 53.8Q${50-k*5} 57.4 ${50-k*.8} 60.6`,hi,.24);
 const seam=k=>k2S(`M${Q(50-k*(k2Hw(54)-.4))} 54Q${50-k*6.4} 60 ${50-k*6.4} 66Q${50-k*6.6} 71 ${50-k*8} ${y1+1.2}`,l,.26,'opacity=".75"')+k2S(`M${50-k*3.4} 62Q${50-k*4} 68 ${50-k*3.6} 73`,hi,.3,'opacity=".6"');
 const btn=y=>`<circle cx="50.2" cy="${y}" r="1.08" fill="${U.c3}" stroke="${k2D(U.c3,.55)}" stroke-width=".26"/><circle cx="50.2" cy="${y}" r=".66" fill="none" stroke="${k2W(U.c3,.45)}" stroke-width=".18"/><path d="M50.2 ${y-.42}v.84M49.78 ${y}h.84" stroke="${k2D(U.c3,.5)}" stroke-width=".16"/><circle cx="49.85" cy="${y-.4}" r=".22" fill="#fff" opacity=".8"/>`;
 const rf=k=>ppRuf(y=>50-k*(8.8-Math.max(0,Math.sin((y-50)/22*Math.PI))*1.3),46.8,y1+.8,1.9,U.c2,l);
 return{outer:pan(-1)+pan(1)+seam(1)+seam(-1)+(v==0?rf(-1):v==1?rf(1):v==3?rf(1)+rf(-1):'')+lap(-1)+lap(1)+[63,67.4,71.8].map(btn).join(''),sl:{t:'ppslim',f,l,cuff:U.c1}}},['Ruffle on one side','Ruffle on the other side','No ruffle','Ruffles on both sides']);
// ---- shirts -----------------------------------------------------------------------------------------------------------------------
const ppShirt=(T,f,l,deco,dy=0)=>{const y1=76+dy,e=y=>.6+Math.max(0,Math.sin((y-56)/20*Math.PI))*.55+(y>70?(y-70)*.05:0),b=k2D(T.c3,.1),sd=k=>{let a=[];for(let y=52;y<=y1;y+=3)a.push(`${Q(50-k*(k2Hw(y)+e(y)))} ${Q(y)}`);return a},o='M'+sd(1).join('L')+`Q50 ${y1+1.6} `+sd(-1).reverse().join('L');return{mid:k2P(o+'Z',f,null)+k2S(o,l,.34)+k2S(`M48.7 46V${y1+.6}M51.3 46V${y1+.6}`,l,.24,'opacity=".7"')+k2Fold(l,[[40.8,58,43,69],[59.2,58,57,69],[44.4,64,43.6,y1-1],[56,65,56.6,y1-1]])+deco(y1)+[53.4,58,62.6,67.2,71.8].map(y=>`<circle cx="50" cy="${y}" r=".62" fill="${b}" stroke="${k2D(b,.4)}" stroke-width=".16"/><circle cx="49.8" cy="${y-.2}" r=".17" fill="#fff" opacity=".8"/>`).join('')}};
k2Top('ppbib','Short shirt with striped bib','blouse','#ffffff',PP_NV,'#a81c2c',{},(T,f,l)=>'',(T,f,l)=>ppShirt(T,f,l,()=>[[0,T.c2],[1.15,T.c3],[2.3,T.c2]].map(([o,c],i)=>{const a=(T.v==1?7:7.6)+o*.95,y=58.4+o,r=T.v==1?2+o*.6:6.4+o*.4;return k2S(`M${Q(50-a)} ${Q(46.4+o*.35)}L${Q(50-a)} ${Q(y-r)}Q${Q(50-a)} ${Q(y)} ${Q(50-a+r)} ${Q(y)}H${Q(50+a-r)}Q${Q(50+a)} ${Q(y)} ${Q(50+a)} ${Q(y-r)}V${Q(46.4+o*.35)}`,c,i==1?.62:.5)}).join('')),['Rounded bib','Square bib']);
k2Top('ppstrip','Short shirt with vertical stripes','blouse','#f9dfe2','#a81c2c',PP_NV,{},(T,f,l)=>'',(T,f,l)=>ppShirt(T,f,l,y1=>[1,-1].map(k=>[[0,T.c2],[1.15,T.c3],[2.3,T.c2]].map(([o,c])=>k2S(`M${Q(50-k*(6.2+o))} ${Q(46.2+o*.35)}Q${Q(50-k*(5.2+o))} 58 ${Q(50-k*(5.8+o))} 66Q${Q(50-k*(6.2+o))} 71 ${Q(50-k*(6.6+o))} ${y1+.5}`,c,.46)).join('')).join('')));
k2Top('ppplain','Short shirt, small red buttons','blouse','#ffffff','#ffffff','#a81c2c',{},(T,f,l)=>'',(T,f,l)=>ppShirt(T,f,l,()=>T.v==1?[1,-1].map(k=>k2S(`M${50-k*3.4} 46V75M${50-k*4.8} 46V75`,l,.24,'opacity=".8"')).join(''):''),['Plain','Pintucks']);
// ---- collar -----------------------------------------------------------------------------------------------------------------------
CZX_COL.ppcol=(C,f,l)=>[1,-1].map(k=>k2P(`M${50-k*4.4} 42.6Q${50-k*6.8} 43.6 ${50-k*7.9} 46.4L${50-k*5.4} 52.4L${50-k*.3} 48.2Q${50-k*2.9} 46.2 ${50-k*4.4} 42.6Z`,f,l,.36)+(C.v==1?k2S(`M${50-k*7.1} 46.4L${50-k*5.2} 51.1L${50-k*1.2} 48`,C.c2,.42)+k2S(`M${50-k*6.2} 46.2L${50-k*5} 49.6L${50-k*2} 47.6`,C.c3,.36):k2S(`M${50-k*7.2} 46.5L${50-k*5.2} 51.4`,l,.16,'opacity=".6"'))).join('');
k2Def('collar','ppcol','Pointed shirt collar','#ffffff',PP_NV,'#a81c2c',{},['Plain','Striped edge']);
// ---- sleeves (tartan trims are cut from colour 2) --------------------------------------------------------------------------------
const ppFr=(F,t0,t1,f,l,n=7)=>{let a='M'+F.pt(t0,-1.02),b='';for(let i=0;i<=n;i++)a+='L'+F.pt(t0,-1.02+2.04*i/n);for(let i=n;i>0;i--){const u=-1.16+2.32*i/n,m=-1.16+2.32*(i-.5)/n,z=-1.16+2.32*(i-1)/n;b+=(i==n?'L'+F.pt(t1,u):'')+`Q${F.pt(t1+.03,m)} ${F.pt(t1-(i%2?.012:0),z)}`}
 return k2P(a+b+'Z',f,l,.3)+[...Array(n-1)].map((_,i)=>k2S(`M${F.pt(t0,-1.02+2.04*(i+1)/n)}L${F.pt(t1-.006,-1.16+2.32*(i+1)/n)}`,l,.2,'opacity=".7"')).join('')};
const ppCapF=(J,g=1.2)=>k2Arm(J,t=>g+t*4.6);
CZX_SLV.ppfrill=(J,a,b,O)=>{const F=ppCapF(J),T=ppTr(O.cuff);return T.d+`<path d="${F.tube(0,.2,0,.4)}" fill="${O.sc}" stroke="${O.sln}" stroke-width=".32"/>`+k2Wr(F,O.sln,[[.1,-.8,-.1]])+ppFr(F,.185,.265,T.f,T.l)};
CZX_SLV.ppcap=(J,a,b,O)=>{const F=ppCapF(J,1.4);return`<path d="${F.tube(0,.22,0,.4)}" fill="${O.sc}" stroke="${O.sln}" stroke-width=".34"/>`+k2S(F.cross(.2),O.sln,.26)+k2Wr(F,O.sln,[[.05,-.6,-.4,.05],[.05,.4,.6,.05]])};
CZX_SLV.ppcuffed=(J,a,b,O)=>{const F=k2Arm(J,t=>1.3+t*3),T=ppTr(O.cuff);return T.d+`<path d="${F.tube(0,.3,0,.4)}" fill="${O.sc}" stroke="${O.sln}" stroke-width=".32"/>`+k2Wr(F,O.sln,[[.12,-.8,.1]])+`<path d="${F.tube(.21,.345,.35,.4)}" fill="${T.f}" stroke="${T.l}" stroke-width=".32"/>`+k2S(F.cross(.225,.012,1.06),T.l,.22)};
CZX_SLV.pppuff=(J,a,b,O)=>{const F=k2Arm(J,t=>1.2+Math.sin(Math.min(1,t/.27)*Math.PI)*2+t*1.6),T=k2D(O.cuff,.35);return`<path d="${F.tube(0,.27,0,.35)}" fill="${O.sc}" stroke="${O.sln}" stroke-width=".32"/>`+k2S([-.6,-.2,.2,.6].map(u=>`M${F.pt(.205,u*.9)}L${F.pt(.255,u)}M${F.pt(.02,u)}L${F.pt(.07,u*.9)}`).join(''),O.sln,.22,'opacity=".7"')+`<path d="${F.tube(.25,.275,.12,.12)}" fill="${O.cuff}" stroke="${T}" stroke-width=".2"/>`};
k2Def('sleeve','ppfrill','Cap sleeves with tartan frill','#ffffff',PP_RED,'#f3c35c');k2Def('sleeve','ppcap','Tartan cap sleeves',PP_RED,PP_RED,'#f3c35c',{...PP_TT,ps:.75});k2Def('sleeve','ppcuffed','Short sleeves, wide tartan cuff','#ffffff',PP_RED,'#f3c35c');k2Def('sleeve','pppuff','Short puff with piping','#ffffff','#7d1626','#f3c35c');
// ---- tie & ribbon ------------------------------------------------------------------------------------------------------------------
const PP_ND={pat:'pptart',pc:PP_NV,dc:PP_YL,pd:1,ps:.66};
k2A('nck','pptie','Tartan necktie',{ay:52,z:'mid',zs:['mid','front','over','back'],vars:['Long, over the shirt','Loose, under a blazer','Long, swung to the side'],...PP_ND},[PP_RED,PP_NV,PP_YL],E=>{const l=k2D(E.c1,.55),f=E.f;
 if(E.v==1)return[1,-1].map(k=>k2P(`M${50-k*7} 47L${50-k*4.6} 46L${50+k*.6} 55.4L${50-k*1.8} 57Z`,f,l,.32)).join('')+k2P('M48.6 58L47.4 66L49.4 67.4L50.8 58Z',f,l,.3)+k2P('M49.4 57L52.4 57L53.6 67.6L51.2 69.6L49.8 67.4Z',f,l,.34)+k2P('M47.9 54.4L52.1 54.4L51.6 58.4L48.6 58.4Z',f,l,.34);
 const s=E.v==2,op=typeof NK_ON!='undefined'&&NK_ON;return(op?`<g transform="translate(0 ${Q(op-.6)}) scale(1 .86) translate(0 -48.8)">`:k2P('M46.4 45.6L48.4 44.8L51 49.6L48.8 50.8ZM53.6 45.6L51.6 44.8L49 49.6L51.2 50.8Z',f,l,.3))+k2P(s?'M49 51.6L51.2 51.6Q50 62 46 71.6L42.8 73.6L42 70Q46.6 61 49 51.6Z':'M49 51.6H51L52.7 71.2L50.4 74.8L47.6 71.4Z',f,l,.36)+k2S(s?'M49.6 53Q48.6 62 44.6 70':'M49.7 53L49.2 70',k2W(E.c1,.4),.26,'opacity=".6"')+k2P('M48.2 48.8H51.8L51.3 52.4H48.7Z',f,l,.34)+(op?'</g>':'')});
k2A('nck','ppribbon','Long tartan ribbon bow',{ay:51,z:'front',vars:['Bow with long tails','Short tails','Untied, hanging loose'],...PP_ND},[PP_RED,PP_NV,PP_YL],E=>{const l=k2D(E.c1,.55),f=E.f,t=(d)=>k2P(d,f,l,.3);
 if(E.v==2)return t('M45.6 45.4L47.4 44.8Q50 49.6 48.2 56Q46.6 62 48.4 69L46.6 70.2Q44.8 62 46.4 55Q47.6 50 45.6 45.4Z')+t('M54.4 45.4L52.6 44.8Q50.4 49.4 51.4 57Q53.4 64 51.6 73L53.6 73.6Q55.4 64 53.2 56.4Q52 50 54.4 45.4Z');
 const z=E.v==1?.52:1,y=v=>Q(51+(v-51)*z);return t(`M49.4 51Q47 ${y(57)} 48.4 ${y(63)}Q49 ${y(67)} 47.6 ${y(70.6)}L49.8 ${y(71.6)}Q51 ${y(66)} 50 ${y(62)}Q49.4 ${y(57)} 50.8 51.4Z`)+t(`M50 51Q53.4 ${y(57)} 51.8 ${y(63)}Q50.8 ${y(69)} 52 ${y(74.4)}L54 ${y(73.6)}Q52.8 ${y(68)} 53.8 ${y(63)}Q54.6 ${y(56)} 51 51Z`)
  +t('M50 50.6Q46.8 46.6 43.8 47.4Q42.4 49 43.4 52Q46 53.8 50 50.6Z')+t('M50 50.6Q53.2 46.6 56.2 47.4Q57.6 49 56.6 52Q54 53.8 50 50.6Z')+k2S('M49 50.4Q46.8 49 45 49.4M51 50.4Q53.2 49 55 49.4',l,.28)+t('M49 49.2H51.2L51.4 52.2H48.8Z')});
// ---- gathered tartan mini: cut in gores, the check follows every fold ------------------------------------------------------
const PP_W=[[69,0],[72,2.6],[76,5.2],[82,8.4],[88,10.4],[93,11],[96,10.4]];
k2Bot('ppskirt','Gathered tartan mini',PP_RED,PP_NV,PP_YL,{...PP_TT,ps:1.1},(B,f,l0,id)=>{const v=B.v|0,l=k2D(B.c1,.62),w0=k2Hw(69)+.5,n=8,Y=PP_W.map(z=>z[0]),W=PP_W.map(z=>w0+z[1]),dk=PP_NV,sol=!B.pat||B.pat=='solid';let defs='',s='';
 const X=(t,i)=>50+(2*t-1)*W[i],hy=t=>Math.sin(Math.PI*t)*2.4,P=(t,i)=>`${Q(X(t,i))} ${Q(Y[i]+hy(t)*(i/6))}`,edge=(t,r)=>{const A=Y.map((_,i)=>P(t,i));return(r?A.reverse():A).join('L')};
 const hem=(a,b)=>`Q${Q(50+(a+b-1)*W[6]*1.02)} ${Q(96+hy((a+b)/2)+1.9)} ${P(b,6)}`;
 const dark=id+'ppd';for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,m=(a+b)/2,dp=v==1&&i<3,gid=id+'pg'+i,pr=Q(-(2*m-1)*30+(i%2?5:-5)),q=dp?czPat(gid,{...B,c1:/^#/.test(B.c2||'')?B.c2:dk,pat:'pptartd',pc:PP_RED,dc:B.dc||PP_YL,ps:.95,pd:1,pr:Q(pr+14)}):czPat(gid,{...B,pr:Q((+B.pr||0)+pr)});if(q.d)defs+=q.d;
  s+=`<path d="M${edge(a)}${hem(a,b)}L${edge(b,1)}Z" fill="${q.f}"/>`}
 // folds
 for(let i=1;i<n;i++){const t=i/n;s+=`<path d="M${edge(t)}L${Q(X(t+.035,6))} ${Q(96+hy(t))}L${Q(X(t+.045,4))} ${Q(88+hy(t)*.7)}Z" fill="#14060c" opacity=".34"/>`+k2S(`M${edge(t)}`,l,.26,'opacity=".7"')+k2S(`M${P(t+.06,1)}L${P(t+.06,3)}`,'#fff',.4,'opacity=".14"')}
 for(let i=0;i<n;i++)s+=k2S(`M${P((i+.5)/n,0)}L${P((i+.45)/n,2)}`,l,.28,'opacity=".6"');
 let o=`M${edge(0)}`;for(let i=0;i<n;i++)o+=hem(i/n,(i+1)/n);o+='L'+edge(1,1);s+=k2S(o,l,.42);
 if(v==2){const z=[];for(let i=0;i<=16;i++)z.push(i/16);let u='M'+P(0,6),b='';z.forEach(t=>u+=`L${Q(X(t,6))} ${Q(95.4+hy(t)+Math.sin(Math.PI*((t*n)%1))*1)}`);for(let i=16;i>0;i--)b+=(i==16?`L${Q(X(1,6)+.6)} ${Q(98.6)}`:'')+`Q${Q(X((i-.5)/16,6)*1.0)} ${Q(100.6+hy((i-.5)/16))} ${Q(X((i-1)/16,6)-(i==1?.6:0))} ${Q(98.6+hy((i-1)/16))}`;s+=k2P(u+b+'Z',f,l,.34)+[...Array(15)].map((_,i)=>k2S(`M${Q(X((i+1)/16,6))} ${Q(96.4+hy((i+1)/16))}v2.2`,l,.2,'opacity=".7"')).join('')}
 if(v==3){s+=`<path d="M${P(.72,0)}Q${P(.86,3)} ${P(.6,6)}" stroke="#14060c" stroke-width="1.4" opacity=".28" fill="none" transform="translate(.8 .2)"/>`+k2S(`M${P(.72,0)}Q${P(.86,3)} ${P(.6,6)}`,l,.42)+bowS(Q(X(.78,2)),80,.8,B.c2,k2D(B.c2,.5))}
 s+=k2P(`M${Q(50-w0)} 68.6Q50 69.8 ${Q(50+w0)} 68.6V70.6Q50 71.8 ${Q(50-w0)} 70.6Z`,f,l,.3);
 return{svg:(defs?`<defs>${defs}</defs>`:'')+s,hem:v==2?99:96}},['Gathered','Dark panel on one side','Small frill on the hem','Wrap front with a side bow']);
