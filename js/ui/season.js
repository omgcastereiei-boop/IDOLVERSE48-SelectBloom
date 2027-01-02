// =====================================================================================
//  IDOLVERSE48: Select Bloom! — the four seasons and the weather of Japan
// -------------------------------------------------------------------------------------
//  Read only: everything here is worked out from the game calendar (dayDate), so it follows Next day, +7, "go to a date" and
//  rewinding by itself, needs no migration and never touches a schedule. The weather of a day is fixed for a save (S.seaSd).
//   seaOf(day)            'spring' | 'summer' | 'autumn' | 'winter'      Mar–May, Jun–Aug, Sep–Nov, Dec–Feb
//   seaWx(day, region)    {w:'sunny|cloudy|rainy|windy|hot|cold|snowy', t:°C}     region: SEA_REG key ('tokyo' by default)
//   seaEv(day)            the seasonal days of the calendar (hanami, Tanabata, Christmas …) near that day
// =====================================================================================
const SEA_N={spring:['Spring','ฤดูใบไม้ผลิ'],summer:['Summer','ฤดูร้อน'],autumn:['Autumn','ฤดูใบไม้ร่วง'],winter:['Winter','ฤดูหนาว']};
const SEA_W={sunny:['Sunny','แดดออก'],cloudy:['Cloudy','เมฆมาก'],rainy:['Rainy','ฝนตก'],windy:['Windy','ลมแรง'],hot:['Hot','ร้อนจัด'],cold:['Cold','หนาว'],snowy:['Snowy','หิมะตก']};
// mean temperature per month (Jan…Dec) · rain share per month in % · snow: share of the wet winter days that fall as snow
const SEA_REG={
 tokyo:{n:['Tokyo','โตเกียว'],t:[5,6,9,14,19,22,26,27,24,18,13,8],r:[16,20,30,32,32,46,38,30,42,34,24,16],s:.22},
 kansai:{n:['Kansai','คันไซ'],t:[5,6,9,15,20,24,28,29,25,19,13,8],r:[18,22,30,30,32,48,38,26,36,28,22,18],s:.16},
 hokkaido:{n:['Hokkaido','ฮอกไกโด'],t:[-4,-3,1,7,13,17,21,22,18,12,5,-1],r:[56,50,42,30,30,28,30,34,36,38,48,56],s:1},
 snow:{n:['Snow country','เขตหิมะญี่ปุ่น'],t:[0,0,3,10,16,20,24,25,21,15,9,3],r:[62,56,44,30,30,40,42,32,36,34,44,60],s:.92},
 kyushu:{n:['Kyushu','คิวชู'],t:[7,8,11,16,20,24,28,29,25,20,14,9],r:[20,22,30,32,34,52,42,32,36,22,22,20],s:.1},
 okinawa:{n:['Okinawa','โอกินาวา'],t:[17,17,19,22,24,27,29,29,28,26,22,19],r:[32,34,34,34,42,44,28,34,36,28,28,28],s:0},
 tropic:{n:['Abroad (tropical)','ต่างประเทศเขตร้อน'],t:[28,29,30,31,30,30,29,29,29,28,28,27],r:[10,10,18,30,46,46,48,50,54,48,30,16],s:0},
 world:{n:['Abroad','ต่างประเทศ'],t:[3,4,8,13,18,22,25,25,21,15,9,5],r:[22,22,24,26,28,30,32,30,28,26,26,24],s:.5},
 south:{n:['Abroad (southern half)','ต่างประเทศซีกโลกใต้'],t:[24,24,22,19,16,13,12,14,16,19,21,23],r:[26,26,28,26,26,26,24,22,20,24,24,24],s:0}};
