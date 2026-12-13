import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Unreviewed Faroese working drafts, not used by the public locale resolvers.
export const faroeseArticleReview10 = {
  "philly-cheesesteak": {
    "summary": "Heitt smyrjibreyð við tunnum flísum av neytakjøti og bráðnaðum osti.",
    "body": {
      "overview": "Kjøtið verður stokið skjótt á heitari plátu og lagt í avlangt breyð við osti og møguliga leyki.",
      "history": "Smyrjibreyðið verður sett í samband við Philadelphia og kjøtbreyðið hjá Pat Olivieri frá umleið 1930. Ostur gjørdist partur av rættinum seinni.",
      "flavor": "Sevjumikið, salt og fyldigt.",
      "technique": "Sker kjøtið sera tunt og steik í smáum skamtum.",
      "essentials": [
        "500 g entrecôte í tunnum flísum",
        "1 stórur leykur",
        "150 g provolone ella annar ostur, ið bráðnar væl"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 25 min",
        "ingredients": [
          "500 g entrecôte í tunnum flísum",
          "1 stórur leykur",
          "150 g provolone ella annar ostur, ið bráðnar væl",
          "4 avlong bleyt rundstykki",
          "olja",
          "salt og pipar"
        ],
        "steps": [
          "Sker leykin í flísar og steik, til hann er bleytur.",
          "Steik tunnu kjøtflísarnar skjótt á heitari plátu ella pannu, til tær eru lidnar.",
          "Být ostin oman á kjøtið og lat hann bráðna.",
          "Fyll heit breyð við kjøti, osti og møguliga stoknum leyki."
        ]
      },
      "variants": [
        "Provolone, amerikanskur smeltiostur og Cheez Whiz eru vanlig val."
      ],
      "serving": [
        "Borðreið beinanvegin í breyðinum."
      ],
      "commonMistakes": [
        "Nýt ikki tjúkk kjøtstykki, ið gera breyðið torført at eta."
      ]
    }
  },
  "lomo-saltado": {
    "summary": "Peruanskur wokrættur við neytakjøti, leyki, tomati og pommes frites.",
    "body": {
      "overview": "Kjøt og grønmeti verða stokkin skjótt við nógvum hita, sojasós og ediki.",
      "history": "Lomo saltado vísir kinesiska ávirkan á matmentanina í Lima.",
      "flavor": "Stokið, salt og frískt við mildum súrleika.",
      "technique": "Steik kjøtið í smáum skamtum og blanda tomatarnar í móti endanum.",
      "essentials": [
        "500 g neytabúffkjøt",
        "500 g epli ella pommes frites",
        "1 reyður leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min",
        "ingredients": [
          "500 g neytabúffkjøt",
          "500 g epli ella pommes frites",
          "1 reyður leykur",
          "2 tomatar",
          "1 ají amarillo ella mild chili",
          "2 ss sojasós",
          "1 ss edikur",
          "olja",
          "kókað rís"
        ],
        "steps": [
          "Ger pommes frites til fyri seg.",
          "Sker kjøt, leyk og tomat í strimlar ella bátar.",
          "Steik kjøtið skjótt á heitari pannu, til tað er liðugt. Steik leyk og chili.",
          "Blanda tomat, kjøt, sojasós og edik í. Borðreið við pommes frites og rísi."
        ]
      },
      "variants": [
        "Høsnarungi ella soppar kunnu nýtast í heimavariantum."
      ],
      "serving": [
        "Borðreið beinanvegin við rísi og broysknum eplum."
      ],
      "commonMistakes": [
        "Fyll ikki pannuna ov nógv, so kjøtið kókar í egnari vætu."
      ]
    }
  },
  "aji-de-gallina": {
    "summary": "Kremutur peruanskur høsnarungarættur við gulum chili og sós, ið er javnað við breyði.",
    "body": {
      "overview": "Rivin høsnarungi verður blandaður við sós úr ají amarillo, mjólk, breyði og angandi tilfari.",
      "history": "Rætturin hoyrir til kreolsku matgerðina í Lima við peruanskum og sponskum matsiðum.",
      "flavor": "Mildliga sterkt, kremut og fyldigt.",
      "technique": "Nýt ají amarillo fyri eyðkendan smakk og tillaga nøgdina eftir styrki.",
      "essentials": [
        "600 g høsnarungafilet",
        "1 leykur",
        "2 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "600 g høsnarungafilet",
          "1 leykur",
          "2 hvítleyksgeirar",
          "2–3 ss ají amarillo-mauk",
          "3 breyðflísar",
          "250 ml mjólk",
          "200 ml høsnarungasoð",
          "4 kókað epli",
          "2 harðkókað egg",
          "olivin"
        ],
        "steps": [
          "Lat høsnarungan smákóka í soði, til kjarnuhitin er í minsta lagi 74 °C, og rív hann í strimlar.",
          "Legg breyðið á blot í mjólk og mosa til javna blanding.",
          "Steik leyk, hvítleyk og chilimauk og lat breyðblanding og soð í so við og við.",
          "Blanda høsnarungan í og lat smákóka, til sósin er fyldig. Borðreið við eplum, eggjum og olivin."
        ]
      },
      "variants": [
        "Summi sløg nýta valnøtir ella ost í sósini."
      ],
      "serving": [
        "Borðreið við hvítum rísi og kókaðum eplum."
      ],
      "commonMistakes": [
        "Lat ikki mjólkarblandingina brenna ella kóka turra."
      ]
    }
  },
  "anticuchos": {
    "summary": "Peruansk grillspjót, siðbundið við neytahjarta marineraðum í ají panca.",
    "body": {
      "overview": "Smá kjøtstykki verða marinerað í kryddi og ediki fyri grilling.",
      "history": "Anticuchos er ein kendur partur av matmentanini í Lima við afroperuanskari ávirkan.",
      "flavor": "Stokið, angandi og eitt sindur súrligt.",
      "technique": "Reinsa kjøtið og sker í javnstór stykki. Grilla við stýrdum hita.",
      "essentials": [
        "600 g reinsað neytahjarta",
        "2 ss ají panca-mauk",
        "2 ss edikur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 35 min + marinering",
        "ingredients": [
          "600 g reinsað neytahjarta",
          "2 ss ají panca-mauk",
          "2 ss edikur",
          "3 hvítleyksgeirar",
          "1 tsk spískumman",
          "olja",
          "salt",
          "epli"
        ],
        "steps": [
          "Tak grovar hinnur burtur og sker kjøtið í javnstórar bitar.",
          "Blanda chilimauk, edik, hvítleyk, spískumman og olju og marinera í køliskápi.",
          "Set kjøtið á spjót og grilla, til tað er gjøgnumstokið, í minsta lagi 71 °C fyri innvøl.",
          "Borðreið við kókaðum eplum. Blaka ráa marinadu burtur."
        ]
      },
      "variants": [
        "Vanligt neytabúffkjøt kann nýtast í einum tillagaðum slagi."
      ],
      "serving": [
        "Borðreið við eplum, maisi og chilisós."
      ],
      "commonMistakes": [
        "Nýt ikki ráa marinadu sum lidna sós."
      ]
    }
  },
  "empanadas": {
    "summary": "Fylt deiggjbakstur, bakaður ella friterður. Her eitt argentinskt íblást kjøtslag.",
    "body": {
      "overview": "Rundar deiggjflísar verða lagdar um kølda fyllu og latnar aftur fyri steiking.",
      "history": "Empanadas hava mong latínamerikansk matsiðir. Í Argentina eru fylla og skap ymisk eftir øki.",
      "flavor": "Broyskið ella moyrt deiggj við sevjumiklari, kryddaðari fyllu.",
      "technique": "Køl fylluna og lat deiggjkantarnar væl aftur.",
      "essentials": [
        "350 g hveitimjøl",
        "80 g smør",
        "150 ml vatn, umleið"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 12 empanadas",
        "time": "uml. 75 min",
        "ingredients": [
          "350 g hveitimjøl",
          "80 g smør",
          "150 ml vatn, umleið",
          "400 g malið kjøt",
          "2 leykir",
          "paprikapulvur",
          "spískumman",
          "2 harðkókað egg",
          "1 egg til pensling"
        ],
        "steps": [
          "Blanda mjøl, smør, vatn og salt til smidligt deiggj og lat hvíla í kulda.",
          "Steik leyk og malið kjøt, til kjøtið er gjøgnumstokið, krydda, køl og blanda við hakkaðum kókaðum eggi.",
          "Rulla deiggið út og sker rundar bitar. Fyll og legg kantarnar tætt saman.",
          "Pensla við eggi og baka við 200 °C, til pakkarnir eru gullinbrúnir og heitir ígjøgnum."
        ]
      },
      "variants": [
        "Sløg við osti, høsnarunga, maisi ella grønmeti finnast."
      ],
      "serving": [
        "Borðreið flógvar sum smárætt ella máltíð."
      ],
      "commonMistakes": [
        "Nýt ikki ov váta ella heita fyllu."
      ]
    }
  },
  "asado": {
    "summary": "Suðuramerikanskur grillsiður við kjøti, ið verður stokið yvir glóðum.",
    "body": {
      "overview": "Ymisk kjøtstykki verða grillað við stýrdum hita. Asado merkir eisini felags máltíðina.",
      "history": "Í Argentina er asado tætt knýtt at gauchomentan og felagsmáltíðum.",
      "flavor": "Stokið, sevjumikið og við týðiligum kjøtsmakki.",
      "technique": "Nýt støðugar gløður og tillaga tíð og hita til hvørt kjøtstykki.",
      "essentials": [
        "800 g neytakjøt, til dømis entrecôte",
        "grovt salt",
        "persilla"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "800 g neytakjøt, til dømis entrecôte",
          "grovt salt",
          "persilla",
          "2 hvítleyksgeirar",
          "3 ss reyðvínedikur",
          "5 ss olivinolja",
          "oregano"
        ],
        "steps": [
          "Ger chimichurri úr hakkaðari persillu, hvítleyki, ediki, olju og oregano.",
          "Ger grillina klára við beinleiðis og óbeinleiðis hita.",
          "Salta kjøtið og grilla til tryggan kjarnuhita eftir ynski, heil neytakjøtstykki í minsta lagi 63 °C við trimum minuttum av hvíld.",
          "Lat kjøtið hvíla og borðreið í flísum við chimichurri."
        ]
      },
      "variants": [
        "Siðbundið asado kann hava riv, pylsur og innvøl. Uppskriftin er ein einfaldur heimavariantur."
      ],
      "serving": [
        "Borðreið við breyði, salati og chimichurri."
      ],
      "commonMistakes": [
        "Lat ikki logarnar brenna kjøtið uttan, meðan tað enn er óliðugt innan."
      ]
    }
  },
  "pastel-de-choclo": {
    "summary": "Kilienskur ovnrættur við malnum maisi oman á kryddaða kjøtfyllu.",
    "body": {
      "overview": "Fylla úr kjøti og leyki, ofta við høsnarunga, eggjum og olivin, verður dekkað við maismos og bakað.",
      "history": "Pastel de choclo er ein siðbundin kilienskur rættur, har maisur hevur ein týðandi leiklut.",
      "flavor": "Søtligur maisur, fyldigt kjøt og mildur kryddurtasmakkur omaná.",
      "technique": "Kóka maisblandingina inn, áðrenn hon verður býtt oman á fylluna.",
      "essentials": [
        "700 g maiskorn",
        "100 ml mjólk",
        "basilikum"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 75 min",
        "ingredients": [
          "700 g maiskorn",
          "100 ml mjólk",
          "basilikum",
          "400 g malið kjøt",
          "2 leykir",
          "200 g kókaður høsnarungi",
          "2 harðkókað egg",
          "svart olivin",
          "spískumman",
          "olja"
        ],
        "steps": [
          "Steik leyk og malið kjøt, til kjøtið er gjøgnumstokið, og krydda við spískummani.",
          "Mosa mais við mjólk og basilikum og kóka til tjúkt mos.",
          "Být kjøtfyllu, høsnarunga, egg og olivin í eldfastan form. Dekka við maismosi.",
          "Baka við 200 °C, til rætturin er gullinbrúnur og heitur ígjøgnum, í minsta lagi 74 °C í miðjuni."
        ]
      },
      "variants": [
        "Rosinur og eitt sindur av sukri omaná eru í summum sløgum."
      ],
      "serving": [
        "Borðreið heitt, gjarna við tomatsalati."
      ],
      "commonMistakes": [
        "Nýt ikki so tunt maismos, at tað rennur inn í fylluna."
      ]
    }
  },
  "kibbeh": {
    "summary": "Kryddaður rættur úr bulguri og kjøti, ofta formaður til fyltar, stoknar kroketur.",
    "body": {
      "overview": "Bulgur og fínt malið kjøt mynda eitt skel um kryddaða kjøtfyllu. Hesin heimavarianturin verður bakaður í formi.",
      "history": "Kibbeh hevur sterkar siðir millum annað í Sýria og Libanon, við mongum sniðum og matgerðarháttum.",
      "flavor": "Nøtakent, angandi og fyldigt.",
      "technique": "Nýt fínt bulgur og trýst løgini javnt saman uttan at trýsta ov fast.",
      "essentials": [
        "200 g fínt bulgur",
        "500 g malið lambs- ella neytakjøt",
        "2 leykir"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 75 min",
        "ingredients": [
          "200 g fínt bulgur",
          "500 g malið lambs- ella neytakjøt",
          "2 leykir",
          "50 g pinjukjarnar",
          "allehánda",
          "spískumman",
          "salt",
          "olja"
        ],
        "steps": [
          "Legg bulgurið á blot eftir leiðbeiningini og kroyst ov nógva vætu úr.",
          "Blanda helvtina av kjøtinum við bulguri, fínt rivnum leyki og kryddi.",
          "Steik restina av kjøtinum við hakkaðum leyki, kryddi og pinjukjarnum, til kjøtið er gjøgnumstokið.",
          "Být helvtina av bulgurblandingini í smurdan form, legg fylluna á og dekka við restini. Pensla við olju.",
          "Baka við 190 °C, til yvirflatan er gullinbrún og kjøtblandingin er í minsta lagi 71 °C."
        ]
      },
      "variants": [
        "Friterð kibbeh og kibbeh í jogurtsós eru onnur sløg."
      ],
      "serving": [
        "Borðreið við jogurti og fattoush."
      ],
      "commonMistakes": [
        "Nýt ikki grovt bulgur uttan at tillaga deiggið."
      ]
    }
  },
  "fattoush": {
    "summary": "Frískt levantinskt salat við broysknum flatbreyði, grønmeti og sumak.",
    "body": {
      "overview": "Tomatur, agurka og kryddurtir verða blandað við súrligari dressing og ristaðum breyðbitum.",
      "history": "Fattoush er kent úr levantinskari matmentan, millum annað Libanon, og er ein háttur at nýta breyðleivdir.",
      "flavor": "Frískt, súrligt, við kryddurtasmakki og broyskið.",
      "technique": "Lat breyðið í beint fyri borðreiðslu, so tað verður verandi broyskið.",
      "essentials": [
        "2 pítubreyð",
        "3 tomatar",
        "1 agurka"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 25 min",
        "ingredients": [
          "2 pítubreyð",
          "3 tomatar",
          "1 agurka",
          "6 radisur",
          "1 hjartasalat",
          "persilla",
          "mynta",
          "2 ss sitrónsaft",
          "3 ss olivinolja",
          "1 tsk sumak"
        ],
        "steps": [
          "Rív breyðið í bitar, vend við eitt sindur av olju og rista í ovni, til tað er broyskið.",
          "Vaska og sker grønmetið og hakka kryddurtirnar.",
          "Píska sitrónsaft, olju, sumak og salt til dressing.",
          "Blanda salatið við dressingini og vend breyðinum í við borðreiðslu."
        ]
      },
      "variants": [
        "Granateplamolass kann geva eyka súrleika og søtleika."
      ],
      "serving": [
        "Borðreið afturvið grillmati ella meze."
      ],
      "commonMistakes": [
        "Lat ikki breyðið liggja leingi í dressingini."
      ]
    }
  },
  "masgouf": {
    "summary": "Irakskur grillrættur úr heilum fiski, ið er skorin upp og lagdur flatur, siðbundið feskvatnsfiskur sum karpa.",
    "body": {
      "overview": "Fiskurin verður latin upp og stoktur spakuliga nær við gløður. Heima kann hann gerast til á grilli við loki.",
      "history": "Masgouf verður serliga settur í samband við Bagdad og ánna Tigris og ofta nevndur irakski tjóðarrætturin.",
      "flavor": "Sevjumikil fiskur við ristaðari yvirflatu og frískum sitrussmakki.",
      "technique": "Nýt óbeinleiðis grillhita og tillaga steikitíðina til tjúkdina á fiskinum.",
      "essentials": [
        "1 heil reinsað karpa ella annar hóskandi heilur fiskur (uml. 1,2 kg)",
        "2 ss olja",
        "1 tsk gurkemeia"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "1 heil reinsað karpa ella annar hóskandi heilur fiskur (uml. 1,2 kg)",
          "2 ss olja",
          "1 tsk gurkemeia",
          "salt og pipar",
          "1 sitrón",
          "2 tomatar",
          "1 leykur"
        ],
        "steps": [
          "Bið fiskahandlaran lata fiskin upp, so hann kann liggja flatur.",
          "Pensla við olju og krydda við salti, pipari og gurkemeiu.",
          "Grilla við óbeinleiðis hita undir loki, til fiskurin er gjøgnumstoktur, umleið 63 °C í tjúkkasta partinum.",
          "Borðreið við sitrón, tomatum og leyki."
        ]
      },
      "variants": [
        "Tomatblanding omaná og tamarind verða nýtt í summum sløgum."
      ],
      "serving": [
        "Borðreið við flatbreyði, kryddurtum og grønmeti."
      ],
      "commonMistakes": [
        "Legg ikki tjúkkan fisk beinleiðis yvir nógvan hita alla steikitíðina."
      ]
    }
  },
  "kabsa": {
    "summary": "Kryddað langkornað rís við kjøti ella høsnarunga, kent úr Saudiarabia.",
    "body": {
      "overview": "Rís verður kókað í angandi soði við kryddi. Høsnarungi og tomatur eru í mongum sløgum.",
      "history": "Kabsa er ein týðandi saudiarabiskur matsiður við økisvariantum.",
      "flavor": "Heitur kryddsmakkur, fyldigt og eitt sindur súrligt.",
      "technique": "Tillaga soðnøgdina til rísið og lat rísið hvíla fyri borðreiðslu.",
      "essentials": [
        "350 g basmatirís",
        "800 g høsnarungalær",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 75 min",
        "ingredients": [
          "350 g basmatirís",
          "800 g høsnarungalær",
          "1 leykur",
          "2 tomatar",
          "2 hvítleyksgeirar",
          "kardamumma",
          "kanel",
          "spískumman",
          "1 turkað lime",
          "600 ml soð, umleið",
          "olja"
        ],
        "steps": [
          "Skola rísið væl.",
          "Steik leyk, hvítleyk og krydd og brúna høsnarungan lætt.",
          "Lat tomat og soð í og lat høsnarungan smákóka, til hann er gjøgnumstoktur (í minsta lagi 74 °C).",
          "Tak høsnarungan upp, kóka rísið í uppmáldari nøgd av soði undir loki, til tað er moyrt, og lat hvíla.",
          "Borðreið høsnarungan oman á rísið, møguliga eftir stutta gratinering."
        ]
      },
      "variants": [
        "Lambskjøt og onnur kjøtsløg verða eisini nýtt, og kryddblandingin er ymisk."
      ],
      "serving": [
        "Borðreið á stórum fati við salati."
      ],
      "commonMistakes": [
        "Lat ikki ov nógv soð í uttan at taka hædd fyri rísslagnum."
      ]
    }
  },
  "mandi": {
    "summary": "Rísrættur við spakuliga stoknum kjøti og angandi kryddi, við royksmakki í siðbundnum slagi.",
    "body": {
      "overview": "Siðbundið mandi verður gjørt til í afturlatnum ovni ella holi í jørðini. Heimavarianturin nýtir vanligan ovn og endurskapar ikki siðbundna royksmakkin til fulnar.",
      "history": "Mandi verður serliga sett í samband við Hadramaut í Jemen og er vanligt á Arabisku hálvoynni.",
      "flavor": "Mildliga kryddað, sevjumikið og angandi.",
      "technique": "Steik kjøtið við stýrdum hita yvir rísið, so kjøtsevjan gevur smakk.",
      "essentials": [
        "350 g basmatirís",
        "800 g høsnarungalær",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 80 min",
        "ingredients": [
          "350 g basmatirís",
          "800 g høsnarungalær",
          "1 leykur",
          "kardamumma",
          "spískumman",
          "gurkemeia",
          "kanel",
          "600 ml soð, umleið",
          "olja",
          "salt"
        ],
        "steps": [
          "Skola rísið og steik leyk og krydd í eitt sindur av olju.",
          "Být rís, leyk og hóskandi nøgd av soði í eldfastan form.",
          "Krydda høsnarungan og legg hann á rist yvir forminum ella beinleiðis oman á rísið.",
          "Dekka leysliga við aluminiumspappíri og baka við 190 °C, til rísið er moyrt og høsnarungin er í minsta lagi 74 °C. Tak pappírið av móti endanum fyri gullinbrúna yvirflatu.",
          "Lat rættin hvíla stutt fyri borðreiðslu."
        ]
      },
      "variants": [
        "Lambskjøt er eisini vanligt. Siðbundin ovnur í jørðini gevur annan anga enn vanligur ovnur."
      ],
      "serving": [
        "Borðreið við tomat- og chilisós."
      ],
      "commonMistakes": [
        "Nýt ikki gløðandi kol innandura fyri at líkja eftir royksmakki."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
