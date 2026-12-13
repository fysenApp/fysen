import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Unreviewed Faroese working drafts, not used by the public locale resolvers.
export const faroeseArticleReview9 = {
  "lobio": {
    "summary": "Georgiskur bønurættur, ofta við leyki, koriander og kryddi.",
    "body": {
      "overview": "Kókaðar bønir verða partvíst mosaðar til tjúkkan grýturætt við angandi tilfari.",
      "history": "Bønir hava ein rótgrógvnan leiklut í georgiskari matgerð, og lobio finst bæði í heitum og køldum sløgum.",
      "flavor": "Jarðkent, við kryddurtasmakki og fyldigt.",
      "technique": "Nýt liðugt kókaðar bønir og goym eitt sindur av vætuni til at tillaga konsistensin.",
      "essentials": [
        "800 g kókaðar kidneybønir, ið vatnið er runnið frá",
        "1 leykur",
        "3 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 35 min",
        "ingredients": [
          "800 g kókaðar kidneybønir, ið vatnið er runnið frá",
          "1 leykur",
          "3 hvítleyksgeirar",
          "1 tsk malið koriander",
          "feskt koriander",
          "2 ss olja",
          "150 ml vatn",
          "vínedikur eftir smakki"
        ],
        "steps": [
          "Steik smátt hakkaðan leyk og hvítleyk í olju.",
          "Lat bønir, vatn og malið koriander í.",
          "Lat smákóka og mosa nakrar av bønunum móti grýtuvegginum.",
          "Smakka til við salti, ediki og feskum koriander."
        ]
      },
      "variants": [
        "Summi sløg hava valnøtir ella annað krydd. Køld bønusalat finnast eisini."
      ],
      "serving": [
        "Borðreið við maisbreyði ella øðrum breyði og súrgaðum grønmeti."
      ],
      "commonMistakes": [
        "Nýt ikki ókókaðar kidneybønir beinleiðis í grýtuni."
      ]
    }
  },
  "chakhokhbili": {
    "summary": "Georgiskur høsnarungagrýturættur við tomatum, leyki og feskum kryddurtum.",
    "body": {
      "overview": "Høsnarungi verður brúnaður og kókaður í tomatsós, sum at enda fær kryddurtir.",
      "history": "Chakhokhbili hoyrir til georgiska siðin við grýturættum.",
      "flavor": "Fruktkendur tomatsmakkur, sevjumikil høsnarungi og feskar kryddurtir.",
      "technique": "Brúna høsnarungan, áðrenn hann verður kókaður liðugur í sósini.",
      "essentials": [
        "800 g høsnarungalær",
        "3 leykir",
        "600 g tomatar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "800 g høsnarungalær",
          "3 leykir",
          "600 g tomatar",
          "3 hvítleyksgeirar",
          "feskt koriander",
          "basilikum",
          "chili eftir smakki",
          "olja"
        ],
        "steps": [
          "Brúna høsnarungan í grýtu.",
          "Steik leykin, til hann er bleytur, og lat hakkaðan tomat, hvítleyk og chili í.",
          "Legg høsnarungan aftur í og lat smákóka undir loki, til hann er gjøgnumstoktur og moyrur.",
          "Tak lokið av eftir tørvi fyri at kóka sósina inn og lat kryddurtirnar í móti endanum."
        ]
      },
      "variants": [
        "Nøgdin av chili og sløgini av kryddurtum eru ymisk."
      ],
      "serving": [
        "Borðreið við breyði ella rísi."
      ],
      "commonMistakes": [
        "Kóka ikki fesku kryddurtirnar óneyðuga leingi."
      ]
    }
  },
  "khorovats": {
    "summary": "Armenskur grillmatur, ofta kjøt á spjótum við grillaðum grønmeti.",
    "body": {
      "overview": "Kjøtið verður grillað við nógvum hita og ofta borðreitt við breyði, leyki og kryddurtum.",
      "history": "Khorovats er ein týðandi armenskur grillsiður við egnum matfestivalum.",
      "flavor": "Stokið, sevjumikið og angandi.",
      "technique": "Sker javnstór stykki og grilla við stýrdum hita, til tey eru liðug.",
      "essentials": [
        "700 g svínanakkakjøt í bitum",
        "2 leykir",
        "salt og pipar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min + marinering",
        "ingredients": [
          "700 g svínanakkakjøt í bitum",
          "2 leykir",
          "salt og pipar",
          "2 paprikur",
          "1 aubergina",
          "lavash"
        ],
        "steps": [
          "Blanda kjøtið við leykflísum og kryddi og lat marinera í kulda.",
          "Set kjøtið á spjót og grilla við miðal til nógvum hita.",
          "Kanna, at heil svínakjøtstykki náa í minsta lagi 63 °C og hvíla í minsta lagi tríggjar minuttir.",
          "Grilla grønmetið fyri seg og borðreið saman við lavash."
        ]
      },
      "variants": [
        "Neytakjøt, lambskjøt og grillað grønmeti verða eisini nýtt."
      ],
      "serving": [
        "Borðreið við lavash, leyki og feskum kryddurtum."
      ],
      "commonMistakes": [
        "Nýt ikki ráa marinadu á liðugt grillaðum kjøti."
      ]
    }
  },
  "dolma": {
    "summary": "Fylt vínberjabløð ella grønmeti. Her eitt armenskt íblást slag við kjøti og rísi.",
    "body": {
      "overview": "Vínberjabløð verða løgd um kryddaða fyllu og kókað varliga í grýtu.",
      "history": "Tolma er ein rótgrógvin armenskur matsiður. Skyldir dolma-rættir finnast í Kaukasus, Miðeystri og Miðjarðarhavslondunum.",
      "flavor": "Við kryddurtasmakki, fyldigt og eitt sindur súrligt.",
      "technique": "Skola saltað vínberjabløð væl og lat pláss vera fyri, at rísið kann hovna.",
      "essentials": [
        "30 vínberjabløð á glasi",
        "400 g malið kjøt",
        "80 g rís"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "30 vínberjabløð á glasi",
          "400 g malið kjøt",
          "80 g rís",
          "1 leykur",
          "persilla",
          "mynta",
          "400 ml soð",
          "sitrón"
        ],
        "steps": [
          "Skola vínberjabløðini og sker harðar stilkar burtur.",
          "Blanda malið kjøt við skolaðum rísi, smátt hakkaðum leyki og kryddurtum.",
          "Být eitt sindur av fyllu á hvørt blað og legg saman til smáar rullur.",
          "Legg rullurnar tætt í grýtuna, lat soð í og smákóka undir loki, til rísið er moyrt og kjøtfyllan gjøgnumstoktin (í minsta lagi 71 °C fyri malið neyta- ella svínakjøt)."
        ]
      },
      "variants": [
        "Vegetarsløg við rísi, bønum ella linsum finnast, millum annað armenskt pasuts tolma."
      ],
      "serving": [
        "Borðreið við jogurti og sitrón."
      ],
      "commonMistakes": [
        "Rulla ikki so tætt, at bløðini skrædna, tá ið rísið hovnar."
      ]
    }
  },
  "ghormeh-sabzi": {
    "summary": "Persiskur kryddurtagrýturættur við kjøti, bønum og turkaðum lime.",
    "body": {
      "overview": "Smátt hakkaðar kryddurtir verða stoknar og kókaðar við kjøti og bønum til fyldigan grýturætt.",
      "history": "Ghormeh sabzi er ein klassiskur iranskur khoresh, vanliga borðreiddur við rísi.",
      "flavor": "Við kryddurtasmakki, súrligt og fyldigt.",
      "technique": "Steik kryddurtirnar varliga og lat grýtuna smákóka, til kjøtið er moyrt.",
      "essentials": [
        "500 g lambskjøt til grýturætt",
        "300 g persilla, koriander og várleykur",
        "1 tsk turkað bukkehornkløver (fenugreek)"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2,5 tímar",
        "ingredients": [
          "500 g lambskjøt til grýturætt",
          "300 g persilla, koriander og várleykur",
          "1 tsk turkað bukkehornkløver (fenugreek)",
          "250 g kókaðar kidneybønir",
          "2 turkaðar lime",
          "1 leykur",
          "gurkemeia",
          "olja",
          "vatn"
        ],
        "steps": [
          "Brúna leyk og kjøt við gurkemeiu.",
          "Hakka kryddurtirnar smátt og steik tær fyri seg í olju.",
          "Lat kryddurtir, turkaðar lime við holum í og vatn í kjøtið. Lat smákóka, til kjøtið er moyrt.",
          "Lat kókaðar bønir í móti endanum og smakka til."
        ]
      },
      "variants": [
        "Neytakjøt kann nýtast í staðin fyri lambskjøt. Kryddurtablandingin er ymisk."
      ],
      "serving": [
        "Borðreið við basmatirísi."
      ],
      "commonMistakes": [
        "Lat ikki kryddurtirnar brenna og nýt ikki ov nógv bukkehornkløver (fenugreek)."
      ]
    }
  },
  "fesenjan": {
    "summary": "Persiskur grýturættur við malnum valnøtum og granateplamolassi.",
    "body": {
      "overview": "Høsnarungi verður kókaður í tjúkkari, myrkari nøtusós við fruktkendum súrleika.",
      "history": "Fesenjan er ein rótgrógvin iranskur khoresh og verður ofta settur í samband við veitslumáltíðir.",
      "flavor": "Søtt-súrligt, nøtakent og fyldigt.",
      "technique": "Mal valnøtirnar fínt og lat sósina smákóka, meðan tú rørir javnan.",
      "essentials": [
        "600 g høsnarungalær",
        "200 g valnøtir",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "600 g høsnarungalær",
          "200 g valnøtir",
          "1 leykur",
          "4 ss granateplamolass",
          "500 ml vatn",
          "gurkemeia",
          "salt",
          "olja"
        ],
        "steps": [
          "Mal valnøtirnar fínt.",
          "Brúna leyk og høsnarunga í eitt sindur av olju.",
          "Lat nøtir, vatn og granateplamolass í og smákóka varliga, til høsnarungin er gjøgnumstoktur og sósin tjúkk.",
          "Smakka til við meira granateplamolassi ella eitt sindur av sukri eftir tørvi."
        ]
      },
      "variants": [
        "Dunna ella kjøtbollar verða eisini nýtt. Søtleiki og súrleiki eru ymisk."
      ],
      "serving": [
        "Borðreið við persiskum rísi."
      ],
      "commonMistakes": [
        "Nýt ikki nógvan hita, so nøtusósin brennur."
      ]
    }
  },
  "chelo-kebab": {
    "summary": "Persisk máltíð við dampkókaðum rísi og grillaðum kebab.",
    "body": {
      "overview": "Chelo er rís, ið ofta verður dampkókað luftigt. Kebab kann vera av fleiri sløgum. Hesin heimavarianturin nýtir koobideh úr malnum kjøti.",
      "history": "Kebab við rísi er ein klassisk samanseting í iranskari matstovu- og matmentan.",
      "flavor": "Sevjumikið, stokið kjøt við mildum, angandi rísi.",
      "technique": "Kroyst vætuna úr rivnum leyki og forma kjøtið fast á breiðum spjótum ella til avlangar køkur.",
      "essentials": [
        "500 g malið lambs- ella neytakjøt",
        "1 leykur",
        "salt og pipar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "500 g malið lambs- ella neytakjøt",
          "1 leykur",
          "salt og pipar",
          "300 g basmatirís",
          "saffran eftir smakki",
          "smør",
          "4 tomatar",
          "sumak"
        ],
        "steps": [
          "Skola rísið, kóka tað, til tað næstan er moyrt, og dampkóka liðugt undir loki.",
          "Rív leykin, kroyst vætuna úr og blanda við kjøti og kryddi.",
          "Forma avlangar kebab og grilla ella steik, til miðjan er í minsta lagi 71 °C.",
          "Grilla tomatar fyri seg og borðreið við rísi, eitt sindur av smøri, saffrani og sumak."
        ]
      },
      "variants": [
        "Chelo kabab kann borðreiðast við millum annað koobideh ella barg úr heilum kjøtstykkjum."
      ],
      "serving": [
        "Borðreið við grillaðum tomati og sumak."
      ],
      "commonMistakes": [
        "Nýt ikki ov váta kjøtblanding."
      ]
    }
  },
  "kabuli-palaw": {
    "summary": "Afganskur rísrættur við moyrum kjøti, gularót og rosinum.",
    "body": {
      "overview": "Langkornað rís verður dampkókað við kryddaðum kjøtsoði og fær stoknar gularótastrimlar og rosinur omaná.",
      "history": "Kabuli palaw verður roknað sum ein afganskur tjóðarrættur og verður ofta borðreiddur á veitslum.",
      "flavor": "Angandi, fyldigt og eitt sindur søtt.",
      "technique": "Kóka kjøtið moyrt fyrst og lat rísið dampkóka liðugt uttan at verða til greyt.",
      "essentials": [
        "400 g basmatirís",
        "600 g lambskjøt",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2 tímar",
        "ingredients": [
          "400 g basmatirís",
          "600 g lambskjøt",
          "1 leykur",
          "2 gularøtur",
          "75 g rosinur",
          "kardamumma",
          "spískumman",
          "olja",
          "vatn",
          "salt"
        ],
        "steps": [
          "Brúna leyk og kjøt og lat smákóka við vatni og kryddi, til kjøtið er moyrt. Goym soðið.",
          "Steik gularótastrimlar og rosinur fyri seg í eitt sindur av olju.",
          "Skola og kóka rísið, til tað næstan er moyrt, stoyt vatnið av og legg rísið oman á kjøtið við eitt sindur av soðinum.",
          "Dampkóka liðugt undir tøttum loki við lítlum hita. Borðreið við gularót og rosinum omaná."
        ]
      },
      "variants": [
        "Neytakjøt kann koma í staðin fyri lambskjøt. Nøtir kunnu nýtast sum omanátilfar."
      ],
      "serving": [
        "Borðreið á stórum fati."
      ],
      "commonMistakes": [
        "Lat ikki meira soð í, enn rísið krevur fyri at dampkóka liðugt."
      ]
    }
  },
  "ashak": {
    "summary": "Afganskir kókaðir deiggjpakkar fyltir við porru ella gandana.",
    "body": {
      "overview": "Tunnu deiggjpakkarnir verða ofta borðreiddir við hvítleyksjogurti og kryddaðari sós úr kjøti ella linsum.",
      "history": "Ashak er ein kendur afganskur rættur, ið eisini verður borðreiddur í stórum veitslum.",
      "flavor": "Bleytt, við kryddurtasmakki og súrleika frá jogurti.",
      "technique": "Vaska porruna væl og lat deiggjpakkarnar væl aftur.",
      "essentials": [
        "300 g hveitimjøl",
        "150 ml vatn",
        "300 g porra"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "300 g hveitimjøl",
          "150 ml vatn",
          "300 g porra",
          "1 ss olja",
          "150 g turrar reyðar linsur",
          "1 leykur",
          "200 g hakkaðir tomatar",
          "200 g jogurt",
          "hvítleykur",
          "spískumman"
        ],
        "steps": [
          "Elt mjøl og vatn við eitt sindur av salti til slætt deiggj og lat hvíla.",
          "Vaska og sker porruna fínt og blanda við eitt sindur av olju og salti.",
          "Rulla deiggið tunt, sker rundar bitar, fyll við porru og lat aftur.",
          "Kóka pakkarnar, til deiggið er moyrt. Kóka linsur við stoknum leyki, tomati og kryddi, til linsurnar eru gjøgnumkókaðar.",
          "Borðreið við hvítleyksjogurti og linsusós."
        ]
      },
      "variants": [
        "Kjøtsós er eisini vanlig. Gandana gevur annan smakk enn vanlig porra."
      ],
      "serving": [
        "Borðreið við eitt sindur av turkaðari myntu."
      ],
      "commonMistakes": [
        "Fyll ikki deiggjpakkarnar ov nógv og nýt ikki porru við sandi í."
      ]
    }
  },
  "bolani": {
    "summary": "Tunt afganskt flatbreyð við fyllu úr millum annað eplum, porru ella graskarri.",
    "body": {
      "overview": "Deiggið verður lagt um tunt lag av fyllu og stokið á pannu.",
      "history": "Bolani hoyrir til afganska siðin við breyði og smárættum.",
      "flavor": "Broyskið, gullinbrúnt uttan og bleyt, kryddað fylla.",
      "technique": "Rulla deiggið tunt og nýt kølda fyllu.",
      "essentials": [
        "350 g hveitimjøl",
        "180 ml vatn",
        "1 tsk salt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "6 breyð",
        "time": "uml. 60 min",
        "ingredients": [
          "350 g hveitimjøl",
          "180 ml vatn",
          "1 tsk salt",
          "400 g epli",
          "3 várleykir",
          "koriander",
          "chili eftir smakki",
          "olja"
        ],
        "steps": [
          "Elt mjøl, vatn og salt til smidligt deiggj og lat hvíla.",
          "Kóka eplini, mosa tey og blanda við smátt hakkaðum várleyki, koriander og chili. Køl.",
          "Být deiggið í seks partar, rulla út og být fyllu á annan helmingin. Legg saman og lat aftur.",
          "Steik á báðum síðum í eitt sindur av olju, til deiggið er gjøgnumstokið og gullinbrúnt."
        ]
      },
      "variants": [
        "Fylla við porru ella graskarri er eisini vanlig."
      ],
      "serving": [
        "Borðreið við hvítleyksjogurti ella grønari chutney."
      ],
      "commonMistakes": [
        "Legg ikki eitt tjúkt lag av fyllu á, ið ger breyðið torført at steikja."
      ]
    }
  },
  "mac-and-cheese": {
    "summary": "Makaroni við kremutari ostasós, ofta gratinerað.",
    "body": {
      "overview": "Kókað makaroni verður blandað við sós úr mjólk og osti. Ovnslagið fær gullinbrúna yvirflatu.",
      "history": "Rætturin er rótgrógvin amerikanskur gerandis- og veitslumatur, millum annað í matgerðini í suðurstatunum.",
      "flavor": "Kremut, salt og fyldigt við mildum nøtasmakki frá osti.",
      "technique": "Lat ostin bráðna í heitari sós uttan harða kóking.",
      "essentials": [
        "300 g makaroni",
        "40 g smør",
        "40 g hveitimjøl"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min",
        "ingredients": [
          "300 g makaroni",
          "40 g smør",
          "40 g hveitimjøl",
          "500 ml mjólk",
          "250 g cheddar",
          "salt",
          "pipar"
        ],
        "steps": [
          "Kóka makaroni eitt sindur styttri enn leiðbeiningin á pakkanum sigur.",
          "Bræð smør, rør mjøl í og lat mjólkina í so við og við. Lat sósina smákóka, til hon er tjúkk.",
          "Tak grýtuna av hitanum og rør meginpartin av ostinum í. Blanda við makaroni.",
          "Být í form, legg restina av ostinum omaná og gratinera við 200 °C, til yvirflatan er gullinbrún."
        ]
      },
      "variants": [
        "Grýtuvarianturin verður borðreiddur uttan gratinering. Breyðmolar kunnu geva broyskna yvirflatu."
      ],
      "serving": [
        "Borðreið sum høvuðsrætt ella afturvið grillmati."
      ],
      "commonMistakes": [
        "Kóka ikki ostasósina harðliga, eftir at osturin er latin í."
      ]
    }
  },
  "buffalo-wings": {
    "summary": "Broysknir høsnarungaveingir vendir í sterkari, súrligari sós.",
    "body": {
      "overview": "Veingirnir verða stoknir ella friterðir og vendir í sós úr sterkari chilisós og smøri.",
      "history": "Kendi Buffalo-stílurin verður settur í samband við Anchor Bar í 1960-árunum, men siðurin við høsnarungaveingjum í býnum er eldri, og ósemja er um upprunan.",
      "flavor": "Sterkt, súrligt og við smørsmakki og broysknari yvirflatu.",
      "technique": "Turka veingirnar fyri steiking og vend teimum í sósini beint við borðreiðslu.",
      "essentials": [
        "1 kg høsnarungaveingir",
        "1 ss olja",
        "salt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 50 min",
        "ingredients": [
          "1 kg høsnarungaveingir",
          "1 ss olja",
          "salt",
          "80 ml sterk chilisós við ediki",
          "40 g smør",
          "sellarístilkar",
          "dypp úr blámuosti"
        ],
        "steps": [
          "Turka veingirnar, vend við olju og salti og být á rist yvir bakiplátu.",
          "Steik við 220 °C, til teir eru broysknir og gjøgnumstoktir, í minsta lagi 74 °C í tjúkkasta kjøtpartinum uttan at nerta við beinið.",
          "Bræð smørið og blanda við chilisósini.",
          "Vend veingjunum í sósini og borðreið beinanvegin."
        ]
      },
      "variants": [
        "Heimavarianturin verður stoktur í ovni. Klassiskir Buffalo wings verða ofta friterðir."
      ],
      "serving": [
        "Borðreið við sellaríi og dyppi úr blámuosti."
      ],
      "commonMistakes": [
        "Lat ikki veingirnar liggja leingi í sósini, um teir skulu halda sær broysknir."
      ]
    }
  },
  "pulled-pork": {
    "summary": "Svínakjøt stokið leingi, ið kann dragast sundur í sevjumiklar trevjar.",
    "body": {
      "overview": "Svínabógvur ella nakkakjøt verður stokið spakuliga, til bindivevnaðurin er moyrur.",
      "history": "Pulled pork er ein kendur partur av amerikanskari barbecue-mentan við ymiskum økissósum og matgerðarháttum.",
      "flavor": "Fyldigt, moyrt og kryddað, við royksmakki við siðbundnari royking.",
      "technique": "Nýt kjøtstykki við bindivevnaði og feitti og lat kjøtið verða so moyrt, at tað kann rívast sundur.",
      "essentials": [
        "1 kg svínabógvur ella svínanakkakjøt",
        "2 tsk paprikapulvur",
        "1 tsk pipar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 5–6 tímar",
        "ingredients": [
          "1 kg svínabógvur ella svínanakkakjøt",
          "2 tsk paprikapulvur",
          "1 tsk pipar",
          "1 tsk hvítleykspulvur",
          "salt",
          "1 dl súreplasaft",
          "2 ss súreplasedikur",
          "barbecuesós eftir smakki"
        ],
        "steps": [
          "Gníggj kryddið á kjøtið.",
          "Legg í eldfasta grýtu við súreplasaft og ediki, legg lok á og steik við 150 °C.",
          "Steik, til kjøtið lætt kann dragast sundur, ofta 4–6 tímar eftir stødd.",
          "Lat hvíla, rív sundur við gaflum og blanda við eitt sindur av steikisoði og sós eftir ynski."
        ]
      },
      "variants": [
        "Sósir við ediki og tomati geva ymiskan smakk. Ovnslagið líkist moyrleikanum, ikki roykingini."
      ],
      "serving": [
        "Borðreið í breyði við kálsalati ella á tallerki."
      ],
      "commonMistakes": [
        "Enda ikki steikingina bert tí, at kjøtið hevur rokkið tryggum minstahita. Tað skal eisini verða moyrt."
      ]
    }
  },
  "jambalaya": {
    "summary": "Kryddaður rísrættur við kjøti, grønmeti og møguliga sjómati.",
    "body": {
      "overview": "Rís verður kókað í somu grýtu sum angandi tilfar, soð og annað tilfar.",
      "history": "Jambalaya er ein týðandi Louisiana-rættur við bæði cajun- og kreolskum sløgum.",
      "flavor": "Fyldigt, kryddað og angandi.",
      "technique": "Tillaga soðnøgdina til rísið og lat rækjur í seint í kókingini.",
      "essentials": [
        "300 g langkornað rís",
        "300 g beinleyst høsnarungalærskjøt",
        "150 g andouille ella onnur roykt pylsa"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 50 min",
        "ingredients": [
          "300 g langkornað rís",
          "300 g beinleyst høsnarungalærskjøt",
          "150 g andouille ella onnur roykt pylsa",
          "1 leykur",
          "1 paprika",
          "2 sellarístilkar",
          "2 hvítleyksgeirar",
          "400 g tomatar",
          "600 ml soð, umleið",
          "cajunkrydd"
        ],
        "steps": [
          "Brúna høsnarunga og pylsu í stórari grýtu.",
          "Steik leyk, papriku, sellarí og hvítleyk.",
          "Lat tomat, rís, soð og krydd í og lat smákóka undir loki.",
          "Kóka, til rísið er moyrt og høsnarungin er í minsta lagi 74 °C. Tillaga soðnøgdina eftir tørvi."
        ]
      },
      "variants": [
        "Kreolsk sløg nýta ofta tomat, meðan nógv cajunsløg ikki gera tað."
      ],
      "serving": [
        "Borðreið á djúpum tallerkum við várleyki."
      ],
      "commonMistakes": [
        "Lat ikki so nógv soð í, at rísið verður til greyt."
      ]
    }
  },
  "gumbo": {
    "summary": "Fyldigur Louisiana-grýturættur ella súpan, ofta við myrkari javning, kjøti ella sjómati.",
    "body": {
      "overview": "Soðið verður gjørt við angandi grønmeti og javning. Rætturin verður ofta borðreiddur við rísi afturvið.",
      "history": "Gumbo endurspeglar fleiri matsiðir í Louisiana og er almenni rætturin hjá statinum.",
      "flavor": "Djúpt, angandi og fyldigt við stoknum smakki frá javningini.",
      "technique": "Rør mjøl og olju javnan við stýrdum hita til litin, tú ynskir, uttan at brenna blandingina.",
      "essentials": [
        "60 ml olja við neutralum smakki",
        "60 g hveitimjøl",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "60 ml olja við neutralum smakki",
          "60 g hveitimjøl",
          "1 leykur",
          "1 paprika",
          "2 sellarístilkar",
          "2 hvítleyksgeirar",
          "600 g beinleyst høsnarungalærskjøt",
          "200 g roykt pylsa",
          "1,2 l soð",
          "timian",
          "kókað rís til borðreiðslu"
        ],
        "steps": [
          "Hita olju og mjøl í grýtu við tjúkkum botni. Rør varliga, til javningin er nøtabrún.",
          "Lat hakkaðan leyk, papriku og sellarí í og steik víðari.",
          "Lat soð í so við og við og lat kjøt, pylsu og krydd í.",
          "Lat smákóka, til høsnarungin er moyrur og gjøgnumstoktur, í minsta lagi 74 °C."
        ]
      },
      "variants": [
        "Gumbo við sjómati og sløg við okra ella filépulvuri hava annan smakk."
      ],
      "serving": [
        "Borðreið við kókaðum rísi og várleyki."
      ],
      "commonMistakes": [
        "Nýt ikki brenda javning. Byrja heldur av nýggjum."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