const seaMon=d=>dayDate(d).getMonth(),seaOf=d=>{const m=seaMon(d);return m>=2&&m<=4?'spring':m>=5&&m<=7?'summer':m>=8&&m<=10?'autumn':'winter'};
const seaT=(en,th)=>typeof UIP!='undefined'&&UIP.lang=='th'?th:en,seaNm=k=>seaT(...SEA_N[k]),seaWn=k=>seaT(...SEA_W[k]);
// a fixed number 0…1 for this save, this day and a name
function seaRnd(d,k){if(S.seaSd==null)S.seaSd=Math.floor(Math.random()*1e9);let h=(S.seaSd^Math.imul(d+7919,2654435761))>>>0;for(const c of String(k))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;h^=h>>>15;h=Math.imul(h,2246822507)>>>0;h^=h>>>13;return(h>>>0)/4294967296}
function seaWx(d,reg){const R=SEA_REG[reg]||SEA_REG.tokyo,t0=dayDate(d),m=t0.getMonth(),f=(t0.getDate()-15)/30,m2=(m+(f<0?11:1))%12,mean=R.t[m]+(R.t[m2]-R.t[m])*Math.abs(f),k=reg&&SEA_REG[reg]?reg:'tokyo';
 // spells: two days in three keep the sky of the day before
 const spell=Math.floor((d+Math.floor(seaRnd(0,k)*3))/3),a=seaRnd(spell,k+'s')*.62+seaRnd(d,k+'d')*.38,wet=R.r[m]/100;let t=Math.round(mean+(seaRnd(spell,k+'t')-.5)*7+(seaRnd(d,k+'u')-.5)*3),w;
 // `a` is the sum of two numbers: compare it through its own distribution, so the rain days of a month keep their share
 const p=a<.38?a*a/(2*.62*.38):a<.62?(a-.19)/.62:1-(1-a)*(1-a)/(2*.62*.38);
 if(p<wet){t-=2;w=t<=2&&seaRnd(d,k+'n')<R.s+.02&&R.s>0?'snowy':t<=1&&R.s>=.9?'snowy':'rainy'}
 else if(p<wet+.2)w='cloudy';else if(p<wet+.28)w='windy';else w='sunny';
 if(w=='sunny'||w=='cloudy'){if(t>=30||t>=29&&w=='sunny')w='hot';else if(t<=5&&w=='cloudy'||t<=3)w='cold'}
 return{w,t}}
// what the background library calls it
const SEA_BG={sunny:'sunny',cloudy:'cloudy',rainy:'rainy',windy:'windy',hot:'sunny',cold:'cloudy',snowy:'snowy'};
// seasonal days: key, name, from [month, day], to [month, day], what people do
const SEA_EV=[['newyear','New Year','ปีใหม่',[1,1],[1,5],['Hatsumode at the shrine','ไหว้ขอพรปีใหม่ที่ศาลเจ้า']],['setsubun','Setsubun','เทศกาลเซ็ตสึบุน',[2,3],[2,3],['Throwing beans for luck','โปรยถั่วไล่สิ่งไม่ดี']],['valentine','Valentine’s Day','วาเลนไทน์',[2,10],[2,14],['Handmade chocolate','ทำช็อกโกแลต']],['hina','Hinamatsuri','เทศกาลตุ๊กตาฮินะ',[3,3],[3,3],['Hina dolls','ตุ๊กตาฮินะ']],
 ['hanami','Hanami','ชมซากุระ',[3,24],[4,12],['Cherry blossom viewing','ปิกนิกใต้ต้นซากุระ']],['golden','Golden Week','โกลเด้นวีก',[4,29],[5,5],['Day trips and flower gardens','เที่ยวสวนดอกไม้']],['tsuyu','Rainy season','ฤดูฝนสึยุ',[6,8],[7,10],['Hydrangeas in the rain','ชมไฮเดรนเยีย']],['tanabata','Tanabata','ทานาบาตะ',[7,1],[7,7],['Wishes on paper strips','เขียนคำขอพรแขวนต้นไผ่']],
 ['umi','Beach season','ฤดูทะเล',[7,11],[8,24],['Beaches and pools','เที่ยวทะเล']],['natsu','Summer festivals','เทศกาลฤดูร้อน',[7,20],[8,31],['Fireworks and food stalls','ดอกไม้ไฟและร้านแผงลอย']],['tsukimi','Tsukimi','ชมจันทร์',[9,15],[9,30],['Moon viewing with dango','ชมจันทร์กินดังโงะ']],['halloween','Halloween','ฮาโลวีน',[10,20],[10,31],['Costumes and pumpkins','แต่งตัวฮาโลวีน']],
 ['koyo','Autumn leaves','ใบไม้เปลี่ยนสี',[11,1],[12,2],['Maple viewing','ชมใบเมเปิลแดง']],['illumi','Winter illuminations','ไฟประดับฤดูหนาว',[11,25],[2,10],['Evening walks under the lights','เดินชมไฟ']],['xmas','Christmas','คริสต์มาส',[12,10],[12,25],['Cake and presents','เค้กและของขวัญ']],['omisoka','New Year’s Eve','สิ้นปี',[12,28],[12,31],['Year-crossing soba','กินโซบะข้ามปี']]];
