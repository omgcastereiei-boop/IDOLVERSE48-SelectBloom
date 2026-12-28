// =====================================================================================
//  IDOLVERSE48: Select Bloom! — song title generator v2 (Japanese idol titles in romaji)
// -------------------------------------------------------------------------------------
//  genTitle(style, lang, song) keeps its old signature; tgMake() returns {t: title, en / th: what it means}. No kana or kanji.
//  · A title is a real Japanese phrase pattern filled with words that fit it (a flower blooms, a place is waited at).
//  · Words carry moods and seasons; with a song, its Concept, Lyrics and Genre choose them, and opposite moods or
//    seasons never meet in one title. Titles of the save, the last ones shown and well-known real songs are left out.
//  moods: c cute b bright y youth r romance e sad g energy m mystery k cool d betrayal/dark f farewell u dream v fun
//         j neon t traditional n night h rain · s summer w winter p spring a autumn · * always fits
// =====================================================================================
const TG_W=(()=>{const L=[],add=(c,s)=>s.trim().split('\n').forEach(l=>{const[t,en,th,g,x]=l.split('|');L.push({t,en,th,g:g||'*',c:c+(x||'')})});
// scenery (K: in the sky or overhead, F: flowers)
add('S',`Natsuzora|summer sky|ท้องฟ้าฤดูร้อน|sby|K
Aozora|blue sky|ฟ้าสีคราม|byu|K
Hoshizora|starry sky|ฟ้าเต็มดาว|nru|K
Nagareboshi|shooting star|ดาวตก|nu|K
Amanogawa|Milky Way|ทางช้างเผือก|nrts|K
Mikazuki|crescent moon|พระจันทร์เสี้ยว|nm|K
Mangetsu|full moon|พระจันทร์เต็มดวง|nmd|K
Yuuyake|sunset glow|ฟ้ายามเย็น|yef|K
Yuuhi|setting sun|ตะวันยามเย็น|yef|K
Asahi|morning sun|แสงอาทิตย์ยามเช้า|bug
Taiyou|sun|ดวงอาทิตย์|bsg|K
Niji|rainbow|สายรุ้ง|bhu|K
Hanabi|fireworks|ดอกไม้ไฟ|srnt|K
Nyuudougumo|summer thundercloud|เมฆก้อนใหญ่หน้าร้อน|sy|K
Harukaze|spring breeze|ลมฤดูใบไม้ผลิ|pbf
Kitakaze|north wind|ลมเหนือ|wek
Umikaze|sea breeze|ลมทะเล|sb
Konayuki|powder snow|หิมะละเอียด|wer
Hatsuyuki|first snow|หิมะแรก|wr
Komorebi|sunlight through the leaves|แสงแดดลอดใบไม้|bup
Kagerou|heat haze|ไอแดดระยับ|sem
Yuudachi|sudden summer rain|ฝนไล่ช้าง|she
Tsumetai Ame|cold rain|สายฝนเย็นเยียบ|hed
Arashi|storm|พายุ|dgk
Inazuma|lightning|สายฟ้า|gkd
Honoo|flame|เปลวไฟ|gkd
Yami|darkness|ความมืด|dmn
Hikari|light|แสงสว่าง|ub
Nami|wave|คลื่น|sg
Tsubasa|wings|ปีก|uge
Oreta Tsubasa|broken wings|ปีกที่หัก|de
Ochiba|fallen leaves|ใบไม้ร่วง|ae
Momiji|autumn maple|ใบเมเปิล|at
Semishigure|chorus of cicadas|เสียงจักจั่น|syt
Sakura|cherry blossom|ซากุระ|pfty|KF
Himawari|sunflower|ทานตะวัน|sby|F
Ajisai|hydrangea|ไฮเดรนเยีย|he|F
Tanpopo|dandelion|แดนดิไลออน|pbc|F
Asagao|morning glory|ผักบุ้งญี่ปุ่น|syt|F
Cosmos|cosmos flower|ดอกคอสมอส|ae|F
Bara|rose|กุหลาบ|rkd|F
Kuroi Bara|black rose|กุหลาบดำ|dmk|F
Suzuran|lily of the valley|ลิลลี่แห่งหุบเขา|prc|F`);
// things
add('O',`Tegami|letter|จดหมาย|ref
Love Letter|love letter|จดหมายรัก|rcy
Kasa|umbrella|ร่ม|hr
Ribbon|ribbon|ริบบิ้น|cr
Kagi|key|กุญแจ|mr
Kagami|mirror|กระจก|mdk
Omamori|lucky charm|เครื่องราง|tyu
Shashin|photograph|รูปถ่าย|ef
Shiori|bookmark|ที่คั่นหนังสือ|yf
Jitensha|bicycle|จักรยาน|ybs
Yubiwa|ring|แหวน|re
Kamihikouki|paper plane|เครื่องบินกระดาษ|yub
Fuusen|balloon|ลูกโป่ง|cbv
Muffler|scarf|ผ้าพันคอ|wrc
Ramune|ramune soda|โซดารามูเนะ|scv
Ringo Ame|candy apple|แอปเปิลเคลือบน้ำตาล|sct
Konpeitou|sugar star candy|ลูกกวาดดาว|ctn
Compass|compass|เข็มทิศ|ug
Orgel|music box|กล่องดนตรี|mec
Kippu|ticket|ตั๋ว|fuy
Chizu|map|แผนที่|uyg
Hanataba|bouquet|ช่อดอกไม้|rfp
Kamen|mask|หน้ากาก|mdk
Kusari|chain|โซ่|dk
Garasu no Kutsu|glass slipper|รองเท้าแก้ว|mrc
Nemunoki|silk tree|ต้นจามจุรี|pe
Toge|thorn|หนาม|dk
Penlight|penlight|แท่งไฟ|nvu
Sneakers|sneakers|รองเท้าผ้าใบ|yg`);
// matters of the heart (V: something that is said)
add('H',`Hatsukoi|first love|รักแรก|ryc
Kataomoi|one-sided love|รักข้างเดียว|rye
Koigokoro|heart in love|หัวใจที่มีรัก|rc
Koi|love|ความรัก|rc
Ai|love|รัก|rde
Namida|tears|น้ำตา|efd
Himitsu|secret|ความลับ|mrc
Kioku|memory|ความทรงจำ|em
Omoide|memories|ความหลัง|fye
Yume|dream|ความฝัน|ub
Kibou|hope|ความหวัง|ub
Yuuki|courage|ความกล้า|ugb
Seishun|youth|วัยเยาว์|ygs
Unmei|destiny|พรหมลิขิต|rdm
Kiseki|miracle|ปาฏิหาริย์|uw
Mirai|future|อนาคต|uj
Egao|smile|รอยยิ้ม|bcf
Kodou|heartbeat|เสียงหัวใจ|grj
Tokimeki|flutter of the heart|ใจเต้น|crb
Uragiri|betrayal|การหักหลัง|d
Tsumi|sin|บาป|dm
Kodoku|solitude|ความโดดเดี่ยว|ekd
Kizuato|scar|รอยแผลเป็น|de
Hokori|pride|ศักดิ์ศรี|kg
Jounetsu|passion|ไฟในใจ|gk
Jiyuu|freedom|อิสระ|kgu
Eien|eternity|นิรันดร์|rmf
Wagamama|selfishness|ความเอาแต่ใจ|ckv
Yakimochi|jealousy|ความหึง|cv
Tameiki|sigh|เสียงถอนหายใจ|re
Iiwake|excuses|ข้ออ้าง|dkv|V
Uso|lies|คำโกหก|dke|V
Zange|confession of sins|คำสารภาพบาป|d|V
Gomen ne|"I'm sorry"|คำว่าขอโทษ|def|V
Yakusoku|promise|สัญญา|rfyu|V
Aishiteru|"I love you"|คำว่ารัก|rde|V
Amai Kotoba|sweet words|คำหวาน|drk|V`);
add('P',`Kyoushitsu|classroom|ห้องเรียน|yf
Okujou|rooftop|ดาดฟ้า|yre
Kaerimichi|way home|ทางกลับบ้าน|yre
Sakamichi|hill road|ทางเนิน|yub
Eki no Home|station platform|ชานชาลา|fe
Toshokan|library|ห้องสมุด|yrm
Umibe|seaside|ชายทะเล|sr
Kanransha|Ferris wheel|ชิงช้าสวรรค์|rnv
Suizokukan|aquarium|พิพิธภัณฑ์สัตว์น้ำ|rsm
Yuuenchi|amusement park|สวนสนุก|vcb
Hodoukyou|footbridge|สะพานลอย|ye
Kissaten|café|ร้านกาแฟ|rvc
Bus Tei|bus stop|ป้ายรถเมล์|hyr
Namikimichi|tree-lined road|ถนนสายต้นไม้|pafr
Meiro|maze|เขาวงกต|md
Oshiro|castle|ปราสาท|mrc
Ginga|galaxy|กาแล็กซี|nuj
Kousaten|crossing|สี่แยก|kjhn
Taiikukan|gymnasium|โรงยิม|yg
Shoutengai|shopping street|ย่านร้านค้า|tvy
Stage|stage|เวที|gu`);
add('T',`Houkago|the hours after school|ช่วงหลังเลิกเรียน|yr
Natsuyasumi|the summer holidays|วันหยุดหน้าร้อน|syv
Mayonaka|the middle of the night|กลางดึก|nmjk
Yoake|daybreak|รุ่งสาง|ufg
Tasogare|twilight|ยามพลบค่ำ|emf
Ame Agari|the time after the rain|หลังฝนหยุด|hub
Haru|spring|ฤดูใบไม้ผลิ|pyf
Natsu|summer|ฤดูร้อน|sy
Aki|autumn|ฤดูใบไม้ร่วง|ae
Fuyu|winter|ฤดูหนาว|we
Nichiyoubi|Sunday|วันอาทิตย์|bvc
Sotsugyoushiki|graduation day|วันจบการศึกษา|fyp
Matsuri no Yoru|the night of the festival|คืนวันงานเทศกาล|stnv
Juunigatsu|December|เดือนธันวาคม|wr
Shigatsu|April|เดือนเมษายน|pyu
Hachigatsu|August|เดือนสิงหาคม|sy
Doshaburi no Yoru|the night of pouring rain|คืนฝนกระหน่ำ|hde`);
add('Q',`Tenshi|angel|นางฟ้า|cuem
Akuma|devil|ปีศาจ|mdkv
Majo|witch|แม่มด|mdv
Ohimesama|princess|เจ้าหญิง|crm
Ningyohime|little mermaid|เงือกสาว|sem
Koneko|kitten|ลูกแมว|cv
Kuroneko|black cat|แมวดำ|mkn
Noraneko|stray cat|แมวจร|kev
Usagi|rabbit|กระต่าย|cvn
Nakimushi|crybaby|คนขี้แย|cey
Joou|queen|ราชินี|kd
Koori no Joou|ice queen|ราชินีน้ำแข็ง|dkw
Kitsune|fox|จิ้งจอก|tmv
Yousei|fairy|ภูต|muc
Hero|hero|ฮีโร่|gbv
Lion|lion|สิงโต|gk
Pierrot|clown|ตัวตลก|emd
Ningyou|doll|ตุ๊กตา|md
Heroine|heroine|นางเอก|rkd`);
// English words as Japanese pop uses them
add('E',`Umbrella|umbrella|ร่ม|hrc
Parade|parade|ขบวนพาเหรด|vb
Signal|signal|สัญญาณ|jkr
Revolution|revolution|การปฏิวัติ|gk
Telephone|telephone|โทรศัพท์|re
Runway|runway|รันเวย์|kgu
Magic|magic|เวทมนตร์|cmr
Carousel|carousel|ม้าหมุน|cmr
Telescope|telescope|กล้องดูดาว|nu
Station|station|สถานี|fje
Holiday|holiday|วันหยุด|vbs
Syndrome|syndrome|อาการ|rkv
Mystery|mystery|ปริศนา|m
Alibi|alibi|อาลิไบ|dkm
Labyrinth|labyrinth|เขาวงกต|mdn
Melody|melody|ท่วงทำนอง|rbe
Theory|theory|ทฤษฎี|yvr
Express|express train|รถด่วน|gvu
Lesson|lesson|บทเรียน|yrd
Dance Floor|dance floor|ฟลอร์เต้นรำ|jgn
Fever|fever|ไข้ใจ|grs
Party|party|ปาร์ตี้|vcb
Requiem|requiem|เพลงส่งวิญญาณ|dm
Trap|trap|กับดัก|dk
Knife|knife edge|คมมีด|d`);return L})();
// describing words: text | en | th | moods | which kinds they can describe
const TG_A=`Setsunai|bittersweet|ที่แสนเจ็บปวด|ery|SHTOE
Amai|sweet|แสนหวาน|cr|OHE
Amazuppai|sweet and sour|หวานอมเปรี้ยว|cyr|HOTE
Mabushii|dazzling|เจิดจ้า|bsy|STH
Tsumetai|cold|เย็นชา|dkw|OHQ
Kagayaku|shining|ที่ส่องประกาย|bun|SHO
Kirameku|glittering|ระยิบระยับ|bnc|SOTPE
Hatenai|boundless|ไร้ที่สิ้นสุด|ugn|SHP
Owaranai|never-ending|ที่ไม่มีวันจบ|ysr|THE
Wasurerarenai|unforgettable|ที่ลืมไม่ลง|fer|THSO
Sorairo no|sky-blue|สีท้องฟ้า|byu|OHE
Momoiro no|peach-pink|สีชมพูพีช|cpr|OHE
Natsuiro no|summer-coloured|สีสันหน้าร้อน|sb|OHE
Masshiro na|pure white|ขาวบริสุทธิ์|wpr|OSE
Makka na|deep red|แดงฉาน|kgd|OSE
Kimagure na|whimsical|ตามอำเภอใจ|cvk|QE
Wagamama na|selfish|เอาแต่ใจ|ckv|QH
Ijiwaru na|mean|ใจร้าย|cvk|QE
Fushigi na|mysterious|แสนพิศวง|mv|OQPE
Chiisana|little|เล็ก ๆ|cue|OHQ
Hajimete no|first|ครั้งแรก|yrc|HTE
Saigo no|last|สุดท้าย|fed|HTOE
Himitsu no|secret|ลับ ๆ|mrc|POTE
Futari Dake no|just the two of us|ของเราสองคน|r|PTE
Yasashii|gentle|อ่อนโยน|rpe|HOQ
Tooi|distant|ที่แสนไกล|eu|HTP
Hakanai|fleeting|แสนเปราะบาง|ep|HO
Kowareta|broken|ที่แตกสลาย|de|OHE
Sabita|rusted|ขึ้นสนิม|dk|OH
Kooritsuku|freezing|ที่เย็นเป็นน้ำแข็ง|dw|HT
Yurusarenai|unforgivable|ที่ให้อภัยไม่ได้|dk|HQ
Itsuwari no|false|จอมปลอม|dm|HQOE
Muteki no|invincible|ไร้เทียมทาน|gkv|HQ
Nemurenai|sleepless|ที่นอนไม่หลับ|nre|QT
Toumei na|transparent|โปร่งใส|yeps|OHT
Kizudarake no|wounded|เต็มไปด้วยบาดแผล|deg|QH
Namidairo no|tear-coloured|สีน้ำตา|efh|OTE
Nejireta|twisted|บิดเบี้ยว|dm|HE
Moeru|burning|ที่ลุกโชน|gks|HE
Nurete Iru|rain-soaked|ที่เปียกปอน|he|QO`.split('\n').map(l=>{const[t,en,th,g,k]=l.split('|');return{t,en,th,g,k}});
// words in front of an English word
const TG_E=`Candy|candy|ลูกกวาด|c
Rainy|rainy|วันฝนตก|he
Sugar|sugar|แสนหวาน|cr
Neon|neon|แสงนีออน|jnk
Crystal|crystal|คริสตัล|wmu
Cinderella|Cinderella|ซินเดอเรลลา|mrc
Twilight|twilight|ยามสนธยา|em
Runaway|runaway|ที่หนีไปไกล|gk
Secret|secret|ลับ ๆ|mr
Lemon|lemon|รสเลมอน|syb
Sunny|sunny|แดดจ้า|bsv
Broken|broken|ที่พังทลาย|de
Frozen|frozen|ที่แช่แข็ง|dw
Heartless|heartless|ไร้หัวใจ|dk
Midnight|midnight|เที่ยงคืน|nmj
Starlight|starlight|แสงดาว|nu
Marmalade|marmalade|รสแยมส้ม|cv
Seaside|seaside|ริมทะเล|s
Snowy|snowy|วันหิมะตก|wr
Blooming|blooming|เบ่งบาน|pb
Final|final|สุดท้าย|fg
Dynamite|dynamite|ระเบิดพลัง|gv
Paper Moon|paper moon|พระจันทร์กระดาษ|nme
Honest|honest|ซื่อตรง|yr`.split('\n').map(l=>{const[t,en,th,g]=l.split('|');return{t,en,th,g}});
// patterns: title | en | th | moods | weight. [A] describes the next word; other letters are the kinds that fit
const TG_P=`[A] [SOHPTQ]|{1} {2}|{2}{1}|*|9
[T] no [SOH]|{2} in {1}|{2}ใน{1}|*|5
[P] no [OH]|{2} at the {1}|{2}ที่{1}|*|4
[H] no [SOP]|{2} of {1}|{2}แห่ง{1}|*|4
Ano [T] no [SOH]|the {2} of that time: {1}|{2}ใน{1}วันนั้น|efyr|3
Kimi to [K]|you and the {1}|เธอกับ{1}|rysb|3
[S] ga Oshiete Kureta|what the {1} taught me|สิ่งที่{1}บอกฉัน|uyeb|2
[K] no Shita de|under the {1}|ใต้{1}|rynf|2
[K] ni Negai wo|a wish upon the {1}|อธิษฐานต่อ{1}|unr|2
[K] made Hashire!|run to the {1}!|วิ่งไปให้ถึง{1}!|gyub|3
Sakihokore, [F]!|bloom proudly, {1}!|เบ่งบานเถอะ {1}!|gbpu|2
[F] no Saku Koro|when the {1} is in bloom|ตอนที่{1}บาน|pfre|2
[P] de Matteru|waiting at the {1}|รออยู่ที่{1}|yre|2
[T] no [P] de Kimi wo Matteiru|waiting for you at the {2} in {1}|รอเธออยู่ที่{2}ใน{1}|yrfe|2
[T], Kimi ni Aitai|{1}, and I want to see you|{1}ที่อยากเจอเธอ|re|2
[H] wa Owaranai|the {1} never ends|{1}ไม่มีวันจบ|uyr|2
[H] nante Iranai|I don't need any {1}|ไม่ต้องการ{1}|kd|4
[V] wa Kikanai|I won't listen to your {1}|ไม่ฟัง{1}อีกแล้ว|d|8
[V] nante Osoi|too late for {1}|{1}มันสายไปแล้ว|d|6
[V] wo Sutete|throw away the {1}|ทิ้ง{1}ไปซะ|dk|3
Mou Ichido [V] wo|one more time, that {1}|ขอ{1}อีกสักครั้ง|re|1
Sayonara, [SQH]|goodbye, {1}|ลาก่อนนะ {1}|fde|3
Arigatou, [SPT]|thank you, {1}|ขอบคุณนะ {1}|f|3
Zenryoku [H]!|full-power {1}!|{1}เต็มพลัง!|gyv|3
Nakanaide, [Q]|don't cry, {1}|อย่าร้องไห้นะ {1}|ec|2
[Q] no Itazura|the {1}'s prank|{1}จอมแกล้ง|cvm|3
[Q] wa Nemuranai|the {1} never sleeps|{1}ไม่หลับใหล|mnk|3
[Q] no Tameiki|the {1}'s sigh|เสียงถอนหายใจของ{1}|erm|2
[Q] Janai|I'm not a {1}|ฉันไม่ใช่{1}|kd|3
[Q] wa Yurusanai|the {1} does not forgive|{1}ไม่ให้อภัย|d|6
Tonari no [Q]|the {1} next door|{1}ข้างห้อง|cyv|2
[O] wo Nakushita [Q]|the {2} who lost the {1}|{2}ที่ทำ{1}หาย|me|2
[O] wo Dakishimete|holding the {1} tight|กอด{1}ไว้แน่น ๆ|erc|2
Koisuru [QO]|{1} in love|{1}ที่กำลังมีรัก|crv|4
Dakara [SO] ga Suki|that's why I love the {1}|เพราะแบบนี้ถึงชอบ{1}|bcys|2
Boku wa Mada [H] wo Shiranai|I still know nothing of {1}|ฉันยังไม่รู้จัก{1}|yr|2
[H] no Tsukurikata|how to make {1}|วิธีสร้าง{1}|cvru|2
[H] no Kakurenbo|{1} playing hide-and-seek|{1}เล่นซ่อนแอบ|cym|1
Moshimo [S] ga Kietara|if the {1} disappeared|ถ้า{1}หายไป|eu|2
Naze Boku wa [H] wo Eranda no ka?|why did I choose {1}?|ทำไมฉันถึงเลือก{1}|dek|2
Kimi ga Kureta [OH]|the {1} you gave me|{1}ที่เธอให้มา|rfe|3
Kanashimi wo [KF] ni Kaete|turning sorrow into {1}|เปลี่ยนความเศร้าเป็น{1}|eug|2
[H] to [H]|{1} and {2}|{1}กับ{2}|kdem|3
[O] no Mukougawa|beyond the {1}|อีกฟากของ{1}|um|1`.split('\n').map(l=>{const[t,en,th,g,w]=l.split('|');return{t,en,th,g,w:+w,l:'jp'}}).concat(`Koi no [E]|{1} of love|{1}แห่งรัก|rcv|4
Namida no [E]|{1} of tears|{1}แห่งน้ำตา|efh|3
Uso to [E]|lies and a {1}|คำโกหกกับ{1}|dk|3
Mayonaka no [E]|midnight {1}|{1}กลางดึก|nmjk|3
Natsu no [E]|summer {1}|{1}หน้าร้อน|sb|3
Fuyu no [E]|winter {1}|{1}หน้าหนาว|w|2
Houkago [E]|after-school {1}|{1}หลังเลิกเรียน|yv|3
[A] [E]|{1} {2}|{2}{1}|*|6
Saraba, [E]|farewell, {1}|ลาก่อน {1}|fkg|1
[H] [E]|{1} {2}|{2}{1}|gyrdu|3`.split('\n').map(l=>{const[t,en,th,g,w]=l.split('|');return{t,en,th,g,w:+w,l:'mx'}}),[{t:'[X] [E]',en:'{1} {2}',th:'{2}{1}',g:'*',w:6,l:'en'},{t:'[X] [E]!',en:'{1} {2}!',th:'{2}{1}!',g:'gvb',w:2,l:'en'},{t:'Dear My [E]',en:'dear my {1}',th:'ถึง{1}ของฉัน',g:'rfu',w:.4,l:'en'}]);
// whole titles that need no filling
const TG_F=`Zettai Yurusanai|I will never forgive you|ไม่มีวันให้อภัย|d
Hizamazuite mo Osoi|too late even on your knees|คุกเข่าก็สายไปแล้ว|d
Ai ga Sabiru Made|until love turns to rust|จนกว่ารักจะขึ้นสนิม|d
Tenshi wo Yameta Hi|the day I quit being an angel|วันที่เลิกเป็นนางฟ้า|dk
Yasashiku Nante Shinai|I won't be kind to you|จะไม่ใจดีด้วยอีกแล้ว|dk
Nidome no Uragiri|the second betrayal|การหักหลังครั้งที่สอง|d
Furimukanai Senaka|a back that never turns around|แผ่นหลังที่ไม่หันกลับ|dkf
Suki to Ienai Boku|I who cannot say "I like you"|ฉันที่บอกชอบไม่ได้|ry
Me ga Atta Shunkan|the moment our eyes met|วินาทีที่สบตากัน|rb
Tenohira no Ondo|the warmth of your palm|ไออุ่นจากฝ่ามือ|rew
Namae wo Yonde|call my name|เรียกชื่อฉันที|re
Tsumasakidachi no Koi|love on tiptoe|รักที่ต้องเขย่งเท้า|cr
Doki Doki ga Tomaranai|my heart won't stop pounding|หัวใจเต้นไม่หยุด|crv
Oyatsu no Jikan|snack time|เวลาของว่าง|cv
Shukudai wa Mata Ashita|homework can wait till tomorrow|การบ้านไว้พรุ่งนี้|yv
Migite wo Agete|raise your right hand|ยกมือขวาขึ้น|gv
Ippo Mae e|one step forward|ก้าวไปอีกหนึ่งก้าว|gu
Makeru Mon ka!|as if I'd lose!|ใครจะยอมแพ้!|g
Koe ga Kareru Made|until my voice gives out|จนกว่าเสียงจะแหบ|gf
Jibun Rashiku|being myself|เป็นตัวของตัวเอง|ku
Dare no Mono demo Nai|I belong to no one|ไม่ได้เป็นของใคร|kd
Mata Au Hi Made|until the day we meet again|จนกว่าจะพบกันใหม่|f
Tabidachi no Asa|the morning of departure|เช้าวันออกเดินทาง|fu
Senaka wo Oshite|give me a push|ช่วยผลักหลังฉันที|fu
Kagi no Nai Heya|the room without a key|ห้องที่ไม่มีกุญแจ|md
Kagami no Naka no Dareka|someone in the mirror|ใครบางคนในกระจก|m
Shizuka na Yoru no Hashi|the edge of a quiet night|สุดปลายคืนอันเงียบงัน|mne
Kasa wa Hitotsu|only one umbrella|มีร่มแค่คันเดียว|hr
Ame no Hi wa Kirai Janai|I don't dislike rainy days|วันฝนตกก็ไม่ได้แย่|he
Suna ni Kaita Namae|a name written in the sand|ชื่อที่เขียนบนทราย|sre
Hiyake no Ato|sunburn marks|รอยแดดหน้าร้อน|sy
Shiroi Iki|white breath|ลมหายใจสีขาว|we
Kotatsu kara Denai|I won't leave the kotatsu|ไม่ออกจากโต๊ะอุ่นขา|wcv
Hajimari no Kisetsu|the season of beginnings|ฤดูแห่งการเริ่มต้น|pu
Sekai de Ichiban Nagai Kaerimichi|the longest way home in the world|ทางกลับบ้านที่ยาวที่สุดในโลก|yr
Tomodachi Ijou, Koibito Miman|more than friends, less than lovers|มากกว่าเพื่อน แต่ไม่ใช่แฟน|yre
Yume no Tsuzuki wo|the rest of the dream|ขอฝันต่ออีกหน่อย|u
Todoke, Kono Koe|reach them, this voice|ส่งเสียงนี้ไปให้ถึง|ug
Omikuji wa Daikichi|the fortune slip says great luck|เซียมซีบอกว่าโชคดีมาก|tvb`.split('\n').map(l=>{const[t,en,th,g]=l.split('|');return{t,en,th,g}});
// real songs whose names these patterns could make
const TG_REAL=new Set(`heavy rotation|koisuru fortune cookie|aitakatta|ponytail to shushu|flying get|kaze wa fuiteiru|manatsu no sounds good|gingham check|beginner|oogoe diamond|namida surprise|iiwake maybe|river|sakura no shiori|sakura no ki ni narou|juunen sakura|kimi no melody|kokoro no placard|kibouteki refrain|tsubasa wa iranai|high tension|boku no taiyou|yuuhi wo miteiru ka|romance irane|shonichi|tenshi no shippo|hikoukigumo|sakura no hanabiratachi|first rabbit|eien pressure|sayonara crawl|sakura|koi|lemon|zange|himawari|hanabi|kiseki|konayuki|crystal magic|hatsukoi|seishun|yakusoku|kimi to hoshizora|koi no signal|natsu no fever|tsumi to batsu|secret base|kuroneko|glass no kutsu|ai|yume|sakura saku|mikazuki|sayonara|arigatou|dear my friend|koi no melody|uso to camera`.split('|'));
const TG_ST={cute:'ccv',bright:'bbu',youthful:'yyb',romantic:'rr',emotional:'ee',energetic:'gg',mysterious:'mmn',cool:'kkj',dramatic:'ddk',farewell:'fff',dream:'uu',summer:'sssb',winter:'wwwr'},TG_STN={cute:['Cute','น่ารัก'],bright:['Bright','สดใส'],youthful:['Youth','วัยเรียน'],romantic:['Romantic','รัก'],emotional:['Bittersweet','เศร้าซึ้ง'],energetic:['Energetic','พลังแรง'],mysterious:['Mysterious','ลึกลับ'],cool:['Cool','เท่'],dramatic:['Betrayal and drama','ดราม่า หักหลัง'],farewell:['Farewell','อำลา'],dream:['Dreams','ความฝัน'],summer:['Summer','หน้าร้อน'],winter:['Winter','หน้าหนาว']};
const TG_CF={energy:'gg',cool:'kk',emotional:'ee',fantasy:'mu',cute:'cc',dark:'dm',pure:'pry',romance:'rr',elegant:'mrk',life:'uy',retro:'yev',future:'jjk',sexy:'kn',season:''},TG_LF={love:'rrr',heart:'eee',life:'uuy',dream:'uuu',season:'',story:'mm',friend:'yyu',self:'kku',fun:'cvv',youth:'yyy',farewell:'fff'};
const TG_KW=[[/betray|unforgiv|no confession|revenge|cruel|broken trust|liar/i,'ddddddk'],[/break.?up|heartbreak|tears|lonel|regret|sorrow|melanchol/i,'eee'],[/summer|beach|\bsea|ocean|tropic|marine|swim/i,'sss'],[/winter|snow|christmas|coldest/i,'www'],[/spring|cherry|sakura/i,'ppp'],[/autumn/i,'aaa'],[/\bnight|star|moon|midnight|galax|space/i,'nn'],[/\brain/i,'hhh'],[/graduat|goodbye|farewell/i,'fff'],[/cyber|neon|futur|robot|digital|game/i,'jj'],[/matsuri|festival|kimono|japanese trad/i,'ttt'],[/school|classm|youth/i,'yy'],[/first love|crush/i,'ry'],[/dream|hope|wish/i,'uu'],[/jealous|cat\b|kitten|rabbit/i,'cv'],[/witch|ghost|horror|gothic|vampire|mirror/i,'mmd']];
const TG_OPP={d:'cbpsvy',c:'d',b:'d',s:'wap',w:'spa',p:'swa',a:'swp',k:'',e:'v',v:'e'};
// {mood: weight} of a song, or null
function tgCtx(o){if(!o)return null;const X={},add=s=>[...s].forEach(c=>X[c]=(X[c]||0)+1),txt=[o.concept,o.lyT,muDesc('c',o.concept),muDesc('l',o.lyT)].join(' ');add(TG_CF[(MUI.c[o.concept]||{}).f]||'');add(TG_LF[(MUI.l[o.lyT]||{}).f]||'');TG_KW.forEach(([r,s])=>{if(r.test(txt))add(s)});const f=(MUI.g[o.genre]||{}).f;if(f=='rock')add('g');if(f=='ballad')add('e');if(f=='elec')add('j');
 if(X.d>3)['c','b','r'].forEach(k=>delete X[k]);return Object.keys(X).length?X:null}
