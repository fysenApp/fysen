import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Unreviewed Faroese working drafts, not used by the public locale resolvers.
export const faroeseArticleReview3 = {
  "massaman-curry": {
    "summary": "Teilendsk curry við kokosmjólk, eplum, jarðnøtum og heitum kryddi.",
    "body": {
      "overview": "Kjøt og epli verða kókað við lítlum hita í fyldigari sós við massamanmauki.",
      "history": "Massaman er ein teilendskur currysiður við sambandi við muslimska og suðurasiatiska matgerð.",
      "flavor": "Mildliga sterkt, søtligt, súrligt og nøtakent.",
      "technique": "Lat kjøtið verða moyrt, áðrenn eplini verða kókað liðug.",
      "essentials": [
        "500 g neytakjøt til grýturætt",
        "400 ml kokosmjólk",
        "3 ss massamanmauk"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2 tímar",
        "ingredients": [
          "500 g neytakjøt til grýturætt",
          "400 ml kokosmjólk",
          "3 ss massamanmauk",
          "300 g epli",
          "1 leykur",
          "50 g jarðnøtir",
          "tamarind og fiskasós"
        ],
        "steps": [
          "Steik currymaukið í eitt sindur av kokosmjólk.",
          "Lat kjøtið og restina av kokosmjólkini í og lat smákóka, til kjøtið er moyrt.",
          "Lat epli og leyk í og kóka, til tey eru moyr.",
          "Smakka til við tamarindi og fiskasós og legg jarðnøtir omaná."
        ]
      },
      "variants": [
        "Høsnarungi og tofu kunnu nýtast í staðin fyri neytakjøt."
      ],
      "serving": [
        "Borðreið við jasminrísi."
      ],
      "commonMistakes": [
        "Kóka ikki eplini líka leingi sum seigt grýtukjøt."
      ]
    }
  },
  "panang-curry": {
    "summary": "Fyldig teilendsk curry við kokosmjólk, panangmauki og makrutlimebløðum.",
    "body": {
      "overview": "Panang hevur ofta tjúkkari sós enn nógv onnur sløg av teilendskari curry.",
      "history": "Rætturin er ein rótgrógvin partur av teilendskum currysiðum.",
      "flavor": "Kremut, salt, søtligt og angandi.",
      "technique": "Lat kokosmjólkina kóka varliga inn, áðrenn kjøtið verður latið í.",
      "essentials": [
        "400 g neytakjøt í tunnum flísum",
        "400 ml kokosmjólk",
        "2 ss panangmauk"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 25–40 min",
        "ingredients": [
          "400 g neytakjøt í tunnum flísum",
          "400 ml kokosmjólk",
          "2 ss panangmauk",
          "4 makrutlimebløð",
          "fiskasós",
          "pálmasukur"
        ],
        "steps": [
          "Steik maukið í tjúkka partinum av kokosmjólkini.",
          "Lat restina av mjólkini í og lat sósina tjúkna eitt sindur.",
          "Lat kjøtið í og kóka, til tað er liðugt.",
          "Smakka til við fiskasós og sukri og legg fínt skorin limebløð omaná."
        ]
      },
      "variants": [
        "Sløg við høsnarunga ella tofu."
      ],
      "serving": [
        "Borðreið við rísi."
      ],
      "commonMistakes": [
        "Nýt ikki óneyðuga nógv vatn í sósini."
      ]
    }
  },
  "som-tam": {
    "summary": "Teilendskt salat úr grønari papaya í strimlum við lime, chili og fiskasós.",
    "body": {
      "overview": "Papayain verður blandað við dressing, sum verður stoytt saman í mortara.",
      "history": "Grønt papayasalat hevur sterkar siðir í Laos og landnyrðingspartinum av Teilandi, við fleiri staðbundnum sløgum.",
      "flavor": "Broyskið, súrligt, sterkt og salt.",
      "technique": "Stoyt dressingin lætt og blanda papayaina í uttan at knúsa hana.",
      "essentials": [
        "400 g grøn papaya",
        "2 lime",
        "2 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 25–40 min",
        "ingredients": [
          "400 g grøn papaya",
          "2 lime",
          "2 hvítleyksgeirar",
          "chili eftir smakki",
          "2 ss fiskasós",
          "1 ss pálmasukur",
          "kirsiberjatomatar",
          "jarðnøtir"
        ],
        "steps": [
          "Flysa papayaina og sker hana í strimlar.",
          "Stoyt hvítleyk og chili í mortara.",
          "Blanda lime, fiskasós og sukur í.",
          "Blanda tomatar, papaya og jarðnøtir í."
        ]
      },
      "variants": [
        "Som tam Thai og sløg við fermenteraðum fiski."
      ],
      "serving": [
        "Borðreið við klistrutum rísi og grillmati."
      ],
      "commonMistakes": [
        "Forðast búna, søta papaya, um tú vilt hava broyskið grønt papayasalat."
      ]
    }
  },
  "tom-kha-gai": {
    "summary": "Teilendsk kokossúpan við høsnarunga, galangal og sitrónagrasi.",
    "body": {
      "overview": "Kokosmjólkin gevur fyldu, meðan galangal og lime geva eyðkendan anga.",
      "history": "Tom kha er eitt kent teilendskt súpuslag, og gai merkir høsnarunga.",
      "flavor": "Kremut, súrligt og angandi við hóvligum chilihita.",
      "technique": "Lat kryddurtirnar trekkja í soðinum og lat lime í at enda.",
      "essentials": [
        "400 g høsnarungi",
        "400 ml kokosmjólk",
        "500 ml soð"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 25–40 min",
        "ingredients": [
          "400 g høsnarungi",
          "400 ml kokosmjólk",
          "500 ml soð",
          "galangal",
          "2 stilkar av sitrónagrasi",
          "makrutlimebløð",
          "150 g soppar",
          "lime",
          "fiskasós"
        ],
        "steps": [
          "Hita soðið við galangal, sitrónagrasi og limebløðum.",
          "Lat kokosmjólk, høsnarunga og soppar í.",
          "Lat smákóka, til høsnarungin er gjøgnumstoktur.",
          "Smakka til við lime og fiskasós."
        ]
      },
      "variants": [
        "Tom kha við soppum ella sjómati."
      ],
      "serving": [
        "Borðreið við rísi ella sum part av størri máltíð."
      ],
      "commonMistakes": [
        "Nýt ikki ingifer í staðin fyri galangal uttan at rokna við øðrum smakki."
      ]
    }
  },
  "pad-see-ew": {
    "summary": "Breiðar teilendskar rísnudlur stoknar við sojasós, eggjum og grønmeti.",
    "body": {
      "overview": "Nudlurnar verða wokstoknar við myrkari sojasós, ofta saman við kinesiskum brokkoli og kjøti.",
      "history": "Rætturin hoyrir til teilendskan nudlumat við ávirkan frá kinesiskari matgerð.",
      "flavor": "Salt, eitt sindur søtt og stokið.",
      "technique": "Steik smáar skamtar við nógvum hita, so nudlurnar fáa steikiskorpu.",
      "essentials": [
        "400 g breiðar rísnudlur",
        "250 g høsnarungi",
        "2 egg"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 25–40 min",
        "ingredients": [
          "400 g breiðar rísnudlur",
          "250 g høsnarungi",
          "2 egg",
          "200 g gai lan",
          "2 ss sojasós",
          "1 ss myrk sojasós",
          "hvítleykur",
          "olja"
        ],
        "steps": [
          "Ger nudlurnar til eftir leiðbeiningini á pakkanum.",
          "Steik hvítleyk og høsnarunga, til høsnarungin er gjøgnumstoktur.",
          "Lat egg og grønmeti í.",
          "Blanda nudlur og sojasós í og steik skjótt við nógvum hita."
        ]
      },
      "variants": [
        "Sløg við svínakjøti, neytakjøti ella tofu."
      ],
      "serving": [
        "Borðreið við chili í ediki eftir smakki."
      ],
      "commonMistakes": [
        "Fyll ikki wokpannuna ov nógv og rør ikki so harðliga, at nudlurnar brotna."
      ]
    }
  },
  "khao-pad": {
    "summary": "Teilendskt stokið rís við eggjum, grønmeti og ofta kjøti ella sjómati.",
    "body": {
      "overview": "Kókað rís verður stokið við angandi tilfari og kryddi á heitari pannu.",
      "history": "Khao pad er vanligur teilendskur gerandismatur og matstovumatur.",
      "flavor": "Mildliga salt, angandi og stokið.",
      "technique": "Nýt kølt rís, ið hevur verið goymt á tryggan hátt, og steik skjótt við nógvum hita.",
      "essentials": [
        "600 g kókað rís",
        "2 egg",
        "250 g høsnarungi"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 25–40 min",
        "ingredients": [
          "600 g kókað rís",
          "2 egg",
          "250 g høsnarungi",
          "2 hvítleyksgeirar",
          "1 leykur",
          "várleykur",
          "fiskasós",
          "lime"
        ],
        "steps": [
          "Steik hvítleyk, leyk og høsnarunga, til høsnarungin er gjøgnumstoktur.",
          "Lat eggini í og rør, til tey stívna.",
          "Blanda rísið í og steik, til tað er rúkandi heitt.",
          "Smakka til við fiskasós og legg várleyk omaná."
        ]
      },
      "variants": [
        "Khao pad goong við rækjum og khao pad gai við høsnarunga."
      ],
      "serving": [
        "Borðreið við lime, agurku og møguliga chili í fiskasós."
      ],
      "commonMistakes": [
        "Nýt ikki rís, ið hevur staðið leingi við stovuhita."
      ]
    }
  },
  "chicken-tikka-masala-pakistan": {
    "summary": "Marineraðir, grillaðir høsnarungabitar í kryddaðari tomatsós.",
    "body": {
      "overview": "Høsnarunga tikka verður blandað við kremutari masalasós.",
      "history": "Rætturin hevur suðurasiatiskar røtur og er serliga kendur úr bretskum currymatstovum. Ósemja er um nágreiniliga upprunan.",
      "flavor": "Fyldigt, eitt sindur súrligt og angandi.",
      "technique": "Marinera høsnarungan, grilla hann fyri seg og lat hann verða liðugan í sósini.",
      "essentials": [
        "600 g beinleyst høsnarungalærskjøt",
        "150 g jogurt",
        "garam masala"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min + marinering",
        "ingredients": [
          "600 g beinleyst høsnarungalærskjøt",
          "150 g jogurt",
          "garam masala",
          "ingifer og hvítleykur",
          "400 g tomatar",
          "1 leykur",
          "100 ml rómi"
        ],
        "steps": [
          "Marinera høsnarungan í jogurti og kryddi í køliskápi.",
          "Grilla høsnarungan undir grillini í ovninum.",
          "Steik leyk, ingifer og hvítleyk, lat tomat og krydd í og lat smákóka.",
          "Lat høsnarunga og róma í og kóka, til høsnarungin er gjøgnumstoktur."
        ]
      },
      "variants": [
        "Styrkin og nøgdin av róma eru ymisk."
      ],
      "serving": [
        "Borðreið við rísi ella naan."
      ],
      "commonMistakes": [
        "Nýt ikki ráa marinadu sum lidna sós."
      ]
    }
  },
  "palak-paneer": {
    "summary": "Norðurindiskur rættur við paneer í kryddaðari spinatsós.",
    "body": {
      "overview": "Spinat verður mosað til grøna sós við bitum av feskmjólkarosti.",
      "history": "Palak paneer verður settur í samband við norðurindiska, serliga punjabiska, matgerð.",
      "flavor": "Milt, jarðkent og kremut.",
      "technique": "Stuttkóka spinatið fyri at varðveita litin.",
      "essentials": [
        "400 g spinat",
        "250 g paneer",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40–60 min",
        "ingredients": [
          "400 g spinat",
          "250 g paneer",
          "1 leykur",
          "2 hvítleyksgeirar",
          "ingifer",
          "spískumman",
          "garam masala",
          "olja"
        ],
        "steps": [
          "Stuttkóka spinatið og mosa tað.",
          "Steik leyk, hvítleyk, ingifer og krydd.",
          "Lat spinatið í og lat smákóka stutt.",
          "Blanda paneer í og hita væl ígjøgnum."
        ]
      },
      "variants": [
        "Saag paneer kann hava annað blaðgrønmeti enn spinat."
      ],
      "serving": [
        "Borðreið við roti, naan ella rísi."
      ],
      "commonMistakes": [
        "Kóka ikki spinatið óneyðuga leingi."
      ]
    }
  },
  "rogan-josh": {
    "summary": "Angandi kashmirskur kjøtgrýturættur, ofta við lambskjøti ella geitarkjøti.",
    "body": {
      "overview": "Kjøtið verður kókað við lítlum hita og kryddi og chili, ið geva sósini reyðan lit.",
      "history": "Rogan josh hevur ein týðandi leiklut í matgerðini í Kashmir, har ymiskir kryddsiðir eru.",
      "flavor": "Fyldigt, angandi og heitt uttan neyðturviliga at vera sera sterkt.",
      "technique": "Lat kjøtið smákóka við lítlum hita, til tað er moyrt.",
      "essentials": [
        "600 g lambskjøt til grýturætt",
        "150 g jogurt",
        "2 tsk kashmirchili"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2 tímar",
        "ingredients": [
          "600 g lambskjøt til grýturætt",
          "150 g jogurt",
          "2 tsk kashmirchili",
          "1 tsk fennikelfræ",
          "turkað ingifer",
          "kardamumma",
          "nelikar",
          "olja"
        ],
        "steps": [
          "Brúna kjøtið í olju.",
          "Steik kryddið varliga.",
          "Rør jogurtið í so við og við og lat eitt sindur av vatni í.",
          "Lat smákóka undir loki, til kjøtið er moyrt."
        ]
      },
      "variants": [
        "Kashmirsk sløg eru ymisk, millum annað í nýtsluni av leyki og hvítleyki."
      ],
      "serving": [
        "Borðreið við rísi."
      ],
      "commonMistakes": [
        "Lat ikki kryddið brenna í oljuni."
      ]
    }
  },
  "vindaloo": {
    "summary": "Súrligur og kryddaður grýturættur úr Goa, siðbundið ofta við svínakjøti.",
    "body": {
      "overview": "Edikur, hvítleykur og chili eyðkenna marinaduna og sósina.",
      "history": "Vindaloo hevur samband við portugisiskan marineringarsið, lagaðan til staðbundnar rávørur og krydd í Goa.",
      "flavor": "Súrligt, sterkt og angandi.",
      "technique": "Marinera kjøtið og lat tað smákóka varliga.",
      "essentials": [
        "600 g svínakjøt til grýturætt",
        "3 ss edikur",
        "5 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2 tímar + marinering",
        "ingredients": [
          "600 g svínakjøt til grýturætt",
          "3 ss edikur",
          "5 hvítleyksgeirar",
          "turkað chili",
          "spískumman",
          "korianderfræ",
          "1 leykur",
          "olja"
        ],
        "steps": [
          "Mal chili og krydd við ediki og hvítleyki.",
          "Marinera kjøtið í køliskápi.",
          "Steik leyk og lat kjøtið og marinaduna í.",
          "Lat eitt sindur av vatni í og smákóka, til kjøtið er moyrt."
        ]
      },
      "variants": [
        "Á matstovum verður eisini høsnarungi ella lambskjøt nýtt."
      ],
      "serving": [
        "Borðreið við rísi ella breyði."
      ],
      "commonMistakes": [
        "Ger ikki rættin bert til eina sterka chilisós, tí súrleikin er týdningarmikil."
      ]
    }
  },
  "malai-kofta": {
    "summary": "Indiskur rættur við bleytum grønmetis- ella paneerbollum í fyldigari sós.",
    "body": {
      "overview": "Bollar úr eplum og paneer verða stoknir ella friterðir og borðreiddir við kremutari sós.",
      "history": "Rætturin er kendur úr norðurindiskum matstovum og veitslumati.",
      "flavor": "Mildliga kryddað, kremut og bleytt.",
      "technique": "Hav koftabollarnar lutfalsliga turrar, áðrenn teir verða stoknir.",
      "essentials": [
        "300 g kókað epli",
        "200 g paneer",
        "2 ss maisstívilsi"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40–60 min",
        "ingredients": [
          "300 g kókað epli",
          "200 g paneer",
          "2 ss maisstívilsi",
          "1 leykur",
          "300 g tomatar",
          "50 g cashewnøtir",
          "100 ml rómi",
          "garam masala",
          "olja"
        ],
        "steps": [
          "Mosa epli og paneer, blanda stívilsi í og forma bollar.",
          "Steik ella fritera bollarnar, til teir eru gullinbrúnir.",
          "Kóka leyk, tomatar og cashewnøtir og mosa til slætta sós.",
          "Smakka til við kryddi og róma og lat bollarnar í beint fyri borðreiðslu."
        ]
      },
      "variants": [
        "Kofta kann eisini gerast úr øðrum grønmeti."
      ],
      "serving": [
        "Borðreið við naan ella rísi."
      ],
      "commonMistakes": [
        "Lat ikki bollarnar liggja leingi í sósini fyri borðreiðslu."
      ]
    }
  },
  "aloo-gobi": {
    "summary": "Indiskur grønmetisrættur við eplum, blómkáli og kryddi.",
    "body": {
      "overview": "Epli og blómkál verða stokkin ella smákókað saman við angandi tilfari.",
      "history": "Aloo gobi er vanligur heimamatur í Norðurindia og Pakistan.",
      "flavor": "Jarðkent, mildliga sterkt og angandi.",
      "technique": "Laga kókitíðina, so blómkálið varðveitir skapið.",
      "essentials": [
        "400 g epli",
        "1 lítið blómkál",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40–60 min",
        "ingredients": [
          "400 g epli",
          "1 lítið blómkál",
          "1 leykur",
          "2 tomatar",
          "ingifer",
          "spískumman",
          "gurkemeia",
          "koriander",
          "olja"
        ],
        "steps": [
          "Steik spískumman, leyk og ingifer.",
          "Lat tomat og krydd í.",
          "Blanda eplabitar og eitt sindur av vatni í og lat smákóka undir loki.",
          "Lat blómkálið í og kóka, til grønmetið er moyrt."
        ]
      },
      "variants": [
        "Bæði turr og meira sósut sløg finnast."
      ],
      "serving": [
        "Borðreið við roti og dal."
      ],
      "commonMistakes": [
        "Lat ikki ov nógv vatn í og kóka ikki blómkálið til mos."
      ]
    }
  },
  "lasagne-alla-bolognese": {
    "summary": "Ovnbakað pasta við løgum av ragù, béchamel og parmesanosti.",
    "body": {
      "overview": "Pastaplátur verða lagdar í løg við kjøtsós og hvítari sós.",
      "history": "Rætturin verður settur í samband við Bologna og siðin við feskum pasta í Emilia-Romagna.",
      "flavor": "Fyldigt, kremut og við gullinbrúnum ostalagi.",
      "technique": "Lat ragù smákóka leingi og být sósirnar javnt.",
      "essentials": [
        "250 g lasagnuplátur",
        "400 g malið kjøt",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2 tímar",
        "ingredients": [
          "250 g lasagnuplátur",
          "400 g malið kjøt",
          "1 leykur",
          "1 gularót",
          "1 sellarístilkur",
          "400 g tomatar",
          "500 ml mjólk",
          "40 g smør",
          "40 g mjøl",
          "80 g parmesan"
        ],
        "steps": [
          "Steik smátt hakkað grønmeti og brúna kjøtið.",
          "Lat tomatarnar í og lat sósina smákóka í minsta lagi ein tíma.",
          "Ger béchamel úr smøri, mjøli og mjólk.",
          "Legg sósir og pastaplátur í løg í formi og legg parmesan omaná.",
          "Baka við 190 °C, til pasta er moyrt og yvirflatan gullinbrún."
        ]
      },
      "variants": [
        "Grønar pastaplátur við spinati verða siðbundið nýttar í Bologna."
      ],
      "serving": [
        "Lat lasagnuna hvíla, áðrenn hon verður skorin."
      ],
      "commonMistakes": [
        "Lat ikki turrar pastaplátur liggja uttan nóg mikið av sós."
      ]
    }
  },
  "risotto-alla-milanese": {
    "summary": "Kremut risotto úr Milano við saffrani og parmesanosti.",
    "body": {
      "overview": "Rís verður kókað við soði, ið verður latið í so við og við, og at enda við smøri og osti.",
      "history": "Saffranrisotto er ein klassiskur rættur í Milano, ofta borðreiddur við ossobuco.",
      "flavor": "Mildliga nøtakent, angandi og fyldigt.",
      "technique": "Nýt heitt soð og lat smør og ost í, eftir at grýtan er tikin av hitanum.",
      "essentials": [
        "320 g carnarolurís",
        "1 lítil leykur",
        "1 l heitt soð"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 35 min",
        "ingredients": [
          "320 g carnarolurís",
          "1 lítil leykur",
          "1 l heitt soð",
          "1 dl hvítvín ella eyka soð",
          "saffran",
          "50 g smør",
          "60 g parmesan"
        ],
        "steps": [
          "Steik leyk í eitt sindur av smøri og lat rísið í.",
          "Lat vín ella soð í og lat rísið súgva vætuna í seg.",
          "Lat heitt soð í so við og við, meðan tú rørir.",
          "Rør saffran í móti endanum og kóka, til rísið er al dente.",
          "Tak av hitanum og rør smør og parmesan í."
        ]
      },
      "variants": [
        "Siðbundin sløg kunnu hava neytamerg."
      ],
      "serving": [
        "Borðreið beinanvegin, einsamalt ella við ossobuco."
      ],
      "commonMistakes": [
        "Kóka ikki rísið til greyt og lat ikki risottoið verða turt."
      ]
    }
  },
  "ossobuco": {
    "summary": "Kálvaskankur, ið er kókaður leingi við lítlum hita, ofta við gremolata.",
    "body": {
      "overview": "Skankurin verður kókaður við grønmeti og soði, til kjøtið er moyrt.",
      "history": "Ossobuco alla milanese hoyrir til klassiska matgerð í Milano.",
      "flavor": "Fyldigur kjøtsmakkur við frískari sitrón og persillu.",
      "technique": "Lat smákóka við lítlum hita undir loki.",
      "essentials": [
        "4 flísar av kálvaskanki",
        "1 leykur",
        "1 gularót"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2,5 tímar",
        "ingredients": [
          "4 flísar av kálvaskanki",
          "1 leykur",
          "1 gularót",
          "1 sellarístilkur",
          "500 ml soð",
          "mjøl",
          "olja",
          "persilla",
          "sitrón",
          "hvítleykur"
        ],
        "steps": [
          "Vend skankunum lætt í mjøli og brúna teir.",
          "Steik hakkað grønmeti og lat soð í.",
          "Legg kjøtið aftur í og lat smákóka undir loki, til tað er moyrt, um tveir tímar.",
          "Blanda hakkaða persillu, sitrónskal og hvítleyk og stroy omaná."
        ]
      },
      "variants": [
        "Sløg við tomati finnast, og ljósar sósir eru eisini siðbundnar."
      ],
      "serving": [
        "Borðreið við risotto alla milanese ella polenta."
      ],
      "commonMistakes": [
        "Forðast harða kóking, sum kann gera kjøtið turt."
      ]
    }
  },
  "gnocchi-al-pesto": {
    "summary": "Bleytir eplagnocchi blandaðir við basilikumpesto.",
    "body": {
      "overview": "Smáir deiggjbitar úr eplum verða blandaðir við pesto úr basilikum, pinjukjarnum, osti og olivinolju.",
      "history": "Pesto alla genovese hevur røtur í Liguria, meðan gnocchi finnast í mongum italskum økjum.",
      "flavor": "Frískur kryddurtasmakkur, nøtakent og bleytt.",
      "technique": "Nýt lítið mjøl í epladeigginum og blanda pesto í uttan nógvan hita.",
      "essentials": [
        "600 g mjølin epli",
        "150 g hveitimjøl, umleið",
        "1 egg"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "600 g mjølin epli",
          "150 g hveitimjøl, umleið",
          "1 egg",
          "40 g basilikum",
          "25 g pinjukjarnar",
          "50 g parmesan",
          "1 hvítleyksgeiri",
          "olivinolja"
        ],
        "steps": [
          "Kóka eplini moyr, flysa og mosa tey.",
          "Blanda varliga við eggi og júst nóg mikið av mjøli til at forma deiggið.",
          "Rulla deiggið, sker í bitar og kóka, til teir flóta upp.",
          "Stoyt ella blanda pestotilfarið og vend í við eitt sindur av kókivatni."
        ]
      },
      "variants": [
        "Pesto kann eisini hava pecorino umframt parmesan."
      ],
      "serving": [
        "Borðreið við rivnum osti."
      ],
      "commonMistakes": [
        "Elt ikki so nógv mjøl í, at gnocchi verða tung."
      ]
    }
  },
  "tiramisu": {
    "summary": "Italskur omanámat við kaffi, savoiardi, mascarpone og kakao.",
    "body": {
      "overview": "Keks verða dyppað stutt í kaffi og løgd í løg við mascarponekremi.",
      "history": "Tiramisu verður serliga sett í samband við landnyrðingspartin av Italia. Ósemja er um upprunan.",
      "flavor": "Kremut, søtligt og beiskt-søtt av kaffi og kakao.",
      "technique": "Nýt kølt kaffi og lat omanámatin stívna í køliskápi.",
      "essentials": [
        "250 g savoiardi",
        "500 g mascarpone",
        "250 ml pískirómi"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 25 min + 4 tímar í køliskápi",
        "ingredients": [
          "250 g savoiardi",
          "500 g mascarpone",
          "250 ml pískirómi",
          "70 g sukur",
          "250 ml sterkt kaffi",
          "kakao"
        ],
        "steps": [
          "Píska róma og sukur og blanda mascarpone varliga í.",
          "Dyppa keksini skjótt í kalt kaffi.",
          "Legg keks og krem í løg í einum formi.",
          "Køl í minsta lagi fýra tímar og sálda kakao omaná fyri borðreiðslu."
        ]
      },
      "variants": [
        "Hesin heimavarianturin er uttan rá egg. Klassisk sløg hava ofta egg."
      ],
      "serving": [
        "Borðreið kalt í skamtum."
      ],
      "commonMistakes": [
        "Lat ikki keksini liggja so leingi í kaffinum, at tey fara í upploysn."
      ]
    }
  },
  "focaccia": {
    "summary": "Italskt flatbreyð við olivinolju, ofta við salti omaná.",
    "body": {
      "overview": "Deiggj, ið hevur gingið, verður trýst út í oljusmurdum formi og fær eyðkendar smáar lægdir.",
      "history": "Focaccia finst í mongum italskum økjum, og slagið úr Genova er serliga kent.",
      "flavor": "Bleytt, luftigt og salt við gullinbrúnari skorpu.",
      "technique": "Lat deiggið ganga væl og nýt olivinolju í forminum.",
      "essentials": [
        "500 g hveitimjøl",
        "380 ml vatn",
        "5 g turrger"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min + gongd hjá deigginum",
        "ingredients": [
          "500 g hveitimjøl",
          "380 ml vatn",
          "5 g turrger",
          "10 g salt",
          "olivinolja",
          "flakasalt"
        ],
        "steps": [
          "Blanda mjøl, vatn, ger og salt til klistrut deiggj.",
          "Lat ganga, til tað er luftigt, gjarna við at leggja tað saman nakrar ferðir.",
          "Být deiggið í oljusmurdan form og lat ganga aftur.",
          "Ger smáar lægdir við oljusmurdum fingrum, stoyt olju omaná og stroy salt.",
          "Baka við 220 °C, til breyðið er gullinbrúnt."
        ]
      },
      "variants": [
        "Focaccia barese hevur ofta tomatar og olivin omaná."
      ],
      "serving": [
        "Borðreið sum breyð afturvið máltíðini ella sum millummála."
      ],
      "commonMistakes": [
        "Trýst ikki alla luftina úr deigginum, tá ið tað verður formað."
      ]
    }
  },
  "tempura": {
    "summary": "Japanskur friterður rættur við sjómati ella grønmeti í løttum, broysknum deiggi.",
    "body": {
      "overview": "Rávørurnar verða dyppaðar í kalt mjøldeiggj og friterðar skjótt.",
      "history": "Tempura varð ment í Japan við søguligum sambandi við portugisiskan matsið.",
      "flavor": "Lætt, broyskið og milt.",
      "technique": "Blanda deiggið stutt og halt tað kalt.",
      "essentials": [
        "200 g rækjur",
        "200 g grønmeti",
        "100 g hveitimjøl"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–50 min",
        "ingredients": [
          "200 g rækjur",
          "200 g grønmeti",
          "100 g hveitimjøl",
          "150 ml ískalt vatn",
          "1 egg",
          "frityrolja"
        ],
        "steps": [
          "Turka rávørurnar væl.",
          "Blanda egg, vatn og mjøl stutt.",
          "Dyppa rávørurnar í deiggið.",
          "Fritera smáar skamtar við 170–180 °C, til teir eru gjøgnumstoktir og broysknir."
        ]
      },
      "variants": [
        "Ebi tempura við rækjum og yasai tempura við grønmeti."
      ],
      "serving": [
        "Borðreið við tentsuyu ella salti."
      ],
      "commonMistakes": [
        "Rør ikki deiggið ov nógv."
      ]
    }
  },
  "okonomiyaki": {
    "summary": "Japansk matpannukøka við káli, eggjum og ymiskari fyllu.",
    "body": {
      "overview": "Í Osaka-slagnum verður kál blandað í deiggið, meðan Hiroshima-slagið ofta verður lagt í løg.",
      "history": "Rætturin verður serliga settur í samband við Osaka og Hiroshima.",
      "flavor": "Sevjumikið, stokið og søtt-salt av sósini.",
      "technique": "Steik við miðalhita, til miðjan er liðug.",
      "essentials": [
        "250 g kál",
        "150 g hveitimjøl",
        "150 ml dashi"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30–50 min",
        "ingredients": [
          "250 g kál",
          "150 g hveitimjøl",
          "150 ml dashi",
          "2 egg",
          "150 g tunnar flísar av svínakjøti",
          "okonomiyakisós",
          "majonesa"
        ],
        "steps": [
          "Blanda mjøl, dashi og egg.",
          "Blanda fínt skorið kál í.",
          "Forma pannukøkur á oljusmurdari pannu og legg kjøt omaná.",
          "Vend og steik, til bæði kjøt og deiggj eru gjøgnumstokkin."
        ]
      },
      "variants": [
        "Hiroshima-slag við løgum og nudlum."
      ],
      "serving": [
        "Legg sós, majonesu og gjarna bonito og aonori omaná."
      ],
      "commonMistakes": [
        "Trýst ikki pannukøkuna flata, meðan hon verður stoktin."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
