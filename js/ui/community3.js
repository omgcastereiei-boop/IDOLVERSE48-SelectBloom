// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Fan Community v3 & member feelings v2
// -------------------------------------------------------------------------------------
//  Extends the Fan Community (community.js / community-tpl.js / community-drama.js) and the Senbatsu
//  reactions (wellness.js WLD) — nothing runs in parallel, the same posts / threads / reactions are used.
//  · Many more lines for every common meaning, written as fans really type (Thai written on its own,
//    not translated), plus new, more dramatic meanings (shock, favouritism, tears, wallet wars, luck).
//  · Context rules — fans read the group's real situation before they talk:
//      - every active member is in the lineup (a small / first-generation group): nobody complains about
//        "the same faces" or "who was left out"; fans talk about the family feel and wanting a 2nd gen;
//      - the lineup comes from the General Election (geNext single) or the Janken Tournament (jk single):
//        nobody blames management for the Center or the lineup; fans talk about votes, wallets and luck.
//  · Big events (Senbatsu announcement, General Election, Request Hour, Janken Tournament) bring far more
//    posts and longer reply threads than an ordinary day.
//  · Janken Tournament: live talk while it runs and a results wave (Queen, upsets, lucky first-timers).
// =====================================================================================
const CM3_BIG=new Set(['sen','ge','prege','rh','jk','jklive']);
const cm3Add=(k,en,th)=>{const I=CM_I[k];if(!I)return;I.en.push(...en);I.th.push(...th)};
const cm3New=(k,tone,who,en,th)=>{CM_I[k]={tone,who,en,th}};
try{CM_INT.jk='ev';CM_INT.jklive='ev'}catch(e){}

// ---- 1. more lines for the common meanings ---------------------------------------------------------------------------------------
cm3Add('firstSen',["FIRST SENBATSU FOR {m}. I'm screaming in a library rn","{m} in the {t} senbatsu... I've waited since her first theater show for this","Mom, look! {m} made senbatsu!! (my mom doesn't care but I do)","They finally put {m} in. Took them long enough but I'll take it"],
 ["ติดเซ็มครั้งแรกแล้วว {m} แงงง ร้องไห้หน้าจอมือถือเลย","รอวันนี้ตั้งแต่ดู {m} เล่นเธียเตอร์ครั้งแรก ในที่สุดดด","แม่ดูดิ {m} ติดเซ็มแล้ว!! (แม่ไม่สนแต่หนูสน 555)","ค่ายใส่ {m} สักทีนะ ช้าไปหน่อยแต่ก็ขอบคุณมากๆ","เปิดลิสต์มาเห็นชื่อ {m} มือสั่นเลย นี่เรื่องจริงใช่มั้ย","ขอบคุณที่ไม่ทิ้งกัน {m} ติดเซ็ม {t} แล้วนะทุกคนนน"]);
cm3Add('firstCenter',["{m} CENTER??? I need someone to pinch me","Center {m}. The office finally listened. Crying","I've had the {m} center dream since forever and it's real now","{m} center of {t}. Everyone who doubted her, where are you now"],
 ["เซ็นเตอร์ {m} จริงดิ ใครก็ได้หยิกที","{m} ได้เซ็นเตอร์ ค่ายฟังเสียงแฟนแล้ว ร้องไห้หนักมาก","ฝันอยากเห็น {m} ยืนกลางมานานมาก วันนี้มันเกิดขึ้นจริงแล้ว","เซ็นเตอร์ {t} คือ {m} ใครที่เคยดูถูกน้อง ไปไหนกันหมดแล้วคะ","ไม่ไหวแล้ว เซ็นเตอร์ {m} ใจเต้นแรงมาก ต้องไปอัดแผ่นแล้ว","ยุคของ {m} เริ่มแล้วววว จดวันที่ไว้เลยทุกคน"]);
cm3Add('repeatCenter',["{m} center again ({k} in a row). At this point just rename the group after her","{k} straight singles with {m} in the middle. I like her but come on","The office really said 'why change what works' with {m} huh"],
 ["{m} เซ็นเตอร์อีกแล้ว {k} ซิงติด เปลี่ยนชื่อวงเป็นชื่อน้องไปเลยมั้ย","ชอบ {m} นะ แต่ {k} ซิงติดนี่ก็เกินไปป่ะ","ค่ายแบบ ของมันดีอยู่แล้วจะเปลี่ยนทำไม ใช่ม้า {m} อีกแล้ว","เซ็นเตอร์หน้าเดิม {k} ซิงแล้ว คนอื่นในวงก็เก่งนะคะค่าย","ไม่ได้เกลียด {m} เลย แต่อยากเห็นคนอื่นยืนกลางบ้าง แค่นั้นจริงๆ"]);
cm3Add('excluded',["{m} not in {t}... I literally refreshed the page three times","No {m}. I'm fine. I'm totally fine. (I'm not fine)","Who made this lineup and why is {m} not in it"],
 ["{m} ไม่ติด {t}... รีเฟรชหน้าไปสามรอบแล้ว ไม่มีชื่อจริงๆ","ไม่มี {m} ไม่เป็นไร ไม่เป็นไรจริงๆ (เป็นมาก)","ใครทำลิสต์นี้ ทำไมไม่มี {m} คะ ตอบหน่อย","น้ำตาจะไหล {m} หลุดเซ็ม ฟอร์มดีขนาดนั้น","ทำใจไม่ได้เลย ซิงนี้ขอพักไว้ก่อน รอ {m} กลับมานะ"]);
cm3Add('excludedStreak',["{k} lineups in a row without {m}. I'm out of patience and out of tissues","At this point leaving {m} out feels personal","{k} singles. {k}. And {m} still isn't in. Explain"],
 ["{k} ซิงติดแล้วที่ไม่มี {m} ทั้งความอดทนทั้งทิชชู่หมดแล้ว","ไม่ใส่ {m} ติดกันขนาดนี้ เริ่มรู้สึกว่าค่ายตั้งใจละนะ","{k} ซิงเลยนะ {k} ซิง! {m} ยังไม่ได้ติดอีก อธิบายมาค่ะ","ซื้อแผ่นทุกซิง จับมือทุกรอบ แต่ {m} ก็ยังหลุดซ้ำๆ เหนื่อยใจ","จะทวงที่ให้ {m} จนกว่าค่ายจะได้ยิน #ให้{m}ติดเซ็ม"]);
cm3Add('returnee',["{m} BACK IN SENBATSU. The comeback arc is real","Welcome home {m}. The title track missed you"],
 ["{m} กลับมาติดเซ็มแล้วว ซีซั่นคัมแบ็กมาจริง","ยินดีต้อนรับกลับบ้านนะ {m} เพลงหลักคิดถึงเธอ","หายไปนานแต่กลับมาแล้ว {m} คราวนี้อย่าหลุดอีกนะ"]);
cm3Add('lineupLike',["Okay this lineup is actually elite. Whoever picked it, raise","No notes on this senbatsu. Everyone looks like they belong","This lineup has main character energy, I'm excited"],
 ["ไลน์อัปนี้คือดีมาก ใครจัด ขอขึ้นเงินเดือนให้เลย","เซ็มรอบนี้ไม่มีอะไรต้องติ ทุกคนดูเหมาะกับเพลงหมด","ลิสต์นี้คือดีย์ รอดูหน้าปกกับ MV แล้ว","ชอบทุกคนในลิสต์ ซิงนี้ต้องปังแน่นอน","บาลานซ์รุ่นพี่รุ่นน้องดี ดูออกเลยว่าคิดมาแล้ว"]);