const tgFit=(g,X)=>{if(!X)return 1;let w=g.includes('*')?.8:.05;for(const c of g)w+=X[c]||0;const top=Object.entries(X).filter(([,n])=>n>=2).map(x=>x[0]);for(const c of g)if(top.some(t=>(TG_OPP[t]||'').includes(c)&&!X[c]))w*=.03;return w};
const tgClash=(a,b)=>[...a].some(c=>(TG_OPP[c]||'').split('').some(z=>b.includes(z)&&!a.includes(z)&&!b.includes(c)));
const tgPick=(L,f)=>{let t=0;const W=L.map(x=>{const w=Math.max(0,f(x));t+=w;return w});if(!(t>0))return null;let r=Math.random()*t;for(let i=0;i<L.length;i++){r-=W[i];if(r<0)return L[i]}return L[L.length-1]};
const tgNorm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9฀-๿ ]/g,'').replace(/\s+/g,' ').trim(),TG_LAST=[];
function tgTry(X,lang){const L=[...TG_P.filter(p=>p.l==lang)];if(lang=='jp'&&Math.random()<.16){const F=tgPick(TG_F,x=>Math.pow(tgFit(x.g,X),1.5));if(F&&(!X||tgFit(F.g,X)>1))return{...F}}
 const P=tgPick(L,p=>p.w*(p.g=='*'?1:tgFit(p.g,X)));if(!P)return null;const sl=[...P.t.matchAll(/\[(\w+)\]/g)].map(m=>m[1]),W=[];
 for(let i=sl.length-1;i>=0;i--){const k=sl[i],nx=W[i+1],ok=x=>!nx||!tgClash(x.g,nx.g)&&x.t.slice(0,4)!=nx.t.slice(0,4)&&!nx.t.includes(x.t.split(' ')[0]);
  W[i]=k=='A'?tgPick(TG_A.filter(a=>[...nx.c].some(c=>a.k.includes(c))&&ok(a)),a=>tgFit(a.g,X)*(X?1:[...a.g].some(c=>nx.g.includes(c))?1:.12)):k=='X'?tgPick(TG_E.filter(ok),a=>tgFit(a.g,X)*(X||!nx?1:[...a.g].some(c=>nx.g.includes(c))?1:.1)):tgPick(TG_W.filter(w=>[...w.c].some(c=>k.includes(c))&&ok(w)),w=>tgFit(w.g,X)*(X||!nx||[...w.g].some(c=>nx.g.includes(c))?1:.15));
  if(!W[i])return null}
 let n=0;const t=P.t.replace(/\[\w+\]/g,()=>W[n++].t),g=k=>P[k].replace(/\{(\d)\}/g,(_,i)=>W[i-1][k]);if(/( no\b.*){3}/i.test(t))return null;return{t,en:g('en'),th:g('th')}}
