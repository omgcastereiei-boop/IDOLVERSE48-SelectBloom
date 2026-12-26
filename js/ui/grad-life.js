// =====================================================================================
//  IDOLVERSE48: Select Bloom! — career lifecycle & natural graduations
// -------------------------------------------------------------------------------------
//  Extends the motivation system of grad3.js (reasons, request, persuasion) — contracts, the three
//  persuasions, the 90-day period, obligations and the Graduation Stage are untouched.
//  · m.gt (hidden, never shown): v = tendency (smoothed, changes both ways), g = personal goals,
//    z = temperament, long-term averages of morale / health / fatigue, work per field, life circumstances.
//  · Once a month (on the member's own day) every factor is weighed together. Tenure only adds a
//    modifier; Loyalty and happiness only hold her back a little — nothing protects for ever.
//  · A strong tendency starts a personal time of reflection (weeks to months, she drops hints); at its
//    end she decides again from her situation of that day: request to graduate, or change her mind.
//  · A contract close to its end: the contract talk is where she decides (ctIntent uses the tendency).
//  · S.glf: company-wide frequency of the last 2 years against the 4–7% reference. It only makes
//    reflection start slightly earlier / later (×0.85–1.2) for members who already have strong reasons.
// =====================================================================================
const GLF_REF=[.04,.07];
// name, plan, timing, what she says (3), a talk further, public words, hints — [English, Thai]
const GLF_W={
 dream:{say:[["There is something I've wanted to do since before I joined, and I can't put it off any more.","มีสิ่งที่อยากทำมาตั้งแต่ก่อนเข้าวง และหนูเลื่อนมันต่อไปไม่ได้แล้วค่ะ"],["The dream I came here with is still alive. I want to go after it properly.","ความฝันที่พาหนูมาที่นี่ยังอยู่ค่ะ หนูอยากไล่ตามมันอย่างจริงจัง"],["I kept telling myself “next year”. I don't want to say that again.","หนูบอกตัวเองว่า “ไว้ปีหน้า” มาตลอด ไม่อยากพูดแบบนั้นอีกแล้วค่ะ"]],pub:["I have a dream of my own, and I've decided to go and meet it.","หนูมีความฝันของตัวเอง และตัดสินใจจะออกไปหามันแล้วค่ะ"]},
 career:{n:['A new career path','เส้นทางอาชีพใหม่'],plan:['She wants to work full-time in the field she discovered through her jobs.','อยากทำงานเต็มตัวในสายที่ได้ค้นพบจากงานที่ผ่านมา'],time:['when her current jobs are finished','เมื่องานที่รับไว้ตอนนี้เสร็จครบ'],
  say:[["The jobs you gave me showed me a world I didn't know. I want to try it with everything I have.","งานที่ได้รับทำให้หนูเห็นโลกที่ไม่เคยรู้จัก หนูอยากลองทุ่มเทกับมันสุดตัวค่ะ"],["On the last set I realised I was happiest there. I want to do that work full-time.","ในกองครั้งล่าสุดหนูรู้ตัวว่ามีความสุขที่สุดตอนอยู่ตรงนั้น หนูอยากทำงานนั้นเต็มตัวค่ะ"],["I can't do both halfway. I'd like to choose the new path.","หนูทำสองอย่างแบบครึ่งๆ กลางๆ ไม่ได้ เลยอยากเลือกเส้นทางใหม่ค่ะ"]],
  talk:["I'm not leaving because I dislike it here. I simply found the work I want to do for the rest of my life.","หนูไม่ได้ไปเพราะไม่ชอบที่นี่นะคะ แค่ได้เจองานที่อยากทำไปตลอดชีวิตแล้ว"],pub:["I found the work I want to do next, thanks to everything I experienced here.","หนูเจองานที่อยากทำต่อไปแล้ว ขอบคุณทุกประสบการณ์จากที่นี่ค่ะ"],
  fut:["I'm going to work hard in the new field I found while I was here.","จากนี้หนูจะตั้งใจกับงานสายใหม่ที่ได้เจอระหว่างอยู่ที่นี่ค่ะ"],app:['path','Talk about growing in that field while she stays','คุยเรื่องเติบโตในสายงานนั้นไปพร้อมกับอยู่ในวง'],
  hint:[["The staff on set asked if I'd ever thought of doing this for a living. I couldn't answer.","ทีมงานในกองถามว่าเคยคิดจะทำงานนี้เป็นอาชีพไหม หนูตอบไม่ได้เลยค่ะ"],["I read the script again even though the job is over. I miss it.","งานจบไปแล้วแต่หนูยังหยิบบทมาอ่านอีก คิดถึงมันค่ะ"]]},
 study:{n:['Education','การศึกษา'],plan:['She wants to concentrate on her studies.','อยากทุ่มเวลาให้การเรียน'],time:['before the next school term','ก่อนเปิดเทอมหน้า'],
  say:[["I want to study seriously. I don't think I can do that and the stage at the same time.","หนูอยากเรียนอย่างจริงจัง และคิดว่าทำพร้อมกับงานบนเวทีไม่ไหวค่ะ"],["There's a school I really want to enter. I need to give it all my time.","มีที่เรียนที่หนูอยากเข้าให้ได้จริงๆ ต้องให้เวลากับมันทั้งหมดค่ะ"],["I've been studying between rehearsals, and I found out I want to learn more.","หนูแอบอ่านหนังสือระหว่างซ้อม แล้วก็รู้ว่าอยากเรียนให้มากกว่านี้ค่ะ"]],
  talk:["My classmates are all choosing their future. I want to choose mine too, before it's too late.","เพื่อนๆ กำลังเลือกอนาคตกันหมดแล้ว หนูก็อยากเลือกของตัวเองก่อนจะสายไปค่ะ"],pub:["I've decided to concentrate on my studies.","หนูตัดสินใจจะตั้งใจเรียนอย่างเต็มที่ค่ะ"],
  fut:["From now on I'll study hard for the future I chose.","จากนี้หนูจะตั้งใจเรียนเพื่ออนาคตที่เลือกไว้ค่ะ"],app:['time','Offer time for her studies while she stays','ให้เวลาเรียนระหว่างที่ยังอยู่ในวง'],
  hint:[["I fell asleep on my textbook after the show again.","เมื่อวานเล่นเสร็จก็หลับคาหนังสือเรียนอีกแล้วค่ะ"],["My teacher asked what I want to do after school. I said I'd think about it.","ครูถามว่าเรียนจบแล้วอยากทำอะไร หนูบอกว่าขอคิดดูก่อนค่ะ"]]},
 life:{n:['Her personal life','ชีวิตส่วนตัว'],plan:['She wants an ordinary, quieter life for a while.','อยากใช้ชีวิตธรรมดาเงียบๆ สักพัก'],time:['around the change of season','ช่วงเปลี่ยนฤดู'],
  say:[["I've been an idol for most of my youth. I'd like to find out who I am without the stage.","หนูใช้ช่วงวัยรุ่นเกือบทั้งหมดเป็นไอดอล อยากรู้ว่าตัวเองเป็นใครเวลาไม่มีเวทีค่ะ"],["There are small, ordinary things I've never done. I want time for them.","มีเรื่องธรรมดาเล็กๆ ที่หนูไม่เคยได้ทำ อยากมีเวลาให้มันบ้างค่ะ"],["I've started to picture my life ten years from now, and I want to begin building it.","หนูเริ่มนึกภาพตัวเองในอีกสิบปี และอยากเริ่มสร้างมันแล้วค่ะ"]],
  talk:["Nothing bad happened. I'm at an age where I think about the rest of my life, that's all.","ไม่มีเรื่องไม่ดีเกิดขึ้นนะคะ แค่ถึงวัยที่ต้องคิดถึงชีวิตที่เหลือแล้วเท่านั้นเอง"],pub:["I'd like to spend the next part of my life as an ordinary person.","หนูอยากใช้ชีวิตช่วงต่อไปในฐานะคนธรรมดาคนหนึ่งค่ะ"],
  fut:["I'm going to live a quiet, ordinary life for a while, and treasure it.","หนูจะใช้ชีวิตธรรมดาเงียบๆ สักพัก และจะรักษามันไว้ให้ดีค่ะ"],app:['time','Offer more time for her own life','ให้เวลาส่วนตัวมากขึ้น'],
  hint:[["I met my old friends yesterday. Their lives are so different from mine.","เมื่อวานเจอเพื่อนเก่า ชีวิตพวกเขาต่างจากหนูมากเลยค่ะ"],["What do people do on a normal weekend? I honestly don't know.","คนทั่วไปเขาทำอะไรกันวันหยุดเหรอคะ หนูไม่รู้จริงๆ"]]},
 peak:{n:['Leaving at her best','จบตอนที่ดีที่สุด'],plan:['She wants to finish while she is shining and then choose her next stage.','อยากจบในวันที่ยังเปล่งประกาย แล้วค่อยเลือกเวทีต่อไป'],time:['while her best song is still being sung','ช่วงที่เพลงที่ดีที่สุดยังมีคนร้องตาม'],
  say:[["I want everyone to remember me at my best. I think that moment is now.","หนูอยากให้ทุกคนจำหนูในวันที่ดีที่สุด และคิดว่าวันนั้นคือตอนนี้ค่ะ"],["I'm happy, really happy. That's exactly why I want to choose the ending myself.","ตอนนี้หนูมีความสุขมาก เพราะแบบนั้นเลยอยากเลือกตอนจบด้วยตัวเองค่ะ"],["If I stay, someone younger keeps waiting for this spot. I'd like to hand it over with a smile.","ถ้าหนูอยู่ต่อ น้องๆ ก็ต้องรอตำแหน่งนี้ต่อไป หนูอยากส่งต่อด้วยรอยยิ้มค่ะ"]],
  talk:["I don't want to stay until I only repeat myself. I want to walk off the stage with my head up.","หนูไม่อยากอยู่จนได้แต่ทำอะไรซ้ำๆ อยากเดินลงจากเวทีอย่างสง่างามค่ะ"],pub:["I want to finish while I can still shine for you, and pass this place to the next generation.","หนูอยากจบในวันที่ยังเปล่งประกายให้ทุกคนได้ และส่งต่อที่ตรงนี้ให้รุ่นต่อไปค่ะ"],
  fut:["I wanted you to remember me smiling, so I'll walk on with a smile.","หนูอยากให้ทุกคนจำรอยยิ้มของหนูได้ เลยจะก้าวต่อไปด้วยรอยยิ้มค่ะ"],app:['ack','Honour what she built and ask for one more chapter','ให้เกียรติสิ่งที่เธอสร้าง และขอเวลาอีกสักบท'],
  hint:[["The cheers yesterday were the loudest ever. I thought: I want to remember this forever.","เสียงเชียร์เมื่อวานดังที่สุดเท่าที่เคยมี หนูคิดเลยว่าอยากจำสิ่งนี้ไปตลอดค่ะ"],["The younger members are getting so good. It makes me happy, and it makes me think.","น้องๆ เก่งขึ้นมากเลยค่ะ ดีใจนะคะ แล้วก็ทำให้คิดอะไรหลายอย่าง"]]},
 complete:{say:[["When I look at the list I wrote on my first day, there's nothing left to cross out.","พอหยิบรายการที่เขียนไว้วันแรกมาดู ก็ไม่เหลืออะไรให้ขีดฆ่าแล้วค่ะ"],["I've done what I came here to do. I feel calm about it.","หนูได้ทำสิ่งที่ตั้งใจมาทำแล้ว และรู้สึกสงบใจกับมันค่ะ"],["My idol story has reached its last page, and it's a good last page.","เรื่องราวไอดอลของหนูมาถึงหน้าสุดท้ายแล้ว และเป็นหน้าสุดท้ายที่ดีค่ะ"]],pub:["I feel that my story as an idol is complete.","หนูรู้สึกว่าเรื่องราวในฐานะไอดอลของหนูสมบูรณ์แล้วค่ะ"]},
 family:{say:[["Something changed at home, and my family needs me closer.","ที่บ้านมีเรื่องเปลี่ยนไป และครอบครัวอยากให้หนูอยู่ใกล้ๆ ค่ะ"],["I talked with my family for a long time. I want to be there for them.","หนูคุยกับครอบครัวอยู่นาน และอยากอยู่ข้างๆ พวกเขาค่ะ"],["I've always put the group first. This time I want to put my family first.","ที่ผ่านมาหนูให้วงมาก่อนเสมอ ครั้งนี้หนูอยากให้ครอบครัวมาก่อนค่ะ"]],pub:["After talking with my family, I've decided to be by their side.","หลังคุยกับครอบครัว หนูตัดสินใจจะอยู่ข้างๆ พวกเขาค่ะ"]},
 fatigue:{say:[["It isn't only this week. I've been tired for a very long time.","ไม่ใช่แค่สัปดาห์นี้ค่ะ หนูเหนื่อยมานานมากแล้ว"],["I love the stage, but I have no strength left to love it properly.","หนูรักเวทีค่ะ แต่ไม่เหลือแรงจะรักมันให้ดีแล้ว"],["I keep waiting for the day I feel rested. It doesn't come.","หนูรอวันที่จะรู้สึกหายเหนื่อยมาตลอด แต่มันไม่มาสักทีค่ะ"]],pub:["I've run as far as I can, and now I'd like to rest.","หนูวิ่งมาไกลที่สุดเท่าที่ทำได้แล้ว ตอนนี้ขอพักนะคะ"]},
 health:{say:[["My doctor and I talked, and I need to put my health first.","หนูคุยกับหมอแล้ว ต้องให้สุขภาพมาก่อนค่ะ"],["I can't go on stage pretending I'm well any more.","หนูฝืนขึ้นเวทีแล้วทำเหมือนสบายดีไม่ได้อีกแล้วค่ะ"],["I want to get well, slowly, without counting the days until the next show.","หนูอยากค่อยๆ หายดี โดยไม่ต้องนับวันรอโชว์ครั้งถัดไปค่ะ"]],pub:["I've decided to put my health first.","หนูตัดสินใจให้สุขภาพมาก่อนค่ะ"]},
 over:{say:[["I've waited for my chance for a long time. I'd like to look for it somewhere else.","หนูรอโอกาสมานานแล้ว อยากลองไปหามันที่อื่นดูค่ะ"],["Every time the lineup is read out, I listen for my name. I'm tired of listening.","ทุกครั้งที่ประกาศรายชื่อ หนูตั้งใจฟังชื่อตัวเองเสมอ ตอนนี้เหนื่อยที่จะฟังแล้วค่ะ"],["I don't blame anyone. I just don't see where I fit here any more.","หนูไม่โทษใครค่ะ แค่มองไม่เห็นแล้วว่าตัวเองอยู่ตรงไหนของที่นี่"]],pub:["I want to look for a new place where I can grow.","หนูอยากหาที่ใหม่ที่จะได้เติบโตค่ะ"]},
 offer:{say:[["Another agency has made me a serious offer, and I'd like to accept it.","มีค่ายอื่นยื่นข้อเสนอจริงจังให้หนู และหนูอยากรับมันค่ะ"],["A door has opened outside. I'm afraid it won't open twice.","มีประตูเปิดให้หนูข้างนอก หนูกลัวว่ามันจะไม่เปิดเป็นครั้งที่สองค่ะ"],["They showed me a plan with my name on it. I thought about it for weeks.","เขาเอาแผนงานที่มีชื่อหนูมาให้ดู หนูคิดเรื่องนี้มาหลายสัปดาห์แล้วค่ะ"]],pub:["I've been given a chance to try something new, and I've decided to take it.","หนูได้รับโอกาสให้ลองสิ่งใหม่ และตัดสินใจจะคว้ามันไว้ค่ะ"]},
 unhappy:{say:[["I smile on stage, and then I can't remember why.","หนูยิ้มบนเวที แล้วก็นึกไม่ออกว่ายิ้มเพราะอะไรค่ะ"],["I don't want to begin to hate something I used to love.","หนูไม่อยากเริ่มเกลียดสิ่งที่เคยรักค่ะ"],["I tried to change how I feel. I couldn't.","หนูพยายามเปลี่ยนความรู้สึกตัวเองแล้ว แต่ทำไม่ได้ค่ะ"]],pub:["I thought about my own happiness, and this is my answer.","หนูคิดถึงความสุขของตัวเอง และนี่คือคำตอบค่ะ"]}};
