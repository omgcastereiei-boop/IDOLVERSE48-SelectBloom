// MV studio set from the player's photo: a television studio with two ring trusses, a mirror ball, bead curtains and a
// glossy black-and-white checkered floor. Studio lighting presets change the colour of the beams.
MVX.add({id:'ringtruss',n:'Mirror Ball Ring Stage',cat:'s_ret',type:'studio',cost:'st3',city:'Tokyo studio lot',d:K=>{const W=320,H=180,Y=112,r=K.rnd(77),n1=v=>v.toFixed(1);let s=K.R(0,0,W,Y+2,K.lg(['#07060c','#141528','#2c2440']));
 const col=K.S=='neon'?['#ff4fd8','#3ae0ff','#b06aff','#ff4fd8','#3ae0ff','#b06aff','#ff4fd8']:K.S=='warm'?['#ffb45a','#ffd27a','#ff8f5a','#fff0c8','#ffb45a','#ffd27a','#ff8f5a']:K.S=='cool'?['#7ab8ff','#a8c8ff','#8f9cff','#eef6ff','#7ab8ff','#a8c8ff','#8f9cff']:['#ff8a5a','#e85a9a','#5fd07a','#f4fbff','#5aa8ff','#b06ae0','#ffb45a'];
 // grid of the studio ceiling
 for(let i=0;i<9;i++)s+=K.L(`M0 ${n1(3+i*3.2)}H320`,'#2a2836',.5,'opacity=".7"');for(let i=0;i<17;i++)s+=K.L(`M${i*20} 0V26`,'#2a2836',.5,'opacity=".6"');
 // glowing walls: triangles of textured yellow and the colour wash behind them
 [[60,'#c88a3a'],[160,'#6a78c8'],[262,'#c89a3a']].forEach(([x,c])=>{s+=K.C(x,96,62,K.rg(c,.5))});
 [[70,34,46],[126,26,34],[250,34,46],[196,26,34]].forEach(([x,w,h],j)=>{const id=`M${x-w} ${Y}L${x} ${Y-h}L${x+w} ${Y}Z`;s+=K.P(id,K.lg(j%2?['#8f9a2a','#e8e05a']:['#b8a82c','#fff07a']),'opacity=".85"');for(let i=0;i<34;i++){const v=r(),u=(r()*2-1)*v;s+=K.R(x+u*w*.92,Y-h+v*h*.96,2.2,1.1,i%2?'#fffbd0':'#8f8420','opacity=".5"')}s+=K.L(id,'#8f8a86',2.4)+K.L(id,'#d8d4cc',.8)});
 // straight truss: a ladder between two points
 const lad=(x0,y0,x1,y1,w,n,c='#cfc8bd')=>{const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),nx=-dy/L*w/2,ny=dx/L*w/2;let z=`M${n1(x0+nx)} ${n1(y0+ny)}L${n1(x1+nx)} ${n1(y1+ny)}M${n1(x0-nx)} ${n1(y0-ny)}L${n1(x1-nx)} ${n1(y1-ny)}`;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,k=i%2?1:-1;z+=`M${n1(x0+dx*a+nx*k)} ${n1(y0+dy*a+ny*k)}L${n1(x0+dx*b-nx*k)} ${n1(y0+dy*b-ny*k)}`}return K.L(z,'#1a1620',1.8)+K.L(z,c,.9)};
 s+=lad(112,18,112,Y,6,14,'#8f8a92')+lad(208,18,208,Y,6,14,'#8f8a92');
 // beams from the ceiling
 [[42,20,-16],[84,16,8],[124,12,-6],[160,10,0],[196,12,6],[236,16,-8],[278,20,16]].forEach(([x,y,d],i)=>{s+=K.beam(x,y,x+d*1.9,Y+6,40,col[i],.2)+K.beam(x,y,x+d*1.9,Y+6,17,col[i],.24)});
 // floor
 const hz=Y,vp=160;s+=K.R(0,hz,W,H-hz,'#0c0b12');const ys=[0,.045,.11,.2,.32,.48,.69,1].map(t=>hz+(H-hz)*t),X=(i,y)=>vp+(i*46)*(.2+(y-hz)/(H-hz)*1.25);
 for(let k=0;k<7;k++)for(let i=-15;i<15;i++){if((i+k)%2)continue;const a=ys[k],b=ys[k+1],p=[X(i,a),X(i+1,a),X(i+1,b),X(i,b)];if(p[1]<-4&&p[2]<-4||p[0]>324&&p[3]>324)continue;s+=K.P(`M${n1(p[0])} ${n1(a)}L${n1(p[1])} ${n1(a)}L${n1(p[2])} ${n1(b)}L${n1(p[3])} ${n1(b)}Z`,k<2?'#b9b2c4':k<4?'#dcd6e2':'#f3eff4')}
 // reflections on the gloss
 [[42,col[0]],[110,col[2]],[160,'#ffffff'],[212,col[4]],[278,col[6]]].forEach(([x,c])=>{s+=K.P(`M${x-9} ${hz}H${x+9}L${x+(x-160)*.35+24} ${H}H${x+(x-160)*.35-24}Z`,c,'opacity=".2"')});s+=K.R(0,hz,W,H-hz,K.lg(['#1a1428','#ffffff']),'opacity=".14"')+K.L(`M0 ${hz}H320`,'#efe6f6',1,'opacity=".6"');
 // crystal bead curtains, gathered towards the wings
 const beads=(x0,x1,b0,b1,yb,n)=>{let z='';for(let i=0;i<n;i++){const t=i/(n-1),a=x0+(x1-x0)*t,b=b0+(b1-b0)*t;for(let j=0;j<26;j++){const u=j/25,x=a+(b-a)*u*u,y=4+(yb-4)*u;z+=`M${n1(x)} ${n1(y)}h.01`}}return K.L(z,'#fff',2.6,'stroke-linecap="round" opacity=".16"')+K.L(z,'#e6e2f2',1.5,'stroke-linecap="round" opacity=".9"')};
 s+=beads(0,50,-6,10,Y+8,10)+beads(320,270,326,310,Y+8,10)+beads(94,112,86,96,Y-4,5)+beads(226,208,234,224,Y-4,5);
 // ring truss: two ellipses and the bracing between them; the back half is darker
 const ring=(cx,cy,rx,ry,w,h,n)=>{const P=(a,k)=>[cx+Math.cos(a)*(rx+k*w/2),cy+Math.sin(a)*(ry+k*h/2)],half=(a0,a1,c,d,m)=>{let A='',B='',Z='';for(let i=0;i<=m;i++){const a=a0+(a1-a0)*i/m,p=P(a,1),q=P(a,-1);A+=(i?'L':'M')+p.map(n1).join(' ');B+=(i?'L':'M')+q.map(n1).join(' ');if(i<m){const a2=a0+(a1-a0)*(i+1)/m;Z+='M'+(i%2?p:q).map(n1).join(' ')+'L'+(i%2?P(a2,-1):P(a2,1)).map(n1).join(' ')}Z+='M'+p.map(n1).join(' ')+'L'+q.map(n1).join(' ')}return K.L(A+B+Z,'#120e18',2.5)+K.L(Z,d,.9)+K.L(A+B,c,1.5)};return half(Math.PI,2*Math.PI,'#8f867e','#6f6864',Math.round(n/2))+half(0,Math.PI,'#f1e6d6','#cdbfae',n)};
 s+=ring(160,30,138,46,13,11,30);
 // lamps on the outer ring and at its sides
 const lamp=(x,y,c,k=1)=>K.C(x,y,13*k,K.rg(c,.6))+K.C(x,y,2.6*k,'#fff');
 s+=[[28,44],[292,44]].map(([x,y])=>K.R(x-6,y-9,12,16,'#17141c','rx="2"')+K.R(x-4.500,y+5,9,4,'#2c2833')+lamp(x,y+7,col[x<160?0:6],1.1)).join('');
 s+=ring(160,26,66,24,9,8,20);
 [[126,14],[142,10],[160,9],[178,10],[194,14]].forEach(([x,y],i)=>{s+=lamp(x,y,col[1+i],.95)});[[70,58],[104,68],[216,68],[250,58]].forEach(([x,y],i)=>{s+=K.R(x-3,y-1,6,7,'#17141c','rx="1"')+lamp(x,y+6,col[[0,2,4,6][i]],.7)});
 // mirror ball
 const bx=160,by=58,R=17;s+=K.L(`M${bx} 6V${by-R}`,'#8d8793',1)+K.C(bx,by,34,K.rg('#dfe6ff',.55))+K.C(bx,by,R,'#5a5f7c');for(let j=-5;j<=5;j++){const y=by+j*3,w=Math.sqrt(Math.max(0,R*R-(y-by)*(y-by)));for(let i=-6;i<6;i++){const a=i/6*Math.PI/2,b=(i+1)/6*Math.PI/2,x0=bx+Math.sin(a)*w,x1=bx+Math.sin(b)*w;if(x1-x0<.5)continue;const L=r();s+=K.R(n1(x0+.15),n1(y-1.35),n1(x1-x0-.3),2.7,L>.72?'#ffffff':L>.45?'#b8c4ec':L>.2?'#7d86b4':['#f2b8d6','#a8e8d8','#ffe6a0'][Math.floor(r()*3)])}}
 s+=[[bx-7,by-7,5],[bx+8,by+1,3.4],[bx-1,by+9,2.600]].map(([x,y,k])=>K.P(`M${x} ${y-k*1.6}L${x+k*.22} ${y-k*.22}L${x+k*1.6} ${y}L${x+k*.22} ${y+k*.22}L${x} ${y+k*1.6}L${x-k*.22} ${y+k*.22}L${x-k*1.6} ${y}L${x-k*.22} ${y-k*.22}Z`,'#fff')).join('');
 // spots of light thrown by the ball
 for(let i=0;i<46;i++){const x=r()*W,y=r()<.6?40+r()*72:hz+r()*62;s+=K.E(x,y,1.2+r()*1.4,.7+r()*.7,'#fff',`opacity="${(.18+r()*.35).toFixed(2)}"`)}
 // floor lamps in front of the wall
 [[52,Y-1],[96,Y-3],[224,Y-3],[268,Y-1]].forEach(([x,y],i)=>{s+=K.R(x-3,y-4,6,5,'#17141c')+lamp(x,y-4,'#fff6e0',.8)});return s}});
