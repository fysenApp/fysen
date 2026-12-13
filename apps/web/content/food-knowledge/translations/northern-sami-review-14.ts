import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted review drafts, NOT approved translations.
// Source: articles/additional-dishes.ts. Qualified Northern Sami review required for all text.
// Prioritize ingredient identity (particularly organ meat and seafood), fermentation and food safety terminology.
// Reference for review: https://dicts.uit.no/smedicts.nob.html
// Do not import into public runtime before approval.
export const northernSamiArticleReview14 = {
  "satay": {
    "summary": "Smávva grillen biergospiddet, dávjá máisttalaš sovssain.",
    "body": {
      "overview": "Marinerejuvvon biergu grillejuvvo spiddas; peanøttsovsa lea dábálaš, muhto ii juohke sajis.",
      "history": "Sate lea Indonesia viiddis biebmoárbevierru; satay lea maiddái dovddus Malaysias ja eará Máttanuorta-Asia guovlluin.",
      "flavor": "Basson, hádját ja njálggis.",
      "technique": "Čuohpa bierggu ovttasturrosaš bihtáide ja doala vuššakeahtes marináda sierra gárves sovssas.",
      "essentials": [
        "600 g vuoncáčibbi filehta",
        "2 ss kecap manis",
        "1 ts koriandersiepmana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 35 min + marineren",
        "ingredients": [
          "600 g vuoncáčibbi filehta",
          "2 ss kecap manis",
          "1 ts koriandersiepmana",
          "vilgeslávki",
          "1 ss olju",
          "100 g peanøttvuodja",
          "150 ml kokosmielki",
          "lime",
          "chili"
        ],
        "steps": [
          "Marinere biergobihtáid sojasovssain, korianderin, vilgeslávkkiin ja oljjuin galmmihanskábes.",
          "Bija bierggu spiddiide ja grille ollásit gárvásin.",
          "Ligge peanøttvuoja, kokosmielkki ja chili sierra ruitos.",
          "Geahččal sovssa mágu limein ja guossut spiddiiguin."
        ]
      },
      "variants": [
        "Sate Padang ja Bali sate lilit leat sierra guovllulaš mállet."
      ],
      "serving": [
        "Guossut riissain, gurkkáin ja lávkkiin."
      ],
      "commonMistakes": [
        "Ale guossut vuššakeahtes marináda sovssan."
      ]
    }
  },
  "nasi-lemak": {
    "summary": "Kokosmielkkis vuššon riisa sambalain, maniiguin, gurkkáin, peanøtteriin ja dávjá goikaduvvon ansjosain.",
    "body": {
      "overview": "Kokosriisa lea málli vuođđu; lasáhusat addet iešguđetlágan máguid ja hámiid.",
      "history": "Nasi lemak lea erenoamáš dovddus Malaysia borramuš ja dábálaš iđitbiebmu.",
      "flavor": "Dipma, sálttis, garra ja nuohtamáhcu.",
      "technique": "Heivet čázemeari riisašlája mielde ja divtte riissa vuoigŋat gokčasa vuolde.",
      "essentials": [
        "300 g riisa",
        "200 ml kokosmielki",
        "čáhci dárbbu mielde"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 min",
        "ingredients": [
          "300 g riisa",
          "200 ml kokosmielki",
          "čáhci dárbbu mielde",
          "1 pandanlasta, jus háliidat",
          "4 mani",
          "1 gurká",
          "60 g peanøtterat",
          "50 g ikan bilis",
          "sambal"
        ],
        "steps": [
          "Basa riissa ja vuošša kokosmielkkiin, čáziin, sálttiin ja vejolaččat pandanin.",
          "Vuošša maniid garrasat.",
          "Báistte peanøtteriid ja goikaduvvon ansjosaid garasin.",
          "Guossut kokosriissa sambalain, gurkkáin, maniiguin ja lasáhusaiguin."
        ]
      },
      "variants": [
        "Sáhttá guossuhuvvot maiddái rendangain dahje basson vuoncábiergguin."
      ],
      "serving": [
        "Bija lasáhusaid riissa birra."
      ],
      "commonMistakes": [
        "Ale geavat nu olu sambala ahte kokosriissa máhcu jávká."
      ]
    }
  },
  "laksa": {
    "summary": "Nudelamális hádját liemiin, muhtun málle mielde kokosmielkkiin.",
    "body": {
      "overview": "Laksa sisttisdoallá máŋga málišlája; dát ruovttumálle lea curry laksa mielde ráhkaduvvon.",
      "history": "Malaysias leat máŋga laksa málle, earret eará suvrra assam laksa ja Sarawak laksa.",
      "flavor": "Curry laksa lea nana, hádját ja dávjá garra; assam laksa lea suvrra guollemális.",
      "technique": "Vuošša liema ja ráhkat nudeliid sierra.",
      "essentials": [
        "300 g riisanudelat",
        "400 ml kokosmielki",
        "600 ml liemi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 min",
        "ingredients": [
          "300 g riisanudelat",
          "400 ml kokosmielki",
          "600 ml liemi",
          "2 ss laksa- dahje currypasta",
          "250 g vuššakeahtes ráhkaduvvon rekerat",
          "150 g tofu",
          "bønnespirer",
          "lime"
        ],
        "steps": [
          "Báistte pasta veahá oljjus.",
          "Lasit liema ja kokosmielkki ja vuošša hiljit.",
          "Lasit tofu ja rekeriid ja vuošša dassážii go rekerat leat ollásit vuššon.",
          "Vuošša nudeliid sierra ja guossut málliin, bønnespireriiguin ja limein."
        ]
      },
      "variants": [
        "Assam laksa, curry laksa ja Sarawak laksa leat sierra mállet."
      ],
      "serving": [
        "Guossut limein ja urtaiguin."
      ],
      "commonMistakes": [
        "Buot laksa mállet eai sisttisdoala kokosmielkki."
      ]
    }
  },
  "pork-adobo": {
    "summary": "Filippiinna biergoborramuš eddihiin, vilgeslávkkiin, bihpporiin ja dávjá sojasovssain.",
    "body": {
      "overview": "Svinabiergu vuššojuvvo hiljit sálttis ja suvrra sovssas dassážii go lea dipma.",
      "history": "Adobo lea Filippiinna ráhkadanárbevierru mii sisttisdoallá maiddái guoli, vuoncábierggu ja ruotnasiid.",
      "flavor": "Suvrra, sálttis ja nana.",
      "technique": "Vuošša bierggu hiljit ja geahččal sovssa mágu maŋŋá go sovsa lea suohkudan.",
      "essentials": [
        "600 g svinačeabetbiergu",
        "60 ml eddik",
        "50 ml sojasovsa"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "600 g svinačeabetbiergu",
          "60 ml eddik",
          "50 ml sojasovsa",
          "5 vilgeslávkbana",
          "2 lágermuorralastta",
          "1 ts olles bihppor",
          "200 ml čáhci"
        ],
        "steps": [
          "Čuohpa bierggu bihtáide ja báistte veahá ruškadin.",
          "Lasit eddihka, sojasovssa, vilgeslávkki, lágermuorralasttaid, bihppora ja čázi.",
          "Vuošša hiljit gokčasa vuolde dassážii go biergu lea dipma.",
          "Váldde gokčasa eret ja vuošša sovssa suohkadin mágu mielde."
        ]
      },
      "variants": [
        "Adobong puti ráhkaduvvo sojasovssa haga; vuoncáadobo lea maiddái dábálaš."
      ],
      "serving": [
        "Guossut bávkkanusain vuššon riissain."
      ],
      "commonMistakes": [
        "Ale sálte sovssa ovdal go lea suohkudan."
      ]
    }
  },
  "sinigang": {
    "summary": "Filippiinna suvrra mális biergguin dahje mearriebiepmuin ja ruotnasiiguin.",
    "body": {
      "overview": "Liemi oažžu varas suvrra mágu dávjá tamarindas.",
      "history": "Sinigang lea Filippiinna málišládja iešguđetlágan biergguin, guoliiguin ja suvrra ávdnasiiguin.",
      "flavor": "Suvrra, varas ja nana.",
      "technique": "Vuošša bierggu dipmán ovdal jođánit vuššojuvvon ruotnasiid lasiheami.",
      "essentials": [
        "600 g svinaribbe bihtáin",
        "1,5 l čáhci",
        "2 tomáhta"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "600 g svinaribbe bihtáin",
          "1,5 l čáhci",
          "2 tomáhta",
          "1 lávki",
          "150 g reddik",
          "150 g ruoná bønnerat",
          "pak choi",
          "tamarindpasta",
          "guollesovsa"
        ],
        "steps": [
          "Vuošša bierggu ja čázi, váldde vuođa eret ja lasit lávkki ja tomáhtaid.",
          "Vuošša hiljit dassážii go biergu lea dipma.",
          "Lasit reddik, bønneriid ja tamarinda mágu mielde.",
          "Seagut pak choi mielde loahpas ja geahččal mágu guollesovssain."
        ]
      },
      "variants": [
        "Mállet rekerain, guoliin dahje gusabiergguin."
      ],
      "serving": [
        "Guossut riissain."
      ],
      "commonMistakes": [
        "Ale lasit buot tamarinda ovdal go leat geahččalan mágu."
      ]
    }
  },
  "sisig": {
    "summary": "Smávvát čuhppojuvvon basson dahje grillen biergu lávkkiin, chiliin ja sitrusain.",
    "body": {
      "overview": "Árbevirolaš sisig sáhttá sisttisdoallat svina oaivvi osiid ja vuoivasa; dás geavahuvvo svinabiergu.",
      "history": "Sisig čatnasa Kapampangan biebmokultuvrii ja gávdno máŋgga ođđa málle mielde.",
      "flavor": "Basson, suvrra ja máisttalaš.",
      "technique": "Báistte bierggu garasin ovdal čuohppama ja varas ávdnasiiguin seaguheami.",
      "essentials": [
        "500 g svinačoavjebiergu",
        "1 rukses lávki",
        "chili mágu mielde"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "500 g svinačoavjebiergu",
          "1 rukses lávki",
          "chili mágu mielde",
          "2 ss calamansijuice dahje lime",
          "1 ss sojasovsa",
          "olju"
        ],
        "steps": [
          "Báistte svinabierggu dassážii go lea ollásit basson ja fiskesruškes.",
          "Čuohpa bierggu smávva bihtáide.",
          "Čuohpa lávkki ja chili smávvát ja seagut biergguin ja sitrusain.",
          "Ligge oanehaččat bánnus ja geahččal mágu sojasovssain."
        ]
      },
      "variants": [
        "Mállet vuoncábiergguin, guoliin dahje tofuin."
      ],
      "serving": [
        "Guossut riissain dahje smávvabiebmun."
      ],
      "commonMistakes": [
        "Ale lasit nu olu čázi ahte biergu šaddá dipman."
      ]
    }
  },
  "lechon": {
    "summary": "Filippiinna olles basson svini garas náhkiin ja njálggis biergguin.",
    "body": {
      "overview": "Olles svini bassojuvvo árbevirolaččat spiddas; dát ruovttumálle geavaha svinačoavjebierggu ommanis.",
      "history": "Lechon lea dovddus Filippiinna feasttabiebmu, earret eará Cebus.",
      "flavor": "Garas, sálttis náhkki ja nana biergomáhcu.",
      "technique": "Goikat náhki bures ja báistte bierggu hiljit ovdal alla liegga loahpas.",
      "essentials": [
        "1,2 kg svinačoavjebiergu náhkiin",
        "sálti",
        "bihppor"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 3 diimmu",
        "ingredients": [
          "1,2 kg svinačoavjebiergu náhkiin",
          "sálti",
          "bihppor",
          "vilgeslávki",
          "2 sitrovnnarássestávra"
        ],
        "steps": [
          "Goikat náhki ja lasit sáltti, bihppora ja máisttaid biergobeallái.",
          "Bija bierggu hápmái náhkki bajás.",
          "Báistte 160 °C temperatuvrras dassážii go biergu lea dipma ja ollásit basson.",
          "Lasit liegga loahpas ja čuovo dárkilit dassážii go náhkki lea garas."
        ]
      },
      "variants": [
        "Lechon sa hurno bassojuvvo ommanis; lechon kawali lea sierra oljjus basson málle."
      ],
      "serving": [
        "Guossut riissain ja háliiduvvon sovssain."
      ],
      "commonMistakes": [
        "Ale buoltte náhki alla lieggas loahpas."
      ]
    }
  },
  "pancit": {
    "summary": "Filippiinna nudelaborramušat ruotnasiiguin, biergguin dahje mearriebiepmuin.",
    "body": {
      "overview": "Pancit lea oktasaš namma; dát lea pancit bihon ruovttumálle riisanudeliiguin.",
      "history": "Pancit lea dábálaš sihke árgabeaivviin ja Filippiinna feasttain.",
      "flavor": "Sálttis, hádját ja veahá basson máhcu.",
      "technique": "Vuošša nudeliid liemis dassážii go leat aiddo dipmat.",
      "essentials": [
        "250 g bihon-riisanudelat",
        "250 g vuoncábiergu",
        "1 rušpi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 min",
        "ingredients": [
          "250 g bihon-riisanudelat",
          "250 g vuoncábiergu",
          "1 rušpi",
          "200 g kála",
          "1 lávki",
          "2 vilgeslávkbana",
          "400 ml liemi",
          "sojasovsa",
          "lime"
        ],
        "steps": [
          "Čuohpa vuoncábierggu ja ruotnasiid smávva bihtáide.",
          "Báistte lávkki, vilgeslávkki ja vuoncábierggu ollásit gárvásin; lasit ruotnasiid.",
          "Lasit liema ja sojasovssa ja vuošša riisanudeliid páhka bagadusa mielde.",
          "Seagut buot oktii ja geahččal mágu limein."
        ]
      },
      "variants": [
        "Pancit canton geavaha nisojáffonudeliid; pancit palabok:s lea eará sovsa ja lasáhusat."
      ],
      "serving": [
        "Guossut calamansiin dahje limein."
      ],
      "commonMistakes": [
        "Ale vuošša nudeliid nu guhkit ahte mannet rikki."
      ]
    }
  },
  "kare-kare": {
    "summary": "Filippiinna ruitoborramuš ruotnasiiguin ja suohkat peanøttsovssain.",
    "body": {
      "overview": "Dipma biergu ja ruotnasat guossuhuvvojit nuohtasovssas, dávjá fermenterejuvvon rekepastain sierra.",
      "history": "Kare-kare lea dovddus Filippiinna ruitoborramuš, dávjá gusaseaibbiin.",
      "flavor": "Geahppes, nuohtamáhcu ja dipma.",
      "technique": "Vuošša bierggu dipmán sierra ovdal sovssa ráhkadeami.",
      "essentials": [
        "800 g gusaseaibi",
        "1 aubergine",
        "150 g guhkes bønnerat"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 3 diimmu",
        "ingredients": [
          "800 g gusaseaibi",
          "1 aubergine",
          "150 g guhkes bønnerat",
          "pak choi",
          "100 g peanøttvuodja sohkára haga",
          "1 lávki",
          "2 vilgeslávkbana",
          "600 ml liemi",
          "2 ss riisajáffut",
          "bagoong mágu mielde"
        ],
        "steps": [
          "Vuošša gusaseaibbi čázis hiljit dassážii go lea dipma ja vurke liema.",
          "Báistte lávkki ja vilgeslávkki, lasit liema ja peanøttvuoja.",
          "Seagut čázis seaguhuvvon riisajáfuid mielde ja vuošša hiljit.",
          "Lasit bierggu ja ruotnasiid ja vuošša dassážii go ruotnasat leat dipmat."
        ]
      },
      "variants": [
        "Bierguhis mállet sáhttet geavahit tofu, guoppariid, ruotnasaliema ja šaddobiebmolasáhusa bagoong sadjái."
      ],
      "serving": [
        "Guossut riissain ja vejolaččat bagoongain."
      ],
      "commonMistakes": [
        "Ale vuošša sovssa nu garrasit ahte buollá."
      ]
    }
  },
  "injera": {
    "summary": "Dipma, ráigásaš ja suvrra duolba láibi, árbevirolaččat teffas ráhkaduvvon.",
    "body": {
      "overview": "Fermenterejuvvon seaguhus bassojuvvo ovtta bealde nu ahte smávva ráiggit šaddet olggobeallái.",
      "history": "Injera lea vuođđobiebmu Etiopia ja Eritrea málliin; láibi lea vuođđun ja geavahuvvo ruitobiepmuid borramii.",
      "flavor": "Suvrra, geahppes nuohtamáhcu ja dipma.",
      "technique": "Geavat dássedis seaguhusa ja báistte dušše ovtta bealde gokčasa vuolde.",
      "essentials": [
        "300 g teffjáffut",
        "100 g aktiivvalaš teffsuvrradáigi",
        "500–650 ml čáhci dárbbu mielde"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min + fermenteren",
        "ingredients": [
          "300 g teffjáffut",
          "100 g aktiivvalaš teffsuvrradáigi",
          "500–650 ml čáhci dárbbu mielde",
          "sálti"
        ],
        "steps": [
          "Seagut jáfuid, suvrradáiggi ja čázi buhtes lihttái.",
          "Divtte seaguhusa fermenteret dassážii go lea čielgasit suvrra ja bulljarastá, dábálaččat ovtta dahje máŋga jándora suvrradáiggi ja temperatuvrra mielde.",
          "Heivet seaguhusa golggi bánnogáhkoseaguhussan ja lasit veahá sáltti.",
          "Njorre seakka gearddi liegga bánnui mas ii darván, gokča go ráiggit šaddet ja báistte dassážii go olggobealli lea nana.",
          "Lokte láibbi eret jorgaleami haga ja galmmet sierra."
        ]
      },
      "variants": [
        "Eará gordnešlájat sáhttet seaguhuvvot teffain; dát lea álkkis suvrradáiggemálle."
      ],
      "serving": [
        "Guossut wat, shiro dahje zigni lusa."
      ],
      "commonMistakes": [
        "Ale jorgal láibbi iige bija láibbiid badjálagaid njuoskan ja lieggasin. Bálkes seaguhusa jus das lea molda."
      ]
    }
  },
  "doro-wat": {
    "summary": "Etiopia vuoncábiergoruitu berberein, lávkkiin ja vuššon maniiguin.",
    "body": {
      "overview": "Smávvát čuhppojuvvon lávki vuššojuvvo suohkat vuođđun ovdal vuoncábierggu ja máisttaid lasiheami.",
      "history": "Doro wat čatnasa Etiopia feasttamálliide ja bassebeaivviide.",
      "flavor": "Nana, garra ja hádját.",
      "technique": "Divtte lávkki dipmot ja vuoššat suohkadin ovdal máisttaid ja vuoncábierggu lasiheami.",
      "essentials": [
        "800 g vuoncáčibbi",
        "4 lávkki",
        "3 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2 diimmu",
        "ingredients": [
          "800 g vuoncáčibbi",
          "4 lávkki",
          "3 vilgeslávkbana",
          "ingefær",
          "2 ss berbere, dahje mágu mielde",
          "3 ss niter kibbeh dahje vuodja",
          "300 ml čáhci",
          "4 garrasat vuššon mani"
        ],
        "steps": [
          "Čuohpa lávkkiid smávvát ja divtte dipmot ruitos seaguhettiin.",
          "Lasit vuoja, vilgeslávkki, ingefær ja berbere.",
          "Lasit vuoncábierggu ja čázi ja vuošša hiljit gokčasa vuolde dassážii go biergu lea ollásit vuššon ja dipma.",
          "Lasit skuoruhis garrasat vuššon maniid ja ligge ollásit."
        ]
      },
      "variants": [
        "Alicha doro wat lea geahppaset málle earret eará gurkemeiein."
      ],
      "serving": [
        "Guossut injerain."
      ],
      "commonMistakes": [
        "Ale buoltte lávkkiid iige berbere."
      ]
    }
  },
  "shiro": {
    "summary": "Dipma ruitoborramuš kikeartajáfuin dahje eará bønnejáfuin.",
    "body": {
      "overview": "Jáffut vuššojuvvojit lávkkiin, vilgeslávkkiin ja máisttaiguin njuovžilis sovssan.",
      "history": "Shiro lea dábálaš Etiopia árgabiebmu ja sáhttá ráhkaduvvot šaddoávdnasiin fastebeaivviide.",
      "flavor": "Geahppes nuohtamáhcu, dipma ja máisttalaš.",
      "technique": "Seagut jáfuid dađistaga čázii vai eai šatta klumpat.",
      "essentials": [
        "100 g shirojáffut dahje kikeartajáffut",
        "1 lávki",
        "2 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 35 min",
        "ingredients": [
          "100 g shirojáffut dahje kikeartajáffut",
          "1 lávki",
          "2 vilgeslávkbana",
          "1 tomáhta",
          "2 ss olju",
          "berbere mágu mielde",
          "500 ml čáhci"
        ],
        "steps": [
          "Báistte smávvát čuhppojuvvon lávkki ja vilgeslávkki oljjus.",
          "Lasit tomáhta ja berbere ja vuošša suohkadin.",
          "Lasit čázi ja seagut jáfuid dađistaga mielde.",
          "Vuošša hiljit seaguhettiin dassážii go jáffut leat ollásit vuššon ja sovsa lea njuovžil."
        ]
      },
      "variants": [
        "Tegabino shiro lea suohkadeabbo málle; bozena shiro sisttisdoallá bierggu."
      ],
      "serving": [
        "Guossut injerain."
      ],
      "commonMistakes": [
        "Ale njorre buot jáfuid ruitui oktanaga."
      ]
    }
  },
  "tibs": {
    "summary": "Basson biergobihtát lávkkiin, chiliin ja hádját máisttaiguin.",
    "body": {
      "overview": "Gusa- dahje láppisbiergu bassojuvvo smávva bihtáin ruotnasiiguin ja máisttalaš buoiddiin.",
      "history": "Tibs lea dovddus Etiopia biergoborramuš mas leat máŋga ráhkadanvuogi.",
      "flavor": "Basson, njálggis ja máisttalaš.",
      "technique": "Báistte bierggu smávva vuoruin vai bánnu bissá hui lieggasin.",
      "essentials": [
        "600 g gusabiergu",
        "2 lávkki",
        "2 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30 min",
        "ingredients": [
          "600 g gusabiergu",
          "2 lávkki",
          "2 vilgeslávkbana",
          "1 ruoná chili",
          "2 ss olju dahje niter kibbeh",
          "rosmarin",
          "sálti"
        ],
        "steps": [
          "Čuohpa bierggu ovttasturrosaš bihtáide ja goikat olggobeali.",
          "Báistte bierggu smávva vuoruin dorvvolaš vuogi mielde gárvásin.",
          "Báistte lávkki, vilgeslávkki, chili ja rosmarin.",
          "Bija bierggu fas bánnui ja geahččal mágu."
        ]
      },
      "variants": [
        "Awaze tibs:s lea máisttalaš chilisovsa; tibs sáhttá ráhkaduvvot maiddái láppisbierggus."
      ],
      "serving": [
        "Guossut injerain ja ruotnasiiguin."
      ],
      "commonMistakes": [
        "Ale deavdde bánnu menddo ollu."
      ]
    }
  },
  "kitfo": {
    "summary": "Smávvát čuhppojuvvon gusabiergu máisttalaš vuodjain ja mitmitain.",
    "body": {
      "overview": "Árbevirolaš kitfo sáhttá guossuhuvvot vuššakeahttá dahje veahá basson; dát ruovttumálle geavaha ollásit basson bierggu.",
      "history": "Kitfo čatnasa erenoamážit Gurage álbmoga biebmokultuvrii Etiopias.",
      "flavor": "Nana, vuodjamáhcu ja garra.",
      "technique": "Geavat varas biergodáiggi ja báistte unnimusat 71 °C temperatuvrii olles seaguhusas.",
      "essentials": [
        "500 g gusabiergodáiggi",
        "3 ss niter kibbeh dahje vuodja",
        "mitmita mágu mielde"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 20 min",
        "ingredients": [
          "500 g gusabiergodáiggi",
          "3 ss niter kibbeh dahje vuodja",
          "mitmita mágu mielde",
          "sálti"
        ],
        "steps": [
          "Šolgat vuoja várrogasat.",
          "Lasit mitmita ja biergodáiggi.",
          "Báistte seaguhettiin dassážii go biergu lea ollásit basson.",
          "Geahččal mágu ja guossut lieggasin."
        ]
      },
      "variants": [
        "Leb leb lea veahá lieggain ráhkaduvvon málle. Vuoššakeahtes dahje unnán basson biergodáigi sáhttá dagahit buozalmasvuođa."
      ],
      "serving": [
        "Guossut injerain, ayibain ja ruoná lasteruotnasiiguin."
      ],
      "commonMistakes": [
        "Ale vuordde ahte máisttat dahje liegga vuodja dahket vuššakeahtes biergodáiggi dorvvolažžan."
      ]
    }
  },
  "zigni": {
    "summary": "Eritrea garra biergoruitu berberein, lávkkiin ja tomáhtaiguin.",
    "body": {
      "overview": "Biergu vuššojuvvo guhkit suohkat ja hádját rukses sovssas.",
      "history": "Zigni lea dovddus Eritrea ruitoborramuš mii dávjá guossuhuvvo injerain.",
      "flavor": "Nana, garra ja suohkat.",
      "technique": "Divtte lávkki vuoššat suohkadin ovdal bierggu ja čázi lasiheami.",
      "essentials": [
        "700 g gusabiergu ruitobiebmui",
        "3 lávkki",
        "3 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2 diimmu",
        "ingredients": [
          "700 g gusabiergu ruitobiebmui",
          "3 lávkki",
          "3 vilgeslávkbana",
          "2 ss berbere, dahje mágu mielde",
          "400 g tomáhtat",
          "300 ml čáhci",
          "3 ss olju"
        ],
        "steps": [
          "Čuohpa lávkkiid smávvát ja divtte dipmot oljjus.",
          "Lasit vilgeslávkki, berbere ja tomáhtaid ja vuošša suohkadin.",
          "Lasit bierggu ja čázi ja vuošša hiljit gokčasa vuolde dassážii go biergu lea dipma.",
          "Vuošša sovssa suohkadin dárbbu mielde ja geahččal mágu sálttiin."
        ]
      },
      "variants": [
        "Gávdnojit mállet eará biergošlájaiguin."
      ],
      "serving": [
        "Guossut injerain."
      ],
      "commonMistakes": [
        "Ale buoltte máisttaid ovdal čázi lasiheami."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
