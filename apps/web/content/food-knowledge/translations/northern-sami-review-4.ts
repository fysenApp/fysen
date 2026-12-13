import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Northern Sami working drafts. Condensed prose, NOT approved translations.
// Review ingredient identities, terminology, spelling, morphology, recipe steps and food safety with a qualified native speaker.
// In particular: loanwords for vegetables, spices and cooking equipment; wording for fermentation, frying and steaming.
// Reference for further review: https://giellatekno.uit.no/dicts/smedicts.nob.html
// Review-only; do not import into the public locale resolver.
export const northernSamiArticleReview4 = {
  "arancini": {
    "summary": "Sicilia oljjus basson riisabollat, main leat ragù, vuostá dahje ruotnasat siste.",
    "body": {
      "overview": "Galbmon riisa hábmejuvvo deavdda birra. Olggobealli galgá leat garas ja siskkobealli dipma.",
      "history": "Sicilias leat guhkes árbevierut deavdojuvvon riisabiepmuin. Namat arancini ja arancine rievddadit guovllu mielde.",
      "flavor": "Riisa, tomáhta, biergu, suddan vuostá ja basson láibi.",
      "technique": "Riisa galgá čatnat oktii, muhto ii leat njuoska. Galmmet deavdda ja bollaid ovdal bassima.",
      "essentials": [
        "Galbmon riisa, liemi ja vejolaš safrán.",
        "Suohkat ragù, vuostá, earttat dahje guopparat.",
        "Jáffut ja láibeborcagat.",
        "Dássedis lieggas olju."
      ],
      "recipe": {
        "label": "Arancini mozzarellain ja tomáhtaragùin",
        "yield": "10–12 bihtá",
        "time": "Sullii 90 min + galmmen",
        "ingredients": [
          "350 g risottoriisa",
          "9 dl liemi",
          "1 unna veaháš safrána, jus háliidat",
          "40 g parmesan",
          "250 g suohkat biergo- dahje linseragù",
          "150 g mozzarella bihtáin",
          "80 g nisojáffut",
          "2 mani",
          "150 g láibeborcagat",
          "olju bassimii"
        ],
        "steps": [
          "Vuošša riissa liemis dipmán ja measta goikasin, lasit parmesana ja galmmet ollásit.",
          "Geavat suohkat galbma ragù ja mozzarella mas čáhci lea golgan eret.",
          "Hábme riissa ragù ja mozzarella birra nana bollan dahje guhkes hápmái.",
          "Jorgal jáfuin, maniiguin ja láibeborcagiiguin ja galmmet unnimusat 20 minuhta.",
          "Báistte oljjus dassážii go olggobealli lea fiskesruškes, ja divtte oljju golgat eret."
        ]
      },
      "variants": [
        "Al ragù biergosovssain, earttaiguin ja vuostáin.",
        "Al burro vuostáin ja dávjá skiŋkkain.",
        "Guopparat, aubergine dahje spináhta."
      ],
      "serving": [
        "Guossut lieggasin maŋŋá oanehis vuoigŋama.",
        "Heive gaskabiebmun, antipastoin dahje gáhtabiebmun."
      ],
      "commonMistakes": [
        "Menddo njuoska riisa.",
        "Liegga dahje golggi deavdda.",
        "Menddo galbma olju."
      ]
    }
  },
  "pasta-alla-norma": {
    "summary": "Sicilia pasta tomáhtaiguin, aubergine, basilikain ja sálttis ricottain, erenoamážit Catanias.",
    "body": {
      "overview": "Tomáhtasovsa, basson aubergine, pasta, varas basilika ja ricotta salata leat biepmu váldoávdnasat.",
      "history": "Borramuš čatnasa Cataniai. Nama čatnet dávjá Bellini opera Normai, muhto nama birra leat máŋga muitalusa.",
      "flavor": "Njálggis ja suvrra tomáhta, dipma aubergine, basilika ja sálttis ricotta.",
      "technique": "Báistte aubergine ruškadin ja dipmán. Vuošša tomáhtasovssa suohkkadin ja lasit veahá pastavuššančázi.",
      "essentials": [
        "Láddan tomáhtat dahje buorit boaksatomáhtat.",
        "Fiskesruškes ja dipma basson aubergine.",
        "Ricotta salata, ii varas ricotta.",
        "Basilika ja pasta al dente."
      ],
      "recipe": {
        "label": "Pasta alla Norma ruovttus",
        "yield": "4 oasi",
        "time": "Sullii 50 min",
        "ingredients": [
          "400 g rigatoni, maccheroni dahje spaghetti",
          "2 aubergine",
          "700 g čuhppojuvvon dahje olles boaksatomáhtat",
          "2 vilgeslávkbana",
          "oliivaolju",
          "1 basilikačuohppa",
          "80–100 g ricotta salata",
          "sálti ja čáhppes bihppor"
        ],
        "steps": [
          "Čuohpa aubergine láhkkiide dahje bihtáide, sálte veahá ja goikat.",
          "Báistte aubergine oliivaoljjus dassážii go lea ruškes ja dipma; bija eret.",
          "Báistte vilgeslávkki oanehaččat, lasit tomáhtaid ja vuošša sovssa suohkkadin.",
          "Vuošša pasta al dente ja vurke gova vuššančázi.",
          "Seagut pasta tomáhtasovssain ja veahá vuššančáziin, lasit eanas aubergine ja basilika.",
          "Guossut báhcán aubergine ja olu riibbojuvvon ricotta salatain."
        ]
      },
      "variants": [
        "Catania málle maccheroniin dahje eará oanehis pastain.",
        "Ommanis basson aubergine.",
        "Ricotta salata sáhttá leat iešguđetlágan sálttis ja goikkis."
      ],
      "serving": [
        "Guossut dakkaviđe.",
        "Álkes ruoná lasáhus lea doarvái."
      ],
      "commonMistakes": [
        "Vuššakeahtes dahje čuovgat aubergine.",
        "Varas ricotta ricotta salata sadjái.",
        "Menddo olu sovsa."
      ]
    }
  },
  "manakish": {
    "summary": "Levanta duolba láibi za’atara, vuostá, bierggu dahje eará ávdnasiiguin alde.",
    "body": {
      "overview": "Dipma dáigi hábmejuvvo duolbbasin ja ávdnasat biddjojuvvojit ala ovdal bassima.",
      "history": "Manakish dahje manoushe gullá Libanona ja lagas riikkaid láibun- ja iđitbiebmoárbevieruide.",
      "flavor": "Basson láibi, za’atar, sesama ja suvrra sumak.",
      "technique": "Divtte dáiggi geavvat doarvái, ja hábme dan seakkáseabbon go assás pizza. Seagut za’atara oliivaoljuin seaguhussan maid sáhttá juohkit dáiggi ala.",
      "essentials": [
        "Dipma nisojáffodáigi jeasttain.",
        "Za’atar ja oliivaolju.",
        "Alla báistintemperatuvra.",
        "Varas ruotnasat, labneh dahje suvrra ruotnasat."
      ],
      "recipe": {
        "label": "Manakish za’atarain",
        "yield": "6 smávva láibbi",
        "time": "Sullii 90 min",
        "ingredients": [
          "500 g nisojáffut",
          "7 g goikejeasta",
          "3 dl loika čáhci",
          "1 ts sohkar",
          "1,5 ts sálti",
          "2 ss oliivaolju",
          "5 ss za’atar",
          "5 ss oliivaolju láibbi ala"
        ],
        "steps": [
          "Soatkka jáfuid, jeastta, čázi, sohkára, sáltti ja oljju dipma dáigin ja divtte geavvat measta duppal sturrodahkii.",
          "Seagut za’atara ja oliivaoljju suohkat seaguhussan.",
          "Juođe dáiggi guđa bihttái ja deaddil duolba láibin.",
          "Juoge za’atarseaguhusa seakka gearddin ja guođe unna ravdda haga.",
          "Báistte ovddalgihtii liggejuvvon vuoládagas alla temperatuvrras dassážii go vuoládat lea fiskesruškes ja ravda áibbas."
        ]
      },
      "variants": [
        "Za’atar manakish.",
        "Vuostámanakish sálttis suddan vuostáin.",
        "Biergguin deavdojuvvon málle.",
        "Vuostá ja za’atar oktii."
      ],
      "serving": [
        "Guossut lieggasin, dávjá tomáhtain, gurkkáin ja urtaiguin.",
        "Labneh ja oliivat heivejit iđitbiepmu lusa."
      ],
      "commonMistakes": [
        "Menddo olu olju ja ávdnasat alde.",
        "Menddo assás dáigi.",
        "Menddo vuollegis ommantemperatuvra."
      ]
    }
  },
  "pide": {
    "summary": "Durki ommanis basson duolba láibi, dávjá fatnasa hápmásaš, biergguin, vuostáin, ruotnasiiguin dahje moniin alde.",
    "body": {
      "overview": "Pide ráhkaduvvo dipma jeastadáiggis. Ravddat máhccojuvvojit deavdda badjel vai deavdda báhcá siste, muhto guovddáš lea rabas.",
      "history": "Durkkis leat máŋga guovllulaš pide-málle. Namma sáhttá oaivvildit maiddái eará láibbiid.",
      "flavor": "Basson dáigi, sálttis vuostá, máisttalaš biergu dahje ruotnasat.",
      "technique": "Hábme dáiggi seakkasin guovddážis ja assáseabbon ravddain. Báistte hui liegga vuoládagas.",
      "essentials": [
        "Njuovžilis jeastadáigi.",
        "Guhkes dahje fatnasa hápmásaš láibi.",
        "Vuostá, biergu dahje ruotnasat alde.",
        "Alla ommantemperatuvra."
      ],
      "recipe": {
        "label": "Pide vuostáin ja urtaiguin",
        "yield": "4 pide",
        "time": "Sullii 90 min",
        "ingredients": [
          "500 g nisojáffut",
          "7 g goikejeasta",
          "3 dl loika čáhci",
          "1 ts sohkar",
          "1,5 ts sálti",
          "2 ss oliivaolju",
          "300 g riibbojuvvon mozzarella dahje geahppis vilges vuostá",
          "150 g feta",
          "persilla",
          "1 monni ravdda voiddasamii, jus háliidat"
        ],
        "steps": [
          "Soatkka dáiggi njuovžilin ja divtte geavvat measta duppal sturrodahkii.",
          "Juođe njealljái ja gease juohke bihtá guhkes hápmái.",
          "Juoge vuostá ja urtaid guovddážii ja guođe 2–3 cm ravdda haga.",
          "Máhccut ravddaid sisa ja deaddil gežiid oktii fatnasa hápmái.",
          "Báistte hui liegga geađggis dahje stális dassážii go vuoládat lea ruškes ja vuostá suddá; vejolaččat voiddas ravdda."
        ]
      },
      "variants": [
        "Kaşarlı pide vuostáin.",
        "Kıymalı pide máisttalaš biergodáiggiin.",
        "Kuşbaşılı pide smávva biergobihtáiguin.",
        "Monni sáhttá lasihuvvot bassima loahpas."
      ],
      "serving": [
        "Čuohpa bihtáide ja guossut lieggasin.",
        "Saláhta, sitrovdna dahje ayran heive."
      ],
      "commonMistakes": [
        "Menddo olu ávdnasat alde.",
        "Menddo vuollegis báistintemperatuvra.",
        "Menddo assás ravda."
      ]
    }
  },
  "koshari": {
    "summary": "Egypta árgabiebmu riissain, linseiguin, pastain, kikearttaiguin, tomáhtasovssain ja basson lávkkiin.",
    "body": {
      "overview": "Riisa, linssat ja pasta leat vuođđun. Tomáhtasovsa, vilgeslávkeeddik ja garas lávki addet mágu.",
      "history": "Koshari lea Egypta dovddus našunálabiebmu ja dábálaš gáhtabiebmu.",
      "flavor": "Suvrra tomáhta, vilgeslávki, chili ja garas basson lávki.",
      "technique": "Vuošša riissa, linssaid ja pasta sierra. Báistte lávkki dassážii go šaddá garasin.",
      "essentials": [
        "Riisa, ruškes linssat ja smávva pasta.",
        "Kikearttat.",
        "Máisttalaš tomáhtasovsa.",
        "Vilgeslávkeeddik ja garas basson lávki."
      ],
      "recipe": {
        "label": "Koshari ruovttus",
        "yield": "6 oasi",
        "time": "Sullii 70 min",
        "ingredients": [
          "250 g riisa",
          "200 g ruškes linssat",
          "200 g smávva pasta dahje makaroni",
          "1 boaksa kikearttat",
          "4 stuorra lávkki seakka láhkiin",
          "1 boaksa čuhppojuvvon tomáhtat",
          "4 vilgeslávkbana",
          "2 ss eddik",
          "spisskummen ja chili",
          "olju"
        ],
        "steps": [
          "Vuošša linssaid measta dipmán ja vuošša riissa sierra dahje oktan.",
          "Vuošša pasta al dente ja ligge kikearttaid.",
          "Báistte lávkki moatti vuorus dassážii go lea ruškes ja garas ja divtte oljju golgat eret.",
          "Vuošša tomáhtaid vilgeslávkkiin, spisskummeniin ja chiliin suohkat sovssan; seagut veahá vilgeslávkki eddihiin.",
          "Juoge riissa, linssaid, pasta ja kikearttaid lihtiide, lasit tomáhtasovssa, eddihka ja olu garas lávkki ala."
        ]
      },
      "variants": [
        "Riissa, linssaid ja pasta mearri molsašuddá.",
        "Chilisovsa sáhttá guossuhuvvot sierra.",
        "Muhtumat geavahit vermicelli riissain."
      ],
      "serving": [
        "Guossut lieggasin geardálagaid, vai lávki bissá garasin.",
        "Eddik- ja chilisovsa dávjá leat beavddis."
      ],
      "commonMistakes": [
        "Buot ávdnasiid vuššan oktanaga.",
        "Lávki mii lea dušše dipma ja ruškes.",
        "Menddo geahppis tomáhtasovsa."
      ]
    }
  },
  "smashburger": {
    "summary": "Burger mas biergobolla deaddilojuvvo hui liegga vuoládahkii vai šaddá seakka ja garas olggobealde.",
    "body": {
      "overview": "Biergu deaddilojuvvo ovtta geardde báistima álggus. Stuorra oassi bierggus guoská liegga stálii ja šaddá ruškadin.",
      "history": "Seakka burgereat leat guhkes áiggi ráhkaduvvon USA:s. Smashburger lea ođđa restoráŋŋaid dovddus namma.",
      "flavor": "Basson bierggu, sáltti, suddan vuostá ja dipma láibbi máhcu.",
      "technique": "Geavat galbma biergodáiggi mas lea doarvái buoidi. Deaddil ovtta geardde hui liegga stális.",
      "essentials": [
        "Biergodáigi mas lea doarvái buoidi.",
        "Hui liegga stáli dahje ruovdebánnu.",
        "Ovtta geardde nana deaddin álggus.",
        "Dipma láibi, vuostá ja smávva lasáhusat."
      ],
      "recipe": {
        "label": "Duppal smashburger",
        "yield": "4 burger",
        "time": "Sullii 25 min",
        "ingredients": [
          "600 g biergodáiggi mas lea sullii 20 % buoidi",
          "8 láhki burgervuostá",
          "4 dipma burgerláibbi",
          "sálti ja bihppor",
          "1 lávki hui seakka láhkiin",
          "suvrra gurká",
          "majonesa, sennep ja ketchup mágu mielde",
          "veahá vuodja láibbiide"
        ],
        "steps": [
          "Juođe bierggu gávcci bollan, ale deaddil daid nanusin.",
          "Báistte láibbi čuohppanbeali veahá vuojas ja bija eret.",
          "Bija biergobollaid hui liegga stálii dahje ruovdebánnui ja deaddil daid duolbbasin dakkaviđe.",
          "Sálte, divtte šaddat sevdnjes ruškes olggobealli, jorgal ovtta geardde ja bija vuostá ala.",
          "Bija guokte biergogáhku juohke láibái ja guossut dakkaviđe lávkkiin, suvrra gurkkáin ja sovssain."
        ]
      },
      "variants": [
        "Duppal smash guvtti seakka biergogáhkuin.",
        "Oklahoma onion burger seakka lávkkiin bierggus.",
        "Single smash ovttain gáhkuin."
      ],
      "serving": [
        "Guossut dakkaviđe.",
        "Suvrra gurká ja lávki heivejit bierggu ja vuostá lusa."
      ],
      "commonMistakes": [
        "Bánnu mii ii gierdda alla liegga.",
        "Bierggu hábmen ovdal bassima.",
        "Bierggu deaddin máŋgii bassima áigge."
      ]
    }
  },
  "fish-taco": {
    "summary": "Baja málle taco guoliin, maisatortillain, kálain, sovssain, salsain ja limein.",
    "body": {
      "overview": "Liegga guolli, dipma tortilla, garas kála ja suvrra lime heivejit oktii. Baja málle geavaha dávjá oljjus basson guoli.",
      "history": "Guolletaco čatnasa Baja California mearragávpogiidda ja lea dovddus Meksiko gáhtabiebmu.",
      "flavor": "Varas, sálttis ja suvrra, basson guolli, kála, chili ja dipma sovsa.",
      "technique": "Guolli ii dárbbaš guhkes bassima. Geavat galbma jáffoseaguhusa ja doarvái liegga oljju.",
      "essentials": [
        "Nana vilges guolli dahje eará mearrabiebmu.",
        "Smávva maisatortillat.",
        "Seakka kála ja varas salsa.",
        "Lime ja suvrra dipma sovsa."
      ],
      "recipe": {
        "label": "Baja málle guolletaco",
        "yield": "12 tacos",
        "time": "Sullii 40 min",
        "ingredients": [
          "700 g dorski, sáidi dahje eará nana vilges guolli",
          "150 g nisojáffut",
          "1 ts gáhkkenbulvar",
          "2 dl jiekŋagalbma bubbločáhci dahje vuola",
          "sálti ja chili",
          "Olju bassimii, mas ii leat nana máhcu.",
          "12 maisatortilla",
          "300 g seakkát čuhppojuvvon kála",
          "1 dl jogurta dahje majonesa",
          "lime, koriander ja salsa"
        ],
        "steps": [
          "Čuohpa guoli guhkes bihtáide ja goikat bures.",
          "Seagut jáfuid, gáhkkenbulvara, máisttaid ja jiekŋagalbma čázi jođánit geahppes seaguhussan.",
          "Bija guoli seaguhussii ja báistte liegga oljjus dassážii go olggobealli lea fiskesruškes ja guolli ollásit vuššon.",
          "Seagut jogurtta dahje majonesa, lime ja sáltti sovssan ja ligge tortilláid.",
          "Deavdde tortilláid guoliin, kálain, sovssain, salsain, korianderin ja olu limein."
        ]
      },
      "variants": [
        "Oljjus basson Baja málle.",
        "Grillen guolli salsain ja kálain.",
        "Reketaco guoli sadjái.",
        "Tostada mearriebiepmuin."
      ],
      "serving": [
        "Guossut guoli dakkaviđe.",
        "Galbma varas kála ja lime heivejit liegga guolái."
      ],
      "commonMistakes": [
        "Njuoska guolli.",
        "Menddo galbma olju.",
        "Menddo olu sovsa."
      ]
    }
  },
  "dosa": {
    "summary": "Mátta-India seakka ja garas bánnogáhku buvttáhuvvon riisa- ja urad dal-seaguhusas, sambarin ja chutneyin.",
    "body": {
      "overview": "Riisa ja urad dal mollejuvvojit njuovžilis seaguhussan mii fermenterejuvvo. Dosa sáhttá leat deavdda haga dahje buđetdeavddain.",
      "history": "Dosa lea dološ Mátta-India biebmoárbevierru mas leat máŋga guovllulaš málle.",
      "flavor": "Veahá suvrra ja basson máhcu, garas gáhku sambarin ja chutneyin.",
      "technique": "Divtte seaguhusa fermenteret doarvái guhkit. Bánnu galgá leat liegga, muhto ii menddo liegga.",
      "essentials": [
        "Riisa ja urad dal sierra njuoskkaduvvon.",
        "Fermenteren mii addá suvrra mágu ja áimmu.",
        "Duolba liegga bánnu dahje tawa.",
        "Sambar, kokoschutney ja vejolaš buđetdeavdda."
      ],
      "recipe": {
        "label": "Masala dosa ruovttus",
        "yield": "8–10 dosa",
        "time": "Sullii 45 min + njuoskkadeapmi ja fermenteren",
        "ingredients": [
          "300 g riisa",
          "100 g urad dal",
          "1/2 ts bukkehornkløver-siepmana, jus háliidat",
          "sálti",
          "olju dahje ghee",
          "500 g vuššon buđehat",
          "1 lávki",
          "1 ts sennepssiepmana",
          "gurkemeie ja chili",
          "karrilasttat, jus háliidat"
        ],
        "steps": [
          "Njuoskat riissa ja urad dal sierra unnimusat njeallje diimmu ja molle čáziin njuovžilis seaguhussan.",
          "Seagut ja divtte fermenteret liegga sajis dassážii go lea áibbas ja veahá suvrra.",
          "Báistte lávkki, sennepssiepmanaid ja máisttaid ja seagut stuorát mollon buđehiid mielde.",
          "Njorre seaguhusa liegga bánnui ja juoge jođánit seakka gearddin, lasit veahá oljju ravdda birra.",
          "Go dosa lea garas ja luovvana bánnus, bija buđetdeavdda ala, máhccut ja guossut dakkaviđe."
        ]
      },
      "variants": [
        "Plain dosa deavdda haga.",
        "Masala dosa máisttalaš buđehiiguin.",
        "Paper dosa hui stuoris ja seakka.",
        "Neer dosa ja eará guovllulaš mállet."
      ],
      "serving": [
        "Guossut dakkaviđe bánnus.",
        "Sambar ja chutney addet čázi, suvrra mágu ja máisttaid."
      ],
      "commonMistakes": [
        "Menddo oanehis fermenteren.",
        "Menddo suohkat seaguhus.",
        "Gárves dosaid bidjan badjálagaid."
      ]
    }
  },
  "banh-mi": {
    "summary": "Vietnam baguettaláibi suvrra ruotnasiiguin, urtaiguin, chiliin ja biergo- dahje tofudeavddain.",
    "body": {
      "overview": "Bánh mì lea sihke láibbi ja deavdojuvvon láibbi namma. Garas láibi, deavdda, suvrra ruotnasat, koriander ja chili leat guovddážis.",
      "history": "Borramuš čájeha Vietnama koloniijahistorjjá ja fránskalaš baguetta ja paté heiveheami báikkálaš ávdnasiidda.",
      "flavor": "Garas, varas, suvrra, sálttis ja dávjá garra chili.",
      "technique": "Ligge láibbi oanehaččat. Suvrra ruotnasat galget leat doarvái suvrát.",
      "essentials": [
        "Geahppes baguetta dahje bánh mì-láibi.",
        "Suvrra rušpi ja daikon dahje reddik.",
        "Koriander, gurká ja chili.",
        "Svinabiergu, vuoncábiergu, paté, omelehtta dahje tofu."
      ],
      "recipe": {
        "label": "Bánh mì sitrovnnarássi-tofuin",
        "yield": "4 deavdojuvvon láibbi",
        "time": "Sullii 40 min",
        "ingredients": [
          "4 smávva baguetta",
          "400 g nana tofu",
          "1 sitrovnnarássi, smávvát čuhppojuvvon",
          "2 ss sojasovsa",
          "1 ss sohkar",
          "2 rušppi",
          "150 g daikon dahje reddik",
          "4 ss riisaeddik",
          "gurká ja koriander",
          "majonesa ja chili"
        ],
        "steps": [
          "Čuohpa rušppiid ja daikon seakkasin ja bija riisaeddihii veahá sohkáriin ja sálttiin.",
          "Deaddil čázi eret tofus, čuohpa láhkkiide ja marinere sitrovnnarássiin, sojasovssain ja veahá sohkáriin.",
          "Báistte tofu alla lieggas dassážii go olggobealli lea fiskesruškes.",
          "Ligge baguettaid oanehaččat, juoge daid ja voiddas majonesain.",
          "Deavdde tofuin, suvrra ruotnasiiguin, gurkkáin, korianderin ja chiliin ja guossut dakkaviđe."
        ]
      },
      "variants": [
        "Bánh mì thịt iešguđetlágan svinabiergguin.",
        "Vuoncábiergu sitrovnnarássiin dahje grillen vuoncábiergu.",
        "Tofu, guopparat dahje omelehtta bierggu haga."
      ],
      "serving": [
        "Bora varasin go láibi ain lea garas.",
        "Lassi chili ja varas koriander addet mágu."
      ],
      "commonMistakes": [
        "Lossat, nana baguetta.",
        "Menddo njálggis suvrra ruotnasat.",
        "Láibbi deavdin menddo árrat."
      ]
    }
  },
  "gyoza": {
    "summary": "Japána seakka dáiggeskuoru main lea njálggis deavdda, dávjá basson vuolábealde ja maŋŋá bávkkanusain vuššon.",
    "body": {
      "overview": "Gyoza vuoládat lea ruškes ja garas, muhto dáigi lea dipma. Deavdda lea dávjá svinabiergu ja kála.",
      "history": "Japána gyoza lea lagas fuolki Kiinna jiaozii. Borramuš viidánii Japánis 1900-logus.",
      "flavor": "Njálggis, sálttis deavdda, geahppes dáigi ja basson vuoládat. Sojasovsa ja eddik addet suvrra mágu.",
      "technique": "Báistte álggos oljjus, lasit veahá čázi ja gokča. Loahpas váldde gokčasa eret vai vuoládat šaddá garasin.",
      "essentials": [
        "Seakka gyoza-dáiggeláhkit.",
        "Smávvát čuhppojuvvon kála, ingefær, vilgeslávki ja giđđalávki.",
        "Svinabiergu, vuoncábiergu, guopparat dahje ruotnasat.",
        "Sojasovsa, sesamaolju ja riisaeddik."
      ],
      "recipe": {
        "label": "Bánnus basson gyoza",
        "yield": "Sullii 28 bihtá",
        "time": "Sullii 55 min",
        "ingredients": [
          "28 gyoza-dáiggeláhki",
          "300 g svinabiergodáiggi",
          "200 g seakkát čuhppojuvvon oaivekála (hodekål)",
          "2 giđđalávkki",
          "1 ss riibbojuvvon ingefær",
          "1 vilgeslávkeban",
          "1,5 ss sojasovsa",
          "1 ts sesamaolju",
          "olju",
          "1 dl čáhci"
        ],
        "steps": [
          "Sálte kála veahá, divtte leat logi minuhta ja deaddil čázi eret.",
          "Seagut kála, bierggu, giđđalávkki, ingefær, vilgeslávkki, sojasovssa ja sesamaoljju.",
          "Bija unna baste deavdda juohke dáiggeláhkái, njuoskat ravdda ja máhccut gitta.",
          "Báistte gyoza oljjus dassážii go vuoládat lea fiskesruškes, lasit čázi ja bija gokčasa ala.",
          "Vuošša bávkkanusain dassážii go deavdda lea ollásit basson, váldde gokčasa eret ja divtte vuoládaga šaddat garasin."
        ]
      },
      "variants": [
        "Yaki gyoza bánnus basson ja bávkkanusain vuššon.",
        "Sui gyoza čázis dahje liemis vuššon.",
        "Age gyoza oljjus basson."
      ],
      "serving": [
        "Guossut njuolga bánnus sojasovssain ja riisaeddihiin.",
        "Chiliolju sáhttá lasihuvvot sovssii."
      ],
      "commonMistakes": [
        "Menddo olu deavdda.",
        "Menddo njuoska káladeavdda.",
        "Loahpalaš goike bassima guođđin eret."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
