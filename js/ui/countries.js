// =====================================================================================
//  IDOLVERSE48: Select Bloom! — Country Audition: 195 countries
// -------------------------------------------------------------------------------------
//  193 UN members + Vatican City + Palestine. Taiwan and Hong Kong, which the game already had, stay as extra choices.
//  · CTY rows: code | English | Thai | demonym (must be unique: heritage is stored by demonym) | name pools | skin profile
//    (rows without a name / demonym / pool keep what audition2.js already defines for that country)
//  · CTY_NM pools: id | female given names | male given names | family names (masculine/feminine where the culture has both)
//  · Loaded after audition2.js and gender.js: extends NAT, AU_NAT data, AU_CC, AU_FLAG, AU_HER and GDR_MN.
// =====================================================================================
const CTY_ROWS=`#East Asia
CN||จีน|||
JP||ญี่ปุ่น|||
MN|Mongolia|มองโกเลีย|Mongolian|mn|
KP|North Korea|เกาหลีเหนือ|North Korean|kr|
KR||เกาหลีใต้|||
#Southeast Asia
BN||บรูไน|||
KH||กัมพูชา|||
ID||อินโดนีเซีย|||
LA||ลาว|||
MY||มาเลเซีย|||
MM||เมียนมา|||
PH||ฟิลิปปินส์|||
SG||สิงคโปร์|||
TH||ไทย|||
TL||ติมอร์-เลสเต|||
VN||เวียดนาม|||
#South Asia
AF|Afghanistan|อัฟกานิสถาน|Afghan|af|M
BD|Bangladesh|บังกลาเทศ|Bangladeshi|bd|S
BT|Bhutan|ภูฏาน|Bhutanese|bt|
IN||อินเดีย||in|S
MV|Maldives|มัลดีฟส์|Maldivian|mv|S
NP|Nepal|เนปาล|Nepali|np|S
PK|Pakistan|ปากีสถาน|Pakistani|pk|S
LK|Sri Lanka|ศรีลังกา|Sri Lankan|lk|S
#Central Asia
KZ|Kazakhstan|คาซัคสถาน|Kazakh|kz|
KG|Kyrgyzstan|คีร์กีซสถาน|Kyrgyz|kg|
TJ|Tajikistan|ทาจิกิสถาน|Tajik|tj|M
TM|Turkmenistan|เติร์กเมนิสถาน|Turkmen|tm|
UZ|Uzbekistan|อุซเบกิสถาน|Uzbek|uz|
#Middle East
AM|Armenia|อาร์เมเนีย|Armenian|am|
AZ|Azerbaijan|อาเซอร์ไบจาน|Azerbaijani|az|
BH|Bahrain|บาห์เรน|Bahraini|ar,gulf|M
CY|Cyprus|ไซปรัส|Cypriot|gr|
GE|Georgia|จอร์เจีย|Georgian|ge|
IR|Iran|อิหร่าน|Iranian|ir|M
IQ|Iraq|อิรัก|Iraqi|ar|M
IL|Israel|อิสราเอล|Israeli|il|M
JO|Jordan|จอร์แดน|Jordanian|ar,lev|M
KW|Kuwait|คูเวต|Kuwaiti|ar,gulf|M
LB|Lebanon|เลบานอน|Lebanese|lev|M
OM|Oman|โอมาน|Omani|ar,gulf|M
PS|Palestine|ปาเลสไตน์|Palestinian|ar,lev|M
QA|Qatar|กาตาร์|Qatari|ar,gulf|M
SA|Saudi Arabia|ซาอุดีอาระเบีย|Saudi|ar,gulf|M
SY|Syria|ซีเรีย|Syrian|ar,lev|M
TR|Turkey|ตุรกี|Turkish|tr|
AE|United Arab Emirates|สหรัฐอาหรับเอมิเรตส์|Emirati|ar,gulf|M
YE|Yemen|เยเมน|Yemeni|ar|M
#Europe
AL|Albania|แอลเบเนีย|Albanian|al|
AD|Andorra|อันดอร์รา|Andorran|es,fr|
AT|Austria|ออสเตรีย|Austrian|de|
BY|Belarus|เบลารุส|Belarusian|by|
BE|Belgium|เบลเยียม|Belgian|nl,fr|
BA|Bosnia and Herzegovina|บอสเนียและเฮอร์เซโกวีนา|Bosnian|bs|
BG|Bulgaria|บัลแกเรีย|Bulgarian|bg|
HR|Croatia|โครเอเชีย|Croatian|hr|
CZ|Czechia|เช็กเกีย|Czech|cz|
DK|Denmark|เดนมาร์ก|Danish|dk|
EE|Estonia|เอสโตเนีย|Estonian|ee|
FI|Finland|ฟินแลนด์|Finnish|fi|
FR||ฝรั่งเศส||fr|
DE||เยอรมนี||de|
GR|Greece|กรีซ|Greek|gr|
HU|Hungary|ฮังการี|Hungarian|hu|
IS|Iceland|ไอซ์แลนด์|Icelandic|is|
IE|Ireland|ไอร์แลนด์|Irish|ie|
IT|Italy|อิตาลี|Italian|it|
LV|Latvia|ลัตเวีย|Latvian|lv|
LI|Liechtenstein|ลิกเตนสไตน์|Liechtensteiner|de|
LT|Lithuania|ลิทัวเนีย|Lithuanian|lt|
LU|Luxembourg|ลักเซมเบิร์ก|Luxembourger|de,fr|
MT|Malta|มอลตา|Maltese|mt|
MD|Moldova|มอลโดวา|Moldovan|ro|
MC|Monaco|โมนาโก|Monegasque|fr,it|
ME|Montenegro|มอนเตเนโกร|Montenegrin|sr|
NL|Netherlands|เนเธอร์แลนด์|Dutch|nl|
MK|North Macedonia|มาซิโดเนียเหนือ|Macedonian|mk|
NO|Norway|นอร์เวย์|Norwegian|no|
PL|Poland|โปแลนด์|Polish|pl|
PT|Portugal|โปรตุเกส|Portuguese|pt|
RO|Romania|โรมาเนีย|Romanian|ro|
RU|Russia|รัสเซีย|Russian|ru|
SM|San Marino|ซานมาริโน|Sammarinese|it|
RS|Serbia|เซอร์เบีย|Serbian|sr|
SK|Slovakia|สโลวะเกีย|Slovak|sk|
SI|Slovenia|สโลวีเนีย|Slovene|si|
ES|Spain|สเปน|Spanish|es|
SE|Sweden|สวีเดน|Swedish|se|
CH|Switzerland|สวิตเซอร์แลนด์|Swiss|de,fr,it|
UA|Ukraine|ยูเครน|Ukrainian|ua|
UK||สหราชอาณาจักร||en|
VA|Vatican City|นครวาติกัน|Vatican|it|
#North America & Caribbean
AG|Antigua and Barbuda|แอนติกาและบาร์บูดา|Antiguan|cb|C
BS|Bahamas|บาฮามาส|Bahamian|cb|C
BB|Barbados|บาร์เบโดส|Barbadian|cb|C
BZ|Belize|เบลีซ|Belizean|cb,la|C
CA||แคนาดา||en|
CR|Costa Rica|คอสตาริกา|Costa Rican|la|L
CU|Cuba|คิวบา|Cuban|la|L
DM|Dominica|โดมินิกา|Dominican (Dominica)|cb,fr|C
DO|Dominican Republic|สาธารณรัฐโดมินิกัน|Dominican|la|L
SV|El Salvador|เอลซัลวาดอร์|Salvadoran|la|L
GD|Grenada|เกรเนดา|Grenadian|cb|C
GT|Guatemala|กัวเตมาลา|Guatemalan|la|L
HT|Haiti|เฮติ|Haitian|ht|A
HN|Honduras|ฮอนดูรัส|Honduran|la|L
JM|Jamaica|จาเมกา|Jamaican|cb|C
MX|Mexico|เม็กซิโก|Mexican|la,mx|L
NI|Nicaragua|นิการากัว|Nicaraguan|la|L
PA|Panama|ปานามา|Panamanian|la|L
KN|Saint Kitts and Nevis|เซนต์คิตส์และเนวิส|Kittitian|cb|C
LC|Saint Lucia|เซนต์ลูเซีย|Saint Lucian|cb,fr|C
VC|Saint Vincent and the Grenadines|เซนต์วินเซนต์และเกรนาดีนส์|Vincentian|cb|C
TT|Trinidad and Tobago|ตรินิแดดและโตเบโก|Trinidadian|cb,in|C
US||สหรัฐอเมริกา||en|
#South America
AR|Argentina|อาร์เจนตินา|Argentine|la,it|
BO|Bolivia|โบลิเวีย|Bolivian|la,an|L
BR||บราซิล||br|L
CL|Chile|ชิลี|Chilean|la|L
CO|Colombia|โคลอมเบีย|Colombian|la|L
EC|Ecuador|เอกวาดอร์|Ecuadorian|la,an|L
GY|Guyana|กายอานา|Guyanese|cb,in|C
PY|Paraguay|ปารากวัย|Paraguayan|la|L
PE|Peru|เปรู|Peruvian|la,an|L
SR|Suriname|ซูรินาเม|Surinamese|nl,in,cb|C
UY|Uruguay|อุรุกวัย|Uruguayan|la|
VE|Venezuela|เวเนซุเอลา|Venezuelan|la|L
#Africa
DZ|Algeria|แอลจีเรีย|Algerian|mg|M
AO|Angola|แองโกลา|Angolan|ptaf|A
BJ|Benin|เบนิน|Beninese|bj|A
BW|Botswana|บอตสวานา|Motswana|bw|A
BF|Burkina Faso|บูร์กินาฟาโซ|Burkinabe|bf|A
BI|Burundi|บุรุนดี|Burundian|rw|A
CV|Cabo Verde|เคปเวิร์ด|Cabo Verdean|ptaf|C
CM|Cameroon|แคเมอรูน|Cameroonian|cm|A
CF|Central African Republic|สาธารณรัฐแอฟริกากลาง|Central African|ce|A
TD|Chad|ชาด|Chadian|td|A
KM|Comoros|คอโมโรส|Comorian|km|A
CG|Congo|คองโก|Congolese|cd|A
CD|DR Congo|สาธารณรัฐประชาธิปไตยคองโก|Congolese (DRC)|cd|A
CI|Cote d'Ivoire|โกตดิวัวร์|Ivorian|ci|A
DJ|Djibouti|จิบูตี|Djiboutian|so|A
EG|Egypt|อียิปต์|Egyptian|ar,eg|M
GQ|Equatorial Guinea|อิเควทอเรียลกินี|Equatorial Guinean|gq|A
ER|Eritrea|เอริเทรีย|Eritrean|er|A
SZ|Eswatini|เอสวาตินี|Swazi|sz|A
ET|Ethiopia|เอธิโอเปีย|Ethiopian|et|A
GA|Gabon|กาบอง|Gabonese|ga|A
GM|Gambia|แกมเบีย|Gambian|sn|A
GH|Ghana|กานา|Ghanaian|gh|A
GN|Guinea|กินี|Guinean|ml,gn|A
GW|Guinea-Bissau|กินี-บิสเซา|Bissau-Guinean|ptaf,ml|A
KE|Kenya|เคนยา|Kenyan|ke|A
LS|Lesotho|เลโซโท|Basotho|ls|A
LR|Liberia|ไลบีเรีย|Liberian|lr|A
LY|Libya|ลิเบีย|Libyan|ar,mg|M
MG|Madagascar|มาดากัสการ์|Malagasy|md|P
MW|Malawi|มาลาวี|Malawian|mw|A
ML|Mali|มาลี|Malian|ml|A
MR|Mauritania|มอริเตเนีย|Mauritanian|ar,sn|A
MU|Mauritius|มอริเชียส|Mauritian|in,fr|S
MA|Morocco|โมร็อกโก|Moroccan|mg|M
MZ|Mozambique|โมซัมบิก|Mozambican|mz|A
NA|Namibia|นามิเบีย|Namibian|na|A
NE|Niger|ไนเจอร์|Nigerien|ne|A
NG|Nigeria|ไนจีเรีย|Nigerian|ng|A
RW|Rwanda|รวันดา|Rwandan|rw|A
ST|Sao Tome and Principe|เซาตูเมและปรินซิปี|Santomean|ptaf|A
SN|Senegal|เซเนกัล|Senegalese|sn|A
SC|Seychelles|เซเชลส์|Seychellois|fr,cb|C
SL|Sierra Leone|เซียร์ราลีโอน|Sierra Leonean|sl|A
SO|Somalia|โซมาเลีย|Somali|so|A
ZA|South Africa|แอฟริกาใต้|South African|za|A
SS|South Sudan|ซูดานใต้|South Sudanese|ss|A
SD|Sudan|ซูดาน|Sudanese|ar,eg|A
TZ|Tanzania|แทนซาเนีย|Tanzanian|tz|A
TG|Togo|โตโก|Togolese|gh,bj|A
TN|Tunisia|ตูนิเซีย|Tunisian|mg|M
UG|Uganda|ยูกันดา|Ugandan|ug|A
ZM|Zambia|แซมเบีย|Zambian|zm|A
ZW|Zimbabwe|ซิมบับเว|Zimbabwean|zw|A
#Oceania
AU||ออสเตรเลีย||en|
FJ|Fiji|ฟิจิ|Fijian|fj,in|P
KI|Kiribati|คิริบาส|I-Kiribati|mi|P
MH|Marshall Islands|หมู่เกาะมาร์แชลล์|Marshallese|mi|P
FM|Micronesia|ไมโครนีเซีย|Micronesian|mi|P
NR|Nauru|นาอูรู|Nauruan|mi|P
NZ|New Zealand|นิวซีแลนด์|New Zealander|en,mo|
PW|Palau|ปาเลา|Palauan|mi|P
PG|Papua New Guinea|ปาปัวนิวกินี|Papua New Guinean|pg|A
WS|Samoa|ซามัว|Samoan|ws|P
SB|Solomon Islands|หมู่เกาะโซโลมอน|Solomon Islander|pg|A
TO|Tonga|ตองกา|Tongan|to|P
TV|Tuvalu|ตูวาลู|Tuvaluan|ws|P
VU|Vanuatu|วานูอาตู|Ni-Vanuatu|vu|A`;
const CTY_NM=`mn|Altantsetseg,Bolormaa,Sarangerel,Nomin,Oyunaa,Enkhjin,Anujin,Khulan,Solongo,Tuya,Narantsetseg,Maralmaa,Ariunaa,Odval|Temuulen,Batbayar,Ganzorig,Bilguun,Anand,Tuguldur,Erdene,Munkhbat,Otgonbayar,Sukhbat,Davaa,Enkhtuya|Batbold,Ganbaatar,Dorj,Tserendorj,Boldbaatar,Enkhbold,Purev,Munkhjargal,Bayarsaikhan,Gantulga,Sukhbaatar,Lkhagva,Chuluun,Nyamdorj
af|Zahra,Laila,Freshta,Parwana,Shabnam,Mina,Nargis,Arezo,Roya,Sahar,Yalda,Zohra|Farid,Omid,Jawad,Haroon,Najib,Samim,Wahid,Idris,Zmarai,Rohullah,Edris,Mirwais|Ahmadi,Karimi,Rahimi,Noori,Azizi,Hashimi,Popal,Sadat,Wardak,Stanikzai,Durrani,Amiri,Haidari,Nazari
bd|Nusrat,Farzana,Tasnim,Sadia,Mim,Jannatul,Sumaiya,Rumana,Tahmina,Shila,Anika,Moushumi,Lamia,Puja|Tanvir,Rakib,Sakib,Fahim,Arif,Mahmud,Rafi,Imran,Nayeem,Shuvo,Tamim,Zahid|Rahman,Islam,Hossain,Akter,Chowdhury,Khan,Ahmed,Begum,Sarkar,Das,Mia,Talukder,Haque,Biswas
bt|Pema,Sonam,Dechen,Choden,Yangchen,Tshering,Kinley,Deki,Karma,Wangmo,Sangay,Namgay|Jigme,Dorji,Ugyen,Tandin,Kinga,Thinley,Phuntsho,Tenzin,Chimi,Singye,Norbu,Rinchen|Dorji,Wangchuk,Tshering,Dema,Lhamo,Zangmo,Penjor,Gyeltshen,Tobgay,Namgyel,Wangdi,Rinzin
mv|Aishath,Mariyam,Fathimath,Hawwa,Shifa,Aminath,Khadeeja,Nashwa,Zaina,Raya|Ibrahim,Ahmed,Hassan,Ismail,Shiyam,Naif,Yoosuf,Shaheem,Afeef,Moosa|Rasheed,Naseem,Waheed,Shareef,Zahir,Latheef,Didi,Manik,Saeed,Nazim,Adam,Saleem
np|Sita,Asmita,Prakriti,Sabina,Anjali,Binita,Sushmita,Manisha,Nisha,Pratiksha,Sarita,Kabita,Samjhana,Aarati|Bibek,Suraj,Prabin,Sagar,Nabin,Roshan,Anil,Dipesh,Bikash,Sandesh,Ashish,Kiran|Shrestha,Gurung,Tamang,Rai,Magar,Thapa,Adhikari,Karki,Sherpa,Poudel,Khadka,Bhandari,Lama,Basnet
pk|Ayesha,Mahnoor,Hira,Zainab,Sana,Iqra,Maham,Areeba,Fatima,Alina,Mehwish,Kinza,Noor,Rabia|Bilal,Hamza,Usman,Ahsan,Zain,Asad,Fahad,Saad,Shahzaib,Daniyal,Umair,Talha|Khan,Malik,Ahmed,Hussain,Butt,Sheikh,Qureshi,Chaudhry,Siddiqui,Mirza,Raza,Iqbal,Javed,Akhtar
lk|Dilini,Nadeesha,Sanduni,Hiruni,Kavindi,Ishara,Tharushi,Chathurika,Sachini,Nethmi,Amaya,Piumi|Kasun,Nuwan,Dilshan,Lahiru,Chamara,Tharindu,Sahan,Dinesh,Pasindu,Ravindu,Janith,Isuru|Perera,Fernando,Silva,Bandara,Jayasinghe,Wickramasinghe,Rajapaksha,Dissanayake,Gunawardena,Herath,Senanayake,Ranasinghe,Weerasinghe,Mendis
kz|Aigerim,Dana,Aruzhan,Madina,Zhanna,Asel,Ainur,Dinara,Kamila,Togzhan,Saltanat,Aliya|Nurlan,Arman,Daniyar,Alikhan,Yerlan,Dias,Sanzhar,Aibek,Timur,Madi,Bekzat,Olzhas|Nurmagambetov/Nurmagambetova,Akhmetov/Akhmetova,Suleimenov/Suleimenova,Ospanov/Ospanova,Iskakov/Iskakova,Zhumabayev/Zhumabayeva,Omarov/Omarova,Kassymov/Kassymova,Seitkali,Abenov/Abenova,Tulegen,Baimukhamed
kg|Aizada,Nurgul,Cholpon,Begimai,Aidai,Zhyldyz,Meerim,Gulzat,Perizat,Altynai|Azamat,Bakyt,Nurbek,Ulan,Emir,Tilek,Adilet,Kubat,Aziz,Eldar|Asanov/Asanova,Toktogulov/Toktogulova,Mamytov/Mamytova,Bekov/Bekova,Usenov/Usenova,Kadyrov/Kadyrova,Sydykov/Sydykova,Jumabaev/Jumabaeva,Osmonov/Osmonova,Abdyldaev/Abdyldaeva
tj|Mehrangez,Nigina,Shahnoza,Parvina,Zarina,Malika,Farzona,Gulnora,Manizha,Sitora|Firdavs,Jamshed,Rustam,Farrukh,Daler,Siyovush,Behruz,Alisher,Komron,Manuchehr|Rahmonov/Rahmonova,Sharipov/Sharipova,Nazarov/Nazarova,Saidov/Saidova,Karimov/Karimova,Mirzoev/Mirzoeva,Davlatov/Davlatova,Safarov/Safarova,Boboev/Boboeva,Rajabov/Rajabova
tm|Ayna,Ogulgerek,Maral,Jeren,Bahar,Gozel,Aylar,Enejan,Selbi,Oguljan|Merdan,Serdar,Batyr,Kerim,Arslan,Dovran,Begench,Maksat,Rahym,Perman|Atayev/Atayeva,Annayev/Annayeva,Orazov/Orazova,Durdyev/Durdyeva,Nuryev/Nuryeva,Meredov/Meredova,Hojayev/Hojayeva,Amanov/Amanova,Charyev/Charyeva,Berdiyev/Berdiyeva
uz|Nilufar,Dilnoza,Shahlo,Gulchehra,Kamola,Madina,Sevara,Lola,Feruza,Nodira,Zilola,Munisa|Jasur,Sardor,Bekzod,Otabek,Aziz,Sherzod,Ulugbek,Doston,Javohir,Akmal,Islom,Shahzod|Karimov/Karimova,Rakhimov/Rakhimova,Yusupov/Yusupova,Tursunov/Tursunova,Abdullaev/Abdullaeva,Ismoilov/Ismoilova,Umarov/Umarova,Saidov/Saidova,Mirzaev/Mirzaeva,Khodjaev/Khodjaeva,Ergashev/Ergasheva,Nazarov/Nazarova
am|Ani,Lilit,Mariam,Nare,Astghik,Gayane,Tatev,Arpi,Sona,Anahit,Hasmik,Milena|Davit,Narek,Tigran,Hayk,Aram,Gor,Armen,Levon,Vahe,Karen,Artur,Samvel|Petrosyan,Grigoryan,Sargsyan,Hakobyan,Harutyunyan,Karapetyan,Vardanyan,Gevorgyan,Manukyan,Avetisyan,Khachatryan,Mkrtchyan
az|Aysel,Leyla,Nigar,Gunay,Sevinj,Aytaj,Lala,Fidan,Narmin,Zahra,Ulviyya,Turkan|Elvin,Rashad,Orkhan,Tural,Emin,Farid,Kamran,Murad,Ruslan,Nijat,Samir,Vusal|Aliyev/Aliyeva,Mammadov/Mammadova,Hasanov/Hasanova,Huseynov/Huseynova,Guliyev/Guliyeva,Ismayilov/Ismayilova,Rzayev/Rzayeva,Abbasov/Abbasova,Karimov/Karimova,Jafarov/Jafarova,Mustafayev/Mustafayeva,Suleymanov/Suleymanova
ar|Fatima,Aisha,Maryam,Noor,Layla,Hana,Salma,Yasmin,Amina,Rania,Dalia,Huda,Samira,Nadia,Lina,Zaynab,Farah,Reem|Omar,Yousef,Khalid,Ahmed,Hassan,Ali,Tariq,Karim,Faisal,Samir,Zaid,Hamza,Rami,Mustafa,Ibrahim,Anas|Hassan,Ali,Ahmed,Ibrahim,Mahmoud,Saleh,Khalil,Nasser,Hamdan,Mansour,Yousef,Qasim,Jaber,Salem,Othman,Taha
gulf|Shaikha,Moza,Latifa,Hessa,Mahra,Sheikha,Alanoud,Ghada,Lulwa,Dana,Abeer,Shamma|Rashid,Saif,Sultan,Hamad,Majid,Mansour,Nasser,Bader,Abdullah,Saud,Mubarak,Turki|Al-Harbi,Al-Qahtani,Al-Otaibi,Al-Mansoori,Al-Marri,Al-Shammari,Al-Balushi,Al-Hashimi,Al-Nuaimi,Al-Zahrani,Al-Ghamdi,Al-Sabah,Al-Kaabi,Al-Rashid
lev|Maya,Rima,Nour,Yara,Joelle,Carine,Tala,Zeina,Lara,Mira,Rana,Dina|Fadi,Elie,Jad,Nader,Ziad,Wael,Marwan,Charbel,Rabih,Bassel,Nabil,Laith|Haddad,Khoury,Nassar,Saab,Mansour,Najjar,Sabbagh,Awad,Shaheen,Barakat,Khalaf,Tannous,Aoun,Daher,Sayegh
eg|Nourhan,Habiba,Menna,Shaimaa,Nada,Aya,Mai,Heba,Doaa,Esraa,Malak,Rowan|Mahmoud,Amr,Sherif,Mostafa,Islam,Hossam,Khaled,Adham,Seif,Tamer,Ramy,Wael|El-Sayed,Abdelrahman,Fathy,Gamal,Soliman,Shawky,Farouk,Hegazy,Mostafa,Ashour,Ramadan,Zaki,Badawi,Osman
mg|Yasmine,Ines,Sofia,Khadija,Imane,Salma,Meriem,Amel,Sarra,Nour,Rim,Ikram,Hajar,Chaima,Lina|Mehdi,Yassine,Amine,Rayan,Ilyes,Anis,Walid,Nabil,Sofiane,Badr,Zakaria,Hicham,Karim,Younes|Benali,Bouzid,Haddad,El-Amrani,Benjelloun,Trabelsi,Belkacem,Mansouri,Cherif,Ben-Salah,Alaoui,Khelifi,Saidi,Tazi,Bennani,Hamdi
ir|Shirin,Parisa,Niloufar,Mahsa,Azadeh,Leila,Setareh,Kiana,Elnaz,Golnaz,Yasaman,Sahar,Negar,Mina|Arash,Kian,Dariush,Amir,Reza,Behnam,Farhad,Navid,Kaveh,Siavash,Milad,Babak|Hosseini,Ahmadi,Mohammadi,Karimi,Rezaei,Moradi,Jafari,Rahimi,Sadeghi,Kazemi,Ebrahimi,Shirazi,Tehrani,Farahani
il|Noa,Tamar,Shira,Maya,Yael,Adi,Talia,Michal,Avigail,Roni,Lior,Hila,Noga,Daniella|Itai,Noam,Eitan,Yonatan,Omer,Ariel,Uri,Amit,Daniel,Gal,Nadav,Ido|Cohen,Levi,Mizrahi,Peretz,Biton,Friedman,Avraham,Shapiro,Katz,Azoulay,Dahan,Ben-David,Malka,Gabay
ge|Nino,Tamar,Mariam,Ana,Salome,Ketevan,Natia,Elene,Nana,Lika,Tekla,Nutsa|Giorgi,Luka,Levan,Irakli,Nika,Saba,Zurab,Davit,Lasha,Sandro,Vakhtang,Beka|Beridze,Kapanadze,Gelashvili,Giorgadze,Maisuradze,Lomidze,Tsiklauri,Kvaratskhelia,Mchedlishvili,Japaridze,Abashidze,Chkheidze
tr|Zeynep,Elif,Defne,Ebru,Merve,Ayla,Selin,Ceren,Derya,Esra,Melis,Buse,Irem,Naz|Emre,Can,Mert,Kerem,Burak,Deniz,Baris,Arda,Kaan,Yusuf,Onur,Efe|Yilmaz,Kaya,Demir,Celik,Sahin,Yildiz,Aydin,Ozturk,Arslan,Dogan,Kilic,Aslan,Koc,Kurt,Polat
al|Elira,Arta,Besa,Drita,Era,Elona,Teuta,Vjosa,Anisa,Klea,Dafina,Jonida|Arben,Ilir,Besnik,Dritan,Endrit,Erion,Altin,Luan,Gent,Ardit,Klajdi,Flamur|Hoxha,Shehu,Gashi,Krasniqi,Berisha,Leka,Prifti,Dervishi,Kola,Marku,Basha,Gjoka
es|Lucia,Carmen,Paula,Alba,Marta,Irene,Sara,Nuria,Laia,Rocio,Noelia,Ainhoa,Elena,Claudia|Alvaro,Pablo,Hugo,Javier,Sergio,Marcos,Diego,Adrian,Iker,Raul,Mario,Ruben|Garcia,Martinez,Sanchez,Romero,Navarro,Serrano,Molina,Ortega,Delgado,Iglesias,Vidal,Moreno,Castro,Rubio
fr|Camille,Chloe,Lea,Manon,Ines,Juliette,Louise,Margaux,Clemence,Elise,Oceane,Mathilde|Antoine,Hugo,Louis,Theo,Jules,Baptiste,Maxime,Mathis,Clement,Lucas,Bastien,Remi|Martin,Bernard,Dubois,Laurent,Moreau,Lefebvre,Girard,Mercier,Fontaine,Rousseau,Blanchard,Chevalier,Leclerc,Garnier
de|Hannah,Lena,Marie,Johanna,Clara,Emilia,Greta,Frieda,Luisa,Paula,Katharina,Theresa,Magdalena,Sophie|Lukas,Jonas,Felix,Paul,Maximilian,Moritz,Finn,Tobias,Florian,Niklas,Simon,Fabian|Gruber,Huber,Bauer,Schmid,Steiner,Keller,Meier,Frei,Hofer,Berger,Fuchs,Baumann,Wolf,Brunner,Weber
nl|Sanne,Lotte,Fleur,Femke,Anouk,Lieke,Roos,Maud,Noor,Eline,Iris,Marijke,Tess,Jasmijn|Daan,Sem,Bram,Lars,Thijs,Jesse,Ruben,Milan,Sven,Joris,Niels,Stijn|De-Vries,Jansen,Bakker,Visser,Smit,Meijer,Mulder,De-Boer,Peeters,Janssens,Maes,Willems,Van-Dijk,Vermeulen
by|Alesia,Volha,Hanna,Daria,Katsiaryna,Nastassia,Yana,Palina,Maryna,Vera|Aliaksandr,Dzmitry,Siarhei,Maksim,Pavel,Yauhen,Ihar,Artsiom,Kiryl,Mikita|Kavaliou/Kavaliova,Ivanou/Ivanova,Navitski/Navitskaya,Zhuk,Karotki/Karotkaya,Marozau/Marozava,Kazlou/Kazlova,Savitski/Savitskaya,Klimovich,Lukashevich
bs|Amina,Lejla,Emina,Selma,Ajla,Merjem,Adna,Hana,Ena,Dzenana|Tarik,Adnan,Emir,Haris,Kenan,Mirza,Dino,Amar,Edin,Nermin|Hodzic,Hadzic,Begic,Delic,Kovacevic,Basic,Muratovic,Halilovic,Imamovic,Suljic,Mehic,Petrovic
bg|Ivana,Desislava,Gergana,Viktoria,Kalina,Raya,Teodora,Yoana,Simona,Boryana,Mila,Radostina|Georgi,Ivan,Dimitar,Nikolay,Martin,Kaloyan,Stefan,Boris,Viktor,Aleksandar,Plamen,Hristo|Ivanov/Ivanova,Georgiev/Georgieva,Dimitrov/Dimitrova,Petrov/Petrova,Nikolov/Nikolova,Stoyanov/Stoyanova,Todorov/Todorova,Angelov/Angelova,Hristov/Hristova,Iliev/Ilieva,Kolev/Koleva,Marinov/Marinova
hr|Ana,Petra,Lucija,Ivana,Mia,Nika,Marija,Lana,Dora,Klara,Tena,Iva|Luka,Ivan,Marko,Josip,Matej,Filip,Domagoj,Ante,Karlo,Borna,Tin,Niko|Horvat,Kovacevic,Babic,Maric,Juric,Novak,Knezevic,Vukovic,Markovic,Bozic,Pavlovic,Tomic
cz|Tereza,Eliska,Adela,Natalie,Barbora,Karolina,Lucie,Klara,Veronika,Kristyna,Anezka,Michaela|Jakub,Tomas,Vojtech,Ondrej,Matej,Adam,Lukas,Filip,Petr,Jan,Marek,David|Novak/Novakova,Svoboda/Svobodova,Dvorak/Dvorakova,Cerny/Cerna,Prochazka/Prochazkova,Kucera/Kucerova,Vesely/Vesela,Horak/Horakova,Nemec/Nemcova,Marek/Markova,Pospisil/Pospisilova,Hajek/Hajkova
dk|Freja,Ida,Emma,Sofie,Laura,Mathilde,Caroline,Astrid,Josefine,Signe,Maja,Karla|Frederik,Mads,Magnus,Emil,Mikkel,Rasmus,Oliver,Noah,Kasper,Anton,Viggo,Malthe|Jensen,Nielsen,Hansen,Pedersen,Andersen,Christensen,Larsen,Sorensen,Rasmussen,Madsen,Kristensen,Olsen
ee|Liis,Kadri,Maarja,Triin,Kertu,Liisa,Anu,Birgit,Hanna,Mari,Merle,Greta|Rasmus,Martin,Karl,Siim,Tanel,Kristjan,Markus,Taavi,Rain,Oskar,Mihkel,Priit|Tamm,Saar,Sepp,Magi,Kask,Kukk,Rebane,Ilves,Parn,Koppel,Lepik,Oja
fi|Aino,Emilia,Sofia,Helmi,Venla,Ella,Iida,Siiri,Anni,Kaisa,Minna,Noora|Eetu,Mikko,Juho,Onni,Aleksi,Ville,Antti,Elias,Joona,Lauri,Oskari,Santeri|Korhonen,Virtanen,Makinen,Nieminen,Makela,Hamalainen,Laine,Heikkinen,Koskinen,Jarvinen,Lehtonen,Salonen
gr|Eleni,Maria,Katerina,Sofia,Ioanna,Despina,Danai,Anna,Christina,Zoe,Athina,Myrto|Giorgos,Nikos,Dimitris,Kostas,Yannis,Alexandros,Panos,Stelios,Vasilis,Thanos,Michalis,Christos|Papadopoulos/Papadopoulou,Nikolaidis/Nikolaidou,Georgiou,Dimitriou,Ioannou,Pappas/Pappa,Vlachos/Vlachou,Angelopoulos/Angelopoulou,Christodoulou,Konstantinou,Makris/Makri,Economou
hu|Reka,Zsofia,Eszter,Hanna,Luca,Dora,Boglarka,Nora,Virag,Lili,Petra,Fanni|Bence,Mate,Levente,Adam,Balazs,Gergo,Daniel,Zoltan,Tamas,Aron,Marton,Botond|Nagy,Kovacs,Toth,Szabo,Horvath,Varga,Kiss,Molnar,Nemeth,Farkas,Balogh,Papp,Takacs,Juhasz
is|Gudrun,Sigridur,Katrin,Anna,Helga,Birta,Asta,Freyja,Eva,Hildur,Thora,Embla|Jon,Aron,Gunnar,Olafur,Einar,Kristjan,Stefan,Bjarki,Sindri,Arnar,Viktor,Dagur|Jonsson/Jonsdottir,Gunnarsson/Gunnarsdottir,Olafsson/Olafsdottir,Einarsson/Einarsdottir,Sigurdsson/Sigurdardottir,Magnusson/Magnusdottir,Kristjansson/Kristjansdottir,Stefansson/Stefansdottir,Arnarson/Arnarsdottir,Helgason/Helgadottir
ie|Aoife,Saoirse,Niamh,Ciara,Caoimhe,Roisin,Sinead,Orla,Clodagh,Eimear,Maeve,Aisling|Cian,Oisin,Conor,Sean,Darragh,Fionn,Eoin,Cillian,Padraig,Ronan,Declan,Liam|Murphy,Kelly,O'Sullivan,Walsh,Byrne,Ryan,O'Connor,Doyle,McCarthy,Gallagher,Kennedy,Lynch,Nolan,Brennan
it|Giulia,Chiara,Martina,Alessia,Francesca,Sofia,Aurora,Giorgia,Elisa,Beatrice,Ginevra,Serena,Ilaria,Viola|Lorenzo,Matteo,Alessandro,Francesco,Davide,Leonardo,Riccardo,Tommaso,Andrea,Gabriele,Simone,Marco|Rossi,Russo,Ferrari,Esposito,Bianchi,Romano,Colombo,Ricci,Marino,Greco,Conti,Gallo,Fontana,Costa
lv|Liga,Elina,Anna,Laura,Ilze,Madara,Kristine,Marta,Evelina,Santa|Janis,Edgars,Kristaps,Martins,Roberts,Andris,Rihards,Artis,Toms,Emils|Berzins/Berzina,Kalnins/Kalnina,Ozolins/Ozolina,Jansons/Jansone,Liepins/Liepina,Krumins/Krumina,Balodis/Balode,Eglitis/Eglite,Petersons/Petersone,Zarins/Zarina
lt|Gabija,Austeja,Ugne,Ieva,Emilija,Greta,Rugile,Kotryna,Viktorija,Egle|Lukas,Matas,Jonas,Mantas,Tomas,Domantas,Rokas,Paulius,Karolis,Justas|Kazlauskas/Kazlauskaite,Petrauskas/Petrauskaite,Jankauskas/Jankauskaite,Stankevicius/Stankeviciute,Butkus/Butkute,Zukauskas/Zukauskaite,Urbonas/Urbonaite,Navickas/Navickaite,Rimkus/Rimkute,Balciunas/Balciunaite
mt|Maria,Martina,Francesca,Kristina,Amy,Rebecca,Elena,Bettina,Claire,Ylenia|Luke,Matthew,Karl,Andre,Clayton,Neil,Jean,Kurt,Matthias,Ryan|Borg,Camilleri,Vella,Farrugia,Zammit,Galea,Micallef,Grech,Attard,Spiteri,Azzopardi,Mifsud
sr|Milica,Jovana,Ana,Teodora,Katarina,Marija,Nevena,Tijana,Sara,Dunja,Mina,Ivana|Nikola,Stefan,Marko,Luka,Milos,Aleksandar,Vuk,Filip,Uros,Dusan,Nemanja,Ognjen|Jovanovic,Petrovic,Nikolic,Markovic,Djordjevic,Stojanovic,Ilic,Stankovic,Pavlovic,Milosevic,Popovic,Radovic
mk|Elena,Marija,Ana,Simona,Ivana,Teodora,Sara,Kristina,Bojana,Angela|Stefan,Filip,Goran,Darko,Martin,Bojan,Igor,Kiril,Nikola,Viktor|Stojanovski/Stojanovska,Petrovski/Petrovska,Nikolovski/Nikolovska,Trajkovski/Trajkovska,Ristovski/Ristovska,Jovanovski/Jovanovska,Dimitrievski/Dimitrievska,Angelovski/Angelovska,Georgievski/Georgievska,Iliev/Ilieva
no|Ingrid,Nora,Thea,Sara,Ida,Maren,Silje,Solveig,Hedda,Amalie,Tuva,Live|Henrik,Magnus,Sander,Jonas,Eirik,Sondre,Lars,Mathias,Tobias,Hakon,Sindre,Aksel|Hansen,Johansen,Olsen,Larsen,Andersen,Nilsen,Kristiansen,Berg,Haugen,Dahl,Lund,Solberg
pl|Zofia,Julia,Maja,Zuzanna,Aleksandra,Natalia,Wiktoria,Oliwia,Kinga,Magdalena,Agnieszka,Weronika|Jakub,Kacper,Mateusz,Szymon,Filip,Piotr,Bartosz,Kamil,Michal,Wojciech,Dawid,Igor|Kowalski/Kowalska,Nowak,Wisniewski/Wisniewska,Wojcik,Kaminski/Kaminska,Lewandowski/Lewandowska,Zielinski/Zielinska,Szymanski/Szymanska,Wozniak,Dabrowski/Dabrowska,Mazur,Krawczyk
pt|Beatriz,Matilde,Leonor,Mariana,Carolina,Ines,Francisca,Joana,Madalena,Rita,Catarina,Sofia|Joao,Tiago,Duarte,Goncalo,Afonso,Diogo,Miguel,Rodrigo,Martim,Tomas,Andre,Pedro|Silva,Santos,Ferreira,Pereira,Oliveira,Costa,Rodrigues,Martins,Sousa,Fernandes,Lopes,Marques,Almeida,Ribeiro
ro|Andreea,Ioana,Maria,Elena,Alexandra,Bianca,Diana,Raluca,Teodora,Daria,Mihaela,Ilinca|Andrei,Mihai,Alexandru,Stefan,Vlad,Radu,Cristian,Bogdan,Matei,Ionut,Darius,Tudor|Popescu,Ionescu,Popa,Rusu,Dumitru,Stan,Munteanu,Ciobanu,Moldovan,Matei,Lupu,Ceban
ru|Anastasia,Daria,Ekaterina,Polina,Ksenia,Alina,Sofia,Varvara,Milana,Yulia,Vera,Elizaveta,Irina,Kira|Dmitry,Maxim,Artem,Nikita,Alexei,Ivan,Mikhail,Kirill,Roman,Egor,Andrei,Timofey|Ivanov/Ivanova,Smirnov/Smirnova,Kuznetsov/Kuznetsova,Popov/Popova,Volkov/Volkova,Sokolov/Sokolova,Morozov/Morozova,Lebedev/Lebedeva,Kozlov/Kozlova,Novikov/Novikova,Orlov/Orlova,Belov/Belova,Vinogradov/Vinogradova,Pavlov/Pavlova
sk|Kristina,Zuzana,Lenka,Simona,Katarina,Nina,Ema,Viktoria,Dominika,Timea|Martin,Samuel,Michal,Tomas,Juraj,Patrik,Matus,Peter,Richard,Andrej|Kovac/Kovacova,Varga/Vargova,Toth/Tothova,Balaz/Balazova,Molnar/Molnarova,Lukac/Lukacova,Novotny/Novotna,Polak/Polakova,Hudak/Hudakova,Krajci/Krajciova
si|Nika,Eva,Zala,Lara,Ana,Neza,Tjasa,Manca,Spela,Katja|Luka,Jan,Nejc,Ziga,Matic,Rok,Anze,Jaka,Tilen,Gasper|Novak,Horvat,Kovacic,Krajnc,Zupancic,Potocnik,Mlakar,Kos,Vidmar,Golob,Turk,Bozic
se|Astrid,Elsa,Alva,Maja,Wilma,Ebba,Linnea,Saga,Agnes,Tuva,Freja,Moa|Erik,Axel,Oscar,Gustav,Viktor,Elias,Hugo,Anton,Albin,Isak,Nils,Filip|Andersson,Johansson,Karlsson,Nilsson,Eriksson,Larsson,Svensson,Lindberg,Lindqvist,Berglund,Sandberg,Holm
ua|Olena,Oksana,Kateryna,Sofiia,Yaryna,Daryna,Solomiia,Yuliia,Anna,Khrystyna,Zlata,Bohdana|Andriy,Taras,Bohdan,Oleksandr,Danylo,Maksym,Yaroslav,Artem,Nazar,Denys,Ostap,Roman|Shevchenko,Kovalenko,Bondarenko,Tkachenko,Kravchenko,Melnyk,Kovalchuk,Lysenko,Petrenko,Moroz,Marchenko,Savchenko
en|Charlotte,Amelia,Lucy,Emily,Grace,Ruby,Isla,Ella,Harper,Olivia,Zoe,Hannah|Jack,Oliver,Harry,Noah,James,Ethan,Mason,Cooper,Liam,Thomas,Riley,Lachlan|Wilson,Taylor,Walker,Harris,Clark,Scott,Edwards,Cooper,Morgan,Hughes,Mitchell,Anderson
cb|Shanice,Keisha,Alicia,Simone,Tamara,Renee,Kadeem,Danielle,Asha,Janelle,Tiana,Rochelle,Kimani,Latoya|Jermaine,Andre,Tyrone,Dwayne,Marlon,Kemar,Shaquille,Romario,Jaden,Devon,Omari,Kyle|Joseph,Williams,Charles,Campbell,Baptiste,Francis,Alexander,Clarke,Brathwaite,Thomas,Edwards,Lewis,Pierre,Grant,Henry
ht|Widline,Fabiola,Nadege,Mirlande,Guerline,Rose,Daphnee,Marjorie,Esther,Islande|Wilson,Jean,Frantz,Ricardo,Stanley,Reginald,Duckens,Kervens,Jeff,Emmanuel|Jean,Pierre,Joseph,Louis,Charles,Toussaint,Desir,Etienne,Baptiste,Dorival,Celestin,Augustin
la|Valentina,Camila,Sofia,Daniela,Mariana,Gabriela,Isabella,Lucia,Natalia,Alejandra,Fernanda,Ximena,Antonella,Paola,Renata,Catalina|Santiago,Mateo,Sebastian,Matias,Nicolas,Diego,Andres,Emiliano,Joaquin,Carlos,Javier,Felipe,Tomas,Rodrigo|Gonzalez,Rodriguez,Lopez,Perez,Ramirez,Torres,Flores,Rivera,Gomez,Diaz,Vargas,Rojas,Herrera,Castillo,Mendoza,Reyes,Morales,Ortiz
mx|Guadalupe,Regina,Itzel,Yaretzi,Montserrat,Citlali,Jimena,Frida|Emilio,Leonardo,Jose,Luis,Alejandro,Eduardo,Cuauhtemoc,Ricardo|Hernandez,Garcia,Cruz,Aguilar,Juarez,Guerrero,Salazar,Estrada
an|Killa,Nayra,Wayra,Illari,Sami,Urpi,Yolanda,Milagros|Inti,Amaru,Wilmer,Edwin,Rumi,Freddy,Ronald,Jhon|Quispe,Mamani,Condori,Huaman,Choque,Guaman,Chavez,Apaza
ptaf|Edna,Sonia,Nayara,Celma,Marisa,Yola,Elisangela,Neide,Vanda,Jandira,Ivone,Leila|Edson,Nelson,Gelson,Helder,Wilson,Mauro,Ailton,Osvaldo,Carlos,Djalma,Telmo,Ivo|Dos-Santos,Neto,Andrade,Tavares,Monteiro,Lopes,Evora,Fortes,Domingos,Manuel,Cardoso,Semedo,Varela,Gomes
bj|Afi,Akouvi,Sena,Fifame,Mawuena,Essi,Adjoa,Grace,Prisca,Estelle|Koffi,Kossi,Sena,Romuald,Wilfried,Kodjo,Fabrice,Mawuli,Serge,Yao|Hounkpatin,Adjovi,Dossou,Agbossou,Houngbo,Koudjo,Ahouansou,Zinsou,Gnonlonfoun,Amoussou
bw|Lorato,Boitumelo,Naledi,Kelebogile,Gorata,Masego,Tshepo,Onalenna,Refilwe,Amantle|Kagiso,Thabo,Tebogo,Mpho,Kabelo,Letsile,Lesego,Katlego,Tumelo,Oratile|Molefe,Mogotsi,Modise,Seretse,Motsumi,Kgosi,Tau,Phiri,Moeti,Masire
bf|Aminata,Awa,Mariam,Rasmata,Fatimata,Salimata,Adjaratou,Alimata,Safiatou,Balkissa|Issa,Moussa,Adama,Boukary,Abdoul,Souleymane,Idrissa,Yacouba,Hamidou,Seydou|Ouedraogo,Sawadogo,Traore,Kabore,Zongo,Compaore,Ilboudo,Sanou,Nikiema,Tapsoba
rw|Aline,Diane,Ineza,Keza,Uwase,Gisele,Teta,Divine,Ornella,Sandrine,Mutesi,Clarisse|Eric,Patrick,Jean,Yves,Bruce,Kevin,Cedric,Olivier,Fabrice,Aime,Gael,Thierry|Mukamana,Uwimana,Habimana,Niyonzima,Mugisha,Ndayishimiye,Nshimirimana,Ingabire,Hakizimana,Iradukunda,Nkurunziza,Irakoze
cm|Mireille,Sandrine,Carine,Clarisse,Nadege,Vanessa,Larissa,Bih,Manka,Ngozi|Samuel,Joel,Eric,Cedric,Patrick,Rigobert,Achille,Boris,Loic,Yannick|Mbarga,Nkeng,Fotso,Kamga,Eto'o,Ngono,Tchoumi,Abega,Njoya,Biya,Ndongo,Talla
ce|Grace,Sylvie,Nadia,Prisca,Eugenie,Flora,Clementine,Josiane|Junior,Freddy,Habib,Eloge,Thierry,Cedric,Brice,Arnaud|Kolingba,Yakete,Gbaguidi,Ngaissona,Zoumana,Mabada,Koyagbele,Dondra,Ngoma,Bozize
td|Achta,Mariam,Halime,Zara,Khadidja,Amina,Fatime,Hawa|Mahamat,Idriss,Abakar,Hassan,Adoum,Oumar,Brahim,Ali|Deby,Abdoulaye,Moussa,Djimadoum,Ngarlejy,Saleh,Abderaman,Mbaye,Issa,Allafi
km|Zaina,Moina,Faouzia,Nassuria,Echati,Salima,Hadidja,Roukia|Said,Ali,Nadjim,Faiz,Youssouf,Mohamed,Kassim,Anli|Abdallah,Mohamed,Soilihi,Ahamada,Mze,Bacar,Djoumoi,Hamadi,Combo,Athoumani
cd|Grace,Naomie,Merveille,Fallone,Dorcas,Gloria,Ruth,Exaucee,Plamedi,Benedicte|Cedric,Merveil,Junior,Dieumerci,Chancel,Glody,Yannick,Heritier,Fiston,Jordan|Kabongo,Mbemba,Ilunga,Tshibanda,Mukendi,Kalala,Makiese,Bakambu,Nzuzi,Malonga,Massamba,Loemba
ci|Aya,Affoue,Adjoua,Akissi,Mariam,Fanta,Amenan,Ahou,Josiane,Maimouna|Yao,Kouame,Konan,Serge,Didier,Salomon,Wilfried,Koffi,Ibrahim,Cheick|Kouassi,Kone,Toure,Bamba,Coulibaly,N'Guessan,Yao,Gnagne,Zadi,Diomande
so|Hodan,Ifrah,Ayaan,Hibaq,Sagal,Fadumo,Nasteho,Deqa,Ubah,Idil|Abdi,Mahad,Liban,Guled,Yonis,Sahal,Bilan,Zakariye,Ayanle,Farhan|Warsame,Abdi,Farah,Hassan,Jama,Osman,Duale,Guedi,Elmi,Waberi,Mohamud,Ali
gq|Raquel,Consuelo,Leticia,Maribel,Trinidad,Nieves,Esperanza,Milagrosa|Emilio,Javier,Basilio,Santiago,Ruben,Pedro,Pablo,Felipe|Obiang,Nsue,Ondo,Mba,Nguema,Edjang,Esono,Ela,Bela,Micha
er|Helen,Saba,Semhar,Luwam,Rahwa,Feven,Winta,Selam|Daniel,Yonas,Filmon,Merhawi,Robel,Samuel,Natnael,Biniam|Tesfay,Ghebremedhin,Kidane,Haile,Tekle,Habte,Berhane,Woldu,Ghirmay,Araya
sz|Nomcebo,Temalangeni,Siphesihle,Nokuthula,Lindiwe,Gugu,Phindile,Thandeka|Sibusiso,Bongani,Mandla,Sandile,Musa,Menzi,Lwazi,Themba|Dlamini,Nkosi,Simelane,Mamba,Shongwe,Maseko,Zwane,Magagula,Hlophe,Motsa
et|Hana,Bethlehem,Tigist,Meron,Selam,Mahlet,Liya,Rahel,Eden,Kidist,Hiwot,Saron|Dawit,Abel,Yared,Henok,Nahom,Bereket,Tewodros,Kaleb,Mikias,Ermias,Biruk,Yohannes|Tesfaye,Bekele,Haile,Alemu,Girma,Tadesse,Kebede,Abebe,Getachew,Mulugeta,Worku,Desta
ga|Murielle,Prisca,Larissa,Annie,Stella,Chimene,Leticia,Ornella|Pierre,Didier,Axel,Bruno,Ulrich,Guelor,Lloyd,Steeve|Ndong,Obame,Mba,Nguema,Moussavou,Mboumba,Boussougou,Koumba,Bongo,Nzamba
sn|Awa,Fatou,Ndeye,Khady,Aissatou,Mame,Coumba,Sokhna,Binta,Mariama,Adama,Rokhaya|Mamadou,Ousmane,Cheikh,Ibrahima,Modou,Babacar,Lamine,Alioune,Pape,Moustapha,Assane,Ebrima|Diop,Ndiaye,Fall,Sow,Ba,Gueye,Sarr,Faye,Diallo,Seck,Jallow,Ceesay,Mbaye,Sy
gh|Ama,Akosua,Abena,Efua,Esi,Adwoa,Yaa,Afia,Akua,Naana,Maame,Serwaa|Kwame,Kofi,Kwesi,Yaw,Kwabena,Kojo,Nana,Ebo,Kweku,Fiifi,Akwasi,Papa|Mensah,Owusu,Boateng,Asante,Osei,Appiah,Agyeman,Addo,Ofori,Amoah,Danso,Sarpong
ml|Kadiatou,Oumou,Aminata,Fanta,Djeneba,Assitan,Nana,Rokia,Hawa,Maimouna|Moussa,Amadou,Bakary,Sekou,Modibo,Youssouf,Drissa,Adama,Salif,Boubacar|Keita,Traore,Coulibaly,Diarra,Sissoko,Toure,Camara,Dembele,Konate,Sangare,Kante,Doumbia
gn|Mariama,Hadja,Aicha,Fatoumata,Saran,Bintou,Ramata,Makale|Alpha,Mamady,Naby,Thierno,Ibrahima,Mohamed,Aboubacar,Lansana|Bah,Barry,Conde,Sylla,Soumah,Bangoura,Balde,Diallo,Cisse,Kourouma
ke|Wanjiku,Achieng,Akinyi,Njeri,Makena,Zawadi,Wambui,Nyambura,Atieno,Chebet,Faith,Mercy|Kamau,Otieno,Kipchoge,Mwangi,Ochieng,Brian,Kevin,Kiprono,Njoroge,Omondi,Dennis,Victor|Odhiambo,Wanjala,Kariuki,Njuguna,Kimani,Mutua,Cheruiyot,Ouma,Wafula,Gitau,Maina,Barasa
ls|Palesa,Lerato,Mpho,Limpho,Nthabiseng,Relebohile,Puleng,Keketso|Thabo,Tumelo,Teboho,Lebohang,Tsepo,Katleho,Khotso,Retselisitsoe|Mokoena,Mohapi,Molapo,Letsie,Ramaema,Moshoeshoe,Tau,Sello,Khumalo,Nthako
lr|Princess,Patience,Comfort,Hawa,Marie,Blessing,Miatta,Musu|Emmanuel,Prince,Joseph,Abraham,Varney,Alvin,Saah,Moses|Johnson,Kollie,Flomo,Cooper,Weah,Kamara,Dolo,Tarr,Barclay,Togba
md|Voahangy,Hanitra,Lalao,Fara,Miora,Soa,Tiana,Noro,Haingo,Ony|Hery,Tojo,Andry,Rado,Faly,Mamy,Njaka,Solofo,Toky,Lova|Rakoto,Rabe,Randria,Rasoa,Razafy,Ravelo,Andriamana,Ratsima,Rajaona,Ramana
mw|Chikondi,Thokozani,Tadala,Mphatso,Tiyamike,Chisomo,Alinafe,Takondwa|Kondwani,Limbani,Blessings,Yamikani,Dalitso,Mayamiko,Gift,Wongani|Banda,Phiri,Mwale,Chirwa,Nyirenda,Gondwe,Kachale,Mbewe,Chisale,Msiska
mz|Celia,Graca,Lurdes,Neyma,Telma,Dulce,Yara,Marlene|Armando,Elias,Clesio,Nelson,Edson,Mario,Reinildo,Zeca|Machel,Mondlane,Chissano,Macuacua,Sitoe,Langa,Cossa,Tembe,Nhantumbo,Mucavele
na|Ndapewa,Selma,Hilya,Martha,Naita,Frieda,Ndahafa,Loide|Tangeni,Panduleni,Immanuel,Petrus,Deon,Simon,Festus,Ryan|Shikongo,Nangolo,Amupolo,Haufiku,Iipinge,Hamutenya,Kandjii,Beukes,Nghidinwa,Shilongo
ne|Hadiza,Rahila,Zeinabou,Aichatou,Balkissa,Mariama,Nafissa,Ramatou|Issoufou,Moussa,Abdou,Harouna,Salifou,Ibrahim,Mahaman,Yacouba|Maiga,Amadou,Garba,Oumarou,Hamani,Souley,Issaka,Tahirou,Adamou,Seyni
ng|Chioma,Adaeze,Ngozi,Folake,Yetunde,Ifeoma,Temitope,Amaka,Zainab,Halima,Funmilayo,Oluchi,Simisola,Ebere|Chinedu,Emeka,Tunde,Segun,Femi,Obinna,Ikenna,Kelechi,Musa,Yusuf,Damilola,Tobi,Uche,Ayodele|Okafor,Adeyemi,Okonkwo,Balogun,Eze,Nwosu,Abiola,Bello,Ibrahim,Ogunleye,Obi,Adebayo,Umar,Chukwu
sl|Isatu,Fatmata,Mariatu,Kadiatu,Hawa,Adama,Zainab,Memunatu|Mohamed,Alhaji,Foday,Sorie,Abu,Ishmael,Santigie,Osman|Kamara,Sesay,Koroma,Conteh,Bangura,Kargbo,Turay,Mansaray,Jalloh,Fofanah
za|Thandi,Nomvula,Zanele,Lerato,Ayanda,Nokuthula,Precious,Anele,Zinhle,Khanyi,Lindiwe,Busisiwe|Sipho,Thabo,Lwazi,Sizwe,Bongani,Themba,Siyabonga,Mandla,Kagiso,Ntando,Andile,Vusi|Dlamini,Nkosi,Ndlovu,Khumalo,Mokoena,Zulu,Mthembu,Botha,Naidoo,Van-Wyk,Sithole,Molefe
ss|Nyakim,Achol,Ayen,Nyandeng,Abuk,Adut,Nyabol,Akuol|Deng,Garang,Majok,Kuol,Bol,Manyang,Ater,Machar|Deng,Kuol,Lual,Garang,Akol,Mayen,Dut,Ajak,Malual,Chol
tz|Neema,Zuhura,Rehema,Amani,Upendo,Asha,Mwajuma,Tumaini,Saida,Hawa|Juma,Baraka,Hamisi,Rajabu,Emmanuel,Salum,Abdallah,Frank,Said,Joseph|Mushi,Mwakyusa,Massawe,Kimaro,Komba,Mrisho,Shayo,Lyimo,Msuya,Ngowi,Mbwana,Kweka
ug|Namukasa,Nakato,Babirye,Achen,Nalubega,Sharon,Patricia,Nabirye,Kemigisha,Atim|Kato,Wasswa,Okello,Mukasa,Brian,Ivan,Opio,Tumusiime,Ronald,Isaac|Ssali,Musoke,Kizza,Ochieng,Lubega,Mugisha,Namuli,Byaruhanga,Okot,Kiggundu
zm|Mutinta,Chanda,Natasha,Bwalya,Mwansa,Thandiwe,Chipo,Lweendo|Mulenga,Chola,Kabwe,Mwila,Kelvin,Musonda,Joseph,Lubinda|Banda,Phiri,Mwansa,Tembo,Zulu,Mumba,Sakala,Chilufya,Lungu,Daka
zw|Tariro,Rudo,Chiedza,Nyasha,Ruvimbo,Tendai,Kudzai,Vimbai,Rutendo,Tsitsi|Tatenda,Tinashe,Farai,Takudzwa,Simbarashe,Munashe,Tapiwa,Kudakwashe,Blessing,Tawanda|Moyo,Ncube,Sibanda,Dube,Chikwava,Mutasa,Marufu,Nyathi,Gumbo,Chigumba,Mpofu,Zhou
fj|Mere,Litia,Salote,Ana,Vani,Losalini,Adi,Kelera|Josua,Semi,Waisale,Jone,Vilimoni,Ratu,Peni,Apisai|Vakatawa,Tuisova,Nadolo,Ravouvou,Koroi,Waqa,Tikoirotuma,Naulu,Botia,Seru
mi|Tekarei,Neia,Rosalina,Lanie,Hermina,Kiana,Marlina,Tessie,Emi,Darlene|Kiritome,Tekaai,Jayson,Rino,Marson,Kaleb,Jeson,Elmer,Bwebwe,Dale|Tabai,Teitiota,Kabua,Nena,Tito,Remengesau,Keke,Harris,Adeang,Lokboj,Sigrah,Rengiil
mo|Aroha,Mereana,Anahera,Kahurangi,Marama,Hinemoa,Ngaio,Tui|Nikau,Tane,Wiremu,Rawiri,Manaia,Kauri,Ariki,Hemi|Ngata,Parata,Tamihana,Henare,Walker,Rangi,Paki,Tawhiri
pg|Lucy,Grace,Vavine,Kila,Dorothy,Hane,Rose,Joycelyn,Mary,Delilah|Peter,Michael,Kato,David,Justin,Paul,Mea,John,Billy,Tony|Kila,Vagi,Toua,Kapi,Aruai,Namaliu,Sogavare,Maelanga,Tahi,Kemakeza,Wari,Morea
ws|Sina,Leilani,Tala,Moana,Lagi,Masina,Fetu,Talia,Lupe,Malia|Tavita,Sione,Ioane,Manu,Iosefa,Malakai,Tama,Fetu,Lote,Penitoa|Tuilagi,Leota,Faleolo,Malietoa,Sopoaga,Tuiasosopo,Lesa,Ioane,Tuala,Fonoti,Paeniu,Taape
to|Mele,Ana,Lupe,Sela,Siosiana,Kalolaine,Latai,Ofa|Sione,Viliami,Siaosi,Tevita,Semisi,Paula,Mosese,Taniela|Taufa,Vaipulu,Tupou,Fifita,Fonua,Havili,Moala,Latu,Pohiva,Tapueluelu
vu|Leitau,Marie,Annie,Leimara,Roselyn,Votausi,Elodie,Lesaruru|Willie,Tom,Jean,Kalo,Andre,Moses,Joe,Sam|Natapei,Kalsakau,Tari,Regenvanu,Lini,Salwai,Kilman,Molisa,Toa,Carlot`;
const CTY={},CTY_REG={},CTY_SX={}; // code → {n,th,sk}; region → codes; feminine family name → masculine
const CTY_REG_TH={'East Asia':'เอเชียตะวันออก','Southeast Asia':'เอเชียตะวันออกเฉียงใต้','South Asia':'เอเชียใต้','Central Asia':'เอเชียกลาง','Middle East':'ตะวันออกกลางและคอเคซัส','Europe':'ยุโรป','North America & Caribbean':'อเมริกาเหนือและแคริบเบียน','South America':'อเมริกาใต้','Africa':'แอฟริกา','Oceania':'โอเชียเนีย','Additional':'เพิ่มเติม'};
const CTY_T=(en,th)=>UIP.lang=='th'?th:en;
{const P={};CTY_NM.split('\n').forEach(l=>{const[id,f,m,s]=l.split('|');const F=[],M=[];s.split(',').forEach(x=>{const[a,b]=x.split('/');M.push(a);F.push(b||a);if(b)CTY_SX[b]=a});P[id]={f:f.split(','),m:m.split(','),s:F}});
 P.in={f:NAT.IN.g,m:GDR_MN.IN,s:NAT.IN.f};P.br={f:NAT.BR.g,m:['Joao','Pedro','Gabriel','Lucas','Matheus','Rafael','Thiago','Bruno','Caio','Vitor','Enzo','Felipe'],s:NAT.BR.f};P.kr={f:NAT.KR.g,m:GDR_MN.KR,s:NAT.KR.f};
 const U=L=>[...new Set(L)];let reg='';
 CTY_ROWS.split('\n').forEach(l=>{if(l[0]=='#'){reg=l.slice(1);CTY_REG[reg]=[];return}
  const[k,n,th,dem,pl,sk]=l.split('|'),Q=(pl||'').split(',').filter(Boolean).map(x=>P[x]);CTY_REG[reg].push(k);
  if(!NAT[k])NAT[k]={n,dem,g:U(Q.flatMap(p=>p.f)),f:U(Q.flatMap(p=>p.s))};
  if(Q.length)GDR_MN[k]=U(Q.flatMap(p=>p.m));
  AU_FLAG[k]=AU_FLAG[k]||String.fromCodePoint(...[...k].map(c=>127397+c.charCodeAt(0)));
  CTY[k]={n:NAT[k].n,th,sk:sk||''};
  try{if(!I18N_TH[NAT[k].n])I18N_TH[NAT[k].n]=th;if(!I18N_TH[NAT[k].dem])I18N_TH[NAT[k].dem]=th}catch(e){}});
 // heritage communities: neighbours from the same region
 Object.values(CTY_REG).forEach(L=>L.forEach((k,i)=>{if(!AU_HER[k])AU_HER[k]=[1,2,3,4].map(d=>L[(i+d)%L.length]).filter(x=>x!=k&&x!='JP')}));
 CTY_REG.Additional=['TW','HK'];CTY.TW={n:'Taiwan',th:'ไต้หวัน',sk:''};CTY.HK={n:'Hong Kong',th:'ฮ่องกง',sk:''};
 Object.keys(AU_CC).forEach(k=>delete AU_CC[k]);Object.assign(AU_CC,CTY_REG);
 CFG.aud.country.d='One chosen country out of 195, possible UR';
 try{I18N_TH[CFG.aud.country.d]='เลือกหนึ่งประเทศจาก 195 ประเทศ มีโอกาสพบ UR'}catch(e){}}