cm3Add('centerGuess',["Calling it now: {m} centers the next single. Screenshot this","My bet for the next center is {m} and I'll die on this hill"],
 ["ทายไว้ตรงนี้เลย ซิงหน้าเซ็นเตอร์ {m} แคปเก็บไว้","ลงขันเลย ซิงหน้าเซ็นเตอร์ต้อง {m} ใครเอาด้วยบ้าง","รู้สึกว่าถึงเวลาของ {m} แล้วนะ ซิงหน้าลุ้นเลย"]);
cm3Add('geWin',["{m} is number one. The fans did that. WE did that","{m} on the throne. Every single ballot was worth it","Queen {m}. I've been crying since the announcement"],
 ["{m} ที่หนึ่ง!!! แฟนๆ ทำได้ พวกเราทำได้","{m} ขึ้นบัลลังก์แล้ว ทุกโหวตที่ทุ่มไปคุ้มมาก","ร้องไห้ตั้งแต่ประกาศชื่อ {m} ที่หนึ่งจริงๆ ด้วย","ราชินีคนใหม่ชื่อ {m} จำไว้เลย","บัตรโหวตเป็นกองๆ ที่ส่งไปไม่สูญเปล่า ขอบคุณ {m} ที่ให้พวกเราได้ดีใจ"]);
cm3Add('geUp',["{m} jumped from {r2} to {r}! The climb is unreal","From {r2} to {r}. {m} fans went to war this year"],
 ["{m} จากอันดับ {r2} พุ่งมา {r}! ไต่ขึ้นมาแบบไม่น่าเชื่อ","{r2} ไป {r} แฟน {m} ปีนี้ทุ่มสุดตัวจริง","ใครว่า {m} ไม่มีแฟน ดูอันดับปีนี้ซะ","ขยับขึ้นมาเยอะขนาดนี้ {m} ร้องไห้บนเวทีแน่ๆ"]);
cm3Add('geDown',["{m} dropped from {r2} to {r}. I don't want to talk about it","{r2} to {r} for {m}... her speech broke me"],
 ["{m} ร่วงจาก {r2} มา {r} ไม่อยากพูดถึงเลย","จาก {r2} เหลือ {r} สปีชของ {m} ทำใจสลายมาก","ปีนี้ซัพ {m} ไม่พอเอง ขอโทษนะน้อง ปีหน้าเอาคืน","อันดับตกแบบนี้ {m} ต้องเสียใจมากแน่ๆ ใจบางมาก"]);
cm3Add('geVote',["Bought another stack of singles for {m}. My wallet is crying but she's worth it","Voting update: {m} fans, keep going, it's close"],
 ["ซื้อแผ่นให้ {m} เพิ่มอีกกองแล้ว กระเป๋าตังค์ร้องไห้แต่น้องคุ้ม","แฟน {m} ทุกคน อย่าเพิ่งหยุดโหวต สูสีมาก","กดโหวตให้ {m} จนนิ้วล็อกแล้ว ใครยังไม่โหวตรีบเลย","เงินเดือนออกปุ๊บ แปลงเป็นบัตรโหวต {m} หมดเลย 555"]);
cm3Add('gePredict',["Top 3 prediction: {m} first, the rest is chaos","If {m} doesn't win this year I'm logging off forever"],
 ["ทายท็อป 3 {m} ที่หนึ่ง ที่เหลือวุ่นวายแน่นอน","ถ้าปีนี้ {m} ไม่ได้ที่หนึ่ง จะเลิกเล่นโซเชียลไปเลย","ปีนี้สนุกแน่ อันดับ 1 ถึง 5 สูสีมาก"]);
cm3Add('rhTop',["{s} at number {r} in Request Hour! The fans have taste","{s} ranked {r}. I knew our votes would carry it"],
 ["{s} ได้อันดับ {r} ใน Request Hour แฟนๆ มีรสนิยมมาก","{s} อันดับ {r} รู้อยู่แล้วว่าโหวตพวกเราจะดันขึ้นมาได้","ร้องตามทั้งฮอลล์ตอน {s} ขึ้นอันดับ {r} ขนลุกมาก","ใครบอกว่าเพลงนี้ไม่ดัง ดูอันดับ {r} ซะ"]);
cm3Add('salesDown',["Sales for {t} are lower than I hoped. Time to buy one more copy each?"],
 ["ยอด {t} น้อยกว่าที่คิด ทุกคนช่วยกันซื้อเพิ่มคนละแผ่นมั้ย","ยอดตกแบบนี้ไม่ได้นะ เดี๋ยวค่ายตัดงบน้องๆ"]);
cm3Add('gradSad',["I'm not ready for {m} to graduate. I'll never be ready","{m} graduating... I need to sit down"],
 ["ยังไม่พร้อมให้ {m} จบการศึกษาเลย ไม่มีวันพร้อมหรอก","{m} จะจบแล้วเหรอ ขอนั่งลงก่อน หัวใจไม่ไหว","ร้องไห้ทั้งคืน ดูคลิปเก่าๆ ของ {m} วนไป"]);

// ---- 2. new meanings: drama, contexts, big events -------------------------------------------------------------------------------
cm3New('senShock','n','any',["Who approved this {t} lineup. I have questions and none of them are nice","This senbatsu is chaos. Half my timeline is crying, the other half is fighting","I opened the {t} list and closed it again. Not today"],
 ["ใครอนุมัติลิสต์ {t} คะ มีคำถามเยอะมาก และไม่มีข้อไหนสุภาพเลย","เซ็มรอบนี้วุ่นมาก ไทม์ไลน์ครึ่งนึงร้องไห้ อีกครึ่งตีกัน","เปิดลิสต์ {t} แล้วปิดทันที วันนี้ไม่ไหว","ช็อคกับลิสต์มาก ขอเวลาทำใจสามวัน","เซ็มแบบนี้ทัวร์ลงค่ายแน่นอน รอดูได้เลย"]);
cm3New('senBias','n','ana',["Same favourites, every single time. The office isn't even hiding it anymore","It's obvious who management pushes. The rest are just filling the rows"],
 ["ดันคนเดิมๆ ทุกซิง ค่ายไม่เนียนแล้วนะ","ดูออกเลยว่าค่ายดันใคร ที่เหลือแค่เอามาเติมแถว","ลำเอียงชัดๆ คนที่ขยันจริงไม่เคยได้โอกาส","เปิดลิสต์ทีไรก็รู้ผลตั้งแต่ก่อนประกาศ ค่ายเดาง่ายเกิน"]);
cm3New('oshiCry','n','oshi',["My oshi {m} is in the back row again and I'm crying on the bus","{m} deserved so much more than this position"],
 ["โอชิ {m} อยู่แถวหลังอีกแล้ว ร้องไห้บนรถเมล์เลย","{m} สมควรได้มากกว่าตำแหน่งนี้เยอะ","ตำแหน่ง {m} รอบนี้ทำใจไม่ได้จริงๆ ขอบ่นแปปนึง","น้อง {m} ยิ้มในไลฟ์แต่รู้เลยว่าเสียใจ ใจสลาย"]);
cm3New('defendMgmt','p','vet',["Hot take: this lineup makes sense for the song. Wait for the MV before rioting","Not every single can include everyone's oshi. It rotates, be patient"],
 ["ความเห็นส่วนตัวนะ ลิสต์นี้เหมาะกับเพลงดี รอดู MV ก่อนค่อยด่า","ทุกซิงจะมีโอชิทุกคนไม่ได้หรอก เดี๋ยวก็วน ใจเย็นๆ","ใจเย็นกันก่อน ค่ายวางแผนยาว ซิงหน้าอาจเป็นของเราก็ได้"]);