function seaEv(d){const t=dayDate(d),x=(t.getMonth()+1)*100+t.getDate();return SEA_EV.filter(e=>{const a=e[3][0]*100+e[3][1],b=e[4][0]*100+e[4][1];return a<=b?x>=a&&x<=b:x>=a||x<=b})}
// ---- look of the screens ---------------------------------------------------------------------------------------------------------------------
const SEA_IC={sunny:'<circle cx="12" cy="12" r="4.4" fill="#ffc94d"/><path d="M12 2.5v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100" stroke="#f7a928" stroke-width="2" stroke-linecap="round"/>',
 hot:'<circle cx="12" cy="12" r="5" fill="#ff8a4d"/><path d="M12 2v3.500M12 18.500V22M2 12h3.500M18.500 12H22M5 5l2.400 2.400M16.600 16.600L19 19M5 19l2.400-2.400M16.600 7.400L19 5" stroke="#ff5f4d" stroke-width="2.200" stroke-linecap="round"/>',
 cloudy:'<path d="M7 18.500a4.500 4.500 0 0 1 .3-9 5.800 5.800 0 0 1 11 1.500 3.800 3.800 0 0 1-.8 7.500z" fill="#c9d3e8" stroke="#94a4c8" stroke-width="1.200"/>',
 rainy:'<path d="M7 14.500a4.200 4.200 0 0 1 .3-8.400 5.600 5.600 0 0 1 10.700 1.400 3.600 3.600 0 0 1-.8 7z" fill="#b8c6e4" stroke="#7d92c4" stroke-width="1.200"/><path d="M8.500 17.500l-1 3M12.500 17.500l-1 3M16.500 17.500l-1 3" stroke="#4f8fe0" stroke-width="1.900" stroke-linecap="round"/>',
 windy:'<path d="M3 9h11.500a2.700 2.700 0 1 0-2.600-3.500M3 13h16a2.600 2.600 0 1 1-2.500 3.400M3 17h8.500" fill="none" stroke="#6fb0a8" stroke-width="2" stroke-linecap="round"/>',
 cold:'<path d="M12 2.500v19M3.800 7.200l16.400 9.600M20.200 7.200L3.800 16.800M9.500 4L12 6.300 14.500 4M9.500 20l2.500-2.300 2.500 2.300" fill="none" stroke="#62a8e6" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/>',
 snowy:'<path d="M7 13.500a4.200 4.200 0 0 1 .3-8.400A5.600 5.600 0 0 1 18 6.500a3.600 3.600 0 0 1-.8 7z" fill="#dbe7f8" stroke="#8fb0dc" stroke-width="1.200"/><g fill="#6fb2ee"><circle cx="8" cy="17.500" r="1.300"/><circle cx="12.500" cy="19.500" r="1.300"/><circle cx="16.500" cy="17" r="1.300"/></g>'};
