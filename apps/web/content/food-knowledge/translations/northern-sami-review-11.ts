import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Northern Sami review drafts; NOT approved translations.
// Source: articles/additional-dishes.ts. Qualified native linguistic, culinary and food-safety review required.
// Ingredient terminology, grammar, loanwords and safety instructions (especially ceviche, raw meat, steaming) are provisional.
// Reference for future review: https://giellatekno.uit.no/dicts/smedicts.nob.html
// Do not import into public locale resolver before qualified review.
export const northernSamiArticleReview11 = {
  "wonton-soup": {
    "summary": "Kiinna mális smávva deavdojuvvon dáiggebihtáiguin čielga liemis.",
    "body": {
      "overview": "Seakka wontonláhkit deavdojuvvojit biergguin dahje rekerain ja vuššojuvvojit.",
      "history": "Wontonmális gávdno máŋgga Kiinna guovllu árbevierus, earret eará Kanton nudelamáliin.",
      "flavor": "Geahppis, hádját ja nana máhcu dipma dáiggebihtáiguin.",
      "technique": "Gidde dáiggeláhkiid bures ja vuošša wontoniid sierra jus liemi galgá bissut čielggasin.",
      "essentials": [
        "24 wontonláhki",
        "250 g svinabiergodáiggi",
        "100 g rekerat"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "24 wontonláhki",
          "250 g svinabiergodáiggi",
          "100 g rekerat",
          "ingefær",
          "sojasovsa",
          "1 l vuoncáliemi",
          "pak choi",
          "giđđalávki"
        ],
        "steps": [
          "Čuohpa rekeriid smávvát ja seagut biergguin, ingefærin ja sojasovssain.",
          "Deavdde wontonláhkiid ja gidde ravddaid veahá čáziin.",
          "Vuošša wontoniid dassážii go deavdda lea ollásit vuššon.",
          "Ligge liema pak choin ja guossut wontoniid mállisin giđđalávkkiin."
        ]
      },
      "variants": [
        "Hongkong málle guossuhuvvo dávjá seakka monnenudeliiguin."
      ],
      "serving": [
        "Guossut giđđalávkkiin ja vejolaččat chilioljuin."
      ],
      "commonMistakes": [
        "Ale deavdde seakka dáiggeláhkiid menddo ollu."
      ]
    }
  },
  "sweet-and-sour-pork": {
    "summary": "Kiinna garas basson svinabiergu njálggis ja suvrra sovssas.",
    "body": {
      "overview": "Biergobihtát gokčojuvvojit ja bassojuvvojit ovdal sovssa ja ruotnasiid lasiheami.",
      "history": "Kanton gu lou yuk lea viidát leavvan riikkaidgaskasaš kiinnálaš restoráŋŋaide.",
      "flavor": "Njálggis, suvrra ja garas olggobealli, njálggis biergu siste.",
      "technique": "Seagut bierggu sovssii easka ovdal guossuheami.",
      "essentials": [
        "500 g svinabiergu bihtáin",
        "1 monni",
        "maisastárkka"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 min",
        "ingredients": [
          "500 g svinabiergu bihtáin",
          "1 monni",
          "maisastárkka",
          "1 paprika",
          "1 lávki",
          "150 g ananas",
          "3 ss eddik",
          "2 ss sohkar",
          "2 ss ketchup",
          "olju"
        ],
        "steps": [
          "Jorgal bierggu moniin ja stárkkain.",
          "Báistte smávva vuoruin dassážii go lea fiskesruškes ja ollásit basson.",
          "Báistte paprika ja lávkki, lasit ananas, eddihka, sohkára ja ketchup.",
          "Divtte sovssa suohkut veahá ja seagut bierggu mielde ovdal guossuheami."
        ]
      },
      "variants": [
        "Mállet vuoncábiergguin dahje eará šattuiguin; ananas ii leat dárbbašlaš."
      ],
      "serving": [
        "Guossut riissain."
      ],
      "commonMistakes": [
        "Ale divtte garas basson bierggu guhkit leat sovssas."
      ]
    }
  },
  "enchiladas": {
    "summary": "Maisatortillat deavddain ja chilisovssain.",
    "body": {
      "overview": "Tortillat deavdojuvvojit, rullejuvvojit ja gokčojuvvojit sovssain.",
      "history": "Enchiladas gávdnojit máŋgga guovllulaš Meksiko biebmoárbevierus.",
      "flavor": "Nana, veahá suvrra ja máisttalaš.",
      "technique": "Ligge tortilláid dipmán ovdal rullema.",
      "essentials": [
        "12 maisatortilla",
        "400 g vuššon vuoncábiergu",
        "400 ml rukses enchiladasovsa"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 min",
        "ingredients": [
          "12 maisatortilla",
          "400 g vuššon vuoncábiergu",
          "400 ml rukses enchiladasovsa",
          "150 g vuostá",
          "1 lávki"
        ],
        "steps": [
          "Ligge tortilláid oanehaččat.",
          "Deavdde vuoncábiergguin ja rulle oktii.",
          "Bija hápmái sovssain ja vuostáin.",
          "Báistte 190 °C temperatuvrras dassážii go lea ollásit lieggas."
        ]
      },
      "variants": [
        "Enchiladas verdes ruoná tomatillosovssain."
      ],
      "serving": [
        "Guossut lávkkiin ja cremain."
      ],
      "commonMistakes": [
        "Ale geavat goike tortilláid mat mannet rikki."
      ]
    }
  },
  "burrito": {
    "summary": "Nissujáffotortilla rullejuvvon bierggu, bønneriid dahje eará deavdda birra.",
    "body": {
      "overview": "Stuorra dipma tortilla gokčá suohkat deavdda.",
      "history": "Burrito čatnasa Davvi-Meksikoi ja máŋga málle leat ovdánan USA:s.",
      "flavor": "Dipma, nana ja máisttalaš.",
      "technique": "Ligge tortilla ja máhccut ravddaid sisa ovdal rullema.",
      "essentials": [
        "4 stuorra nisojáffotortilla",
        "300 g vuššon bønnerat",
        "300 g biergodáiggi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30 min",
        "ingredients": [
          "4 stuorra nisojáffotortilla",
          "300 g vuššon bønnerat",
          "300 g biergodáiggi",
          "1 lávki",
          "spisskummen",
          "salsa"
        ],
        "steps": [
          "Báistte lávkki ja biergodáiggi ollásit gárvásin.",
          "Lasit máisttaid ja bønneriid.",
          "Ligge tortilláid.",
          "Juoge deavdda ja salsa ja rulle gitta."
        ]
      },
      "variants": [
        "Mission-burritos leat dávjá riisa ja máŋgalágan lasáhusat."
      ],
      "serving": [
        "Guossut salsain."
      ],
      "commonMistakes": [
        "Ale bija menddo olu njuoska deavdda."
      ]
    }
  },
  "tamales": {
    "summary": "Bávkkanusain vuššon maisadáiggebihtát sálttis dahje njálggis deavddain.",
    "body": {
      "overview": "Masa juogaduvvo maisalastii dahje banánalastii, deavdojuvvo ja vuššojuvvo bávkkanusain.",
      "history": "Tamales leat Mesoamerika Kolumbusa ovdaláiggi árbevierru ja dehálaččat máŋgga feastta áigge.",
      "flavor": "Dipma maisadáigi hádját deavddain.",
      "technique": "Geavat tamalesii heivvolaš masa harina ja vuošša bávkkanusain dassážii go dáigi luovvana lasttas.",
      "essentials": [
        "300 g masa harina",
        "250–350 ml liemi",
        "100 g dipma buoidi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2 diimmu",
        "ingredients": [
          "300 g masa harina",
          "250–350 ml liemi",
          "100 g dipma buoidi",
          "1 ts gáhkkenbulvar",
          "300 g vuššon vuoncábiergu",
          "salsa",
          "goikaduvvon maisalasttat"
        ],
        "steps": [
          "Njuoskat maisalasttaid liegga čázis.",
          "Fiero buoiddi ja seagut masa harina, gáhkkenbulvara ja liema dipma dáigin.",
          "Juoge dáiggi lasttaid ala, bija vuoncábierggu ja salsa ala ja máhccut.",
          "Vuošša bávkkanusain sullii 60–90 minuhta dassážii go dáigi lea nana ja luovvana lasttain."
        ]
      },
      "variants": [
        "Tamales molein, chiliin dahje njálggis deavddain."
      ],
      "serving": [
        "Váldde lastta eret ovdal guossuheami."
      ],
      "commonMistakes": [
        "Ale divtte vuššanruito čázi goikat."
      ]
    }
  },
  "chilaquiles": {
    "summary": "Maisatortillachips rukses dahje ruoná sovssas.",
    "body": {
      "overview": "Garas tortillabihtát šaddet veahá dipmaseabbon liegga salsas.",
      "history": "Chilaquiles lea dovddus Meksiko iđitbiebmu.",
      "flavor": "Garas ja dipma, suvrra ja máisttalaš.",
      "technique": "Seagut chipsaid sovssii easka ovdal guossuheami vai dat bissu garasin.",
      "essentials": [
        "200 g tortillachips",
        "400 ml salsa roja dahje verde",
        "4 mani"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 20 min",
        "ingredients": [
          "200 g tortillachips",
          "400 ml salsa roja dahje verde",
          "4 mani",
          "100 g queso fresco",
          "crema",
          "lávki"
        ],
        "steps": [
          "Ligge salsa bánnus.",
          "Báistte maniid sierra.",
          "Seagut chipsaid liegga sovssii.",
          "Lasit maniid, vuostá, crema ja lávkki ala."
        ]
      },
      "variants": [
        "Rukses ja ruoná mállet maniiguin dahje vuoncábiergguin."
      ],
      "serving": [
        "Guossut dakkaviđe."
      ],
      "commonMistakes": [
        "Ale vuošša chipsaid guhkit jus háliidat garas chipsaid."
      ]
    }
  },
  "mole-poblano": {
    "summary": "Meksiko sovsa goikaduvvon chiliin, siepmanaiguin, máisttaiguin ja dávjá šokoládain.",
    "body": {
      "overview": "Máŋga basson ávdnasa mollejuvvo ja vuššojuvvo oktan sovssan.",
      "history": "Mole poblano čatnasa erenoamážit Pueblai; álgobáikki muitalusat molsašuddet.",
      "flavor": "Nana, máisttalaš, veahá goarvi ja njálggis.",
      "technique": "Báistte chiliid várrogasat ja vuošša sovssa hiljit.",
      "essentials": [
        "4 goikaduvvon ancho-chili",
        "2 goikaduvvon pasilla-chili",
        "30 g sesamasiepmana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 75 min",
        "ingredients": [
          "4 goikaduvvon ancho-chili",
          "2 goikaduvvon pasilla-chili",
          "30 g sesamasiepmana",
          "40 g mándelat",
          "1 lávki",
          "2 vilgeslávkbana",
          "1 tomáhta",
          "400 ml liemi",
          "20 g sevdnjes šokoláda",
          "kanel",
          "600 g vuššon vuoncábiergu"
        ],
        "steps": [
          "Váldde chiliid stávrraid ja siepmanaid eret, báistte oanehaččat ja njuoskat.",
          "Báistte siepmanaid, mándeliid, lávkki, vilgeslávkki ja tomáhta.",
          "Molle chili, liema ja máisttaiguin njuovžilis sovssan.",
          "Vuošša sovssa hiljit, seagut šokoláda mielde ja ligge vuoncábierggu sovssas."
        ]
      },
      "variants": [
        "Dát lea álkkis ruovttumálle stuorra sovsaárbevierus."
      ],
      "serving": [
        "Guossut riissain ja sesamasiepmanaiguin."
      ],
      "commonMistakes": [
        "Ale buoltte chiliid iige geavat menddo olu šokoláda."
      ]
    }
  },
  "ceviche": {
    "summary": "Guolli dahje mearrabiebmu sitrusšattuiguin, lávkkiin ja chiliin.",
    "body": {
      "overview": "Árbevirolaš mállet marinerejit vuššakeahtes guoli sitruslihkis; suvrra rievdada hámi, muhto ii daga guoli mikrobiologalaččat dorvvolažžan.",
      "history": "Ceviche lea erenoamáš dehálaš Peru biebmokultuvrras ja gávdno máŋgga Latin-Amerihká mearragátti málle mielde, maiddái Meksikos.",
      "flavor": "Varas, suvrra, sálttis ja hádját.",
      "technique": "Doala mearrabiepmu galbmasin; dát ruovttumálle geavaha ollásit vuššon rekeriid.",
      "essentials": [
        "400 g vuššon, galbmon rekerat",
        "4 lime",
        "1 rukses lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 20 min",
        "ingredients": [
          "400 g vuššon, galbmon rekerat",
          "4 lime",
          "1 rukses lávki",
          "chili",
          "koriander",
          "1 gurká",
          "sálti"
        ],
        "steps": [
          "Čuohpa lávkki ja gurkká smávva bihtáide.",
          "Seagut limejuice, chili ja sáltti.",
          "Seagut galbma vuššon rekeriid ja ruotnasiid mielde.",
          "Doala galbmasin ja guossut dakkaviđe korianderin."
        ]
      },
      "variants": [
        "Peru mállet guoliin ja Meksiko mállet rekerain, tomáhtaiguin dahje avokadoin."
      ],
      "serving": [
        "Guossut tostadasain dahje Peru málle mielde maisain ja njálggis buđehiiguin."
      ],
      "commonMistakes": [
        "Ale vuordde ahte limejuice goddá parasihkaid dahje buozalmasvuođa dagahan bakteeriid."
      ]
    }
  },
  "lahmacun": {
    "summary": "Seakka duolba láibi máisttalaš biergodáiggiin, tomáhtaiguin ja urtaiguin.",
    "body": {
      "overview": "Smávvát čuhppojuvvon biergoseaguhus juogaduvvo seakka dáiggi ala ja bassojuvvo alla lieggas.",
      "history": "Lahmacun lea viidát leavvan Durkkis; Gaziantep ja Şanlıurfa leat guovllulaš mállet.",
      "flavor": "Garas ravddat, njálggis deavdda ja hádját máisttat.",
      "technique": "Hábme seakka dáiggi ja geavat seakka deavddagearddi.",
      "essentials": [
        "300 g nisojáffut",
        "170 ml čáhci",
        "sálti"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "300 g nisojáffut",
          "170 ml čáhci",
          "sálti",
          "250 g láppis- dahje gusabiergodáigi",
          "1 tomáhta",
          "1 lávki",
          "persilla",
          "paprikapulvar"
        ],
        "steps": [
          "Seagut jáfuid, čázi ja sáltti njuovžilis dáigin ja divtte vuoigŋat.",
          "Čuohpa ruotnasiid smávvát ja seagut biergguin ja máisttaiguin.",
          "Juođe dáiggi guđa bihttái ja hábme seakkasin; juoge biergoseaguhusa ala.",
          "Báistte 240–250 °C temperatuvrras dassážii go dáigi lea fiskesruškes ja biergodeavdda lea ollásit basson."
        ]
      },
      "variants": [
        "Máisttat ja vilgeslávkki mearri molsašuddet guovllu mielde."
      ],
      "serving": [
        "Guossut persillain, lávkkiin ja sitrovnnain."
      ],
      "commonMistakes": [
        "Ale bija assás njuoska deavddagearddi ala."
      ]
    }
  },
  "manti": {
    "summary": "Durki smávva dáiggebihtát biergodeavddain, dávjá vilgeslávkejogurttain.",
    "body": {
      "overview": "Seakka dáiggebihtát deavdojuvvojit, giddejuvvojit ja vuššojuvvojit ovdal sovssa lasiheami.",
      "history": "Kayseri lea dovddus smávva mantı dihte; eará guovlluin leat stuorát mállet.",
      "flavor": "Dipma dáigi, njálggis deavdda ja suvrra jogurta.",
      "technique": "Gokča dáiggi go hábmet smávva bihtáid.",
      "essentials": [
        "300 g nisojáffut",
        "1 monni",
        "čáhci ja sálti"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "300 g nisojáffut",
          "1 monni",
          "čáhci ja sálti",
          "250 g biergodáiggi",
          "1 unna lávki",
          "300 g jogurta",
          "2 vilgeslávkbana",
          "vuodja",
          "paprikaborcagat"
        ],
        "steps": [
          "Seagut jáfuid, moni, čázi ja sáltti nana dáigin ja divtte vuoigŋat.",
          "Seagut biergodáiggi riibbojuvvon lávkkiin ja sálttiin.",
          "Hábme seakkasin, čuohpa smávva njealječiegagiidda, deavdde ja gidde.",
          "Vuošša dassážii go dáigi lea dipma ja biergu ollásit vuššon; lasit vilgeslávkejogurtta ja paprikavuoja ala."
        ]
      },
      "variants": [
        "Kayseri mantısı ja stuorát hingel-mállet."
      ],
      "serving": [
        "Guossut lieggasin galbma jogurttain."
      ],
      "commonMistakes": [
        "Ale deavdde smávva dáiggebihtáid menddo ollu."
      ]
    }
  },
  "doner": {
    "summary": "Durki kebab bierggus mii bassojuvvo jorgaleaddji ceaggut spiddas.",
    "body": {
      "overview": "Biergu čuhppojuvvo seakka láhkkiide dađistaga go olggobealli bassojuvvo.",
      "history": "Döner lea dovddus Durki biergo- ja gáhtabiebmoárbevierru ja guossuhuvvo maiddái láhtis.",
      "flavor": "Basson, njálggis ja máisttalaš.",
      "technique": "Ruovttumálle geavaha seakka biergoláhkiid liegga bánnus, ii jorgaleaddji spiddi.",
      "essentials": [
        "600 g vuoncáčibbi filehta dávtti haga",
        "2 ss jogurta",
        "1 ss olju"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30 min + marineren",
        "ingredients": [
          "600 g vuoncáčibbi filehta dávtti haga",
          "2 ss jogurta",
          "1 ss olju",
          "paprikapulvar",
          "spisskummen",
          "vilgeslávki",
          "sálti",
          "láibi ja saláhta"
        ],
        "steps": [
          "Čuohpa vuoncábierggu seakka guhkes bihtáide.",
          "Marinere jogurttain, oljjuin ja máisttaiguin galmmihanskábes.",
          "Báistte smávva vuoruin alla lieggas dassážii go biergu lea ollásit basson.",
          "Guossut láibbis dahje láhtis saláhtain."
        ]
      },
      "variants": [
        "Döner láppis-, gusa- dahje vuoncábiergguin; dürüm rullejuvvon duolba láibbis."
      ],
      "serving": [
        "Guossut lávkkiin, tomáhtaiguin ja háliiduvvon sovssain."
      ],
      "commonMistakes": [
        "Ale deavdde bánnu menddo ollu iige geavat vuššakeahtes marináda sovssan."
      ]
    }
  },
  "kofte": {
    "summary": "Durki biergobollat dahje biergogáhkut, dávjá grillen.",
    "body": {
      "overview": "Biergodeahki hábmejuvvo lávkkiin ja máisttaiguin; ávdnasat molsašuddet guovllu mielde.",
      "history": "Durkkis leat máŋga báikkálaš köfte-árbevieru, earret eará Tekirdağas ja Burduris.",
      "flavor": "Njálggis, basson ja hádját.",
      "technique": "Hábme ovttasturrosaš gáhkuid ja báistte ollásit gárvásin.",
      "essentials": [
        "500 g biergodáiggi",
        "1 unna lávki",
        "2 ss láibeborcagat"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 min",
        "ingredients": [
          "500 g biergodáiggi",
          "1 unna lávki",
          "2 ss láibeborcagat",
          "persilla",
          "spisskummen",
          "bihppor",
          "sálti"
        ],
        "steps": [
          "Riibbo lávkki ja seagut biergguin ja máisttaiguin.",
          "Hábme smávva duolba biergogáhkuid.",
          "Divtte vuoigŋat galbmasin 20 minuhta.",
          "Grille dahje báistte bánnus dassážii go leat ollásit basson."
        ]
      },
      "variants": [
        "Şiş köfte spiddas ja İzmir köfte tomáhtasovssain."
      ],
      "serving": [
        "Guossut saláhtain, láibbiin dahje piyazain."
      ],
      "commonMistakes": [
        "Ale báistte nu alla lieggas ahte olggobealli buollá ovdal go guovddáš lea gárvvis."
      ]
    }
  },
  "baba-ganoush": {
    "summary": "Auberginesovsa suovvamáhcuin, sitrovnnain ja dávjá tahiniin.",
    "body": {
      "overview": "Aubergine grillejuvvo dahje bassojuvvo ommanis dipmán ja seaguhuvvo máisttaiguin.",
      "history": "Borramuš gullá Levanta mezeárbevieruide; namat ja ávdnasat molsašuddet báikki mielde.",
      "flavor": "Suovvamáhcu, suvrra ja dipma.",
      "technique": "Divtte čázi golgat eret basson aubergines ovdal mollema.",
      "essentials": [
        "2 stuorra aubergine",
        "2 ss tahini",
        "1 sitrovdna"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 50 min",
        "ingredients": [
          "2 stuorra aubergine",
          "2 ss tahini",
          "1 sitrovdna",
          "1 vilgeslávkeban",
          "oliivaolju",
          "sálti"
        ],
        "steps": [
          "Ráhkat smávva ráiggiid aubergineide ja báistte 230 °C temperatuvrras dassážii go leat ollásit dipmat.",
          "Galmmet veahá, juoge ja váldde siskkobeali eret.",
          "Divtte liigečázi golgat eret.",
          "Molle tahiniin, sitrovnnain, vilgeslávkkiin ja sálttiin; lasit oljju ala."
        ]
      },
      "variants": [
        "Tahiniin ráhkaduvvon mállet gohčoduvvojit maiddái mutabbal namain muhtun Levanta guovlluin."
      ],
      "serving": [
        "Guossut pitaláibbiin ja eará smávvabiepmuin."
      ],
      "commonMistakes": [
        "Ale geavat aubergine mii lea ain nana siste."
      ]
    }
  },
  "tabbouleh": {
    "summary": "Levanta urtasaláhta persillain, tomáhtaiguin, bulgurin ja sitrovnnain.",
    "body": {
      "overview": "Smávvát čuhppojuvvon urtat seaguhuvvojit veahá bulgurin ja álkes sitrovnna- ja oljusovssain.",
      "history": "Tabbouleh lea erenoamáš dovddus Libanona ja Syria biebmokultuvrras ja guossuhuvvo dávjá mezein.",
      "flavor": "Varas, suvrra ja urtamáhcu.",
      "technique": "Goikat urtaid bures ja čuohpa smávvát bassilis niibbiin.",
      "essentials": [
        "2 stuorra persillačuohppa",
        "1 unna myntečuohppa",
        "3 tomáhta"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 25 min",
        "ingredients": [
          "2 stuorra persillačuohppa",
          "1 unna myntečuohppa",
          "3 tomáhta",
          "50 g smávva bulgur",
          "2 giđđalávkki",
          "1–2 sitrovnna",
          "3 ss oliivaolju",
          "sálti"
        ],
        "steps": [
          "Ráhkat bulgura páhka bagadusa mielde ja divtte čázi golgat eret.",
          "Basa ja goikat urtaid; čuohpa smávvát.",
          "Čuohpa tomáhtaid ja giđđalávkki smávvát.",
          "Seagut buot sitrovnnalihtiin, oliivaoljuin ja sálttiin."
        ]
      },
      "variants": [
        "Bulgura ja urtaid mearri molsašuddá; persilla lea váldoávnnas máŋgga Levanta málle mielde."
      ],
      "serving": [
        "Guossut galbmasin mezein dahje grillabiepmu lusa."
      ],
      "commonMistakes": [
        "Ale geavat menddo olu bulgura jus háliidat urtamáhkkasaš saláhta."
      ]
    }
  },
  "boeuf-bourguignon": {
    "summary": "Frankriikka gusabiergoruitu rukses viinnain, guoppariiguin ja lávkkiin.",
    "body": {
      "overview": "Biergu vuššojuvvo hiljit hádját sovssas.",
      "history": "Borramuš čatnasa Bourgogne biebmo- ja viidnaárbevierrui.",
      "flavor": "Nana, suohkat ja hádját.",
      "technique": "Báistte bierggu moatti vuorus ja vuošša hiljit dassážii go lea dipma.",
      "essentials": [
        "800 g gusabiergu ruitobiebmui",
        "100 g bacon",
        "2 rušppi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 3 diimmu",
        "ingredients": [
          "800 g gusabiergu ruitobiebmui",
          "100 g bacon",
          "2 rušppi",
          "1 lávki",
          "400 ml rukses viidna",
          "250 ml liemi",
          "200 g guopparat",
          "timian",
          "jáffut",
          "vuodja"
        ],
        "steps": [
          "Báistte bierggu ja bacon ruškadin.",
          "Báistte lávkki ja rušppi, lasit veahá jáfuid, viinna, liema ja timian.",
          "Vuošša hiljit gokčasa vuolde dassážii go biergu lea dipma, sullii guokte gitta golbma diimmu.",
          "Báistte guoppariid sierra ja seagut mielde ovdal guossuheami."
        ]
      },
      "variants": [
        "Muhtun mállet geavahit smávva lávkkiid ja marinerejit bierggu viinnas ija badjel."
      ],
      "serving": [
        "Guossut mollon buđehiiguin dahje láibbiin."
      ],
      "commonMistakes": [
        "Ale vuošša menddo garrasit."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