const GLF_OP={Genki:[["Producer, do you have a minute? I'll try not to cry!","โปรดิวเซอร์ พอมีเวลาไหมคะ หนูจะพยายามไม่ร้องไห้!"],["Ehehe… this is hard to say, so I'll say it fast.","แหะๆ… พูดยากจัง งั้นขอพูดเร็วๆ เลยนะคะ"]],Cool:[["I'll be direct.","ขอพูดตรงๆ นะคะ"],["I've already made up my mind, so please hear me out.","หนูคิดดีแล้ว ช่วยฟังให้จบก่อนนะคะ"]],Shy:[["Um… I practised this in the mirror…","เอ่อ… หนูซ้อมพูดเรื่องนี้หน้ากระจกมาแล้ว…"],["I'm sorry, my voice is shaking a little…","ขอโทษนะคะ เสียงหนูสั่นนิดหน่อย…"]],Elegant:[["Thank you for making time for me today.","ขอบคุณที่สละเวลาให้วันนี้นะคะ"],["I wanted you to be the first to know.","หนูอยากให้โปรดิวเซอร์รู้เป็นคนแรกค่ะ"]],Airhead:[["I had a memo for this… and I lost it. So, from my heart!","หนูจดโน้ตมา… แต่ทำหาย งั้นขอพูดจากใจเลยนะคะ!"],["This isn't a joke, okay? I know it sounds like one.","ครั้งนี้ไม่ได้ล้อเล่นนะคะ รู้ว่าฟังดูเหมือน"]],Serious:[["I've thought about this for a long time.","หนูคิดเรื่องนี้มานานแล้วค่ะ"],["I owe you a proper explanation.","หนูควรอธิบายให้โปรดิวเซอร์ฟังดีๆ ค่ะ"]]};
// merge the new reasons into the existing tables (one motivation system)
Object.entries(GLF_W).forEach(([k,w])=>{if(!w.n)return;MOT_WHY[k]=w.n[0];MOT_HINT[k]=()=>w.hint.map(z=>z[0]);PERS_APP[k]=[w.app[0],w.app[1]];
 try{I18N_TH[w.n[0]]=w.n[1];I18N_TH[w.app[1]]=w.app[2];I18N_TH[w.fut[0]]=w.fut[1];w.hint.forEach(z=>I18N_TH[z[0]]=z[1])}catch(e){}});
