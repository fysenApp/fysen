import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Unreviewed Faroese working drafts, not used by the public locale resolvers.
export const faroeseArticleReview2 = {
  "vietnamese-spring-rolls": {
    "summary": "Feskar vjetnamesiskar várrullur í ríspappíri.",
    "body": {
      "overview": "Gỏi cuốn verður ofta fylt við rísnudlum, rækjum, kryddurtum og salati.",
      "history": "Feskar ríspappírsrullur eru ein kendur partur av vjetnamesiskari matgerð.",
      "flavor": "Frískt, bleytt og broyskið frá grønmetinum.",
      "technique": "Væta ríspappírið stutt og rulla tætt.",
      "essentials": [
        "12 ørk av ríspappíri",
        "200 g kókaðar rækjur",
        "100 g rísnudlur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 2–4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "12 ørk av ríspappíri",
          "200 g kókaðar rækjur",
          "100 g rísnudlur",
          "salat",
          "mynta",
          "agurka"
        ],
        "steps": [
          "Kóka og køl nudlurnar.",
          "Sker grønmetið.",
          "Væta eitt ríspappírsark í senn.",
          "Legg fylluna á og rulla saman."
        ]
      },
      "variants": [
        "Tofu ella kókað svínakjøt kann nýtast sum fylla."
      ],
      "serving": [
        "Borðreið við jarðnøtasós ella dyppisós úr fiskasós."
      ],
      "commonMistakes": [
        "Lat ikki ríspappírið liggja ov leingi í vatni."
      ]
    }
  },
  "pizza-marinara": {
    "summary": "Napolitansk pizza við tomat, hvítleyki, oregano og olivinolju, uttan ost.",
    "body": {
      "overview": "Einføld tomatpizza, har deiggið og rávørurnar eru í miðdeplinum.",
      "history": "Marinara hoyrir til klassisku napolitansku pizzasiðvenjuna.",
      "flavor": "Fruktkendur tomatsmakkur, hvítleykur og bakað deiggj.",
      "technique": "Baka á sera heitum pizzasteini ella stáli.",
      "essentials": [
        "500 g pizzadeiggj",
        "250 g knústir tomatar",
        "2 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 2–4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "500 g pizzadeiggj",
          "250 g knústir tomatar",
          "2 hvítleyksgeirar",
          "oregano",
          "olivinolja"
        ],
        "steps": [
          "Být og forma deiggið.",
          "Být tomat, hvítleyk og oregano omaná.",
          "Stoyt eitt sindur av olju omaná.",
          "Baka á frammanundan hitaðum pizzastáli við hægsta hitanum í ovninum, til pizzan er liðug."
        ]
      },
      "variants": [
        "Tomatslag og nøgd av hvítleyki eru ymisk."
      ],
      "serving": [
        "Borðreið beint eftir baking."
      ],
      "commonMistakes": [
        "Lat ikki ov nógva váta sós á."
      ]
    }
  },
  "peking-duck": {
    "summary": "Kinesisk stokt dunna við broysknum skinni, ofta borðreidd í tunnum pannukøkum.",
    "body": {
      "overview": "Skinnið verður turkað fyri steiking, so tað verður broyskið.",
      "history": "Pekingdunna verður serliga sett í samband við matstovusiðir í Beijing.",
      "flavor": "Fyldigt dunnukjøt, broyskið skinn og søtlig sós.",
      "technique": "Turka dunnuna óinnpakkaða í køliskápi og steik á rist.",
      "essentials": [
        "1 heil dunna",
        "salt",
        "tunnar kinesiskar pannukøkur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2–3 tímar + turking náttina yvir",
        "ingredients": [
          "1 heil dunna",
          "salt",
          "tunnar kinesiskar pannukøkur",
          "agurka",
          "várleykur",
          "søt bønasós"
        ],
        "steps": [
          "Turka dunnuna væl og salta hana.",
          "Lat hana standa óinnpakkaða í køliskápi náttina yvir.",
          "Steik á rist við 180 °C, til hon er gjøgnumstokt, í minsta lagi 74 °C í tjúkkasta partinum.",
          "Sker kjøtið og borðreið við pannukøkum og afturviðmati."
        ]
      },
      "variants": [
        "Heimavarianturin einfaldar siðbundnu ovnsteikingina."
      ],
      "serving": [
        "Borðreið við agurku, várleyki og søtari bønasós."
      ],
      "commonMistakes": [
        "Pakka ikki broyskna skinnið inn, so dampurin ger tað bleytt."
      ]
    }
  },
  "dan-dan-noodles": {
    "summary": "Nudlur úr Sichuan við chiliolju, kryddaðum kjøti og angandi sós.",
    "body": {
      "overview": "Hveitinudlur verða blandaðar við kraftmiklari sós og ofta stoknum maliðum kjøti.",
      "history": "Rætturin verður settur í samband við gøtumat og nudlusiðir í Sichuan.",
      "flavor": "Sterkt, salt, nøtakent og eitt sindur doyvi frá sichuanpipari.",
      "technique": "Blanda sósina í skálini, áðrenn heitar nudlur verða latnar í.",
      "essentials": [
        "300 g hveitinudlur",
        "200 g malið svínakjøt",
        "2 ss chiliolja"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "300 g hveitinudlur",
          "200 g malið svínakjøt",
          "2 ss chiliolja",
          "2 ss sesampasta",
          "sojasós",
          "sichuanpipar",
          "súrgað sinnopsbløð"
        ],
        "steps": [
          "Steik malna kjøtið gjøgnum við hakkaðum sinnopsbløðum.",
          "Blanda chiliolju, sesampasta, sojasós og sichuanpipar.",
          "Kóka nudlurnar og goym eitt sindur av kókivatninum.",
          "Být sós, nudlur og kjøt í skálir."
        ]
      },
      "variants": [
        "Sløg við meira soði ella uttan kjøt."
      ],
      "serving": [
        "Borðreið við várleyki og blanda fyri máltíðina."
      ],
      "commonMistakes": [
        "Nýt ikki so nógva sesampasta, at chili og krydd missa smakkin."
      ]
    }
  },
  "amatriciana": {
    "summary": "Italskt pasta við tomat, guanciale og pecorino.",
    "body": {
      "overview": "Svínakjálki gevur feitt og smakk til eina einfalda tomatsós.",
      "history": "Rætturin verður settur í samband við Amatrice og hevur eisini ein týðandi leiklut í matgerðini í Róm.",
      "flavor": "Salt, fyldigt og fruktkent, gjarna við eitt sindur av chili.",
      "technique": "Steik guanciale seint, so feittið bráðnar.",
      "essentials": [
        "350 g bucatini",
        "150 g guanciale",
        "400 g tomatar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "350 g bucatini",
          "150 g guanciale",
          "400 g tomatar",
          "80 g pecorino romano",
          "chili"
        ],
        "steps": [
          "Sker guanciale í strimlar og steik, til teir eru gullinbrúnir.",
          "Lat tomat og chili í og lat sósina smákóka.",
          "Kóka pasta al dente og blanda í sósina.",
          "Rív pecorino omaná."
        ]
      },
      "variants": [
        "Spaghetti kann nýtast í staðin fyri bucatini."
      ],
      "serving": [
        "Borðreið heitt við pecorino."
      ],
      "commonMistakes": [
        "Salta ikki sósina ov nógv, áðrenn osturin er latin í."
      ]
    }
  },
  "saltimbocca": {
    "summary": "Tunnar flísar av kálvakjøti við prosciutto og salvie.",
    "body": {
      "overview": "Kjøtið verður stokið skjótt og borðreitt við einari einfaldari sós úr steikisoði.",
      "history": "Saltimbocca alla romana er ein klassikari í matstovusiðunum í Róm.",
      "flavor": "Moyrt kjøt, salt skinka og angandi salvie.",
      "technique": "Steik tær tunnu flísarnar stutt, so kjøtið varðveitir sevjuna.",
      "essentials": [
        "400 g tunnar flísar av kálvakjøti",
        "8 flísar prosciutto",
        "8 salviebløð"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "400 g tunnar flísar av kálvakjøti",
          "8 flísar prosciutto",
          "8 salviebløð",
          "smør",
          "100 ml hvítvín ella soð"
        ],
        "steps": [
          "Legg prosciutto og salvie á kálvakjøtið og fest við tannsteytara.",
          "Steik stutt á báðum síðum, til kjøtið er liðugt.",
          "Tak kjøtið av pannuni og kóka steikisoðið við víni ella soði.",
          "Rør smør í og borðreið sósina omaná kjøtið."
        ]
      },
      "variants": [
        "Í summum heimavariantum verður høsnarungi nýttur."
      ],
      "serving": [
        "Borðreið við grønmeti ella eplum."
      ],
      "commonMistakes": [
        "Steik ikki tunt kálvakjøt ov leingi."
      ]
    }
  },
  "cannoli": {
    "summary": "Sikileysk broyskin deiggjrør fylt við søtaðum ricotta.",
    "body": {
      "overview": "Friterð skel verða fylt við kremi úr ricotta, sum vatnið er runnið frá.",
      "history": "Cannoli eru ein kendur partur av køkusiðunum á Sikilia.",
      "flavor": "Broyskið skel og mildur, kremutur søtleiki.",
      "technique": "Lat ricotta renna frá og fyll skelini beint fyri borðreiðslu.",
      "essentials": [
        "12 liðug cannoliskel",
        "500 g ricotta",
        "100 g florsukur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 20 min + frárenning",
        "ingredients": [
          "12 liðug cannoliskel",
          "500 g ricotta",
          "100 g florsukur",
          "50 g myrk sjokuláta",
          "pistasjunøtir"
        ],
        "steps": [
          "Lat ricotta renna frá í køliskápi.",
          "Rør saman við florsukri og hakkaðari sjokulátu til slætt krem.",
          "Fyll skelini við sproytiposa.",
          "Prýð endarnar við hakkaðum pistasjunøtum."
        ]
      },
      "variants": [
        "Fylla við sukraðum appelsinskali ella sjokulátu."
      ],
      "serving": [
        "Borðreið nýfylt sum omanámat."
      ],
      "commonMistakes": [
        "Fyll ikki skelini langt áðrenn borðreiðslu."
      ]
    }
  },
  "quesadilla": {
    "summary": "Meksikonsk tortilla við fyllu, løgd saman og hitað á steikiplátu.",
    "body": {
      "overview": "Ostur er vanligur, men fylla og nýtsla av osti eru ymisk eftir øki.",
      "history": "Quesadilla finst í mongum sniðum í meksikonskum gerandismati og gøtumati.",
      "flavor": "Stoktin tortilla við sevjumiklari fyllu og møguliga bráðnaðum osti.",
      "technique": "Steik við miðalhita, so tortillan ikki brennur, áðrenn fyllan er heit.",
      "essentials": [
        "8 tortillas",
        "250 g ostur, ið bráðnar væl",
        "150 g soppar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "8 tortillas",
          "250 g ostur, ið bráðnar væl",
          "150 g soppar",
          "1 leykur",
          "olja",
          "salsa"
        ],
        "steps": [
          "Steik soppar og leyk, til vætan er kókað burtur.",
          "Legg fyllu og ost á tortillurnar.",
          "Legg saman og steik á báðum síðum.",
          "Sker í bitar og borðreið við salsa."
        ]
      },
      "variants": [
        "Fyllan kann vera soppar, squashblómur ella kjøt, og ostur er ikki krav allastaðni."
      ],
      "serving": [
        "Borðreið við salsa og møguliga guacamole."
      ],
      "commonMistakes": [
        "Forðast ov váta ella ov nógva fyllu."
      ]
    }
  },
  "bibimbap": {
    "summary": "Koreanskur rísrættur við grønmeti, gochujang og ofta eggi ella kjøti.",
    "body": {
      "overview": "Tilfarið verður gjørt til hvør sær og blandað við rísi við borðið.",
      "history": "Bibimbap finst í fleiri økissløgum, millum annað í Jeonju.",
      "flavor": "Sterkt, nøtakent og frískt við ymiskari konsistensi frá grønmetinum.",
      "technique": "Steik ella stuttkóka grønmetið hvørt sær.",
      "essentials": [
        "400 g kókað rís",
        "200 g spinat",
        "2 gularøtur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "400 g kókað rís",
          "200 g spinat",
          "2 gularøtur",
          "150 g bønuspírar",
          "4 egg",
          "gochujang",
          "sesamolja"
        ],
        "steps": [
          "Ger grønmetið til hvørt sær og smakka til við sesamolju.",
          "Steik eggini eftir ynski.",
          "Být heitt rís í skálir og legg grønmeti og egg omaná.",
          "Borðreið við gochujang og blanda fyri máltíðina."
        ]
      },
      "variants": [
        "Dolsot bibimbap verður borðreitt í heitari steinskál."
      ],
      "serving": [
        "Borðreið við kimchi."
      ],
      "commonMistakes": [
        "Ger ikki alt grønmetið ov bleytt."
      ]
    }
  },
  "bulgogi": {
    "summary": "Tunnar flísar av marineraðum koreanskum neytakjøti, stoknar ella grillaðar.",
    "body": {
      "overview": "Sojasós, hvítleykur, sukur og sesamolja geva kjøtinum eyðkendan smakk.",
      "history": "Bulgogi er ein kendur partur av koreanskum grillmati.",
      "flavor": "Søtligt, salt og stokið.",
      "technique": "Sker kjøtið tunt tvørtur um trevjarnar og steik nakrar bitar í senn.",
      "essentials": [
        "500 g neytakjøt",
        "3 ss sojasós",
        "1 ss sukur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 25 min + marinering",
        "ingredients": [
          "500 g neytakjøt",
          "3 ss sojasós",
          "1 ss sukur",
          "2 hvítleyksgeirar",
          "1 ss sesamolja",
          "1 lítil pera",
          "várleykur"
        ],
        "steps": [
          "Rív peruna og blanda marinaduna.",
          "Sker kjøtið tunt og marinera í køliskápi í 30 minuttir.",
          "Steik í smáum skamtum, til kjøtið er liðugt.",
          "Legg várleyk omaná."
        ]
      },
      "variants": [
        "Sløg við svínakjøti ella sterkari marinadu finnast eisini."
      ],
      "serving": [
        "Borðreið við rísi, salatbløðum og banchan."
      ],
      "commonMistakes": [
        "Fyll ikki pannuna ov nógv."
      ]
    }
  },
  "japchae": {
    "summary": "Koreanskar glasnudlur úr søteplastívilsi við grønmeti og soja- og sesamsós.",
    "body": {
      "overview": "Nudlurnar verða blandaðar við stoknum grønmeti og møguliga kjøti.",
      "history": "Japchae verður borðreitt bæði til veitslur og sum gerandismatur í Korea.",
      "flavor": "Seigar nudlur, mildur søtleiki og sesamangin.",
      "technique": "Ger grønmetið til hvørt sær, so tað varðveitir konsistensin.",
      "essentials": [
        "200 g dangmyeon",
        "1 gularót",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "200 g dangmyeon",
          "1 gularót",
          "1 leykur",
          "150 g spinat",
          "100 g soppar",
          "3 ss sojasós",
          "sesamolja",
          "sukur"
        ],
        "steps": [
          "Kóka nudlurnar eftir leiðbeiningini á pakkanum.",
          "Steik leyk, gularót og soppar og stuttkóka spinatið.",
          "Blanda nudlurnar við grønmeti, sojasós og eitt sindur av sukri.",
          "Smakka til við sesamolju."
        ]
      },
      "variants": [
        "Sløg við neytakjøti ella uttan kjøt."
      ],
      "serving": [
        "Borðreið flógvt ella við stovuhita sum part av máltíðini."
      ],
      "commonMistakes": [
        "Kóka ikki glasnudlurnar ov leingi."
      ]
    }
  },
  "kimchi-jjigae": {
    "summary": "Koreanskur grýturættur við fermenteraðum kimchi, tofu og ofta svínakjøti.",
    "body": {
      "overview": "Búgvið kimchi gevur súrleika, chili og umami.",
      "history": "Kimchi jjigae er vanligur koreanskur heimamatur.",
      "flavor": "Súrligt, sterkt og fyldigt.",
      "technique": "Nýt væl búgvið kimchi og lat grýtuna smákóka.",
      "essentials": [
        "300 g kimchi",
        "200 g tofu",
        "200 g svínakjøt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "300 g kimchi",
          "200 g tofu",
          "200 g svínakjøt",
          "500 ml soð",
          "1 leykur",
          "gochugaru"
        ],
        "steps": [
          "Steik svínakjøt og kimchi stutt.",
          "Lat soð, leyk og chili eftir smakki í.",
          "Lat smákóka, til kjøtið er gjøgnumstokið.",
          "Lat tofu í móti endanum."
        ]
      },
      "variants": [
        "Sløg við tunfiski ella uttan kjøt."
      ],
      "serving": [
        "Borðreið við rísi og smáum afturviðrættum."
      ],
      "commonMistakes": [
        "Salta ikki, fyrr enn tú hevur smakkað kimchisoðið."
      ]
    }
  },
  "tteokbokki": {
    "summary": "Koreanskar rískøkur í søtligari og sterkari chilisós.",
    "body": {
      "overview": "Sylindarskapaðar rískøkur verða kókaðar í sós við gochujang.",
      "history": "Reyði, sterki varianturin er kendur úr koreanskum gøtumati.",
      "flavor": "Seigt, bleytt, søtt og sterkt.",
      "technique": "Lat rískøkurnar smákóka, til tær eru moyrar og sósin tjúknar.",
      "essentials": [
        "400 g koreanskar rískøkur",
        "500 ml soð",
        "2 ss gochujang"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "400 g koreanskar rískøkur",
          "500 ml soð",
          "2 ss gochujang",
          "1 ss sukur",
          "1 ss sojasós",
          "várleykur"
        ],
        "steps": [
          "Legg rískøkurnar á blot eftir tørvi og leiðbeiningini á pakkanum.",
          "Kóka soðið upp við gochujang, sukri og sojasós.",
          "Lat rískøkurnar í og smákóka meðan tú rørir, til tær eru moyrar.",
          "Legg várleyk omaná."
        ]
      },
      "variants": [
        "Gungjung tteokbokki nýtir sós úr sojasós."
      ],
      "serving": [
        "Borðreið gjarna við fiskakøkum ella kókaðum eggi."
      ],
      "commonMistakes": [
        "Lat ikki sósina kóka burtur, áðrenn rískøkurnar eru moyrar."
      ]
    }
  },
  "samgyeopsal": {
    "summary": "Koreanskur grillrættur úr flísum av svínabúki.",
    "body": {
      "overview": "Kjøtið verður ofta grillað við borðið og etið við salatbløðum og afturviðmati.",
      "history": "Samgyeopsal er vanligt í koreanskum felags grillmáltíðum.",
      "flavor": "Fyldigt og stokið, javnað við frískum afturviðmati.",
      "technique": "Grilla í hóskandi skamtum og lat feittið renna frá.",
      "essentials": [
        "600 g svínabúkur í flísum",
        "salatbløð",
        "hvítleykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–45 min",
        "ingredients": [
          "600 g svínabúkur í flísum",
          "salatbløð",
          "hvítleykur",
          "ssamjang",
          "kimchi",
          "rís"
        ],
        "steps": [
          "Grilla kjøtið á heitum grilli ella pannu, til tað er gjøgnumstokið.",
          "Sker í munnbitar við reinum saks ella knívi.",
          "Legg kjøt, ssamjang og afturviðmat í salatblað.",
          "Borðreið beinanvegin."
        ]
      },
      "variants": [
        "Tjúkdin á kjøtflísunum er ymisk, og kjøtið kann borðreiðast ómarinerað."
      ],
      "serving": [
        "Borðreið við kimchi, rísi og hvítleyki."
      ],
      "commonMistakes": [
        "Nýt ikki sama amboð til rátt og liðugt kjøt uttan at vaska tað."
      ]
    }
  },
  "banh-xeo": {
    "summary": "Broyskin vjetnamesisk ríspannukøka við gurkemeiu, bønuspírum og ofta rækjum ella svínakjøti.",
    "body": {
      "overview": "Tunt deiggj verður stokið broyskið og lagt saman um fylluna.",
      "history": "Rætturin finst í fleiri økissløgum í Vietnam.",
      "flavor": "Broyskið, mildliga kryddað og frískt við kryddurtum.",
      "technique": "Nýt heita pannu og tunt lag av deiggi.",
      "essentials": [
        "200 g rísmjøl",
        "300 ml vatn",
        "100 ml kokosmjólk"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "200 g rísmjøl",
          "300 ml vatn",
          "100 ml kokosmjólk",
          "½ tsk gurkemeia",
          "200 g rækjur",
          "150 g bønuspírar",
          "olja"
        ],
        "steps": [
          "Blanda mjøl, vatn, kokosmjólk og gurkemeiu.",
          "Steik rækjurnar, til tær eru gjøgnumstoknar.",
          "Stoyt tunt lag av deiggi á heita pannu við olju.",
          "Lat rækjur og spírar á, steik broyskið og legg saman."
        ]
      },
      "variants": [
        "Smáar pannukøkur í mið-Vietnam og størri sløg í suðri."
      ],
      "serving": [
        "Borðreið við salati, kryddurtum og nước chấm."
      ],
      "commonMistakes": [
        "Forðast ov tjúkt deiggj."
      ]
    }
  },
  "bun-bo-hue": {
    "summary": "Sterk vjetnamesisk nudlusúpan við neytakjøti, sitrónagrasi og chili.",
    "body": {
      "overview": "Rundar rísnudlur verða borðreiddar í angandi kjøtsoði, ofta við fermenteraðari rækjupasta.",
      "history": "Rætturin verður settur í samband við Huế í mið-Vietnam.",
      "flavor": "Sterkt, fyldigt og við sitrussmakki.",
      "technique": "Lat soðið trekkja við bankaðum sitrónagrasi og smakka til so við og við.",
      "essentials": [
        "500 g neytakjøt til kóking",
        "1,5 l soð",
        "3 stilkar av sitrónagrasi"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2 tímar",
        "ingredients": [
          "500 g neytakjøt til kóking",
          "1,5 l soð",
          "3 stilkar av sitrónagrasi",
          "300 g tjúkkar rísnudlur",
          "chiliolja",
          "fiskasós",
          "rækjupasta eftir smakki"
        ],
        "steps": [
          "Lat kjøtið smákóka í soði við bankaðum sitrónagrasi, til tað er moyrt.",
          "Smakka til við fiskasós, chili og eitt sindur av rækjupasta.",
          "Kóka nudlurnar fyri seg.",
          "Sker kjøtið og borðreið í soðinum við nudlum."
        ]
      },
      "variants": [
        "Siðbundin sløg kunnu eisini hava svínakjøt og aðrar kjøtvørur."
      ],
      "serving": [
        "Borðreið við lime, kryddurtum og leykflísum."
      ],
      "commonMistakes": [
        "Lat ikki ov nógva rækjupasta doyva smakkin av soðinum."
      ]
    }
  },
  "cao-lau": {
    "summary": "Nudlurættur úr Hội An við svínakjøti, kryddurtum og broysknum afturviðmati.",
    "body": {
      "overview": "Fastar nudlur verða borðreiddar við lítlum soði, kryddaðum kjøti og grønmeti.",
      "history": "Cao lầu er tætt knýttur at staðbundnari matgerð í Hội An.",
      "flavor": "Salt, frískur kryddurtasmakkur og bæði bleytt og broyskið.",
      "technique": "Nýt fastar nudlur og kraftmikið steikisoð. Heimavarianturin líkist siðbundna rættinum.",
      "essentials": [
        "300 g tjúkkar rísnudlur",
        "400 g svínakjøt",
        "2 ss sojasós"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2 tímar",
        "ingredients": [
          "300 g tjúkkar rísnudlur",
          "400 g svínakjøt",
          "2 ss sojasós",
          "hvítleykur",
          "200 ml soð",
          "bønuspírar",
          "kryddurtir",
          "broyskið ríspappír"
        ],
        "steps": [
          "Lat svínakjøtið smákóka við sojasós, hvítleyki og soði, til tað er moyrt.",
          "Kóka nudlurnar eftir leiðbeiningini.",
          "Sker kjøtið og být nudlur og grønmeti í skálir.",
          "Lat eitt sindur av steikisoði og broysknum ríspappíri í."
        ]
      },
      "variants": [
        "Heimavarianturin nýtir tøkar nudlur í staðin fyri staðbundnar cao lầu-nudlur."
      ],
      "serving": [
        "Borðreið við frískum kryddurtum og lime eftir smakki."
      ],
      "commonMistakes": [
        "Fyll ikki skálina við soði sum eina súpan."
      ]
    }
  },
  "com-tam": {
    "summary": "Vjetnamesiskt brotið rís, ofta við grillaðari svínakotelett.",
    "body": {
      "overview": "Smá rískorn verða borðreidd við kjøti, súrgaðum grønmeti og dressing úr fiskasós.",
      "history": "Cơm tấm verður serliga sett í samband við suður-Vietnam og Ho Chi Minh-býin.",
      "flavor": "Søtligt, salt, stokið og frískt.",
      "technique": "Marinera kjøtið og ger rísið til fyri seg.",
      "essentials": [
        "300 g brotið rís",
        "4 svínakotelettir",
        "2 ss fiskasós"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min + marinering",
        "ingredients": [
          "300 g brotið rís",
          "4 svínakotelettir",
          "2 ss fiskasós",
          "1 ss sukur",
          "hvítleykur",
          "agurka",
          "súrgað gularót"
        ],
        "steps": [
          "Marinera kotelettirnar í fiskasós, sukri og hvítleyki í køliskápi.",
          "Kóka rísið eftir leiðbeiningini á pakkanum.",
          "Grilla kjøtið, til tað er liðugt.",
          "Borðreið við agurku, súrgaðari gularót og dressing."
        ]
      },
      "variants": [
        "Kann eisini borðreiðast við dampkókaðum eggja- og kjøtpuddingi ella strimlum av svínaskinni."
      ],
      "serving": [
        "Borðreið við nước chấm og várleyksolju."
      ],
      "commonMistakes": [
        "Forðast at brenna sukurríku marinaduna."
      ]
    }
  },
  "bun-rieu": {
    "summary": "Vjetnamesisk rísnudlusúpan við tomati og ofta krabbafyllu.",
    "body": {
      "overview": "Soðið fær súrleika frá tomatum og smakk frá krabba ella øðrum sjómati.",
      "history": "Bún riêu finst í fleiri økis- og staðbundnum sløgum í Vietnam.",
      "flavor": "Súrligt, frískt og umamiríkt.",
      "technique": "Lat tomatsoðið smákóka og lat krabbablandingina varliga í.",
      "essentials": [
        "300 g rísnudlur",
        "1 l soð",
        "400 g tomatar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "300 g rísnudlur",
          "1 l soð",
          "400 g tomatar",
          "200 g krabbakjøt",
          "2 egg",
          "200 g tofu",
          "fiskasós"
        ],
        "steps": [
          "Kóka tomatarnar í soði, til teir eru bleytir.",
          "Blanda krabbakjøt við eggjum og legg smáar skamtar í smákókandi soð.",
          "Lat eggjablandingina verða gjøgnumkókaða og lat tofu í.",
          "Kóka nudlurnar fyri seg og borðreið við soðinum."
        ]
      },
      "variants": [
        "Sløg við sniglum, tofu ella ymiskum kjøtvørum."
      ],
      "serving": [
        "Borðreið við kryddurtum og lime."
      ],
      "commonMistakes": [
        "Rør ikki harðliga, meðan krabbablandingin stívnar."
      ]
    }
  },
  "banh-cuon": {
    "summary": "Tunnar dampkókaðar rísplátur, ofta rullaðar um svínakjøt og soppar.",
    "body": {
      "overview": "Bleytar rísplátur verða fyltar við stoknum kjøti og smátt hakkaðum soppum.",
      "history": "Rætturin er serliga kendur úr norðurvjetnamesiskum morgunmatarsiðum.",
      "flavor": "Bleytt, milt og angandi við salt-súrligari dyppisós.",
      "technique": "Nýt tunt deiggj og stutta dampkóking. Heima kann panna við loki nýtast.",
      "essentials": [
        "150 g rísmjøl",
        "50 g tapiokastívilsi",
        "450 ml vatn"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "150 g rísmjøl",
          "50 g tapiokastívilsi",
          "450 ml vatn",
          "250 g malið svínakjøt",
          "30 g turkaðir træsoppar",
          "leykur",
          "olja"
        ],
        "steps": [
          "Blanda mjøl, stívilsi og vatn og lat deiggið hvíla.",
          "Legg sopparnar á blot og steik við leyki og kjøti, til kjøtið er gjøgnumstokið.",
          "Stoyt tunt lag av deiggi á pannu við eitt sindur av olju, legg lok á og dampkóka, til plátan er føst.",
          "Lyft plátuna varliga úr pannuni, fyll og rulla."
        ]
      },
      "variants": [
        "Bánh cuốn kann eisini borðreiðast uttan kjøtfyllu."
      ],
      "serving": [
        "Borðreið við stoknum skalottuleyki og nước chấm."
      ],
      "commonMistakes": [
        "Steik ikki ríspláturnar broysknar."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
