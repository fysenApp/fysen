import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Northern Sami review drafts; NOT approved translations.
// Norwegian source: articles/additional-dishes.ts. All vocabulary, spelling, morphology, ingredient identities and food safety wording require qualified native review.
// Particularly provisional: poultry names, meat cuts, confectionery and Asian ingredient loanwords.
// Reference for further review: https://giellatekno.uit.no/dicts/smedicts.nob.html
// Do not import into public locale resolver before review.
export const northernSamiArticleReview8 = {
  "peking-duck": {
    "summary": "Kiinna basson suorsa, mas lea garas náhkki, dávjá seakka bánnogáhkuiguin.",
    "body": {
      "overview": "Náhkki goikaduvvo ovdal bassima vai šaddá garasin.",
      "history": "Pekingand čatnasa erenoamážit Beijing restoráŋŋaárbevieruide.",
      "flavor": "Suorsábierggu nana máhcu, garas náhkki ja njálggis sovsa.",
      "technique": "Goikat suorsá galmmihanskábes almmá gokčasa haga ja báistte ruvttis.",
      "essentials": [
        "1 olles suorsa (and)",
        "sálti",
        "seakka kiinnálaš bánnogáhkut"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2–3 diimmu + goikadeapmi ija badjel",
        "ingredients": [
          "1 olles suorsa (and)",
          "sálti",
          "seakka kiinnálaš bánnogáhkut",
          "gurká",
          "giđđalávki",
          "njálggis bønnesovsa"
        ],
        "steps": [
          "Goikat suorsá bures ja sálte dan.",
          "Divtte leat galmmihanskábes gokčakeahttá ija badjel.",
          "Báistte ruvttis 180 °C temperatuvrras dassážii go lea ollásit basson, unnimusat 74 °C assámus oasis.",
          "Čuohpa bierggu ja guossut bánnogáhkuiguin ja lasáhusaiguin."
        ]
      },
      "variants": [
        "Ruovttumálle lea álkkibut go árbevirolaš ommanvuohki."
      ],
      "serving": [
        "Guossut gurkkáin, giđđalávkkiin ja njálggis bønnesovssain."
      ],
      "commonMistakes": [
        "Ale gokča garas náhki nu ahte bávkan dahká dan dipman."
      ]
    }
  },
  "dan-dan-noodles": {
    "summary": "Sichuan nudelat chilioljuin, máisttalaš biergguin ja hádját sovssain.",
    "body": {
      "overview": "Nisojáffonudelat seaguhuvvojit nana sovssain ja dávjá basson biergodáiggiin.",
      "history": "Borramuš čatnasa Sichuan gáhta- ja nudelabiebmoárbevieruide.",
      "flavor": "Garra, sálttis, sesamamáhcu ja sichuanbihppor.",
      "technique": "Seagut sovssa lihtis ovdal liegga nudeliid lasiheami.",
      "essentials": [
        "300 g nisojáffonudelat",
        "200 g svinabiergodáiggi",
        "2 ss chiliolju"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "300 g nisojáffonudelat",
          "200 g svinabiergodáiggi",
          "2 ss chiliolju",
          "2 ss sesamapasta",
          "sojasovsa",
          "sichuanbihppor",
          "suvrra sennepslasttat"
        ],
        "steps": [
          "Báistte biergodáiggi ollásit gárvásin čuhppojuvvon sennepslasttaiguin.",
          "Seagut chilioljju, sesamapasta, sojasovssa ja sichuanbihppora.",
          "Vuošša nudeliid ja vurke veahá vuššančázi.",
          "Juoge sovssa, nudeliid ja bierggu lihtiide."
        ]
      },
      "variants": [
        "Mállet eambbo liemiin dahje bierggu haga."
      ],
      "serving": [
        "Guossut giđđalávkkiin ja seagut ovdal borrama."
      ],
      "commonMistakes": [
        "Ale geavat menddo olu sesamapasta."
      ]
    }
  },
  "amatriciana": {
    "summary": "Itália pasta tomáhtaiguin, guancialein ja pecorinoin.",
    "body": {
      "overview": "Guanciale (svinekjake) addá buoiddi ja mágu álkes tomáhtasovssii.",
      "history": "Borramuš čatnasa Amatrice gávpogii ja Roma biebmokultuvrii.",
      "flavor": "Sálttis, nana ja tomáhtamáhcu, dávjá veahá chiliin.",
      "technique": "Báistte guanciale hiljit vai buoidi suddá.",
      "essentials": [
        "350 g bucatini",
        "150 g guanciale",
        "400 g tomáhtat"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "350 g bucatini",
          "150 g guanciale",
          "400 g tomáhtat",
          "80 g pecorino romano",
          "chili"
        ],
        "steps": [
          "Čuohpa guanciale guhkes bihtáide ja báistte fiskesruškadin.",
          "Lasit tomáhtaid ja chili ja vuošša sovssa hiljit.",
          "Vuošša pasta al dente ja seagut sovssii.",
          "Lasit riibbojuvvon pecorino ala."
        ]
      },
      "variants": [
        "Spaghetti sáhttá geavahuvvot bucatini sadjái."
      ],
      "serving": [
        "Guossut lieggasin pecorinoin."
      ],
      "commonMistakes": [
        "Ale lasit menddo olu sáltti ovdal vuostá lasiheami."
      ]
    }
  },
  "saltimbocca": {
    "summary": "Seakka kalvekjøttláhkit prosciuttoin ja salvielasttaiguin.",
    "body": {
      "overview": "Biergu bassojuvvo jođánit ja guossuhuvvo álkes sovssain.",
      "history": "Saltimbocca alla romana lea dovddus Roma restoráŋŋabiebmu.",
      "flavor": "Dipma biergu, sálttis skiŋka ja salvie hádja.",
      "technique": "Báistte seakka láhkiid oanehaččat vai biergu bissá njálggisin.",
      "essentials": [
        "400 g seakka kalvekjøttláhki (kalveskiver)",
        "8 láhki prosciutto",
        "8 salvielastta"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "400 g seakka kalvekjøttláhki (kalveskiver)",
          "8 láhki prosciutto",
          "8 salvielastta",
          "vuodja",
          "100 ml vilges viidna dahje liemi"
        ],
        "steps": [
          "Bija prosciutto ja salvie bierggu ala ja gidde smávva muorrastihkain.",
          "Báistte oanehaččat goappaš bealde dassážii go biergu lea gárvvis.",
          "Váldde bierggu eret ja vuošša bánnus viinna dahje liema.",
          "Seagut vuoja mielde ja njorre sovssa bierggu ala."
        ]
      },
      "variants": [
        "Muhtun ruovttumállet geavahit vuoncábierggu."
      ],
      "serving": [
        "Guossut ruotnasiiguin dahje buđehiiguin."
      ],
      "commonMistakes": [
        "Ale báistte seakka biergoláhkiid menddo guhkit."
      ]
    }
  },
  "cannoli": {
    "summary": "Sicilia garas dáiggebuvttat deavdojuvvon njálggis ricottain.",
    "body": {
      "overview": "Oljjus basson dáiggeskuorut deavdojuvvojit ricottaseaguhusain mas čáhci lea golgan eret.",
      "history": "Cannoli lea dovddus oassi Sicilia njálggis biepmuid árbevierus.",
      "flavor": "Garas skuorru ja dipma njálggis deavdda.",
      "technique": "Divtte čázi golgat eret ricottas ja deavdde easka ovdal guossuheami.",
      "essentials": [
        "12 gárves cannoliskuoru",
        "500 g ricotta",
        "100 g sohkárbulvar"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 20 min + čázi golgan",
        "ingredients": [
          "12 gárves cannoliskuoru",
          "500 g ricotta",
          "100 g sohkárbulvar",
          "50 g sevdnjes šokoláda",
          "Pistasjnøtter (pistášnuohtat)"
        ],
        "steps": [
          "Divtte čázi golgat eret ricottas galmmihanskábes.",
          "Seagut sohkárbulvariin ja čuhppojuvvon šokoládain njuovžilin.",
          "Deavdde skuoruid deavdinpošea veahkiin.",
          "Čiŋat gežiid čuhppojuvvon pistášnuohtaiguin."
        ]
      },
      "variants": [
        "Deavdda sáhttá leat sohkáriin ráhkaduvvon appelsiinnanáhkki dahje šokoláda."
      ],
      "serving": [
        "Guossut varas deavdojuvvon maŋŋebiebmun."
      ],
      "commonMistakes": [
        "Ale deavdde skuoruid guhkit ovdal guossuheami."
      ]
    }
  },
  "quesadilla": {
    "summary": "Meksiko tortilla deavddain, máhccojuvvon ja basson.",
    "body": {
      "overview": "Vuostá lea dábálaš, muhto deavdda ja vuostá geavaheapmi rievddada guovllu mielde.",
      "history": "Quesadilla lea dábálaš Meksiko árga- ja gáhtabiebmu.",
      "flavor": "Basson tortilla njálggis deavddain ja vejolaš suddan vuostáin.",
      "technique": "Báistte gaskamearálaš lieggas vai tortilla ii buole ovdal go deavdda lea lieggas.",
      "essentials": [
        "8 tortilla",
        "250 g suddi vuostá",
        "150 g guopparat"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "8 tortilla",
          "250 g suddi vuostá",
          "150 g guopparat",
          "1 lávki",
          "olju",
          "salsa"
        ],
        "steps": [
          "Báistte guoppariid ja lávkki dassážii go čáhci lea bávkanan eret.",
          "Bija deavdda ja vuostá tortilláid ala.",
          "Máhccut ja báistte goappaš bealde.",
          "Čuohpa bihtáide ja guossut salsain."
        ]
      },
      "variants": [
        "Guopparat, squashlieđit dahje biergu; vuostá ii leat juohke sajis dárbbašlaš."
      ],
      "serving": [
        "Guossut salsain ja vejolaččat guacamolein."
      ],
      "commonMistakes": [
        "Ale bija menddo njuoska dahje olu deavdda."
      ]
    }
  },
  "bibimbap": {
    "summary": "Korea riisaborramuš ruotnasiiguin, gochujangain ja dávjá moniin dahje biergguin.",
    "body": {
      "overview": "Ávdnasat ráhkaduvvojit sierra ja seaguhuvvojit riissain beavddis.",
      "history": "Bibimbap gávdno máŋgga guovllulaš málle mielde, earret eará Jeonjus.",
      "flavor": "Garra, sesamamáhcu ja varas ruotnasat.",
      "technique": "Báistte dahje vuošša ruotnasiid oanehaččat, juohke šládja sierra.",
      "essentials": [
        "400 g vuššon riisa",
        "200 g spináhta",
        "2 rušppi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "400 g vuššon riisa",
          "200 g spináhta",
          "2 rušppi (gulrøtter)",
          "150 g bønnespirer",
          "4 mani",
          "gochujang",
          "sesamaolju"
        ],
        "steps": [
          "Ráhkat ruotnasiid sierra ja geahččal mágu sesamaoljuin.",
          "Báistte maniid háliidettiin.",
          "Juoge liegga riissa lihtiide ja bija ruotnasiid ja maniid ala.",
          "Guossut gochujangain ja seagut ovdal borrama."
        ]
      },
      "variants": [
        "Dolsot bibimbap guossuhuvvo liegga geađgelihtis."
      ],
      "serving": [
        "Guossut kimchiin."
      ],
      "commonMistakes": [
        "Ale vuošša buot ruotnasiid menddo dipmán."
      ]
    }
  },
  "bulgogi": {
    "summary": "Korea seakka marinerejuvvon gusabiergoláhkit, basson dahje grillen.",
    "body": {
      "overview": "Sojasovsa, vilgeslávki, sohkar ja sesamaolju addet biergui mágu.",
      "history": "Bulgogi lea dovddus oassi Korea grillabiepmus.",
      "flavor": "Njálggis, sálttis ja basson máhcu.",
      "technique": "Čuohpa bierggu seakkát suonaid rastá ja báistte smávva vuoruin.",
      "essentials": [
        "500 g gusabiergu",
        "3 ss sojasovsa",
        "1 ss sohkar"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 25 min + marineren",
        "ingredients": [
          "500 g gusabiergu",
          "3 ss sojasovsa",
          "1 ss sohkar",
          "2 vilgeslávkbana",
          "1 ss sesamaolju",
          "1 unna pæra",
          "giđđalávki"
        ],
        "steps": [
          "Riibbo pæra ja seagut marináda.",
          "Čuohpa bierggu seakka láhkkiide ja marinere galmmihanskábes 30 minuhta.",
          "Báistte smávva vuoruin dassážii go biergu lea gárvvis.",
          "Lasit giđđalávkki ala."
        ]
      },
      "variants": [
        "Mállet svinabiergguin dahje garra marinádain."
      ],
      "serving": [
        "Guossut riissain, saláhtalasttaiguin ja banchanain."
      ],
      "commonMistakes": [
        "Ale deavdde bánnu menddo ollu."
      ]
    }
  },
  "japchae": {
    "summary": "Korea čađačuovgi nudelat søtpotetstárkkas (søtpotetstivelse), ruotnasiiguin ja soja-sesamasovssain.",
    "body": {
      "overview": "Nudelat seaguhuvvojit basson ruotnasiiguin ja vejolaččat biergguin.",
      "history": "Japchae guossuhuvvo sihke feasttain ja árgabiepmuin Koreas.",
      "flavor": "Njuovžilis nudelat, geahppis njálggis máhcu ja sesama hádja.",
      "technique": "Ráhkat ruotnasiid sierra vai hápmi bissá.",
      "essentials": [
        "200 g dangmyeon",
        "1 rušpi",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "200 g dangmyeon",
          "1 rušpi",
          "1 lávki",
          "150 g spináhta",
          "100 g guopparat",
          "3 ss sojasovsa",
          "sesamaolju",
          "sohkar"
        ],
        "steps": [
          "Vuošša nudeliid páhka bagadusa mielde.",
          "Báistte lávkki, rušpi ja guoppariid; vuošša spináhta oanehaččat.",
          "Seagut nudeliid ruotnasiiguin, sojasovssain ja veahá sohkáriin.",
          "Geahččal mágu sesamaoljuin."
        ]
      },
      "variants": [
        "Mállet gusabiergguin dahje bierggu haga."
      ],
      "serving": [
        "Guossut lieggasin dahje lanjat temperatuvrras."
      ],
      "commonMistakes": [
        "Ale vuošša nudeliid menddo guhkit."
      ]
    }
  },
  "kimchi-jjigae": {
    "summary": "Korea ruitoborramuš fermenterejuvvon kimchiin, tofuin ja dávjá svinabiergguin.",
    "body": {
      "overview": "Láddan kimchi addá suvrra mágu, chili ja nana mágu.",
      "history": "Kimchi jjigae lea dábálaš Korea ruovttubiebmu.",
      "flavor": "Suvrra, garra ja nana.",
      "technique": "Geavat bures láddan kimchi ja vuošša hiljit.",
      "essentials": [
        "300 g kimchi",
        "200 g tofu",
        "200 g svinabiergu"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "300 g kimchi",
          "200 g tofu",
          "200 g svinabiergu",
          "500 ml liemi",
          "1 lávki",
          "gochugaru"
        ],
        "steps": [
          "Báistte svinabierggu ja kimchi oanehaččat.",
          "Lasit liema, lávkki ja chili mágu mielde.",
          "Vuošša hiljit dassážii go biergu lea ollásit vuššon.",
          "Lasit tofu loahpas."
        ]
      },
      "variants": [
        "Mállet tunfiskain dahje bierggu haga."
      ],
      "serving": [
        "Guossut riissain ja smávva lasáhusaiguin."
      ],
      "commonMistakes": [
        "Ale sálte ovdal go leat geahččalan kimchiliema mágu."
      ]
    }
  },
  "tteokbokki": {
    "summary": "Korea riisagáhkut njálggis ja garra chilisovssas.",
    "body": {
      "overview": "Guhkes jorba riisagáhkut vuššojuvvojit gochujangsovssas.",
      "history": "Rukses garra málle lea dovddus Korea gáhtabiebmu.",
      "flavor": "Njuovžilis, dipma, njálggis ja garra.",
      "technique": "Vuošša riisagáhkuid hiljit dassážii go leat dipmat ja sovsa suohku.",
      "essentials": [
        "400 g Korea riisagáhkut",
        "500 ml liemi",
        "2 ss gochujang"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "400 g Korea riisagáhkut",
          "500 ml liemi",
          "2 ss gochujang",
          "1 ss sohkar",
          "1 ss sojasovsa",
          "giđđalávki"
        ],
        "steps": [
          "Njuoskat riisagáhkuid dárbbu mielde páhka bagadusa mielde.",
          "Vuošša liema gochujangain, sohkáriin ja sojasovssain.",
          "Lasit riisagáhkuid ja vuošša hiljit seaguhettiin dassážii go leat dipmat ja sovsa šaddá suohkat.",
          "Lasit giđđalávkki ala."
        ]
      },
      "variants": [
        "Gungjung tteokbokki sojasovssain."
      ],
      "serving": [
        "Guossut guollegáhkuiguin dahje vuššon moniin."
      ],
      "commonMistakes": [
        "Ale divtte sovssa goikat ovdal go riisagáhkut leat dipmat."
      ]
    }
  },
  "samgyeopsal": {
    "summary": "Korea grillen svinabiergoláhkit čoavjji oasis.",
    "body": {
      "overview": "Biergu grillejuvvo dávjá beavddis ja borrojuvvo saláhtalasttaiguin ja lasáhusaiguin.",
      "history": "Samgyeopsal lea dábálaš Korea oktasaš grillabiebmokultuvrras.",
      "flavor": "Nana basson máhcu ja varas lasáhusat.",
      "technique": "Grille smávva vuoruin ja divtte buoiddi golgat eret.",
      "essentials": [
        "600 g svinačoavjebiergu láhkiin (svinebuk)",
        "saláhtalasttat",
        "vilgeslávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "600 g svinačoavjebiergu láhkiin (svinebuk)",
          "saláhtalasttat",
          "vilgeslávki",
          "ssamjang",
          "kimchi",
          "riisa"
        ],
        "steps": [
          "Grille bierggu liegga grillis dahje bánnus dassážii go lea ollásit basson.",
          "Čuohpa smávva bihtáide buhtes skierraiguin dahje niibbiin.",
          "Bija bierggu, ssamjang ja lasáhusaid saláhtalastii.",
          "Guossut dakkaviđe."
        ]
      },
      "variants": [
        "Biergoláhkiid assodat molsašuddá; biergu sáhttá guossuhuvvot marináda haga."
      ],
      "serving": [
        "Guossut kimchiin, riissain ja vilgeslávkkiin."
      ],
      "commonMistakes": [
        "Ale geavat seamma reaidduid vuššakeahtes ja gárves biergui almmá ahte basat daid gaskkas."
      ]
    }
  },
  "banh-xeo": {
    "summary": "Vietnam garas riisabánnogáhku gurkemeiein, bønnespireriiguin ja dávjá rekerain dahje svinabiergguin.",
    "body": {
      "overview": "Seakka seaguhus bassojuvvo garasin ja máhccojuvvo deavdda badjel.",
      "history": "Borramuš gávdno máŋgga guovllulaš málle mielde Vietnams.",
      "flavor": "Garas, geahppis máisttat ja varas urtat.",
      "technique": "Geavat liegga bánnu ja seakka gearddi seaguhusas vai gáhku šaddá garasin.",
      "essentials": [
        "200 g riisajáffut",
        "300 ml čáhci",
        "100 ml kokosmielki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "200 g riisajáffut",
          "300 ml čáhci",
          "100 ml kokosmielki",
          "½ ts gurkemeie",
          "200 g rekerat",
          "150 g bønnespirer",
          "olju"
        ],
        "steps": [
          "Seagut jáfuid, čázi, kokosmielkki ja gurkemeie.",
          "Báistte rekeriid ollásit gárvásin.",
          "Njorre seakka gearddi seaguhusas liegga oljjuin voiddasuvvon bánnui.",
          "Lasit rekeriid ja bønnespireriid, báistte garasin ja máhccut."
        ]
      },
      "variants": [
        "Smávva gáhkut guovddáš Vietnams ja stuorát mállet máttaguovllus."
      ],
      "serving": [
        "Guossut saláhtain, urtaiguin ja nước chấm."
      ],
      "commonMistakes": [
        "Ale geavat menddo suohkat seaguhusa."
      ]
    }
  },
  "bun-bo-hue": {
    "summary": "Vietnam garra nudelamális gusabiergguin, sitrovnnarássiin ja chiliin.",
    "body": {
      "overview": "Jorba riisanudelat guossuhuvvojit hádját biergoliemis, dávjá fermenterejuvvon rekepastain.",
      "history": "Borramuš čatnasa Huế gávpogii guovddáš Vietnams.",
      "flavor": "Garra, nana ja sitrusmáhcu.",
      "technique": "Divtte liema vuoššat hiljit sitrovnnarássiin ja geahččal mágu dađistaga.",
      "essentials": [
        "500 g gusabiergu vuššamii",
        "1,5 l liemi",
        "3 sitrovnnarássestávra"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2 diimmu",
        "ingredients": [
          "500 g gusabiergu vuššamii",
          "1,5 l liemi",
          "3 sitrovnnarássestávra",
          "300 g assás riisanudelat",
          "chiliolju",
          "guollesovsa",
          "Fermenterejuvvon rekepasta mágu mielde"
        ],
        "steps": [
          "Vuošša bierggu hiljit liemis veahá mollon sitrovnnarássiin dassážii go biergu lea dipma.",
          "Geahččal mágu guollesovssain, chiliin ja veahá fermenterejuvvon rekepastain.",
          "Vuošša nudeliid sierra.",
          "Čuohpa bierggu ja guossut liemis nudeliiguin."
        ]
      },
      "variants": [
        "Árbevirolaš mállet sáhttet sisttisdoallat maiddái svinabierggu ja eará biergobiebmuid."
      ],
      "serving": [
        "Guossut limein, urtaiguin ja lávkeláhkiiguin."
      ],
      "commonMistakes": [
        "Ale geavat menddo olu rekepasta."
      ]
    }
  },
  "cao-lau": {
    "summary": "Hội An nudelaborramuš svinabiergguin, urtaiguin ja garas lasáhusain.",
    "body": {
      "overview": "Nana nudelat guossuhuvvojit veahá liemiin, máisttalaš biergguin ja ruotnasiiguin.",
      "history": "Cao lầu čatnasa Hội An báikkálaš biebmokultuvrii.",
      "flavor": "Sálttis, varas urtat ja dipma ja garas ávdnasat.",
      "technique": "Geavat nana nudeliid ja nana liema; ruovttumálle lea árbevirolaš biepmu molssaeaktu.",
      "essentials": [
        "300 g assás riisanudelat",
        "400 g svinabiergu",
        "2 ss sojasovsa"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2 diimmu",
        "ingredients": [
          "300 g assás riisanudelat",
          "400 g svinabiergu",
          "2 ss sojasovsa",
          "vilgeslávki",
          "200 ml liemi",
          "bønnespirer",
          "urtat",
          "garas riisabáhpár"
        ],
        "steps": [
          "Vuošša svinabierggu hiljit sojasovssain, vilgeslávkkiin ja liemiin dassážii go lea dipma.",
          "Vuošša nudeliid bagadusa mielde.",
          "Čuohpa bierggu ja juoge nudeliid ja ruotnasiid lihtiide.",
          "Lasit veahá liema ja garas riisabáhpára."
        ]
      },
      "variants": [
        "Ruovttumálle geavaha eará nudeliid báikkálaš cao lầu nudeliid sadjái."
      ],
      "serving": [
        "Guossut varas urtaiguin ja limein mágu mielde."
      ],
      "commonMistakes": [
        "Ale deavdde lihti liemiin nugo máli."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
