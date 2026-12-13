import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Northern Sami review drafts; NOT approved translations.
// Source: articles/additional-dishes.ts. Qualified native linguistic, culinary and food-safety review required.
// Ingredient names, loanwords, morphology and cooking terminology are provisional. Do not import into public locale resolver.
// Reference for future review: https://giellatekno.uit.no/dicts/smedicts.nob.html
export const northernSamiArticleReview9 = {
  "com-tam": {
    "summary": "Vietnam doadján riisa, dávjá grillen svinakotelehttain.",
    "body": {
      "overview": "Smávva riisasiepmanaiguin guossuhuvvojit biergu, suvrra ruotnasat ja guollesovsa.",
      "history": "Cơm tấm čatnasa erenoamážit Mátta-Vietnamii ja Ho Chi Minh gávpogii.",
      "flavor": "Njálggis, sálttis, basson ja varas.",
      "technique": "Marinere bierggu ja vuošša riissa sierra.",
      "essentials": [
        "300 g doadján riisa",
        "4 svinakotelehta",
        "2 ss guollesovsa"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min + marineren",
        "ingredients": [
          "300 g doadján riisa",
          "4 svinakotelehta",
          "2 ss guollesovsa",
          "1 ss sohkar",
          "vilgeslávki",
          "gurká",
          "suvrra rušpi"
        ],
        "steps": [
          "Marinere kotelehtaid guollesovssain, sohkáriin ja vilgeslávkkiin galmmihanskábes.",
          "Vuošša riissa páhka bagadusa mielde.",
          "Grille bierggu dassážii go lea ollásit basson.",
          "Guossut gurkkáin, suvrra rušppiin ja sovssain."
        ]
      },
      "variants": [
        "Sáhttá guossuhuvvot maiddái bávkkanusain vuššon monne- ja biergopuddiŋŋain dahje seakka svinanáhkkeláhkiiguin."
      ],
      "serving": [
        "Guossut nước chấm ja giđđalávkeoljuin."
      ],
      "commonMistakes": [
        "Ale buoltte sohkára sisttisdoalli marináda."
      ]
    }
  },
  "bun-rieu": {
    "summary": "Vietnam riisanudelamális tomáhtaiguin ja dávjá krabbain.",
    "body": {
      "overview": "Tomáhtat addet liemii suvrra mágu, krabba dahje eará mearrabiebmu addá mágu.",
      "history": "Bún riêu gávdno Vietnams máŋgga báikkálaš málle mielde.",
      "flavor": "Suvrra, varas ja nana umamimáhcu.",
      "technique": "Vuošša tomáhtaliema hiljit ja lasit krabbaseaguhusa várrogasat.",
      "essentials": [
        "300 g riisanudelat",
        "1 l liemi",
        "400 g tomáhtat"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "300 g riisanudelat",
          "1 l liemi",
          "400 g tomáhtat",
          "200 g krabbabiergu",
          "2 mani",
          "200 g tofu",
          "guollesovsa"
        ],
        "steps": [
          "Vuošša tomáhtaid liemis dassážii go leat dipmat.",
          "Seagut krabbabierggu maniiguin ja bija smávva osiid hiljit vuššojuvvon liemii.",
          "Vuošša monneseaguhusa ollásit gárvásin ja lasit tofu.",
          "Vuošša nudeliid sierra ja guossut liemiin."
        ]
      },
      "variants": [
        "Mállet sniglainiiguin, tofuin dahje eará biergobiebmuiguin."
      ],
      "serving": [
        "Guossut urtaiguin ja limein."
      ],
      "commonMistakes": [
        "Ale seagut garrasit dalle go krabbaseaguhus šaddá nanasin."
      ]
    }
  },
  "banh-cuon": {
    "summary": "Seakka bávkkanusain vuššon riisaláhkit, dávjá rullejuvvon svinabierggu ja guoppariid birra.",
    "body": {
      "overview": "Dipma riisaláhkit deavdojuvvojit basson biergguin ja smávvát čuhppojuvvon guoppariiguin.",
      "history": "Borramuš lea erenoamáš dovddus Davvi-Vietnam iđitbiebmoárbevierus.",
      "flavor": "Dipma, geahppis ja hádját, sálttis-suvrra sovssain.",
      "technique": "Geavat seakka seaguhusa ja oanehis bávkkanusvuššama; ruovttus sáhttá geavahit gokčasa bánnus.",
      "essentials": [
        "150 g riisajáffut",
        "50 g tapiokastárkka",
        "450 ml čáhci"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "150 g riisajáffut",
          "50 g tapiokastárkka",
          "450 ml čáhci",
          "250 g svinabiergodáiggi",
          "30 g goikaduvvon muorraguopparat (tørket tresopp)",
          "lávki",
          "olju"
        ],
        "steps": [
          "Seagut jáfuid, stárkka ja čázi ja divtte seaguhusa vuoigŋat.",
          "Njuoskat guoppariid ja báistte lávkkiin ja biergguin dassážii go lea ollásit basson.",
          "Njorre seakka gearddi oljjuin voiddasuvvon bánnui, gokča ja vuošša bávkkanusain dassážii go láhki lea gárvvis.",
          "Lokte láhki várrogasat, deavdde ja rulle."
        ]
      },
      "variants": [
        "Bánh cuốn sáhttá guossuhuvvot bierggu haga."
      ],
      "serving": [
        "Guossut basson sjalottalávkkiin ja nước chấm."
      ],
      "commonMistakes": [
        "Ale báistte riisaláhkiid garasin."
      ]
    }
  },
  "massaman-curry": {
    "summary": "Thailand curry kokosmielkkiin, buđehiiguin, peanøtteriin ja máisttaiguin.",
    "body": {
      "overview": "Biergu ja buđehat vuššojuvvojit suohkat massamansovssas.",
      "history": "Massaman lea Thailand curryárbevierru mas leat oktavuođat muslima ja Mátta-Asia biebmokultuvrraide.",
      "flavor": "Veahá garra, njálggis, suvrra ja nuohtamáhcu.",
      "technique": "Vuošša bierggu dipmán ovdal go buđehat leat gárvvisat.",
      "essentials": [
        "500 g gusabiergu ruitobiebmui",
        "400 ml kokosmielki",
        "3 ss massamanpasta"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2 diimmu",
        "ingredients": [
          "500 g gusabiergu ruitobiebmui",
          "400 ml kokosmielki",
          "3 ss massamanpasta",
          "300 g buđehat",
          "1 lávki",
          "50 g peaniehtit (peanøtter)",
          "tamarind ja guollesovsa"
        ],
        "steps": [
          "Báistte currypasta veahá kokosmielkkis.",
          "Lasit bierggu ja báhcán kokosmielkki; vuošša hiljit dassážii go biergu lea dipma.",
          "Lasit buđehiid ja lávkki ja vuošša dipmán.",
          "Geahččal mágu tamarindain ja guollesovssain, lasit peanøtteriid ala."
        ]
      },
      "variants": [
        "Vuoncábiergu dahje tofu sáhttá geavahuvvot gusabierggu sadjái."
      ],
      "serving": [
        "Guossut jasminriissain."
      ],
      "commonMistakes": [
        "Ale vuošša buđehiid seamma guhkit go garra bierggu."
      ]
    }
  },
  "panang-curry": {
    "summary": "Thailand suohkat curry kokosmielkkiin, panangpastain ja makrutlimelasttaiguin.",
    "body": {
      "overview": "Panang sovsa lea dávjá suohkadeabbo go eará Thailand curryet.",
      "history": "Borramuš lea dovddus oassi Thailand currykultuvrras.",
      "flavor": "Dipma, sálttis, njálggis ja hádját.",
      "technique": "Vuošša kokosmielkki veahá suohkadin ovdal bierggu lasiheami.",
      "essentials": [
        "400 g gusabiergu seakka láhkiin",
        "400 ml kokosmielki",
        "2 ss panangpasta"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 25–40 min",
        "ingredients": [
          "400 g gusabiergu seakka láhkiin",
          "400 ml kokosmielki",
          "2 ss panangpasta",
          "4 makrutlimelastta",
          "guollesovsa",
          "palmasohkar"
        ],
        "steps": [
          "Báistte pasta kokosmielkki suohkat oasis.",
          "Lasit báhcán kokosmielkki ja vuošša sovssa veahá suohkadin.",
          "Lasit bierggu ja vuošša dassážii go lea gárvvis.",
          "Geahččal mágu guollesovssain ja palmasohkáriin; lasit seakkát čuhppojuvvon makrutlimelasttaid ala."
        ]
      },
      "variants": [
        "Mállet vuoncábiergguin dahje tofuin."
      ],
      "serving": [
        "Guossut riissain."
      ],
      "commonMistakes": [
        "Ale lasit menddo olu čázi sovssii."
      ]
    }
  },
  "som-tam": {
    "summary": "Thailand saláhta seakka ruoná papayabihtáiguin, limein, chiliin ja guollesovssain.",
    "body": {
      "overview": "Papaya seaguhuvvo sovssain mii mollestuvvo morttaris.",
      "history": "Ruoná papayasaláhtas leat nana árbevierut Laos ja Nuortadavvi- Thailand guovlluin.",
      "flavor": "Garas, suvrra, garra ja sálttis.",
      "technique": "Molle sovssa veahá ja seagut papaya mielde almmá dan rihkkuma haga.",
      "essentials": [
        "400 g ruoná papaya",
        "2 lime",
        "2 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 25–40 min",
        "ingredients": [
          "400 g ruoná papaya",
          "2 lime",
          "2 vilgeslávkbana",
          "chili mágu mielde",
          "2 ss guollesovsa",
          "1 ss palmasohkar",
          "smávva tomáhtat",
          "Peaniehtit (peanøtter)"
        ],
        "steps": [
          "Váldde papaya náhki eret ja čuohpa seakka guhkes bihtáide.",
          "Molle vilgeslávkki ja chili morttaris.",
          "Seagut limesáhppi, guollesovssa ja sohkára mielde.",
          "Seagut tomáhtaid, papaya ja peanøtteriid mielde."
        ]
      },
      "variants": [
        "Som tam Thai ja fermenterejuvvon guoliin ráhkaduvvon mállet."
      ],
      "serving": [
        "Guossut čadni riissain ja grillabiepmuin."
      ],
      "commonMistakes": [
        "Ale geavat láddan njálggis papaya jus háliidat garas ruoná papayasaláhta."
      ]
    }
  },
  "tom-kha-gai": {
    "summary": "Thailand kokosmális vuoncábiergguin, galangalin ja sitrovnnarássiin.",
    "body": {
      "overview": "Kokosmielki addá suohkadaga ja galangal ja lime hája.",
      "history": "Tom kha lea dovddus Thailand málišládja; gai mearkkaša vuoncábierggu.",
      "flavor": "Dipma, suvrra ja hádját, veahá chiliin.",
      "technique": "Vuošša urtaid hiljit liemis ja lasit lime sáhppi loahpas.",
      "essentials": [
        "400 g vuoncábiergu",
        "400 ml kokosmielki",
        "500 ml liemi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 25–40 min",
        "ingredients": [
          "400 g vuoncábiergu",
          "400 ml kokosmielki",
          "500 ml liemi",
          "galangal",
          "2 sitrovnnarássestávra",
          "makrutlimelasttat",
          "150 g guopparat",
          "lime",
          "guollesovsa"
        ],
        "steps": [
          "Ligge liema galangalin, sitrovnnarássiin ja limelasttaiguin.",
          "Lasit kokosmielkki, vuoncábierggu ja guoppariid.",
          "Vuošša hiljit dassážii go vuoncábiergu lea ollásit vuššon.",
          "Geahččal mágu lime sáhpáin ja guollesovssain."
        ]
      },
      "variants": [
        "Tom kha guoppariiguin dahje mearriebiepmuin."
      ],
      "serving": [
        "Guossut riissain dahje stuorát máli oassin."
      ],
      "commonMistakes": [
        "Ingefær galangala sadjái addá eará mágu."
      ]
    }
  },
  "pad-see-ew": {
    "summary": "Thailand govda riisanudelat basson sojasovssain, maniiguin ja ruotnasiiguin.",
    "body": {
      "overview": "Nudelat wokas bassojuvvojit sevdnjes sojasovssain, dávjá kiinnálaš brokkoliin ja biergguin.",
      "history": "Borramuš gullá Thailand nudelabiepmuide main lea Kiinna biebmokultuvrra váikkuhus.",
      "flavor": "Sálttis, veahá njálggis ja basson máhcu.",
      "technique": "Báistte smávva vuoruid alla lieggas vai nudelat ožžot basson olggobeali.",
      "essentials": [
        "400 g govda riisanudelat",
        "250 g vuoncábiergu",
        "2 mani"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 25–40 min",
        "ingredients": [
          "400 g govda riisanudelat",
          "250 g vuoncábiergu",
          "2 mani",
          "200 g gai lan (kinesisk brokkoli)",
          "2 ss sojasovsa",
          "1 ss sevdnjes sojasovsa",
          "vilgeslávki",
          "olju"
        ],
        "steps": [
          "Ráhkat nudeliid páhka bagadusa mielde.",
          "Báistte vilgeslávkki ja vuoncábierggu dassážii go biergu lea ollásit basson.",
          "Lasit maniid ja gai lan.",
          "Seagut nudeliid ja sojasovssa mielde ja báistte jođánit alla lieggas."
        ]
      },
      "variants": [
        "Mállet svinabiergguin, gusabiergguin dahje tofuin."
      ],
      "serving": [
        "Guossut chiliin eddihkas mágu mielde."
      ],
      "commonMistakes": [
        "Ale deavdde woka menddo ollu dahje seagut nu garrasit ahte nudelat mannet rikki."
      ]
    }
  },
  "khao-pad": {
    "summary": "Thailand basson riisa maniiguin, ruotnasiiguin ja dávjá biergguin dahje mearriebiepmuin.",
    "body": {
      "overview": "Vuoššon riisa bassojuvvo máisttaiguin liegga bánnus.",
      "history": "Khao pad lea dábálaš Thailand árga- ja restoráŋŋabiebmu.",
      "flavor": "Veahá sálttis, hádját ja basson máhcu.",
      "technique": "Geavat galbmon riissa mii lea jođánit galmmejuvvon ja vurkejuvvon galmmihanskábes, ja báistte jođánit alla lieggas.",
      "essentials": [
        "600 g vuššon riisa",
        "2 mani",
        "250 g vuoncábiergu"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 25–40 min",
        "ingredients": [
          "600 g vuššon riisa",
          "2 mani",
          "250 g vuoncábiergu",
          "2 vilgeslávkbana",
          "1 lávki",
          "giđđalávki",
          "guollesovsa",
          "lime"
        ],
        "steps": [
          "Báistte vilgeslávkki, lávkki ja vuoncábierggu dassážii go biergu lea ollásit basson.",
          "Lasit maniid ja seagut dassážii go leat gárvvisat.",
          "Seagut riissa mielde ja báistte dassážii go lea hui lieggas.",
          "Geahččal mágu guollesovssain ja lasit giđđalávkki ala."
        ]
      },
      "variants": [
        "Khao pad goong rekerain ja khao pad gai vuoncábiergguin."
      ],
      "serving": [
        "Guossut limein, gurkkáin ja vejolaččat chiliin guollesovssas."
      ],
      "commonMistakes": [
        "Ale geavat riissa mii lea guhkit leamaš lanja temperatuvrras."
      ]
    }
  },
  "chicken-tikka-masala-pakistan": {
    "summary": "Marinerejuvvon ja grillen vuoncábiergobihtát máisttalaš tomáhtasovssas.",
    "body": {
      "overview": "Chicken tikka guossuhuvvo dipma masalasovssain.",
      "history": "Borramušas leat Mátta-Asia ruohttasat ja lea erenoamáš dovddus britalaš curryrestoráŋŋain. Álgobáiki lea digaštallojuvvon.",
      "flavor": "Suohkat, veahá suvrra ja hádját.",
      "technique": "Marinere vuoncábierggu, grille sierra ja vuošša ollásit gárvásin sovssas.",
      "essentials": [
        "600 g vuoncáčibbi filehta (kyllinglårfilet)",
        "150 g jogurta",
        "garam masala"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min + marineren",
        "ingredients": [
          "600 g vuoncáčibbi filehta (kyllinglårfilet)",
          "150 g jogurta",
          "garam masala",
          "ingefær ja vilgeslávki",
          "400 g tomáhtat",
          "1 lávki",
          "100 ml lákca"
        ],
        "steps": [
          "Marinere vuoncábierggu jogurttain ja máisttaiguin galmmihanskábes.",
          "Grille vuoncábierggu ommana grillain.",
          "Báistte lávkki, ingefær ja vilgeslávkki, lasit tomáhtaid ja máisttaid ja vuošša hiljit.",
          "Lasit vuoncábierggu ja lávcca ja vuošša dassážii go vuoncábiergu lea ollásit vuššon."
        ]
      },
      "variants": [
        "Máisttaid garrusvuohta ja lávcca mearri molsašuddá."
      ],
      "serving": [
        "Guossut riissain dahje naanain."
      ],
      "commonMistakes": [
        "Ale geavat vuššakeahtes marináda gárves sovssan."
      ]
    }
  },
  "palak-paneer": {
    "summary": "Davvi-India borramuš paneer-vuostáin máisttalaš spináhtasovssas.",
    "body": {
      "overview": "Spináhta mollejuvvo ruoná sovssan mii gokčá varas vuostábihtáid.",
      "history": "Palak paneer čatnasa Davvi-India, erenoamážit Punjab biebmokultuvrii.",
      "flavor": "Geahppis, spináhtamáhcu ja dipma.",
      "technique": "Vuošša spináhta oanehaččat vai ivdni bissá.",
      "essentials": [
        "400 g spináhta",
        "250 g paneer",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40–60 min",
        "ingredients": [
          "400 g spináhta",
          "250 g paneer",
          "1 lávki",
          "2 vilgeslávkbana",
          "ingefær",
          "spisskummen",
          "garam masala",
          "olju"
        ],
        "steps": [
          "Vuošša spináhta oanehaččat ja molle njuovžilis seaguhussan.",
          "Báistte lávkki, vilgeslávkki, ingefær ja máisttaid.",
          "Lasit spináhta ja vuošša hiljit oanehaččat.",
          "Seagut paneer mielde ja ligge ollásit."
        ]
      },
      "variants": [
        "Saag paneer sáhttá sisttisdoallat eará lasteruotnasiid go spináhta."
      ],
      "serving": [
        "Guossut rotiin, naanain dahje riissain."
      ],
      "commonMistakes": [
        "Ale vuošša spináhta dárbbašmeahttun guhkit."
      ]
    }
  },
  "rogan-josh": {
    "summary": "Kashmir hádját ruitoborramuš, dávjá láppis- dahje gáiccabiergguin.",
    "body": {
      "overview": "Biergu vuššojuvvo hiljit máisttaiguin ja chiliin mat addet sovssii rukses ivnni.",
      "history": "Rogan josh lea guovddáš borramuš Kashmir biebmokultuvrras mas leat iešguđetlágan máisteárbevierut.",
      "flavor": "Nana, hádját ja lieggas máhcu, ii álo hui garra.",
      "technique": "Vuošša bierggu hiljit dassážii go lea dipma.",
      "essentials": [
        "600 g láppisbiergu ruitobiebmui",
        "150 g jogurta",
        "2 ts kashmirchili"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2 diimmu",
        "ingredients": [
          "600 g láppisbiergu ruitobiebmui",
          "150 g jogurta",
          "2 ts kashmirchili",
          "1 ts fennikelsiepmana",
          "goikaduvvon ingefær",
          "kardemomma",
          "nellik",
          "olju"
        ],
        "steps": [
          "Báistte bierggu ruškadin oljjus.",
          "Báistte máisttaid várrogasat.",
          "Seagut jogurtta dađistaga mielde ja lasit veahá čázi.",
          "Vuošša hiljit gokčasa vuolde dassážii go biergu lea dipma."
        ]
      },
      "variants": [
        "Kashmir mállet molsašuddet earret eará lávkki ja vilgeslávkki geavaheamis."
      ],
      "serving": [
        "Guossut riissain."
      ],
      "commonMistakes": [
        "Ale buoltte máisttaid oljjus."
      ]
    }
  },
  "vindaloo": {
    "summary": "Goa suvrra ja máisttalaš ruitoborramuš, árbevirolaččat dávjá svinabiergguin.",
    "body": {
      "overview": "Eddik, vilgeslávki ja chili addet marinádii ja sovssii mágu.",
      "history": "Vindaloo čatnasa Portugála marinerenárbevierrui mii lea heivehuvvon Goa báikkálaš ávdnasiidda ja máisttaide.",
      "flavor": "Suvrra, garra ja hádját.",
      "technique": "Marinere bierggu ja vuošša hiljit.",
      "essentials": [
        "600 g svinabiergu ruitobiebmui",
        "3 ss eddik",
        "5 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2 diimmu + marineren",
        "ingredients": [
          "600 g svinabiergu ruitobiebmui",
          "3 ss eddik",
          "5 vilgeslávkbana",
          "goikaduvvon chili",
          "spisskummen",
          "koriandersiepmana",
          "1 lávki",
          "olju"
        ],
        "steps": [
          "Molle chili ja máisttaid eddihiin ja vilgeslávkkiin.",
          "Marinere bierggu galmmihanskábes.",
          "Báistte lávkki ja lasit bierggu ja marináda.",
          "Lasit veahá čázi ja vuošša hiljit dassážii go biergu lea dipma."
        ]
      },
      "variants": [
        "Restoráŋŋat geavahit maiddái vuoncá- dahje láppisbierggu."
      ],
      "serving": [
        "Guossut riissain dahje láibbiin."
      ],
      "commonMistakes": [
        "Ale ráhkat dušše garra chilisovssa; suvrra máhcu lea dehálaš."
      ]
    }
  },
  "malai-kofta": {
    "summary": "India dipma ruotnasa- dahje paneerbollat suohkat sovssas.",
    "body": {
      "overview": "Buđet- ja paneerbollat bassejuvvojit dahje oljjus bassejuvvojit ja guossuhuvvojit dipma sovssain.",
      "history": "Borramuš lea dovddus Davvi-India restoráŋŋain ja feasttabiepmus.",
      "flavor": "Geahppis máisttat, dipma ja suohkat.",
      "technique": "Doala koftabollaid veahá goikkisin ovdal bassima.",
      "essentials": [
        "300 g vuššon buđehat",
        "200 g paneer",
        "2 ss maisastárkka"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40–60 min",
        "ingredients": [
          "300 g vuššon buđehat",
          "200 g paneer",
          "2 ss maisastárkka",
          "1 lávki",
          "300 g tomáhtat",
          "50 g cashewnuohtat",
          "100 ml lákca",
          "garam masala",
          "olju"
        ],
        "steps": [
          "Molle buđehiid ja paneer, seagut stárkka mielde ja hábme bollaid.",
          "Báistte dahje báistte oljjus bollaid dassážii go leat fiskesruškadat.",
          "Vuošša lávkki, tomáhtaid ja cashewnuohtaid ja molle njuovžilin.",
          "Geahččal sovssa mágu máisttaiguin ja lávccain; lasit bollaid easka ovdal guossuheami."
        ]
      },
      "variants": [
        "Kofta sáhttá ráhkaduvvot maiddái eará ruotnasiin."
      ],
      "serving": [
        "Guossut naanain dahje riissain."
      ],
      "commonMistakes": [
        "Ale divtte bollaid guhkit leat sovssas ovdal guossuheami."
      ]
    }
  },
  "aloo-gobi": {
    "summary": "India ruotnasaborramuš buđehiiguin, lieđđekálain ja máisttaiguin.",
    "body": {
      "overview": "Buđehat ja lieđđekála bassejuvvojit dahje vuššojuvvojit hiljit máisttaiguin.",
      "history": "Aloo gobi lea dábálaš Davvi-India ja Pakistana ruovttubiebmu.",
      "flavor": "Ruotnasiid máhcu, veahá garra ja hádját.",
      "technique": "Heivet vuššanáiggi nu ahte lieđđekála doallá hámi.",
      "essentials": [
        "400 g buđehat",
        "1 unna lieđđekála",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40–60 min",
        "ingredients": [
          "400 g buđehat",
          "1 unna lieđđekála",
          "1 lávki",
          "2 tomáhta",
          "ingefær",
          "spisskummen",
          "gurkemeie",
          "koriander",
          "olju"
        ],
        "steps": [
          "Báistte spisskummen, lávkki ja ingefær.",
          "Lasit tomáhtaid ja máisttaid.",
          "Seagut buđetbihtáid ja veahá čázi mielde; vuošša hiljit gokčasa vuolde.",
          "Lasit lieđđekála ja vuošša dassážii go ruotnasat leat dipmat."
        ]
      },
      "variants": [
        "Gávdnojit goikebut ja eambbo sovssain ráhkaduvvon mállet."
      ],
      "serving": [
        "Guossut rotiin ja dalain."
      ],
      "commonMistakes": [
        "Ale lasit menddo olu čázi dahje vuošša lieđđekála mollasin."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
