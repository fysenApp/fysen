import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Unreviewed Faroese working drafts, not used by the public locale resolvers.
export const faroeseArticleReview7 = {
  "nasi-lemak": {
    "summary": "Rís kókað við kokosmjólk, borðreitt við sambal, eggjum, agurku, jarðnøtum og ofta turkaðum ansjósum.",
    "body": {
      "overview": "Kokosrísið er grundarlagið undir máltíðini. Afturviðmaturin gevur ymiskan smakk og konsistens.",
      "history": "Nasi lemak er ein serliga kendur malaysiskur rættur og vanligur morgunmatur.",
      "flavor": "Kremut, salt, sterkt og nøtakent.",
      "technique": "Tillaga vætuna til rísslagið og lat rísið hvíla undir loki.",
      "essentials": [
        "300 g rís",
        "200 ml kokosmjólk",
        "vatn eftir tørvi"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min",
        "ingredients": [
          "300 g rís",
          "200 ml kokosmjólk",
          "vatn eftir tørvi",
          "1 pandanblað, eftir ynski",
          "4 egg",
          "1 agurka",
          "60 g jarðnøtir",
          "50 g ikan bilis",
          "sambal"
        ],
        "steps": [
          "Skola rísið og kóka við kokosmjólk, vatni, salti og møguliga pandan.",
          "Kóka eggini, til tey eru føst.",
          "Rista jarðnøtir og steik turkaðar ansjósur, til tær eru broysknar.",
          "Borðreið kokosrísið við sambal, agurku, eggjum og afturviðmati."
        ]
      },
      "variants": [
        "Kann eisini borðreiðast við rendang ella stoknum høsnarunga."
      ],
      "serving": [
        "Legg afturviðmatin kring rísið."
      ],
      "commonMistakes": [
        "Lat ikki sambal doyva milda smakkin av kokosrísi."
      ]
    }
  },
  "laksa": {
    "summary": "Nudlusúpan við angandi soði, í summum sløgum við kokosmjólk.",
    "body": {
      "overview": "Laksa fevnir um fleiri súpusiðir. Henda heimauppskriftin er íblást av curry laksa.",
      "history": "Malaysia hevur fleiri eyðkend laksa-sløg, millum annað súra assam laksa og Sarawak laksa.",
      "flavor": "Curry laksa er fyldig, angandi og ofta sterk. Assam laksa hevur ein annan, súran fiskasmakk.",
      "technique": "Kóka soðið og ger nudlurnar til hvør sær fyri at fáa góða konsistens.",
      "essentials": [
        "300 g rísnudlur",
        "400 ml kokosmjólk",
        "600 ml soð"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min",
        "ingredients": [
          "300 g rísnudlur",
          "400 ml kokosmjólk",
          "600 ml soð",
          "2 ss laksa- ella currymauk",
          "250 g ráar, reinsaðar rækjur",
          "150 g tofu",
          "bønuspírar",
          "lime"
        ],
        "steps": [
          "Steik maukið í eitt sindur av olju.",
          "Lat soð og kokosmjólk í og lat smákóka.",
          "Lat tofu og rækjur í og kóka, til rækjurnar eru gjøgnumstoknar.",
          "Kóka nudlurnar fyri seg og borðreið við súpuni, spírum og lime."
        ]
      },
      "variants": [
        "Assam laksa, curry laksa og Sarawak laksa eru ymisk sløg, ikki somu uppskriftir."
      ],
      "serving": [
        "Borðreið við lime og kryddurtum."
      ],
      "commonMistakes": [
        "Rokna ikki við, at øll laksa-sløg hava kokosmjólk."
      ]
    }
  },
  "pork-adobo": {
    "summary": "Filippinskur kjøtrættur við ediki, hvítleyki, pipari og ofta sojasós.",
    "body": {
      "overview": "Svínakjøt verður kókað moyrt við lítlum hita í saltari og súrligari sós.",
      "history": "Adobo er ein filippinskur matgerðarsiður, ið eisini fevnir um fisk, høsnarunga og grønmeti.",
      "flavor": "Súrligt, salt og fyldigt.",
      "technique": "Lat kjøtið smákóka og smakka sósina til, eftir at hon er kókað inn.",
      "essentials": [
        "600 g svínanakkakjøt",
        "60 ml edikur",
        "50 ml sojasós"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "600 g svínanakkakjøt",
          "60 ml edikur",
          "50 ml sojasós",
          "5 hvítleyksgeirar",
          "2 leyberjabløð",
          "1 tsk heilur pipar",
          "200 ml vatn"
        ],
        "steps": [
          "Sker kjøtið í bitar og brúna tað lætt.",
          "Lat edik, sojasós, hvítleyk, leyberjabløð og vatn í.",
          "Lat smákóka undir loki, til kjøtið er moyrt.",
          "Tak lokið av og kóka sósina inn eftir smakki."
        ]
      },
      "variants": [
        "Adobong puti verður gjørt uttan sojasós. Adobo við høsnarunga er eisini vanligt."
      ],
      "serving": [
        "Borðreið við dampkókaðum rísi."
      ],
      "commonMistakes": [
        "Salta ikki sósina, fyrr enn hon er kókað inn."
      ]
    }
  },
  "sinigang": {
    "summary": "Filippinsk súrlig súpan við kjøti ella sjómati og grønmeti.",
    "body": {
      "overview": "Soðið fær eyðkendan frískan súrleika, ofta frá tamarindi.",
      "history": "Sinigang er ein filippinskur súpusiður við ymiskum proteintilfari og súrum rávørum.",
      "flavor": "Súrligt, frískt og fyldigt.",
      "technique": "Lat kjøtið verða moyrt, áðrenn grønmeti við stuttari kókitíð verður latið í.",
      "essentials": [
        "600 g svínariv í bitum",
        "1,5 l vatn",
        "2 tomatar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "600 g svínariv í bitum",
          "1,5 l vatn",
          "2 tomatar",
          "1 leykur",
          "150 g radisa",
          "150 g grønar bønir",
          "pak choi",
          "tamarindmauk",
          "fiskasós"
        ],
        "steps": [
          "Kóka kjøt og vatn upp, tak skúmið av og lat leyk og tomat í.",
          "Lat smákóka, til kjøtið er moyrt.",
          "Lat radisu, bønir og tamarind í eftir smakki.",
          "Blanda pak choi í móti endanum og smakka til við fiskasós."
        ]
      },
      "variants": [
        "Sløg við rækjum, fiski ella neytakjøti."
      ],
      "serving": [
        "Borðreið við rísi."
      ],
      "commonMistakes": [
        "Lat ikki alt tamarindið í uttan at smakka til."
      ]
    }
  },
  "sisig": {
    "summary": "Smátt hakkað, stokið ella grillað kjøt við leyki, chili og sitrusfrukt.",
    "body": {
      "overview": "Siðbundið svínasisig kann hava partar av svínahøvdinum og livur. Her verður svínakjøt nýtt sum lætt atkomuligt alternativ.",
      "history": "Sisig verður sett í samband við kapampangan-matgerð og finst í mongum nýggjari sniðum.",
      "flavor": "Stokið, súrligt og sterkt kryddað.",
      "technique": "Steik kjøtið broyskið, áðrenn tað verður hakkað og blandað við feskum tilfari.",
      "essentials": [
        "500 g svínasíða",
        "1 reyður leykur",
        "chili eftir smakki"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "500 g svínasíða",
          "1 reyður leykur",
          "chili eftir smakki",
          "2 ss calamansisaft ella lime",
          "1 ss sojasós",
          "olja"
        ],
        "steps": [
          "Steik svínasíðuna, til hon er gjøgnumstokt og gullinbrún.",
          "Hakka kjøtið í smáar bitar.",
          "Hakka leyk og chili smátt og blanda við kjøti og sitrus.",
          "Hita stutt á pannu og smakka til við sojasós."
        ]
      },
      "variants": [
        "Sløg við høsnarunga, fiski ella tofu."
      ],
      "serving": [
        "Borðreið við rísi ella sum smárætt."
      ],
      "commonMistakes": [
        "Nýt ikki so nógva vætu, at kjøtið missir alla broysknu konsistensina."
      ]
    }
  },
  "lechon": {
    "summary": "Filippinskur heilstoktur grísur við broysknum skinni og sevjumiklum kjøti.",
    "body": {
      "overview": "Heilur grísur verður siðbundið stoktur á spjóti. Hesin heimavarianturin nýtir svínasíðu í ovni.",
      "history": "Lechon er kent sum veitslumatur á Filipsoyggjum, millum annað í Cebu.",
      "flavor": "Broyskið, salt skinn og fyldigur kjøtsmakkur.",
      "technique": "Turka skinnið væl og steik kjøtið varliga, áðrenn hitin verður hækkaður móti endanum.",
      "essentials": [
        "1,2 kg svínasíða við skinni",
        "salt",
        "pipar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 3 tímar",
        "ingredients": [
          "1,2 kg svínasíða við skinni",
          "salt",
          "pipar",
          "hvítleykur",
          "2 stilkar av sitrónagrasi"
        ],
        "steps": [
          "Turka skinnið og krydda kjøtsíðuna við salti, pipari og angandi tilfari.",
          "Legg kjøtið í form við skinninum uppeftir.",
          "Steik við 160 °C, til kjøtið er moyrt og gjøgnumstokið.",
          "Hækka hitan móti endanum og fylg væl við, til skinnið er broyskið."
        ]
      },
      "variants": [
        "Lechon sa hurno verður stokið í ovni, meðan lechon kawali er eitt serstakt friterð slag."
      ],
      "serving": [
        "Borðreið við rísi og sós eftir ynski."
      ],
      "commonMistakes": [
        "Lat ikki skinnið brenna undir høga hitanum at enda."
      ]
    }
  },
  "pancit": {
    "summary": "Filippinskir nudlurættir við grønmeti, kjøti ella sjómati.",
    "body": {
      "overview": "Pancit er eitt felagsheiti. Henda uppskriftin er ein heimavariantur av pancit bihon við rísnudlum.",
      "history": "Nudlurættir sum pancit eru vanligir bæði til gerandis og við filippinsk hátíðarhald.",
      "flavor": "Salt, angandi og mildliga stokið.",
      "technique": "Kóka nudlurnar, til tær júst eru moyrar, í smakkríkum soði.",
      "essentials": [
        "250 g bihon-rísnudlur",
        "250 g høsnarungi",
        "1 gularót"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min",
        "ingredients": [
          "250 g bihon-rísnudlur",
          "250 g høsnarungi",
          "1 gularót",
          "200 g kál",
          "1 leykur",
          "2 hvítleyksgeirar",
          "400 ml soð",
          "sojasós",
          "lime"
        ],
        "steps": [
          "Sker høsnarunga og grønmeti í smáar bitar.",
          "Steik leyk, hvítleyk og høsnarunga, til høsnarungin er gjøgnumstoktur, og blanda grønmetið í.",
          "Lat soð og sojasós í og lat rísnudlurnar trekkja eftir leiðbeiningini á pakkanum.",
          "Blanda alt saman og smakka til við lime."
        ]
      },
      "variants": [
        "Pancit canton nýtir hveitinudlur, meðan pancit palabok hevur aðra sós og omanátilfar."
      ],
      "serving": [
        "Borðreið við calamansi ella lime."
      ],
      "commonMistakes": [
        "Lat ikki nudlurnar kóka, til tær fara í upploysn."
      ]
    }
  },
  "kare-kare": {
    "summary": "Filippinskur grýturættur við grønmeti og fyldigari jarðnøtasós.",
    "body": {
      "overview": "Moyrt kjøt og grønmeti verða borðreidd í nøtusós, ofta við fermenteraðum rækjumauki afturvið.",
      "history": "Kare-kare er ein rótgrógvin filippinskur grýturættur, ofta gjørdur við neytahala.",
      "flavor": "Milt, nøtakent og fyldigt.",
      "technique": "Kóka kjøtið moyrt fyri seg, áðrenn sósin verður gjørd.",
      "essentials": [
        "800 g neytahali",
        "1 aubergina",
        "150 g langar bønir"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 3 tímar",
        "ingredients": [
          "800 g neytahali",
          "1 aubergina",
          "150 g langar bønir",
          "pak choi",
          "100 g ósøtað jarðnøtasmør",
          "1 leykur",
          "2 hvítleyksgeirar",
          "600 ml soð",
          "2 ss rísmjøl",
          "bagoong eftir smakki"
        ],
        "steps": [
          "Lat neytahalan smákóka í vatni, til hann er moyrur, og goym soðið.",
          "Steik leyk og hvítleyk, lat soð og jarðnøtasmør í.",
          "Javna við rísmjøli, ið er rørt út í vætu, og lat smákóka.",
          "Lat kjøt og grønmeti í og kóka, til grønmetið er moyrt."
        ]
      },
      "variants": [
        "Vegetarsløg kunnu nýta tofu og soppar, grønmetissoð og plantugrundaðan afturviðmat í staðin fyri bagoong."
      ],
      "serving": [
        "Borðreið við rísi og møguliga bagoong."
      ],
      "commonMistakes": [
        "Lat ikki sósina kóka so harðliga, at hon brennur."
      ]
    }
  },
  "injera": {
    "summary": "Bleytt, porut og súrligt flatbreyð, siðbundið gjørt úr teff.",
    "body": {
      "overview": "Fermenterað deiggj verður stokið á aðrari síðuni, so smá hol koma í yvirflatuna.",
      "history": "Injera er grundarlag undir etiopiskum og eritreiskum máltíðum og verður nýtt bæði sum undirlag og til at eta grýturættir við.",
      "flavor": "Súrligt, eitt sindur nøtakent og svampakent.",
      "technique": "Nýt javnt, flótandi deiggj og steik bert á aðrari síðuni undir loki.",
      "essentials": [
        "300 g teffmjøl",
        "100 g virkin teffsúrdeiggj",
        "500–650 ml vatn eftir tørvi"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min + fermentering",
        "ingredients": [
          "300 g teffmjøl",
          "100 g virkin teffsúrdeiggj",
          "500–650 ml vatn eftir tørvi",
          "salt"
        ],
        "steps": [
          "Blanda mjøl, súrdeiggj og vatn í reinari skál.",
          "Lat deiggið fermentera, til tað er týðiliga súrt og hevur bløðrur, vanliga eitt til fleiri samdøgur eftir súrdeiggi og hita.",
          "Tillaga til flótandi pannukøkudeiggj og lat eitt sindur av salti í.",
          "Stoyt eitt tunt lag á heita pannu, ið deiggið ikki festir í, legg lok á, tá ið holini koma, og steik, til yvirflatan er føst.",
          "Tak breyðið upp uttan at venda tí og køl fyri seg."
        ]
      },
      "variants": [
        "Onnur kornsløg kunnu blandast við teff. Hetta er ein einfaldur súrdeiggjvariantur."
      ],
      "serving": [
        "Borðreið við wat, shiro ella zigni."
      ],
      "commonMistakes": [
        "Vend ikki breyðinum og legg ikki breyðini oman á hvørt annað, meðan tey eru vát og heit. Blaka deiggið burtur, um soppavøkstur sæst."
      ]
    }
  },
  "doro-wat": {
    "summary": "Etiopiskur høsnarungagrýturættur við berbere, leyki og kókaðum eggjum.",
    "body": {
      "overview": "Smátt hakkaður leykur verður kókaður inn til kraftmikið grundarlag, áðrenn høsnarungi og krydd verða latin í.",
      "history": "Doro wat verður settur í samband við veitslumáltíðir og høgtíðir í Etiopia.",
      "flavor": "Fyldigt, sterkt og angandi.",
      "technique": "Lat leykin verða bleytan og kóka inn, áðrenn krydd og høsnarungi verða latin í.",
      "essentials": [
        "800 g høsnarungalær",
        "4 leykir",
        "3 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2 tímar",
        "ingredients": [
          "800 g høsnarungalær",
          "4 leykir",
          "3 hvítleyksgeirar",
          "ingifer",
          "2 ss berbere, ella eftir smakki",
          "3 ss niter kibbeh ella smør",
          "300 ml vatn",
          "4 harðkókað egg"
        ],
        "steps": [
          "Hakka leykin smátt og lat hann verða bleytan í grýtu, meðan tú rørir.",
          "Lat smør, hvítleyk, ingifer og berbere í.",
          "Lat høsnarunga og vatn í og smákóka undir loki, til høsnarungin er gjøgnumstoktur og moyrur.",
          "Legg flust harðkókað egg í og hita væl ígjøgnum."
        ]
      },
      "variants": [
        "Alicha doro wat er eitt mildari slag við millum annað gurkemeiu."
      ],
      "serving": [
        "Borðreið við injera."
      ],
      "commonMistakes": [
        "Lat ikki leyk ella berbere brenna."
      ]
    }
  },
  "shiro": {
    "summary": "Kremutur grýturættur úr kikertamjøli ella øðrum bjølgfruktamjøli.",
    "body": {
      "overview": "Mjølið verður kókað við leyki, hvítleyki og kryddi til slætta sós.",
      "history": "Shiro er vanligur etiopiskur gerandismatur og kann gerast úr plantutilfari til føstudagar.",
      "flavor": "Mildliga nøtakent, kremut og kryddað.",
      "technique": "Píska mjølið í vætuna so við og við, so eingir klumpar koma í.",
      "essentials": [
        "100 g shiromjøl ella kikertamjøl",
        "1 leykur",
        "2 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 35 min",
        "ingredients": [
          "100 g shiromjøl ella kikertamjøl",
          "1 leykur",
          "2 hvítleyksgeirar",
          "1 tomatur",
          "2 ss olja",
          "berbere eftir smakki",
          "500 ml vatn"
        ],
        "steps": [
          "Steik smátt hakkaðan leyk og hvítleyk í olju.",
          "Lat tomat og berbere í og kóka inn.",
          "Lat vatn í og píska mjølið í so við og við.",
          "Lat smákóka, meðan tú rørir, til mjølið er gjøgnumkókað og sósin sløtt."
        ]
      },
      "variants": [
        "Tegabino shiro er eitt tjúkkari slag. Bozena shiro hevur kjøt."
      ],
      "serving": [
        "Borðreið við injera."
      ],
      "commonMistakes": [
        "Stoyt ikki alt mjølið í grýtuna í senn."
      ]
    }
  },
  "tibs": {
    "summary": "Stoknir kjøtbitar við leyki, chili og angandi kryddi.",
    "body": {
      "overview": "Neyta- ella lambskjøt verður stokið í smáum bitum við grønmeti og kryddaðum feitti.",
      "history": "Tibs er ein kendur etiopiskur kjøtrættur við mongum matgerðarháttum.",
      "flavor": "Stokið, sevjumikið og kryddað.",
      "technique": "Steik kjøtið í smáum skamtum, so pannuhitin verður varðveittur.",
      "essentials": [
        "600 g neytakjøt",
        "2 leykir",
        "2 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30 min",
        "ingredients": [
          "600 g neytakjøt",
          "2 leykir",
          "2 hvítleyksgeirar",
          "1 grøn chili",
          "2 ss olja ella niter kibbeh",
          "rosmarin",
          "salt"
        ],
        "steps": [
          "Sker kjøtið í javnstórar bitar og turka yvirflatuna.",
          "Steik kjøtið í smáum skamtum til trygga gjøgnumsteiking eftir ynski.",
          "Steik leyk, hvítleyk, chili og rosmarin.",
          "Lat kjøtið aftur á pannuna og smakka til."
        ]
      },
      "variants": [
        "Awaze tibs hevur kryddaða chilisós, og tibs kann eisini gerast úr lambskjøti."
      ],
      "serving": [
        "Borðreið við injera og grønmeti."
      ],
      "commonMistakes": [
        "Fyll ikki pannuna ov nógv."
      ]
    }
  },
  "kitfo": {
    "summary": "Smátt hakkað neytakjøt við kryddaðum smøri og mitmita.",
    "body": {
      "overview": "Siðbundið kitfo kann borðreiðast rátt ella lítið hitaviðgjørt. Heimauppskriftin nýtir gjøgnumstokið kjøt.",
      "history": "Kitfo verður serliga sett í samband við matgerðina hjá Gurage-fólkinum í Etiopia.",
      "flavor": "Fyldigt, við smørsmakki og sterkt.",
      "technique": "Nýt feskt malið kjøt og steik, til allur massin er í minsta lagi 71 °C.",
      "essentials": [
        "500 g malið neytakjøt",
        "3 ss niter kibbeh ella smør",
        "mitmita eftir smakki"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 20 min",
        "ingredients": [
          "500 g malið neytakjøt",
          "3 ss niter kibbeh ella smør",
          "mitmita eftir smakki",
          "salt"
        ],
        "steps": [
          "Bræð smørið varliga.",
          "Lat mitmita og malið kjøt í.",
          "Steik meðan tú rørir, til kjøtið er gjøgnumstokið.",
          "Smakka til og borðreið heitt."
        ]
      },
      "variants": [
        "Leb leb er eitt lítið hitaviðgjørt slag. Rátt og ikki nóg væl hitaviðgjørt malið kjøt kann elva til sjúku."
      ],
      "serving": [
        "Borðreið við injera, ayib og grønum blaðgrønmeti."
      ],
      "commonMistakes": [
        "Rokna ikki við, at krydd ella heitt smør ger rátt malið kjøt trygt."
      ]
    }
  },
  "zigni": {
    "summary": "Sterkur eritreiskur kjøtgrýturættur við berbere, leyki og tomati.",
    "body": {
      "overview": "Kjøt verður kókað leingi við lítlum hita í tjúkkari og angandi reyðari sós.",
      "history": "Zigni er ein kendur eritreiskur grýturættur, ið ofta verður borðreiddur við injera.",
      "flavor": "Djúpt, sterkt og fyldigt.",
      "technique": "Lat leykin kóka inn, áðrenn kjøt og væta verða latin í.",
      "essentials": [
        "700 g neytakjøt til grýturætt",
        "3 leykir",
        "3 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2 tímar",
        "ingredients": [
          "700 g neytakjøt til grýturætt",
          "3 leykir",
          "3 hvítleyksgeirar",
          "2 ss berbere, ella eftir smakki",
          "400 g tomatar",
          "300 ml vatn",
          "3 ss olja"
        ],
        "steps": [
          "Hakka leykin smátt og lat hann verða bleytan í olju.",
          "Lat hvítleyk, berbere og tomat í og kóka inn.",
          "Lat kjøt og vatn í og smákóka undir loki, til kjøtið er moyrt.",
          "Kóka sósina inn eftir tørvi og smakka til við salti."
        ]
      },
      "variants": [
        "Sløg við øðrum kjøtsløgum finnast."
      ],
      "serving": [
        "Borðreið við injera."
      ],
      "commonMistakes": [
        "Forðast at brenna kryddið, áðrenn vætan verður latin í."
      ]
    }
  },
  "tajine": {
    "summary": "Spakuliga kókaður marokkanskur grýturættur, nevndur eftir kókiílátinum við kegluskapaðum loki.",
    "body": {
      "overview": "Kjøt ella grønmeti verða kókað við kryddi undir loki. Hesin varianturin nýtir høsnarunga, olivin og saltaða sitrón.",
      "history": "Tajine er ein týðandi marokkanskur matsiður við mongum staðbundnum sløgum.",
      "flavor": "Angandi, salt-súrligt og fyldigt.",
      "technique": "Nýt grýtu við tøttum loki og lat tilfarið smákóka varliga.",
      "essentials": [
        "800 g høsnarungalær",
        "2 leykir",
        "3 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 75 min",
        "ingredients": [
          "800 g høsnarungalær",
          "2 leykir",
          "3 hvítleyksgeirar",
          "1 tsk ingifer",
          "1 tsk gurkemeia",
          "100 g olivin",
          "½ saltað sitrón",
          "200 ml vatn",
          "olivinolja"
        ],
        "steps": [
          "Steik leyk og hvítleyk í olju.",
          "Lat krydd, høsnarunga og vatn í.",
          "Lat smákóka undir loki, til høsnarungin er gjøgnumstoktur og moyrur.",
          "Lat olivin og saltaða sitrón í móti endanum."
        ]
      },
      "variants": [
        "Lambskjøt við sviskum og grønmetistajine eru onnur sløg."
      ],
      "serving": [
        "Borðreið við breyði."
      ],
      "commonMistakes": [
        "Forðast harða kóking og óneyðuga nógva vætu."
      ]
    }
  },
  "couscous": {
    "summary": "Smá grýn úr durumhveiti, ofta borðreidd við grønmeti og kjøti ella bjølgfruktum.",
    "body": {
      "overview": "Siðbundið verða grýnini dampkókað yvir grýtu. Skjót-couscous kann trekkja í heitari vætu.",
      "history": "Vitan og siðvenja knýtt at couscous vórðu í 2020 skrásett á lista UNESCO yvir óítøkiligan mentanararv eftir felags tilnevning frá Algeria, Mauritania, Marokko og Tunesia.",
      "flavor": "Løtt grýn við fyldigum soði og mildliga kryddaðum grønmeti.",
      "technique": "Skil grýnini varliga sundur við gafli og tillaga vætuna til vøruna.",
      "essentials": [
        "300 g skjót-couscous",
        "2 gularøtur",
        "1 squash"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "300 g skjót-couscous",
          "2 gularøtur",
          "1 squash",
          "1 leykur",
          "400 g kókaðar kikertur",
          "400 g tomatar",
          "500 ml grønmetissoð",
          "spískumman",
          "olivinolja"
        ],
        "steps": [
          "Steik leyk og krydd í olju.",
          "Lat tomat, soð og gularót í og lat smákóka.",
          "Lat squash og kikertur í og kóka, til tey eru moyr.",
          "Ger couscous til fyri seg eftir pakkanum og borðreið við grønmeti og soði."
        ]
      },
      "variants": [
        "Sløg við lambskjøti, høsnarunga ella fiski. Í Marokko er couscous við sjey sløgum av grønmeti væl kent."
      ],
      "serving": [
        "Borðreið grýnini á fati við grønmetinum omaná."
      ],
      "commonMistakes": [
        "Nýt ikki ov nógva vætu til skjót-couscous."
      ]
    }
  },
  "harira": {
    "summary": "Marokkansk súpan við tomati, linsum, kikertum og kryddurtum.",
    "body": {
      "overview": "Bjølgfruktir verða kókaðar í angandi tomatsoði, ofta javnað við mjøli.",
      "history": "Harira er serliga kend sum súpan, tá ið føstan endar undir ramadan, men verður eisini etin restina av árinum.",
      "flavor": "Fyldigt, súrligt og við kryddurtasmakki.",
      "technique": "Lat linsurnar verða moyrar, áðrenn møgulig mjøljavning verður latin í.",
      "essentials": [
        "400 g tomatar",
        "150 g turrar linsur",
        "400 g kókaðar kikertur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "400 g tomatar",
          "150 g turrar linsur",
          "400 g kókaðar kikertur",
          "1 leykur",
          "2 sellarístilkar",
          "1,2 l soð",
          "ingifer",
          "koriander",
          "persilla",
          "2 ss mjøl"
        ],
        "steps": [
          "Steik hakkaðan leyk, sellarí og ingifer.",
          "Lat tomatar, soð og linsur í og kóka, til linsurnar eru moyrar.",
          "Lat kikertur og hakkaðar kryddurtir í.",
          "Píska mjøl út í kalt vatn, lat í so við og við og lat súpuna smákóka."
        ]
      },
      "variants": [
        "Summi sløg hava kjøt, rís ella vermicelli."
      ],
      "serving": [
        "Borðreið við sitrón og breyði, gjarna við dadlum afturvið."
      ],
      "commonMistakes": [
        "Lat ikki turra mjøljavning beint í heita súpan."
      ]
    }
  },
  "pastilla": {
    "summary": "Broyskin marokkansk tertu í løgum við kryddaðari fyllu, ofta høsnarunga og mandlum.",
    "body": {
      "overview": "Tunnar deiggjørk verða løgd um sevjumikla fyllu. Kjøtsløg hava ofta bæði saltan og søtan smakk.",
      "history": "Pastilla er kend sum marokkanskur veitslumatur og finst við millum annað dúgvu, høsnarunga og sjómati.",
      "flavor": "Broyskið, angandi og søtt-salt.",
      "technique": "Kóka fylluna inn og køl hana, áðrenn deiggjørkini verða fylt.",
      "essentials": [
        "250 g filodeiggj",
        "500 g beinleyst høsnarungalærskjøt",
        "2 leykir"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "250 g filodeiggj",
          "500 g beinleyst høsnarungalærskjøt",
          "2 leykir",
          "3 egg",
          "100 g mandlur",
          "kanel",
          "ingifer",
          "persilla",
          "smør",
          "florsukur eftir smakki"
        ],
        "steps": [
          "Steik leyk og krydd, lat høsnarunga og eitt sindur av vatni í og smákóka, til høsnarungin er gjøgnumstoktur.",
          "Rív kjøtið í bitar og kóka sósina inn. Rør eggini í, til tey stívna.",
          "Køl fylluna og rista og hakka mandlurnar.",
          "Legg smørpenslað filoørk í form, fyll við kjøti, eggjablanding og mandlum og legg saman.",
          "Baka við 190 °C, til tertan er gullinbrún og heit ígjøgnum."
        ]
      },
      "variants": [
        "Pastilla við sjómati hevur ofta minni søta fyllu."
      ],
      "serving": [
        "Borðreið flógva, møguliga við eitt sindur av florsukri og kaneli."
      ],
      "commonMistakes": [
        "Fyll ikki deiggið við flótandi, heitari sós."
      ]
    }
  },
  "shakshuka": {
    "summary": "Egg gjørd til í kryddaðari sós úr tomatum og ofta papriku.",
    "body": {
      "overview": "Tjúkk grønmetissós er grundarlagið undir eggjum, ið verða gjørd til beint á pannuni.",
      "history": "Rætturin hevur norðurafrikanskar røtur og er eisini vanligur í pørtum av Miðeystri. Ósemja er um nágreiniliga upprunan.",
      "flavor": "Súrligt, fruktkent og kryddað.",
      "technique": "Kóka sósina inn, áðrenn eggini verða brotin í smáar lægdir.",
      "essentials": [
        "6 egg",
        "800 g tomatar",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 35 min",
        "ingredients": [
          "6 egg",
          "800 g tomatar",
          "1 leykur",
          "1 paprika",
          "2 hvítleyksgeirar",
          "spískumman",
          "paprikapulvur",
          "chili",
          "olivinolja"
        ],
        "steps": [
          "Steik leyk, papriku og hvítleyk.",
          "Lat krydd og tomat í og kóka inn til tjúkka sós.",
          "Ger lægdir og brót eggini í sósina.",
          "Legg lok á og lat kóka, til eggini eru stívnað. Steik tey gjøgnum eftir tørvi."
        ]
      },
      "variants": [
        "Sløg við merguez, grønum grønmeti ella øðrum kryddi."
      ],
      "serving": [
        "Borðreið við breyði."
      ],
      "commonMistakes": [
        "Lat ikki eggini í, fyrr enn sósin er tjúknað."
      ]
    }
  },
  "merguez": {
    "summary": "Kryddað norðurafrikansk pylsa, vanliga úr lambs- ella neytakjøti.",
    "body": {
      "overview": "Pylsan verður kryddað við millum annað chili, papriku og spískummani og grillað ella stoktin.",
      "history": "Merguez hoyrir til norðurafrikanskar matsiðir og verður eisini nýtt í shakshuka og øðrum rættum.",
      "flavor": "Sterkt, angandi og stokið.",
      "technique": "Steik feskar pylsur við hóvligum hita, til tær eru gjøgnumstoknar.",
      "essentials": [
        "500 g feskar merguezpylsur",
        "1 leykur",
        "2 paprikur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30 min",
        "ingredients": [
          "500 g feskar merguezpylsur",
          "1 leykur",
          "2 paprikur",
          "1 ss olivinolja",
          "sitrón",
          "breyð"
        ],
        "steps": [
          "Sker leyk og papriku í strimlar.",
          "Steik grønmetið í olju, til tað er moyrt.",
          "Grilla ella steik pylsurnar á pannu, til tær eru gjøgnumstoknar, í minsta lagi 71 °C fyri malið lambs- ella neytakjøt.",
          "Borðreið við grønmeti, sitrón og breyði."
        ]
      },
      "variants": [
        "Merguez kann eisini borðreiðast við couscous ella nýtast í grýturættum."
      ],
      "serving": [
        "Borðreið við harissa eftir smakki."
      ],
      "commonMistakes": [
        "Steik ikki pylsurnar við so nógvum hita, at tær brenna, áðrenn miðjan er liðug."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
