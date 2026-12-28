// =====================================================================================
//  IDOLVERSE48: Select Bloom! — what fans say about a theater setlist
// -------------------------------------------------------------------------------------
//  Extends the Fan Community (community.js): the first show of a Stage is a big event with its own posts about the new
//  songs, the order of the songs, units, Centers, costumes, stage light and MC, and a second round the day after.
//  Later shows bring a few setlist posts now and then, and round numbers of shows are celebrated. Only songs, members
//  and costumes that were really in that show are named.
//  st = Stage · s = song · m / m2 = members · k = number of shows
// =====================================================================================
const TST_I={
 tstNew:['p','mus',["First time hearing {s} live and I already want it on repeat","{s} is brand new and the whole theater was silent just to listen","New song {s} premiered in {st} tonight. The chorus is stuck in my head","Nobody knew the calls for {s} yet and it was still the loudest part of the night","{s} is going to be a theater classic. Remember I said it on day one","I need a studio version of {s} right now, please"],
  ["ได้ฟัง {s} สดครั้งแรก อยากฟังวนทันทีเลย","{s} เพลงใหม่แกะกล่อง ทั้งเธียเตอร์เงียบกริบตั้งใจฟังกันหมด","เพลงใหม่ {s} เปิดตัวใน {st} วันนี้ ท่อนฮุกติดหูไม่หลุดเลย","ยังไม่มีใครรู้คอล {s} แต่เป็นช่วงที่เสียงดังสุดของคืนนี้","{s} จะกลายเป็นเพลงคลาสสิกของเธียเตอร์แน่ จำไว้ว่าพูดตั้งแต่วันแรก","ขอเวอร์ชันสตูดิโอของ {s} ด่วนๆ เลยได้ไหม"]],
 tstHear:['p','mus',["{s} in the {st} setlist was such a good pick","Hearing {s} at theater distance hits completely differently","They put {s} in {st} and I nearly fell off my seat","{s} fits this team better than I expected"],
  ["เลือก {s} มาใส่ใน {st} คือถูกต้องมาก","ฟัง {s} ในระยะเธียเตอร์คนละความรู้สึกกับที่เคยฟังเลย","พอขึ้น {s} ใน {st} แทบตกเก้าอี้","{s} เข้ากับทีมนี้กว่าที่คิดไว้อีก"]],
 tstOpen:['p','perf',["Curtain up, {s} starts, and I'm already crying. What an opening","Opening {st} with {s} was the right call. The energy jumped straight away","The first ten seconds of {s} when the lights came on... worth the ticket alone"],
  ["ม่านเปิด {s} ขึ้นปุ๊บน้ำตาไหลเลย เปิดสเตจได้ดีมาก","เปิด {st} ด้วย {s} คือคิดถูก พลังมาตั้งแต่วินาทีแรก","สิบวินาทีแรกของ {s} ตอนไฟขึ้น คุ้มค่าตั๋วแล้ว"]],
 tstEnc:['p','perf',["Ending the night with {s} in the encore broke me a little","The encore with {s} had everyone singing along","We screamed for the encore and got {s}. No regrets, no voice left"],
  ["ปิดท้ายอังกอร์ด้วย {s} ทำเอาใจอ่อนยวบ","อังกอร์ {s} ร้องตามกันทั้งโรง","ตะโกนเรียกอังกอร์จนได้ {s} คอแหบแต่คุ้ม"]],
 tstSlow:['p','mus',["{s} slowed everything down and you could hear people sniffling","The {s} part of {st} is so quiet and pretty. Please nobody shout over it","I wasn't ready for {s}. One spotlight and I was gone"],
  ["พอถึง {s} ทุกอย่างช้าลง ได้ยินเสียงคนสูดน้ำมูกเลย","ช่วง {s} ใน {st} เงียบและสวยมาก ขอร้องอย่าตะโกนแทรกนะ","ไม่ได้เตรียมใจกับ {s} เลย ไฟส่องลงมาดวงเดียวก็ร้องแล้ว"]],
 tstFast:['p','perf',["{s} is the jump song of {st}. My legs are done","The choreo for {s} is no joke. Respect to everyone on that stage","When {s} dropped the whole floor was shaking"],
  ["{s} คือเพลงกระโดดของ {st} ขาหมดสภาพแล้ว","ท่าเต้น {s} ไม่ธรรมดาเลย นับถือทุกคนบนเวที","พอถึง {s} พื้นสั่นทั้งเธียเตอร์"]],
 tstCz:['p','any',["The costumes for {s}!! Whoever designed those deserves a raise","I want a photo set of the {s} costumes immediately","The {s} outfits look even better up close, so many little details","Didn't expect that costume for {s} but it suits the song perfectly","{m} in the {s} costume. That's it. That's the post"],
  ["ชุดเพลง {s} คือออ คนออกแบบควรได้ขึ้นเงินเดือน","ขอเซ็ตรูปชุดเพลง {s} ด่วนเลย","ชุด {s} ดูใกล้ๆ ยิ่งสวย รายละเอียดเยอะมาก","ไม่คิดว่าจะเป็นชุดแบบนี้ใน {s} แต่เข้ากับเพลงสุดๆ","{m} ในชุดเพลง {s} แค่นี้แหละที่อยากพูด"]],
 tstCzs:['p','perf',["How do they change costumes that fast in {st}? I blinked and it was a new look","Ranking every costume in {st} is going to take me all night","The costume changes in {st} tell their own story"],
  ["{st} เปลี่ยนชุดกันเร็วขนาดนั้นได้ยังไง กะพริบตาทีเดียวเปลี่ยนลุคแล้ว","จะจัดอันดับชุดทั้งหมดใน {st} คืนนี้คงไม่ได้นอน","ชุดแต่ละช่วงใน {st} เล่าเรื่องได้ด้วยตัวเองเลย"]],
 tstUnit:['p','perf',["{m} and {m2} doing {s} together is the highlight of {st} for me","The unit for {s} was cast perfectly","I keep thinking about {m} and {m2} in {s}. Give them more songs"],
  ["{m} กับ {m2} ในเพลง {s} คือไฮไลต์ของ {st} สำหรับเรา","ยูนิตเพลง {s} แคสต์มาดีมาก","ยังคิดถึง {m} กับ {m2} ใน {s} อยู่เลย ขอเพลงคู่อีกนะ"]],
 tstSolo:['p','oshi',["{m} alone on that stage for {s}. The theater held its breath","{s} with only {m} in the light... goosebumps"],
  ["{m} ยืนคนเดียวบนเวทีในเพลง {s} ทั้งโรงกลั้นหายใจ","{s} มีแค่ {m} กลางแสงไฟ ขนลุกมาก"]],
 tstCen:['p','oshi',["{m} as the center of {s} makes so much sense now","{m} owned the center in {s} tonight","Whoever gave {m} the center of {s}, thank you"],
  ["{m} เป็นเซ็นเตอร์ {s} เห็นบนเวทีแล้วเข้าใจเลย","คืนนี้ {m} ในตำแหน่งเซ็นเตอร์ {s} คือเอาอยู่","ใครให้ {m} เป็นเซ็นเตอร์ {s} ขอบคุณมาก"]],
 tstFlow:['p','ana',["The order of the songs in {st} is really well thought out. No dead moments","From {s} to {s2}, that's how you build a setlist","{st} has a real flow: cute, cool, tears, party. I felt all of it","I wrote down the whole {st} setlist. There isn't one song I'd cut"],
  ["ลำดับเพลงใน {st} คิดมาดีมาก ไม่มีช่วงหลุดเลย","จาก {s} ต่อด้วย {s2} นี่แหละการเรียงเซ็ตลิสต์ที่ดี","{st} มีครบ น่ารัก เท่ ซึ้ง แล้วก็มัน รู้สึกตามทุกช่วง","จดเซ็ตลิสต์ {st} มาครบ ไม่มีเพลงไหนที่อยากตัดออกเลย"]],
 tstLight:['p','perf',["The stage light in {s} was so pretty I forgot to wave my penlight","Can we talk about the lights during {s}? The whole stage changed colour"],
  ["ไฟเวทีตอน {s} สวยจนลืมโบกแท่งไฟ","ขอพูดถึงไฟตอน {s} หน่อย เวทีเปลี่ยนสีทั้งเวทีเลย"]],
 tstMC:['p','any',["You could tell everyone was nervous in the first MC of {st}. So sweet","The MC between songs in {st} was half nerves, half laughing"],
  ["MC แรกของ {st} ดูออกเลยว่าทุกคนตื่นเต้น น่าเอ็นดูมาก","ช่วง MC ระหว่างเพลงใน {st} ครึ่งนึงตื่นเต้น ครึ่งนึงหัวเราะ"]],
 tstFirst:['p','perf',["I was there for the very first {st}. Telling everyone forever","First show of {st} and nobody knew what song was next. That feeling only happens once","{st} day one: new songs, new costumes, new formation. My head is full"],
  ["ได้อยู่ในรอบแรกของ {st} จะเล่าให้ทุกคนฟังไปตลอดชีวิต","รอบแรกของ {st} ไม่มีใครรู้ว่าเพลงต่อไปคืออะไร ความรู้สึกนี้มีครั้งเดียว","{st} วันแรก เพลงใหม่ ชุดใหม่ ตำแหน่งใหม่ ข้อมูลล้นหัวไปหมด"]],
 tstWant:['u','any',["Please put {st} on DVD. I missed the first show and I'm in pain","Couldn't get a ticket for the first {st}. Someone tell me about {s}, slowly","Spoiler-free until my ticket day. Nobody say a word about {st}"],
  ["ขอ {st} เป็น DVD เถอะ พลาดรอบแรกแล้วเจ็บมาก","กดบัตรรอบแรก {st} ไม่ทัน ใครไปมาเล่าเรื่อง {s} ให้ฟังหน่อย เอาแบบละเอียด","ขอไม่รับสปอยล์จนกว่าจะถึงวันที่เรามีบัตร ใครอย่าเพิ่งพูดถึง {st} นะ"]],
 tstMeh:['u','ana',["{st} is good, but the middle part needs a few more shows to settle","I like most of {st}. {s} hasn't clicked for me yet, maybe next time","First night nerves showed in {s}, but that's what first nights are for"],
  ["{st} ดีนะ แต่ช่วงกลางยังต้องเล่นอีกสักหลายรอบถึงจะเข้าที่","ชอบเกือบทั้ง {st} ยกเว้น {s} ที่ยังไม่โดน รอบหน้าอาจเปลี่ยนใจ","ใน {s} ยังเห็นความตื่นเต้นอยู่ แต่รอบแรกก็แบบนี้แหละ"]],
 tstRank:['p','ana',["My top 2 of {st} after sleeping on it: {s} and {s2}","Day after {st} and I'm still humming {s}","Woke up thinking about the bridge of {s}. Theater brain"],
  ["นอนคิดมาแล้ว สองเพลงที่ชอบสุดใน {st} คือ {s} กับ {s2}","ผ่านมาหนึ่งวันหลังดู {st} ยังฮัม {s} อยู่เลย","ตื่นมาก็คิดถึงท่อนบริดจ์ของ {s} อาการคนติดเธียเตอร์"]],
 tstStill:['p','perf',["{s} is still my favorite part of {st} after all these shows","They did {s} a little differently tonight and I noticed, of course I did","The calls for {s} are perfect now. Remember when nobody knew them?","I'd go to {st} again only for {s}"],
  ["ดูมากี่รอบ {s} ก็ยังเป็นช่วงที่ชอบสุดใน {st}","คืนนี้ {s} มีอะไรต่างไปนิดนึง แน่นอนว่าเราดูออก","ตอนนี้คอล {s} เป๊ะมาก จำได้ไหมตอนที่ยังไม่มีใครรู้คอล","ไป {st} อีกรอบเพื่อ {s} เพลงเดียวก็ยอม"]],
 tstMile:['p','any',["Show number {k} of {st}! Time really flies","{k} shows of {st} and they still give everything"],
  ["{st} ครบ {k} รอบแล้ว! เวลาผ่านไปเร็วมาก","{st} มาถึงรอบที่ {k} แล้ว ยังเต็มที่เหมือนเดิม"]]};
