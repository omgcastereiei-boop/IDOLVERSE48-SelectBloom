// =====================================================================================
//  Gradients with 2-8 colours for every piece (editor: js/ui/cz-grad-ui.js)
//  piece.pat='gradient' · colours: c1, pc, then gc:['#..',…] (the extra ones) · pr = angle
//  ga: 'l' straight / 'r' round · gh:1 = clear colour bands. Pieces without gc / ga / gh keep the old two-colour look.
// =====================================================================================
const czGrOn=P=>!!P&&P.pat=='gradient'&&!!((P.gc&&P.gc.length)||P.ga||P.gh);
const czGrStops=P=>[P.c1||'#ffffff',P.pc||'#ffffff',...(Array.isArray(P.gc)?P.gc:[])].slice(0,8);
{const f=czPat;czPat=function(pid,P){const r=f.apply(this,arguments);if(!czGrOn(P))return r;const id=pid+'MG',C=czGrStops(P),n=C.length,
  op=1-Math.max(0,Math.min(.85,+P.tr||0)),oa=op<1?` stop-opacity="${N2(op)}"`:'',st=(o,c)=>`<stop offset="${N2(o)}" stop-color="${c}"${oa}/>`;
 const s=P.gh?C.map((c,i)=>st(i/n,c)+st((i+1)/n,c)).join(''):n==2?st(0,C[0])+st(.3+(1-(P.pd??.75))*.4,C[0])+st(1,C[1]):C.map((c,i)=>st(i/(n-1),c)).join('');
 if(P.ga=='r')return{f:`url(#${id})`,d:`<radialGradient id="${id}" cx=".5" cy=".5" r=".62">${s}</radialGradient>`};
 const a=(+P.pr||0)*Math.PI/180,x=Math.sin(a),y=Math.cos(a),L=(Math.abs(x)+Math.abs(y))/2,q=v=>v.toFixed(3);
 return{f:`url(#${id})`,d:`<linearGradient id="${id}" x1="${q(.5-x*L)}" y1="${q(.5-y*L)}" x2="${q(.5+x*L)}" y2="${q(.5+y*L)}">${s}</linearGradient>`}}}