function tgMake(style,lang,o){const st=TG_ST[style];let X=style=='song'||!st?tgCtx(o):null;if(st){X={};[...st].forEach(c=>X[c]=(X[c]||0)+1.500)}else if(!X&&style!='song'){X={};[...TG_ST[pick(Object.keys(TG_ST))]].forEach(c=>X[c]=(X[c]||0)+1.500)}
 const used=new Set(TG_LAST);try{Object.values(S.songs||{}).forEach(x=>{if(x!==o)used.add(tgNorm(x.title))})}catch(e){}let r=null;
 for(let i=0;i<60;i++){const l=['jp','mx','en'].includes(lang)?lang:Math.random()<.68?'jp':Math.random()<.68?'mx':'en',c=tgTry(X,l);if(!c)continue;r=c;const k=tgNorm(c.t);if(!used.has(k)&&!TG_REAL.has(k)&&c.t.length<=52)break;r=null}
 r=r||{t:'Yume no Tsuzuki wo',en:'the rest of the dream',th:'ขอฝันต่ออีกหน่อย'};TG_LAST.push(tgNorm(r.t));if(TG_LAST.length>80)TG_LAST.shift();r.en=r.en[0].toUpperCase()+r.en.slice(1);return r}
genTitle=function(style,lang,o){return tgMake(style,lang,o).t};