Object.entries(TST_I).forEach(([k,[tone,who,en,th]])=>{CM_I[k]={tone,who,en,th}});
// what really happened on stage: the songs of the recorded show with their performers, Centers and costumes
function tstShow(p){const s=thStage(p.st),snap=(S.th.snap||{})[p.snap];if(!s||!Array.isArray(snap))return null;const so=gsCtx(p.tgid,'songs')||S.songs,E=new Set(thEnc(s).map(i=>i.song)),L=snap.filter(x=>x.k=='song'&&so[x.song]).map(x=>{const o=so[x.song];const mem=(x.mem||[]).filter(id=>get(id)),c=x.center;return{o,t:o.title,mem,c:mem.includes(c)?c:null,cz:!!(x.cm&&Object.keys(x.cm).length),enc:E.has(x.song),nw:!!(o.th&&!o.rel&&o.th.deb===p.day)}}).filter(x=>x.t);return L.length?{s,L,mc:snap.some(x=>x.k=='mc')}:null}
const TST_SLOW=/ballad|acoustic|slow|r&b|soul|lullaby|folk/i,TST_FAST=/rock|dance|edm|metal|punk|hip|eurobeat|house|techno|electro|latin|disco|funk/i;
function tstEvents(){const E=[],C=cmS(),H=S.th&&S.th.pf||[],K=thKeysAll();
 for(let i=H.length-1;i>=0&&i>=H.length-60;i--){const p0=H[i];if(!cmRecent(p0.day,2))continue;const s=thStage(p0.st),k=K.find(z=>z.key==p0.k),gid=k?k.gid:null;if(!s||s.gst||gid==null||!cmReal().some(g=>g.id==gid)||/Special|Birthday|Graduation/i.test(s.name||''))continue;
  const first=s.debut==p0.day&&!H.slice(0,i).some(z=>z.st==p0.st),ago=S.day-p0.day;if(first?ago>2:ago>1)continue;
  const key=(first?ago<2&&C.seen['tst:'+p0.st]==null?'tst:':'tst2:':'tstn:')+(first?p0.st:gid+':'+S.day);if(C.seen[key]!=null||first&&key[3]=='2'&&(ago<1||C.seen['tst:'+p0.st]===S.day))continue;
  const mile=!first&&[10,30,50,100,150,200,300].includes(s.perfs|0)&&C.seen['tstm:'+p0.st+':'+s.perfs]==null;
  if(!first&&!mile&&Math.random()>.3*cmScale(gid))continue;
  const X=tstShow({...p0,tgid:gid});if(!X)continue;const L=X.L,st=s.name||p0.nm||'',g=(grp(gid)||{}).name||'',v={st,g},it=(i,x,w,e)=>({i,sub:p0.st+':'+(x?x.o.id:i),v:{...(x?{s:x.t}:{}),...(e||{})},w}),sh=A=>A.slice().sort(()=>Math.random()-.5),R=sh(L),two=R.length>1?{s2:R[1].t}:null,its=[],its2=[];
  const cen=R.filter(x=>x.c!=null),un=R.filter(x=>x.mem.length>1&&x.mem.length<6),so=R.filter(x=>x.mem.length==1),cz=R.filter(x=>x.cz&&x.mem.length),lb={en:first?st+' · first show':st,th:first?st+' รอบแรก':st};
  if(first&&key[3]==':'){const nw=R.filter(x=>x.nw),old=R.filter(x=>!x.nw),sl=R.filter(x=>TST_SLOW.test(x.o.genre||'')),fa=R.filter(x=>TST_FAST.test(x.o.genre||'')),en=L.filter(x=>x.enc);
   nw.slice(0,3).forEach((x,i)=>its.push(it('tstNew',x,4-i)));old.slice(0,nw.length?1:2).forEach(x=>its.push(it('tstHear',x,1.5)));its.push(it('tstOpen',L[0],2));if(en.length)its.push(it('tstEnc',en.at(-1),1.5));if(sl.length)its.push(it('tstSlow',sl[0],1.5));if(fa.length)its.push(it('tstFast',fa[0],1.5));if(L.length>3&&two)its.push(it('tstFlow',R[0],2,two));
   its2.push(it('tstFirst',null,4));cz.slice(0,2).forEach(x=>its2.push(it('tstCz',x,3,{m:x.c!=null?x.c:x.mem[Math.floor(Math.random()*x.mem.length)]})));if(L.length>3&&cz.length>2)its2.push(it('tstCzs',null,1.5));
   if(un.length){const m=sh(un[0].mem);its2.push(it('tstUnit',un[0],2.5,{m:m[0],m2:m[1]}))}if(so.length)its2.push(it('tstSolo',so[0],2,{m:so[0].mem[0]}));cen.slice(0,2).forEach(x=>its2.push(it('tstCen',x,2,{m:x.c})));its2.push(it('tstLight',R.at(-1),1.5),it('tstWant',R[0],1));if(X.mc)its2.push(it('tstMC',null,1));
   E.push({key,cat:'th',gid,imp:3,v,its,lb,top:'tst:'+p0.st},{key:'tstb:'+p0.st,cat:'th',gid,imp:3,v,its:its2,lb,top:'tst:'+p0.st})}
  else if(first){its.push(it('tstRank',R[0],2,two||{s2:R[0].t}),it('tstMeh',R.at(-1),1.2),it('tstWant',R[0],1));if(cz.length)its.push(it('tstCz',cz.at(-1),1.2,{m:cz.at(-1).c!=null?cz.at(-1).c:cz.at(-1).mem[0]}));if(cen.length)its.push(it('tstCen',cen.at(-1),1.2,{m:cen.at(-1).c}));E.push({key,cat:'th',gid,imp:2,v,its,lb,top:'tst:'+p0.st})}
  else if(mile)E.push({key:'tstm:'+p0.st+':'+s.perfs,cat:'th',gid,imp:2,v,its:[it('tstMile',null,3,{k:s.perfs|0}),it('tstStill',R[0],1)],lb});
  else if(!E.some(e=>e.key==key)){its.push(it('tstStill',R[0],2));if(cz.length&&Math.random()<.5)its.push(it('tstCz',cz[0],1,{m:cz[0].c!=null?cz[0].c:cz[0].mem[0]}));if(cen.length&&Math.random()<.4)its.push(it('tstCen',cen[0],1,{m:cen[0].c}));E.push({key,cat:'th',gid,imp:1,v,its,lb})}}
 return E}
{const f=cmCollect;cmCollect=function(){const E=f.apply(this,arguments);try{if(typeof thKeysAll=='function')E.push(...tstEvents())}catch(e){console.error(e)}return E}}