// every member is in the lineup (a small group / one generation): no "same faces" talk
cm3New('allInFam','p','any',["Everyone's in the senbatsu again and honestly? I love this little family","Small group, everybody sings the title track. That's the charm of {g} right now"],
 ["ทุกคนติดเซ็มครบเหมือนเดิม คือดีอะ ชอบความเป็นครอบครัวของวง","วงเล็กๆ ทุกคนได้ร้องเพลงหลัก นี่แหละเสน่ห์ของ {g} ตอนนี้","ไม่ต้องลุ้นว่าใครหลุด ทุกคนได้โชว์หมด ใจฟูมาก","ครบทีมเหมือนเดิม ทุกคนโตขึ้นทุกซิงเลย ภูมิใจ"]);
cm3New('allInGen2','u','vet',["{g} has everyone in every single now. Maybe it's time for a second generation?","Love the members, but I'm curious what an audition for gen 2 would bring"],
 ["ตอนนี้ {g} ติดเซ็มครบทุกคนทุกซิงแล้ว ถึงเวลาเปิดรุ่น 2 รึยังคะค่าย","รักทุกคนนะ แต่อยากเห็นออดิชันรุ่นสองแล้ว จะมีน้องแบบไหนมาบ้าง","รอรุ่นสองอยู่นะ อยากให้วงมีรุ่นน้องมาเติมพลัง"]);
cm3New('allInPos','u','oshi',["Everyone's in, so the real fight is the formation. {m} deserves the front this time","Same members, new positions. Watching where {m} lands like a hawk"],
 ["ทุกคนติดอยู่แล้ว เรื่องที่ต้องลุ้นจริงคือตำแหน่ง รอบนี้ {m} ควรได้แถวหน้านะ","เมมเหมือนเดิมแต่ตำแหน่งเปลี่ยน ส่องว่า {m} ไปยืนตรงไหน","ไม่ได้ลุ้นติดไม่ติด ลุ้นแถวหน้าแถวหลังล้วนๆ 555"]);
// lineups from the General Election: the fans decided
cm3New('geSenFair','p','vet',["This lineup came from our votes. If you want a different center, buy more ballots next year","Election single: no favouritism possible. The fans picked every spot"],
 ["เซ็มนี้มาจากผลโหวตล้วนๆ อยากได้เซ็นเตอร์คนอื่นปีหน้าก็ช่วยกันโหวตนะ","ซิงเลือกตั้ง ค่ายดันใครไม่ได้หรอก แฟนเลือกเองทุกตำแหน่ง","ใครจะด่าค่ายเรื่องเซ็นเตอร์ ใจเย็น อันนี้แฟนโหวตเองนะคะ","ผลเลือกตั้งออกมาแบบนี้ ก็ต้องยอมรับ ทุกคนแข่งกันแฟร์"]);
cm3New('geSenWallet','n','ana',["Election lineup = whose fans have the deepest pockets. Not saying it's wrong, just saying","Some fandoms bought votes by the box. The rest of us never stood a chance"],
 ["เซ็มเลือกตั้งก็คือแข่งกันว่าด้อมไหนกระเป๋าหนักกว่า ไม่ได้ว่าผิดนะ แค่พูดเฉยๆ","บางด้อมซื้อโหวตเป็นลัง ด้อมเล็กๆ อย่างเราสู้ไม่ได้หรอก","ปีหน้าต้องเก็บเงินตั้งแต่ตอนนี้ ไม่งั้นโอชิหลุดอีก","เลือกตั้งคือสงครามเงินเดือน ใครทุ่มได้มากกว่าก็ชนะ"]);
cm3New('geSenProud','p','oshi',["{m} is in this lineup because WE voted her in. That feels different","Every spot in {t} was earned in the election. Proud of {m}"],
 ["{m} ได้ยืนในเซ็มนี้เพราะพวกเราโหวตให้ รู้สึกภูมิใจแบบแปลกๆ","ทุกที่ใน {t} ได้มาจากการเลือกตั้ง ภูมิใจใน {m} มาก","ตำแหน่งนี้ของ {m} มาจากบัตรโหวตทุกใบของแฟนๆ"]);
// lineups from the Janken Tournament: luck
cm3New('jkSenLuck','p','any',["A Janken single: no politics, just rock paper scissors. I love this chaos","This lineup was decided by luck and somehow it's still iconic"],
 ["ซิงเป่ายิ้งฉุบ ไม่มีการเมือง มีแต่ดวงล้วนๆ ชอบความวุ่นนี้มาก","ไลน์อัปนี้ได้มาด้วยดวง แต่ทำไมดูดีขนาดนี้ 555","จะด่าค่ายก็ด่าไม่ได้ ดวงล้วนๆ ใครเป่าชนะก็ได้ไป","ซิงที่ไม่มีใครเดาถูกสักคน นี่แหละความสนุกของเป่ายิ้งฉุบ"]);
cm3New('jkSenQueen','p','oshi',["{m} won Janken and now she's center. Destiny, honestly","Janken Queen {m} in the middle of a title track. Never doubting rock paper scissors again"],
 ["{m} ชนะเป่ายิ้งฉุบจนได้เซ็นเตอร์ นี่คือโชคชะตาแล้ว","ราชินีเป่ายิ้งฉุบ {m} ยืนกลางเพลงหลัก จะไม่สบประมาทเป่ายิ้งฉุบอีกแล้ว","มือกรรไกรของ {m} คือมือทองคำ 555 ยินดีด้วยนะ"]);
// Senbatsu big-event extras
cm3New('senHype','p','any',["The {t} senbatsu dropped and the timeline exploded","Senbatsu day for {g}! Everybody post your reaction"],
 ["ประกาศเซ็ม {t} แล้ว ไทม์ไลน์ระเบิดเลย","วันประกาศเซ็มของ {g} ทุกคนมาเม้าท์กันเร็ว","ลุ้นจนนอนไม่หลับ ในที่สุดก็ประกาศแล้ว","เทรนด์ขึ้นแล้วว ทุกคนพูดถึงเซ็ม {t} กันหมด"]);
cm3New('senFormation','u','ana',["Now we wait for the formation. Front row will decide who really won today","Being in the lineup is step one. Where {m} stands is step two"],
 ["ติดเซ็มแล้วไง ต้องรอดูฟอร์เมชันก่อน แถวหน้าคือของจริง","ติดเซ็มคือขั้นแรก ยืนตรงไหนคือขั้นที่สอง ลุ้น {m} ต่อ","ใครอยู่แถวหน้า ใครอยู่ขอบ รอดูหน้าปกเลยจ้า"]);
// General Election big-event extras
cm3New('geHype','p','any',["Election night for {g}. I'm not sleeping","The ranking reveal had me shaking. What a night"],
 ["คืนประกาศผลเลือกตั้ง {g} ไม่นอนแน่นอน","ตอนประกาศอันดับมือสั่นตลอดเลย คืนนี้คือที่สุด","ดูถ่ายทอดสดจนจบ ร้องไห้ไปสามรอบ","ปีนี้พลิกล็อกเยอะมาก สนุกจนลืมหายใจ"]);
cm3New('geOut','n','oshi',["{m} didn't make the ranking. I'm logging off for a while","No rank for {m}. We failed her this year"],
 ["{m} ไม่ติดอันดับ ขอหายไปจากโซเชียลสักพัก","{m} ไม่มีอันดับเลย ปีนี้พวกเราทำให้น้องผิดหวัง","ไม่ติดอันดับทั้งที่ขยันขนาดนั้น ใจสลายแทน {m}","เห็นหน้า {m} ตอนไม่ถูกเรียกชื่อแล้วไม่ไหว"]);
