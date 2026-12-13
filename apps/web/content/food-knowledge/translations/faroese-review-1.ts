import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Unreviewed Faroese working drafts, not used by the public locale resolvers.
export const faroeseArticleReview1 = {
  "sambar": {
    "summary": "Suðurindiskur grýturættur við linsum, grønmeti, tamarindi og kryddi.",
    "body": {
      "overview": "Toor dal ger rættin fyldigan, meðan tamarind gevur súrleika.",
      "history": "Sambar er vanligt afturvið rísi, idli og dosa í suðurindiskari matgerð.",
      "flavor": "Súrligt, kryddað og fyldigt.",
      "technique": "Kóka linsurnar moyrar, áðrenn tamarind verður latið í, og steik kryddið fyri seg.",
      "essentials": [
        "200 g toor dal",
        "300 g grønmeti",
        "1 ss tamarindpasta"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "200 g toor dal",
          "300 g grønmeti",
          "1 ss tamarindpasta",
          "2 tsk sambar masala",
          "1 tsk sinnopskorn",
          "karribløð",
          "olja og salt"
        ],
        "steps": [
          "Kóka linsurnar moyrar í vatni.",
          "Kóka grønmetið við kryddi og tamarindi.",
          "Blanda linsurnar í og smakka til.",
          "Steik sinnopskorn og karribløð í olju og stoyt omaná."
        ]
      },
      "variants": [
        "Udupi-sambar og sløg við kokosi."
      ],
      "serving": [
        "Borðreið við rísi, dosa ella idli."
      ],
      "commonMistakes": [
        "Lat ikki tamarind í, fyrr enn linsurnar eru moyrar."
      ]
    }
  },
  "idli": {
    "summary": "Bleytar, dampkókaðar rískøkur úr fermenteraðum rísi og urad dal.",
    "body": {
      "overview": "Fermenterað deiggj verður dampkókað í smáum formum uttan steikiskorpu.",
      "history": "Idli er ein vanligur morgunmatarrættur í Suðurindia.",
      "flavor": "Lítið súrligt og luftigt.",
      "technique": "Lat deiggið fermentera, áðrenn tað verður dampkókað.",
      "essentials": [
        "300 g idlirísi",
        "100 g urad dal",
        "vatn"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min + blotlegging og fermentering",
        "ingredients": [
          "300 g idlirísi",
          "100 g urad dal",
          "vatn",
          "salt"
        ],
        "steps": [
          "Legg rís og dal á blot hvør sær í fýra tímar.",
          "Mala hvønn part við vatni og blanda saman.",
          "Lat fermentera, til deiggið er luftigt.",
          "Dampkóka í smurdum formum í 10–15 minuttir."
        ]
      },
      "variants": [
        "Rava idli við semuljugríni."
      ],
      "serving": [
        "Borðreið heitt við sambar og kokoschutney."
      ],
      "commonMistakes": [
        "Fyll ikki dampformarnar ov nógv."
      ]
    }
  },
  "vada": {
    "summary": "Broysknir suðurindiskir friterðir bitar úr bjølgfruktum, ofta við holi í miðjuni.",
    "body": {
      "overview": "Medu vada verður gjørt úr malnum urad dal, meðan onnur sløg av vada verða gjørd úr øðrum bjølgfruktum.",
      "history": "Vada er vanligur løttur matur og morgunmatur í Suðurindia.",
      "flavor": "Broyskið uttan og bleytt og kryddað innan.",
      "technique": "Nýt so lítið vatn sum gjørligt, tá ið dal verður malið.",
      "essentials": [
        "250 g urad dal",
        "1 grøn chili",
        "ingifer"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min + blotlegging",
        "ingredients": [
          "250 g urad dal",
          "1 grøn chili",
          "ingifer",
          "karribløð",
          "salt",
          "olja til fritering"
        ],
        "steps": [
          "Legg dal á blot í fýra tímar og lat vatnið renna frá.",
          "Mala til tjúkt deiggj og blanda kryddið í.",
          "Forma smáar ringar við vátum hondum.",
          "Fritera nakrar í senn, til teir eru gullinbrúnir og gjøgnumstoktir."
        ]
      },
      "variants": [
        "Masala vada úr chana dal."
      ],
      "serving": [
        "Borðreið við chutney ella sambar."
      ],
      "commonMistakes": [
        "Ov vátt deiggj ger ringarnar torførar at forma."
      ]
    }
  },
  "naan": {
    "summary": "Bleytt, ovnbakað flatbreyð úr hveitimjøli.",
    "body": {
      "overview": "Deiggið verður latið ganga og bakað skjótt við nógvum hita.",
      "history": "Naan er partur av fleiri vestur-, mið- og suðurasiatiskum breyðsiðum.",
      "flavor": "Bleytt við stoktum, brúnum blettum.",
      "technique": "Ein sera heit panna kann líkja eftir einum parti av hitanum úr einum tandoor-ovni.",
      "essentials": [
        "400 g hveitimjøl",
        "150 g jogurt",
        "100 ml vatn"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min + gongd hjá deigginum",
        "ingredients": [
          "400 g hveitimjøl",
          "150 g jogurt",
          "100 ml vatn",
          "1 tsk turrger",
          "1 tsk salt",
          "smør"
        ],
        "steps": [
          "Elt mjøl, jogurt, vatn, ger og salt saman.",
          "Lat deiggið ganga, til tað er luftigt.",
          "Být í átta partar og rulla út.",
          "Steik á heitari pannu á báðum síðum og pensla við smøri."
        ]
      },
      "variants": [
        "Garlic naan við hvítleyki og butter naan við smøri."
      ],
      "serving": [
        "Borðreið heitt afturvið grýturættum."
      ],
      "commonMistakes": [
        "Forðast ov lítlan steikihita."
      ]
    }
  },
  "yakitori": {
    "summary": "Japansk grillspjót við høsnarunga.",
    "body": {
      "overview": "Smáir høsnarungabitar verða grillaðir á spjótum við salti ella tare-sós.",
      "history": "Yakitori er vanligt á japanskum izakaya og matstovum, ið serliga grilla.",
      "flavor": "Stokið, sevjumikið og salt ella søtligt.",
      "technique": "Sker bitarnar javnstórar og grilla, til teir eru gjøgnumstoktir.",
      "essentials": [
        "600 g beinleyst høsnarungalærskjøt",
        "várleykur",
        "3 ss sojasós"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "600 g beinleyst høsnarungalærskjøt",
          "várleykur",
          "3 ss sojasós",
          "3 ss mirin",
          "1 ss sukur"
        ],
        "steps": [
          "Kóka sojasós, mirin og sukur til eina sós, ið er eitt sindur sum siroppur.",
          "Set høsnarunga og várleyk á spjót.",
          "Grilla og vend javnan.",
          "Pensla við sós móti endanum og steik høsnarungan gjøgnum."
        ]
      },
      "variants": [
        "Shio við salti og tare við sós."
      ],
      "serving": [
        "Borðreið við sitrón ella shichimi."
      ],
      "commonMistakes": [
        "Pensla ikki lidnan mat við sós, ið hevur nortið við ráan høsnarunga."
      ]
    }
  },
  "green-curry": {
    "summary": "Teilendsk curry við grønum chilimauki og kokosmjólk.",
    "body": {
      "overview": "Grønt currymauk gevur anga av chili, sitrónagrasi og kryddurtum.",
      "history": "Kaeng khiao wan er eitt kent slag av teilendskari curry.",
      "flavor": "Kremut, angandi og sterkt.",
      "technique": "Steik currymaukið, áðrenn restin av kokosmjólkini verður latin í.",
      "essentials": [
        "400 ml kokosmjólk",
        "2 ss grønt currymauk",
        "400 g høsnarungi"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "400 ml kokosmjólk",
          "2 ss grønt currymauk",
          "400 g høsnarungi",
          "200 g aubergine",
          "fiskasós",
          "teilendskt basilikum"
        ],
        "steps": [
          "Steik currymaukið í eitt sindur av kokosmjólk.",
          "Lat restina av mjólkini og høsnarungan í.",
          "Lat smákóka við aubergine, til høsnarungin er gjøgnumstoktur.",
          "Smakka til við fiskasós og basilikum."
        ]
      },
      "variants": [
        "Sløg við tofu ella fiski."
      ],
      "serving": [
        "Borðreið við jasminrísi."
      ],
      "commonMistakes": [
        "Lat ikki basilikum kóka leingi."
      ]
    }
  },
  "udon": {
    "summary": "Tjúkkar japanskar hveitinudlur við seigari konsistensi.",
    "body": {
      "overview": "Udon verða borðreiddar í heitum soði, kaldar við dyppisós ella stoknar.",
      "history": "Udon hevur langar siðir í Japan, við økissløgum sum sanuki udon.",
      "flavor": "Mildur hveitismakkur, bleyt og seig konsistensur.",
      "technique": "Kóka nudlurnar fyri seg og skola tær eftir tørvi.",
      "essentials": [
        "400 g udon",
        "800 ml dashi",
        "2 ss sojasós"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 2–4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "400 g udon",
          "800 ml dashi",
          "2 ss sojasós",
          "2 ss mirin",
          "várleykur"
        ],
        "steps": [
          "Kóka nudlurnar eftir leiðbeiningini.",
          "Hita dashi við sojasós og mirin.",
          "Být nudlurnar í skálir og stoyt soðið omaná."
        ]
      },
      "variants": [
        "Kake udon og yaki udon."
      ],
      "serving": [
        "Borðreið við várleyki ella tempura."
      ],
      "commonMistakes": [
        "Lat ikki nudlurnar standa leingi í heitum soði."
      ]
    }
  },
  "dumplings": {
    "summary": "Smáir fyltir deiggjpakkar, kókaðir, dampkókaðir ella stoknir.",
    "body": {
      "overview": "Kinesiskir jiaozi hava ofta fyllu úr kjøti og grønmeti.",
      "history": "Jiaozi verða millum annað settir í samband við kinesiskt nýggjárshald.",
      "flavor": "Sevjumikil fylla og bleytt ella broyskið deiggj.",
      "technique": "Lat kantarnar væl aftur fyri kóking.",
      "essentials": [
        "24 dumpling-deiggjørk",
        "300 g malið svínakjøt",
        "150 g kinakál"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 2–4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "24 dumpling-deiggjørk",
          "300 g malið svínakjøt",
          "150 g kinakál",
          "ingifer",
          "sojasós"
        ],
        "steps": [
          "Sker kálið smátt og kroyst vatnið úr.",
          "Blanda við kjøti og kryddi.",
          "Fyll deiggjørkini og lat kantarnar tætt aftur.",
          "Kóka, til fyllan er gjøgnumkókað."
        ]
      },
      "variants": [
        "Shuijiao og guotie."
      ],
      "serving": [
        "Borðreið við svørtum ediki og sojasós."
      ],
      "commonMistakes": [
        "Fyll ikki deiggið ov nógv."
      ]
    }
  },
  "pad-kra-pao": {
    "summary": "Teilendskur wokrættur við heilagum basilikum, chili og hvítleyki.",
    "body": {
      "overview": "Malað kjøt verður skjótt stokið við angandi tilfari og sós.",
      "history": "Rætturin er vanligur í teilendskum gerandismati og gøtumati.",
      "flavor": "Sterkt, salt og við kryddurtasmakk.",
      "technique": "Nýt nógvan hita og lat basilikum í móti endanum.",
      "essentials": [
        "400 g malið kjøt",
        "4 hvítleyksgeirar",
        "chili eftir smakki"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 2–4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "400 g malið kjøt",
          "4 hvítleyksgeirar",
          "chili eftir smakki",
          "heilagt basilikum",
          "1 ss fiskasós",
          "1 ss ostrusós",
          "rís"
        ],
        "steps": [
          "Steik smátt skornan hvítleyk og chili skjótt.",
          "Lat kjøtið í og steik tað gjøgnum.",
          "Smakka til við sósunum.",
          "Blanda basilikum í beint fyri borðreiðslu."
        ]
      },
      "variants": [
        "Sløg við høsnarunga, svínakjøti ella tofu."
      ],
      "serving": [
        "Borðreið við rísi og gjarna stoknum eggi."
      ],
      "commonMistakes": [
        "Blanda ikki heilagt basilikum saman við vanligum søtum basilikum."
      ]
    }
  },
  "bun-cha": {
    "summary": "Vjetnamesiskt grillað svínakjøt við rísnudlum, kryddurtum og dyppisós.",
    "body": {
      "overview": "Grillað kjøt verður borðreitt við einari søt-súrligari blanding av fiskasós.",
      "history": "Bún chả verður serliga sett í samband við Hanoi.",
      "flavor": "Royktur smakkur, søt-súrligt og frískt.",
      "technique": "Grilla kjøtið í smáum skamtum.",
      "essentials": [
        "400 g svínakjøt",
        "200 g rísnudlur",
        "fiskasós"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 2–4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "400 g svínakjøt",
          "200 g rísnudlur",
          "fiskasós",
          "lime",
          "sukur",
          "hvítleykur",
          "feskar kryddurtir"
        ],
        "steps": [
          "Marinera kjøtið við fiskasós, hvítleyki og eitt sindur av sukri.",
          "Grilla, til kjøtið er gjøgnumstokið.",
          "Kóka nudlurnar.",
          "Blanda fiskasós, lime, vatn og sukur til dyppisós."
        ]
      },
      "variants": [
        "Kjøtbollar og flísar av svínakjøti kunnu borðreiðast saman."
      ],
      "serving": [
        "Borðreið nudlur, kryddurtir og kjøt við dyppisós."
      ],
      "commonMistakes": [
        "Nýt ikki ov sterkt blandaða fiskasós í dyppisósini."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