const ctyN=k=>CTY[k]?CTY_T(CTY[k].n,CTY[k].th):NAT[k].n;

// ---- backgrounds ----------------------------------------------------------------------------------------------------------------
// Japan as the chosen country: mostly Japanese, some with heritage from another country
{const f=auBgCountry;auBgCountry=function(C){if(C!='JP')return f.apply(this,arguments);if(Math.random()<.85)return{cat:'jp',nat:'JP',nat2:null,her:null,herc:null,nm:()=>auNm('JP')};
  const X=auP(['KR','CN','PH','US','BR','TH','VN','UK','FR','AU']);return{cat:'half',nat:'JP',nat2:null,her:auDem(X),herc:['JP',X],nm:()=>auMixName(['JP',X])}}}
// Worldwide Audition: half of the foreign applicants come from anywhere in the full list
{const L=Object.keys(CTY).filter(k=>k!='JP'),f=genBg;genBg=function(t){const b=f.apply(this,arguments);if(t!='world'||b.cat!='foreign'||Math.random()<.5)return b;const C=auP(L);return{cat:'foreign',nat:C,nat2:null,her:null,herc:null,nm:()=>auUnique(()=>auNm(C))}}}
// male applicants: masculine family name form, and the family name of cultures that write it first
{const f=gdrMaleName;gdrMaleName=function(nm,nat,U){let w=String(nm||'').trim().split(/\s+/);if((nat=='VN'||nat=='KH')&&w.length>1&&NAT[nat].f.includes(w[0]))w=[w[1],w[0]];
  const l=w.length-1;if(l>0&&CTY_SX[w[l]])w[l]=CTY_SX[w[l]];return f.call(this,w.join(' '),nat,U)}}