const glfFut=()=>Object.fromEntries(Object.entries(GLF_W).filter(z=>z[1].fut).map(([k,w])=>[k,w.fut[0]]));
// ---- personal goals: reached only through her real records ------------------------------------------------------------------------
const glfTh=m=>{try{return((thMemPerfStats()||{})[m.id]||{}).n|0}catch(e){return 0}};
const glfCap=m=>(m.mh||[]).some(e=>e.t=='cap'||e.t=='gcap'||e.t=='cap_start');
const GLF_G={sen:[m=>srOf(m).sel/4,()=>3],cen:[m=>srOf(m).cen,m=>1.2+(m.pop||0)/60],ge:[m=>(m.geRec||[]).some(r=>r.rank&&r.rank<=7)?1:(m.geRec||[]).some(r=>r.rank&&r.rank<=16)?.6:0,()=>1.4],th:[m=>glfTh(m)/100,()=>1.6],act:[m=>((m.act&&m.act.works||[]).length+(m.gt.jb.acting||0)/3)/2,m=>m.mot&&m.mot.dream=='acting'?3:.5],mod:[m=>(m.gt.jb.model||0)/5,m=>m.mot&&m.mot.dream=='model'?3:.5],
 tv:[m=>(m.gt.jb.variety||0)/6,m=>m.mot&&m.mot.dream=='variety'?3:.6],fan:[m=>(m.pop||0)/75,()=>1.2],cap:[m=>glfCap(m)?1:0,m=>m.pers=='Serious'?1:.4],yr:[m=>yrsIn(m)/5,()=>1.6]};