cm3New('geRival','u','ana',["{m} vs {m2} this year was the closest race I've ever watched","The gap between {m} and {m2} was tiny. Next year is going to be war"],
 ["ปีนี้ {m} กับ {m2} สูสีที่สุดเท่าที่เคยดูมา","{m} กับ {m2} ห่างกันนิดเดียว ปีหน้าสงครามแน่นอน","ด้อม {m} กับด้อม {m2} ปีหน้าไม่มีใครยอมใครแน่"]);
cm3New('geSpeech','p','any',["{m}'s speech... I wasn't ready for that","Best part of the night was {m} thanking the fans in tears"],
 ["สปีชของ {m} ไม่ทันตั้งตัวเลย ร้องไห้ตาม","ช่วงที่ดีที่สุดคือ {m} ร้องไห้ขอบคุณแฟนๆ","ประโยคสุดท้ายของ {m} บนเวทีจะจำไปอีกนาน"]);
// Request Hour extras
cm3New('rhHype','p','any',["Request Hour ranking is out! Some of these placements are wild","Whoever voted this song up so high, I love you"],
 ["ผล Request Hour ออกแล้ว บางอันดับคือพีคมาก","ใครโหวตเพลงนี้ขึ้นมาสูงขนาดนี้ รักเลย","ปีนี้เพลงที่ไม่คิดว่าจะติดก็ติด สนุกมาก","Request Hour ปีนี้คือเพลย์ลิสต์ในฝัน"]);
cm3New('rhSnub','n','mus',["{s} ranked that low?! Justice for {s}","My favourite song didn't even make the top. I'm filing a complaint"],
 ["{s} อันดับต่ำขนาดนี้ได้ไง ขอความยุติธรรมให้ {s} ด้วย","เพลงโปรดไม่ติดท็อปเลย จะไปร้องเรียนใครดี","เพลงดีๆ แต่อันดับไม่ไปไหน แฟนๆ ช่วยกันโหวตหน่อยปีหน้า"]);
// Janken Tournament
cm3New('jkQueen','p','oshi',["{m} is the Janken Queen!!! Her rock was unstoppable","QUEEN {m}. Pure luck? Maybe. Iconic? Absolutely"],
 ["{m} คือราชินีเป่ายิ้งฉุบ!!! ค้อนของน้องไม่มีใครหยุดได้","ราชินี {m} ดวงล้วนๆ? อาจจะใช่ แต่คือไอคอนิกมาก","ใครจะคิดว่า {m} จะชนะ ร้องลั่นบ้านเลย","มือเดียวพาไปเซ็นเตอร์ {m} คือที่สุดของปีนี้"]);
cm3New('jkUpset','n','oshi',["{m} out in the first round of Janken... that hurt to watch","The favourite {m} lost to scissors. Janken has no mercy"],
 ["{m} ตกรอบแรกของเป่ายิ้งฉุบ ดูแล้วเจ็บแทน","ตัวเต็ง {m} แพ้กรรไกร เป่ายิ้งฉุบไม่ปรานีใคร","แฟน {m} ทั้งด้อมนั่งนิ่งเลยตอนน้องแพ้","อุตส่าห์เชียร์ทั้งคืน {m} ตกรอบซะแล้ว"]);
cm3New('jkLucky','p','any',["{m} won her way into the senbatsu with Janken. The underdog story we needed","{m} in senbatsu thanks to Janken. Luck is a talent too"],
 ["{m} เป่าชนะจนได้ติดเซ็ม นี่คือเรื่องราวม้ามืดที่เราต้องการ","{m} ติดเซ็มเพราะเป่ายิ้งฉุบ ดวงดีก็คือพรสวรรค์อย่างนึง","ไม่เคยติดเซ็มมาก่อน แต่ปีนี้ได้เพราะเป่ายิ้งฉุบ ดีใจกับ {m} ด้วย"]);
cm3New('jkLive','p','any',["Janken Tournament is live and I can't breathe","Every round is a coin flip and I'm screaming every time"],
 ["เป่ายิ้งฉุบไลฟ์อยู่ ลุ้นจนหายใจไม่ทัน","ทุกรอบคือวัดดวง กรี๊ดทุกรอบเลย","ใครยังไม่ดูไปดูเลย เป่ายิ้งฉุบปีนี้พลิกทุกคู่","เกลียดความลุ้นแบบนี้ แต่ก็หยุดดูไม่ได้ 555"]);

// ---- 3. more reply lines (threads) ----------------------------------------------------------------------------------------------
const cm3R=(k,en,th)=>{if(CM_R[k]){CM_R[k].en.push(...en);CM_R[k].th.push(...th)}};
cm3R('agreeP',["THIS. Exactly this","Couldn't have said it better","Same here, been smiling all day"],["ใช่!! แบบนี้เลย","พูดแทนใจมาก","เหมือนกันเลย ยิ้มทั้งวัน","จริงที่สุด ไม่มีใครเถียง","+1 ล้านเปอร์เซ็นต์"]);
cm3R('agreeN',["Same, I'm so tired of this","You're not alone, I feel it too"],["เหมือนกัน เหนื่อยกับเรื่องนี้มาก","ไม่ได้รู้สึกคนเดียวนะ เราก็เป็น","จริง พูดแล้วเจ็บ","เห็นด้วยทุกคำ ค่ายควรได้อ่าน"]);
cm3R('disagreeP',["Eh, I don't really see it that way","Respectfully, no"],["อืม เราว่าไม่ขนาดนั้นนะ","ขอเห็นต่างนิดนึงนะ","ไม่ค่อยเห็นด้วยเท่าไหร่ แต่เคารพความเห็น"]);
cm3R('disagreeN',["Calm down, it's not that deep","She's in it, isn't that what matters?"],["ใจเย็นๆ ไม่ได้แย่ขนาดนั้น","น้องได้ติดก็ดีแล้วไม่ใช่เหรอ","ดราม่าเกินไปป่ะ รอดูผลงานก่อน","อย่าเพิ่งเหมารวมว่าค่ายผิดหมดสิ"]);
cm3R('joke',["My wallet left the chat","Me pretending to work while refreshing the timeline"],["กระเป๋าตังค์ออกจากแชทไปแล้ว 555","ทำทีเป็นทำงาน แต่รีเฟรชไทม์ไลน์ทุกห้านาที","เงินเดือนหายวับไปกับตา 555"]);
// hotter replies for dramatic posts in big events (own pool: n = negative fight, d = defend, c = cry, h = hype)
const CM3_RP={
 n:{en:["This is exactly why fans are angry","Management really doesn't read the room","Not again. I'm so done","Can't even defend this one"],th:["นี่แหละเหตุผลที่แฟนโกรธ","ค่ายไม่อ่านบรรยากาศเลยจริงๆ","อีกแล้วเหรอ เหนื่อยจะพูดละ","อันนี้แก้ต่างให้ไม่ได้จริงๆ","เปิดวอร์ได้เลยมั้ยเนี่ย","ทัวร์ลงแน่นอน รอดู"]},
 d:{en:["Stop attacking the members, they don't pick the lineup","Every fandom says this when their oshi misses out","Wait for the song before burning everything down"],th:["อย่าไปลงที่เมม เขาไม่ได้เลือกเองนะ","ทุกด้อมพูดแบบนี้แหละตอนโอชิหลุด","รอฟังเพลงก่อนค่อยเผาบ้านได้มั้ย 555","ใจเย็นก่อน เดี๋ยวซิงหน้าก็ได้"]},
 c:{en:["I cried too, it's okay","Sending hugs to every fan who's hurting today"],th:["เราก็ร้อง ไม่เป็นไรนะ","กอดแฟนๆ ทุกคนที่เสียใจวันนี้","ร้องให้พอแล้วพรุ่งนี้มาซัพต่อกัน","ฮือ อ่านแล้วน้ำตาซึม"]},
 h:{en:["The timeline is on fire","Trending number one right now","I've refreshed this thread 40 times"],th:["ไทม์ไลน์ไฟลุกแล้ว","ติดเทรนด์อันดับหนึ่งแล้วตอนนี้","รีเฟรชกระทู้นี้ไปสี่สิบรอบแล้ว","ใครยังไม่นอนมาคุยกัน","ตื่นเต้นจนกินข้าวไม่ลง 555"]}};