// ---- the generator window: six titles with their meaning --------------------------------------------------------------------
const TG_T=(en,th)=>UIP.lang=='th'?th:en,tgSix=(M,o)=>{const L=[],K=new Set();for(let i=0;i<24&&L.length<6;i++){const c=tgMake(M.style,M.lang,o);if(!K.has(c.t)){K.add(c.t);L.push(c)}}return L};
openTt=function(id){if(lockedSong(id))return toast('Production is already confirmed.','err');const M=ui.mod={t:'tt',id,style:'song',lang:'any',i:0};M.L=tgSix(M,S.songs[id]);M.cand=M.L[0].t;render()};
ttGen=function(){const M=ui.mod;M.L=tgSix(M,S.songs[M.id]);M.i=0;M.cand=M.L[0].t;render()};
function tgSel(i){const M=ui.mod;if(M&&M.L[i]){M.i=i;M.cand=M.L[i].t;render()}}
const tgSels=(M,fn)=>{const op=(a,v)=>a.map(([k,n])=>`<option value="${k}" ${k==v?'selected':''}>${esc(n)}</option>`).join('');return`<div class="row"><label class="st">${TG_T('Mood','อารมณ์')} <select onchange="${fn}('style',this.value)">${op([['song',TG_T('From the song','ตามเพลงนี้')],['any',TG_T('Any','สุ่มทุกแบบ')],...Object.entries(TG_STN).map(([k,n])=>[k,TG_T(n[0],n[1])])],M.style)}</select></label><label class="st">${TG_T('Words','ภาษา')} <select onchange="${fn}('lang',this.value)">${op([['any',TG_T('Any','ทุกแบบ')],['jp',TG_T('Japanese (romaji)','ญี่ปุ่น (โรมันจิ)')],['mx',TG_T('Japanese + English','ญี่ปุ่นผสมอังกฤษ')],['en',TG_T('English','อังกฤษ')]],M.lang)}</select></label></div>`};
const tgSet=(k,v)=>{ui.mod[k]=v;ttGen()};
const tgList=(L,i,fn)=>`<div class="tgl" role="radiogroup">${L.map((c,k)=>`<button type="button" role="radio" aria-checked="${k==i}" class="${k==i?'on':''}" onclick="${fn}(${k})"><b lang="ja-Latn">${esc(c.t)}</b><small>${esc(TG_T(c.en,c.th))}</small></button>`).join('')}</div>`;
ttHtml=function(M){const o=S.songs[M.id];if(!M.L)M.L=tgSix(M,o);return`<div data-notr><h2 class="ht">${TG_T('Song title generator','สุ่มชื่อเพลง')}</h2><p class="st">${esc([o.genre,typeof tr=='function'&&UIP.lang=='th'?tr(o.concept):o.concept,typeof tr=='function'&&UIP.lang=='th'?tr(o.lyT):o.lyT].filter(Boolean).join(' · '))}</p>${tgSels(M,'tgSet')}${tgList(M.L,M.i,'tgSel')}<p class="st">${TG_T('Current title','ชื่อตอนนี้')}: ${esc(o.title)}</p><div class="row"><button class="b p" onclick="ttUse()">${TG_T('Use this title','ใช้ชื่อนี้')}</button><button class="b" onclick="ttGen()">${TG_T('Six new titles','สุ่มใหม่')}</button><button class="b" onclick="ui.mod=null;render()">${TG_T('Keep the current title','ใช้ชื่อเดิม')}</button></div></div>`};
// new theater song: six titles from the chosen Genre, Concept and Lyrics
function tgThGo(){const e=ui.thsn2;if(!e)return;e.tt=tgSix({style:'song',lang:'any'},{genre:e.genre,concept:e.concept,lyT:e.ly});tgThSel(0)}
function tgThSel(i){const e=ui.thsn2;if(!e||!e.tt)return;e.tti=i;e.title=e.tt[i].t;ui.mod.h=thSongNewHtml2();render()}
{const f=thSongNewHtml2;thSongNewHtml2=function(){let h=f.apply(this,arguments);const e=ui.thsn2;if(!e)return h;h=h.replace(/onclick="ui\.thsn2\.title=genTitle\('any','any'\);ui\.mod\.h=thSongNewHtml2\(\);render\(\)"/,'onclick="tgThGo()"');if(e.tt){const i=h.indexOf('<div class="row"><button class="b p" onclick="thSongMake2()"');if(i>0)h=h.slice(0,i)+`<div data-notr>${tgList(e.tt,e.title==e.tt[e.tti].t?e.tti:-1,'tgThSel')}</div>`+h.slice(i)}return h}}