const glfFul=m=>{const L=m.gt.g;return L.length?L.reduce((a,k)=>{let v=0;try{v=+GLF_G[k][0](m)||0}catch(e){}return a+Math.min(1,v)},0)/L.length:0};
const glfR=(a,b)=>+(a+Math.random()*(b-a)).toFixed(2);
function glfInit(m){const o=m.gt;if(o&&o.g&&o.z)return o;const P=m.pers||'Serious',G=m.gt={v:null,g:[],jb:{},mor:m.mor??60,hp:Math.min(wlOf(m).ph??70,wlOf(m).mh??70),fat:0,fe:0,se:0,st:null,
  // temperament: t = how strongly years weigh, a = ambition (being overlooked, new fields), l = private life, p = wants to leave at her best, e = simply loves being an idol
  z:{t:glfR(.75,1.25),a:glfR(.6,1.2)+({Cool:.1,Serious:.1}[P]||0),l:glfR(.4,1.2)+({Shy:.15,Elegant:.1}[P]||0),p:glfR(0,1)+({Cool:.15,Elegant:.2}[P]||0),e:glfR(-5,7)+({Genki:3,Airhead:2}[P]||0),
   // what weighs on her more or less than on others
   w:Object.fromEntries(GLF_KS.map(k=>[k,glfR(.65,1.35)]))}};
 const K=Object.keys(GLF_G);while(G.g.length<3){const L=K.filter(k=>!G.g.includes(k)),w=L.map(k=>GLF_G[k][1](m));let t=Math.random()*w.reduce((a,b)=>a+b,0);G.g.push(L[Math.max(0,w.findIndex(x=>(t-=x)<0))])}return G}