function cm3Reply(p,n){const C=cmS();const ev={gid:p.gid,gids:[p.gid],cat:p.cat};const kinds=p.tone=='n'?['n','n','d','c']:p.tone=='u'?['d','n','h']:['h','h','c'];const used=new Set([p.a,...p.rp.map(r=>r.a)]);
 for(let k=0;k<n;k++){const kind=cmR(kinds),R=CM3_RP[kind];const ve=cmVar('r3e:'+kind,R.en,5),vt=cmVar('r3t:'+kind,R.th,5);if(!ve||!vt)continue;const acc=cmPickAcc(ev,{i:'_r',sub:p.rel&&p.rel.m},used);if(!acc)break;used.add(acc.id);
  C.vc['r3e:'+kind+':'+ve.i]=S.day;C.vc['r3t:'+kind+':'+vt.i]=S.day;acc.last=S.day;p.rp.push({a:acc.id,h:acc.h,gid:acc.gid,en:ve.s,th:cmTh(vt.s),lk:Math.round(cmLikes(acc,2,.8)*.5),d:S.day,hr:Math.min(23,p.hr+1+Math.floor(Math.random()*5))})}}

// ---- 4. reading the group's situation --------------------------------------------------------------------------------------------
function cm3Ctx(ev){const X={};try{const gid=ev.gid,M=cmGMembers(gid).filter(m=>isAct(m)&&m.status!='trainee');const p=gsCtx(gid,'pj');
 if(ev.cat=='sen'&&Array.isArray(ev.L)){const Ls=new Set(ev.L);X.allIn=M.length>0&&M.every(m=>Ls.has(m.id));const gens=new Set(cmGMembers(gid).map(m=>m.gen||1));X.oneGen=gens.size<=1}
 if(p&&p.status=='producing'&&ev.key&&ev.key.indexOf(String(p.id||p.title))>=0){X.ge=!!p.geNext;X.jk=!!p.jk}
 if(ev.cat=='presen'){const H=ev.H||[],last=H.slice(-3);X.allIn=last.length>0&&M.length>0&&last.every(h=>M.every(m=>cmIn(h,m.id)))}}catch(e){console.error(e)}return X}
const CM3_SAMEFACE=new Set(['excluded','excludedStreak','comparePrev','returnee','senBias']);
const CM3_MGMT=new Set(['repeatCenter','excluded','excludedStreak','comparePrev','senBias','defendMgmt']);
function cm3Adjust(ev){const X=cm3Ctx(ev);ev.cx=X;let its=ev.its||[];const L=ev.L||[],H=ev.H||[];const pickL=n=>L.slice().sort(()=>Math.random()-.5).slice(0,n);
 if(ev.cat=='sen'){
  // big event: more voices, more angles
  its.push({i:'senHype',sub:'g'+ev.gid+'h',v:{}});pickL(2).forEach(id=>its.push({i:'senFormation',sub:'f'+id,v:{m:id}}));
  if(X.allIn){its=its.filter(it=>!CM3_SAMEFACE.has(it.i));const pm=pickL(1)[0];its.push({i:'allInFam',sub:'g'+ev.gid+'fam',v:{}});if(pm!=null)its.push({i:'allInPos',sub:'p'+pm,v:{m:pm}});if(X.oneGen&&H.length>=2)its.push({i:'allInGen2',sub:'g'+ev.gid+'g2',v:{}})}
  if(X.ge||X.jk){its=its.filter(it=>!CM3_MGMT.has(it.i));if(X.ge){its.push({i:'geSenFair',sub:'g'+ev.gid+'gf',v:{},w:2},{i:'geSenWallet',sub:'g'+ev.gid+'gw',v:{}});pickL(2).forEach(id=>its.push({i:'geSenProud',sub:id,v:{m:id}}))}
   if(X.jk){its.push({i:'jkSenLuck',sub:'g'+ev.gid+'jl',v:{},w:2});const P=gsCtx(ev.gid,'pj'),o=P&&(gsCtx(ev.gid,'songs')||{})[P.mainId],c=o&&((o.centers&&o.centers[0])??o.center);if(c!=null&&get(c))its.push({i:'jkSenQueen',sub:c,v:{m:c},w:3})}}
  else if(!X.allIn){if(its.some(it=>it.i=='excluded'||it.i=='excludedStreak'))its.push({i:'senShock',sub:'g'+ev.gid+'sh',v:{}},{i:'defendMgmt',sub:'g'+ev.gid+'dm',v:{}});const ex=its.find(it=>it.i=='excluded'||it.i=='excludedStreak');if(ex)its.push({i:'oshiCry',sub:'c'+ex.sub,v:{m:ex.sub}});
   if(its.some(it=>it.i=='repeatCenter')||Math.random()<.35)its.push({i:'senBias',sub:'g'+ev.gid+'sb',v:{}})}}
 if(ev.cat=='presen'&&X.allIn){its=its.filter(it=>it.i!='overdue'&&it.i!='newFaces')}
 if(ev.cat=='ge'){its.push({i:'geHype',sub:'g'+ev.gid+'gh',v:{}});const w=its.find(it=>it.i=='geWin');if(w)its.push({i:'geSpeech',sub:'sp'+w.sub,v:{m:w.sub}});
  try{const e=((gsCtx(ev.gid,'ge')||{}).list||[]).find(z=>'ge:'+z.id==ev.key);if(e&&e.final){const rows=e.final.rows.filter(r=>get(r.id));const r1=rows.find(r=>r.rank==1),r2=rows.find(r=>r.rank==2);if(r1&&r2)its.push({i:'geRival',sub:r1.id+'-'+r2.id,v:{m:r1.id,m2:r2.id}});
   const out=rows.filter(r=>!r.rank).map(r=>get(r.id)).sort((a,b)=>b.pop-a.pop).slice(0,2);out.forEach(m=>its.push({i:'geOut',sub:m.id,v:{m:m.id}}))}}catch(e){}}
 if(ev.cat=='prege'){its.push({i:'geVote',sub:'pv'+(ev.its[0]&&ev.its[0].sub),v:{m:ev.its[0]&&ev.its[0].v.m}})}
 if(ev.cat=='rh'){its.push({i:'rhHype',sub:'rh'+ev.key,v:{}});try{const R=rhS().list.find(z=>'rh:'+z.id==ev.key);if(R&&R.rank.length>20){const low=R.rank.slice(-10)[Math.floor(Math.random()*10)];if(low)its.push({i:'rhSnub',sub:'rs'+low.title,v:{s:low.title}})}}catch(e){}}
 ev.its=its;return X}
// drama threads must respect the same situation
function cm3DramaFilter(E){try{const C=cdS(),bad=new Map();E.forEach(ev=>{const X=ev.cx||{};if(ev.cat!='sen')return;const drop=new Set();if(X.allIn){drop.add('sen');drop.add('gen')}if(X.ge||X.jk){['center','mgmt','sen','gen','team'].forEach(k=>drop.add(k))}if(drop.size)bad.set(ev.key,drop)});
 if(!bad.size)return;C.dr=C.dr.filter(d=>!(d.st=='new'&&d.d0==S.day&&bad.has(d.src)&&bad.get(d.src).has(d.cat)))}catch(e){console.error(e)}}