// ---- titles of rival groups written in kana by the first generator --------------------------------------------------------
const TG_KW2={'ガール':'Girl','ガンバレ':'Ganbare','パワー':'Power','ダッシュ':'Dash','ネオン':'Neon','クール':'Cool','ヒーロー':'Hero'};
const TG_KN=(()=>{const M={},r=(k,s)=>s.split(' ').forEach((x,i)=>M[[...k][i]]=x);r('あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん','a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa wo n');r('がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ','ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po');return M})();
const TG_KANA=/[\u3040-\u30ff]/;
function tgRoma(s){let t=String(s);const kata=x=>x.replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)),one=w=>{w=kata(w);let o='';for(let i=0;i<w.length;i++){const c=w[i],n=w[i+1];if(c=='っ'){const a=TG_KN[n]||'';o+=a.startsWith('ch')?'t':a[0]||'';continue}if(n&&'ゃゅょ'.includes(n)){const b=TG_KN[c]||'',v={'ゃ':'a','ゅ':'u','ょ':'o'}[n];o+=/^(sh|ch|j)/.test(b)?b.replace(/i$/,'')+v:b.replace(/i$/,'y')+v;i++;continue}if(c=='ー'){o+=o.slice(-1);continue}o+=TG_KN[c]!=null?TG_KN[c]:c}return o[0]?o[0].toUpperCase()+o.slice(1):o};
 const V=[...'きらきら ふわふわ ドキドキ ぎゅっと ないしょ キラリ ひまわり はれ ワクワク そら せいしゅん なつ がっこう じてんしゃ あおい こい ひみつ やくそく てがみ すき なみだ さよなら きおく そつぎょう あめ ガンバレ ぜんりょく パワー ダッシュ ゆうき まよなか かげ つき まぼろし ネオン クール ひかり ヒーロー れいせい えいえん うんめい あらし ごうか しょうり ガール うた'.split(' ')].sort((a,b)=>b.length-a.length);
 t=t.replace(/ねぇ、/g,'Nee, ').replace(/・/g,' ');const hold=[];V.forEach(w=>{t=t.split(w).join('\u0001'+(hold.push(TG_KW2[w]||one(w))-1)+'\u0002')});t=t.replace(/してる/g,' Shiteru').replace(/の/g,' no ').replace(/と/g,' to ').replace(/[\u3040-\u30ff]+/g,m=>one(m));return t.replace(/\u0001(\d+)\u0002/g,(_,i)=>' '+hold[i]+' ').replace(/\s+/g,' ').trim()}
{const f=migrate;migrate=function(){const r=f.apply(this,arguments);try{const I=S&&S.ind;if(I&&I.R)Object.values(I.R).forEach(x=>{if(x&&(I.A[x.aid]||{}).cat!='player'&&TG_KANA.test(x.t))x.t=tgRoma(x.t)})}catch(e){console.error(e)}return r}}