const GLF_KS=['dream','career','offer','study','life','family','health','fatigue','complete','peak','over','unhappy'];
const GLF_TEN=[[0,0],[1,2],[3,11],[5,17],[8,22],[12,28],[16,34],[30,48]];
const glfTen=y=>{for(let i=1;i<GLF_TEN.length;i++)if(y<=GLF_TEN[i][0]){const[a,b]=GLF_TEN[i-1],[c,d]=GLF_TEN[i];return b+(d-b)*(y-a)/(c-a)}return 55};
// what she did in another field: jobs of the last years (fading) and dramas
function glfField(m){const J=m.gt.jb,F={acting:J.acting||0,model:J.model||0,variety:J.variety||0,solo:J.solo||0};((m.act&&m.act.works)||[]).forEach(w=>{if(w.rel!=null&&S.day-w.rel<1100)F.acting+=w.role=='lead'?4:2});
 const d=(m.mot||{}).dream,L=Object.entries(F).map(([k,n])=>[k,n*(k==d?1:.45)]).sort((a,b)=>b[1]-a[1]);return{k:L[0][0],x:L[0][1],own:F[d]||0}}
// ---- the reasons (0–110 each), together -----------------------------------------------------------------------------------------------
{const f=motFactors;motFactors=function(m){const B=f.apply(this,arguments);try{const G=glfInit(m),M=m.mot,z=G.z,y=yrsIn(m),a=m.age||18,fl=glfField(m),fu=glfFul(m),r=srOf(m),yo=Math.min(1,y/4),F={};
  F.dream=M.dream=='none'?0:M.ds*.56+Math.min(14,y*2)+Math.min(18,fl.own*2)-(S.day<(M.cool||0)?30:0);
  F.career=Math.min(85,fl.x*11)*z.a*yo;
  F.study=G.se;F.life=Math.max(0,a-21)*6.5*z.l*Math.min(1,.4+y/6);F.family=M.fam*.45+G.fe+Math.max(0,a-25)*2;
  F.health=Math.max(0,60-G.hp)*1.7+(wlOf(m).leaves||[]).filter(l=>S.day-(l.end??l.start)<730).length*16;
  F.fatigue=G.fat*1.1;F.over=(B.over*.45+Math.min(42,(r.consNone|0)*5))*z.a*Math.min(1,.4+y/3);F.offer=B.offer;
  F.complete=(78*fu*fu+Math.min(20,Math.max(0,y-5)*4))*Math.min(1,.1+y/5.5);
  F.peak=y>=4&&(m.pop||0)>=55&&fu>=.5?(((m.pop||0)-45)*.9+Math.min(28,(y-3)*5))*Math.min(1.2,.45+z.p*.75):0;
  F.unhappy=Math.max(0,56-G.mor)*2.1+Math.max(0,45-(m.loy??50))*.7;Object.keys(F).forEach(k=>F[k]=cl(Math.round(F[k]*(z.w[k]||1)),0,110));return F}catch(e){console.error(e);return B}}}
// people: close friends in the group hold her; a close friend who left makes her think
function glfPeople(m){let near=0,left=0;try{const P=relS().p;for(const k in P){const p=P[k];if(p.a!=m.id&&p.b!=m.id)continue;const i=p.a==m.id?0:1,x=p.x[i];if(x<60)continue;const o=ctMem(i?p.a:p.b);if(!o)continue;if(S.members.includes(o))near+=x>=75?2.2:1.1;else if(o.gradDay!=null&&S.day-o.gradDay<300)left+=x>=75?4:2}}catch(e){}return{near:Math.min(8,near),left:Math.min(9,left)}}
// everything weighed together → the hidden value she moves towards
function glfWeigh(m){const G=glfInit(m),F=motFactors(m),L=Object.entries(F).sort((a,b)=>b[1]-a[1]),y=yrsIn(m),P=glfPeople(m),r=srOf(m),fu=glfFul(m);
 const pull=L[0][1]*.5+L[1][1]*.22+L[2][1]*.1,sat=(m.loyLog||[]).filter(z=>S.day-z.day<200).reduce((a,z)=>a+z.d,0),
  // reasons to stay: trust, enjoying the days, friends, a future here (goals still open while she gets chances), the first years
  // — they add up less and less: even a perfectly happy, loyal member can feel it is time
  h0=((m.loy??50)-50)*.2+(G.mor-55)*.16+G.z.e+P.near-P.left+Math.max(-4,Math.min(4,sat*.5))+(1-fu)*(r.cons>0?9:3),
  hold=(h0>0?GLF_K.cap*(1-Math.exp(-h0/GLF_K.cap)):h0)+Math.max(0,(2-y)*4)+(m.stay&&S.day<m.stay.until?18:0);
 return{T:Math.max(0,Math.min(100,glfTen(y)*G.z.t+pull-hold)),L,F}}
