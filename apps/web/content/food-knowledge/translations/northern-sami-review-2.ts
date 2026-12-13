import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Northern Sami working drafts. Provisional vocabulary, morphology and culinary terms; native review required before activation.
// Terminology references: https://www.tine.no/presserom/nyhetsarkiv/de-er-samisk-sprakuke--test-en-tradisjonsrik-samisk-rett
// https://www.rema.no/laermer/samisk-sprakuke/
// https://www.matprat.no/reinsdyrkjott-nordsamisk/
export const northernSamiArticleReview2 = {
  "naan": {
    "summary": "Dipma ommanis basson duolba láibi nisojáfuin.",
    "body": {
      "overview": "Dáigi geavvá ja bassojuvvo jođánit alla lieggas.",
      "history": "Naan gávdno Oarje-, Gaska- ja Mátta-Ásia máŋgga láibunárbevierus.",
      "flavor": "Dipma, basson báikkiiguin.",
      "technique": "Hui liegga báistinbánnu sáhttá addit sullasaš liegga go tandoor.",
      "essentials": [
        "400 g nisojáffut",
        "150 g jogurta",
        "100 ml čáhci"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 minuhta + dáiggi geavvan",
        "ingredients": [
          "400 g nisojáffut",
          "150 g jogurta",
          "100 ml čáhci",
          "1 teskje goikejeasta",
          "1 teskje sálti",
          "vuodja"
        ],
        "steps": [
          "Soatkka jáfuid, jogurtta, čázi, jeastta ja sáltti dáigin.",
          "Divtte dáiggi geavvat.",
          "Juođe dáiggi gávcci oassái ja gelve dan duolbbasin.",
          "Báste liegga bánnus goappaš bealde ja voiddas vuojaiguin."
        ]
      },
      "variants": [
        "Garlic naan vilgeslávkkiin ja butter naan vuojaiguin."
      ],
      "serving": [
        "Guossut lieggasin ruitoborramušaide."
      ],
      "commonMistakes": [
        "Ale báste menddo vuollegis temperatuvrras."
      ]
    }
  },
  "focaccia": {
    "summary": "Itálialaš duolba láibi oliivaoljuin, dávjá sálti alde.",
    "body": {
      "overview": "Geavvan dáigi deaddilojuvvo oljjuin voiddasuvvon ommanhápmái, ja dáiggái deaddilojuvvojit smávva roki.",
      "history": "Focaccia gávdno máŋggain Itália guovlluin; Genova molssaeaktu lea erenoamáš dovddus.",
      "flavor": "Dipma, áibmolas ja sálttis, fiskesruškes gurppain.",
      "technique": "Divtte dáiggi geavvat bures ja geavat oliivaoljju ommanhámis.",
      "essentials": [
        "500 g nisojáffut",
        "380 ml čáhci",
        "5 g goikejeasta"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 minuhta + dáiggi geavvan",
        "ingredients": [
          "500 g nisojáffut",
          "380 ml čáhci",
          "5 g goikejeasta",
          "10 g sálti",
          "oliivaolju",
          "stuorra sáltečalmmit"
        ],
        "steps": [
          "Seagut jáfuid, čázi, jeastta ja sáltti njoammu dáigin.",
          "Divtte dáiggi geavvat, ja sáhtát gaskkaid máhccut dan.",
          "Juoge oljjuin voiddasuvvon hápmái ja divtte dáiggi geavvat fas.",
          "Deaddil rokiid oljjuin voiddasuvvon surpmaiguin, njorre oljju ala ja botkal sáltti.",
          "Báste 220 °C temperatuvrras dassážii go lea fiskesruškes."
        ]
      },
      "variants": [
        "Focaccia barese ala biddjojuvvojit dávjá tomáhtat ja oliivat."
      ],
      "serving": [
        "Guossut láibbin borramuša lusa dahje gaskabiepmuin."
      ],
      "commonMistakes": [
        "Ale deaddil buot áimmu eret dáiggis."
      ]
    }
  },
  "kjottkaker": {
    "summary": "Norgalaš biergogáhkut ruškes sovssain, buđehiiguin ja árbevirolaš lasáhusaiguin.",
    "body": {
      "overview": "Máisttaid mielde málestuvvon biergodáigi hábmejuvvo duolba gáhkun, bassojuvvo ruškadin ja vuššojuvvo gárvásin sovssas.",
      "history": "Biergogáhkut ruškes sovssain leat Norgga árbevirolaš ruovttubiepmu.",
      "flavor": "Bierggu nana máhcu, geahppis máisttat ja ruškes sovsa.",
      "technique": "Lasit galbma mielkki dađistaga biergodáigái ja báste gáhkuid ruškadin ovdal go vuoššat daid gárvásin.",
      "essentials": [
        "500 g biergodáiggi",
        "1 teskje sálti",
        "2 borranbaste buđetjáffut"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 minuhta",
        "ingredients": [
          "500 g biergodáiggi",
          "1 teskje sálti",
          "2 borranbaste buđetjáffut",
          "150 ml mielki",
          "bihppor ja muskahtta",
          "vuodja",
          "3 borranbaste nisojáffut",
          "500 ml liemi"
        ],
        "steps": [
          "Seagut biergodáiggi, sálti, buđetjáffut ja máisttat; lasit mielkki dađistaga.",
          "Hábme gáhkuid ja báste vuojas ruškadin.",
          "Báste jáfuid vuojas ruškadin ja seagut liema dađistaga mielde.",
          "Vuošša biergogáhkuid sovssas dassážii go leat ollásit basson."
        ]
      },
      "variants": [
        "Guossuhuvvojit earret eará kálastuvingiin dahje eartastuvingiin."
      ],
      "serving": [
        "Guossut buđehiiguin ja joŋaiguin."
      ],
      "commonMistakes": [
        "Ale lasit buot mielkki oktanaga."
      ]
    }
  },
  "kottbullar": {
    "summary": "Smávva ruoŧalaš biergobollat, dávjá lávccasovssain, buđetnjuvvosiin ja joŋaiguin.",
    "body": {
      "overview": "Biergodáigi lávkkiin ja mielkkis njuoskkaduvvon láibeborcagiiguin hábmejuvvo smávva bollan.",
      "history": "Köttbullar gullá Ruoŧa árbevirolaš ruovttubiepmui ja lea dábálaš maiddái juovlamáliin.",
      "flavor": "Dipma, máisttalaš ja bierggu máguiguin.",
      "technique": "Hábme smávva ovttasturrosaš bollaid ja báste daid moatti vuorus.",
      "essentials": [
        "500 g biergodáiggi",
        "1 unna lávki",
        "50 g láibeborcagat"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 minuhta",
        "ingredients": [
          "500 g biergodáiggi",
          "1 unna lávki",
          "50 g láibeborcagat",
          "100 ml mielki",
          "1 monni",
          "sálti ja bihppor",
          "vuodja",
          "200 ml lákca",
          "200 ml liemi"
        ],
        "steps": [
          "Divtte láibeborcagiid leat mielkkis.",
          "Seagut biergguin, smávvát čuhppojuvvon lávkkiin, moniin ja máisttaiguin.",
          "Hábme smávva bollaid ja báste dassážii go leat ollásit basson.",
          "Lasit liema ja lávcca báistinbánnui ja vuošša sovssan."
        ]
      },
      "variants": [
        "Dábálaš lea seaguhit gusabierggu ja svinabierggu."
      ],
      "serving": [
        "Guossut buđetnjuvvosiin, joŋaiguin ja háliidettiin gurkkáin."
      ],
      "commonMistakes": [
        "Ale deavdde báistinbánnu menddo ollu."
      ]
    }
  },
  "patatas-bravas": {
    "summary": "Garas, basson buđetbihtát máisttalaš bravas-sovssain.",
    "body": {
      "overview": "Buđehat bassojuvvojit ommanis dahje oljjus ja daid ala biddjo paprika- ja chili-sovsa.",
      "history": "Patatas bravas lea bivnnut tapas-borramuš Spánia bárain.",
      "flavor": "Garas, veahá njálggis ja garra sovssa geažil.",
      "technique": "Goikat buđehiid ovdal bassima ja lasit sovssa easka guossuheami ovdal.",
      "essentials": [
        "700 g buđehat",
        "olju",
        "1 borranbaste oliivaolju"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 minuhta",
        "ingredients": [
          "700 g buđehat",
          "olju",
          "1 borranbaste oliivaolju",
          "1 borranbaste nisojáffut",
          "1 teskje njálggis paprikabulvar",
          "garra paprikabulvar mágu mielde",
          "200 ml liemi",
          "sálti"
        ],
        "steps": [
          "Čuohpa buđehiid bihtáide ja goikat daid.",
          "Seagut veahá oljjuin ja báste 220 °C temperatuvrras dassážii go leat fiskesruškadat ja dipmat.",
          "Ligge oliivaoljju, seagut jáfuid ja paprika mielde, ale divtte máisttaid buollit.",
          "Lasit liema dađistaga ja vuošša sovssa hiljit dassážii go lea doarvái suohkat.",
          "Njorre sovssa buđehiid ala."
        ]
      },
      "variants": [
        "Muhtumat guossuhit tomáhtasovssa, aioli dahje goappašiid."
      ],
      "serving": [
        "Guossut lieggasin tapas-borramuššan."
      ],
      "commonMistakes": [
        "Ale lasit sovssa guhkit ovdal guossuheami."
      ]
    }
  },
  "tortilla-espanola": {
    "summary": "Assás spánskalaš monneborramuš buđehiiguin ja háliidettiin lávkkiin.",
    "body": {
      "overview": "Buđetláhkit dipmásahttot oljjus ja seaguhuvvojit maniiguin ovdal bassima.",
      "history": "Buđetomelehtta lea Spánia dábálaš árgabiebmu; lávkki geavaheapmi lea dovddus digaštallanášši.",
      "flavor": "Geahppis máhcu, dipma ja njálggis.",
      "technique": "Báste buđehiid hiljit ovdal go seaguhat daid maniiguin.",
      "essentials": [
        "600 g buđehat",
        "6 mani",
        "1 lávki, háliidettiin"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 minuhta",
        "ingredients": [
          "600 g buđehat",
          "6 mani",
          "1 lávki, háliidettiin",
          "oliivaolju",
          "sálti"
        ],
        "steps": [
          "Njuoldda buđehiid ja čuohpa daid seakka láhkkiide.",
          "Báste buđehiid ja vejolaš lávkki várrogasat oljjus dipmán; divtte oljju golgat eret.",
          "Seagut fierron maniiguin ja sálttiin.",
          "Báste bánnus gaskamearálaš vuollegis temperatuvrras, jorgal borranlihti veahkiin ja báste dassážii go monni lea gárvvis."
        ]
      },
      "variants": [
        "Lávkkiin dahje lávkki haga, ja iešguđet assodagaiguin."
      ],
      "serving": [
        "Guossut liekkasin bihtáin dahje tapas-borramuššan."
      ],
      "commonMistakes": [
        "Ale geavat nu alla temperatuvrra ahte olggobealli buollá ovdal go guovddáš lea gárvvis."
      ]
    }
  },
  "gazpacho": {
    "summary": "Galbma spánskalaš ruotnasmális tomáhtain, gurkkáin ja paprikain.",
    "body": {
      "overview": "Vuššakeahtes ruotnasat seaguhuvvojit oljjuin, eddihiin ja vejolaččat láibbiin.",
      "history": "Gazpacho gullá erenoamážit Andalusia biebmoárbevieruide ja guossuhuvvo dávjá liegga dálkkin.",
      "flavor": "Varas, suvrra ja šattuid máguiguin.",
      "technique": "Geavat láddan tomáhtaid ja galmmet máli ovdal guossuheami.",
      "essentials": [
        "800 g láddan tomáhtat",
        "1 gurká",
        "1 ruoná paprika"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 20 minuhta + galmmen",
        "ingredients": [
          "800 g láddan tomáhtat",
          "1 gurká",
          "1 ruoná paprika",
          "1 vilgeslávkeban",
          "40 g láibi, háliidettiin",
          "3 borranbaste oliivaolju",
          "1–2 borranbaste viidnaeddik",
          "sálti",
          "galbma čáhci dárbbu mielde"
        ],
        "steps": [
          "Basa ja čuohpa ruotnasiid.",
          "Njuoskat láibbi čázis jus geavahat dan.",
          "Molle ruotnasiid, láibbi, oljju ja eddihka ovttalágan mállásin.",
          "Geahččal mágu, lasit čázi dárbbu mielde ja galmmet."
        ]
      },
      "variants": [
        "Salmorejo lea sullasaš, suohkadeabbo tomáhtamális."
      ],
      "serving": [
        "Guossut galmmasin smávvát čuhppojuvvon ruotnasiiguin."
      ],
      "commonMistakes": [
        "Ale geavat láddakeahtes tomáhtaid jus háliidat láddan tomáhtaid mágu."
      ]
    }
  },
  "gambas-al-ajillo": {
    "summary": "Rekerat basson oliivaoljjus vilgeslávkkiin ja chiliin.",
    "body": {
      "overview": "Rekerat bassejuvvojit jođánit máisttalaš oljjus ja guossuhuvvojit lieggasin.",
      "history": "Gambas al ajillo gullá Spánia tapas-árbevierrui, earret eará Madridis.",
      "flavor": "Mearrabiepmu njálggis máhcu, vilgeslávki ja veahá chili.",
      "technique": "Ligge oljju várrogasat vilgeslávkkiin ovdal go lasihat rekeriid.",
      "essentials": [
        "400 g vuššakeahtes, rátnostuvvon rekerat",
        "5 vilgeslávkbana",
        "60 ml oliivaolju"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 15 minuhta",
        "ingredients": [
          "400 g vuššakeahtes, rátnostuvvon rekerat",
          "5 vilgeslávkbana",
          "60 ml oliivaolju",
          "goikaduvvon chili",
          "sálti",
          "persilla"
        ],
        "steps": [
          "Goikat rekeriid ja čuohpa vilgeslávkki láhkkiide.",
          "Ligge oljju vilgeslávkkiin ja chiliin, ale divtte vilgeslávkki buollit.",
          "Lasit rekeriid ja báste daid ollásit gárvásin.",
          "Geahččal mágu ja lasit sáltti ja persilla."
        ]
      },
      "variants": [
        "Chili meariin sáhttá muddet man garas borramuš lea."
      ],
      "serving": [
        "Guossut láibbiin maid sáhttá oljui dipmet."
      ],
      "commonMistakes": [
        "Ale báste rekeriid nu guhkit ahte šaddet gassat."
      ]
    }
  },
  "tzatziki": {
    "summary": "Galbma greikkalaš jogurtasovsa gurkkáin ja vilgeslávkkiin.",
    "body": {
      "overview": "Suohkat jogurta seaguhuvvo riibbojuvvon gurkkáin mas čáhci lea eret deaddilon, ja máisttaiguin.",
      "history": "Tzatziki guossuhuvvo meze-borramuššan ja grillabiepmu lusa Greikkas; sullasaš jogurtasovssat gávdnojit guovllus.",
      "flavor": "Varas, dipma, suvrra ja vilgeslávkki máguiguin.",
      "technique": "Deaddil čázi eret gurkkás ovdal seaguheami.",
      "essentials": [
        "400 g greikkalaš jogurta",
        "1 gurká",
        "1–2 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 15 minuhta",
        "ingredients": [
          "400 g greikkalaš jogurta",
          "1 gurká",
          "1–2 vilgeslávkbana",
          "1 borranbaste oliivaolju",
          "1 borranbaste sitrovnnasáhppi (sitronsaft)",
          "dilla, háliidettiin",
          "sálti"
        ],
        "steps": [
          "Riibbo gurkká ja deaddil čázi eret.",
          "Seagut jogurtta, gurkká ja smávvát riibbojuvvon vilgeslávkki.",
          "Lasit oljju, sitrovnnasáhppi ja sáltti mágu mielde.",
          "Galmmet dassážii go guossuhat."
        ]
      },
      "variants": [
        "Dilla, mynta dahje eddik geavahuvvojit iešguđet molssaeavttuin."
      ],
      "serving": [
        "Guossut láibbiin, ruotnasiiguin, souvlakiin dahje gyrosiin."
      ],
      "commonMistakes": [
        "Ale geavat gurkká mas lea ain menddo olu čáhci."
      ]
    }
  },
  "brigadeiro": {
    "summary": "Smávva brasilialaš šokoládabollat njálggis kondenserejuvvon mielkkis, kakáos ja vuojas.",
    "body": {
      "overview": "Seaguhus vuššojuvvo suohkkadin, galmmejuvvo, hábmejuvvo bollan ja gokčojuvvo dávjá šokoládabáhcažiiguin.",
      "history": "Brigadeiro lea dovddus oassi Brasilia riegádanbeaivviin ja eará ávvudeamiin.",
      "flavor": "Njálggis, dipma, gassa ja šokoládamáguiguin.",
      "technique": "Seagut álo vuollegis dahje gaskamearálaš lieggas dassážii go seaguhus luovvana ruito vuođus.",
      "essentials": [
        "1 bohka njálggis kondenserejuvvon mielki (sullii 395 g)",
        "2 borranbaste kakáo sohkkara haga",
        "1 borranbaste vuodja"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 20 bollat",
        "time": "Sullii 25 minuhta + galmmen",
        "ingredients": [
          "1 bohka njálggis kondenserejuvvon mielki (sullii 395 g)",
          "2 borranbaste kakáo sohkkara haga",
          "1 borranbaste vuodja",
          "šokoládabáhcažat"
        ],
        "steps": [
          "Seagut kondenserejuvvon mielkki, kakáo ja vuoja ruitui mas lea assás vuođđu.",
          "Ligge várrogasat ja seagut álo dassážii go seaguhus šaddá suohkat ja ruito vuođđu oidno go geasat bastti seaguhusa čađa.",
          "Njorre vuojaiguin voiddasuvvon borranlihttái ja galmmet.",
          "Hábme smávva bollaid vuojaiguin voiddasuvvon gieđaiguin ja jorgal daid šokoládabáhcažiin."
        ]
      },
      "variants": [
        "Brigadeiro de colher guossuhuvvo dipmaseabbon basttiin."
      ],
      "serving": [
        "Guossut smávva báberhámis."
      ],
      "commonMistakes": [
        "Ale buhtte njálggis kondenserejuvvon mielkki sohkkara haga evaporerejuvvon mielkkiin."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
