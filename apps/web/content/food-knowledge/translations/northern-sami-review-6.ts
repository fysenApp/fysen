import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Northern Sami review drafts, not approved translations.
// Source: articles/additional-dishes.ts. Qualified native review of all wording, food terminology and safety instructions required.
// Loanwords and terms for steaming, fermentation, ingredients, and cuts of meat are provisional.
// Do not import into runtime until approved. Reference for further review: https://giellatekno.uit.no/dicts/smedicts.nob.html
export const northernSamiArticleReview6 = {
  "sambar": {
    "summary": "Mátta-India linsemális ruotnasiiguin, tamarindain ja máisttaiguin.",
    "body": {
      "overview": "Toor dal addá suohkadaga ja tamarind suvrra mágu.",
      "history": "Sambar lea dábálaš Mátta-India riissa, idli ja dosa lusa.",
      "flavor": "Suvrra, máisttalaš ja suohkat.",
      "technique": "Vuošša linssaid dipmán ovdal tamarinda lasiheami; báistte máisttaid sierra.",
      "essentials": [
        "200 g toor dal",
        "300 g ruotnasat",
        "1 ss tamarindpasta"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "200 g toor dal",
          "300 g ruotnasat",
          "1 ss tamarindpasta",
          "2 ts sambar masala",
          "1 ts sennepssiepmana",
          "karrilasttat",
          "olju ja sálti"
        ],
        "steps": [
          "Vuošša linssaid čázis dipmán.",
          "Vuošša ruotnasiid máisttaiguin ja tamarindain.",
          "Seagut linssaid mielde ja geahččal mágu.",
          "Báistte sennepssiepmanaid ja karrilasttaid oljjus ja njorre ala."
        ]
      },
      "variants": [
        "Udupi-sambar ja kokosain ráhkaduvvon mállet."
      ],
      "serving": [
        "Guossut riissain, dosain dahje idliin."
      ],
      "commonMistakes": [
        "Ale lasit tamarinda ovdal go linssat leat dipmat."
      ]
    }
  },
  "idli": {
    "summary": "Dipma bávkkanusain vuššon riisagáhkut fermenterejuvvon riissas ja urad dalas.",
    "body": {
      "overview": "Fermenterejuvvon seaguhus vuššojuvvo bávkkanusain smávva hámiin, almmá basson ravdda haga.",
      "history": "Idli lea dábálaš Mátta-India iđitbiebmu.",
      "flavor": "Veahá suvrra ja áibbas.",
      "technique": "Divtte seaguhusa fermenteret ovdal bávkkanusain vuššama.",
      "essentials": [
        "300 g idliriisa",
        "100 g urad dal",
        "čáhci"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min + njuoskkadeapmi ja fermenteren",
        "ingredients": [
          "300 g idliriisa",
          "100 g urad dal",
          "čáhci",
          "sálti"
        ],
        "steps": [
          "Njuoskat riissa ja dal sierra njeallje diimmu.",
          "Molle goappašiid sierra čáziin ja seagut oktii.",
          "Divtte fermenteret dassážii go seaguhus lea áibbas.",
          "Vuošša bávkkanusain oljjuin voiddasuvvon hámiin 10–15 minuhta."
        ]
      },
      "variants": [
        "Rava idli semulegrynain."
      ],
      "serving": [
        "Guossut lieggasin sambarin ja kokoschutneyin."
      ],
      "commonMistakes": [
        "Ale deavdde hámiid menddo ollu."
      ]
    }
  },
  "vada": {
    "summary": "Mátta-India oljjus basson garas gáhkut bønnerain, dávjá ráiggiin guovddážis.",
    "body": {
      "overview": "Medu vada ráhkaduvvo mollon urad dalas; eará mállet geavahit eará bønneriid.",
      "history": "Vada lea dábálaš gaskabiebmu ja iđitbiebmu Mátta-Indias.",
      "flavor": "Garas olggobealde ja dipma, máisttalaš siskkobealde.",
      "technique": "Geavat nu unnán čázi go vejolaš dal mollema áigge.",
      "essentials": [
        "250 g urad dal",
        "1 ruoná chili",
        "ingefær"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min + njuoskkadeapmi",
        "ingredients": [
          "250 g urad dal",
          "1 ruoná chili",
          "ingefær",
          "karrilasttat",
          "sálti",
          "olju bassimii"
        ],
        "steps": [
          "Njuoskat dal njeallje diimmu ja divtte čázi golgat eret.",
          "Molle suohkat seaguhussan ja lasit máisttaid.",
          "Hábme smávva rieggáid njuoska gieđaiguin.",
          "Báistte oljjus moatti vuorus dassážii go leat fiskesruškadat ja ollásit basson."
        ]
      },
      "variants": [
        "Masala vada chana dalas."
      ],
      "serving": [
        "Guossut chutneyin dahje sambarin."
      ],
      "commonMistakes": [
        "Menddo njuoska seaguhus lea váttis hábmet."
      ]
    }
  },
  "yakitori": {
    "summary": "Japána grillen vuoncábiergobihtát spiddas.",
    "body": {
      "overview": "Smávva vuoncábiergobihtát grillejuvvojit sálttiin dahje tare-sovssain.",
      "history": "Yakitori lea dábálaš Japána izakayain ja grillarestoráŋŋain.",
      "flavor": "Basson, njálggis ja sálttis dahje njálgga máhcu.",
      "technique": "Čuohpa ovttasturrosaš bihtáid ja grille dassážii go biergu lea ollásit basson.",
      "essentials": [
        "600 g vuoncáčibbi filehta",
        "giđđalávki",
        "3 ss sojasovsa"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "600 g vuoncáčibbi filehta (kyllinglårfilet)",
          "giđđalávki",
          "3 ss sojasovsa",
          "3 ss mirin",
          "1 ss sohkar"
        ],
        "steps": [
          "Vuošša sojasovssa, mirin ja sohkára veahá suohkat sovssan.",
          "Bija vuoncábierggu ja giđđalávkki spiddiide.",
          "Grille ja jorgal dávjá.",
          "Voiddas sovssain loahpas ja báistte vuoncábierggu ollásit gárvásin."
        ]
      },
      "variants": [
        "Shio sálttiin ja tare sovssain."
      ],
      "serving": [
        "Guossut sitrovnnain dahje shichimiin."
      ],
      "commonMistakes": [
        "Ale voiddas gárves biepmu sovssain mii lea leamaš oktavuođas vuššakeahtes vuoncábiergguin."
      ]
    }
  },
  "green-curry": {
    "summary": "Thailand ruoná curry ruoná chilipastain ja kokosmielkkiin.",
    "body": {
      "overview": "Ruoná currypasta addá chili, sitrovnnarássi ja urtaid hája.",
      "history": "Kaeng khiao wan lea dovddus Thailand currymálle.",
      "flavor": "Dipma, hádját ja garra.",
      "technique": "Báistte currypasta ovdal báhcán kokosmielkki lasiheami.",
      "essentials": [
        "400 ml kokosmielki",
        "2 ss ruoná currypasta",
        "400 g vuoncábiergu"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "400 ml kokosmielki",
          "2 ss ruoná currypasta",
          "400 g vuoncábiergu",
          "200 g aubergine",
          "guollesovsa",
          "thaibasilika"
        ],
        "steps": [
          "Báistte currypasta veahá kokosmielkkis.",
          "Lasit báhcán kokosmielkki ja vuoncábierggu.",
          "Vuošša hiljit aubergine mielde dassážii go vuoncábiergu lea ollásit vuššon.",
          "Geahččal mágu guollesovssain ja basilikain."
        ]
      },
      "variants": [
        "Tofuin dahje guoliin ráhkaduvvon mállet."
      ],
      "serving": [
        "Guossut jasminriissain."
      ],
      "commonMistakes": [
        "Ale vuošša basilika guhkit."
      ]
    }
  },
  "udon": {
    "summary": "Japána assás nisojáffonudelat mat leat dipmat ja njuovžilat.",
    "body": {
      "overview": "Udon guossuhuvvo liegga liemis, galbmasin sovssain dahje basson.",
      "history": "Udon lea dološ Japána biebmoárbevierru; sanuki udon lea okta guovllulaš málle.",
      "flavor": "Geahppes nisomáhcu, dipma ja njuovžilis.",
      "technique": "Vuošša nudeliid sierra ja basa dárbbu mielde.",
      "essentials": [
        "400 g udon",
        "800 ml dashi",
        "2 ss sojasovsa"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 2–4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "400 g udon",
          "800 ml dashi",
          "2 ss sojasovsa",
          "2 ss mirin",
          "giđđalávki"
        ],
        "steps": [
          "Vuošša nudeliid bagadusa mielde.",
          "Ligge dashi sojasovssain ja mirinin.",
          "Juoge nudeliid lihtiide ja njorre liema ala."
        ]
      },
      "variants": [
        "Kake udon ja yaki udon."
      ],
      "serving": [
        "Guossut giđđalávkkiin dahje tempurain."
      ],
      "commonMistakes": [
        "Ale divtte nudeliid guhkit leat liegga liemis."
      ]
    }
  },
  "dumplings": {
    "summary": "Smávva deavdojuvvon dáiggebihtát, čázis dahje bávkkanusain vuššon dahje basson.",
    "body": {
      "overview": "Kiinna jiaozi deavdda lea dávjá biergu ja ruotnasat.",
      "history": "Jiaozi čatnasa earret eará Kiinna ođđajagimárkanii.",
      "flavor": "Njálggis deavdda ja dipma dahje garas dáigi.",
      "technique": "Gidde ravddaid bures ovdal vuššama.",
      "essentials": [
        "24 dumpling-dáiggeláhki",
        "300 g svinabiergodáiggi",
        "150 g kiinnákála"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 2–4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "24 dumpling-dáiggeláhki",
          "300 g svinabiergodáiggi",
          "150 g kiinnákála (kinakål)",
          "ingefær",
          "sojasovsa"
        ],
        "steps": [
          "Čuohpa kiinnákála smávvát ja deaddil čázi eret.",
          "Seagut biergguin ja máisttaiguin.",
          "Deavdde dáiggeláhkiid ja gidde ravddaid.",
          "Vuošša dassážii go deavdda lea ollásit vuššon."
        ]
      },
      "variants": [
        "Shuijiao ja guotie."
      ],
      "serving": [
        "Guossut čáhppes eddihiin ja sojasovssain."
      ],
      "commonMistakes": [
        "Ale bija menddo olu deavdda."
      ]
    }
  },
  "pad-kra-pao": {
    "summary": "Thailand wokborramuš tulsi-basilikain (Ocimum tenuiflorum), chiliin ja vilgeslávkkiin.",
    "body": {
      "overview": "Čuhppojuvvon biergu bassojuvvo jođánit máisttaiguin ja sovssain.",
      "history": "Borramuš lea dábálaš Thailand árgabiepmus ja gáhtabiepmus.",
      "flavor": "Garra, sálttis ja urtaid máhcu.",
      "technique": "Geavat alla liegga ja lasit tulsi-basilika loahpas.",
      "essentials": [
        "400 g biergodáiggi",
        "4 vilgeslávkbana",
        "chili mágu mielde"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 2–4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "400 g biergodáiggi",
          "4 vilgeslávkbana",
          "chili mágu mielde",
          "Tulsi-basilika (hellig basilikum, Ocimum tenuiflorum)",
          "1 ss guollesovsa",
          "1 ss østerssovsa",
          "riisa"
        ],
        "steps": [
          "Báistte smávvát čuhppojuvvon vilgeslávkki ja chili jođánit.",
          "Lasit bierggu ja báistte ollásit gárvásin.",
          "Geahččal mágu sovssaiguin.",
          "Seagut tulsi-basilika mielde ovdal guossuheami."
        ]
      },
      "variants": [
        "Vuoncábiergguin, svinabiergguin dahje tofuin."
      ],
      "serving": [
        "Guossut riissain ja vejolaččat basson moniin."
      ],
      "commonMistakes": [
        "Holy basilika ii leat seamma go dábálaš njálggis basilika."
      ]
    }
  },
  "bun-cha": {
    "summary": "Vietnam grillen svinabiergu riisanudeliiguin, urtaiguin ja sovssain.",
    "body": {
      "overview": "Grillen biergu guossuhuvvo njálggis ja suvrra guollesovssain.",
      "history": "Bún chả čatnasa erenoamážit Hanoi gávpogii.",
      "flavor": "Suovvamáhcu, njálggis, suvrra ja varas.",
      "technique": "Grille bierggu smávva vuoruin.",
      "essentials": [
        "400 g svinabiergu",
        "200 g riisanudelat",
        "guollesovsa"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 2–4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "400 g svinabiergu",
          "200 g riisanudelat",
          "guollesovsa",
          "lime",
          "sohkar",
          "vilgeslávki",
          "varas urtat"
        ],
        "steps": [
          "Marinere bierggu guollesovssain, vilgeslávkkiin ja veahá sohkáriin.",
          "Grille dassážii go biergu lea ollásit basson.",
          "Vuošša nudeliid.",
          "Seagut guollesovssa, lime, čázi ja sohkára sovssan."
        ]
      },
      "variants": [
        "Biergobollat ja svinabiergoláhkit sáhttet guossuhuvvot oktan."
      ],
      "serving": [
        "Guossut nudeliid, urtaid ja bierggu sovssain."
      ],
      "commonMistakes": [
        "Ale geavat menddo nana guollesovssa."
      ]
    }
  },
  "vietnamese-spring-rolls": {
    "summary": "Varas Vietnam riisabáhpára rullat.",
    "body": {
      "overview": "Gỏi cuốn deavdojuvvo dávjá riisanudeliiguin, rekerain, urtaiguin ja saláhtain.",
      "history": "Varas riisabáhpárrullat leat dovddus oassi Vietnam biebmokultuvrras.",
      "flavor": "Varas ja dipma, garas ruotnasiiguin.",
      "technique": "Njuoskat riisabáhpára oanehaččat ja rulle gitta.",
      "essentials": [
        "12 riisabáhpárláhki",
        "200 g vuššon rekerat",
        "100 g riisanudelat"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 2–4 oasi",
        "time": "Sullii 30–45 min",
        "ingredients": [
          "12 riisabáhpárláhki",
          "200 g vuššon rekerat",
          "100 g riisanudelat",
          "saláhta",
          "mynte",
          "gurká"
        ],
        "steps": [
          "Vuošša ja galmmet nudeliid.",
          "Čuohpa ruotnasiid.",
          "Njuoskat ovtta riisabáhpárláhki hávális.",
          "Bija deavdda ala ja rulle oktii."
        ]
      },
      "variants": [
        "Tofu dahje vuššon svinabiergu sáhttá leat deavdan."
      ],
      "serving": [
        "Guossut peanøttsovssain dahje guollesovssain."
      ],
      "commonMistakes": [
        "Ale njuoskat riisabáhpára menddo guhkit."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