// natural skin tones per region: the shared tones (0–4) and deeper custom ones
const CTY_SK={M:[1,2,2,3,3,4],L:[1,2,3,3,4,4,'#d3a27e'],S:[3,4,4,'#d3a27e','#bd8a66','#a27252'],C:[4,'#c9976f','#b07c58','#94643f','#7b5138','#664230'],A:['#b98562','#a06f4e','#8a5c40','#754c35','#64402d','#573727'],P:[4,'#d3a27e','#c08c66','#a97653','#94654a']};
{const f=confirmAud;confirmAud=function(){const a=AU(),had=(S.auds||[]).some(x=>x.id==a.sid),r=f.apply(this,arguments);try{const ss=had?null:S.auds.find(x=>x.id==a.sid);let n=0;if(ss)ss.cands.forEach(c=>{const m=c.m;if(!m||!m.ap)return;const k=auP(Array.isArray(m.herc)&&m.herc.length?m.herc:[m.nat]),T=CTY[k]&&CTY_SK[CTY[k].sk];if(!T)return;const v=auP(T);if(typeof v=='string')m.ap.skx=v;else{m.ap.sk=v;delete m.ap.skx}n++});if(n)render()}catch(e){console.error('cty',e)}return r}}

// ---- country picker: search, regions, random ----------------------------------------------------------------------------------------
const ctyQ=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
function ctyFilter(){const b=$('.ctybox');if(!b)return;const q=ctyQ(ui.ctq),rg=ui.ctr||'';let n=0;b.querySelectorAll('.ctyreg').forEach(R=>{let v=0;const ok=q||!rg||R.dataset.r==rg;R.querySelectorAll('button').forEach(x=>{const s=ok&&(!q||x.dataset.s.includes(q));x.hidden=!s;if(s)v++});R.hidden=!v;n+=v});const e=$('.ctynone');if(e)e.hidden=n>0}
function ctyReg(r){ui.ctr=r;ui.ctq='';ui.cts=0;render()}
function ctyRandom(){const L=ui.ctr&&AU_CC[ui.ctr]?AU_CC[ui.ctr]:Object.keys(CTY);ui.ctq='';auCC(pick(L));const e=document.querySelector('.ctybox .b.p');if(e){const b=e.closest('.ctybox');b.scrollTop=e.offsetTop-b.offsetTop-60}}
auCountryHtml=function(a){const T=CFG.aud.country,c=a.cc,rg=ui.ctr||'';
 const sel=!c?CTY_T('Select a country to continue.','เลือกประเทศเพื่อดำเนินการต่อ'):`${CTY_T('Selected','เลือกแล้ว')}: <b>${AU_FLAG[c]} ${esc(ctyN(c))}</b>`,
  mix=!c?'':c=='JP'?CTY_T('Most candidates are Japanese; some have heritage from another country.','ผู้สมัครส่วนใหญ่เป็นคนญี่ปุ่น บางคนมีเชื้อสายประเทศอื่น'):CTY_T(`Most candidates are ${auDem(c)}; some are half-Japanese or have other backgrounds.`,`ผู้สมัครส่วนใหญ่มาจาก${ctyN(c)} บางคนเป็นลูกครึ่งญี่ปุ่นหรือมีพื้นเพอื่น`);
 return`<div class="c aucc"><h3>🌏 ${CTY_T('Country Audition — choose from 195 countries','ออดิชันระดับประเทศ — เลือกได้ 195 ประเทศ')}</h3><p class="st">${CTY_T(`Cost ${yen(T.base)} + ${yen(T.per)} per candidate`,`ค่าใช้จ่าย ${yen(T.base)} + ${yen(T.per)} ต่อผู้สมัคร`)}</p>
 <div>${['UR','SR','R','N'].map(r=>`<span class="tag rr${r}">${r} ${audW('country')[r]}%</span>`).join('')}</div>
 <div class="row ctybar"><input type="search" class="ctyin" placeholder="${CTY_T('Search country (Thai or English)','ค้นหาประเทศ (ไทยหรืออังกฤษ)')}" value="${esc(ui.ctq||'')}" oninput="ui.ctq=this.value;ctyFilter()"><select aria-label="${CTY_T('Region','ภูมิภาค')}" onchange="ctyReg(this.value)"><option value="">${CTY_T('All regions','ทุกภูมิภาค')}</option>${Object.keys(AU_CC).map(r=>`<option value="${r}" ${rg==r?'selected':''}>${CTY_T(r,CTY_REG_TH[r])} (${AU_CC[r].length})</option>`).join('')}</select><button class="b s" onclick="ctyRandom()">🎲 ${CTY_T('Random','สุ่มประเทศ')}</button></div>
 <div class="ctybox" onscroll="ui.cts=this.scrollTop">${Object.entries(AU_CC).map(([r,L])=>`<div class="ctyreg" data-r="${r}"><h4>${CTY_T(r,CTY_REG_TH[r])}</h4><div class="aucg">${[...L].sort((x,y)=>ctyN(x).localeCompare(ctyN(y),UIP.lang=='th'?'th':'en')).map(k=>`<button class="b s ${c==k?'p':''}" data-c="${k}" data-s="${esc(ctyQ(CTY[k].n+' '+CTY[k].th+' '+NAT[k].dem+' '+k))}" onclick="auCC('${k}')"><span class="auflag">${AU_FLAG[k]}</span> ${esc(ctyN(k))}</button>`).join('')}</div></div>`).join('')}<p class="st ctynone" hidden>${CTY_T('No country found.','ไม่พบประเทศที่ค้นหา')}</p></div>
 <p class="st ctysel">${sel}${mix?' · '+mix:''}</p></div>`};
{const f=render;render=function(){const r=f.apply(this,arguments);try{const b=view=='audition'&&$('.ctybox');if(b){ctyFilter();if(ui.cts){const y=ui.cts;b.scrollTop=y;ui.cts=y}}}catch(e){}return r}}
// results page: country name in the player's language (the flag keeps its own colours inside the gradient title)
{const f=resultsHtml;resultsHtml=function(a){let h=f.apply(this,arguments);try{if(a.type=='country'&&CTY[a.cc])h=h.replace(` · ${AU_FLAG[a.cc]} ${esc(NAT[a.cc].n)}· Results</h2>`,` · <span class="ctyfl">${AU_FLAG[a.cc]}</span> ${esc(ctyN(a.cc))} · ${CTY_T('Results','ผลลัพธ์')}</h2>`)}catch(e){}return h}}
// heritage line ("Nigerian-Japanese") in the player's language
const ctyHer=m=>{const L=[...new Set(m.herc)];return[esc(L.map(auDem).join('-')),esc(L.map(ctyN).join('-'))]};
{const w=f=>function(a){let h=f.apply(this,arguments);try{const m=a&&a.m?(a.st=='recruited'?get(a.id):a.m):a;if(UIP.lang=='th'&&m&&Array.isArray(m.herc)&&m.herc.length>1){const[e,t]=ctyHer(m);h=h.split('>'+e+'<').join('>'+t+'<')}}catch(e){}return h};candCard=w(candCard);natLabel=w(natLabel)}