motPress=function(m){const G=glfInit(m),W=glfWeigh(m);if(G.v==null)G.v=W.T*.75;return{P:Math.round(G.v),why:G.st&&W.F[G.st.why]>=W.L[0][1]*.7?G.st.why:W.L[0][0],F:W.F,top:W.L[0][1]}};
// ---- frequency reference: how active the whole company was in the last two years ------------------------------------------------------
function glfSens(){const X=S.glf=S.glf||{t0:S.day},c=X.c;if(c&&S.day-c[0]<30)return c[1];const back=Math.min(730,S.day-X.t0);let k=1;
 if(back>=365){const n=(S.alumni||[]).filter(a=>a.gradDay!=null&&S.day-a.gradDay<=back&&!(a.dep&&a.dep.kind=='dismiss')).length+S.members.filter(a=>a.grad&&a.grad.kind!='dismiss').length,r=n/Math.max(1,S.members.length+n/2)/(back/365);X.r=+r.toFixed(3);k=r<GLF_REF[0]?Math.min(1.2,1+(GLF_REF[0]-r)*6):r>GLF_REF[1]?Math.max(.85,1-(r-GLF_REF[1])*3):1}
 // a save that meets this system for the first time: old hands do not all start thinking in the same month
 k*=Math.min(1,.4+.6*(S.day-X.t0)/365);X.c=[S.day,k];return k}
const GLF_LIFE={study:1,family:1,health:1};
const GLF_URG={health:1,unhappy:1,family:1};
// ---- once a month, on her own day (called by motMonthly) ----------------------------------------------------------------------------------
function glfMonth(m){const G=glfInit(m),M=m.mot,w=wlOf(m),B=(+w.load||0),a=m.age||18,mo=dayDate(S.day).getMonth();
 // long-term averages: one bad week changes little
 G.mor=+(G.mor+((m.mor??60)-G.mor)*.25).toFixed(1);G.hp=+(G.hp+(Math.min(w.ph??70,w.mh??70)-G.hp)*.3).toFixed(1);
 let sh=0;try{const P=thS().pf;for(let i=P.length-1;i>=0&&P[i].day>S.day-30;i--)if((P[i].mem||[]).includes(m.id))sh++}catch(e){}
 G.fat=+(G.fat+(Math.min(90,Math.max(0,sh-10)*4+Math.max(0,50-(m.en??80))*1.1+B*.35+(+w.str||0)*.25)-G.fat)*.2).toFixed(1);for(const k in G.jb)G.jb[k]=+(G.jb[k]*.975).toFixed(2);
 // life goes on: school decisions, family circumstances, dreams that grow or fade
 G.fe=+(G.fe*.93).toFixed(1);if(G.fe<8&&Math.random()<.004){G.fe=glfR(35,75)}G.se=+(G.se*.93).toFixed(1);
 if((a==17||a==18||a==21||a==22)&&(mo>=9||mo<=1)&&G.se<15&&Math.random()<(M.dream=='study'?.11:m.pers=='Serious'?.05:.025))G.se=glfR(35,M.dream=='study'?85:70);
 if(M.dream!='none')M.ds=Math.round(cl(M.ds+(Math.random()-.48)*3+(glfField(m).own>3?.7:0),5,75)*10)/10;else if(yrsIn(m)>3&&Math.random()<.008){const k=glfField(m).k;M.dream=glfField(m).x>1?k:pick(['acting','solo','model','variety','study']);M.ds=rnd(10,30)}
 if(!M.off&&(m.pop||0)>=55&&yrsIn(m)>=3&&Math.random()<.004+Math.min(.01,glfField(m).x*.001)){M.off={day:S.day,until:S.day+120,ag:pick(MOT_AG)};hev(m,{t:'mot_offer',ag:M.off.ag})}else if(M.off&&S.day>=M.off.until+300)M.off=null;
 const W=glfWeigh(m);G.v=+(G.v==null?W.T*.75:G.v+(W.T-G.v)*(W.T>G.v&&GLF_LIFE[W.L[0][0]]?.45:.3)).toFixed(1);if(m.grad||m.req||m.status=='graduated')return;
 const c=m.ct||{end:S.day+999},left=c.end-S.day,why=W.L[0][0],urg=GLF_URG[why];
 if(!G.st){const h=Math.max(0,Math.min(.3,(G.v-GLF_K.on)/GLF_K.w))*glfSens()*(m.stay&&S.day<m.stay.until?.35:1);
  if(h>0&&Math.random()<h)G.st={d:S.day,why,at:S.day+(urg?rnd(20,60):rnd(60,m.pers=='Serious'||m.pers=='Shy'?270:210))}}
 else if(S.day>=G.st.at){
  // close to the contract end she lets the contract talk decide, unless it cannot wait
  if(c.next==null&&left<=(urg?120:330)){if(left>0&&left<=180&&c.talk)G.st=null;else if(left>180)G.st.at=S.day+30}
  else if(Math.random()<Math.max(.05,Math.min(.95,(G.v-GLF_K.go)/GLF_K.gw)))motRequest(m,{P:Math.round(G.v),why:W.F[G.st.why]>=W.L[0][1]*.7?G.st.why:why,F:W.F,top:W.L[0][1]});
  else{G.st=null;G.v=Math.max(0,G.v-10)}}
 // hints: only what she says — never a number
 const wk=Math.floor(S.day/7);if(MOT_WK.w!=wk)MOT_WK={w:wk,n:0};const hw=G.st&&W.F[G.st.why]>=20?G.st.why:why;
 if(!m.req&&(G.st||G.v>GLF_K.on)&&W.L[0][1]>30&&(!m.hintD||S.day-m.hintD>=90)&&MOT_WK.n<2&&Math.random()<(G.st?.6:.15)&&MOT_HINT[hw]&&(hw!='offer'||M.off)){MOT_WK.n++;m.hintD=S.day;const t=pick(MOT_HINT[hw](m));m.hints=m.hints||[];m.hints.push({day:S.day,why:hw,t});if(m.hints.length>8)m.hints.shift();hev(m,{t:'mot_hint',txt:t});CTQ.push(`<div class="ctbd">💭 <b>${esc(m.name)}</b>: <span class="ctsay">“${esc(t)}”</span></div>`)}}