// ---- 5. Janken Tournament in the community --------------------------------------------------------------------------------------
function cm3Janken(E){try{if(typeof jkS!='function')return;const C=cmS();jkS().list.forEach(e=>{const gid=cmReal().some(g=>g.id==e.gid)?e.gid:cmMainId();const g=grp(gid)||{};
  if(['main','pos','reveal'].includes(e.st)&&e.day!=null&&S.day-e.day<=3){const key='jklive:'+e.id+':'+S.day;if(C.seen[key]==null){const ids=(e.ids||[]).filter(id=>get(id)),its=[{i:'jkLive',sub:'jl'+e.id+S.day,v:{}}];
    ids.slice().sort((a,b)=>get(b).pop-get(a).pop).slice(0,2).forEach(id=>its.push({i:'jkUpset',sub:'u'+id,v:{m:id}}));
    E.push({key,cat:'jklive',gid,imp:2,v:{g:g.name||''},its:its.filter(it=>it.i=='jkLive'||((e.qual||[]).every(q=>q.id!=it.v.m)&&Math.random()<.4)),lb:{en:e.name||'Janken Tournament',th:e.name||'เป่ายิ้งฉุบ'},tag:'#JankenTournament'})}}
  if(e.st=='done'&&e.done!=null&&cmRecent(e.done,2)){const key='jk:'+e.id;if(C.seen[key]!=null)return;const its=[];if(e.queen!=null&&get(e.queen))its.push({i:'jkQueen',sub:e.queen,v:{m:e.queen},w:3});
   const Q=new Set((e.qual||[]).map(q=>q.id)),P=(e.ids||[]).map(get).filter(Boolean);P.filter(m=>!Q.has(m.id)).sort((a,b)=>b.pop-a.pop).slice(0,2).forEach(m=>its.push({i:'jkUpset',sub:m.id,v:{m:m.id}}));
   P.filter(m=>Q.has(m.id)&&m.id!=e.queen).sort((a,b)=>a.pop-b.pop).slice(0,2).forEach(m=>its.push({i:'jkLucky',sub:m.id,v:{m:m.id}}));its.push({i:'jkLive',sub:'jd'+e.id,v:{}});
   E.push({key,cat:'jk',gid,imp:3,v:{g:g.name||''},its,lb:{en:e.name||'Janken Tournament',th:e.name||'เป่ายิ้งฉุบ'},tag:'#JankenQueen'})}})}catch(e){console.error('cm3 janken',e)}}
{const f=cmCollect;cmCollect=function(){const E=f.apply(this,arguments);try{cm3Janken(E);E.forEach(ev=>cm3Adjust(ev));cm3DramaFilter(E);
 // the "too many members never chosen" campaign cannot grow when everyone is chosen
 E.forEach(ev=>{if(ev.cx&&ev.cx.allIn){const c=cmS().cs['under:'+ev.gid];if(c&&c.evs)c.evs=c.evs.filter(k=>k!=ev.key),c.n=c.evs.length}})}catch(e){console.error(e)}return E}}

// ---- 6. big events: many more posts and longer threads -------------------------------------------------------------------------
{const f=cmEmit;cmEmit=function(ev,budget){if(!ev||!CM3_BIG.has(ev.cat))return f.apply(this,arguments);const C=cmS(),b0=CM_BASE[ev.imp];
 CM_BASE[ev.imp]=(b0||3)*(ev.imp>=3?3.2:2.2);let made=0;try{made=f.call(this,ev,Math.max(budget,ev.imp>=3?28:14))}finally{CM_BASE[ev.imp]=b0}
 try{C.posts.filter(p=>p.ev==ev.key&&p.d==S.day&&!p.dr).forEach(p=>{const extra=Math.round(cmRnd(ev.imp>=3?1:0,ev.imp>=3?4:2)+(p.tone=='n'?1:0));if(extra>0)cm3Reply(p,extra);p.lk=Math.round(p.lk*cmRnd(1.3,2.2))})}catch(e){console.error(e)}
 return Math.min(made,Math.max(1,Math.round(budget*.5)))}}

