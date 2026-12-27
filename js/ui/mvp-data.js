// =====================================================================================
//  MV Production Department — reference data: countries, cities, filming locations
// -------------------------------------------------------------------------------------
//  Everything here is a REFERENCE VALUE for the game (typical price levels and rounded exchange-rate assumptions), never a
//  quotation. mvp-cost.js turns it into one production estimate. To add a destination: draw the scene with MVX.add({…ctryN,
//  city}), add its city to MVP_CITY and one row to MVP_LOC — costs, permits, library, cards and trips work automatically.
//  MVP_CTRY: rate = yen per unit · fare = economy return ticket from Tokyo (yen, normal season) · fl = flights per day (0–1
//    availability) · crew / coord = local crew member / local production company per day (local money) · meal = per person and
//    day · van = one vehicle per day · vat = local taxes on services · peak = busy months · ins = insurance factor
//  MVP_CITY: [country, lat, lng, hotel per night (local money, twin share), access 0 easy – 3 remote]
//  MVP_LOC: [rental/day, permit/day (local money), difficulty 1–5, popularity 1–3, best seasons (p u a w), genres that suit it,
//    permit type, filming hours, crew limit, flags, English description, Thai name, Thai description, alternatives]
// =====================================================================================
const MVP_T=(en,th)=>(typeof UIP!='undefined'&&UIP.lang=='th')?th:en;
const MVP_CTRY={
 JP:{n:'Japan',th:'ญี่ปุ่น',cur:'JPY',rate:1,fare:0,fl:1,crew:18000,coord:40000,meal:2600,van:28000,vat:.1,peak:[3,4,5,8,11],ins:1},
 KR:{n:'South Korea',th:'เกาหลีใต้',cur:'KRW',rate:.108,fare:42000,fl:1,crew:240000,coord:900000,meal:38000,van:260000,vat:.1,peak:[4,5,10],ins:1},
 TH:{n:'Thailand',th:'ไทย',cur:'THB',rate:4.9,fare:68000,fl:.9,crew:2600,coord:22000,meal:700,van:2800,vat:.07,peak:[11,12,1,2,4],ins:1},
 TW:{n:'Taiwan',th:'ไต้หวัน',cur:'TWD',rate:5,fare:46000,fl:1,crew:3800,coord:20000,meal:850,van:5200,vat:.05,peak:[1,2,10],ins:1},
 HK:{n:'Hong Kong',th:'ฮ่องกง',cur:'HKD',rate:20.7,fare:52000,fl:1,crew:1500,coord:8500,meal:330,van:2200,vat:0,peak:[1,2,10,12],ins:1},
 SG:{n:'Singapore',th:'สิงคโปร์',cur:'SGD',rate:125,fare:72000,fl:.9,crew:290,coord:1500,meal:60,van:380,vat:.09,peak:[6,9,12],ins:1},
 CN:{n:'China',th:'จีน',cur:'CNY',rate:22.5,fare:55000,fl:.9,crew:850,coord:6000,meal:180,van:1100,vat:.06,peak:[2,5,10],ins:1.1},
 FR:{n:'France',th:'ฝรั่งเศส',cur:'EUR',rate:173,fare:165000,fl:.6,crew:290,coord:1500,meal:62,van:240,vat:.2,peak:[6,7,8,12],ins:1.2},
 IT:{n:'Italy',th:'อิตาลี',cur:'EUR',rate:173,fare:168000,fl:.5,crew:260,coord:1350,meal:56,van:230,vat:.22,peak:[5,6,7,8],ins:1.2},
 GB:{n:'United Kingdom',th:'สหราชอาณาจักร',cur:'GBP',rate:205,fare:172000,fl:.6,crew:280,coord:1400,meal:55,van:210,vat:.2,peak:[6,7,8,12],ins:1.2},
 US:{n:'United States',th:'สหรัฐอเมริกา',cur:'USD',rate:162,fare:158000,fl:.8,crew:420,coord:2200,meal:75,van:290,vat:.08,peak:[6,7,8,12],ins:1.35},
 AU:{n:'Australia',th:'ออสเตรเลีย',cur:'AUD',rate:105,fare:128000,fl:.6,crew:560,coord:2600,meal:95,van:330,vat:.1,peak:[12,1,2],ins:1.2,south:1},
 CH:{n:'Switzerland',th:'สวิตเซอร์แลนด์',cur:'CHF',rate:190,fare:182000,fl:.4,crew:430,coord:2100,meal:88,van:330,vat:.081,peak:[2,7,8,12],ins:1.25},
 ID:{n:'Indonesia',th:'อินโดนีเซีย',cur:'IDR',rate:.0098,fare:82000,fl:.6,crew:900000,coord:8000000,meal:260000,van:950000,vat:.11,peak:[7,8,12],ins:1.1}};
const MVP_CID={};Object.entries(MVP_CTRY).forEach(([k,c])=>MVP_CID[c.n]=k);
const MVP_CITY={Tokyo:['JP',35.68,139.76,13000,0],Saitama:['JP',35.86,139.65,9000,0],Yokohama:['JP',35.44,139.64,12000,0],Kamakura:['JP',35.32,139.55,13000,0],Kanagawa:['JP',35.32,139.48,12000,0],Chiba:['JP',35.63,139.88,11000,0],Hakone:['JP',35.23,139.11,18000,1],Nikko:['JP',36.75,139.6,14000,1],Kawaguchi:['JP',35.5,138.76,15000,1],Izu:['JP',34.9,139.1,15000,1],Okutama:['JP',35.8,139.1,10000,1],Hitachi:['JP',36.4,140.59,9000,1],Yamanashi:['JP',35.9,138.44,12000,1],Shizuoka:['JP',35.4,138.57,10000,1],Karuizawa:['JP',36.34,138.63,17000,1],Nagano:['JP',36.7,137.86,13000,2],Niigata:['JP',37.9,139.02,9500,1],Kanazawa:['JP',36.56,136.65,12000,1],Fukui:['JP',36.24,136.13,10000,2],Gifu:['JP',36.26,136.9,14000,3],Kyoto:['JP',35.01,135.77,17000,0],Osaka:['JP',34.69,135.5,13000,0],Nara:['JP',34.69,135.8,13000,0],Kobe:['JP',34.69,135.19,12000,0],Himeji:['JP',34.82,134.69,9500,1],Hiroshima:['JP',34.3,132.32,13000,2],Yamaguchi:['JP',34.17,132.18,9500,2],Tokushima:['JP',34.07,134.55,9500,1],Aomori:['JP',40.82,140.74,10500,1],Akita:['JP',39.31,140.55,9500,2],Hokkaido:['JP',43.06,141.35,12000,1],Okinawa:['JP',26.21,127.68,16000,1],
 Seoul:['KR',37.57,126.98,105000,0],Busan:['KR',35.18,129.08,92000,0],Jeju:['KR',33.45,126.57,98000,1],
 Bangkok:['TH',13.75,100.5,1500,0],'Chiang Mai':['TH',18.79,98.98,1200,1],Phuket:['TH',7.88,98.39,2100,1],'Phi Phi':['TH',7.74,98.77,2600,3],Krabi:['TH',8.06,98.92,1900,2],'Mae Hong Son':['TH',19.3,97.97,1000,3],Ratchaburi:['TH',13.52,99.96,1100,1],
 Taipei:['TW',25.04,121.56,2700,0],Jiufen:['TW',25.11,121.84,2300,1],Shifen:['TW',25.04,121.78,2300,1],Pingxi:['TW',25.03,121.74,2300,1],Nantou:['TW',23.86,120.91,2900,2],Alishan:['TW',23.51,120.8,3000,3],Kaohsiung:['TW',22.68,120.29,2000,0],Taichung:['TW',24.15,120.67,2100,0],
 'Hong Kong':['HK',22.28,114.17,850,0],Lantau:['HK',22.25,113.86,780,1],Singapore:['SG',1.29,103.85,175,0],
 Shanghai:['CN',31.23,121.48,480,0],Beijing:['CN',39.9,116.4,460,0],Suzhou:['CN',31.3,120.6,380,0],Zhangjiajie:['CN',29.33,110.45,360,2],Chengdu:['CN',30.66,104.07,340,0],Guizhou:['CN',26.49,108.6,300,3],
 Paris:['FR',48.86,2.35,155,0],Versailles:['FR',48.8,2.12,135,0],Provence:['FR',43.94,5.14,125,2],'Èze':['FR',43.73,7.36,170,1],Nice:['FR',43.7,7.27,140,0],
 Rome:['IT',41.9,12.5,140,0],Venice:['IT',45.44,12.33,170,1],Florence:['IT',43.77,11.25,140,0],Positano:['IT',40.63,14.48,215,2],"Val d'Orcia":['IT',43.07,11.6,125,2],
 London:['GB',51.5,-.12,150,0],Oxford:['GB',51.75,-1.26,120,0],Edinburgh:['GB',55.95,-3.19,125,0],Glencoe:['GB',56.67,-5.1,110,3],
 'New York':['US',40.71,-74,260,0],'Los Angeles':['US',34.05,-118.24,205,0],'San Francisco':['US',37.77,-122.42,215,0],'Las Vegas':['US',36.17,-115.14,150,0],Arizona:['US',36.05,-112.14,210,3],Honolulu:['US',21.31,-157.86,265,1],
 Sydney:['AU',-33.87,151.21,230,0],Melbourne:['AU',-37.81,144.96,200,0],Victoria:['AU',-38.66,143.1,185,2],'Gold Coast':['AU',-28.02,153.4,205,0],Uluru:['AU',-25.34,131.03,330,3],
 Lauterbrunnen:['CH',46.59,7.91,165,1],Interlaken:['CH',46.69,7.86,160,0],Grindelwald:['CH',46.62,8.04,185,1],Zermatt:['CH',46.02,7.75,210,2],Lucerne:['CH',47.05,8.31,165,0],Montreux:['CH',46.41,6.93,165,0],Bali:['ID',-8.65,115.14,900000,1]};
