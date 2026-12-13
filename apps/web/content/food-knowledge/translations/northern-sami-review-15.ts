import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted review drafts, NOT approved translations.
// Source: articles/additional-dishes.ts. Qualified Northern Sami review required for every field.
// Unverified specialized vocabulary intentionally retains some Norwegian ingredient names for source comparison.
// Check all ingredient identities, culinary terminology, grammar and food-safety instructions before publication.
// Review resource: https://giellatekno.uit.no/dicts/smedicts.nob.html
// Do not import into public runtime before approval.
export const northernSamiArticleReview15 = {
  "tajine": {
    "summary": "Marokko ruitoborramuš mii vuššojuvvo hiljit; namma boahtá erenoamáš gokčasaš ruitos.",
    "body": {
      "overview": "Biergu dahje ruotnasat vuššojuvvojit máisttaiguin gokčasa vuolde. Dán málle mielde geavahuvvojit vuoncábiergu, oliivat ja sáltejuvvon sitrovdna.",
      "history": "Tajine lea guovddáš Marokko biebmoárbevierru mas leat máŋga báikkálaš málle.",
      "flavor": "Hádját, sálttis-suvrra ja nana.",
      "technique": "Geavat ruito mas lea gitta gokčas, ja vuošša hiljit.",
      "essentials": [
        "800 g vuoncáčibbi (kyllinglår)",
        "2 lávkki",
        "3 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 75 min",
        "ingredients": [
          "800 g vuoncáčibbi (kyllinglår)",
          "2 lávkki",
          "3 vilgeslávkbana",
          "1 ts ingefær",
          "1 ts gurkemeie",
          "100 g oliivat",
          "½ sáltejuvvon sitrovdna",
          "200 ml čáhci",
          "oliivaolju"
        ],
        "steps": [
          "Báistte lávkkiid ja vilgeslávkki oljjus.",
          "Lasit máisttaid, vuoncábierggu ja čázi.",
          "Vuošša hiljit gokčasa vuolde dassážii go biergu lea ollásit vuššon ja dipma.",
          "Lasit oliivaid ja sáltejuvvon sitrovnna loahpas."
        ]
      },
      "variants": [
        "Láppisbiergu sviskeriiguin ja ruotnasatajinat leat eará mállet."
      ],
      "serving": [
        "Guossut láibbiin."
      ],
      "commonMistakes": [
        "Ale vuošša garrasit iige lasit menddo olu čázi."
      ]
    }
  },
  "couscous": {
    "summary": "Smávva durum-nissugordnebihtát, dávjá ruotnasiiguin ja biergguin dahje bønneriiguin.",
    "body": {
      "overview": "Árbevirolaččat vuššojuvvojit bávkkanusain ruito alde; jođánis couscous sáhttá ráhkaduvvot liegga čázis.",
      "history": "Couscousa máhttu ja ráhkadanvuogit biddjojuvvojedje UNESCO immateriála kulturárbbi listui 2020 Algeria, Mauritania, Marokko ja Tunisia oktasaš evttohusa maŋŋá.",
      "flavor": "Geahppes gordnebihtát nana liemiin ja máisttalaš ruotnasiiguin.",
      "technique": "Earut gordnebihtáid várrogasat gáffaliin ja heivet čázemeari buvtta mielde.",
      "essentials": [
        "300 g jođánis couscous",
        "2 rušppi",
        "1 squash"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "300 g jođánis couscous",
          "2 rušppi",
          "1 squash",
          "1 lávki",
          "400 g vuššon kikearttat",
          "400 g tomáhtat",
          "500 ml ruotnasaliemi",
          "spisskummen",
          "oliivaolju"
        ],
        "steps": [
          "Báistte lávkki ja máisttaid oljjus.",
          "Lasit tomáhtaid, liema ja rušppi ja vuošša hiljit.",
          "Lasit squash ja kikearttaid ja vuošša dipmán.",
          "Ráhkat couscousa sierra páhka bagadusa mielde ja guossut ruotnasiiguin ja liemiin."
        ]
      },
      "variants": [
        "Mállet láppis- dahje vuoncábiergguin dahje guoliin; Marokkos lea dovddus čieža ruotnasa couscous."
      ],
      "serving": [
        "Bija couscousa láhtái ja ruotnasiid ala."
      ],
      "commonMistakes": [
        "Ale geavat menddo olu čázi jođánis couscousii."
      ]
    }
  },
  "harira": {
    "summary": "Marokko mális tomáhtaiguin, linssaiguin, kikearttaiguin ja urtaiguin.",
    "body": {
      "overview": "Bønnerat ja linssat vuššojuvvojit hádját tomáhtaliemis, dávjá jáfuiguin suohkaduvvon.",
      "history": "Harira lea dovddus mállis ramadána fastema loahpaheamis, muhto borrojuvvo maiddái eará áiggiid.",
      "flavor": "Nana, suvrra ja urtamáhcu.",
      "technique": "Vuošša linssaid dipmán ovdal vejolaš jáfuid lasiheami.",
      "essentials": [
        "400 g tomáhtat",
        "150 g goike linssat",
        "400 g vuššon kikearttat"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "400 g tomáhtat",
          "150 g goike linssat",
          "400 g vuššon kikearttat",
          "1 lávki",
          "2 selleristávra",
          "1,2 l liemi",
          "ingefær",
          "koriander",
          "persilla",
          "2 ss jáffut"
        ],
        "steps": [
          "Báistte čuhppojuvvon lávkki, selleri ja ingefær.",
          "Lasit tomáhtaid, liema ja linssaid ja vuošša dassážii go linssat leat dipmat.",
          "Lasit kikearttaid ja čuhppojuvvon urtaid.",
          "Seagut jáfuid galbma čáziin, lasit dađistaga ja vuošša málli hiljit."
        ]
      },
      "variants": [
        "Muhtun mállet sisttisdollet bierggu, riissa dahje vermicelli."
      ],
      "serving": [
        "Guossut sitrovnnain ja láibbiin, vejolaččat dadelaiguin."
      ],
      "commonMistakes": [
        "Ale njorre goike jáfuid njuolga liegga mállái."
      ]
    }
  },
  "pastilla": {
    "summary": "Marokko garas gearddalaš pai máisttalaš deavddain, dávjá vuoncábiergguin ja mándeliiguin.",
    "body": {
      "overview": "Seakka dáiggeláhkit gokčet njálggis deavdda; biergomállet dávjá seaguhit sáltti ja njálggis mágu.",
      "history": "Pastilla lea dovddus Marokko feasttabiebmu mas sáhttet leat duvvá, vuoncábiergu dahje mearrabiebmu.",
      "flavor": "Garas, hádját ja njálggis-sálttis.",
      "technique": "Vuošša deavdda suohkadin ja galmmet ovdal dáiggeláhkiid deavdima.",
      "essentials": [
        "250 g filodáigi",
        "500 g vuoncáčibbi filehta (kyllinglårfilet)",
        "2 lávkki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "250 g filodáigi",
          "500 g vuoncáčibbi filehta (kyllinglårfilet)",
          "2 lávkki",
          "3 mani",
          "100 g mándelat",
          "kanel",
          "ingefær",
          "persilla",
          "vuodja",
          "melis mágu mielde"
        ],
        "steps": [
          "Báistte lávkkiid ja máisttaid, lasit vuoncábierggu ja veahá čázi ja vuošša ollásit gárvásin.",
          "Juoge bierggu bihtáide, vuošša sovssa suohkadin ja seagut maniid mielde dassážii go leat nanasat.",
          "Galmmet deavdda, báistte mándeliid ja čuohpa smávvát.",
          "Bija vuodjain voiddasuvvon filoláhkiid hápmái, deavdde biergguin, monneseaguhusain ja mándeliiguin ja máhccut gitta.",
          "Báistte 190 °C temperatuvrras dassážii go lea fiskesruškes ja ollásit lieggas."
        ]
      },
      "variants": [
        "Mearrabiebmupastillas lea dávjá unnán njálggis deavdda."
      ],
      "serving": [
        "Guossut lieggasin, vejolaččat melisiin ja kaneliin."
      ],
      "commonMistakes": [
        "Ale deavdde dáiggi golggi liegga sovssain."
      ]
    }
  },
  "shakshuka": {
    "summary": "Manit vuššon máisttalaš tomáhtasovssas, dávjá paprikain.",
    "body": {
      "overview": "Suohkat ruotnasasovsa lea vuođđu maniide mat vuššojuvvojit njuolga bánnus.",
      "history": "Borramušas leat Davvi-Afrihká ruohttasat ja lea maiddái viidát leavvan muhtun Gaska-Nuortta guovlluin. Álgobáiki lea digaštallojuvvon.",
      "flavor": "Suvrra, varas tomáhtamáhcu ja máisttat.",
      "technique": "Vuošša sovssa suohkadin ovdal maniid lasiheami smávva roggiide.",
      "essentials": [
        "6 mani",
        "800 g tomáhtat",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 35 min",
        "ingredients": [
          "6 mani",
          "800 g tomáhtat",
          "1 lávki",
          "1 paprika",
          "2 vilgeslávkbana",
          "spisskummen",
          "paprikapulvar",
          "chili",
          "oliivaolju"
        ],
        "steps": [
          "Báistte lávkki, paprika ja vilgeslávkki.",
          "Lasit máisttaid ja tomáhtaid ja vuošša suohkat sovssan.",
          "Ráhkat smávva roggiid ja bija maniid sovssii.",
          "Gokča ja vuošša dassážii go manit leat nanasat; vuošša ollásit gárvásin dárbbu mielde."
        ]
      },
      "variants": [
        "Mállet merguezin, ruoná ruotnasiiguin dahje eará máisttaiguin."
      ],
      "serving": [
        "Guossut láibbiin."
      ],
      "commonMistakes": [
        "Ale lasit maniid ovdal go sovsa lea suohkudan."
      ]
    }
  },
  "merguez": {
    "summary": "Davvi-Afrihká máisttalaš márfi, dábálaččat láppis- dahje gusabierggus.",
    "body": {
      "overview": "Márffis leat earret eará chili, paprika ja spisskummen; dat grillejuvvo dahje bassojuvvo.",
      "history": "Merguez gullá Davvi-Afrihká biebmoárbevieruide ja geavahuvvo shakshukas ja eará biepmuin.",
      "flavor": "Garra, hádját ja basson máhcu.",
      "technique": "Báistte varas márffiid gaskamearálaš lieggas ollásit gárvásin.",
      "essentials": [
        "500 g varas merguezmárffit",
        "1 lávki",
        "2 paprika"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30 min",
        "ingredients": [
          "500 g varas merguezmárffit",
          "1 lávki",
          "2 paprika",
          "1 ss oliivaolju",
          "sitrovdna",
          "láibi"
        ],
        "steps": [
          "Čuohpa lávkki ja paprika seakka guhkes bihtáide.",
          "Báistte ruotnasiid oljjus dipmán.",
          "Grille dahje báistte márffiid ollásit gárvásin, unnimusat 71 °C jus leat láppis- dahje gusabiergodáiggis.",
          "Guossut ruotnasiiguin, sitrovnnain ja láibbiin."
        ]
      },
      "variants": [
        "Merguez sáhttá guossuhuvvot couscousain dahje geavahuvvot ruitobiepmuin."
      ],
      "serving": [
        "Guossut harissain mágu mielde."
      ],
      "commonMistakes": [
        "Ale báistte nu alla lieggas ahte olggobealli buollá ovdal go siskkobealli lea gárvvis."
      ]
    }
  },
  "moqueca": {
    "summary": "Brasil guolleborramuš tomáhtaiguin, lávkkiin, korianderin ja guovllulaš málleiguin.",
    "body": {
      "overview": "Guolli vuššojuvvo hiljit ruotnasiiguin; dát lea moqueca baiana mielde ráhkaduvvon kokosmielkkiin ja dendê oljjuin.",
      "history": "Bahias ja Espírito Santos leat sierra moqueca-árbevierut mat eai leat seamma.",
      "flavor": "Njálggis guolli, varas tomáhtamáhcu ja nana kokosmáhcu Bahia málles.",
      "technique": "Ráhkat ruotnasavuođu ovdal guoli lasiheami; ale seagut garrasit.",
      "essentials": [
        "600 g nana vilges guolli",
        "1 lime",
        "2 tomáhta"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 min",
        "ingredients": [
          "600 g nana vilges guolli",
          "1 lime",
          "2 tomáhta",
          "1 lávki",
          "1 paprika",
          "200 ml kokosmielki",
          "1–2 ss dendê (rukses palmaolju)",
          "koriander",
          "sálti"
        ],
        "steps": [
          "Čuohpa guoli stuorra bihtáide ja seagut limein ja veahá sálttiin.",
          "Bija lávkki, paprika ja tomáhtaid geardálagaid ruitui.",
          "Lasit kokosmielkki ja dendê ja divtte ruotnasiid dipmot.",
          "Bija guoli ruitui ja vuošša hiljit gokčasa vuolde ollásit gárvásin. Lasit koriander ala."
        ]
      },
      "variants": [
        "Moqueca capixaba ii geavat dendê iige kokosmielkki; urucum ja oliivaolju addet eará mágu."
      ],
      "serving": [
        "Guossut riissain ja vejolaččat pirãoin."
      ],
      "commonMistakes": [
        "Ale seagut ruitos nu garrasit ahte guollebihtát mannet rikki."
      ]
    }
  },
  "coxinha": {
    "summary": "Brasil kroketta čalmmus hámi mielde, čuhppojuvvon vuoncábiergodeavddain.",
    "body": {
      "overview": "Vuoššon jáffodáigi gokčá máisttalaš vuoncábierggu ovdal láibeborcagiiguin gokčama ja oljjus bassima.",
      "history": "Coxinha lea viidát leavvan Brasil salgadinho, dovddus láibegárddiin, smávvabiebmosajiin ja feasttain.",
      "flavor": "Garas olggobealli ja dipma dáigi njálggis vuoncábiergguin.",
      "technique": "Galmmet dáiggi ja deavdda ovdal hábmema ja gidde ravddaid bures.",
      "essentials": [
        "300 g vuššon suorggodahtton vuoncábiergu",
        "1 lávki",
        "2 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 12 smávva coxinha",
        "time": "Sullii 75 min",
        "ingredients": [
          "300 g vuššon suorggodahtton vuoncábiergu",
          "1 lávki",
          "2 vilgeslávkbana",
          "300 ml vuoncáliemi",
          "200 g nisojáffut",
          "25 g vuodja",
          "1 monni",
          "láibeborcagat",
          "olju bassimii"
        ],
        "steps": [
          "Báistte lávkki ja vilgeslávkki, seagut vuoncábierggu mielde ja geahččal mágu. Galmmet.",
          "Vuošša liema ja vuoja, seagut jáfuid mielde ja seagut dassážii go dáigi luovvana ruitos. Galmmet veahá.",
          "Hábme smávva dáiggelihtiid, deavdde ja gidde čalmmus hápmái.",
          "Jorgal fierron moniin ja láibeborcagiiguin, báistte oljjus sullii 170 °C temperatuvrras dassážii go leat fiskesruškadat ja ollásit lieggasat."
        ]
      },
      "variants": [
        "Coxinha dipma vuostáin deavddas lea dovddus málle."
      ],
      "serving": [
        "Guossut lieggasin smávvabiebmun."
      ],
      "commonMistakes": [
        "Ale geavat menddo njuoska deavdda iige ráiggit dáiggis."
      ]
    }
  },
  "pao-de-queijo": {
    "summary": "Smávva Brasil vuostáláibbit maniokastárkkas.",
    "body": {
      "overview": "Polvilho, mielki, manit, buoidi ja vuostá seaguhuvvojit dáigin, hábmejuvvojit bollan ja bassojuvvojit.",
      "history": "Pão de queijo čatnasa erenoamážit Minas Geraisii ja borrojuvvo dávjá iđđes dahje gáfe lusa.",
      "flavor": "Vuostámáhcu, veahá garas olggobealli ja dipma siskkobealli.",
      "technique": "Geavat maniokastárkka, ii nissujáfuid, ja heivet moni meari dáiggi mielde.",
      "essentials": [
        "250 g polvilho doce (tapiokastárkka)",
        "125 ml mielki",
        "50 ml olju mágu haga"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 16 smávva vuostáláibbi",
        "time": "Sullii 45 min",
        "ingredients": [
          "250 g polvilho doce (tapiokastárkka)",
          "125 ml mielki",
          "50 ml olju mágu haga",
          "1–2 mani",
          "120 g riibbojuvvon nana vuostá",
          "½ ts sálti"
        ],
        "steps": [
          "Ligge mielkki, oljju ja sáltti dassážii go vuoššá.",
          "Njorre stárkka ala ja seagut. Divtte galbmot veahá.",
          "Seagut vuostá ja maniid dađistaga mielde dassážii go dáigi sáhttá hábmejuvvot.",
          "Hábme smávva bollaid ja báistte 200 °C temperatuvrras dassážii go leat loktanan ja fiskesruškadat, sullii 20–30 minuhta."
        ]
      },
      "variants": [
        "Polvilho azedo addá eará mágu ja hámi go polvilho doce."
      ],
      "serving": [
        "Guossut lieggasin gáfe lusa dahje gaskabiebmun."
      ],
      "commonMistakes": [
        "Ale lasit buot maniid oktanaga."
      ]
    }
  },
  "acaraje": {
    "summary": "Afrobrasilalaš oljjus basson bønnegáhkut čáhppesčalbmebønneriin, lávkkiin ja sálttiin.",
    "body": {
      "overview": "Geahppes bønneseaguhus bassojuvvo dendê-oljjus ja guossuhuvvo dávjá vatapáin, goikaduvvon rekerain ja chiliin.",
      "history": "Acarajés leat Oarje-Afrihká ruohttasat ja dat čatnasa afrobrasilalaš kultuvrii ja oskkoldatárbevieruide. Baianas do acarajé duodji lea dovddastuvvon Brasil kulturárbin.",
      "flavor": "Garas, nuohtamáhcu ja hádját.",
      "technique": "Váldde bønneriid skuoruid eret ja fiero seaguhusa geahppasin ovdal oljjus bassima.",
      "essentials": [
        "300 g goike svartøyebønner (čáhppesčalbmebønnerat)",
        "1 unna lávki",
        "sálti"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 8 smávva gáhku",
        "time": "Sullii 60 min + njuoskadeapmi",
        "ingredients": [
          "300 g goike svartøyebønner (čáhppesčalbmebønnerat)",
          "1 unna lávki",
          "sálti",
          "dendê (rukses palmaolju) bassimii",
          "vatapá dahje rekedeavdda háliidusa mielde"
        ],
        "steps": [
          "Njuoskat bønneriid galmmihanskábes, váldde skuoruid eret ja basa.",
          "Molle bønneriid lávkkiin ja nu unnán čáziin go vejolaš.",
          "Fiero seaguhusa geahppasin ja geahččal mágu sálttiin.",
          "Hábme basttiin ja báistte oljjus smávva vuoruin sullii 170 °C temperatuvrras dassážii go leat fiskesruškadat ja ollásit basson.",
          "Juoge ja deavdde vatapáin dahje gárves rekedeavddain."
        ]
      },
      "variants": [
        "Abará lea sullasaš borramuš mii vuššojuvvo bávkkanusain lasttain, ii bassojuvvo oljjus."
      ],
      "serving": [
        "Guossut varas basson deavddain ja chilisovssain."
      ],
      "commonMistakes": [
        "Ale lasit nu olu čázi ahte seaguhus šaddá menddo golggin."
      ]
    }
  },
  "bacalhau-a-bras": {
    "summary": "Portugála sáltejuvvon goikaduvvon dorski buđetbihtáiguin, lávkkiin ja maniiguin.",
    "body": {
      "overview": "Čázis njuoskaduvvon guolli juhkkojuvvo bihtáide ja seaguhuvvo basson lávkkiin, garas buđehiiguin ja maniiguin.",
      "history": "Borramuš čatnasa erenoamážit Lisboai ja Portugála sáltejuvvon guoli árbevierrui.",
      "flavor": "Sálttis, nana ja dipma, geahppes lávkemáhcu.",
      "technique": "Geavat guoli mii lea njuoskaduvvon ja divtte maniid vuoššat hiljit.",
      "essentials": [
        "400 g čázis njuoskaduvvon klippfisk",
        "300 g buđehat",
        "1 stuorra lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min njuoskaduvvon guoliin",
        "ingredients": [
          "400 g čázis njuoskaduvvon klippfisk",
          "300 g buđehat",
          "1 stuorra lávki",
          "2 vilgeslávkbana",
          "5 mani",
          "oliivaolju",
          "čáhppes oliivat",
          "persilla"
        ],
        "steps": [
          "Vuošša guoli hiljit ollásit gárvásin, váldde dávttiid ja náhki eret ja juoge bihtáide.",
          "Čuohpa buđehiid seakka guhkes bihtáide ja báistte garasin.",
          "Báistte lávkki ja vilgeslávkki oljjus; seagut guoli ja buđehiid mielde.",
          "Lasit fierron maniid ja seagut vuollegis lieggas dassážii go leat nanasat.",
          "Lasit persilla ja oliivaid ala."
        ]
      },
      "variants": [
        "Gárves batata palha sáhttá geavahuvvot áiggi seastimii."
      ],
      "serving": [
        "Guossut dakkaviđe ruoná saláhtain."
      ],
      "commonMistakes": [
        "Ale geavat klippfisk mii lea ain menddo sálttis."
      ]
    }
  },
  "francesinha": {
    "summary": "Portugála liegga láibi biergguin, suddan vuostáin ja nana sovssain.",
    "body": {
      "overview": "Láibi deavdojuvvo basson biergguin, skiŋkkain ja márffiin, gokčojuvvo vuostáin ja guossuhuvvo liegga sovssain.",
      "history": "Francesinha čatnasa erenoamážit Portoi ja gávpoga kafea- ja restoráŋŋakultuvrii.",
      "flavor": "Nana, sálttis ja veahá máisttalaš.",
      "technique": "Ráhkat bierggu ja sovssa sierra ovdal ommanis bassima.",
      "essentials": [
        "8 assás láibeláhki",
        "4 seakka gusabiergobihtá",
        "150 g vuššon skiŋka"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 50 min",
        "ingredients": [
          "8 assás láibeláhki",
          "4 seakka gusabiergobihtá",
          "150 g vuššon skiŋka",
          "200 g varas márfi",
          "200 g vuostáláhki",
          "300 ml liemi",
          "200 ml vuola dahje alkoholfri vuola",
          "150 g tomáhtapuré/passata",
          "chili mágu mielde"
        ],
        "steps": [
          "Vuošša liema, vuola ja tomáhtaid nana sovssan; geahččal mágu chiliin.",
          "Báistte bierggu ja márffi gárvásin, márffi ollásit basson.",
          "Bija bierggu ja skiŋkka láibeláhkiid gaskii ja gokča vuostáin.",
          "Báistte ommanis 220 °C temperatuvrras dassážii go vuostá suddá ja njorre liegga sovssa ala."
        ]
      },
      "variants": [
        "Francesinha especial guossuhuvvo dávjá basson moniin ja oljjus basson buđehiiguin."
      ],
      "serving": [
        "Guossut lieggasin niibbiin ja gáffaliin."
      ],
      "commonMistakes": [
        "Ale ráhkat nu golggi sovssa ahte láibi manná rikki."
      ]
    }
  },
  "caldo-verde": {
    "summary": "Portugála mális buđehiiguin, seakkát čuhppojuvvon lastekálain ja dávjá chouriçoin.",
    "body": {
      "overview": "Buđehat ja lávki vuššojuvvojit ja mollejuvvojit njuovžilis vuođđun ovdal ruoná kálabihtáid lasiheami.",
      "history": "Caldo verde lea boahtán Davvi-Portugálas ja guossuhuvvo miehtá riikka, maiddái álbmotfeasttain.",
      "flavor": "Geahppis, nana ja ruoná máhcu, suovastuvvon márffiin.",
      "technique": "Čuohpa kála hui seakkasin ja lasit maŋŋá buđetvuođu mollema.",
      "essentials": [
        "600 g buđehat",
        "1 lávki",
        "2 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 min",
        "ingredients": [
          "600 g buđehat",
          "1 lávki",
          "2 vilgeslávkbana",
          "1,2 l čáhci dahje liemi",
          "200 g lastekála",
          "150 g chouriço",
          "oliivaolju"
        ],
        "steps": [
          "Vuošša buđehiid, lávkki ja vilgeslávkki čázis dipmán.",
          "Molle málli njuovžilin ja lasit oliivaoljju.",
          "Lasit seakkát čuhppojuvvon kála ja vuošša hiljit dipmán.",
          "Ligge márfeláhkiid mállis ollásit lieggasin, dahje báistte varas márffi sierra ollásit gárvásin."
        ]
      },
      "variants": [
        "Šaddobiebmomálle sáhttá ráhkaduvvot márffi haga."
      ],
      "serving": [
        "Guossut láibbiin ja veahá oliivaoljuin."
      ],
      "commonMistakes": [
        "Ale molle kála buđehiiguin oktii."
      ]
    }
  },
  "arroz-de-marisco": {
    "summary": "Portugála njálggis riisaborramuš mearriebiepmuin, tomáhtaiguin ja mearrabiebmuliemiin.",
    "body": {
      "overview": "Riisa vuššojuvvo olu hádját liemis; mearrabiebmu lasihuvvo vuššanáiggi mielde.",
      "history": "Arroz de marisco gullá Portugála mearragátti biebmoárbevieruide.",
      "flavor": "Nana, mearramáhcu ja varas koriander.",
      "technique": "Doala biepmu njálggisin ja lasit rekeriid ja eará mearrabiepmu loahpas.",
      "essentials": [
        "300 g jorbas riisa",
        "250 g vuššakeahtes ráhkaduvvon rekerat",
        "300 g bohkkáskálžut (blåskjell)"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "300 g jorbas riisa",
          "250 g vuššakeahtes ráhkaduvvon rekerat",
          "300 g bohkkáskálžut (blåskjell)",
          "200 g blekksprut bihtáin",
          "400 g tomáhtat",
          "1 lávki",
          "2 vilgeslávkbana",
          "1 l mearrabiebmuliemi",
          "koriander",
          "oliivaolju"
        ],
        "steps": [
          "Báistte lávkki ja vilgeslávkki oljjus ja lasit tomáhtaid.",
          "Lasit liema, riissa ja blekksprut ja vuošša hiljit dassážii go riisa lea measta dipma.",
          "Lasit buhtistuvvon bohkkáskálžuid ja rekeriid; vuošša mearrabiepmu ollásit gárvásin. Bálkes skálžuid mat eai rahpasa.",
          "Lasit liegga liema dárbbu mielde ja lasit koriander ala."
        ]
      },
      "variants": [
        "Mearrabiebmošlájat molsašuddet dan mielde maid oažžu."
      ],
      "serving": [
        "Guossut dakkaviđe čiekŋalis láhtiin."
      ],
      "commonMistakes": [
        "Ale divtte riissa njammat buot čázi."
      ]
    }
  },
  "bifana": {
    "summary": "Portugála láibi seakka máisttalaš svinabiergoláhkiiguin.",
    "body": {
      "overview": "Biergu marinerejuvvo dávjá vilgeslávkkiin ja viinnain ovdal bassima dahje sovssas vuššama.",
      "history": "Bifana lea viidát leavvan Portugála kafea- ja gáhtabiebmu, báikkálaš málleiguin Portos ja Vendas Novas.",
      "flavor": "Njálggis, sálttis ja hádját.",
      "technique": "Čuohpa bierggu seakkasin ja ale báistte menddo guhkit.",
      "essentials": [
        "500 g svinefilet dahje svinekam seakka láhkiin",
        "3 vilgeslávkbana",
        "100 ml vilges viidna dahje alkoholfri vilges viidna"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30 min + marineren",
        "ingredients": [
          "500 g svinefilet dahje svinekam seakka láhkiin",
          "3 vilgeslávkbana",
          "100 ml vilges viidna dahje alkoholfri vilges viidna",
          "1 ts paprikapulvar",
          "1 lágermuorralasta",
          "olju",
          "4 smávva láibbi",
          "sennep mágu mielde"
        ],
        "steps": [
          "Marinere svinabierggu viinnain, vilgeslávkkiin, paprikain ja lágermuorralasttain galmmihanskábes.",
          "Báistte bierggu vuoruid mielde; olles biergobihtáid unnimusat 63 °C temperatuvrii ja divtte vuoigŋat golbma minuhta.",
          "Jus geavahat marináda sovssan, vuošša dan sierra ja divtte vuoššat bures.",
          "Juoge bierggu liegga smávva láibbiide ja guossut."
        ]
      },
      "variants": [
        "Porto mállet guossuhuvvojit dávjá biergguin máisttalaš sovssas."
      ],
      "serving": [
        "Guossut senneppiin dahje veahá chilisovssain."
      ],
      "commonMistakes": [
        "Ale guossut marináda mii lea leamaš oktavuođas vuššakeahtes biergguin almmá vuššama haga."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