// ---- 7. member feelings: more (and more dramatic) Senbatsu reactions ------------------------------------------------------------
// English lines go into WLD (same situations, moods and tones); their Thai lines go into the Thai dictionary.
const WL3=[
 ['firstCenter','pos','bright',"I'm the Center?! I keep reading the list again and again!","หนูได้เซ็นเตอร์เหรอ?! อ่านลิสต์ซ้ำไปสิบรอบแล้วค่ะ!"],
 ['firstCenter','pos','calm',"So this is the view from the middle. I will remember it forever.","นี่สินะวิวจากตรงกลาง ฉันจะจำความรู้สึกนี้ไปตลอดชีวิต"],
 ['firstCenter','pos','soft',"I called my mom and we both cried on the phone...","หนูโทรหาแม่ แล้วก็ร้องไห้ด้วยกันทั้งคู่เลยค่ะ..."],
 ['firstCenter','pos','firm',"Every early morning practice led to this. I will not waste it.","ทุกเช้ามืดที่ซ้อมมา พาฉันมาถึงตรงนี้ ฉันจะไม่ทำให้มันสูญเปล่า"],
 ['firstCenter','nrv','soft',"Everyone will look at me... what if they think I don't deserve it?","ทุกคนจะมองมาที่หนู... ถ้ามีคนคิดว่าหนูไม่สมควรได้ล่ะคะ"],
 ['firstCenter','nrv','bright',"I can't eat, I can't sleep, I'm the CENTER!","กินไม่ลง นอนไม่หลับ หนูเป็นเซ็นเตอร์!"],
 ['center','pos','bright',"The middle feels like home now! Let's go again!","ตรงกลางเหมือนบ้านไปแล้ว! ลุยกันอีกรอบค่ะ!"],
 ['center','nrv','calm',"Some fans say it should be someone else this time. I have to prove them wrong.","มีแฟนบางคนบอกว่ารอบนี้ควรเป็นคนอื่น ฉันต้องพิสูจน์ให้เห็นว่าพวกเขาคิดผิด"],
 ['center','nrv','soft',"I read the comments... some of them really hurt.","หนูอ่านคอมเมนต์แล้ว... บางอันเจ็บมากเลยค่ะ"],
 ['front','neg','firm',"Front row. One step away. That last step is the hardest.","แถวหน้า อีกก้าวเดียว แต่ก้าวสุดท้ายนี่แหละที่ยากที่สุด"],
 ['front','pos','soft',"I'm in the front row... I hope my fans can see me now.","หนูได้แถวหน้า... หวังว่าแฟนๆ จะมองเห็นหนูชัดขึ้นนะคะ"],
 ['mid','neg','bright',"Middle row again... it's like I'm invisible sometimes.","แถวกลางอีกแล้ว... บางทีก็รู้สึกเหมือนตัวเองล่องหน"],
 ['mid','pos','calm',"The middle row is where I will grow. Watch closely.","แถวกลางคือที่ที่ฉันจะเติบโต ดูให้ดีนะ"],
 ['back','neg','soft',"The back row again... my fans will be sad, and that hurts more than anything.","แถวหลังอีกแล้ว... แฟนๆ คงเสียใจ และนั่นเจ็บกว่าอะไรทั้งหมด"],
 ['back','neg','firm',"Back row. I smiled when I heard it, then cried in the bathroom.","แถวหลัง ตอนได้ยินฉันยิ้ม แล้วก็ไปร้องไห้ในห้องน้ำ"],
 ['back','pos','bright',"Back row means I can dance as wild as I want! Hehe!","แถวหลังก็เต้นได้เต็มที่ไม่ต้องเกร็งไง! ฮิฮิ"],
 ['firstSen','pos','bright',"I screamed so loud the neighbours knocked on my door!","หนูกรี๊ดดังจนข้างห้องมาเคาะประตูเลยค่ะ!"],
 ['firstSen','pos','soft',"I kept my first theater ticket stub... today I finally made it.","หนูยังเก็บตั๋วเธียเตอร์ใบแรกไว้อยู่เลย... วันนี้หนูทำได้แล้วนะ"],
 ['firstSen','nrv','firm',"The seniors have years of experience. I have one month to catch up.","รุ่นพี่มีประสบการณ์เป็นปี ฉันมีเวลาแค่เดือนเดียวที่จะตามให้ทัน"],
 ['exCenterBack','neg','bright',"From the middle to the very back... everyone is watching how I react, right?","จากตรงกลางไปหลังสุด... ทุกคนรอดูว่าหนูจะทำหน้ายังไงใช่มั้ย"],
 ['exCenterBack','neg','calm',"I will smile on stage. Nobody needs to know how much this hurts.","ฉันจะยิ้มบนเวที ไม่มีใครต้องรู้ว่ามันเจ็บแค่ไหน"],
 ['exCenterBack','neg','soft',"Maybe I was never good enough to be the Center...","บางทีหนูอาจไม่เคยเก่งพอจะเป็นเซ็นเตอร์ตั้งแต่แรกแล้ว..."],
 ['exCenterOut','neg','bright',"I was in the middle of everything... and now I'm not even on the list.","เคยยืนตรงกลางของทุกอย่าง... ตอนนี้ไม่มีชื่อในลิสต์ด้วยซ้ำ"],
 ['exCenterOut','neg','soft',"I didn't cry in front of everyone. I waited until I got home.","หนูไม่ได้ร้องต่อหน้าทุกคนนะ รอจนถึงบ้านก่อนค่อยร้อง"],
 ['exCenterOut','neg','firm',"I want a meeting with management. I deserve to know why.","ฉันขอคุยกับฝ่ายบริหาร ฉันควรได้รู้เหตุผล"],
 ['exCenterOut','neg','calm',"Yesterday's Center, today's nobody. This industry moves fast.","เมื่อวานเป็นเซ็นเตอร์ วันนี้ไม่มีใครเห็น วงการนี้เปลี่ยนเร็วจริงๆ"],
 ['promoted','pos','soft',"I moved forward... someone noticed me. Thank you.","หนูขยับมาข้างหน้าแล้ว... มีคนมองเห็นหนูจริงๆ ขอบคุณนะคะ"],
 ['promoted','pos','bright',"Up, up, up! Next stop: the Center!","ขึ้นไปอีก ขึ้นไปอีก! สถานีหน้า เซ็นเตอร์!"],
 ['demoted','neg','calm',"A step back. I keep asking myself what I did wrong.","ถอยไปหนึ่งก้าว ฉันถามตัวเองซ้ำๆ ว่าทำอะไรผิดไป"],
 ['demoted','neg','soft',"I went back again... I'm sorry to everyone who supports me.","หนูถอยไปอีกแล้ว... ขอโทษทุกคนที่ซัพพอร์ตหนูนะคะ"],
 ['demoted','neg','firm',"Further back. I will not pretend that does not sting.","ถอยไปข้างหลัง ฉันจะไม่แกล้งทำเป็นว่ามันไม่เจ็บ"],
 ['comeback','pos','soft',"I almost gave up last month... I'm so glad I didn't.","เดือนที่แล้วหนูเกือบจะยอมแพ้แล้ว... ดีใจมากที่ไม่ได้ยอม"],
 ['comeback','pos','firm',"They counted me out. I am back anyway.","มีคนตัดชื่อฉันทิ้งไปแล้ว แต่ฉันก็กลับมาจนได้"],
 ['notSel','neg','bright',"I'm smiling, see? ...Please don't look too closely.","หนูยิ้มอยู่นะ เห็นมั้ย... อย่ามองใกล้นักได้มั้ยคะ"],
 ['notSel','neg','calm',"I read the list twice. My name was not there either time.","ฉันอ่านลิสต์สองรอบ ทั้งสองรอบก็ไม่มีชื่อฉัน"],
 ['notSel','neg','soft',"My fans bought so many CDs... and I still wasn't chosen.","แฟนๆ ซื้อแผ่นให้หนูตั้งเยอะ... แต่หนูก็ยังไม่ได้รับเลือก"],
 ['notSel','neg','firm',"Not selected. I will not cry. I will practise.","ไม่ได้รับเลือก ฉันจะไม่ร้องไห้ ฉันจะไปซ้อม"],
 ['neverSel','neg','bright',"Everyone around me has been chosen at least once... except me.","ทุกคนรอบตัวได้ติดเซ็มกันหมดแล้วอย่างน้อยครั้งนึง... ยกเว้นหนู"],
 ['neverSel','neg','calm',"Perhaps I am simply not what they are looking for.","บางทีฉันอาจไม่ใช่สิ่งที่พวกเขามองหาก็ได้"],
 ['neverSel','neg','soft',"I wonder if anyone would notice if I quit...","หนูสงสัยว่าถ้าหนูลาออก จะมีใครสังเกตมั้ยนะ..."],
 ['repeatedOut','neg','bright',"Again. Again. Again. How many times do I have to hear 'next time'?","อีกแล้ว อีกแล้ว อีกแล้ว ต้องได้ยินคำว่า 'ครั้งหน้า' อีกกี่ครั้งคะ"],
 ['repeatedOut','neg','calm',"I have stopped expecting. That is the saddest part.","ฉันเลิกคาดหวังไปแล้ว นั่นแหละคือส่วนที่เศร้าที่สุด"],
 ['repeatedOut','neg','soft',"I practised every day... was it all for nothing?","หนูซ้อมทุกวันเลยนะ... ทั้งหมดนั่นไม่มีความหมายเลยเหรอคะ"],
 ['repeatedOut','neg','firm',"If this continues, I will have to think seriously about my future.","ถ้ายังเป็นแบบนี้ต่อไป ฉันคงต้องคิดเรื่องอนาคตของตัวเองอย่างจริงจังแล้ว"],
 ['repeatedOut','pos','bright',"One day they'll HAVE to pick me. I'll make sure of it!","สักวันค่ายต้องเลือกหนูให้ได้ หนูจะทำให้มันเกิดขึ้นเอง!"],
 ['trainee','neg','soft',"Watching the seniors get chosen... I want that so badly.","มองรุ่นพี่ได้รับเลือก... หนูอยากได้แบบนั้นมากเลยค่ะ"],
 ['trainee','pos','bright',"Wait for me, senpai! I'm coming!","รอหนูด้วยนะคะรุ่นพี่! หนูกำลังตามไป!"]];