// permit types: [English, Thai, preparation days, handling cost factor]
const MVP_PERMIT={none:['No special permit','ไม่ต้องขออนุญาตพิเศษ',0,0],studio:['Studio booking','จองสตูดิโอ',0,0],street:['Road / street use permit','ใบอนุญาตใช้ถนนและทางเท้า',5,.5],park:['Park filming permit','ใบอนุญาตถ่ายทำในสวนสาธารณะ',5,.5],beach:['Coast / beach permit','ใบอนุญาตถ่ายทำริมชายฝั่ง',5,.5],private:['Private venue rental contract','สัญญาเช่าสถานที่เอกชน',3,.3],transport:['Railway / transport authority permit','ใบอนุญาตจากหน่วยงานรถไฟและขนส่ง',10,1],religious:['Temple / shrine consent','หนังสือยินยอมจากวัดหรือศาลเจ้า',10,1],heritage:['Heritage site permit','ใบอนุญาตถ่ายทำในโบราณสถาน',14,1.5],landmark:['Landmark owner authorisation','หนังสืออนุญาตจากเจ้าของแลนด์มาร์ก',12,1.3],nature:['National park filming permit','ใบอนุญาตถ่ายทำในอุทยานแห่งชาติ',12,1.2],native:['Traditional Owners / national park permit','ใบอนุญาตจากอุทยานและชุมชนเจ้าของพื้นที่ดั้งเดิม',20,2]};
// flags: g heritage guard · i extra insurance · p local partner required · b boats · t special transport · q crowd control · s private closure only (after hours) · f<n> festival month · x commercial filming not accepted
const MVP_FLAG={g:['A heritage supervisor must be on site','ต้องมีเจ้าหน้าที่ดูแลโบราณสถานประจำกอง'],i:['Additional insurance required','ต้องทำประกันเพิ่ม'],p:['A registered local production partner is required','ต้องทำงานผ่านบริษัทโปรดักชันท้องถิ่นที่จดทะเบียน'],b:['Boats needed for people and equipment','ต้องใช้เรือขนทีมงานและอุปกรณ์'],t:['Special transport (mountain railway / 4WD)','ต้องใช้พาหนะพิเศษ (รถไฟภูเขา / รถขับเคลื่อนสี่ล้อ)'],q:['Crowd control staff required','ต้องมีเจ้าหน้าที่จัดระเบียบฝูงชน'],s:['Early-morning or after-hours filming only','ถ่ายได้เฉพาะเช้าตรู่หรือหลังปิดทำการ'],x:['Commercial music videos are not accepted here','ที่นี่ไม่รับถ่าย MV เชิงพาณิชย์']};
const MVP_LOC={
jp_harajuku:[90000,15000,3,3,'pa','cmy fri sli mus','street',5,20,'q','Narrow youth-fashion street with pop signs, crepe stands and layered shopfronts.','ถนนแฟชั่นฮาราจูกุ','ถนนวัยรุ่นแคบ ๆ เต็มไปด้วยป้ายสีสดใส ร้านเครป และร้านเสื้อผ้า'],
jp_akiba:[100000,18000,3,3,'puaw','cmy sci mus sch','street',5,20,'q','Electric Town: stacked neon billboards, game centres and idol theaters.','ย่านไฟฟ้าอากิฮาบาระ','ตึกป้ายไฟซ้อนกัน เกมเซ็นเตอร์ และเธียเตอร์ไอดอล'],
jp_asakusa:[110000,30000,4,3,'pw','his nos sli','religious',4,18,'qs','Temple approach with a great lantern gate, souvenir stalls and a five-storey pagoda.','ทางเข้าวัดอาซากุสะ','ประตูโคมใหญ่ แผงขายของที่ระลึก และเจดีย์ห้าชั้น'],
jp_shinjuku:[120000,20000,3,3,'puaw','dra psy ins sci','street',6,25,'q','Skyscraper canyon with glass towers, footbridges and wide avenues.','ย่านตึกระฟ้าชินจูกุ','หุบเขาตึกกระจก สะพานลอย และถนนกว้าง'],
jp_gion:[130000,40000,5,3,'pa','his rom nos mys','street',3,14,'sq','Latticed wooden machiya fronts and stone paving. Filmed on a rented public street set: private lanes are never used.','ตรอกมาจิยะเกียวโต','บ้านไม้มาจิยะระแนงและทางหิน ถ่ายบนถนนสาธารณะที่เช่าไว้ ไม่ใช้ตรอกส่วนบุคคล'],
jp_arashi:[90000,25000,3,3,'pa','rom nos his emo','park',6,20,'q','Long wooden bridge over a wide river below forested hills.','สะพานอาราชิยามะ','สะพานไม้ยาวข้ามแม่น้ำกว้าง หน้าภูเขาป่าไม้'],
jp_osaka:[140000,25000,4,3,'puaw','cmy fri mus','street',5,22,'q','Canal promenade under giant illuminated signs and moving billboards.','คลองโดทงโบริ','ทางเดินริมคลองใต้ป้ายไฟยักษ์'],
jp_osakacastle:[120000,30000,3,2,'pa','his adv ins','heritage',7,30,'g','White-and-gold keep above massive stone walls and a wide moat.','คูเมืองปราสาทโอซาก้า','หอปราสาทขาวทองบนกำแพงหินใหญ่และคูน้ำกว้าง'],
jp_otaru:[70000,15000,2,2,'wu','nos rom emo','street',7,25,'','Stone warehouses and gas lamps along a quiet northern canal.','คลองโอตารุ','โกดังหินและตะเกียงแก๊สริมคลองเมืองเหนือ'],
jp_biei:[80000,15000,2,2,'ua','ins sli dre fri','private',8,30,'','Patchwork farmland rolling to the mountains with a single tree on the ridge.','เนินเขาบิเอ','ไร่นาหลากสีบนเนินทอดยาวถึงภูเขา มีต้นไม้เดี่ยวบนสันเขา'],
jp_okibeach:[90000,20000,2,3,'pu','rom fri adv','beach',8,35,'i','Coral sand, clear shallows and a rock arch in deep blue sea.','ชายหาดปะการังโอกินาว่า','ทรายปะการัง น้ำตื้นใส และซุ้มหินกลางทะเลสีคราม'],
jp_ryukyu:[80000,20000,3,2,'pua','sli his nos','private',6,18,'b','Red-tiled island houses, coral walls, lion guardians and hibiscus.','หมู่บ้านหลังคาแดงริวกิว','บ้านเกาะหลังคากระเบื้องแดง กำแพงหินปะการัง และสิงโตชีซ่า'],
jp_minato:[110000,20000,2,3,'puaw','rom ins mus','street',8,35,'','Harbour skyline with a great wheel, landmark tower and brick warehouses.','อ่าวโยโกฮาม่า','เส้นขอบฟ้าท่าเรือ ชิงช้าสวรรค์ใหญ่ และโกดังอิฐแดง'],
jp_chinatown:[90000,15000,3,2,'wa','adv cmy mys','street',5,20,'q','Ornate gate, golden signs and steaming food stalls.','ประตูไชน่าทาวน์โยโกฮาม่า','ซุ้มประตูลายวิจิตร ป้ายทอง และร้านอาหารควันฉุย'],
jp_naradeer:[70000,20000,2,2,'pa','sli dre fri','park',7,22,'','Old cedars and lawns where deer walk freely between stone lanterns.','สวนกวางนารา','สนซีดาร์เก่าแก่และสนามหญ้าที่กวางเดินอิสระระหว่างโคมหิน'],
jp_narahall:[160000,60000,5,2,'pa','his emo psy','religious',3,14,'gsi','Vast wooden hall and gravel court of an ancient temple.','ลานวิหารใหญ่นารา','วิหารไม้ขนาดมหึมาและลานกรวดของวัดโบราณ'],
jp_gassho:[90000,25000,4,2,'wa','nos dra slI emo','heritage',6,20,'gt','Steep thatched farmhouses in a mountain valley, deep in snow in winter.','หมู่บ้านหลังคามุงจากชิราคาวาโกะ','บ้านนาหลังคามุงจากทรงชันในหุบเขา หน้าหนาวหิมะลึก'],
jp_kanazawa:[80000,20000,3,2,'wa','his mys dra','heritage',6,20,'g','Earthen walls, stone gutters and gatehouses of an old samurai quarter.','ตรอกซามูไรคานาซาวะ','กำแพงดิน รางน้ำหิน และประตูเรือนย่านซามูไร'],
jp_miyajima:[150000,60000,5,3,'pa','his fan dre emo','religious',3,16,'gbi','Vermilion gate standing in the tide before a forested sacred island. Filmed from the public shore.','โทริอิกลางทะเลมิยาจิมะ','เสาโทริอิสีชาดกลางน้ำหน้าเกาะศักดิ์สิทธิ์ ถ่ายจากชายฝั่งสาธารณะ'],
jp_nebuta:[180000,30000,4,3,'u','his mus adv','street',4,30,'qf8','Glowing giant warrior floats, drums and dancers on a summer night.','ขบวนแห่โคมยักษ์เนบูตะ','ขบวนโคมนักรบยักษ์เรืองแสง กลอง และนักเต้นในคืนฤดูร้อน'],
jp_awa:[120000,25000,3,2,'u','mus fri cmy','street',5,40,'qf8','Bon dance rows with straw hats, lanterns and wooden stands.','ลานรำบงฤดูร้อน','แถวรำบงสวมหมวกฟาง โคมไฟ และอัฒจันทร์ไม้'],
jp_snowlight:[80000,15000,3,2,'w','emo rom mag','street',5,25,'qf2','Snow huts and hundreds of candle-lit snow lanterns.','เทศกาลโคมหิมะ','กระท่อมหิมะและโคมหิมะจุดเทียนนับร้อย'],
kr_seoul:[900000,400000,2,2,'pa','sli rom ins','street',7,30,'','Restored city stream between glass offices, stepping stones and willows.','ทางเดินริมธารชองกเยชอน','ลำธารกลางเมืองระหว่างตึกกระจก หินก้าว และต้นหลิว'],
kr_gyeong:[2500000,1000000,5,3,'pa','his dra rom','heritage',4,12,'gs','Joseon palace gate, wide granite court and painted eaves below the mountain.','ลานพระราชวังคยองบกกุง','ประตูวังโชซอน ลานหินแกรนิตกว้าง และชายคาลายสีหน้าภูเขา'],
kr_bukchon:[1500000,500000,4,3,'pw','his nos sli','street',4,12,'qs','Tiled hanok roofs stepping down a lane towards the city. Quiet hours protect residents.','เนินบ้านฮันอกบุกชอน','หลังคาฮันอกลดหลั่นตามเนินสู่เมือง มีเวลาเงียบเพื่อผู้อยู่อาศัย'],
kr_ntower:[2000000,600000,3,3,'paw','rom dra ins','landmark',6,20,'','Hilltop tower lookout with love locks over the whole city.','จุดชมวิวเอ็นโซลทาวเวอร์','จุดชมวิวบนเนินพร้อมกุญแจคู่รัก มองเห็นทั้งเมือง'],
kr_hongdae:[900000,300000,3,3,'pua','mus fri cmy','street',5,25,'q','Busking square, murals, cafés and club signs.','ย่านดนตรีฮงแด','ลานดนตรีเปิดหมวก ภาพผนัง คาเฟ่ และป้ายคลับ'],
kr_myeong:[1600000,400000,3,3,'paw','cmy sli mus','street',4,20,'q','Dense shopping lanes, street-food carts and stacked signboards.','ถนนช้อปปิ้งเมียงดง','ตรอกช้อปปิ้งแน่นขนัด รถเข็นอาหาร และป้ายซ้อนกัน'],
kr_ddp:[4000000,800000,3,3,'puaw','sci psy dre','landmark',7,35,'','Flowing silver architecture without a single straight line, glowing at night.','ทงแดมุนดีไซน์พลาซา','สถาปัตยกรรมโค้งสีเงินไร้เส้นตรง เรืองแสงยามค่ำ'],
kr_busan:[1200000,400000,2,2,'pua','adv ins rom','street',8,35,'','Long suspension bridge across the bay with marina lights.','สะพานอ่าวปูซาน','สะพานแขวนยาวข้ามอ่าวกับแสงไฟมารีน่า'],
kr_haeundae:[1200000,500000,2,3,'u','fri rom cmy','beach',7,40,'','Wide city beach backed by towers and parasols.','หาดแฮอุนแด','หาดกว้างกลางเมือง มีตึกสูงและร่มชายหาดเป็นฉากหลัง'],
kr_gamcheon:[1000000,400000,3,3,'pa','fri sli nos','street',5,18,'q','Pastel houses stacked like blocks on a steep hillside.','หมู่บ้านวัฒนธรรมคัมชอน','บ้านสีพาสเทลเรียงซ้อนเหมือนบล็อกบนเนินชัน'],
kr_jeju:[800000,300000,2,2,'p','rom dre sli','private',8,30,'','Yellow canola fields, black lava walls and the sea.','ทุ่งคาโนลาเกาะเชจู','ทุ่งดอกคาโนลาสีเหลือง กำแพงหินลาวาดำ และทะเล'],
kr_seongsan:[1000000,600000,4,3,'pa','adv fan ins','nature',5,18,'gi','Volcanic crown rising from the ocean, famous at sunrise.','ยอดเขาซองซาน','ปล่องภูเขาไฟรูปมงกุฎผุดจากทะเล ดังเรื่องพระอาทิตย์ขึ้น'],
th_bangkok:[60000,10000,2,3,'wp','dra rom ins','private',8,30,'p','Rooftop bar level above a bending river and a forest of towers.','ดาดฟ้าริมแม่น้ำกรุงเทพฯ','ดาดฟ้าเหนือโค้งแม่น้ำเจ้าพระยาและป่าตึกสูง'],
th_arun:[45000,25000,4,3,'wa','his fan rom','religious',4,16,'pgb','Porcelain-covered spires seen from the far bank and the river. Respectful dress, no dancing on the monument.','วัดอรุณจากแม่น้ำ','พระปรางค์ประดับกระเบื้องมองจากฝั่งตรงข้ามและแม่น้ำ แต่งกายสุภาพ ไม่เต้นบนโบราณสถาน'],
th_palace:[50000,30000,5,3,'w','his emo','religious',3,12,'pgsi','Golden spires and layered roofs seen from the public park. The sacred precinct itself is never used as a stage.','ย่านวัดหลวง (มองจากสวน)','ยอดเจดีย์ทองและหลังคาซ้อนชั้นมองจากสวนสาธารณะ ไม่ใช้เขตศักดิ์สิทธิ์เป็นเวที'],
th_yaowarat:[40000,12000,4,3,'wa','adv mys cmy mus','street',5,20,'pq','Vertical neon signs, gold shops and night food stalls.','เยาวราชยามค่ำ','ป้ายนีออนแนวตั้ง ร้านทอง และสตรีตฟู้ดยามค่ำคืน'],
th_talatnoi:[25000,8000,2,2,'wa','nos mys sli','street',7,18,'p','Old alley of murals, rusted engines, shrines and wooden shophouses.','ตรอกตลาดน้อย','ตรอกเก่ากับภาพผนัง กองเครื่องยนต์ ศาลเจ้า และเรือนแถวไม้'],
th_chiangmai:[30000,12000,3,2,'wa','his nos emo','religious',5,16,'pg','Teak viharn with curved gables and a golden chedi in the walled city.','วัดเมืองเก่าเชียงใหม่','วิหารไม้สักหน้าบันโค้งและเจดีย์ทองในเขตคูเมือง'],
th_suthep:[35000,15000,4,3,'wa','fan ins his','religious',4,14,'pgt','Long naga stairway climbing through forest to a mountain temple.','บันไดนาคดอยสุเทพ','บันไดนาคทอดยาวผ่านป่าสู่วัดบนภูเขา'],
th_phuket:[35000,10000,2,3,'wp','sli rom cmy','street',7,25,'p','Pastel Sino-European shophouses with arches and tiles.','เมืองเก่าภูเก็ต','ตึกชิโนโปรตุกีสสีพาสเทล ซุ้มโค้งและกระเบื้องลาย'],
th_phiphi:[60000,30000,4,3,'wp','adv rom dre','nature',5,16,'pbi','Limestone walls around an emerald lagoon with long-tail boats. Visitor limits protect the reef.','ลากูนเกาะพีพี','ผาหินปูนโอบลากูนสีมรกตกับเรือหางยาว จำกัดผู้เข้าเพื่อรักษาปะการัง'],
th_krabi:[30000,20000,3,2,'wp','fan mag dre','nature',6,16,'p','Emerald spring pool deep in lowland rainforest.','สระมรกตกระบี่','สระน้ำพุสีมรกตกลางป่าดิบ'],
th_railay:[50000,25000,4,3,'wp','adv fri rom','nature',6,20,'pbi','Beach under towering cliffs reached only by boat.','ผาชายหาดไร่เลย์','ชายหาดใต้หน้าผาสูง เข้าถึงได้ทางเรือเท่านั้น'],
th_village:[20000,8000,3,1,'wa','sli nos emo','private',7,16,'pt','Teak houses on stilts, rice terraces and morning mist. Community agreement and fee included.','หมู่บ้านเรือนไม้สักภาคเหนือ','เรือนไม้สักยกพื้น นาขั้นบันได และหมอกเช้า รวมค่าตอบแทนชุมชน'],
th_floating:[35000,10000,3,3,'wa','cmy sli his','private',5,16,'pb','Wooden canal houses and paddle boats full of fruit and flowers.','ตลาดน้ำราชบุรี','เรือนไม้ริมคลองและเรือพายบรรทุกผลไม้ดอกไม้'],
th_loykrathong:[70000,20000,4,3,'a','rom emo dre mag','street',4,25,'pqif11','Floating candle baskets and sky lanterns released at an organised festival ground.','เทศกาลลอยกระทงและโคมลอย','กระทงเทียนลอยน้ำและโคมลอย ปล่อยในพื้นที่จัดงานที่ได้รับอนุญาต'],
tw_taipei:[25000,8000,2,2,'pa','nos his sli','street',7,25,'','Baroque brick shop-houses, tea and medicine stores.','ถนนเก่าตี๋ฮั่วเจีย','ตึกแถวอิฐแบบบาโรก ร้านชาและร้านยาจีน'],
tw_t101:[30000,10000,3,3,'aw','ins rom adv','park',6,16,'t','City skyline and the bamboo-shaped tower from a hillside trail.','ตึกไทเป 101 จากเขาช้าง','เส้นขอบฟ้าเมืองกับตึกทรงไม้ไผ่จากเส้นทางบนเขา'],
tw_ximen:[45000,10000,3,3,'puaw','mus cmy fri','street',5,25,'q','Pedestrian pop-culture district with rainbow crossing and big screens.','ถนนวัยรุ่นซีเหมินติง','ย่านคนเดินวัฒนธรรมป๊อป ทางม้าลายสายรุ้งและจอยักษ์'],
tw_jiufen:[40000,12000,4,3,'aw','fan mys nos dre','street',4,14,'qs','Steep stone steps between lantern-hung teahouses over the sea.','บันไดโคมแดงจิ่วเฟิ่น','บันไดหินชันระหว่างโรงน้ำชาแขวนโคมแดงเหนือทะเล'],
tw_shifen:[35000,15000,4,3,'pa','rom emo ins','transport',4,16,'qi','Small-town railway where sky lanterns rise between trains.','ทางรถไฟสือเฟิน','ทางรถไฟกลางเมืองเล็กที่ปล่อยโคมลอยระหว่างขบวนรถ'],
tw_sunmoon:[30000,10000,2,2,'pa','rom dre emo','park',7,25,'b','Mountain lake with a wooden pier and morning mist.','ท่าเรือทะเลสาบสุริยันจันทรา','ทะเลสาบกลางเขา สะพานท่าไม้ และหมอกยามเช้า'],
tw_alishan:[45000,20000,4,2,'pw','adv nos mys','transport',5,16,'tg','Red forest train among giant cypresses.','รถไฟป่าอาลีซาน','รถไฟสีแดงกลางป่าสนไซเปรสยักษ์'],
tw_kaohsiung:[25000,10000,2,2,'aw','his fan cmy','religious',7,20,'','Twin pagodas with dragon and tiger mouths on a lotus lake.','เจดีย์มังกรเสือเกาสง','เจดีย์คู่ปากมังกรและเสือบนทะเลสาบดอกบัว'],
tw_nightmarket:[30000,8000,3,3,'puaw','cmy fri sli','street',4,18,'q','Packed food stalls, striped awnings and arcade games.','ตลาดกลางคืนไต้หวัน','แผงอาหารแน่นขนัด ผ้าใบลายทาง และเกมงานวัด'],
tw_temple:[30000,15000,4,2,'wp','his mys fan','religious',4,14,'g','Colourful ceramic dragons on sweeping roofs and incense smoke.','ลานวัดหลังคามังกร','มังกรกระเบื้องสีสดบนหลังคาโค้งกับควันธูป'],
tw_lantern:[45000,12000,4,3,'w','mag rom mus','street',4,25,'qf2','Festival plaza filled with giant themed lanterns.','ลานเทศกาลโคมไฟ','ลานเทศกาลเต็มไปด้วยโคมไฟยักษ์'],
hk_harbour:[14000,3000,3,3,'aw','adv ins rom','street',7,25,'b','Skyline wall across the harbour with a red-sailed junk.','อ่าววิกตอเรียกับเรือใบแดง','แนวตึกริมอ่าวกับเรือสำเภาใบแดง'],
hk_tst:[10000,2500,2,3,'aw','rom dra ins','street',7,25,'','Waterfront promenade facing the island skyline.','ทางเดินริมน้ำจิมซาจุ่ย','ทางเดินริมน้ำหันหน้าเข้าเส้นขอบฟ้าเกาะฮ่องกง'],
hk_central:[12000,3500,4,2,'aw','dra mys sli','street',5,16,'q','Steep stone steps, trams and stacked balconies.','บันไดเซ็นทรัลและรถราง','บันไดหินชัน รถราง และระเบียงซ้อนกัน'],
hk_mongkok:[12000,3500,4,3,'aw','drk sci mys mus','street',4,16,'q','Dense canyon of old apartments and layered neon.','หุบเขานีออนมงก๊ก','ตึกเก่าหนาแน่นและป้ายนีออนซ้อนชั้น'],
hk_causeway:[16000,4000,4,3,'aw','ins psy mus','street',3,18,'qs','Diagonal crossings under giant screens.','ทางแยกคอสเวย์เบย์','ทางข้ามทแยงใต้จอยักษ์'],
hk_manmo:[9000,4000,4,2,'wa','mys his psy','religious',4,12,'g','Small temple forecourt with incense coils and old stone lions. Exterior only.','ลานวัดหมั่นโหมว','ลานวัดเล็กกับขดธูปและสิงโตหิน ถ่ายเฉพาะด้านนอก'],
hk_taio:[7000,2000,3,1,'aw','nos sli emo','private',6,14,'b','Stilt houses over tidal water in a fishing village.','หมู่บ้านไท่โอ','บ้านเสาสูงเหนือน้ำขึ้นน้ำลงในหมู่บ้านชาวประมง'],
hk_market:[8000,2500,3,2,'aw','cmy sli nos','street',5,16,'q','Red-lamp produce stalls below hanging signs.','ตลาดสดริมถนนฮ่องกง','แผงผักผลไม้ใต้โคมแดงและป้ายแขวน'],
sg_marina:[5500,900,3,3,'puaw','ins dra rom','landmark',6,30,'','Three towers with a sky deck above a calm bay.','ริมอ่าวมารีนาเบย์','ตึกสามหลังกับดาดฟ้าลอยเหนืออ่าวสงบ'],
sg_gardens:[7000,1200,3,3,'puaw','sci fan mag dre','landmark',5,25,'s','Giant vertical-garden trees glowing at night.','ป่าซูเปอร์ทรี','ต้นไม้ยักษ์สวนแนวตั้งเรืองแสงยามค่ำ'],
sg_merlion:[3500,600,3,3,'puaw','adv cmy ins','street',5,20,'q','Waterfront park with the famous lion fountain and skyline.','สวนน้ำพุสิงโต','สวนริมน้ำกับน้ำพุสิงโตและเส้นขอบฟ้า'],
sg_jewel:[12000,1500,4,3,'puaw','fan dre mag sci','private',3,20,'si','Indoor waterfall falling through a glass dome into a forest valley.','สวนน้ำตกในร่ม','น้ำตกในร่มไหลผ่านโดมแก้วสู่หุบเขาสีเขียว'],
sg_hajilane:[2500,400,2,2,'puaw','cmy fri mus sli','street',6,18,'','Narrow lane of murals, boutiques and shutters.','ตรอกฮาจิเลน','ตรอกแคบกับภาพผนัง บูติก และบานเกล็ดสีสด'],
sg_chinatown:[3000,500,3,2,'w','his cmy nos','street',5,20,'q','Lantern-strung shophouse street.','ไชน่าทาวน์สิงคโปร์','ถนนตึกแถวแขวนโคม'],
sg_littleindia:[2800,500,2,2,'puaw','mus cmy ins','street',6,18,'','Villa painted in dozens of bright colours, garlands and spice shops.','บ้านสีสันลิตเติลอินเดีย','บ้านทาสีสดหลายสิบสี พวงมาลัย และร้านเครื่องเทศ'],
sg_peranakan:[2600,500,2,2,'puaw','rom sli nos','street',6,16,'','Pastel terraces with tiles and carved shutters. Residents are notified first.','ตึกแถวเปอรานากัน','ตึกแถวสีพาสเทลกับกระเบื้องและบานเกล็ดฉลุ แจ้งผู้อยู่อาศัยล่วงหน้า'],
cn_shanghai:[18000,4000,3,3,'pa','sci ins psy','street',6,25,'pq','Circular skywalk between supertall towers.','ทางลอยฟ้าลู่เจียจุ่ย','ทางเดินลอยฟ้าวงกลมระหว่างตึกสูงเสียดฟ้า'],
cn_bund:[20000,5000,4,3,'pa','dra rom nos','street',4,25,'pqs','Colonial-era stone banks facing the futuristic skyline.','ริมน้ำเดอะบันด์','ตึกหินยุคเก่าหันหน้าเข้าเส้นขอบฟ้าล้ำสมัย'],
cn_yugarden:[15000,5000,4,3,'pw','his mys rom','heritage',4,14,'pgs','Zigzag bridge to a pavilion on a green pond.','สะพานหยักสวนอวี้','สะพานหยักสู่ศาลากลางสระน้ำ'],
cn_beijing:[10000,3000,3,2,'a','nos sli fri','street',7,20,'p','Grey-brick lanes, red doors and bicycles.','ตรอกหูถงปักกิ่ง','ตรอกอิฐเทา ประตูแดง และจักรยาน'],
cn_greatwall:[25000,8000,5,3,'a','adv ins his','heritage',5,18,'pgit','Watchtowers and battlements along a mountain ridge.','กำแพงเมืองจีน','หอสังเกตการณ์และเชิงเทินบนสันเขา'],
cn_forbidden:[0,0,5,3,'aw','his dra','heritage',0,0,'x','Red walls and golden roofs across an immense square. In this game the museum does not accept commercial music videos.','ลานพระราชวังหลวงปักกิ่ง','กำแพงแดงหลังคาทองเหนือลานกว้าง ในเกมนี้พิพิธภัณฑ์ไม่รับถ่าย MV เชิงพาณิชย์','cn_heaven cn_garden kr_gyeong'],
cn_heaven:[22000,8000,5,3,'pa','his fan ins','heritage',3,14,'pgs','Round blue-tiled hall on three marble terraces.','ลานหอฟ้าเทียนถาน','หอกลมหลังคาน้ำเงินบนฐานหินอ่อนสามชั้น'],
cn_suzhou:[9000,2500,2,2,'pa','rom nos emo','street',7,20,'pb','White-walled canal town with stone bridges.','เมืองคลองซูโจว','เมืองคลองกำแพงขาวกับสะพานหินโค้ง'],
cn_garden:[14000,5000,4,2,'pa','his dre psy','heritage',4,14,'pg','Moon gate, rockery, pavilion and lotus.','สวนบัณฑิตจีน','ประตูวงพระจันทร์ เขามอ ศาลา และดอกบัว'],
cn_zhangjiajie:[18000,7000,5,2,'pa','fan adv sci','nature',5,14,'pit','Stone pillars rising out of a sea of clouds.','เสาหินจางเจียเจี้ย','เสาหินสูงผุดเหนือทะเลหมอก'],
cn_chengdu:[9000,2500,2,2,'pa','cmy sli fri','street',7,20,'p','Teahouse lane, bamboo chairs and a panda motif.','ตรอกร้านน้ำชาเฉิงตู','ตรอกร้านน้ำชา เก้าอี้ไม้ไผ่ และแพนด้า'],
cn_village:[8000,3000,4,1,'pua','sli emo nos','private',6,14,'pt','Wooden houses above curving rice terraces. Community agreement and fee included.','หมู่บ้านนาขั้นบันไดจีนใต้','เรือนไม้เหนือนาขั้นบันได รวมค่าตอบแทนชุมชน'],
fr_paris:[1400,500,2,3,'pa','rom sli cmy','street',6,20,'','Corner café with red awning, wicker chairs and mansard roofs.','คาเฟ่หัวมุมปารีส','คาเฟ่ผ้าใบแดง เก้าอี้หวาย และหลังคาทรงปารีส'],
fr_eiffel:[2500,1500,4,3,'pu','rom dre ins','landmark',5,20,'q','Lawns and fountains leading to the iron tower. Night illumination needs separate authorisation (included).','สนามหญ้าหอไอเฟล','สนามหญ้าและน้ำพุทอดสู่หอเหล็ก การถ่ายไฟกลางคืนต้องขออนุญาตแยก (รวมแล้ว)'],
fr_louvre:[5000,2500,5,3,'paw','mys dra psy','heritage',3,15,'gsi','Glass pyramid in a grand palace court.','พีระมิดแก้วลูฟวร์','พีระมิดแก้วกลางลานพระราชวัง'],
fr_arc:[1800,900,4,3,'pw','dra ins','street',3,20,'qs','Triumphal arch closing a tree-lined avenue.','ประตูชัยปารีส','ประตูชัยปลายถนนแนวต้นไม้'],
fr_montmartre:[1300,500,3,3,'pa','rom nos mus','street',5,16,'q','Lamp-lined steps, artists and a white-domed hilltop.','บันไดมงมาร์ต','บันไดกับเสาโคม ศิลปิน และโดมขาวบนเนิน'],
fr_versailles:[9000,3000,5,3,'pu','his fan rom','heritage',4,25,'gs','Clipped hedges, long pools and a royal façade.','สวนแวร์ซาย','พุ่มไม้ตัดแต่ง สระยาว และพระราชวัง'],
fr_provence:[1200,400,3,3,'u','rom dre emo','private',7,20,'t','Lavender rows to an old stone abbey, in bloom around July.','ทุ่งลาเวนเดอร์โพรวองซ์','แถวลาเวนเดอร์สู่อารามหินเก่า บานราวเดือนกรกฎาคม'],
fr_riviera:[1500,600,3,2,'pu','adv rom dra','street',5,18,'qt','Cliff road above a blue bay and hanging villages.','ถนนหน้าผาริเวียรา','ถนนเลียบผาเหนืออ่าวสีคราม'],
fr_nice:[1300,500,2,3,'pu','fri rom cmy','beach',7,25,'','Palm promenade, blue chairs and a pebble beach.','ทางเดินชายหาดนีซ','ทางเดินต้นปาล์ม เก้าอี้สีฟ้า และหาดกรวด'],
it_rome:[1500,600,3,3,'pa','rom cmy sli','street',4,18,'q','Sunlit piazza with travertine steps, fountain and café tables.','จัตุรัสและบันไดกรุงโรม','จัตุรัสแดดอุ่น บันไดหิน น้ำพุ และโต๊ะคาเฟ่'],
it_colosseum:[4000,2000,5,3,'pa','his adv dra','heritage',4,16,'gis','Ancient amphitheatre arches beside umbrella pines. Exterior approach only.','ทางเข้าโคลอสเซียม','ซุ้มโค้งอัฒจันทร์โบราณข้างต้นสนร่ม ถ่ายเฉพาะด้านนอก'],
it_trevi:[3000,1800,5,3,'pw','rom fan dre','heritage',2,12,'gsq','Baroque fountain filling a tiny square. Nobody may enter the water.','น้ำพุเทรวี','น้ำพุบาโรกเต็มจัตุรัสเล็ก ห้ามลงน้ำ'],
it_venice:[2800,1200,4,3,'pw','mys rom his','heritage',4,18,'gqb','Arcaded square, bell tower and lagoon light.','จัตุรัสและหอระฆังเวนิส','จัตุรัสซุ้มโค้ง หอระฆัง และแสงลากูน'],
it_grandcanal:[2200,900,4,3,'pa','rom dre mys','transport',5,14,'b','Palaces, mooring poles and gondolas.','แกรนด์คาแนลเวนิส','พระราชวังริมน้ำ เสาผูกเรือ และกอนโดลา'],
it_florence:[1800,900,3,2,'pa','his emo rom','street',5,18,'','Terrace over terracotta roofs and a great dome.','ระเบียงชมมหาวิหารฟลอเรนซ์','ระเบียงเหนือหลังคาดินเผาและโดมใหญ่'],
it_amalfi:[2000,700,4,3,'pu','rom adv sli','private',6,16,'bt','Pastel houses tumbling down a cliff to the sea.','เมืองหน้าผาอามาลฟี','บ้านสีพาสเทลลดหลั่นจากผาสู่ทะเล'],
it_tuscany:[1000,300,2,2,'pa','emo sli nos','private',8,25,'t','White road and cypresses winding over golden hills.','ถนนต้นไซเปรสทัสคานี','ถนนขาวและแนวไซเปรสบนเนินสีทอง'],
gb_london:[1300,600,3,3,'pa','cmy sli nos','street',5,20,'q','Brick terrace, red bus, phone box and iron lamps.','ถนนลอนดอนกับรถบัสแดง','ตึกอิฐ รถบัสแดง ตู้โทรศัพท์ และเสาไฟเหล็ก'],
gb_bigben:[1800,1100,5,3,'aw','dra mys ins','street',3,16,'qs','Gothic clock tower and bridge over the Thames.','หอนาฬิกาและสะพานเวสต์มินสเตอร์','หอนาฬิกากอทิกและสะพานข้ามแม่น้ำเทมส์'],
gb_towerbridge:[1800,900,3,3,'pa','adv dra his','landmark',5,22,'','Twin-towered bascule bridge from the cobbled riverside.','ริมน้ำทาวเวอร์บริดจ์','สะพานหอคู่มองจากทางหินริมน้ำ'],
gb_buckingham:[1500,1200,5,3,'pu','his cmy ins','street',2,12,'qs','Ceremonial avenue with flags towards the palace. Public road side only.','ถนนหน้าพระราชวังบักกิงแฮม','ถนนพิธีการประดับธงสู่พระราชวัง ถ่ายฝั่งถนนสาธารณะ'],
gb_nottinghill:[1200,500,2,2,'pu','rom cmy sli','street',6,16,'','Pastel terraces, white steps and blossom.','บ้านพาสเทลนอตติงฮิลล์','ตึกแถวสีพาสเทล บันไดขาว และดอกไม้'],
gb_oxford:[2200,700,4,2,'pa','sch mys fan','private',4,16,'gs','Honey-stone college quad with cloister and lawn.','ลานวิทยาลัยออกซฟอร์ด','ลานหินสีน้ำผึ้ง ระเบียงคด และสนามหญ้า'],
gb_edinburgh:[1500,700,3,2,'aw','his drk mys','heritage',5,18,'g','Fortress on a volcanic rock above old tenements.','ผาปราสาทเอดินบะระ','ป้อมปราสาทบนหินภูเขาไฟเหนือเมืองเก่า'],
gb_highlands:[900,300,3,2,'ua','adv emo fan','private',7,18,'ti','Mirror loch, heather and brooding mountains.','ทะเลสาบไฮแลนด์','ทะเลสาบใส ทุ่งเฮเทอร์ และภูเขาครึ้ม'],
us_newyork:[2200,400,2,3,'pa','sli rom ins','street',7,25,'i','Brownstone stoops, fire escapes and yellow cabs.','ถนนบราวน์สโตนนิวยอร์ก','บ้านอิฐน้ำตาล บันไดหนีไฟ และแท็กซี่เหลือง'],
us_timessq:[6000,900,5,3,'aw','mus ins psy','street',3,20,'qis','Walls of light from giant billboards.','ไทม์สแควร์','กำแพงแสงจากป้ายโฆษณายักษ์'],
us_centralpark:[1800,400,2,3,'pa','rom sli emo','park',7,22,'i','Cast-iron bridge over a lake below towers.','สะพานเซ็นทรัลพาร์ก','สะพานเหล็กเหนือทะเลสาบใต้แนวตึก'],
us_brooklyn:[2500,700,4,3,'pa','dra ins adv','transport',3,16,'qis','Gothic stone arches and a web of cables.','สะพานบรูกลิน','ซุ้มหินกอทิกและเส้นสายเคเบิล'],
us_losangeles:[1800,700,2,3,'puaw','fri nos mus','street',7,30,'i','Wide boulevard with tall palms and low sun.','ถนนต้นปาล์มลอสแอนเจลิส','ถนนกว้างต้นปาล์มสูงกับแสงแดดต่ำ'],
us_hollywood:[2600,900,3,3,'puaw','ins dra mus','street',6,25,'iq','Boulevard of theatres below the famous hills.','ถนนฮอลลีวูดฮิลส์','ถนนโรงละครใต้เนินเขาชื่อดัง'],
us_santamonica:[3000,900,3,3,'pu','fri rom cmy','beach',6,25,'i','Pier with a Ferris wheel over the Pacific.','ท่าเรือซานตาโมนิกา','ท่าเรือกับชิงช้าสวรรค์เหนือแปซิฟิก'],
us_sanfran:[2400,700,4,2,'pa','sli nos cmy','transport',4,18,'iq','Steep street, painted houses and a cable car.','ถนนเคเบิลคาร์ซานฟรานซิสโก','ถนนชัน บ้านทาสี และเคเบิลคาร์'],
us_goldengate:[2000,900,3,3,'a','ins adv emo','nature',5,18,'i','Red bridge towers above fog from a headland.','แหลมโกลเดนเกต','หอสะพานแดงเหนือหมอกจากแหลมผา'],
us_lasvegas:[4500,800,4,3,'pa','mus cmy drk','street',4,22,'iq','Neon boulevard of casinos and fountains.','ถนนนีออนลาสเวกัส','ถนนนีออนกับคาสิโนและน้ำพุ'],
us_grandcanyon:[1500,900,5,3,'pa','adv ins emo','nature',5,14,'itg','Layered red canyon falling away from the rim.','ขอบผาแกรนด์แคนยอน','หุบผาชั้นหินแดงจากขอบผา'],
us_hawaii:[2200,600,3,3,'puaw','rom fri adv','beach',7,25,'i','Palm lagoon below a green volcano.','ลากูนฮาวาย','ลากูนต้นปาล์มใต้ภูเขาไฟเขียว'],
au_sydney:[2400,700,2,3,'pu','ins fri adv','street',7,28,'','Harbour city with ferries and sandstone quays.','เมืองท่าซิดนีย์','เมืองท่ากับเรือเฟอร์รีและท่าหินทราย'],
au_opera:[6000,1500,4,3,'puaw','mus dra dre','landmark',4,22,'gs','White sail roofs on the water.','โรงละครโอเปราซิดนีย์','หลังคารูปใบเรือสีขาวริมน้ำ'],
au_harbourbridge:[2600,800,3,3,'puaw','ins adv rom','street',6,22,'','Great steel arch seen from a park lookout.','จุดชมสะพานฮาร์เบอร์','สะพานเหล็กโค้งใหญ่จากจุดชมวิว'],
au_melbourne:[1500,500,2,2,'pa','mus cmy drk','street',6,18,'','Laneway covered in street art, cafés and tram bells.','ตรอกสตรีตอาร์ตเมลเบิร์น','ตรอกเต็มภาพกราฟฟิตี คาเฟ่ และรถราง'],
au_oceanroad:[1800,700,4,3,'pu','adv emo dra','nature',5,16,'it','Limestone stacks in heavy surf below cliffs.','เสาหินเกรตโอเชียนโรด','เสาหินปูนกลางคลื่นแรงใต้หน้าผา'],
au_goldcoast:[1700,500,2,3,'pu','fri cmy rom','beach',8,35,'i','Long surf beach with high-rise skyline.','หาดโกลด์โคสต์','หาดโต้คลื่นยาวกับแนวตึกสูง'],
au_uluru:[1500,250,5,3,'aw','ins emo adv','native',4,10,'gpit','Red desert plain facing the great rock from an approved viewing side. Sacred sites, climbing and drones are never filmed.','ทะเลทรายเรดเซนเตอร์','ที่ราบทรายแดงหน้าหินใหญ่จากฝั่งที่อนุญาต ไม่ถ่ายจุดศักดิ์สิทธิ์ ไม่ปีน ไม่ใช้โดรน'],
ch_lauter:[1300,300,2,3,'pu','fan emo dre','private',7,20,'t','Valley of waterfalls between sheer cliffs.','หุบเขาน้ำตกเลาเทอร์บรุนเนน','หุบเขาน้ำตกระหว่างผาสูงชัน'],
ch_interlaken:[1100,300,2,2,'pu','adv ins fri','private',8,25,'i','Flower meadow with paragliders and snow peaks.','ทุ่งหญ้าอินเทอร์ลาเคน','ทุ่งดอกไม้ ร่มร่อน และยอดเขาหิมะ'],
ch_grindel:[1500,350,3,2,'uw','sli rom nos','private',7,20,'t','Chalets with flower boxes below a north face.','ชาเลต์กรินเดลวัลด์','บ้านชาเลต์กระถางดอกไม้ใต้หน้าผาใหญ่'],
ch_zermatt:[1800,450,4,3,'wu','rom sli mag','private',6,18,'t','Car-free alpine village street with timber houses.','หมู่บ้านเซอร์แมท','ถนนหมู่บ้านอัลไพน์ปลอดรถกับเรือนไม้'],
ch_matterhorn:[1600,600,4,3,'u','ins emo dre','nature',5,14,'ti','Pyramid peak reflected in a still lake.','ทะเลสาบกระจกมัทเทอร์ฮอร์น','ยอดเขาพีระมิดสะท้อนในทะเลสาบนิ่ง'],
ch_lucerne:[1700,600,3,2,'pu','his nos rom','heritage',5,16,'g','Covered wooden bridge with flower boxes and a water tower.','สะพานไม้ลูเซิร์น','สะพานไม้มีหลังคาประดับดอกไม้กับหอน้ำ'],
ch_geneva:[1500,450,2,2,'ua','rom his emo','private',7,22,'','Vineyard terraces and a lakeside castle.','ไร่องุ่นและปราสาทริมเลอมัง','ไร่องุ่นขั้นบันไดและปราสาทริมทะเลสาบ']};
MVP_LOC.jp_gassho[5]='nos dra sli emo';
// classic overseas locations of older saves keep their ids and get the new pictures; they are priced like the place they show
const MVP_OLD={studio:'recording',school:'courtyard',street:'shibuya',mall:'mall',beach:'beach',forest:'forestpath',garden:'lavender',roof:'cityroof',park:'amusement',palace:'ballroom',kyoto:'jp_gion',snow:'snowmtn',seoul:'kr_myeong',bkk:'th_arun',sha:'cn_bund',tpe:'tw_nightmarket',sin:'sg_marina',hkg:'hk_harbour',par:'fr_eiffel',lon:'gb_london',rom:'it_rome',la:'us_santamonica',hnl:'us_hawaii'};
Object.entries(MVP_OLD).forEach(([k,a])=>{const L=mvLoc(k);if(L&&MVX.by[a]){L.art=a;L.old=1}});{const L=mvLoc('bali');if(L)L.old=1}
// generic values for the older Japanese scenes, by their category and tier
const MVP_GEN={school:['private','sch fri com rom nos',2,8,40,'','A real school building rented on a day without classes.','อาคารเรียนจริง เช่าในวันที่ไม่มีเรียน'],urban:['street','sli dra ins cmy',3,6,25,'q','A living city location with real streets, signs and passers-by.','สถานที่จริงในเมือง มีถนน ป้าย และผู้คน'],nature:['park','rom emo dre ins',2,7,30,'','Open landscape that depends on season, light and weather.','ภูมิทัศน์เปิดที่ขึ้นกับฤดู แสง และอากาศ'],trad:['religious','his nos mys',3,5,20,'','Traditional Japanese architecture and garden craft.','สถาปัตยกรรมและสวนแบบญี่ปุ่นดั้งเดิม'],indoor:['private','sli rom cmy fri',1,9,30,'','Rented interior with controlled light.','สถานที่ในร่มเช่าถ่าย ควบคุมแสงได้'],ent:['private','mus ins cmy',2,8,35,'','Entertainment venue rented for filming.','สถานที่บันเทิงเช่าถ่ายทำ'],
 s_fan:['studio','fan mag dre',1,12,40,'','Built fantasy set with full lighting control.','ฉากแฟนตาซีสร้างในสตูดิโอ ควบคุมแสงเต็มที่'],s_lux:['studio','his dra rom',1,12,40,'','Built luxury interior.','ฉากหรูหราสร้างในสตูดิโอ'],s_ret:['studio','nos cmy mus',1,12,40,'','Built period set with vintage props.','ฉากย้อนยุคพร้อมพร็อพวินเทจ'],s_dark:['studio','drk mys psy',1,12,40,'','Built gothic set with practical candles and fog.','ฉากกอทิกพร้อมเทียนและหมอก'],s_fut:['studio','sci psy mus',1,12,40,'','Built futuristic set with LED walls.','ฉากอนาคตพร้อมผนัง LED'],s_art:['studio','psy dre mus',1,12,40,'','Built art set designed around colour and shape.','ฉากศิลป์ที่ออกแบบด้วยสีและรูปทรง'],s_sea:['studio','rom emo mag',1,12,40,'','Built seasonal set that can be filmed in any month.','ฉากตามฤดูที่ถ่ายได้ทุกเดือน'],classic:['private','sli ins',2,8,30,'','Classic location of earlier productions.','สถานที่คลาสสิกจากงานก่อน ๆ']};
