import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Northern Sami working drafts, not approved translations; prose condensed.
// Review spelling, morphology, loanwords (especially Asian ingredients), culinary instructions and food safety.
// Terminology reference for future review: https://giellatekno.uit.no/dicts/smedicts.nob.html
// Do not import into public locale resolver before qualified review.
export const northernSamiArticleReview5 = {
  "bao": {
    "summary": "Kiinna dipma bávkkanusain vuššon nisojáffobollat, deavdojuvvon biergguin, tofuin dahje ruotnasiiguin.",
    "body": {
      "overview": "Bao lea máŋgga dáiggebolla namma. Baozi lea gitta deavdda birra, gua bao lea rabas ja máhccojuvvon.",
      "history": "Bávkkanusain vuššon nisojáffobollat leat dološ árbevierru Kiinnás. Guovlluin leat iešguđetlágan mállet. Kiinná olggobealde geavahuvvo namma bao dávjá viidábut go Kiinnás.",
      "flavor": "Geahppis, veahá njálggis ja áibbas dáigi sálttis dahje suvrra deavddain.",
      "technique": "Divtte dáiggi geavvat bures ja vuošša bávkkanusain várrogasat. Gokčasa sáhttá gokčat buhtes liinniin vai čáhci ii gahča bollaid ala.",
      "essentials": [
        "Nisojáffodáigi jeasttain ja veahá sohkáriin.",
        "Bávkkanusain vuššan, ii ommanis bassin.",
        "Sálttis, suvrra dahje máisttalaš deavdda.",
        "Varas gurká, urtat dahje suvrra ruotnasat."
      ],
      "recipe": {
        "label": "Álkes máhccojuvvon bao",
        "yield": "10–12 bihtá",
        "time": "Sullii 2 diimmu",
        "ingredients": [
          "350 g nisojáffut",
          "7 g goikejeasta",
          "2 ss sohkar",
          "2 dl loika čáhci",
          "1 ss olju, mas ii leat nana máhcu",
          "1/2 ts sálti",
          "sesamaolju voiddasamii",
          "tofu, svinabiergu dahje guopparat deavdan",
          "gurká ja giđđalávki",
          "hoisin dahje chilisovsa"
        ],
        "steps": [
          "Soatkka jáfuid, jeastta, sohkára, čázi, oljju ja sáltti njuovžilis dáigin ja divtte dáiggi geavvat measta duppal sturrodahkii.",
          "Juođe dáiggi bihtáide, hábme guhkes jorbbasin ja voiddas veahá oljjuin ovdal máhccuma.",
          "Divtte dáiggebollaid geavvat fas 20–30 minuhta smávva báhkinbáhpára alde.",
          "Vuošša bollaid bávkkanusain moatti vuorus dassážii go leat áibbasat ja ollásit vuššon.",
          "Deavdde easka ovdal guossuheami vai dáigi bissá dipman."
        ]
      },
      "variants": [
        "Baozi gitta deavddain.",
        "Gua bao rabas deavddain maŋŋá vuššama.",
        "Njálggis bao bønnepastain dahje eará njálgga deavddain."
      ],
      "serving": [
        "Guossut lieggasin njuolga bávkkanuslihtis.",
        "Suvrra ruotnasat ja varas urtat heivejit deavdda lusa."
      ],
      "commonMistakes": [
        "Menddo olu bollat seamma lihtis.",
        "Menddo oanehis geavvanáigi.",
        "Gokčasa rahpan máŋgga geardde vuššama áigge."
      ]
    }
  },
  "mapo-tofu": {
    "summary": "Sichuan borramuš hui dipma tofuin, garra chilisovssain, fermenterejuvvon bønnerain ja sichuanbihpporiin.",
    "body": {
      "overview": "Dipma tofu ja garra sovsa leat biepmu guovddážis. Chili addá garra mágu, ja sichuanbihppor addá sitrusmágu ja dovddu mii lea nugo njálbmi livččii oađđimin. Biergodáigi geavahuvvo dávjá, muhto guopparat sáhttet geavahuvvot dan sadjái.",
      "history": "Borramuš čatnasa Chengdu gávpogii Sichuanas ja lea guovllu okta dovddumus biepmuin. Kiinná olggobealde geavahuvvo dávjá unnit fermenterejuvvon bønnerat ja sichuanbihppor.",
      "flavor": "Garra, sálttis, fermenterejuvvon máhcu ja chili ja sichuanbihppora ma-la-máhcu.",
      "technique": "Seagut tofu várrogasat gárves sovssii. Sichuanbihppor sáhttá lasihuvvot maiddái loahpas.",
      "essentials": [
        "Nana dahje hui dipma tofu.",
        "Doubanjiang, fermenterejuvvon chili- ja bønnepasta.",
        "Sichuanbihppor.",
        "Liemi, sojasovsa, máisttat ja stárkka."
      ],
      "recipe": {
        "label": "Mapo tofu ruovttus",
        "yield": "4 oasi",
        "time": "Sullii 30 min",
        "ingredients": [
          "500 g tofu bihtáin",
          "200 g svinabiergodáiggi dahje smávvát čuhppojuvvon guopparat",
          "2 ss doubanjiang",
          "1 ts mollon sichuanbihppor",
          "2 vilgeslávkbana",
          "1 ss smávvát čuhppojuvvon ingefær",
          "3 dl vuoncá- dahje ruotnasaliemi",
          "1 ss sojasovsa",
          "1 ts maisenna čázis seaguhuvvon",
          "giđđalávki"
        ],
        "steps": [
          "Báistte bierggu dahje guoppariid bures liegga bánnus.",
          "Lasit doubanjiang, vilgeslávkki, ingefær ja beali sichuanbihpporis ja báistte oanehaččat dassážii go hádjá.",
          "Njorre liema ja sojasovssa ja bija tofu várrogasat sovssii.",
          "Divtte vuoššat hiljit muhtun minuhta ja lasit maisennaseaguhusa várrogasat.",
          "Lasit giđđalávkki ja báhcán sichuanbihppora ovdal guossuheami."
        ]
      },
      "variants": [
        "Árbevirolaš málle svina- dahje gusabiergodáiggiin.",
        "Guopparat ja vejolaččat fermenterejuvvon čáhppes bønnerat.",
        "Geahppiseabbo málle unnit chiliin ja sichuanbihpporiin."
      ],
      "serving": [
        "Guossut bávkkanusain vuššon riissain.",
        "Álkes ruoná ruotnasa sáhttá guossuhit lusa."
      ],
      "commonMistakes": [
        "Dábálaš chilisovsa doubanjiang sadjái.",
        "Garra seaguheapmi mii rihkku tofu.",
        "Sichuanbihppora menddo guhkes vuššan."
      ]
    }
  },
  "pad-thai": {
    "summary": "Thailand wokborramuš riisanudeliiguin, njálggis, suvrra ja sálttis sovssain, maniiguin, peanøtteriin, limein ja bønnespireriiguin.",
    "body": {
      "overview": "Nudelat galget leat njuovžilat ja sovsa galgá gokčat daid, ii leat menddo njuoska. Tamarind addá suvrra mágu, guollesovsa ja sohkar sálttis ja njálgga mágu.",
      "history": "Pad thai šattai Thailand dovddus našunálabiebmun 1900-logus. Otná mállet rievddadit restoráŋŋaid gaskkas.",
      "flavor": "Njálggis, suvrra, sálttis, peanøtterat ja varas lime. Chili sáhttá guossuhuvvot sierra.",
      "technique": "Njuoskat riisanudeliid ovdal bassima, ale vuošša daid ollásit gárvásin. Ligge wok ja seagut sovssa ovdagihtii.",
      "essentials": [
        "Duolba riisanudelat.",
        "Tamarind, guollesovsa ja sohkar.",
        "Manit, tofu, rekerat dahje vuoncábiergu.",
        "Bønnespirer, peanøtterat, lime ja dávjá hvitløksgressløk (Allium tuberosum)."
      ],
      "recipe": {
        "label": "Pad thai tofuin ja rekerain",
        "yield": "4 oasi",
        "time": "Sullii 35 min",
        "ingredients": [
          "300 g duolba riisanudelat",
          "3 ss tamarindkonsentráhta",
          "3 ss guollesovsa",
          "2–3 ss palmasohkar dahje ruškes sohkar",
          "2 mani",
          "200 g nana tofu",
          "200 g buhtistuvvon rekerat, jus háliidat",
          "150 g bønnespirer",
          "60 g basson peanøtterat",
          "lime ja giđđalávki"
        ],
        "steps": [
          "Njuoskat nudeliid dassážii go daid sáhttá sojahit, muhto leat ain nanat.",
          "Ligge tamarind, guollesovssa ja sohkára ovttalágan sovssan.",
          "Báistte tofu ja vejolaš rekeriid jođánit liegga wokas ja sirdde daid ravdii.",
          "Lasit maniid, de nudeliid ja sovssa, seagut jođánit dassážii go nudelat leat dipmat ja njuovžilat.",
          "Seagut eanas bønnespireriid mielde ja guossut peanøtteriin, limein ja giđđalávkkiin."
        ]
      },
      "variants": [
        "Rekerain, dábálaš restoráŋŋamálle.",
        "Vuoncábiergguin dahje tofuin.",
        "Sojasovssain guollesovssa sadjái ja lassi tofuin."
      ],
      "serving": [
        "Guossut limein, peanøtteriin ja chiliin vai guossi sáhttá ieš muddet mágu.",
        "Bønnespirer galget leat ain garasat."
      ],
      "commonMistakes": [
        "Nudeliid ollásit gárvásin vuššan ovdal bassima.",
        "Menddo olu sovsa.",
        "Menddo unna dahje galbma bánnu."
      ]
    }
  },
  "tom-yum": {
    "summary": "Thailand mális sitrovnnarássiin, galangalin, limelasttaiguin, chiliin ja suvrra máguiguin, dávjá rekerain dahje guoppariiguin.",
    "body": {
      "overview": "Liemis lea nana urtaid ja sitrusšattuid hádja. Mális galgá leat varas ja suvrra, ii lossat.",
      "history": "Tom yum čatnasa Thailand guovddášguovllu biebmoárbevieruide. Tom yum goong rekerain lea erenoamáš dovddus.",
      "flavor": "Suvrra, garra, sálttis ja sitrusmáhcu.",
      "technique": "Deaddil urtaid veahá ja divtte daid leat lieggas liemis. Daid dábálaččat eai bora. Lasit limesáhppi loahpas vai varas máhcu bissá.",
      "essentials": [
        "Sitrovnnarássi, galangal ja kaffirlimelasttat.",
        "Chili ja guollesovsa.",
        "Limesáhppi.",
        "Rekerat, guopparat dahje eará ávdnasat mat vuššojuvvojit jođánit."
      ],
      "recipe": {
        "label": "Tom yum goong málle",
        "yield": "4 oasi",
        "time": "Sullii 30 min",
        "ingredients": [
          "1,2 l vuoncá- dahje mearrabiebmoliemi",
          "2 sitrovnnarássestielkka (sitrongress)",
          "30 g galangal dahje ingefær",
          "4 kaffirlimelastta",
          "2–4 thai-chili",
          "250 g guopparat",
          "300 g vuššakeahtes rekerat",
          "2 ss guollesovsa",
          "3 ss limesáhppi",
          "koriander"
        ],
        "steps": [
          "Deaddil sitrovnnarássi ja galangal veahá ja divtte daid leat liemis limelasttaiguin ja chiliin 10 minuhta.",
          "Lasit guoppariid ja vuošša dipmán.",
          "Lasit rekeriid ja vuošša hiljit dassážii go leat ollásit vuššon.",
          "Váldde ruitu eret lieggas ja geahččal mágu guollesovssain ja limesáhpáin.",
          "Guossut dakkaviđe korianderin; urtat sáhttet váldojuvvot eret dahje báhcit liemis."
        ]
      },
      "variants": [
        "Tom yum goong rekerain.",
        "Tom yum gai vuoncábiergguin.",
        "Nam khon dipma málle chilipastain.",
        "Nam sai čielga liemi."
      ],
      "serving": [
        "Guossut hui lieggasin mállisin dahje eará biepmu lusa.",
        "Riisa geahpeda chili ja suvrra mágu."
      ],
      "commonMistakes": [
        "Limesáhpi guhkes vuššan.",
        "Menddo olu sohkar.",
        "Rekeriid dahje guoppariid menddo guhkes vuššan."
      ]
    }
  },
  "chana-masala": {
    "summary": "Davvi-India ja Punjab máisttalaš kikeartaborramuš tomáhtaiguin, lávkkiin, ingefærin ja suvrra máisttaiguin.",
    "body": {
      "overview": "Kikearttat vuššojuvvojit suohkat lávke- ja tomáhtamasalas. Loahpas lasihuvvojit dávjá suvrra máisttat ja varas urtat.",
      "history": "Chana masala ja chole gávdnojit Davvi-Indias ja Pakistanas máŋgga málle mielde.",
      "flavor": "Lieggas máisttat, suvrra máhcu ja guhkit basson lávki ja tomáhta. Amchur dahje sitrovdna addá varas mágu.",
      "technique": "Báistte masala doarvái guhkit vai lávkki ja tomáhta vuššakeahtes máhcu jávká. Mollestit muhtun kikearttaid ruito ravddas vai sovsa šaddá suohkadin.",
      "essentials": [
        "Vuššon kikearttat veahá vuššančáziin.",
        "Lávki, tomáhta, ingefær ja vilgeslávki.",
        "Spisskummen, koriander, garam masala ja chili.",
        "Amchur, sitrovdna dahje tamarind."
      ],
      "recipe": {
        "label": "Chana masala",
        "yield": "4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "2 boaksa kikearttat, basojuvvon",
          "2 lávkki, smávvát čuhppojuvvon",
          "3 tomáhta dahje 1 boaksa čuhppojuvvon tomáhtat",
          "3 vilgeslávkbana",
          "20 g ingefær",
          "1 ts spisskummensiepmana",
          "2 ts mollon koriander",
          "1 ts garam masala",
          "chili ja gurkemeie mágu mielde",
          "1 ts amchur dahje sitrovnnasáhppi",
          "koriander"
        ],
        "steps": [
          "Báistte spisskummen oljjus dassážii go hádjá, lasit lávkki ja báistte fiskesruškkadin.",
          "Lasit ingefær, vilgeslávkki ja goike máisttaid ja báistte oanehaččat.",
          "Lasit tomáhtaid ja vuošša masala suohkkadin ja njuovžilin.",
          "Lasit kikearttaid ja veahá čázi, vuošša hiljit 15–20 minuhta ja molle muhtun kikearttaid sovssa suohkkadeapmái.",
          "Lasit garam masala, suvrra máisttaid ja varas koriander."
        ]
      },
      "variants": [
        "Chole iešguđetlágan Punjab málle mielde.",
        "Goikebut chana gaskabiebmun dahje deavdan.",
        "Sevdnjes mállet deajain, amlain dahje eará ávdnasiiguin."
      ],
      "serving": [
        "Guossut riissain, rotiin, naanain dahje bhaturain.",
        "Vuoššakeahtes lávki, sitrovdna ja urtat."
      ],
      "commonMistakes": [
        "Menddo oanehis masala bassin.",
        "Menddo olu čáhci.",
        "Suvrra máisttaid vajálduhttin."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
