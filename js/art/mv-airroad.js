// MV scene from the player's photo: a straight road beside an airfield fence, stone bank and lamp post on the right.
// Registered through MVX.add, so the MV planner and the Cover Studio both offer it, with every time of day and weather.
MVX.add({id:'airroad',n:'Airfield Road',cat:'nature',type:'out',cost:'tk',city:'Narita, Chiba',d:K=>{const N=K.night,vx=190,vy=71,r=K.rnd(41),day=!K.T.lamp;let s=K.sky(74);
 if(day)s+=K.R(0,0,320,74,K.lg(['#fff9dc','#fff3bf']),`opacity="${K.W.veil?.12:.72}"`);
 // far hills, town and the control tower
 s+=K.P('M0 66Q30 62 62 65T130 64T200 66T260 63T320 65V78H0Z',N('#a9bfae'))+K.P('M0 69Q50 66 100 69T210 68T320 69V80H0Z',N('#8ba888'));for(let i=0;i<24;i++){const x=r()*200,h=1.5+r()*3;s+=K.R(x,68-h,3+r()*7,h+1,N(i%3?'#d9dccb':'#bfc8bc'))}
 s+=K.P('M21.500 69L22.300 63H26.700L27.500 69Z',N('#c9cfc2'))+K.P('M18.500 59.500H30.500L28 63.500H21Z',N('#8fa39a'))+K.R(19.5,58,10,1.6,N('#d9ddcf'))+K.L('M24.500 58V54',N('#7d8a84'),.6)+(K.T.lamp?K.C(24.5,54,1.6,'#ff6a5a'):'');
 // airfield, runway strip, grass verge
 s+=K.R(0,69,320,111,K.lg([N('#a9b66a'),N('#7f9a48')]))+K.P('M0 78L150 72L170 72L0 84Z',N('#c9b677'),'opacity=".75"')+K.P('M0 88L165 72.500L172 72.500L0 100Z',N('#b9a75c'),'opacity=".55"')+K.P(`M0 104L${vx-8} ${vy+1}H${vx}L0 134Z`,N('#6f9440'));
 // right side: slope with shrubs
 s+=K.P('M196 71L238 62Q262 50 290 46Q308 43 320 40V136L204 72Z',N('#8a9a4a'))+K.P('M262 66Q272 48 292 47Q308 38 320 38V62Q292 66 262 66Z',N('#5c7a38'));
 s+=K.P('M238 55L272 50V70L238 72Z',N('#5f9a78'),'opacity=".92"');for(let i=0;i<7;i++)s+=K.L(`M${238+i*5.6} ${55-i*.85}V${72-i*.4}`,N('#3f7558'),.4,'opacity=".7"');s+=K.L('M238 55L272 50M238 60.500L272 56.500M238 66L272 63',N('#3f7558'),.4,'opacity=".7"');
 // stone bank: rows of rocks that grow towards the viewer
 for(let j=0;j<5;j++)for(let i=0;i<13;i++){const t=i/12,x=236+t*92+r()*4,top=73-t*22,bot=79+t*26,y=top+(bot-top)*(j+.4)/5+r()*2,w=(4+t*7.5)*(.8+r()*.4),h=(2.2+t*4.6)*(.8+r()*.4),c=N(['#a99c80','#c3b594','#8f846c','#b5a27c'][Math.floor(r()*4)]);s+=K.P(`M${(x-w/2).toFixed(1)} ${(y+h*.35).toFixed(1)}L${(x-w*.32).toFixed(1)} ${(y-h*.45).toFixed(1)}L${(x+w*.2).toFixed(1)} ${(y-h*.55).toFixed(1)}L${(x+w*.5).toFixed(1)} ${(y-h*.05).toFixed(1)}L${(x+w*.3).toFixed(1)} ${(y+h*.5).toFixed(1)}L${(x-w*.25).toFixed(1)} ${(y+h*.55).toFixed(1)}Z`,c,`stroke="${N('#5f573f')}" stroke-width=".5"`)+K.L(`M${(x-w*.28).toFixed(1)} ${(y-h*.3).toFixed(1)}L${(x+w*.18).toFixed(1)} ${(y-h*.4).toFixed(1)}`,N('#e6dcc0'),.5,'opacity=".7"')}
 [[244,72,.7],[256,67,.9],[272,60,1.1],[288,54,1.3],[304,50,1.5],[318,47,1.6]].forEach(([x,y,k])=>{s+=K.bush(x,y,k,'#6d8a3c')});s+=K.P('M232 80Q262 92 320 112V138L214 77Z',N('#7f9a45'));
 // road
 s+=K.P(`M${vx-7} ${vy}H${vx+8}L320 134V180H0V131Z`,K.lg([N('#c2bfa4'),N('#a5a48e')]))+K.L(`M${vx-7} ${vy}L0 131`,N('#dfe08a'),1.1,'opacity=".8"')+K.L(`M${vx+8} ${vy}L320 134`,N('#8f9a5c'),1.2,'opacity=".8"');
 for(let i=0;i<150;i++){const y=vy+4+Math.pow(r(),.6)*(178-vy),t=(y-vy)/(131-vy),a=Math.max(0,vx-7-t*183),b=Math.min(320,vx+8+t*124);s+=K.R(a+r()*(b-a),y,.6+t*.9,.4+t*.3,r()<.5?'#6f6d5a':'#f2efd8',`opacity="${(.14+r()*.2).toFixed(2)}"`)}
 s+=K.L('M176 86Q150 108 120 128M214 98Q236 126 262 150',N('#7e7c68'),.5,'opacity=".45"');
 // wire fence, posts bent outwards at the top
 const Pt=i=>{const t=Math.pow(i/10,1.9);return[172-t*182,73+t*40,4+t*32]},F=[...Array(11)].map((_,i)=>Pt(i));
 [.02,.3,.55,.78,.98].forEach((u,j)=>{s+=K.L('M'+F.map(([x,y,h])=>`${x.toFixed(1)} ${(y-h*u).toFixed(1)}`).join('L'),N('#6f745c'),j==4?.7:.45,'opacity=".8"')});F.forEach(([x,y,h],i)=>{s+=K.L(`M${x.toFixed(1)} ${(y+1).toFixed(1)}V${(y-h).toFixed(1)}L${(x+h*.12).toFixed(1)} ${(y-h*1.18).toFixed(1)}`,N('#545945'),(.5+i*.13).toFixed(2))});
 [[52,106,1.3],[70,101,1],[8,122,1.7],[112,90,.6]].forEach(([x,y,k])=>{s+=K.bush(x,y,k,'#5f8234')});
 // lamp post
 s+=K.R(231.4,9,1.7,64,N('#4d4f45'))+K.R(230.6,36,3.2,14,N('#35372f'))+K.L('M232 9.500L217 11.500',N('#4d4f45'),1.3)+K.P('M210.500 11.500L220 10.300V13L211.500 14.200Z',N('#8f927e'));if(K.T.lamp)s+=K.C(215,16,20,K.rg('#ffd98a',.55))+K.R(211.5,13,8,1.4,'#fff4c8');
 if(K.W.cover)s+=K.P(`M0 104L${vx-8} ${vy+1}H${vx+8}L320 134V180H0Z`,'#f4f8ff','opacity=".4"')+K.P('M0 72H182L0 131Z','#f4f8ff','opacity=".5"')+K.P('M198 72Q262 92 320 112V136Z','#f4f8ff','opacity=".5"');
 // warm film tone of the photo
 if(day)s+=K.R(0,0,320,180,'#ffe98a',`opacity="${K.W.veil?.05:.13}"`);return s}});