try{const T={};WL3.forEach(([sit,g,tone,en,th])=>{const S0=WLD[sit];if(!S0)return;S0[g]=S0[g]||{};S0[g][tone]=S0[g][tone]||[];if(!S0[g][tone].includes(en))S0[g][tone].push(en);T[en]=th});Object.assign(I18N_TH,T)}catch(e){console.error(e)}
// every member is selected anyway (a small group): reactions without "chosen / not chosen" drama
WLD.allIn={pos:{bright:['Everyone together again! Our little family is the best!'],calm:['All of us, once more. That is our strength.'],soft:['Everyone is here... that makes me feel safe.'],firm:['Together again. Now the real competition is the formation.']},neu:{bright:['Same members, new song! Let\'s make it fresh!'],calm:['The same faces — so we must show new sides.'],soft:['It\'s comforting to stand with everyone again.'],firm:['Same lineup. Then we must grow faster.']}};
Object.assign(I18N_TH,{"Everyone together again! Our little family is the best!":"ได้อยู่กันครบอีกแล้ว! ครอบครัวเล็กๆ ของพวกเราดีที่สุดเลยค่ะ!","All of us, once more. That is our strength.":"ทุกคนอีกครั้ง นี่แหละคือจุดแข็งของพวกเรา","Everyone is here... that makes me feel safe.":"ทุกคนอยู่ตรงนี้... หนูรู้สึกอุ่นใจจังเลยค่ะ","Together again. Now the real competition is the formation.":"อยู่ด้วยกันอีกแล้ว ทีนี้ของจริงคือแข่งกันเรื่องตำแหน่ง",
 "Same members, new song! Let's make it fresh!":"เมมเบอร์เดิม เพลงใหม่! มาทำให้มันสดใหม่กันค่ะ!","The same faces — so we must show new sides.":"หน้าเดิมๆ ก็ต้องโชว์มุมใหม่ให้ได้","It's comforting to stand with everyone again.":"ได้ยืนข้างทุกคนอีกครั้ง อุ่นใจมากเลยค่ะ","Same lineup. Then we must grow faster.":"ไลน์อัปเดิม งั้นพวกเราต้องโตให้เร็วขึ้น"});
// a member of a small group where everyone is chosen sometimes talks about the group, not about being chosen
{const f=wlLine;wlLine=function(sit,em,m){try{if(CM3_ALLIN&&(sit=='mid'||sit=='back'||sit=='front')&&Math.random()<.5){const g=WL.mood[em]&&WL.mood[em][1],grp=g=='pos'?WLD.allIn.pos:g=='neu'?WLD.allIn.neu:null;if(grp)return pick(grp[WLTONE(m)]||grp.bright)}}catch(e){}return f.apply(this,arguments)}}
let CM3_ALLIN=false;
{const f=wlReact;wlReact=function(p){try{const M=wlPositions(p);CM3_ALLIN=!!M&&M.size>0&&[...M.values()].every(v=>v!='none')}catch(e){CM3_ALLIN=false}try{return f.apply(this,arguments)}finally{CM3_ALLIN=false}}}

// ---- 8. Thai typing: "เห็นชื่อ น้อง X" → "เห็นชื่อน้อง X" (Thai fans write น้อง attached to the word before it) ----------------------
{const f=cmTh;cmTh=function(s){return f.call(this,s).replace(/([ก-๛])(?<!นะ|ค่ะ|คะ|แล้ว|อะ|เลย|มาก|ๆ) น้อง/g,'$1น้อง')}}

// ---- 9. hotter fan-war threads ---------------------------------------------------------------------------------------------------
const cd3=(cat,part,en,th)=>{try{const L=CD_L[cat]&&CD_L[cat][part];if(L){L.en.push(...en);L.th.push(...th)}}catch(e){}};
cd3('center','root',["{a} center AGAIN while {b} gets crumbs. I'm done being polite about this"],["{a} ได้เซ็นเตอร์อีกแล้ว ส่วน {b} ได้แค่เศษ ไม่ขอสุภาพแล้วนะเรื่องนี้","ขอเปิดประเด็น เซ็นเตอร์ {t} ควรเป็น {b} ไม่ใช่ {a} ใครเห็นด้วยกดใจ"]);
cd3('center','A',["Imagine being this pressed over a center position. {a} earned it, cope"],["จะดิ้นอะไรนักหนากับเซ็นเตอร์ {a} ได้เพราะฝีมือ ทำใจซะ","ด้อม {b} ใจเย็นๆ ก่อน {a} ไม่ได้แย่งของใครมา"]);
cd3('center','B',["{b} fans have been patient for years and we're told to 'cope'? No"],["แฟน {b} รอมาเป็นปีๆ แล้วมาบอกให้ทำใจ? ไม่อะ","พูดง่ายเพราะโอชิตัวเองได้ตลอดไง ลองมาอยู่ฝั่ง {b} ดูบ้าง"]);
cd3('sen','root',["{a} cut from {t}. The fandom is boycotting this single, I'm calling it"],["{a} หลุด {t} ด้อมนี้แบนซิงนี้แน่นอน ทายไว้เลย","ตัด {a} ออกแบบไม่มีเหตุผล แล้วจะให้แฟนซื้อแผ่นได้ยังไง"]);
cd3('ge','root',["Rank {r} for {a}? Somebody's wallet carried that, not popularity"],["{a} ได้อันดับ {r}? นี่คือพลังกระเป๋าตังค์ ไม่ใช่ความนิยมนะ","อันดับ {r} ของ {a} ใครเชื่อว่ามาจากความนิยมล้วนๆ บ้าง"]);
cd3('oshi','root',["{a} beat {b} by just {k} votes. One fandom is celebrating, the other is in tears"],["{a} ชนะ {b} แค่ {k} คะแนน ด้อมนึงฉลอง อีกด้อมร้องไห้","ห่างกัน {k} คะแนนเอง แฟน {b} ปีหน้าเอาคืนแน่"]);
cd3('mgmt','root',["{k} singles with the same center. Is management even reading the comments?"],["เซ็นเตอร์หน้าเดิม {k} ซิงติด ค่ายอ่านคอมเมนต์บ้างมั้ยคะ","{k} ซิงแล้วนะ ถ้าซิงหน้ายังเหมือนเดิม จะเลิกซื้อแผ่นจริงๆ"]);
try{CD_ESC.en.push("Screenshots are already going around, this is getting ugly");CD_ESC.th.push("แคปกันว่อนแล้ว เรื่องเริ่มไม่สวยแล้วนะ","ทัวร์ลงทั้งสองฝั่งเลย ใจเย็นกันก่อนได้มั้ย","เถียงกันจนติดเทรนด์ไปแล้ว");CD_ESC2.th.push("สองด้อมนี้เจอกันทีไรไฟลุกทุกที")}catch(e){}
// more "everyone selected" lines
(function(){const A=[['pos','bright',"Full team again! I'll be the loudest one in the formation!","ครบทีมอีกแล้ว! หนูจะเป็นคนที่เสียงดังที่สุดในฟอร์เมชันเลย!"],['pos','calm',"No one left behind. I like this group the way it is.","ไม่มีใครถูกทิ้งไว้ข้างหลัง ฉันชอบวงนี้แบบนี้แหละ"],['pos','soft',"Standing next to everyone again... I'm so glad.","ได้ยืนข้างทุกคนอีกแล้ว... ดีใจจังเลยค่ะ"],['pos','firm',"Everyone is in. So the only question is who improves the most.","ทุกคนได้ติดหมด คำถามเดียวที่เหลือคือใครจะพัฒนาได้มากที่สุด"],
 ['neu','bright',"Same team, but I want a better spot this time!","ทีมเดิมแต่รอบนี้หนูอยากได้ตำแหน่งที่ดีกว่าเดิม!"],['neu','calm',"The lineup never changes. My position must.","ไลน์อัปไม่เคยเปลี่ยน แต่ตำแหน่งของฉันต้องเปลี่ยน"],['neu','soft',"I wonder when we'll get juniors...","อยากรู้จังว่าเมื่อไหร่จะมีรุ่นน้องเข้ามานะ..."],['neu','firm',"When the second generation arrives, I want to be someone they look up to.","ตอนที่รุ่นสองเข้ามา ฉันอยากเป็นรุ่นพี่ที่น้องๆ มองเป็นแบบอย่าง"]];
 const T={};A.forEach(([g,tone,en,th])=>{WLD.allIn[g][tone].push(en);T[en]=th});Object.assign(I18N_TH,T)})();