const GLF_K={on:39,w:340,go:28,gw:36,cap:18};
// ---- contract talk: her intention follows her whole situation -----------------------------------------------------------------------------
ctIntent=function(m){const v=motPress(m).P,G=m.gt,q=62+((m.loy??50)-50)*.2+(G.mor-55)*.2+((m.pas??60)-60)*.12-Math.max(0,v-18)*1.05-(G.st?10:0)+rnd(-9,9);return q>40?'renew':q<20?'grad':'und'};
// ---- her own words: built from her reason and her real career ---------------------------------------------------------------------------------
function glfFacts(m,why){const r=srOf(m),y=Math.floor(yrsIn(m)),ge=(m.geRec||[]).filter(z=>z.rank).sort((a,b)=>a.rank-b.rank)[0],w=((m.act&&m.act.works)||[]).at(-1),L=[],P=(()=>{try{return fmClose(m)[0]}catch(e){return null}})();
 if(['dream','career','offer'].includes(why)&&w&&w.title)L.push(['w',w.title]);if(['complete','peak','exp'].includes(why)){if(ge&&ge.rank<=16)L.push(['g',ge.rank]);if(r.lastCen)L.push(['c',r.lastCen.title])}
 if(why=='over'&&r.consNone>=2)L.push(['n',r.consNone]);if(y>=2)L.push(['y',y]);if(r.sel>=3&&why!='over')L.push(['s',r.sel]);if(P&&['family','life','health','unhappy','study'].includes(why))L.push(['p',P]);return L.length?L[Math.floor(Math.random()*Math.min(2,L.length))]:null}