const seaIco=(w,s=20)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${SEA_IC[w]||SEA_IC.sunny}</svg>`;
// the small piece that falls in a season
const SEA_FL={spring:'<path d="M10 1C15 5 17 11 10 19 3 11 5 5 10 1Z" fill="#ffb9d2"/><path d="M10 6v9" stroke="#f58fb5" stroke-width="1"/>',summer:'<circle cx="10" cy="10" r="5" fill="#fff3b0" opacity=".9"/><circle cx="10" cy="10" r="8.500" fill="#ffe27a" opacity=".25"/>',
 autumn:'<path d="M10 1l2 5 4.500-1.500L15 9l4 2.500-5 1 1 4-4.200-2.500L10 19l-.8-5L5 16.500l1-4-5-1L5 9 3.500 4.500 8 6Z" fill="#e8763f"/>',winter:'<circle cx="10" cy="10" r="5" fill="#fff" stroke="#bcd8f2" stroke-width="1"/>'};
// the places behind the pages wear the season: blossom, leaves or snow on branches in the upper corners; the falling petals of the place
// (.bepet) change their shape by css (body[data-sea])
function seaBranch(s,W,H,k){const fl={spring:['#ffc3d8','#ffdbe8','#f58fb5'],summer:['#6fbf73','#9fd88a','#4f9f63'],autumn:['#e8663f','#f4a340','#c83f35'],winter:['#ffffff','#e6f1fb','#b9d4ec']}[s],bk=s=='winter'?'#8f7a80':'#8a5f54';let g='',sd=7;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const lim=[[0,40,210,84,330,62],[0,120,120,150,240,196],[60,0,110,70,190,120]];lim.forEach(([a,b,c,d,e,f],i)=>{g+=`<path d="M${a} ${b}Q${c} ${d} ${e} ${f}" fill="none" stroke="${bk}" stroke-width="${10-i*2.5}" stroke-linecap="round"/>`;if(s=='winter')g+=`<path d="M${a} ${b-6}Q${c} ${d-7} ${e} ${f-5}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
  for(let j=0;j<(s=='winter'?9:22);j++){const t=.08+j/23*.95,x=(1-t)*(1-t)*a+2*t*(1-t)*c+t*t*e+(r()-.5)*58,y=(1-t)*(1-t)*b+2*t*(1-t)*d+t*t*f+(r()-.4)*56,z=8+r()*11,q=fl[j%3];
   g+=s=='spring'?`<g transform="translate(${x} ${y}) rotate(${r()*70}) scale(${z/10})">${[0,72,144,216,288].map(v=>`<ellipse cy="-6" rx="4.6" ry="6.6" fill="${q==fl[2]?fl[1]:q}" transform="rotate(${v})"/>`).join('')}<circle r="2.6" fill="${fl[2]}"/></g>`:s=='winter'?`<circle cx="${x}" cy="${y}" r="${z*.55}" fill="${q}" opacity=".9"/>`:s=='summer'?`<path d="M0 -12C8 -6 8 6 0 12C-8 6 -8 -6 0 -12Z" fill="${q}" transform="translate(${x} ${y}) rotate(${r()*360}) scale(${z/11})"/>`:`<path d="M0 -12l3 6 6-2-2 5 6 2-6 3 2 5-6-2-3 7-3-7-6 2 2-5-6-3 6-2-2-5 6 2Z" fill="${q}" transform="translate(${x} ${y}) rotate(${r()*360}) scale(${z/10})"/>`}});
 const z=W>H?1.15:1.2;return`<g opacity="${k?.55:.95}"><g transform="scale(${z})">${g}</g><g transform="translate(${W} 0) scale(${-z*.82} ${z*.82})">${g}</g></g>`}
