import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Unreviewed Faroese working drafts, not used by the public locale resolvers.
export const faroeseArticleReview4 = {
  "takoyaki": {
    "summary": "Rundar japanskar smákøkur við høgguslokki, stoknar í serligari pannu.",
    "body": {
      "overview": "Flótandi dashideiggj verður fylt við kókaðum høgguslokki og vent í hálvkúluskapaðum holum.",
      "history": "Takoyaki verður serliga sett í samband við gøtumat í Osaka.",
      "flavor": "Stokið uttan og bleytt og heitt innan.",
      "technique": "Nýt takoyakipannu og vend kúlunum so við og við.",
      "essentials": [
        "150 g hveitimjøl",
        "450 ml dashi",
        "2 egg"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–50 min",
        "ingredients": [
          "150 g hveitimjøl",
          "450 ml dashi",
          "2 egg",
          "150 g kókaður høgguslokkur",
          "várleykur",
          "súrgað ingifer",
          "olja"
        ],
        "steps": [
          "Blanda mjøl, dashi og egg.",
          "Smyr og hita takoyakipannuna.",
          "Stoyt deiggj í og legg høgguslokk og várleyk í.",
          "Vend so við og við við einum pinni, til kúlurnar eru rundar og gjøgnumstoknar."
        ]
      },
      "variants": [
        "Í heimavariantum kunnu rækjur nýtast í staðin fyri høgguslokk."
      ],
      "serving": [
        "Borðreið við takoyakisós, majonesu og bonito."
      ],
      "commonMistakes": [
        "Hav í huga, at miðjan er sera heit við borðreiðslu."
      ]
    }
  },
  "sukiyaki": {
    "summary": "Japanskur grýturættur við tunnum flísum av neytakjøti, tofu og grønmeti í søtligari sojasós.",
    "body": {
      "overview": "Tilfarið verður gjørt til í grunnari grýtu við sojasós, sukri og mirin.",
      "history": "Sukiyaki er ein rótgrógvin japanskur grýturættur við ymiskum staðbundnum matgerðarsiðum.",
      "flavor": "Søtt, salt og fyldigt.",
      "technique": "Ger kjøtið skjótt til í kraftmiklu sósini.",
      "essentials": [
        "400 g tunnar flísar av neytakjøti",
        "200 g tofu",
        "200 g kinakál"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–50 min",
        "ingredients": [
          "400 g tunnar flísar av neytakjøti",
          "200 g tofu",
          "200 g kinakál",
          "100 g soppar",
          "shiratakinudlur",
          "100 ml dashi",
          "4 ss sojasós",
          "3 ss mirin",
          "1 ss sukur"
        ],
        "steps": [
          "Blanda dashi, sojasós, mirin og sukur.",
          "Brúna kjøtið stutt í grýtuni.",
          "Lat sós, tofu, soppar, nudlur og kál í.",
          "Lat smákóka, til grønmetið er moyrt og kjøtið liðugt."
        ]
      },
      "variants": [
        "Kantō- og Kansai-sløgini verða gjørd til á ymiskan hátt."
      ],
      "serving": [
        "Borðreið við rísi og nýt pasteuriserað egg, um tað skal nýtast rátt sum dyppisós."
      ],
      "commonMistakes": [
        "Lat ikki tær tunnu kjøtflísarnar kóka óneyðuga leingi."
      ]
    }
  },
  "shabu-shabu": {
    "summary": "Japansk grýtumáltíð, har tunnar kjøtflísar og grønmeti verða kókað í heitum soði.",
    "body": {
      "overview": "Tilfarið verður gjørt til við borðið og dyppað í sós.",
      "history": "Shabu-shabu er ein kendur japanskur nabemono-rættur, tað er ein grýturættur.",
      "flavor": "Milt soð við frískari ella nøtakendari dyppisós.",
      "technique": "Kóka smáar skamtar av kjøti í heitum soði, til kjøtið er liðugt.",
      "essentials": [
        "400 g tunnar flísar av neytakjøti",
        "1,5 l vatn",
        "kombu"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–50 min",
        "ingredients": [
          "400 g tunnar flísar av neytakjøti",
          "1,5 l vatn",
          "kombu",
          "200 g tofu",
          "kinakál",
          "soppar",
          "ponzu",
          "sesamsós"
        ],
        "steps": [
          "Lat kombu trekkja í vatni og tak tað úr, áðrenn soðið kókar.",
          "Lat tofu, soppar og grønmeti í.",
          "Kóka kjøtflísarnar í smáum skamtum, til tær eru lidnar.",
          "Borðreið við ponzu og sesamsós."
        ]
      },
      "variants": [
        "Sløg við svínakjøti ella sjómati."
      ],
      "serving": [
        "Enda gjarna máltíðina við nudlum í soðinum."
      ],
      "commonMistakes": [
        "Nýt ymisk amboð til rátt og liðugt kjøt."
      ]
    }
  },
  "katsudon": {
    "summary": "Japansk rísskál við paneraðari svínakotelett, leyki og eggi.",
    "body": {
      "overview": "Tonkatsu verður kókað stutt í søt-saltari blanding av dashi og sojasós við eggi.",
      "history": "Katsudon hoyrir til japanska donburi-siðin við tilfari omaná rísi.",
      "flavor": "Fyldigt, søtt-salt og sevjumikið.",
      "technique": "Lat paneraða kjøtið trekkja stutt í sósini, áðrenn eggið stívnar.",
      "essentials": [
        "4 svínakotelettir uttan bein",
        "mjøl",
        "2 egg til panering"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–50 min",
        "ingredients": [
          "4 svínakotelettir uttan bein",
          "mjøl",
          "2 egg til panering",
          "panko",
          "olja",
          "600 g kókað rís",
          "1 leykur",
          "200 ml dashi",
          "3 ss sojasós",
          "2 ss mirin",
          "4 egg"
        ],
        "steps": [
          "Vend kotelettunum í mjøli, eggi og panko.",
          "Steik í olju, til tær eru gjøgnumstoknar, og sker í strimlar.",
          "Kóka leyk í dashi, sojasós og mirin.",
          "Legg kjøtið í sósina, stoyt samanpískað egg omaná og lat tað stívna.",
          "Borðreið omaná heitum rísi."
        ]
      },
      "variants": [
        "Sauce katsudon verður borðreitt við sós uttan eggjablandingina."
      ],
      "serving": [
        "Legg gjarna várleyk omaná."
      ],
      "commonMistakes": [
        "Lat ikki paneringina trekkja so leingi, at hon fer í upploysn."
      ]
    }
  },
  "kung-pao-chicken": {
    "summary": "Rættur úr Sichuan við wokstoknum høsnarunga, turkaðum chili og jarðnøtum.",
    "body": {
      "overview": "Smáir høsnarungabitar verða stoknir skjótt við angandi tilfari og kraftmiklari súr-søtari sós.",
      "history": "Gong bao ji ding er ein klassikari í Sichuan-matgerð við nógvum altjóða matstovuvariantum.",
      "flavor": "Sterkt, nøtakent, súrligt og eitt sindur doyvt av sichuanpipari.",
      "technique": "Ger alt tilfarið klárt, áðrenn wokpannan verður hitað.",
      "essentials": [
        "500 g beinleyst høsnarungalærskjøt",
        "60 g jarðnøtir",
        "turkað chili"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30 min",
        "ingredients": [
          "500 g beinleyst høsnarungalærskjøt",
          "60 g jarðnøtir",
          "turkað chili",
          "1 tsk sichuanpipar",
          "2 ss sojasós",
          "1 ss svart rísedik",
          "1 tsk sukur",
          "maisstívilsi",
          "várleykur",
          "olja"
        ],
        "steps": [
          "Sker høsnarungan í smáar bitar og blanda við eitt sindur av sojasós og stívilsi.",
          "Blanda edik, sukur og restina av sojasósini.",
          "Steik chili og sichuanpipar stutt, lat høsnarungan í og steik hann gjøgnum.",
          "Blanda sós, várleyk og jarðnøtir í."
        ]
      },
      "variants": [
        "Matstovuvariantar kunnu hava papriku ella annað grønmeti."
      ],
      "serving": [
        "Borðreið við dampkókaðum rísi."
      ],
      "commonMistakes": [
        "Lat ikki turkaða chiliið brenna."
      ]
    }
  },
  "xiaolongbao": {
    "summary": "Dampkókaðir kinesiskir deiggjpakkar við kjøtfyllu og heitum soði innaní.",
    "body": {
      "overview": "Stívnað soð verður blandað í fylluna og bráðnar undir dampkókingini.",
      "history": "Xiaolongbao verður serliga sett í samband við Jiangnan og økið kring Shanghai.",
      "flavor": "Sevjumikið, mildliga kryddað og umamiríkt.",
      "technique": "Køl soðgeléina væl og lat deiggið tætt aftur.",
      "essentials": [
        "300 g hveitimjøl",
        "150 ml vatn, umleið",
        "300 g malið svínakjøt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min + køling av soði",
        "ingredients": [
          "300 g hveitimjøl",
          "150 ml vatn, umleið",
          "300 g malið svínakjøt",
          "200 g føst soðgelé",
          "ingifer",
          "sojasós",
          "várleykur"
        ],
        "steps": [
          "Elt mjøl og vatn til slætt deiggj og lat hvíla.",
          "Blanda kjøt við angandi tilfari og bitum av kaldari soðgelé.",
          "Rulla smáar, tunnar deiggjskivur út, fyll og lat aftur við faldum.",
          "Dampkóka í kurv, til kjøtfyllan er gjøgnumstoktin."
        ]
      },
      "variants": [
        "Sløg við krabba og svínakjøti finnast."
      ],
      "serving": [
        "Borðreið við svørtum ediki og ingiferi og lat heita soðið kólna eitt sindur, áðrenn tú etur."
      ],
      "commonMistakes": [
        "Nýt ikki flótandi soð í fylluni og ger ikki hol í deiggið."
      ]
    }
  },
  "char-siu": {
    "summary": "Kantonesiskt ovnstokt svínakjøt við søtligari, blankari glasering.",
    "body": {
      "overview": "Kjøtið verður marinerað við sojasós og angandi kryddi fyri steiking.",
      "history": "Char siu er partur av kantonesiska siu mei-siðinum við stoknum kjøti.",
      "flavor": "Søtt-salt, angandi og stokið.",
      "technique": "Glasera kjøtið móti endanum, so sukrið ikki brennur.",
      "essentials": [
        "700 g svínanakki",
        "2 ss hoisinsós",
        "2 ss sojasós"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 1 tími + marinering",
        "ingredients": [
          "700 g svínanakki",
          "2 ss hoisinsós",
          "2 ss sojasós",
          "1 ss hunangur",
          "1 tsk five spice",
          "hvítleykur"
        ],
        "steps": [
          "Blanda marinaduna og goym ein reinan part til glasering.",
          "Marinera kjøtið í køliskápi í fleiri tímar.",
          "Steik á rist við 200 °C, til kjarnuhitin er í minsta lagi 63 °C, og lat hvíla í minsta lagi tríggjar minuttir.",
          "Pensla við goymdu glaseringini móti endanum og sker í flísar."
        ]
      },
      "variants": [
        "Ymiskir partar av svíninum og ymisk søtievni verða nýtt."
      ],
      "serving": [
        "Borðreið við rísi, nudlum ella í bao."
      ],
      "commonMistakes": [
        "Nýt ikki marinadu, ið hevur nortið við rátt kjøt, sum lidna glasering."
      ]
    }
  },
  "chow-mein": {
    "summary": "Kinesiskur rættur við stoknum hveitinudlum, grønmeti og møguliga kjøti.",
    "body": {
      "overview": "Nudlurnar verða stoknar við sojasós og afturviðmati, og konsistensurin kann vera bleytur ella broyskin.",
      "history": "Chow mein hevur mong snið í kinesiskari matgerð og altjóða kinesiskum matstovum.",
      "flavor": "Stokið, salt og angandi.",
      "technique": "Kóka nudlurnar til júst moyrar og steik í smáum skamtum.",
      "essentials": [
        "350 g eggjanudlur",
        "250 g høsnarungi",
        "150 g kál"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30 min",
        "ingredients": [
          "350 g eggjanudlur",
          "250 g høsnarungi",
          "150 g kál",
          "1 gularót",
          "bønuspírar",
          "2 ss sojasós",
          "1 ss ostrusós",
          "olja"
        ],
        "steps": [
          "Kóka nudlurnar eftir leiðbeiningini og lat vatnið renna frá.",
          "Sker grønmeti og høsnarunga í tunnar bitar.",
          "Steik høsnarungan gjøgnum og lat grønmetið í.",
          "Blanda nudlur og sós í og steik skjótt við nógvum hita."
        ]
      },
      "variants": [
        "Sløg við broysknum nudlum, sjómati ella tofu."
      ],
      "serving": [
        "Borðreið beinanvegin úr wokpannuni."
      ],
      "commonMistakes": [
        "Fyll ikki pannuna ov nógv, so nudlurnar verða dampkókaðar."
      ]
    }
  },
  "wonton-soup": {
    "summary": "Kinesisk súpan við smáum fyltum deiggjpakkum í klárum soði.",
    "body": {
      "overview": "Tunnar wontondeiggjørk verða fyltar við kjøti ella rækjum og kókaðar.",
      "history": "Wontonsúpan finst í fleiri kinesiskum økissiðum, millum annað kantonesiskari nudlusúpan.",
      "flavor": "Milt, angandi og fyldigt við bleytum deiggjpakkum.",
      "technique": "Lat ørkini væl aftur og kóka wonton fyri seg, um soðið skal vera klárt.",
      "essentials": [
        "24 wontonørk",
        "250 g malið svínakjøt",
        "100 g rækjur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "24 wontonørk",
          "250 g malið svínakjøt",
          "100 g rækjur",
          "ingifer",
          "sojasós",
          "1 l høsnarungasoð",
          "pak choi",
          "várleykur"
        ],
        "steps": [
          "Hakka rækjurnar smátt og blanda við kjøti, ingiferi og sojasós.",
          "Fyll wontonørkini og lat kantarnar aftur við eitt sindur av vatni.",
          "Kóka wonton, til fyllan er gjøgnumstoktin.",
          "Hita soð við pak choi og borðreið wonton í súpuni við várleyki."
        ]
      },
      "variants": [
        "Hongkong-slagið verður ofta borðreitt við tunnum eggjanudlum."
      ],
      "serving": [
        "Borðreið við várleyki og møguliga chiliolju."
      ],
      "commonMistakes": [
        "Fyll ikki tey tunnu ørkini ov nógv."
      ]
    }
  },
  "sweet-and-sour-pork": {
    "summary": "Kinesiskur rættur við broysknum stoknum svínakjøti í søtari og súrligari sós.",
    "body": {
      "overview": "Kjøtbitar verða paneraðir og stoknir, áðrenn teir skjótt verða blandaðir við sós og grønmeti.",
      "history": "Kantonesiska slagið gu lou yuk er vorðið vanligt á kinesiskum matstovum kring heimin.",
      "flavor": "Søtt, súrligt og broyskið við sevjumiklum kjøti.",
      "technique": "Blanda kjøtið í sósina beint fyri borðreiðslu.",
      "essentials": [
        "500 g svínakjøt í bitum",
        "1 egg",
        "maisstívilsi"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min",
        "ingredients": [
          "500 g svínakjøt í bitum",
          "1 egg",
          "maisstívilsi",
          "1 paprika",
          "1 leykur",
          "150 g ananas",
          "3 ss edikur",
          "2 ss sukur",
          "2 ss ketchup",
          "olja"
        ],
        "steps": [
          "Vend kjøtinum í eggi og stívilsi.",
          "Steik í smáum skamtum, til kjøtið er gullinbrúnt og gjøgnumstokið.",
          "Steik papriku og leyk, lat ananas, edik, sukur og ketchup í.",
          "Lat sósina tjúkna eitt sindur og blanda kjøtið í beint fyri borðreiðslu."
        ]
      },
      "variants": [
        "Sløg við høsnarunga ella øðrum fruktum finnast, og ananas er ikki krav."
      ],
      "serving": [
        "Borðreið við rísi."
      ],
      "commonMistakes": [
        "Lat ikki broyskna kjøtið liggja leingi í sósini."
      ]
    }
  },
  "enchiladas": {
    "summary": "Maistortillur við fyllu og chilisós.",
    "body": {
      "overview": "Tortillurnar verða fyltar, rullaðar og lagdar undir sós.",
      "history": "Enchiladas finnast í mongum meksikonskum økissiðum.",
      "flavor": "Fyldigt, mildliga súrligt og kryddað.",
      "technique": "Hita tortillurnar, so tær verða bleytar, áðrenn tær verða rullaðar.",
      "essentials": [
        "12 maistortillur",
        "400 g kókaður høsnarungi",
        "400 ml reyð enchiladasós"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min",
        "ingredients": [
          "12 maistortillur",
          "400 g kókaður høsnarungi",
          "400 ml reyð enchiladasós",
          "150 g ostur",
          "1 leykur"
        ],
        "steps": [
          "Hita tortillurnar stutt.",
          "Fyll við høsnarunga og rulla saman.",
          "Legg í form við sós og osti.",
          "Baka við 190 °C, til alt er heitt ígjøgnum."
        ]
      },
      "variants": [
        "Enchiladas verdes við grønari tomatillosós."
      ],
      "serving": [
        "Borðreið við leyki og crema."
      ],
      "commonMistakes": [
        "Nýt ikki turrar tortillur, ið brotna."
      ]
    }
  },
  "burrito": {
    "summary": "Hveititortilla rullað um kjøt, bønir ella aðra fyllu.",
    "body": {
      "overview": "Ein stór, bleyt tortilla fjalir eina kraftmikla fyllu.",
      "history": "Burrito verður sett í samband við Norðurmeksiko og hevur fingið mong snið í USA.",
      "flavor": "Bleytt, fyldigt og kryddað.",
      "technique": "Hita tortilluna og legg síðurnar inn, áðrenn hon verður rullað.",
      "essentials": [
        "4 stórar hveititortillur",
        "300 g kókaðar bønir",
        "300 g malið kjøt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30 min",
        "ingredients": [
          "4 stórar hveititortillur",
          "300 g kókaðar bønir",
          "300 g malið kjøt",
          "1 leykur",
          "spískumman",
          "salsa"
        ],
        "steps": [
          "Steik leyk og malið kjøt, til kjøtið er gjøgnumstokið.",
          "Lat krydd og bønir í.",
          "Hita tortillurnar.",
          "Být fyllu og salsa og rulla tætt saman."
        ]
      },
      "variants": [
        "Mission-burrito hevur ofta rís og fleiri sløg av afturviðmati."
      ],
      "serving": [
        "Borðreið við salsa."
      ],
      "commonMistakes": [
        "Forðast ov nógva váta fyllu."
      ]
    }
  },
  "tamales": {
    "summary": "Dampkókaðir pakkar úr maisdeiggi við saltari ella søtari fyllu.",
    "body": {
      "overview": "Masa verður smurt á maisbløð ella bananbløð, fylt og dampkókað.",
      "history": "Tamales hava røtur í Mesoamerika frá tíðini fyri Kolumbus og eru týdningarmikil í mongum veitslusiðum.",
      "flavor": "Bleytt maisdeiggj við angandi fyllu.",
      "technique": "Nýt masa harina til tamales og dampkóka, til deiggið sleppur blaðnum.",
      "essentials": [
        "300 g masa harina",
        "250–350 ml soð",
        "100 g bleytt feitt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2 tímar",
        "ingredients": [
          "300 g masa harina",
          "250–350 ml soð",
          "100 g bleytt feitt",
          "1 tsk bakipulvur",
          "300 g kókaður høsnarungi",
          "salsa",
          "turkað maisbløð"
        ],
        "steps": [
          "Legg maisbløðini á blot í heitum vatni.",
          "Píska feittið og blanda við masa harina, bakipulvuri og soði til bleytt deiggj.",
          "Smyr deiggj á bløðini, legg høsnarunga og salsa á og legg saman.",
          "Dampkóka í umleið 60–90 minuttir, til deiggið er fast og sleppur bløðunum."
        ]
      },
      "variants": [
        "Tamales við mole, chili ella søtari fyllu."
      ],
      "serving": [
        "Tak blaðið burtur fyri borðreiðslu."
      ],
      "commonMistakes": [
        "Lat ikki dampgrýtuna kóka turra."
      ]
    }
  },
  "chilaquiles": {
    "summary": "Maistortilluflísar blandaðar við reyðari ella grønari sós.",
    "body": {
      "overview": "Broysknir tortillubitar verða partvíst bleyttir í heitari salsa.",
      "history": "Chilaquiles er ein kendur meksikonskur morgunmatarrættur.",
      "flavor": "Broyskið og bleytt, súrligt og kryddað.",
      "technique": "Blanda flísarnar í beint fyri borðreiðslu, so tær framvegis eru eitt sindur broysknar.",
      "essentials": [
        "200 g tortilluflísar",
        "400 ml salsa roja ella verde",
        "4 egg"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 20 min",
        "ingredients": [
          "200 g tortilluflísar",
          "400 ml salsa roja ella verde",
          "4 egg",
          "100 g queso fresco",
          "crema",
          "leykur"
        ],
        "steps": [
          "Hita salsa í pannu.",
          "Steik eggini fyri seg.",
          "Blanda flísarnar í heitu sósina.",
          "Legg egg, ost, crema og leyk omaná."
        ]
      },
      "variants": [
        "Reyð og grøn sløg við eggi ella høsnarunga."
      ],
      "serving": [
        "Borðreið beinanvegin."
      ],
      "commonMistakes": [
        "Lat ikki flísarnar kóka leingi, um tú vilt hava tær broysknar."
      ]
    }
  },
  "mole-poblano": {
    "summary": "Meksikonsk sós við turkaðum chili, fræi, kryddi og ofta sjokulátu.",
    "body": {
      "overview": "Ymisk ristað tilfar verður malið og kókað saman til eina samansetta sós.",
      "history": "Mole poblano verður serliga sett í samband við Puebla. Frásagnirnar um upprunan eru ymiskar.",
      "flavor": "Djúpur smakkur, kryddaður, eitt sindur beiskur og søtligur.",
      "technique": "Rista chili varliga og lat sósina smákóka.",
      "essentials": [
        "4 turkað anchochili",
        "2 turkað pasillachili",
        "30 g sesamfræ"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 75 min",
        "ingredients": [
          "4 turkað anchochili",
          "2 turkað pasillachili",
          "30 g sesamfræ",
          "40 g mandlur",
          "1 leykur",
          "2 hvítleyksgeirar",
          "1 tomatur",
          "400 ml soð",
          "20 g myrk sjokuláta",
          "kanel",
          "600 g kókaður høsnarungi"
        ],
        "steps": [
          "Tak stilkar og fræ úr chili, rista stutt og legg á blot.",
          "Rista fræ og mandlur og steik leyk, hvítleyk og tomat.",
          "Blanda við chili, soði og kryddi til slætta sós.",
          "Lat sósina smákóka, rør sjokulátu í og hita høsnarungan í henni."
        ]
      },
      "variants": [
        "Uppskriftin er ein einfaldur heimavariantur av einum víðfevndum sósusiði."
      ],
      "serving": [
        "Borðreið við rísi og sesamfræi."
      ],
      "commonMistakes": [
        "Lat ikki chiliið brenna ella sjokulátuna doyva hinar smakkirnar."
      ]
    }
  },
  "ceviche": {
    "summary": "Fiskur ella sjómatur við sitrusfrukt, leyki og chili.",
    "body": {
      "overview": "Í klassiskum sløgum verður ráur fiskur marineraður í sitrussaft. Sýran broytir konsistensin, men ger ikki fiskin mikrobiologiskt tryggan.",
      "history": "Ceviche hevur serliga stóran týdning í Peru og finst í ymiskum sniðum fram við strondunum í Latínamerika, millum annað í Meksiko.",
      "flavor": "Frískt, súrligt, salt og angandi.",
      "technique": "Halt sjómatin kaldan. Hesin heimavarianturin nýtir gjøgnumkókaðar rækjur.",
      "essentials": [
        "400 g kókaðar, køldar rækjur",
        "4 lime",
        "1 reyðleykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 20 min",
        "ingredients": [
          "400 g kókaðar, køldar rækjur",
          "4 lime",
          "1 reyðleykur",
          "chili",
          "koriander",
          "1 agurka",
          "salt"
        ],
        "steps": [
          "Sker leyk og agurku í smáar bitar.",
          "Blanda limesaft, chili og salt.",
          "Blanda tær køldu, kókaðu rækjurnar og grønmetið í.",
          "Halt kalt og borðreið beinanvegin við koriander."
        ]
      },
      "variants": [
        "Peruansk sløg við fiski og meksikonsk sløg við rækjum, tomati ella avokado."
      ],
      "serving": [
        "Borðreið við tostadas ella, á peruanskan hátt, maisi og søteplum."
      ],
      "commonMistakes": [
        "Rokna ikki við, at limesaft drepur sníkar ella sjúkuelvandi bakteriur."
      ]
    }
  },
  "lahmacun": {
    "summary": "Tunt flatbreyð við kryddaðum malnum kjøti, tomati og kryddurtum.",
    "body": {
      "overview": "Fínthakkað kjøtblanding verður býtt omaná tunt deiggj og bakað við nógvum hita.",
      "history": "Lahmacun er vanligt í Turkalandi, við økissløgum millum annað í Gaziantep og Şanlıurfa.",
      "flavor": "Broysknir kantar, sevjumikil fylla og angandi krydd.",
      "technique": "Rulla deiggið tunt út og nýt tunt lag av fyllu.",
      "essentials": [
        "300 g hveitimjøl",
        "170 ml vatn",
        "salt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "300 g hveitimjøl",
          "170 ml vatn",
          "salt",
          "250 g malið lambs- ella neytakjøt",
          "1 tomatur",
          "1 leykur",
          "persilla",
          "paprikapulvur"
        ],
        "steps": [
          "Elt mjøl, vatn og salt til slætt deiggj og lat hvíla.",
          "Hakka grønmetið smátt og blanda við kjøti og kryddi.",
          "Být deiggið í seks partar, rulla tunt út og být kjøtblandingina omaná.",
          "Baka við 240–250 °C, til deiggið er gullinbrúnt og kjøtfyllan gjøgnumstokt."
        ]
      },
      "variants": [
        "Krydd og nøgdin av hvítleyki eru ymisk eftir øki."
      ],
      "serving": [
        "Borðreið við persillu, leyki og sitrón."
      ],
      "commonMistakes": [
        "Legg ikki tjúkt, vátt lag av fyllu á."
      ]
    }
  },
  "manti": {
    "summary": "Smáir turkiskir deiggjpakkar við kjøtfyllu, ofta við hvítleyksjogurti.",
    "body": {
      "overview": "Tunnir deiggjbitar verða fyltir, latnir aftur og kókaðir, áðrenn sós verður latin í.",
      "history": "Kayseri er serliga kent fyri smáar mantı, meðan størri sløg finnast í øðrum økjum.",
      "flavor": "Bleytt deiggj, sevjumikil fylla og súrligt jogurt.",
      "technique": "Hav deiggið fjalt, meðan tú formar smáar pakkar.",
      "essentials": [
        "300 g hveitimjøl",
        "1 egg",
        "vatn og salt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "300 g hveitimjøl",
          "1 egg",
          "vatn og salt",
          "250 g malið kjøt",
          "1 lítil leykur",
          "300 g jogurt",
          "2 hvítleyksgeirar",
          "smør",
          "paprikaflakar"
        ],
        "steps": [
          "Elt mjøl, egg, vatn og salt til fast deiggj og lat hvíla.",
          "Blanda malið kjøt við rivnum leyki og salti.",
          "Rulla deiggið út, sker í smáar fýrkantar, fyll og lat tætt aftur.",
          "Kóka, til deiggið er moyrt og kjøtið gjøgnumstokið, og legg hvítleyksjogurt og paprikasmør omaná."
        ]
      },
      "variants": [
        "Kayseri mantısı og størri hingel-sløg."
      ],
      "serving": [
        "Borðreið heitt við køldum jogurti."
      ],
      "commonMistakes": [
        "Fyll ikki teir smáu deiggjpakkarnar ov nógv."
      ]
    }
  },
  "doner": {
    "summary": "Turkisk kebab úr kjøti stoknum á einum standandi spjóti, ið melur runt.",
    "body": {
      "overview": "Kjøtið verður skorið í tunnar flísar, so hvørt sum yvirflatan verður stoktin.",
      "history": "Döner er ein rótgrógvin turkiskur kjøt- og gøtumatsiður og verður eisini borðreitt á tallerki.",
      "flavor": "Stokið, sevjumikið og kryddað.",
      "technique": "Heimavarianturin nýtir tunnar kjøtflísar á heitari pannu, ikki eitt spjót, ið melur runt.",
      "essentials": [
        "600 g beinleyst høsnarungalærskjøt",
        "2 ss jogurt",
        "1 ss olja"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30 min + marinering",
        "ingredients": [
          "600 g beinleyst høsnarungalærskjøt",
          "2 ss jogurt",
          "1 ss olja",
          "paprikapulvur",
          "spískumman",
          "hvítleykur",
          "salt",
          "breyð og salat"
        ],
        "steps": [
          "Sker høsnarungan í tunnar strimlar.",
          "Marinera við jogurti, olju og kryddi í køliskápi.",
          "Steik í smáum skamtum við nógvum hita, til kjøtið er gjøgnumstokið.",
          "Borðreið í breyði ella á tallerki við salati."
        ]
      },
      "variants": [
        "Döner úr lambskjøti, neytakjøti ella høsnarunga og dürüm í rullaðum flatbreyði."
      ],
      "serving": [
        "Borðreið við leyki, tomati og sós eftir ynski."
      ],
      "commonMistakes": [
        "Fyll ikki pannuna ov nógv og nýt ikki ráa marinadu sum sós."
      ]
    }
  },
  "kofte": {
    "summary": "Turkiskir kjøtbollar ella kjøtkøkur, ofta grillað.",
    "body": {
      "overview": "Malið kjøt verður formað við leyki og kryddi, og blandingin er ymisk eftir øki.",
      "history": "Turkaland hevur fleiri staðbundnar köfte-siðir, millum annað í Tekirdağ og Burdur.",
      "flavor": "Sevjumikið, stokið og angandi.",
      "technique": "Forma javnstórar køkur og steik, til tær eru gjøgnumstoknar.",
      "essentials": [
        "500 g malið kjøt",
        "1 lítil leykur",
        "2 ss breyðmolar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min",
        "ingredients": [
          "500 g malið kjøt",
          "1 lítil leykur",
          "2 ss breyðmolar",
          "persilla",
          "spískumman",
          "pipar",
          "salt"
        ],
        "steps": [
          "Rív leykin og blanda við kjøti og kryddi.",
          "Forma smáar, flatar kjøtkøkur.",
          "Lat hvíla kalt í 20 minuttir.",
          "Grilla ella steik á pannu, til kjøtið er gjøgnumstokið."
        ]
      },
      "variants": [
        "Şiş köfte á spjóti og İzmir köfte við tomatsós."
      ],
      "serving": [
        "Borðreið við salati, breyði ella piyaz."
      ],
      "commonMistakes": [
        "Steik ikki við so nógvum hita, at yvirflatan brennur, áðrenn miðjan er liðug."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