const glfFact=f=>!f?'':({w:x=>CV_T(`Working on “${x}” made that clear to me.`,`ตอนได้ทำ “${x}” หนูยิ่งมั่นใจค่ะ`),g:x=>CV_T(`Standing at ${ordN(x)} place in the General Election is something I'll carry for life.`,`การได้ยืนในอันดับ ${x} ของงานเลือกตั้ง เป็นสิ่งที่หนูจะจำไปทั้งชีวิตค่ะ`),c:x=>CV_T(`I was even the Center of “${x}”.`,`หนูได้เป็นเซ็นเตอร์ในเพลง “${x}” ด้วยซ้ำค่ะ`),n:x=>CV_T(`I wasn't chosen ${x} times in a row.`,`หนูไม่ติดเซ็มบัตสึติดกัน ${x} ครั้งแล้วค่ะ`),y:x=>CV_T(`I've been here for ${x} years now.`,`หนูอยู่ที่นี่มา ${x} ปีแล้วค่ะ`),s:x=>CV_T(`I was in the Senbatsu ${x} times, and I'm grateful for each one.`,`หนูติดเซ็มบัตสึมา ${x} ครั้ง ขอบคุณทุกครั้งเลยค่ะ`),p:x=>CV_T(`I've already told ${x}. We both cried.`,`หนูบอก ${x} ไปแล้ว ร้องไห้กันทั้งคู่เลยค่ะ`)}[f[0]]||(()=>''))(f[1]);
const glfTx=p=>p?CV_T(p[0],p[1]):'';
function glfSay(m,R){const Y=R.sy,W=GLF_W[R.why];return[glfTx((GLF_OP[m.pers]||GLF_OP.Serious)[Y.o]),glfTx(W.say[Y.v]),glfFact(Y.f)].filter(Boolean).join(' ')}
{const f=motRequest;motRequest=function(m,R){const r=f.apply(this,arguments);try{const q=m.req;if(q&&GLF_W[q.why]){
  // two members who ask in the same season never use the same words
  const used=S.members.filter(x=>x!=m&&x.req&&x.req.sy&&x.req.why==q.why).map(x=>x.req.sy.v),free=[0,1,2].filter(i=>!used.includes(i));q.sy={o:rnd(0,1),v:free.length?pick(free):rnd(0,2),f:glfFacts(m,q.why)};if(m.gt)m.gt.st=null;
  const i=CTQ.length-1;if(i>=0)CTQ[i]=ctReqHtml(m)}}catch(e){console.error(e)}return r}}
{const f=ctReqHtml;ctReqHtml=function(m){const R=m&&m.req;try{if(R&&R.sy){const W=GLF_W[R.why];R.feel=glfSay(m,R);if(W.plan)R.plan=glfTx(W.plan);if(W.time)R.timing=glfTx(W.time);if(R.talk&&W.talk)R.talk2=glfTx(W.talk)}}catch(e){console.error(e)}return f.apply(this,arguments)}}
{const f=persTry;persTry=function(mid){const m=get(mid),was=m&&m.req;const r=f.apply(this,arguments);if(was&&!m.req&&m.gt){m.gt.st=null;m.gt.v=Math.max(0,(+m.gt.v||0)-16)}return r}}
// announcement: her reason in her own public words (contract end: also what moved her)
{const f=ctAnnounce;ctAnnounce=function(m,o){let why=null;try{if(m&&!m.grad&&!(o&&o.kind=='dismiss')){why=(m.req&&m.req.why)||motPress(m).why;m._glw=why}}catch(e){}const r=f.apply(this,arguments);try{if(why&&m.grad&&m.grad.kind!='dismiss')m.grad.sub=why}catch(e){}if(m)delete m._glw;return r}}
{const f=ctAnnHtml;ctAnnHtml=function(m){let h=f.apply(this,arguments);try{const G=m.grad,k=m._glw||G.sub,W=GLF_W[k];if(G.kind=='dismiss'||!W)return h;const s=`${G.reason=='exp'?CV_T('I will finish my contract and graduate.','หนูจะอยู่จนครบสัญญา แล้วจบการศึกษาค่ะ')+' ':''}${glfTx(W.pub)} ${CV_T("Thank you for always supporting me. I'll give everything until the very last day.",'ขอบคุณที่คอยสนับสนุนกันมาตลอด หนูจะทำเต็มที่จนถึงวันสุดท้ายค่ะ')}`;h=h.replace(/<p class="ctsay">[\s\S]*?<\/p>/,()=>`<p class="ctsay">“${esc(s)}”</p>`);
 // the rest of the announcement in clean Thai (the sentence parts around the bold text cannot be translated one by one)
 if(CV_T(0,1)){const N=esc(m.name);h=h.replace(/<p><b>[\s\S]*? announced her graduation from [\s\S]*?<\/p>/,()=>`<p><b>${N}</b> ประกาศจบการศึกษาจาก ${esc(gn(m.group))} ทำกิจกรรมถึงวันที่ <b>${jd(G.target)}</b> เป็นอย่างช้า และจะจบการศึกษาในสเตจจบการศึกษาของตัวเอง</p>`).replace(/<p class="st">Fans reacted strongly:[\s\S]*?<\/p>/,`<p class="st" data-notr>แฟนๆ พูดถึงกันทั้งวันและกระแสของ ${N} พุ่งขึ้น วางแผนสเตจจบการศึกษาและชุดจบการศึกษาได้ในโปรไฟล์ (สัญญาและการจบการศึกษา)</p>`)}}catch(e){console.error(e)}return h}}
// ---- work in other fields -----------------------------------------------------------------------------------------------------------------------
function glfJob(m,k,n){if(!m)return;const G=glfInit(m);motInit(m);G.jb[k]=+((G.jb[k]||0)+n).toFixed(2);
 // the kind of work she wants: satisfied, and at the same time more curious about that world
 if(m.mot.dream==k){m.mot.ds=cl(m.mot.ds+.8,0,75);if(!G.jd||S.day-G.jd>=30){G.jd=S.day;m.loy=cl((m.loy??50)+1);m.mor=cl((m.mor??60)+1)}}}
{const f=xeRun;xeRun=function(r){const was=r&&r.status,out=f.apply(this,arguments);try{if(r&&was=='accepted'&&r.status=='done'&&r.res&&Array.isArray(r.res.mem)){const A=r.acts||[],b=r.bk||'',k=A.includes('act')||A.includes('voice')||b=='drama'?'acting':A.includes('fashion')||A.includes('photo')||A.includes('cm')||r.cat=='fashion'||r.cat=='cm'?'model':A.includes('live')?'solo':'variety',n=r.res.mem.length<=2?1:r.res.mem.length<=6?.5:.2;r.res.mem.forEach(z=>glfJob(get(z.id),k,k=='solo'?n*.4:n))}}catch(e){console.error(e)}return out}}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{S.glf=S.glf||{t0:S.day};S.members.forEach(m=>{motInit(m);const G=glfInit(m);if(G.v==null)G.v=Math.min(GLF_K.on+4,glfWeigh(m).T*.75)})}catch(e){console.error(e)}return r}}
