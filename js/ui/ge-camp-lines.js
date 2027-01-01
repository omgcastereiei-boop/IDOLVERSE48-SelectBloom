// =====================================================================================
//  General Election, phase 2 — words of the campaign appeal videos
// -------------------------------------------------------------------------------------
//  GKCL[pool] = [[English, Thai, face, pose, action], …]. A saved video keeps "pool.index", so lines are
//  only ever added at the END of a pool. {n} name {g} group {t} team {s} election single {r} last rank
//  {b} best rank {f} friend {h} hobby {y} years {c} times run before {gen} generation
//  Thai is written in the female voice; thMan() turns it into the male voice for male members.
// =====================================================================================
const GKCL={},GKCL_SRC={
// ---- opening: a greeting, then who is speaking ------------------------------------------------------------------------------------------
hi:`Hello, everyone!|สวัสดีค่ะทุกคน!|12|wave|
Good evening. Thank you for watching.|สวัสดีตอนค่ำค่ะ ขอบคุณที่เปิดมาดูนะคะ|14|clasp|bow
Is this on? Ah, the red light. Okay.|เปิดอยู่ใช่ไหมคะ อ๊ะ ไฟแดงขึ้นแล้ว โอเคค่ะ|30|up1|lean
Um… hi. Can you hear me well?|เอ่อ… สวัสดีค่ะ ได้ยินชัดไหมคะ|19|chest|
Long time no see! Or maybe we met yesterday.|ไม่ได้เจอกันนานเลย! หรือว่าเพิ่งเจอกันเมื่อวานนะ|12|high|sway
First of all, let me bow properly.|ก่อนอื่น ขอโค้งให้ดี ๆ หนึ่งครั้งนะคะ|36|clasp|bow
Yes, yes, it is my turn at last.|มาแล้วค่ะ ในที่สุดก็ถึงตาสักที|13|fist|nod
I practised this in front of the mirror, so please be kind.|ซ้อมหน้ากระจกมาแล้วค่ะ ใจดีกับเราหน่อยนะคะ|20|cheek|
Thank you for choosing this video out of so many.|มีตั้งหลายคลิป ขอบคุณที่กดเลือกคลิปนี้นะคะ|14|chest2|
Are you eating something while you watch? I knew it.|กำลังกินอะไรไปดูไปใช่ไหมคะ ว่าแล้วเชียว|17|up1|lean
Please sit down. This will be quick, I promise.|เชิญนั่งก่อนค่ะ สัญญาว่าจะไม่นาน|13|offer|
Three, two, one… I started too early, didn’t I?|สาม สอง หนึ่ง… เริ่มเร็วไปใช่ไหมคะ|28|open|shake
I am looking straight at you. Yes, you.|กำลังมองคุณอยู่ค่ะ ใช่ค่ะ คุณนั่นแหละ|21|up1|lean
The microphone is taller than I expected.|ไมค์สูงกว่าที่คิดไว้อีกค่ะ|30|desk|lean
I told the staff I would not cry today. Let’s see.|บอกทีมงานไว้ว่าวันนี้จะไม่ร้องไห้ เดี๋ยวรู้กันค่ะ|14|fists|
Good morning! I don’t know what time it is there, but good morning!|อรุณสวัสดิ์ค่ะ! ไม่รู้ว่าที่นั่นกี่โมง แต่อรุณสวัสดิ์ค่ะ!|12|peace|sway`,
me:`I am {n} from {g} {t}.|{n} จาก {g} {t} ค่ะ|14|chest|nod
My name is {n}. Please remember it today.|ชื่อ {n} ค่ะ วันนี้ช่วยจำชื่อนี้ไว้หน่อยนะคะ|13|up1|
{t}, {n}. That is what the plate says, so it must be me.|{t} {n} ป้ายเขียนไว้แบบนั้น แปลว่าต้องเป็นเราแน่ ๆ ค่ะ|17|up1|lean
This is {n}, generation {gen}.|{n} รุ่นที่ {gen} ค่ะ|14|clasp|nod
For anyone meeting me for the first time, I am {n}.|สำหรับคนที่เพิ่งเจอกันครั้งแรก เราชื่อ {n} ค่ะ|44|collar|
It’s {n}! {n}! I said it twice so you won’t forget.|{n} ค่ะ! {n}! พูดสองรอบจะได้ไม่ลืม|28|peace|sway
You already know me, but rules are rules. {n}, {g}.|รู้จักกันอยู่แล้วแหละ แต่ต้องพูดตามกติกาค่ะ {n} จาก {g}|45|hip|
{n} of {t} speaking.|{n} แห่ง {t} พูดอยู่ค่ะ|21|desk|
They call me {n}. I like how it sounds when you say it.|ทุกคนเรียกเราว่า {n} ชอบเวลาที่พวกคุณเรียกชื่อนี้ค่ะ|18|cheek|
I am {n}. I have been in {g} for {y}.|{n} ค่ะ อยู่ {g} มา {y}แล้ว|14|chest|
{g}, {t}, {n}. I will stand for the election.|{g} {t} {n} ขอลงสมัครเลือกตั้งค่ะ|16|fist|nod
The one sitting here is {n}. The one being nervous is also {n}.|คนที่นั่งอยู่ตรงนี้คือ {n} ส่วนคนที่ตื่นเต้นอยู่ก็คือ {n} เหมือนกันค่ะ|20|fists|`,
// ---- circumstances ------------------------------------------------------------------------------------------------------------------------
first:`This is my first General Election. I don’t know what to do with my hands.|นี่คือการเลือกตั้งครั้งแรกค่ะ ไม่รู้จะเอามือไปวางไว้ตรงไหนเลย|20|desk|shake
I used to watch this event from the audience side. Now my name is on the list.|เมื่อก่อนนั่งดูงานนี้อยู่ฝั่งคนดู ตอนนี้มีชื่อตัวเองอยู่ในรายชื่อแล้วค่ะ|44|chest|
I have no past ranking to talk about. That means nothing can hold me back either.|ยังไม่มีอันดับเก่าให้พูดถึงค่ะ แปลว่าไม่มีอะไรรั้งเราไว้เหมือนกัน|22|fist|nod
Everyone asks a first-timer for a number. Honestly, I can’t imagine one yet.|ใคร ๆ ก็ถามว่าอยากได้อันดับเท่าไหร่ พูดตรง ๆ ครั้งแรกแบบนี้ยังนึกไม่ออกเลยค่ะ|40|chin|
The older members told me: “Just show them who you are.” So here I am.|รุ่นพี่บอกว่า “แค่แสดงให้เห็นว่าเราเป็นใครก็พอ” ก็เลยมานั่งอยู่ตรงนี้ค่ะ|14|collar|
On the day the list came out, I read my own name eleven times.|วันที่รายชื่อออก เราอ่านชื่อตัวเองไปสิบเอ็ดรอบค่ะ|13|lip|`,
unrank:`I have run {c}, and my name was never called.|ลงมาแล้ว {c}แต่ยังไม่เคยถูกเรียกชื่อเลยค่ะ|25|clasp|
Last time I sat there until the very last rank. The chair was very cold.|ครั้งก่อนเรานั่งรอจนถึงอันดับสุดท้าย เก้าอี้ตัวนั้นเย็นมากค่ะ|33|arm|
After the last ceremony I said “I’m fine” about thirty times. I wasn’t.|หลังงานครั้งก่อน เราพูดว่า “ไม่เป็นไร” ไปสามสิบรอบได้ ความจริงคือเป็นค่ะ|25|hair|
Not being ranked taught me something. People who still come to see me are real treasures.|การไม่ติดอันดับสอนให้รู้ว่า คนที่ยังมาหาเราอยู่คือของมีค่าจริง ๆ ค่ะ|44|chest2|
I want to walk to that microphone once. Just once. I even know which foot goes first.|อยากเดินไปที่ไมค์ตัวนั้นสักครั้งค่ะ ครั้งเดียวก็ได้ คิดไว้แล้วด้วยว่าจะก้าวเท้าไหนก่อน|14|fists|
I am tired of clapping only for other people. There, I said it.|เบื่อที่จะปรบมือให้แต่คนอื่นแล้วค่ะ เอาล่ะ พูดออกไปแล้ว|22|cross|`,
fell:`Last time I was ranked {r}. It was lower than before, and it hurt.|ครั้งก่อนได้อันดับ {r} ค่ะ ต่ำกว่าเดิม แล้วก็เจ็บด้วย|25|chest|
My rank went down to {r}. I watched that video again last night, on purpose.|อันดับเราตกลงมาที่ {r} เมื่อคืนตั้งใจเปิดคลิปวันนั้นดูอีกรอบค่ะ|21|arm|
Falling to {r} made me angry. Mostly at myself.|ตกไปอยู่อันดับ {r} แล้วโกรธค่ะ โกรธตัวเองเป็นส่วนใหญ่|38|fist|
I smiled on stage when they said “{r}”. I’d like to apologise to my fans for that smile.|ตอนประกาศว่าอันดับ {r} เรายิ้มบนเวที อยากขอโทษแฟนคลับสำหรับรอยยิ้มนั้นค่ะ|35|clasp|bow
Going down once is allowed. Twice is not my style.|ตกครั้งเดียวพออนุโลมได้ สองครั้งไม่ใช่สไตล์ค่ะ|45|hip|`,
rose:`Last time you lifted me up to {r}. I still keep the printed result.|ครั้งก่อนทุกคนดันเราขึ้นมาถึงอันดับ {r} ใบประกาศผลยังเก็บไว้อยู่เลยค่ะ|14|chest2|
Rank {r}. When I heard it, my legs forgot how to walk.|อันดับ {r} ตอนได้ยินขาลืมวิธีเดินไปเลยค่ะ|28|cheeks|shake
I climbed to {r}, and the view was different. Now I want to see the next floor.|ขึ้นมาถึงอันดับ {r} แล้ววิวเปลี่ยนไปเลยค่ะ คราวนี้อยากเห็นชั้นถัดไป|13|up1|nod
Being ranked {r} was not luck. I say that because I know how hard you worked.|อันดับ {r} ไม่ใช่โชคค่ะ กล้าพูดเพราะรู้ว่าพวกคุณพยายามแค่ไหน|16|chest|`,
top:`I have stood in the Senbatsu through this election before. I know how heavy that place is.|เราเคยยืนในเซ็มบัตสึจากการเลือกตั้งมาแล้ว รู้ดีว่าที่ตรงนั้นหนักแค่ไหนค่ะ|21|clasp|
People say it is natural for me to rank high. Nothing about it is natural.|มีคนบอกว่าเราได้อันดับสูงเป็นเรื่องปกติ ไม่มีอะไรปกติเลยสักนิดค่ะ|16|cross|shake
My best rank is {b}. I don’t want it to be the best thing in my story.|อันดับดีที่สุดคือ {b} ค่ะ แต่ไม่อยากให้มันเป็นเรื่องดีที่สุดในชีวิตเรา|22|fist|
Every year somebody says my time is over. Every year I come back to this chair.|ทุกปีมีคนบอกว่าหมดเวลาของเราแล้ว ทุกปีเราก็กลับมานั่งเก้าอี้ตัวนี้ค่ะ|45|hip|`,
one:`I know the sound the hall makes when number one is called. I want to hear it again.|เรารู้ว่าฮอลล์เสียงเป็นยังไงตอนประกาศที่หนึ่ง อยากได้ยินอีกครั้งค่ะ|21|chest|
Defending is scarier than chasing. But I chose to sit here.|การป้องกันแชมป์น่ากลัวกว่าการไล่ตามค่ะ แต่เราเลือกมานั่งตรงนี้เอง|22|fists|nod`,
hi1:`I will take first place.|เราจะเอาที่หนึ่งค่ะ|22|up1|lean
I’m aiming at the Center of the {s}. I’m not going to say “if possible”.|เป้าหมายคือเซ็นเตอร์ของ{s} ค่ะ จะไม่พูดคำว่า “ถ้าเป็นไปได้”|16|fist|nod
Number one. I wrote it on my ceiling, so I see it every morning.|ที่หนึ่งค่ะ เขียนแปะเพดานไว้เลย ลืมตามาก็เห็นทุกเช้า|45|high|
I don’t need to beat anyone. I just need to stand at the front.|ไม่ได้อยากเอาชนะใครค่ะ แค่ต้องไปยืนข้างหน้าสุดให้ได้|21|hip|
If you think it’s impossible, please watch very carefully.|ถ้าคิดว่าเป็นไปไม่ได้ ช่วยดูให้ดี ๆ นะคะ|45|lip|lean`,
mid:`I want to be in the Senbatsu of the {s}. I want to sing it from the first day.|อยากอยู่ในเซ็มบัตสึของ{s} ค่ะ อยากร้องเพลงนั้นตั้งแต่วันแรก|14|chest|
I want to go higher than last time. Even one step is fine, as long as it is up.|อยากได้สูงกว่าครั้งก่อนค่ะ ขั้นเดียวก็ได้ ขอให้เป็นขาขึ้น|13|up1|nod
My target is a number I told only {f}. Ask later.|เป้าหมายเป็นตัวเลขที่บอก {f} ไว้คนเดียวค่ะ ไว้ค่อยไปถามนะ|17|lip|lean
I want a rank that makes you proud when you say my name to friends.|อยากได้อันดับที่ทำให้คุณภูมิใจเวลาพูดชื่อเราให้เพื่อนฟังค่ะ|44|chest2|`,
low:`I just want my name to be called.|แค่อยากให้มีคนเรียกชื่อเราค่ะ|18|fists|
I don’t have a big target. I want to be a little better than the me of last year.|ไม่ได้ตั้งเป้าใหญ่โตค่ะ แค่อยากดีกว่าตัวเองเมื่อปีก่อนสักหน่อย|14|collar|
If one new person learns my name from this video, today is a success.|ถ้าคลิปนี้ทำให้มีคนใหม่จำชื่อเราได้สักคน วันนี้ก็สำเร็จแล้วค่ะ|13|mini|
Any rank. Really. I would frame it.|อันดับไหนก็ได้ค่ะ จริง ๆ จะใส่กรอบเลย|28|open|`,
lowpop:`I know I’m not a popular member. The line in front of me is short, so I remember every face.|รู้ตัวค่ะว่าไม่ใช่เมมเบอร์ยอดนิยม แถวของเราสั้น ก็เลยจำหน้าได้ทุกคน|18|chest|
Sometimes my fans apologise to me for being few. Please stop. You are plenty.|บางทีแฟน ๆ ก็ขอโทษที่มีกันน้อย อย่าขอโทษเลยนะคะ มีแค่นี้ก็เต็มหัวใจแล้ว|44|chest2|shake
I counted the penlights in my colour. I found them all. Thank you for holding them up.|เรานับแท่งไฟสีของเราค่ะ หาเจอครบทุกแท่งเลย ขอบคุณที่ชูไว้นะคะ|14|high|`,
bigpop:`So many of you support me that I can’t thank everyone by name. I did try.|มีคนสนับสนุนเยอะจนขอบคุณทีละชื่อไม่ไหวแล้วค่ะ ลองพยายามแล้วด้วย|28|open|
When people call me popular, I think of the days nobody stopped at my lane.|เวลามีคนบอกว่าเราดัง เราจะนึกถึงวันที่ไม่มีใครแวะมาที่เลนเราเลยค่ะ|21|arm|`,
anx:`To be honest, I haven’t slept very well lately. Numbers are scary.|พูดตรง ๆ ช่วงนี้นอนไม่ค่อยหลับค่ะ ตัวเลขมันน่ากลัว|25|arm|
There were days I wanted to run away. I came back because the stage was still warm.|มีวันที่อยากหนีไปเหมือนกันค่ะ ที่กลับมาเพราะเวทียังอุ่นอยู่|33|hair|
My hands are shaking a little. I’ll show you. See?|มือสั่นนิดหน่อยค่ะ ให้ดูนะ เห็นไหม|20|open|shake`,
forced:`I didn’t put my own name on this list. But since I’m here, I won’t do it halfway.|เราไม่ได้เป็นคนใส่ชื่อตัวเองลงไปค่ะ แต่ในเมื่อมาแล้วก็จะไม่ทำครึ่ง ๆ กลาง ๆ|16|cross|
My feelings about this election are complicated. I’d rather tell you that than pretend.|ความรู้สึกที่มีกับการเลือกตั้งครั้งนี้มันซับซ้อนค่ะ ขอพูดตรง ๆ ดีกว่าแกล้งทำ|25|clasp|
I asked myself “why me?” for a week. Then I read your letters, and the question got smaller.|ถามตัวเองว่า “ทำไมต้องเป็นเรา” อยู่ทั้งอาทิตย์ พออ่านจดหมายของพวกคุณ คำถามก็เล็กลงค่ะ|44|chest|`,
loyal:`I love {g}. I know everyone says that, so I’ll say it louder. I love {g}!|เรารัก {g} ค่ะ ใคร ๆ ก็พูดแบบนี้ งั้นขอพูดดังกว่า รัก {g} ค่ะ!|12|open|jump
I want to show {g} to people who have never heard our songs. That’s why I run.|อยากพา {g} ไปให้คนที่ไม่เคยฟังเพลงของเราได้รู้จัก เลยลงเลือกตั้งค่ะ|14|offer|`,
vet:`{y} in this group. Somehow I became the one who knows where the good lunch boxes are.|อยู่วงนี้มา {y} รู้ตัวอีกทีก็กลายเป็นคนที่รู้ว่าข้าวกล่องอร่อยอยู่ตรงไหนแล้วค่ะ|28|up1|
I have seen many friends leave. I am still here, and I think that means something.|ส่งเพื่อนออกจากวงไปหลายคนแล้วค่ะ เรายังอยู่ตรงนี้ คิดว่ามันต้องมีความหมายอะไรสักอย่าง|21|clasp|`,
newb:`I only joined {y} ago. Some of you still check the profile page when I walk in. It’s okay!|เพิ่งเข้าวงมา {y} เองค่ะ บางคนยังต้องเปิดโปรไฟล์ดูตอนเราเดินเข้ามา ไม่เป็นไรเลย!|13|wave|
Everything is still new to me. Even this table. Nice table.|ทุกอย่างยังใหม่สำหรับเราหมดเลยค่ะ โต๊ะตัวนี้ก็ด้วย โต๊ะสวยดีนะคะ|28|desk|lean`,
center:`I know what it is like to stand in the centre of a song. I want to earn it with your votes this time.|เรารู้ว่าการยืนตรงกลางเพลงเป็นยังไงค่ะ ครั้งนี้อยากได้มันมาด้วยคะแนนของพวกคุณ|22|chest|
Center is not a place where you stand alone. I learned that in front of everybody.|เซ็นเตอร์ไม่ใช่ที่ที่ยืนคนเดียวค่ะ เรียนรู้เรื่องนี้ต่อหน้าทุกคนเลย|21|open|`,
nosen:`I have never been chosen for a Title Track. I still know all the choreography, just in case.|ยังไม่เคยได้เป็นเซ็มบัตสึเพลงหลักเลยค่ะ แต่ท่าเต้นจำได้ทุกเพลงนะ เผื่อไว้|14|fist|sway
When the Senbatsu is announced I always smile. My cheeks are very strong now.|ทุกครั้งที่ประกาศเซ็ม เรายิ้มตลอดค่ะ ตอนนี้กล้ามแก้มแข็งแรงมาก|45|cheeks|`,
sen:`I have been in the Senbatsu before, but this one is different. You decide it.|เคยติดเซ็มมาแล้วค่ะ แต่ครั้งนี้ต่างออกไป เพราะคุณเป็นคนเลือก|16|up1|
The staff chose me before. This time I want to be chosen by you.|ก่อนหน้านี้ทีมงานเป็นคนเลือกเรา ครั้งนี้อยากถูกเลือกโดยคุณค่ะ|44|chest|`,
friend:`{f} told me to drink water and breathe. So, one moment.|{f} บอกให้ดื่มน้ำแล้วหายใจลึก ๆ ขอเวลาแป๊บนึงค่ะ|36|chest|breath
{f} and I promised to stand next to each other on that stage.|เรากับ {f} สัญญากันไว้ว่าจะยืนข้างกันบนเวทีนั้นค่ะ|14|mini|
I share a dressing room mirror with {f}. This spring we both stopped joking in front of it.|เราใช้กระจกแต่งตัวบานเดียวกับ {f} ค่ะ ช่วงนี้ไม่มีใครเล่นมุกหน้ากระจกกันเลย|21|hair|
{f} is probably watching this and laughing. Hey, stop laughing.|{f} น่าจะกำลังดูคลิปนี้แล้วขำอยู่ นี่ หยุดขำเลยนะคะ|28|up1|lean`,
dance:`My strong point is dancing. If you look at my fingertips, you’ll understand.|จุดแข็งของเราคือการเต้นค่ะ ลองมองที่ปลายนิ้วแล้วจะเข้าใจ|22|high|sway
My shoes wore out three times this year. I am a little proud of that.|ปีนี้รองเท้าซ้อมพังไปสามคู่ค่ะ แอบภูมิใจนิดนึง|14|hip|`,
sing:`I want people to hear my voice, not just my name.|อยากให้คนได้ยินเสียงร้องของเรา ไม่ใช่แค่ชื่อค่ะ|21|chest|
When I sing, I stop being shy. It is a strange switch.|พอได้ร้องเพลงแล้วจะเลิกเขินค่ะ เป็นสวิตช์ที่แปลกดี|18|collar|`,
talk:`They say I’m the noisy one. I prefer “the one who keeps the room warm”.|มีคนบอกว่าเราเป็นคนเสียงดัง ขอเรียกว่า “คนที่ทำให้ห้องอบอุ่น” ดีกว่าค่ะ|28|open|
On variety shows I fall over a lot. I’m proud to say half of it is skill.|เวลาออกรายการเราล้มบ่อยมากค่ะ ภูมิใจจะบอกว่าครึ่งนึงเป็นฝีมือ|45|hip|`,
fans:`You lined up in the rain that day. I saw the wet sleeves. I won’t forget them.|วันนั้นพวกคุณต่อแถวกลางฝน เราเห็นแขนเสื้อที่เปียกค่ะ ไม่มีวันลืมเลย|44|chest2|
I read the letters on the train home. Once I missed my stop because of you.|เราอ่านจดหมายบนรถไฟตอนกลับบ้านค่ะ เคยนั่งเลยสถานีเพราะพวกคุณด้วย|13|cheek|
Somebody told me my smile helped them go to work on Monday. I think about that every Monday.|เคยมีคนบอกว่ารอยยิ้มของเราทำให้เขาไปทำงานวันจันทร์ไหว ทุกวันจันทร์เราจะนึกถึงเรื่องนี้ค่ะ|14|chest|
If I can return even one tenth of what I received, I need about forty more years.|ถ้าจะคืนสิ่งที่ได้รับมาสักหนึ่งในสิบ คงต้องใช้เวลาอีกสี่สิบปีค่ะ|28|open|
I want to see you cry from happiness. Sorry, that sounds mean.|อยากเห็นพวกคุณร้องไห้ด้วยความดีใจค่ะ ขอโทษนะ ฟังดูใจร้ายไปหน่อย|17|lip|`,
team:`{t} is loud, messy and the best. I carry them on my back today.|{t} ทั้งเสียงดัง ทั้งวุ่นวาย และดีที่สุดเลยค่ะ วันนี้แบกทุกคนมาด้วย|12|fist|
When I rank, I want to scream “{t}!” first.|ถ้าติดอันดับ คำแรกที่จะตะโกนคือ “{t}!” ค่ะ|13|high|jump
Half of {t} is hiding behind the camera right now. I can see your feet.|ตอนนี้ {t} ครึ่งทีมซ่อนอยู่หลังกล้องค่ะ เห็นเท้ากันหมดแล้วนะ|28|up1|lean`,
single:`The {s} will be somebody’s first song of ours. I want to be inside it.|{s} ต้องเป็นเพลงแรกของเราสำหรับใครบางคนแน่ ๆ อยากอยู่ในเพลงนั้นค่ะ|14|chest|
I already imagine the costume of the {s}. It has pockets.|นึกภาพชุดของ{s}ไว้แล้วค่ะ มีกระเป๋าด้วย|17|hip|`,
dream:`One day I want to sing in a hall so big that I can’t see the last row.|สักวันอยากร้องเพลงในฮอลล์ที่ใหญ่จนมองไม่เห็นแถวสุดท้ายค่ะ|18|high|
My grandmother watches every stream. She types with one finger. I want to give her good news.|คุณยายดูไลฟ์ทุกครั้งเลยค่ะ พิมพ์ด้วยนิ้วเดียวด้วย อยากมีข่าวดีไปบอกคุณยาย|44|collar|
I want little kids to copy my dance in front of the TV.|อยากให้เด็ก ๆ เต้นตามเราหน้าทีวีค่ะ|13|cheeks|sway
I don’t want to be somebody’s copy. I want to be the first of me.|ไม่อยากเป็นก๊อบปี้ของใครค่ะ อยากเป็นคนแรกที่เป็นเรา|22|hip|`,
// ---- what she does in front of the camera: three steps each ---------------------------------------------------------------------------------------
show1:`I brought something from home today.|วันนี้เอาของจากบ้านมาด้วยค่ะ|13|desk|prop
Look at this. No, closer.|ดูนี่สิคะ ไม่ ๆ ใกล้กว่านี้|17|hold|prop
The staff said “bring one thing that is you”. It took me two days to decide.|ทีมงานบอกให้เอาของที่เป็นตัวเรามาหนึ่งอย่าง คิดอยู่สองวันค่ะ|14|hold|prop`,
show2:`I’ve had it since before I joined {g}. It knows all my secrets.|มีมาตั้งแต่ก่อนเข้า {g} แล้วค่ะ รู้ความลับเราหมดทุกเรื่อง|44|hold|prop
I hold it before every show. It is a bit worn out because of that.|เรากำไว้ก่อนขึ้นโชว์ทุกครั้งค่ะ เลยเก่าไปหน่อย|18|hold|prop
I bought it with my very first salary. I was so happy I forgot the change.|ซื้อด้วยเงินเดือนก้อนแรกเลยค่ะ ดีใจจนลืมเอาเงินทอน|28|hold|prop`,
show3:`If I rank, I’ll bring it onto the stage. Look for it.|ถ้าติดอันดับจะพามันขึ้นเวทีด้วยค่ะ ลองมองหานะ|13|hold|prop
That’s all. I just wanted you to meet.|แค่นี้แหละค่ะ แค่อยากให้รู้จักกันไว้|14|hold|prop`,
hob1:`You know I like {h}, right? Today I’ll talk about it seriously.|รู้ใช่ไหมคะว่าเราชอบ{h} วันนี้จะพูดเรื่องนี้แบบจริงจังค่ะ|13|up1|nod
Let me do a little {h} while I talk. It calms me down.|ขอทำเรื่อง{h}ไปด้วยพูดไปด้วยนะคะ มันทำให้ใจเย็น|14|hold|prop`,
hob2:`{h} and idol work are the same. Nobody sees the boring part.|{h}กับงานไอดอลเหมือนกันค่ะ ไม่มีใครเห็นช่วงที่น่าเบื่อ|21|hold|prop
I’m still bad at it, but I don’t quit. That’s my whole campaign.|ยังไม่เก่งหรอกค่ะ แต่ไม่เลิก นี่แหละแคมเปญของเราทั้งหมด|28|hold|prop
I once talked about {h} for two hours on stream. Forty people stayed. Heroes.|เคยไลฟ์เล่าเรื่อง{h}สองชั่วโมงค่ะ มีคนอยู่จนจบสี่สิบคน ฮีโร่ชัด ๆ|12|open|`,
draw1:`I’ll draw my campaign poster now. Time limit: ten seconds.|จะวาดโปสเตอร์หาเสียงตรงนี้เลยค่ะ จับเวลาสิบวิ|13|write|draw
Instead of a long speech, I’ll draw it.|แทนที่จะพูดยาว ๆ ขอวาดให้ดูดีกว่าค่ะ|14|write|draw`,
draw2:`Done! It’s me. And you. Okay, mostly circles.|เสร็จแล้ว! นี่เราค่ะ ส่วนนี่คุณ โอเค ส่วนใหญ่เป็นวงกลม|28|hold|board
Ta-da. Art is about feeling, please don’t ask questions.|ตะด้า ศิลปะอยู่ที่ความรู้สึกค่ะ ห้ามถามนะคะ|17|hold|board`,
song1:`Can I sing one line? Just one.|ขอร้องสักท่อนได้ไหมคะ ท่อนเดียว|19|chest|breath
I’d like to answer with my voice.|อยากตอบด้วยเสียงร้องค่ะ|21|collar|breath`,
song2:`La la la… bloom in the morning light… ♪|ลา ลา ลา… ผลิบานในแสงยามเช้า… ♪|49|chest|sing
♪ Even if the petals fall, I will find you… la la…|♪ ต่อให้กลีบดอกไม้ร่วง ก็จะตามหาเธอ… ลา ลา…|36|offer|sing
♪ One more step, one more light… reach for me…|♪ อีกก้าวเดียว อีกแสงเดียว… เอื้อมมาหากัน…|49|high|sing`,
song3:`…I went a little sharp. My heart was fast.|…เสียงเพี้ยนขึ้นนิดนึงค่ะ หัวใจเต้นเร็วไปหน่อย|20|cheeks|
That is all I have. My voice, and you who listen.|เรามีแค่นี้ค่ะ เสียงของเรา กับคุณที่คอยฟัง|44|chest|`,
move1:`Watch my upper body only. The table is in the way.|ดูแค่ช่วงบนนะคะ โต๊ะมันบัง|22|fists|
Eight counts. Don’t blink.|แปดจังหวะค่ะ ห้ามกะพริบตา|21|up1|`,
move2:`Five, six, seven, eight!|ห้า หก เจ็ด แปด!|12|high|dance
And one, two, three… here!|แล้วก็ หนึ่ง สอง สาม… ตรงนี้!|15|rock|dance`,
move3:`Phew. I’ll do the full version on the election stage.|เฮ้อ เวอร์ชันเต็มไว้เจอกันบนเวทีเลือกตั้งนะคะ|28|hip|breath
I’m out of breath, but this is when I like myself the most.|หอบเลยค่ะ แต่เวลาแบบนี้แหละที่ชอบตัวเองที่สุด|13|chest|breath`,
stare1:`Let’s have a staring contest. If I win, remember my name.|มาเล่นจ้องตากันค่ะ ถ้าเราชนะต้องจำชื่อเรานะ|45|chins|lean
Look into my eyes for five seconds. Ready?|มองตาเราห้าวินาทีนะคะ พร้อมไหม|21|chins|lean`,
stare2:`…………|…………|21|chins|hold
One… two… three… four…|หนึ่ง… สอง… สาม… สี่…|41|chins|hold`,
stare3:`You blinked! I saw it through the lens.|กะพริบตาแล้ว! เห็นผ่านเลนส์นะ|12|up1|jump
…I lost. Cameras don’t blink.|…แพ้ค่ะ กล้องมันไม่กะพริบตา|28|cheeks|shake`,
let1:`I wrote a letter. To myself on the night of the result.|เราเขียนจดหมายมาค่ะ ถึงตัวเองในคืนประกาศผล|14|hold|prop
I’m bad at speaking, so I wrote it down.|พูดไม่เก่งค่ะ เลยเขียนมา|19|hold|prop`,
let2:`“Whatever number you hear, go and hug the people who waited for you.”|“ไม่ว่าจะได้ยินเลขอะไร ไปกอดคนที่รอเธออยู่นะ”|44|hold|prop
“Dear me. You didn’t run away. That alone deserves cake.”|“ถึงตัวเรา เธอไม่ได้หนีไปไหน แค่นี้ก็สมควรได้กินเค้กแล้ว”|18|hold|prop
“To everyone. I become brave when you are in the same room.”|“ถึงทุกคน เราจะกล้าขึ้นเสมอ เวลาที่พวกคุณอยู่ในห้องเดียวกัน”|14|hold|prop`,
let3:`I can’t read the last line. I’ll read it on the stage.|บรรทัดสุดท้ายอ่านไม่ไหวค่ะ ไว้ไปอ่านบนเวทีนะ|25|chest|
The rest is a secret. It has a spelling mistake too.|ที่เหลือเป็นความลับค่ะ แถมสะกดผิดด้วย|17|lip|`,
duck1:`Wait, I dropped something.|เดี๋ยวนะคะ ทำของตก|30|desk|duck
Hm? Where did {n} go?|หืม {n} หายไปไหนแล้ว|40|desk|duck`,
duck2:`Boo! Were you surprised? Please vote with that heartbeat.|แฮ่! ตกใจไหมคะ ใช้จังหวะหัวใจตอนนี้โหวตเลยค่ะ|12|open|jump
I’m back! It is surprisingly comfortable under there.|กลับมาแล้ว! ใต้โต๊ะสบายกว่าที่คิดค่ะ|28|peace|jump`,
duck3:`The manager is shaking their head. Let’s be serious now.|ผู้จัดการส่ายหน้าแล้วค่ะ มาจริงจังกันดีกว่า|45|clasp|
Jokes aside, I did mean to make you smile. That is the job I’m proud of.|ล้อเล่นค่ะ แต่ที่อยากให้ยิ้มน่ะเรื่องจริง เป็นงานที่เราภูมิใจ|14|chest|`,
news1:`Breaking news. A member of {t} is reported to be extremely motivated.|ข่าวด่วนค่ะ มีรายงานว่าเมมเบอร์ {t} คนหนึ่งกำลังไฟแรงมาก|16|desk|
Good evening, this is the {n} evening news.|สวัสดีค่ะ รายการข่าวค่ำของ {n}|21|clasp|nod`,
news2:`Experts say one vote makes her jump twenty centimetres.|ผู้เชี่ยวชาญระบุว่า หนึ่งคะแนนทำให้กระโดดได้สูงยี่สิบเซนติเมตรค่ะ|16|up1|jump
Tomorrow’s weather: clear, with a strong chance of {n}.|พยากรณ์อากาศพรุ่งนี้ ฟ้าใส มีโอกาสเจอ {n} สูงมากค่ะ|22|offer|`,
news3:`That was the news. I have always wanted to say that.|จบข่าวค่ะ อยากพูดคำนี้มานานแล้ว|28|cheeks|
Back to the studio. …This is the studio.|กลับไปที่ห้องส่งค่ะ …ที่นี่แหละห้องส่ง|17|salute|`,
plu1:`Today I have a guest. Say hello.|วันนี้มีแขกรับเชิญค่ะ ทักทายหน่อยสิ|13|hold|plush
My campaign manager will speak for me.|ผู้จัดการแคมเปญจะพูดแทนเราค่ะ|45|hold|plush`,
plu2:`“She cried over a cooking show yesterday.” Hey! That’s private!|“เมื่อวานเธอร้องไห้เพราะรายการทำอาหาร” เฮ้! เรื่องส่วนตัวนะ!|30|hold|plush
“She practises until the guard turns off the lights.” …You didn’t have to say that.|“เธอซ้อมจนลุงยามมาปิดไฟ” …ไม่ต้องพูดก็ได้นี่นา|19|hold|plush`,
plu3:`My manager is too honest. I’ll take over from here.|ผู้จัดการพูดตรงเกินไปค่ะ ต่อจากนี้เราพูดเองดีกว่า|28|hold|plush
See? Even the quiet ones are cheering for me.|เห็นไหมคะ แม้แต่คนเงียบ ๆ ก็ยังเชียร์เราเลย|14|hold|plush`,
drk1:`My throat is dry. Excuse me.|คอแห้งค่ะ ขออนุญาตนะคะ|19|hold|drink
This cup has been looking at me since the beginning.|แก้วใบนี้มองเราตั้งแต่เริ่มแล้วค่ะ|45|hold|drink`,
drk2:`…It’s just water. I don’t know why I expected juice.|…น้ำเปล่านี่นา ไม่รู้ทำไมคิดว่าเป็นน้ำผลไม้|40|hold|prop
Okay. Now I can say the important part.|โอเคค่ะ ทีนี้พูดเรื่องสำคัญได้แล้ว|16|desk|breath`,
quiet1:`I’ll speak quietly. It’s only for you.|ขอพูดเบา ๆ นะคะ บอกคุณคนเดียว|19|lip|lean
Come closer. Closer. Good.|เข้ามาใกล้ ๆ ค่ะ อีกนิด ดีค่ะ|17|lip|lean`,
quiet2:`I practise the winner’s speech in the bath.|เราซ้อมพูดสุนทรพจน์ตอนได้ที่หนึ่งในอ่างอาบน้ำค่ะ|18|lip|lean
I still get nervous before every handshake event. Every single one.|ทุกวันนี้ก่อนงานจับมือยังตื่นเต้นอยู่เลยค่ะ ทุกครั้งเลย|20|lip|lean
I want this much, much more than I show.|เราอยากได้มันมากกว่าที่แสดงออกมาเยอะเลยค่ะ|21|chest|lean`,
quiz1:`Quiz! What do I do right before I go on stage?|ทายหน่อยค่ะ! ก่อนขึ้นเวทีเราทำอะไรเป็นอย่างสุดท้าย|13|up1|
Question one. What is my favourite sound?|คำถามข้อแรก เสียงที่เราชอบที่สุดคือเสียงอะไรคะ|45|up1|lean`,
quiz2:`Tick, tock, tick, tock…|ติ๊ก ต่อก ติ๊ก ต่อก…|17|up1|sway
Here’s a hint: you are part of it.|คำใบ้ค่ะ คุณเป็นส่วนหนึ่งของมัน|14|lip|`,
quiz3:`The answer: I listen to you calling my name. Full marks for everyone.|เฉลยค่ะ เราฟังเสียงพวกคุณเรียกชื่อ ให้คะแนนเต็มทุกคนเลย|12|high|jump
Correct answer: your voices. Was it too easy?|คำตอบคือเสียงของพวกคุณค่ะ ง่ายไปไหมนะ|13|chest2|`,
tong1:`I’ll say something difficult three times. If I succeed, I rank. That’s the rule.|จะพูดประโยคยาก ๆ สามรอบค่ะ ถ้าผ่านแปลว่าติดอันดับ นี่คือกติกา|22|fist|
Tongue twister time. Nobody asked for it.|ได้เวลาพูดลิ้นพันกันค่ะ ไม่มีใครขอหรอก|28|hip|`,
tong2:`Senbatsu sousenkyo, senbatsu sousenkyo, senbatsu sou— sen…|เซ็มบัตสึโซเซ็งเคียว เซ็มบัตสึโซเซ็งเคียว เซ็มบัตสึโซ… เซ็ง…|30|fists|shake
Bloom blossoms, blue blossoms, bloom bloss— ugh.|ดอกบลูมบาน ดอกบลูบาน ดอกบลูม… โอ๊ย|48|fists|shake`,
tong3:`One more! No? They say no.|ขออีกรอบ! ไม่ได้เหรอ เขาบอกว่าไม่ได้ค่ะ|20|pray|
I failed, but I ran straight at it. Please judge that part.|พลาดค่ะ แต่พุ่งเข้าใส่เต็มที่นะ ให้คะแนนตรงนั้นด้วย|28|salute|`,
sile1:`I prepared a speech. I’m not going to use it.|เตรียมบทพูดมาแล้วค่ะ แต่จะไม่ใช้|16|desk|
Let me take a breath first.|ขอหายใจก่อนนะคะ|36|chest|breath`,
sile2:`…Sorry. I thought I could say this without my voice shaking.|…ขอโทษค่ะ นึกว่าจะพูดได้โดยที่เสียงไม่สั่น|25|lip|hold
I always say I’m okay. Today I will say I want it.|เราพูดว่าไม่เป็นไรมาตลอด วันนี้ขอพูดว่าอยากได้ค่ะ|21|chest|hold`,
luck1:`I drew a fortune slip this morning. Want to see?|เมื่อเช้าเสี่ยงเซียมซีมาค่ะ อยากดูไหม|13|hold|prop
I don’t believe in luck, but I went to three shrines.|ไม่เชื่อเรื่องดวงหรอกค่ะ แต่ไปมาสามศาลเจ้า|45|pray|`,
luck2:`“Small luck. Effort will be noticed.” That’s you, isn’t it?|“โชคเล็กน้อย จะมีคนเห็นความพยายาม” หมายถึงพวกคุณใช่ไหมคะ|14|hold|prop
It said “wait”. I don’t like waiting, so I’ll run.|มันบอกว่า “จงรอ” เราไม่ชอบรอค่ะ เลยจะวิ่งเอง|22|fist|`,
train1:`Before the speech, ten squats. You can’t see them, but they’re happening.|ก่อนพูด ขอสควอตสิบครั้งค่ะ มองไม่เห็นหรอก แต่ทำอยู่จริง ๆ|16|fists|squat
Warm-up is important for elections too.|การเลือกตั้งก็ต้องวอร์มอัปค่ะ|12|high|sway`,
train2:`Nine… ten! See? This is what I call spirit.|เก้า… สิบ! เห็นไหมคะ นี่แหละใจสู้|28|hip|breath
I’m not strong. I just don’t stop. Those are different things.|เราไม่ได้แข็งแรงค่ะ แค่ไม่หยุด สองอย่างนี้ไม่เหมือนกัน|22|fist|nod`,
// ---- closing: a request, then the goodbye -----------------------------------------------------------------------------------------------------------
ask:`Please lend me your strength this year.|ปีนี้ขอยืมแรงของทุกคนหน่อยนะคะ|14|clasp|bow
Please vote for me. I won’t waste a single one.|ฝากโหวตให้ด้วยนะคะ จะไม่ให้เสียเปล่าแม้แต่คะแนนเดียว|16|chest|
If you’re hesitating between two people, please hesitate toward me.|ถ้ากำลังลังเลระหว่างสองคน ช่วยลังเลมาทางนี้นะคะ|17|up1|lean
One vote is enough. Your one is heavy.|คะแนนเดียวก็พอค่ะ หนึ่งคะแนนของคุณมีน้ำหนักมาก|44|up1|
Let’s go and see that view together.|ไปดูวิวตรงนั้นด้วยกันนะคะ|14|offer|
I will run as fast as I can, so please run beside me.|เราจะวิ่งให้เต็มที่ ช่วยวิ่งไปข้าง ๆ กันนะคะ|13|fist|nod
Please write my name slowly and carefully.|ตอนเขียนชื่อเรา เขียนช้า ๆ สวย ๆ นะคะ|18|write|
Make me number… no, just make me happy. And I’ll do the same for you.|ช่วยทำให้เราเป็นที่… ไม่สิ ทำให้เรามีความสุขก็พอ แล้วเราจะทำให้คุณเหมือนกัน|13|heart2|
I leave the rest to you. I trust you.|ที่เหลือฝากด้วยนะคะ เราเชื่อใจคุณ|21|clasp|bow
Whatever happens, please be there that night.|ไม่ว่าผลจะเป็นยังไง คืนนั้นขอให้อยู่ด้วยกันนะคะ|44|pray|
I’m asking properly. Please.|ขอร้องจริง ๆ ค่ะ ได้โปรดนะคะ|36|pray|bow
Your voice decides my place. Make it loud.|เสียงของคุณจะกำหนดที่ยืนของเรา ขอดัง ๆ นะคะ|22|high|
I’d like to borrow one minute of your day and one vote of your heart.|ขอเวลาหนึ่งนาที กับหนึ่งคะแนนจากใจคุณค่ะ|17|mini|`,
bye:`This was {n}!|{n} ค่ะ!|12|peace|
See you at the theater.|แล้วเจอกันที่เธียเตอร์นะคะ|14|wave|
That’s all from {n}. Was I okay?|จบแล้วค่ะ {n} ทำได้ดีไหมคะ|20|cheek|
Thank you for listening to the end.|ขอบคุณที่ฟังจนจบนะคะ|36|clasp|bow
Bye-bye! …Is it still recording?|บ๊ายบายค่ะ! …ยังอัดอยู่ไหมคะ|30|wave|lean
I’ll be waiting on that stage.|จะรออยู่บนเวทีนั้นนะคะ|21|chest|
Watch me.|คอยดูนะคะ|45|hip|
Good night. Sleep well, then vote.|ฝันดีค่ะ นอนให้อิ่ม แล้วค่อยโหวตนะ|17|lip|
{n}, going my own way!|{n} จะไปในแบบของตัวเองค่ะ!|12|fist|jump
Okay, cut! I always wanted to say that.|โอเค คัต! อยากพูดคำนี้มานานแล้วค่ะ|28|salute|
I love you all. There, I said it.|รักทุกคนนะคะ เอาล่ะ พูดออกไปแล้ว|19|heart2|
Until the day of the results, please stay healthy.|จนกว่าจะถึงวันประกาศผล รักษาสุขภาพด้วยนะคะ|14|wave|bow
Thank you very much.|ขอบคุณมากค่ะ|36|clasp|bow`
};
for(const k in GKCL_SRC)GKCL[k]=GKCL_SRC[k].split('\n').map(l=>{const a=l.split('|');return[a[0],a[1],+a[2],a[3],a[4]||'']});
// approaches: the beats of a video. '*' = something about her own situation, '#' = her aim, the rest are pools.
// w: weight by personality (Genki, Cool, Shy, Elegant, Airhead, Serious); sh: camera rhythm
const GKCA={
 plain:{th:'สัมภาษณ์ตรง ๆ',en:'Straight interview',b:[['hi','me','*','*','#','ask','bye'],['hi','me','*','#','*','ask','bye'],['me','*','*','fans','#','ask','bye']],w:[1,2,2,3,1,3]},
 vow:{th:'ประกาศเจตนา',en:'Declaration',b:[['#','hi','me','*','*','ask','bye'],['me','#','*','fans','ask','bye'],['*','me','*','#','ask']],w:[2,4,0,2,1,4]},
 honest:{th:'เปิดใจ',en:'From the heart',b:[['sile1','me','*','sile2','*','#','ask','bye'],['hi','me','*','sile2','fans','ask','bye'],['sile1','*','sile2','me','#','ask']],w:[1,2,4,3,1,3]},
 show:{th:'ของชิ้นสำคัญ',en:'A treasured object',b:[['hi','me','show1','show2','*','show3','#','bye'],['show1','hi','me','show2','#','show3','ask','bye'],['me','*','show1','show2','show3','ask','bye']],w:[2,1,3,3,2,2],pr:1},
 hobby:{th:'คุยไปทำงานอดิเรกไป',en:'Talking over a hobby',b:[['hi','me','hob1','hob2','*','#','bye'],['hob1','me','hob2','hob2','*','ask','bye'],['hi','hob1','hob2','me','#','ask']],w:[2,2,3,2,3,2],pr:2},
 draw:{th:'วาดรูปหาเสียง',en:'Drawing a poster',b:[['hi','me','draw1','*','draw2','ask','bye'],['draw1','hi','me','#','draw2','bye']],w:[3,1,3,1,3,1]},
 song:{th:'ร้องสด',en:'A line of song',b:[['hi','me','song1','song2','song3','*','ask','bye'],['song2','hi','me','song3','#','ask'],['me','sing','song1','song2','song3','#','bye']],w:[2,2,2,3,1,2],sk:'vo'},
 move:{th:'โชว์เต้นหลังโต๊ะ',en:'Dancing behind the table',b:[['hi','me','move1','move2','move3','*','ask','bye'],['move1','move2','hi','me','dance','#','bye']],w:[4,3,1,1,2,2],sk:'da'},
 stare:{th:'แข่งจ้องตา',en:'Staring contest',b:[['hi','me','stare1','stare2','stare3','#','bye'],['stare1','stare2','stare3','me','*','ask','bye']],w:[2,3,1,1,3,2]},
 letter:{th:'อ่านจดหมาย',en:'Reading a letter',b:[['hi','me','let1','let2','let3','ask','bye'],['let1','me','let2','*','let3','bye'],['me','*','let1','let2','#','ask']],w:[1,1,4,4,1,3],pr:3},
 hide:{th:'มุกใต้โต๊ะ',en:'Under the table',b:[['duck1','duck2','me','duck3','*','ask','bye'],['hi','duck1','duck2','me','#','bye']],w:[4,1,0,0,4,0]},
 news:{th:'ผู้ประกาศข่าว',en:'News anchor',b:[['news1','me','news2','news3','*','#','bye'],['news1','news2','*','news3','me','ask']],w:[3,1,0,2,2,3],sk:'va'},
 plush:{th:'แขกรับเชิญ',en:'A plush guest',b:[['hi','me','plu1','plu2','plu3','#','bye'],['plu1','me','plu2','plu3','*','ask','bye']],w:[3,0,3,1,4,0],pr:4},
 drink:{th:'พักดื่มน้ำ',en:'A cup of water',b:[['hi','me','drk1','drk2','*','#','ask','bye'],['drk1','hi','me','*','drk2','#','bye']],w:[1,2,2,1,4,2],pr:5},
 whisper:{th:'กระซิบความลับ',en:'A whispered secret',b:[['quiet1','quiet2','me','*','#','bye'],['hi','me','quiet1','quiet2','ask','bye'],['quiet1','me','quiet2','fans','#','ask']],w:[1,2,4,3,2,1]},
 quiz:{th:'ตั้งคำถาม',en:'A quiz',b:[['hi','me','quiz1','quiz2','quiz3','*','ask','bye'],['quiz1','hi','me','quiz2','quiz3','#','bye']],w:[4,1,1,1,3,1]},
 tongue:{th:'ลิ้นพันกัน',en:'Tongue twister',b:[['hi','me','tong1','tong2','tong3','#','bye'],['tong1','tong2','tong3','me','*','ask','bye']],w:[3,1,1,0,4,2],sk:'va'},
 luck:{th:'เซียมซี',en:'A fortune slip',b:[['hi','me','luck1','luck2','*','#','bye'],['luck1','luck2','me','*','ask','bye']],w:[2,1,2,3,3,1],pr:3},
 train:{th:'วอร์มอัป',en:'Warm-up',b:[['train1','train2','me','*','#','bye'],['hi','me','train1','train2','*','ask','bye']],w:[4,1,0,0,2,3],sk:'da'},
 thanks:{th:'ถึงแฟน ๆ',en:'To the fans',b:[['hi','me','fans','*','fans','ask','bye'],['fans','me','fans','#','ask','bye'],['me','*','fans','team','ask']],w:[2,2,3,3,2,2]},
 story:{th:'เล่าเรื่องที่ผ่านมา',en:'Her own story',b:[['me','*','*','*','dream','#','bye'],['hi','me','*','dream','*','ask','bye'],['dream','me','*','*','ask']],w:[1,2,2,3,2,3]}};