function mvpCityOf(L){if(!L)return'Tokyo';const c=String(L.city||'');if(L.id=='bali')return'Bali';if(MVP_CITY[c]&&(MVP_CITY[c][0]==(MVP_CID[L.country]||'JP')))return c;if(/^Uluru/.test(c))return'Uluru';
 const k=MVP_CID[L.country]||'JP';if(k=='SG')return'Singapore';if(k=='HK')return/Lantau/.test(c)?'Lantau':'Hong Kong';if(L.id=='hnl')return'Honolulu';const all=Object.keys(MVP_CITY).filter(x=>MVP_CITY[x][0]==k);const m=all.find(x=>c.includes(x)&&x!='Tokyo')||(/Shirakawa|Gifu/.test(c)?'Gifu':/Sea|Chiba|Narita/.test(c)?'Chiba':all.find(x=>c.includes(x)));
 return m||all[0]}
const MVP_DC={};
function mvpLoc(id){if(MVP_DC[id])return MVP_DC[id];const L=mvLoc(id);if(!L)return null;const key=L.x?L.x.id:MVP_OLD[id]||'',R=MVP_LOC[key],cat=L.x?L.x.cat:'classic',type=mvxType(id),ck=MVP_CID[L.country]||'JP';let D;
 if(R)D={rent:R[0],fee:R[1],dif:R[2],pop:R[3],se:R[4],gen:R[5].split(' '),permit:R[6],hrs:R[7],cap:R[8],fl:R[9],en:R[10],thn:R[11],th:R[12],alt:(R[13]||'').split(' ').filter(Boolean).map(x=>'x_'+x)};
 else{const G=MVP_GEN[cat]||MVP_GEN.classic,far=L.trav>0;D={rent:Math.round(L.rent/MVP_CTRY[ck].rate),fee:G[0]=='studio'||type=='in'?0:Math.round((L.coord||20000)/MVP_CTRY[ck].rate*.5),dif:Math.min(4,G[2]+(L.rent>=250000?1:0)),pop:L.rent>=250000?3:L.rent>=100000?2:1,se:type=='out'?'pua':'puaw',gen:G[1].split(' '),permit:type=='studio'?'studio':type=='in'?'private':/beach|coast|cliff/.test(id)?'beach':/station|train|subway|railcross|airport/.test(id)?'transport':/shrine|temple/.test(id)?'religious':/castle/.test(id)?'heritage':G[0],hrs:G[3],cap:G[4],fl:type=='out'?G[5]:'',en:G[6],thn:'',th:G[7],alt:[]}}
 return MVP_DC[id]={...D,id,L,c:ck,city:mvpCityOf(L),type,build:L.build||0,fest:+((D.fl.match(/f(\d+)/)||[])[1]||0),fl:D.fl.replace(/f\d+/,''),no:/x/.test(D.fl)}}
