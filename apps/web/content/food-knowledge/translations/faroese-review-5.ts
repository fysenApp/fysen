import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Unreviewed Faroese working drafts, not used by the public locale resolvers.
export const faroeseArticleReview5 = {
  "baba-ganoush": {
    "summary": "Auberginedypp við roykutum smakki, sitrón og ofta tahini.",
    "body": {
      "overview": "Auberginan verður grillað ella ovnbakað, til hon er bleyt, og blandað við smakktilfari.",
      "history": "Rætturin hoyrir til mezesiðirnar í Levantinum. Heiti og tilfar eru ymisk eftir staði.",
      "flavor": "Roykut, súrligt og kremut.",
      "technique": "Lat stoknu auberginuna renna av, áðrenn hon verður mosað.",
      "essentials": [
        "2 stórar auberginur",
        "2 ss tahini",
        "1 sitrón"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 50 min",
        "ingredients": [
          "2 stórar auberginur",
          "2 ss tahini",
          "1 sitrón",
          "1 hvítleyksgeiri",
          "olivinolja",
          "salt"
        ],
        "steps": [
          "Prika hol í auberginurnar og baka við 230 °C, til tær eru heilt bleytar.",
          "Køl eitt sindur, být tær sundur og skava innmatið úr.",
          "Lat ov nógv av vætuni renna frá.",
          "Mosa við tahini, sitrón, hvítleyki og salti og stoyt olju omaná."
        ]
      },
      "variants": [
        "Sløg við tahini verða eisini nevnd mutabbal í pørtum av Levantinum."
      ],
      "serving": [
        "Borðreið við pítubreyði og øðrum smárættum."
      ],
      "commonMistakes": [
        "Nýt ikki auberginu, ið enn er føst innan."
      ]
    }
  },
  "tabbouleh": {
    "summary": "Levantinskt kryddurtasalat við persillu, tomati, bulguri og sitrón.",
    "body": {
      "overview": "Smátt hakkaðar kryddurtir verða blandaðar við eitt sindur av bulguri og einfaldari dressing úr sitrón og olju.",
      "history": "Tabbouleh er serliga kent úr libanesiskari og sýriskari matgerð og verður ofta borðreitt sum meze.",
      "flavor": "Frískt, súrligt og við kryddurtasmakk.",
      "technique": "Turka kryddurtirnar væl og hakka tær smátt við hvøssum knívi.",
      "essentials": [
        "2 stór knippi av blaðpersillu",
        "1 lítið knippi av myntu",
        "3 tomatar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 25 min",
        "ingredients": [
          "2 stór knippi av blaðpersillu",
          "1 lítið knippi av myntu",
          "3 tomatar",
          "50 g fínt bulgur",
          "2 várleykir",
          "1–2 sitrónir",
          "3 ss olivinolja",
          "salt"
        ],
        "steps": [
          "Ger bulgurið til eftir leiðbeiningini á pakkanum og lat renna av.",
          "Vaska og turka kryddurtirnar og hakka tær smátt.",
          "Sker tomat og várleyk smátt.",
          "Blanda alt við sitrónsaft, olivinolju og salti."
        ]
      },
      "variants": [
        "Lutfallið millum bulgur og kryddurtir er ymiskt. Persilla er høvuðstilfarið í mongum levantinskum sløgum."
      ],
      "serving": [
        "Borðreið kalt sum meze ella afturvið grillmati."
      ],
      "commonMistakes": [
        "Lat ikki bulgurið vera høvuðstilfarið, um tú vilt hava týðiligan kryddurtasmakk."
      ]
    }
  },
  "farikal": {
    "summary": "Lambs- ella seyðakjøt kókað moyrt saman við káli og heilum pipari.",
    "body": {
      "overview": "Kjøt og kál verða løgd í løg í grýtu við eitt sindur av vatni.",
      "history": "Fårikål er ein norskur tjóðarrættur og verður serliga settur í samband við lambstíðina um heystið.",
      "flavor": "Mildur søtleiki frá kálinum, kraftmikil kjøtsmakkur og pipar.",
      "technique": "Lat grýtuna smákóka undir loki, til kjøtið lætt losnar frá beinunum.",
      "essentials": [
        "1,2 kg seyðakjøt til fårikål",
        "1,2 kg høvuðskál",
        "2 tsk heilur svartur pipar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 2,5 tímar",
        "ingredients": [
          "1,2 kg seyðakjøt til fårikål",
          "1,2 kg høvuðskál",
          "2 tsk heilur svartur pipar",
          "salt",
          "300 ml vatn"
        ],
        "steps": [
          "Sker kálið í bátar.",
          "Legg kjøt og kál í løg við salti og pipari.",
          "Lat vatn í og smákóka undir loki í umleið tveir tímar, til kjøtið er moyrt.",
          "Smakka til við salti."
        ]
      },
      "variants": [
        "Summi javna soðið eitt sindur við mjøli."
      ],
      "serving": [
        "Borðreið við kókaðum eplum."
      ],
      "commonMistakes": [
        "Forðast harða kóking og ov nógv vatn."
      ]
    }
  },
  "kjottkaker": {
    "summary": "Norskar kjøtkøkur við brúnari sós, eplum og siðbundnum afturviðmati.",
    "body": {
      "overview": "Kryddað malið kjøt verður formað til flatar køkur, brúnað og kókað liðugt í sós.",
      "history": "Kjøtkøkur í brúnari sós eru rótgrógvin norskur heimamatur.",
      "flavor": "Fyldigur kjøtsmakkur við mildum kryddi og brúnari sós.",
      "technique": "Lat kalda mjólk í farsið so við og við og brúna køkurnar, áðrenn tær verða kókaðar lidnar.",
      "essentials": [
        "500 g malið kjøt",
        "1 tsk salt",
        "2 ss eplamjøl"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "500 g malið kjøt",
          "1 tsk salt",
          "2 ss eplamjøl",
          "150 ml mjólk",
          "pipar og muskat",
          "smør",
          "3 ss hveitimjøl",
          "500 ml soð"
        ],
        "steps": [
          "Blanda malið kjøt við salti, eplamjøli og kryddi og lat mjólkina í so við og við.",
          "Forma køkur og brúna í smøri.",
          "Brúna mjøl í smøri og píska soðið í so við og við.",
          "Lat kjøtkøkurnar smákóka í sósini, til tær eru gjøgnumstoknar."
        ]
      },
      "variants": [
        "Verða millum annað borðreiddar við stúvaðum káli ella ertum."
      ],
      "serving": [
        "Borðreið við eplum og týtuberjum."
      ],
      "commonMistakes": [
        "Lat ikki alla mjólkina í í senn."
      ]
    }
  },
  "kottbullar": {
    "summary": "Smáir svenskir kjøtbollar, ofta við rómasós, eplamosi og týtuberjum.",
    "body": {
      "overview": "Malað kjøt við leyki og bleyttum breyðmolum verður rullað til smáar bollar.",
      "history": "Köttbullar hoyra til svenskan heimamat og eru eisini vanligir á jólaborðinum.",
      "flavor": "Sevjumikið, mildliga kryddað og fyldigt.",
      "technique": "Forma smáar javnstórar bollar og steik í smáum skamtum.",
      "essentials": [
        "500 g malið kjøt",
        "1 lítil leykur",
        "50 g breyðmolar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "500 g malið kjøt",
          "1 lítil leykur",
          "50 g breyðmolar",
          "100 ml mjólk",
          "1 egg",
          "salt og pipar",
          "smør",
          "200 ml rómi",
          "200 ml soð"
        ],
        "steps": [
          "Lat breyðmolarnar trekkja í mjólkini.",
          "Blanda við kjøti, smátt hakkaðum leyki, eggi og kryddi.",
          "Forma smáar bollar og steik, til teir eru gjøgnumstoktir.",
          "Kóka steikisoðið av pannuni við soði og róma til sós."
        ]
      },
      "variants": [
        "Blanding av malnum neyta- og svínakjøti er vanlig."
      ],
      "serving": [
        "Borðreið við eplamosi, týtuberjum og gjarna agurku."
      ],
      "commonMistakes": [
        "Fyll ikki pannuna ov nógv."
      ]
    }
  },
  "smorrebrod": {
    "summary": "Danskt opið smyrjibreyð, ofta á rugbreyði við viðskera og prýði.",
    "body": {
      "overview": "Breyðið fær væl samansettan viðskera úr fiski, kjøti, eggjum ella grønmeti.",
      "history": "Smørrebrød er ein týðandi partur av donskum døgurða- og matstovusiðum.",
      "flavor": "Mótsetningar millum kraftmikið rugbreyð, kremutan viðskera og frískan ella súrligan afturviðmat.",
      "technique": "Vel viðskera, ið hóskar saman, og ger breyðið liðugt beint fyri borðreiðslu.",
      "essentials": [
        "4 flísar av rugbreyði",
        "smør",
        "2 kókað egg"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 20 min",
        "ingredients": [
          "4 flísar av rugbreyði",
          "smør",
          "2 kókað egg",
          "150 g kókaðar rækjur",
          "majonesa",
          "sitrón",
          "dill"
        ],
        "steps": [
          "Smyr rugbreyðið.",
          "Sker eggini í flísar og legg á breyðið.",
          "Být rækjur og eitt sindur av majonesu omaná.",
          "Prýð við dill og sitrón."
        ]
      },
      "variants": [
        "Sild, roastbiff við remulátu og livurpostei eru onnur vanlig sløg."
      ],
      "serving": [
        "Borðreið sum miðmála við knívi og gafli."
      ],
      "commonMistakes": [
        "Lat ikki vátan viðskera liggja leingi á breyðinum."
      ]
    }
  },
  "lohikeitto": {
    "summary": "Finsk laksasúpan við eplum, dill og ofta róma.",
    "body": {
      "overview": "Epli og grønmeti verða kókað í soði, áðrenn laksurin verður latin í móti endanum.",
      "history": "Lohikeitto er ein finsk fiskasúpan við bæði kremutum og klárum økissløgum.",
      "flavor": "Milt, fyldigt og frískt av dill.",
      "technique": "Lat laksin kóka varliga uttan langa kókitíð.",
      "essentials": [
        "500 g beinleyst lakseflak",
        "500 g epli",
        "1 porra"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 35 min",
        "ingredients": [
          "500 g beinleyst lakseflak",
          "500 g epli",
          "1 porra",
          "2 gularøtur",
          "800 ml fiskasoð",
          "200 ml rómi",
          "dill",
          "smør"
        ],
        "steps": [
          "Steik porru í smøri.",
          "Lat soð, epli og gularót í og kóka, til grønmetið er moyrt.",
          "Lat róma og laks í bitum í og smákóka, til fiskurin er gjøgnumkókaður.",
          "Smakka til og lat dill í."
        ]
      },
      "variants": [
        "Í Kainuu finst eitt slag uttan róma."
      ],
      "serving": [
        "Borðreið við rugbreyði."
      ],
      "commonMistakes": [
        "Kóka ikki laksin so leingi, at hann verður turrur."
      ]
    }
  },
  "plokkfiskur": {
    "summary": "Íslendskur fiskarættur við kókaðum hvítum fiski, eplum og ljósari sós.",
    "body": {
      "overview": "Fiskur í fløgum og epli verða blandað í kremuta sós við leyki.",
      "history": "Plokkfiskur er siðbundin íslendskur gerandismatur, ið eisini hóskar til at nýta fiskaleivdir.",
      "flavor": "Milt, kremut og mettandi.",
      "technique": "Vend fiskinum varliga í sósini, so nakað av fløguskapi fisksins varðveitist.",
      "essentials": [
        "500 g toskur ella hýsa",
        "500 g epli",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 40 min",
        "ingredients": [
          "500 g toskur ella hýsa",
          "500 g epli",
          "1 leykur",
          "40 g smør",
          "40 g mjøl",
          "400 ml mjólk",
          "salt og pipar"
        ],
        "steps": [
          "Kóka eplini moyr og kóka fiskin, til hann er gjøgnumkókaður.",
          "Steik leyk í smøri og rør mjøl í.",
          "Lat mjólkina í so við og við og lat sósina smákóka.",
          "Blanda eplabitar og fisk í fløgum varliga í, hita væl ígjøgnum og smakka til."
        ]
      },
      "variants": [
        "Summi sløg verða gratinerað við osti."
      ],
      "serving": [
        "Borðreið við íslendskum rugbreyði ella øðrum myrkum breyði."
      ],
      "commonMistakes": [
        "Rør ikki so harðliga, at fiskurin verður heilt mosaður."
      ]
    }
  },
  "boeuf-bourguignon": {
    "summary": "Franskur neytakjøtgrýturættur við reyðvíni, soppum og leyki.",
    "body": {
      "overview": "Grýtukjøtið verður kókað seint í angandi sós.",
      "history": "Rætturin verður settur í samband við matgerð og vínsiðir í Bourgogne.",
      "flavor": "Djúpt, fyldigt og angandi.",
      "technique": "Brúna kjøtið í smáum skamtum og lat smákóka, til tað er moyrt.",
      "essentials": [
        "800 g neytakjøt til grýturætt",
        "100 g bacon",
        "2 gularøtur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 3 tímar",
        "ingredients": [
          "800 g neytakjøt til grýturætt",
          "100 g bacon",
          "2 gularøtur",
          "1 leykur",
          "400 ml reyðvín",
          "250 ml soð",
          "200 g soppar",
          "timian",
          "mjøl",
          "smør"
        ],
        "steps": [
          "Brúna kjøtið og baconið.",
          "Steik leyk og gularót, stroy eitt sindur av mjøli omaná og lat vín, soð og timian í.",
          "Lat smákóka undir loki, til kjøtið er moyrt, umleið tveir til tríggir tímar.",
          "Steik sopparnar fyri seg og blanda teir í fyri borðreiðslu."
        ]
      },
      "variants": [
        "Summi sløg nýta perluleyk og marinering í víni náttina yvir."
      ],
      "serving": [
        "Borðreið við eplamosi ella breyði."
      ],
      "commonMistakes": [
        "Forðast harða kóking."
      ]
    }
  },
  "coq-au-vin": {
    "summary": "Høsnarungi kókaður við lítlum hita í víni við baconi, leyki og soppum.",
    "body": {
      "overview": "Høsnarungabitar verða brúnaðir og kókaðir í vínsós við angandi tilfari.",
      "history": "Siðbundið kundu eldri hanar, ið kravdu langa kókitíð, nýtast. Í dag verður ofta høsnarungi nýttur.",
      "flavor": "Fyldigt, við kryddurtasmakk og vínsmakki.",
      "technique": "Brúna høsnarungan og lat sósina smákóka varliga.",
      "essentials": [
        "1 kg høsnarungalær",
        "100 g bacon",
        "200 g soppar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "1 kg høsnarungalær",
          "100 g bacon",
          "200 g soppar",
          "150 g smáir leykir",
          "400 ml reyðvín",
          "200 ml soð",
          "timian",
          "hvítleykur"
        ],
        "steps": [
          "Brúna bacon og høsnarunga í grýtu.",
          "Steik leyk og hvítleyk.",
          "Lat vín, soð og timian í og lat høsnarungan smákóka, til hann er gjøgnumstoktur og moyrur.",
          "Steik sopparnar og blanda teir í."
        ]
      },
      "variants": [
        "Coq au riesling er eitt hvítvínsslag."
      ],
      "serving": [
        "Borðreið við eplum ella breyði."
      ],
      "commonMistakes": [
        "Kóka ikki høsnarungan so harðliga, at kjøtið verður turt."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