if(typeof BENV!='undefined'){const f=BENV.svg;BENV.svg=function(key,tall){const h=f.apply(this,arguments);try{if(typeof S=='undefined'||!S||S.day==null)return h;return h.replace(/<\/svg>$/,seaBranch(seaOf(S.day),tall?900:1600,tall?1600:900,BENV.dark(key))+'</svg>')}catch(e){return h}}}
let SEA_K=null;
function seaPaint(){if(typeof S=='undefined'||!S||S.day==null)return;const s=seaOf(S.day),B=document.body;if(B.dataset.sea!=s)B.dataset.sea=s;B.classList.toggle('seaoff',UIP.seafx===0);
 if(SEA_K!=s){const had=SEA_K;SEA_K=s;try{for(const k in BENV_URL){const u=BENV_URL[k];delete BENV_URL[k];setTimeout(()=>URL.revokeObjectURL(u),4000)}if(_beKey){const k=_scKey;_beKey=null;_scKey=null;setScene(k)}}catch(e){console.error(e)}}}
// the chip beside the date, and its window
const seaChip=()=>{const x=seaWx(S.day,'tokyo');return`<button class="seachip" data-notr onclick="seaOpen()" title="${seaNm(seaOf(S.day))} · ${seaWn(x.w)}" aria-label="${seaNm(seaOf(S.day))}, ${seaWn(x.w)}, ${x.t}°C">${seaIco(x.w,19)}<b>${x.t}°</b></button>`};
function seaOpen(){const d=S.day,s=seaOf(d),T=seaT,days=[...Array(7)].map((_,i)=>d+i),regs=['hokkaido','snow','tokyo','kansai','kyushu','okinawa'],loc=T('en-GB','th-TH'),dd=x=>dayDate(x).toLocaleDateString(loc,{weekday:'short',day:'numeric'}),now=seaEv(d),
  next=SEA_EV.filter(e=>!now.includes(e)).map(e=>{const y=dayDate(d).getFullYear();let n=dateDay(new Date(y,e[3][0]-1,e[3][1]));if(n<d)n=dateDay(new Date(y+1,e[3][0]-1,e[3][1]));return[n,e]}).sort((a,b)=>a[0]-b[0]).slice(0,4),
  ev=(e,n)=>`<div class="seaev"><b>${T(e[1],e[2])}</b><span>${T(...e[5])}</span>${n?`<small>${T('in '+n+' days','อีก '+n+' วัน')}</small>`:`<small class="on">${T('now','ตอนนี้')}</small>`}</div>`;
 ui.mod={t:'html',h:`<div class="seam s-${s}" data-notr><header><i>${[...Array(5)].map((_,i)=>`<svg viewBox="0 0 20 20" style="--i:${i}">${SEA_FL[s]}</svg>`).join('')}</i><small>${dayDate(d).toLocaleDateString(loc,{day:'numeric',month:'long',year:'numeric'})}</small><h2>${seaNm(s)}</h2></header>
 <h4>${T('Tokyo, next 7 days','โตเกียว 7 วันข้างหน้า')}</h4><div class="seawk">${days.map((x,i)=>{const w=seaWx(x,'tokyo');return`<div class="${i?'':'on'}"><small>${i?dd(x):T('Today','วันนี้')}</small>${seaIco(w.w,28)}<b>${w.t}°</b><small>${seaWn(w.w)}</small></div>`}).join('')}</div>
 <h4>${T('Today around Japan','วันนี้ทั่วญี่ปุ่น')}</h4><div class="seart">${regs.map(r=>{const w=seaWx(d,r);return`<div>${seaIco(w.w,22)}<span>${T(...SEA_REG[r].n)}</span><b>${w.t}°</b></div>`}).join('')}</div>
 <h4>${T('Seasonal calendar','ปฏิทินตามฤดู')}</h4>${now.map(e=>ev(e)).join('')}${next.map(([n,e])=>ev(e,n-d)).join('')}
 <label class="seafxt"><input type="checkbox" ${typeof UIP!='undefined'&&UIP.seafx===0?'':'checked'} onchange="uiPref('seafx',this.checked?1:0);seaPaint()"> ${T('Falling petals, leaves and snow on the screen','แสดงกลีบดอกไม้ ใบไม้ และหิมะบนหน้าจอ')}</label></div>`};render()}
{const f=render;render=function(){const r=f.apply(this,arguments);try{seaPaint()}catch(e){console.error(e)}return r}}