const mvpCtryN=k=>MVP_T(MVP_CTRY[k].n,MVP_CTRY[k].th);
const mvpLocN=id=>{const L=mvLoc(id);return L?(!MVP_T(1,0)&&typeof MVP_GTH!='undefined'&&MVP_GTH[L.n])||tr0(L.n):'?'};
const tr0=s=>{try{return MVP_T(s,(I18N_TH&&I18N_TH[s])||s)}catch(e){return s}};
// international categories of the shared scene / background library
const MVP_WCAT=Object.entries(MVP_CTRY).filter(([k])=>k!='JP'&&k!='ID').map(([k,c])=>['w_'+k,'International · '+c.n,'ต่างประเทศ · '+c.th]);
MVP_WCAT.forEach(([k,n,th])=>{if(!MVX_CATS.some(c=>c[0]==k))MVX_CATS.push([k,n]);if(!BG_CATS.some(c=>c[0]==k)){const i=BG_CATS.findIndex(c=>c[0]=='classic');BG_CATS.splice(i<0?BG_CATS.length:i,0,[k,n])}try{I18N_TH[n]=th}catch(e){}});
try{Object.entries(MVP_LOC).forEach(([k,R])=>{const d=MVX.by[k];if(d)I18N_TH[d.n]=R[11];I18N_TH[R[10]]=R[12]})}catch(e){}
