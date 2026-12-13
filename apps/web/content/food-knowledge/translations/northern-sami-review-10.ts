import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Northern Sami review drafts; NOT approved translations.
// Source: articles/additional-dishes.ts. Qualified native linguistic, culinary and food-safety review required.
// Ingredient identities (including meat cuts, seafood and baking terminology), spelling, loanwords and grammar are provisional.
// Reference for future review: https://giellatekno.uit.no/dicts/smedicts.nob.html
// Do not import into public locale resolver before qualified review.
export const northernSamiArticleReview10 = {
  "lasagne-alla-bolognese": {
    "summary": "Ommanis basson pasta ragù-, béchamel- ja parmesangearddagiiguin.",
    "body": {
      "overview": "Pastaláhkit biddjojuvvojit geardálagaid biergosovssain ja vilges sovssain.",
      "history": "Borramuš čatnasa Bolognai ja Emilia-Romagna varas pastaárbevierrui.",
      "flavor": "Suohkat ja dipma, basson olggobealiin.",
      "technique": "Vuošša ragù hiljit ja juoge sovssaid dássedit.",
      "essentials": [
        "250 g lasagneláhkit",
        "400 g biergodáiggi",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2 diimmu",
        "ingredients": [
          "250 g lasagneláhkit",
          "400 g biergodáiggi",
          "1 lávki",
          "1 rušpi",
          "1 selleristávra",
          "400 g tomáhtat",
          "500 ml mielki",
          "40 g vuodja",
          "40 g jáffut",
          "80 g parmesan"
        ],
        "steps": [
          "Báistte smávvát čuhppojuvvon ruotnasiid ja bierggu ruškadin.",
          "Lasit tomáhtaid ja vuošša sovssa hiljit unnimusat ovtta diimmu.",
          "Ráhkat béchamel vuodjas, jáfuin ja mielkkis.",
          "Bija sovssaid ja pastaláhkiid geardálagaid hápmái, lasit parmesana ala.",
          "Báistte 190 °C temperatuvrras dassážii go pasta lea dipma ja olggobealli fiskesruškes."
        ]
      },
      "variants": [
        "Ruoná spináhtapastaláhkit leat árbevirolaččat Bolognas."
      ],
      "serving": [
        "Divtte lasagna vuoigŋat ovdal čuohppama."
      ],
      "commonMistakes": [
        "Ale guođe goike pastaláhkiid doarvái sovssa haga."
      ]
    }
  },
  "risotto-alla-milanese": {
    "summary": "Milano dipma risotto safránain ja parmesanain.",
    "body": {
      "overview": "Riisa vuššojuvvo dađistaga liemiin ja loahpas lasihuvvojit vuodja ja vuostá.",
      "history": "Safránarisotto lea dovddus Milano borramuš, dávjá ossobuco lusa.",
      "flavor": "Geahppes nuohtamáhcu, hádját ja suohkat.",
      "technique": "Geavat liegga liema ja lasit vuoja ja vuostá maŋŋá go leat váldán ruito eret lieggas.",
      "essentials": [
        "320 g carnaroliriisa",
        "1 unna lávki",
        "1 l liegga liemi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 35 min",
        "ingredients": [
          "320 g carnaroliriisa",
          "1 unna lávki",
          "1 l liegga liemi",
          "1 dl vilges viidna dahje lassi liemi",
          "safrána",
          "50 g vuodja",
          "60 g parmesan"
        ],
        "steps": [
          "Báistte lávkki veahá vuojas ja lasit riissa.",
          "Lasit viinna dahje liema ja divtte riissa njammat čázi.",
          "Lasit liegga liema dađistaga seaguhettiin.",
          "Lasit safrána loahpas ja vuošša riissa al dente.",
          "Váldde ruito eret lieggas ja seagut vuoja ja parmesana mielde."
        ]
      },
      "variants": [
        "Árbevirolaš mállet sáhttet sisttisdoallat gusadávttamáddu."
      ],
      "serving": [
        "Guossut dakkaviđe, okto dahje ossobuco lusa."
      ],
      "commonMistakes": [
        "Ale vuošša riissa mollasin iige divtte risotto goikat."
      ]
    }
  },
  "ossobuco": {
    "summary": "Guhkit hiljit vuššon njuorabatbiergu juolggi oasis, dávjá gremolatain.",
    "body": {
      "overview": "Biergu vuššojuvvo hiljit ruotnasiiguin ja liemiin dassážii go šaddá dipman.",
      "history": "Ossobuco alla milanese gullá Milano árbevirolaš biebmokultuvrii.",
      "flavor": "Nana biergomáhcu varas sitrovnnain ja persillain.",
      "technique": "Vuošša hiljit vuollegis lieggas gokčasa vuolde.",
      "essentials": [
        "4 láhki njuorabatjuolgebiergu",
        "1 lávki",
        "1 rušpi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2,5 diimmu",
        "ingredients": [
          "4 láhki njuorabatjuolgebiergu",
          "1 lávki",
          "1 rušpi",
          "1 selleristávra",
          "500 ml liemi",
          "jáffut",
          "olju",
          "persilla",
          "sitrovdna",
          "vilgeslávki"
        ],
        "steps": [
          "Jorgal bierggu veahá jáfuin ja báistte ruškadin.",
          "Báistte čuhppojuvvon ruotnasiid ja lasit liema.",
          "Bija bierggu fas ruitui ja vuošša hiljit gokčasa vuolde sullii guokte diimmu dassážii go lea dipma.",
          "Seagut čuhppojuvvon persilla, sitrovnnanáhki ja vilgeslávkki ja lasit ala."
        ]
      },
      "variants": [
        "Gávdnojit tomáhtamállat ja árbevirolaš čuovgat sovssat."
      ],
      "serving": [
        "Guossut risotto alla milanese dahje polenta lusa."
      ],
      "commonMistakes": [
        "Ale vuošša garrasit vai biergu ii goika."
      ]
    }
  },
  "gnocchi-al-pesto": {
    "summary": "Dipma buđetgnocchi basilikapestoin.",
    "body": {
      "overview": "Buđetdáiggebihtát seaguhuvvojit pestoin mas leat basilika, pinjekjerner, vuostá ja oliivaolju.",
      "history": "Pesto alla genovese lea Liguria árbevierru; gnocchi gávdno máŋgga Itália guovllus.",
      "flavor": "Varas urtat, nuohtamáhcu ja dipma.",
      "technique": "Geavat unnán jáfuid buđetdáiggis ja seagut pesto mielde almmá garra liegga haga.",
      "essentials": [
        "600 g jáffolaš buđehat",
        "150 g nisojáffut, sullii",
        "1 monni"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "600 g jáffolaš buđehat",
          "150 g nisojáffut, sullii",
          "1 monni",
          "40 g basilika",
          "25 g pinjekjerner",
          "50 g parmesan",
          "1 vilgeslávkeban",
          "oliivaolju"
        ],
        "steps": [
          "Vuošša buđehiid dipmán, váldde náhki eret ja molle.",
          "Seagut várrogasat moniin ja doarvái jáfuin vai dáigi sáhttá hábmejuvvot.",
          "Rulle dáiggi, čuohpa bihtáide ja vuošša dassážii go loktanit čázi ala.",
          "Molle pesto ávdnasiid ja seagut gnocchiiguin ja veahá vuššančáziin."
        ]
      },
      "variants": [
        "Pesto sáhttá sisttisdoallat pecorino maiddái parmesana lassin."
      ],
      "serving": [
        "Guossut riibbojuvvon vuostáin."
      ],
      "commonMistakes": [
        "Ale seagut menddo olu jáfuid dáiggis."
      ]
    }
  },
  "tiramisu": {
    "summary": "Itália maŋŋebiebmu gáfein, savoiardiin, mascarponein ja kakáoin.",
    "body": {
      "overview": "Biscuitat dipmejuvvojit oanehaččat gáffái ja biddjojuvvojit geardálagaid mascarponeseaguhusain.",
      "history": "Tiramisu čatnasa erenoamážit Itália nuortadavviguovlluide; álgobáiki lea digaštallojuvvon.",
      "flavor": "Dipma, njálggis ja gáfe ja kakáo seahkánan máhcu.",
      "technique": "Geavat galbmon gáfe ja divtte maŋŋebiepmu šaddat nanasin galmmihanskábes.",
      "essentials": [
        "250 g savoiardi",
        "500 g mascarpone",
        "250 ml lákca"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 25 min + 4 diimmu galmmen",
        "ingredients": [
          "250 g savoiardi",
          "500 g mascarpone",
          "250 ml lákca",
          "70 g sohkar",
          "250 ml nana gáffe",
          "kakáo"
        ],
        "steps": [
          "Fiero lávcca ja sohkára ja seagut mascarpone várrogasat mielde.",
          "Dipmet biscuid jođánit galbma gáffái.",
          "Bija biscuid ja dipma seaguhusa geardálagaid hápmái.",
          "Galmmet unnimusat njeallje diimmu ja lasit kakáo sihlli bokte ala ovdal guossuheami."
        ]
      },
      "variants": [
        "Dán ruovttumállii eai boađe vuššakeahtes manit; árbevirolaš mállet geavahit dávjá maniid."
      ],
      "serving": [
        "Guossut galbmasin osiide juhkkojuvvon."
      ],
      "commonMistakes": [
        "Ale njuoskat biscuid nu guhkit ahte mannet rikki."
      ]
    }
  },
  "tempura": {
    "summary": "Japána oljjus basson mearrabiebmu dahje ruotnasat geahppes, garas jáffoseaguhusas.",
    "body": {
      "overview": "Ávdnasat dipmejuvvojit galbma jáffoseaguhussii ja bassojuvvojit jođánit oljjus.",
      "history": "Tempura ovdánii Japánis historjjálaš oktavuođain Portugála biebmoárbevieruide.",
      "flavor": "Geahppis, garas ja milda.",
      "technique": "Seagut oanehaččat ja doala seaguhusa galbmasin.",
      "essentials": [
        "200 g rekerat",
        "200 g ruotnasat",
        "100 g nisojáffut"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–50 min",
        "ingredients": [
          "200 g rekerat",
          "200 g ruotnasat",
          "100 g nisojáffut",
          "150 ml jiekŋagalbma čáhci",
          "1 monni",
          "olju bassimii"
        ],
        "steps": [
          "Goikat ávdnasiid bures.",
          "Seagut moni, čázi ja jáfuid oanehaččat.",
          "Dipmet ávdnasiid seaguhussii.",
          "Báistte oljjus smávva vuoruin 170–180 °C temperatuvrras dassážii go leat ollásit basson ja garasat."
        ]
      },
      "variants": [
        "Ebi tempura rekerain ja yasai tempura ruotnasiiguin."
      ],
      "serving": [
        "Guossut tentsuyuin dahje sálttiin."
      ],
      "commonMistakes": [
        "Ale seagut menddo guhkit."
      ]
    }
  },
  "okonomiyaki": {
    "summary": "Japána bánnogáhku kálain, maniiguin ja iešguđetlágan deavddain.",
    "body": {
      "overview": "Osaka málle seaguha kála dáiggis; Hiroshima málle ráhkaduvvo dávjá geardálagaid.",
      "history": "Borramuš čatnasa erenoamážit Osakai ja Hiroshimai.",
      "flavor": "Njálggis, basson ja njálggis-sálttis sovsa.",
      "technique": "Báistte gaskamearálaš lieggas dassážii go guovddáš lea gárvvis.",
      "essentials": [
        "250 g kála",
        "150 g nisojáffut",
        "150 ml dashi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–50 min",
        "ingredients": [
          "250 g kála",
          "150 g nisojáffut",
          "150 ml dashi",
          "2 mani",
          "150 g seakka svinabiergoláhki",
          "okonomiyakisovsa",
          "majonesa"
        ],
        "steps": [
          "Seagut jáfuid, dashi ja maniid.",
          "Seagut seakkát čuhppojuvvon kála mielde.",
          "Hábme bánnogáhkuid oljjuin voiddasuvvon bánnus ja bija bierggu ala.",
          "Jorgal ja báistte dassážii go biergu ja seaguhus leat ollásit basson."
        ]
      },
      "variants": [
        "Hiroshima málle gearddagiiguin ja nudeliiguin."
      ],
      "serving": [
        "Lasit sovssa, majonesa ja vejolaččat bonito ja aonori ala."
      ],
      "commonMistakes": [
        "Ale deaddil gáhku duolbbasin bassima áigge."
      ]
    }
  },
  "takoyaki": {
    "summary": "Jorba Japána smávvagáhkut blekksprutain, basson erenoamáš bánnus.",
    "body": {
      "overview": "Golggi dashiseaguhus deavdojuvvo vuššon blekksprutain ja jorgaluvvo jorba roggiin.",
      "history": "Takoyaki čatnasa erenoamážit Osaka gáhtabiepmuide.",
      "flavor": "Basson olggobealli ja dipma liegga siskkobealli.",
      "technique": "Geavat takoyakibánnu ja jorgal bollaid dađistaga.",
      "essentials": [
        "150 g nisojáffut",
        "450 ml dashi",
        "2 mani"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–50 min",
        "ingredients": [
          "150 g nisojáffut",
          "450 ml dashi",
          "2 mani",
          "150 g vuššon blekksprut",
          "giđđalávki",
          "suvrra ingefær",
          "olju"
        ],
        "steps": [
          "Seagut jáfuid, dashi ja maniid.",
          "Voiddas ja ligge takoyakibánnu.",
          "Njorre seaguhusa ja lasit blekksprut ja giđđalávkki.",
          "Jorgal dađistaga muorrastihkain dassážii go bollat leat jorbbasat ja ollásit basson."
        ]
      },
      "variants": [
        "Ruovttumállet sáhttet geavahit rekeriid blekksprut sadjái."
      ],
      "serving": [
        "Guossut takoyakisovssain, majonesain ja bonito."
      ],
      "commonMistakes": [
        "Fuomáš ahte siskkobealli lea hui lieggas guossuheami áigge."
      ]
    }
  },
  "sukiyaki": {
    "summary": "Japána ruitoborramuš seakka gusabiergoláhkiiguin, tofuin ja ruotnasiiguin njálggis sojasovssas.",
    "body": {
      "overview": "Ávdnasat vuššojuvvojit vuollegis ruitos sojasovssain, sohkáriin ja mirinin.",
      "history": "Sukiyaki lea dovddus Japána ruitoborramuš mas leat guovllulaš vuogit.",
      "flavor": "Njálggis, sálttis ja nana.",
      "technique": "Vuošša bierggu jođánit nana sovssas.",
      "essentials": [
        "400 g seakka gusabiergoláhki",
        "200 g tofu",
        "200 g kiinnákála"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–50 min",
        "ingredients": [
          "400 g seakka gusabiergoláhki",
          "200 g tofu",
          "200 g kiinnákála",
          "100 g guopparat",
          "shiratakinudelat",
          "100 ml dashi",
          "4 ss sojasovsa",
          "3 ss mirin",
          "1 ss sohkar"
        ],
        "steps": [
          "Seagut dashi, sojasovssa, mirin ja sohkára.",
          "Báistte bierggu oanehaččat ruitos ruškadin.",
          "Lasit sovssa, tofu, guoppariid, nudeliid ja kála.",
          "Vuošša hiljit dassážii go ruotnasat leat dipmat ja biergu lea gárvvis."
        ]
      },
      "variants": [
        "Kantō ja Kansai mállet leat iešguđetlágan."
      ],
      "serving": [
        "Guossut riissain; geavat pasteuriserejuvvon moni jus monni guossuhuvvo vuššakeahttá sovssan."
      ],
      "commonMistakes": [
        "Ale vuošša seakka biergoláhkiid dárbbašmeahttun guhkit."
      ]
    }
  },
  "shabu-shabu": {
    "summary": "Japána ruitoborramuš mas seakka biergoláhkit ja ruotnasat vuššojuvvojit liegga liemis.",
    "body": {
      "overview": "Ávdnasat vuššojuvvojit beavddis ja dipmejuvvojit sovssii.",
      "history": "Shabu-shabu lea dovddus Japána nabemono dahje ruitoborramuš.",
      "flavor": "Geahppes liemi varas dahje sesamamáhkkasaš sovssain.",
      "technique": "Vuošša smávva biergooasiid liegga liemis dassážii go leat gárvvisat.",
      "essentials": [
        "400 g seakka gusabiergoláhki",
        "1,5 l čáhci",
        "kombu"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–50 min",
        "ingredients": [
          "400 g seakka gusabiergoláhki",
          "1,5 l čáhci",
          "kombu",
          "200 g tofu",
          "kiinnákála",
          "guopparat",
          "ponzu",
          "sesamasovsa"
        ],
        "steps": [
          "Divtte kombu leat čázis ja váldde dan eret ovdal go čáhci vuoššá.",
          "Lasit tofu, guoppariid ja ruotnasiid.",
          "Vuošša biergoláhkiid smávva vuoruin dassážii go leat gárvvisat.",
          "Guossut ponzuin ja sesamasovssain."
        ]
      },
      "variants": [
        "Mállet svinabiergguin dahje mearriebiepmuin."
      ],
      "serving": [
        "Loahpat málli vejolaččat nudeliiguin liemis."
      ],
      "commonMistakes": [
        "Geavat sierra reaiduid vuššakeahtes ja gárves biergui."
      ]
    }
  },
  "katsudon": {
    "summary": "Japána riisalihtti oljjus basson svinakotelehttain, lávkkiin ja maniiguin.",
    "body": {
      "overview": "Tonkatsu vuššojuvvo oanehaččat njálggis-sálttis dashi- ja sojaseaguhusas maniiguin.",
      "history": "Katsudon gullá Japána donburi-árbevierrui mas lasáhusat biddjojuvvojit riissa ala.",
      "flavor": "Nana, njálggis-sálttis ja njálggis biergu.",
      "technique": "Divtte basson bierggu leat sovssas oanehaččat ovdal go monni šaddá nanasin.",
      "essentials": [
        "4 svinakotelehta dávtti haga",
        "jáffut",
        "2 mani paneremii"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30–50 min",
        "ingredients": [
          "4 svinakotelehta dávtti haga",
          "jáffut",
          "2 mani paneremii",
          "panko",
          "olju",
          "600 g vuššon riisa",
          "1 lávki",
          "200 ml dashi",
          "3 ss sojasovsa",
          "2 ss mirin",
          "4 mani"
        ],
        "steps": [
          "Jorgal kotelehtaid jáfuin, maniiguin ja pankoin.",
          "Báistte oljjus dassážii go leat ollásit basson ja čuohpa seakka bihtáide.",
          "Vuošša lávkki dashis, sojasovssas ja mirinis.",
          "Bija bierggu sovssii, njorre fierron maniid ala ja divtte šaddat nanasin.",
          "Guossut liegga riissa alde."
        ]
      },
      "variants": [
        "Sauce katsudon guossuhuvvo sovssain monneseaguhusa haga."
      ],
      "serving": [
        "Lasit giđđalávkki ala."
      ],
      "commonMistakes": [
        "Ale divtte basson olggobeali leat sovssas nu guhkit ahte manná rikki."
      ]
    }
  },
  "kung-pao-chicken": {
    "summary": "Sichuan wokborramuš vuoncábiergguin, goikaduvvon chiliin ja peanøtteriin.",
    "body": {
      "overview": "Smávva vuoncábiergobihtát bassojuvvojit jođánit máisttaiguin ja nana njálggis-suvrra sovssain.",
      "history": "Gong bao ji ding lea dovddus Sichuan borramuš mas leat máŋga riikkaidgaskasaš restoráŋŋamálle.",
      "flavor": "Garra, nuohtamáhcu, suvrra ja sichuanbihppora máhcu.",
      "technique": "Ráhkat buot ávdnasiid ovdal go ligget woka.",
      "essentials": [
        "500 g vuoncáčibbi filehta",
        "60 g peanøtterat",
        "goikaduvvon chili"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30 min",
        "ingredients": [
          "500 g vuoncáčibbi filehta",
          "60 g peanøtterat",
          "goikaduvvon chili",
          "1 ts sichuanbihppor",
          "2 ss sojasovsa",
          "1 ss čáhppes riisaeddik",
          "1 ts sohkar",
          "maisastárkka",
          "giđđalávki",
          "olju"
        ],
        "steps": [
          "Čuohpa vuoncábierggu smávva bihtáide ja seagut veahá sojasovssain ja stárkkain.",
          "Seagut eddihka, sohkára ja báhcán sojasovssa.",
          "Báistte chili ja sichuanbihppora oanehaččat, lasit vuoncábierggu ja báistte ollásit gárvásin.",
          "Seagut sovssa, giđđalávkki ja peanøtteriid mielde."
        ]
      },
      "variants": [
        "Restoráŋŋamállet sáhttet sisttisdoallat paprika dahje eará ruotnasiid."
      ],
      "serving": [
        "Guossut bávkkanusain vuššon riissain."
      ],
      "commonMistakes": [
        "Ale buoltte goikaduvvon chili."
      ]
    }
  },
  "xiaolongbao": {
    "summary": "Kiinna bávkkanusain vuššon dáiggebihtát biergodeavddain ja liegga liemiin siste.",
    "body": {
      "overview": "Nana liemigelé seaguhuvvo deavddas ja suddá vuššama áigge.",
      "history": "Xiaolongbao čatnasa erenoamážit Jiangnan ja Shanghai guovlluide.",
      "flavor": "Njálggis, geahppes máisttat ja nana umamimáhcu.",
      "technique": "Galmmet liemigelé bures ja gidde dáiggi dárkilit.",
      "essentials": [
        "300 g nisojáffut",
        "150 ml čáhci, sullii",
        "300 g svinabiergodáiggi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min + liema galmmen",
        "ingredients": [
          "300 g nisojáffut",
          "150 ml čáhci, sullii",
          "300 g svinabiergodáiggi",
          "200 g nana liemigelé",
          "ingefær",
          "sojasovsa",
          "giđđalávki"
        ],
        "steps": [
          "Seagut jáfuid ja čázi njuovžilis dáigin ja divtte vuoigŋat.",
          "Seagut bierggu máisttaiguin ja galbma liemigelébihtáiguin.",
          "Hábme smávva seakka dáiggeláhkiid, deavdde ja gidde máhccumiiguin.",
          "Vuošša bávkkanusain goaris dassážii go biergodeavdda lea ollásit vuššon."
        ]
      },
      "variants": [
        "Gávdnojit mállet krabbain ja svinabiergguin."
      ],
      "serving": [
        "Guossut čáhppes eddihiin ja ingefærin; divtte liegga liema galbmot veahá ovdal borrama."
      ],
      "commonMistakes": [
        "Ale geavat golggi liema deavddas iige ráiggit dáiggis."
      ]
    }
  },
  "char-siu": {
    "summary": "Kanton ommanis basson svinabiergu njálggis, njuovžilis sovssain alde.",
    "body": {
      "overview": "Biergu marinerejuvvo sojasovssain ja máisttaiguin ovdal bassima.",
      "history": "Char siu lea oassi Kanton siu mei-árbevierus mas biergu bassojuvvo.",
      "flavor": "Njálggis-sálttis, hádját ja basson máhcu.",
      "technique": "Voiddas bierggu sovssain bassima loahpas vai sohkar ii buole.",
      "essentials": [
        "700 g svinačeabetbiergu",
        "2 ss hoisinsovsa",
        "2 ss sojasovsa"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 1 diibmu + marineren",
        "ingredients": [
          "700 g svinačeabetbiergu",
          "2 ss hoisinsovsa",
          "2 ss sojasovsa",
          "1 ss honnet",
          "1 ts five spice",
          "vilgeslávki"
        ],
        "steps": [
          "Seagut marináda ja vurke buhtes oasi bierggu voiddasamii.",
          "Marinere bierggu galmmihanskábes máŋga diimmu.",
          "Báistte ruvttis 200 °C temperatuvrras dassážii go bierggu siskkobealli lea unnimusat 63 °C; divtte vuoigŋat unnimusat golbma minuhta.",
          "Voiddas vurkejuvvon buhtes sovssain bassima loahpas ja čuohpa láhkkiide."
        ]
      },
      "variants": [
        "Geavahuvvojit iešguđetlágan svinabiergobihtát ja njálggis ávdnasat."
      ],
      "serving": [
        "Guossut riissain, nudeliiguin dahje baos."
      ],
      "commonMistakes": [
        "Ale geavat marináda mii lea leamaš oktavuođas vuššakeahtes biergguin gárves sovssan."
      ]
    }
  },
  "chow-mein": {
    "summary": "Kiinna basson nisojáffonudelat ruotnasiiguin ja vejolaččat biergguin.",
    "body": {
      "overview": "Nudelat bassojuvvojit sojasovssain ja lasáhusaiguin; sáhttet leat dipmat dahje garasat.",
      "history": "Chow mein gávdno máŋgga málle mielde Kiinná ja riikkaidgaskasaš kiinnálaš restoráŋŋain.",
      "flavor": "Basson, sálttis ja hádját.",
      "technique": "Vuošša nudeliid dassážii go leat aiddo dipmat ja báistte smávva vuoruin.",
      "essentials": [
        "350 g monnenudelat",
        "250 g vuoncábiergu",
        "150 g kála"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30 min",
        "ingredients": [
          "350 g monnenudelat",
          "250 g vuoncábiergu",
          "150 g kála",
          "1 rušpi",
          "bønnespirer",
          "2 ss sojasovsa",
          "1 ss østerssovsa",
          "olju"
        ],
        "steps": [
          "Vuošša nudeliid bagadusa mielde ja divtte čázi golgat eret.",
          "Čuohpa ruotnasiid ja vuoncábierggu seakka bihtáide.",
          "Báistte vuoncábierggu ollásit gárvásin ja lasit ruotnasiid.",
          "Seagut nudeliid ja sovssa mielde ja báistte jođánit alla lieggas."
        ]
      },
      "variants": [
        "Mállet garas nudeliiguin, mearriebiepmuin dahje tofuin."
      ],
      "serving": [
        "Guossut dakkaviđe wokas."
      ],
      "commonMistakes": [
        "Ale deavdde bánnu menddo ollu vai nudelat eai vuššo bávkkanusain."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
