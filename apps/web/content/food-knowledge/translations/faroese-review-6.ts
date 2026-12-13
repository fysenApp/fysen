import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Unreviewed Faroese working drafts, not used by the public locale resolvers.
export const faroeseArticleReview6 = {
  "ratatouille": {
    "summary": "Franskur grønmetisrættur við auberginu, squash, papriku og tomati.",
    "body": {
      "overview": "Grønmetið verður stokið og blandað í angandi tomatsós.",
      "history": "Ratatouille verður sett í samband við suðurfranska matgerð, serliga Nice og Provence.",
      "flavor": "Fruktkent, milt og við frískum kryddurtasmakki.",
      "technique": "Steik grønmetið í smáum skamtum, so tað varðveitir konsistensin.",
      "essentials": [
        "1 aubergina",
        "2 squash",
        "2 paprikur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 50 min",
        "ingredients": [
          "1 aubergina",
          "2 squash",
          "2 paprikur",
          "400 g tomatar",
          "1 leykur",
          "3 hvítleyksgeirar",
          "olivinolja",
          "basilikum"
        ],
        "steps": [
          "Sker grønmetið í bitar.",
          "Brúna auberginu, squash og papriku hvør sær.",
          "Steik leyk og hvítleyk og lat tomatar í.",
          "Blanda grønmetið saman og lat smákóka, til tað er moyrt. Smakka til við basilikum."
        ]
      },
      "variants": [
        "Kann borðreiðast í grovum bitum ella bakast í ovni."
      ],
      "serving": [
        "Borðreið sum høvuðsrætt við breyði ella sum afturviðmat."
      ],
      "commonMistakes": [
        "Kóka ikki alt grønmetið til mos."
      ]
    }
  },
  "bouillabaisse": {
    "summary": "Fiskasúpan úr Provence við angandi soði, saffrani og ymiskum fiskasløgum.",
    "body": {
      "overview": "Fiskur verður kókaður í soði við fennikuli, tomati og kryddi.",
      "history": "Bouillabaisse er serliga knýtt at fiskimannasiðunum í Marseille.",
      "flavor": "Við sjósmakki, fyldig og angandi.",
      "technique": "Ger soðið liðugt, áðrenn fiskurin verður latin í, so fiskastykkini ikki verða kókað ov leingi.",
      "essentials": [
        "700 g hvítur fiskur",
        "1 l fiskasoð",
        "1 fennikul"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "700 g hvítur fiskur",
          "1 l fiskasoð",
          "1 fennikul",
          "1 leykur",
          "400 g tomatar",
          "hvítleykur",
          "saffran",
          "olivinolja"
        ],
        "steps": [
          "Steik fennikul, leyk og hvítleyk í olju.",
          "Lat tomat, saffran og soð í og lat smákóka.",
          "Sker fiskin í stór stykki og lat hann smákóka varliga í soðinum, til hann er gjøgnumkókaður.",
          "Smakka til og borðreið við breyði."
        ]
      },
      "variants": [
        "Siðbundin sløg úr Marseille nýta fleiri staðbundin fiskasløg. Hetta er ein einfaldur heimavariantur."
      ],
      "serving": [
        "Borðreið við ristaðum breyði og rouille."
      ],
      "commonMistakes": [
        "Lat ikki fiskin kóka leingi í lidna soðinum."
      ]
    }
  },
  "quiche-lorraine": {
    "summary": "Fronsk tertu við baconi og fyllu úr eggjum og róma.",
    "body": {
      "overview": "Botnur úr tertudeiggi verður fyltur við eggja- og rómablanding og bakaður, til fyllan stívnar.",
      "history": "Quiche lorraine hevur røtur í Lorraine í landnyrðingspartinum av Fraklandi.",
      "flavor": "Broyskin botnur, kremut fylla og salt bacon.",
      "technique": "Forbaka botnin, áðrenn fyllan verður stoytt í.",
      "essentials": [
        "1 tertudeiggj til 24 cm form",
        "150 g bacon",
        "4 egg"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "1 tertudeiggj til 24 cm form",
          "150 g bacon",
          "4 egg",
          "250 ml rómi",
          "100 ml mjólk",
          "muskat"
        ],
        "steps": [
          "Legg deiggið í formin, prika botnin og forbaka við 190 °C.",
          "Steik baconið og lat feittið renna frá.",
          "Píska egg, róma, mjólk og muskat saman.",
          "Být baconið í botnin, stoyt eggjablandingina omaná og baka við 175 °C, til fyllan stívnar."
        ]
      },
      "variants": [
        "Nógv nýggjari sløg hava ost, men klassiska Lorraine-slagið krevur ikki ost."
      ],
      "serving": [
        "Borðreið flógva við grønum salati."
      ],
      "commonMistakes": [
        "Stoyt ikki fylluna í óforbakaðan botn, um tú vilt hava hann broysknan."
      ]
    }
  },
  "croque-monsieur": {
    "summary": "Franskt heitt ostabreyð við skinku, ofta gratinerað við béchamel.",
    "body": {
      "overview": "Breyðflísar verða fyltar við skinku og osti, fáa sós omaná og verða gratineraðar.",
      "history": "Croque monsieur er ein kendur partur av fronskum kafé- og bistromati.",
      "flavor": "Broyskið breyð, salt skinka og bráðnaður ostur.",
      "technique": "Nýt tjúkka béchamel, ið ikki ger breyðið gjøgnumvátt.",
      "essentials": [
        "8 breyðflísar",
        "150 g kókað skinka",
        "160 g gruyère"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30 min",
        "ingredients": [
          "8 breyðflísar",
          "150 g kókað skinka",
          "160 g gruyère",
          "25 g smør",
          "25 g mjøl",
          "250 ml mjólk",
          "dijonsinnopur"
        ],
        "steps": [
          "Ger tjúkka béchamel úr smøri, mjøli og mjólk.",
          "Smyr eitt sindur av sinnopi á breyðið og legg skinku og ost millum flísarnar.",
          "Legg béchamel og restina av ostinum omaná.",
          "Gratinera við 220 °C, til breyðið er gullinbrúnt og heitt ígjøgnum."
        ]
      },
      "variants": [
        "Croque madame hevur stokið egg omaná."
      ],
      "serving": [
        "Borðreið við salati."
      ],
      "commonMistakes": [
        "Forðast ov nógva tunna sós."
      ]
    }
  },
  "paella-valenciana": {
    "summary": "Rísrættur við høsnarunga, kanin, bønum og saffrani.",
    "body": {
      "overview": "Rísið verður kókað í breiðari, grunnari pannu við kjøti, grønmeti og soði.",
      "history": "Paella hevur røtur í Valencia-økinum, har staðbundnar rávørur og rísvelting eyðkenna rættin.",
      "flavor": "Fyldigt og angandi, møguliga við broysknum rísbotni, socarrat.",
      "technique": "Být rísið javnt og rør ikki, eftir at tað er latið í.",
      "essentials": [
        "320 g rundkornað paellarís",
        "400 g høsnarungi",
        "300 g kaninkjøt"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 75 min",
        "ingredients": [
          "320 g rundkornað paellarís",
          "400 g høsnarungi",
          "300 g kaninkjøt",
          "200 g grønar bønir",
          "150 g kókaðar stórar hvítar bønir",
          "150 g tomatur",
          "1 l vatn ella soð, umleið",
          "saffran",
          "paprikapulvur",
          "olivinolja"
        ],
        "steps": [
          "Brúna kjøtstykkini á breiðari pannu.",
          "Steik grønar bønir og rivnan tomat, lat paprikapulvur og vatn ella soð í.",
          "Lat kjøtið smákóka og lat saffran, hvítar bønir og rís í.",
          "Kóka rísið uttan at røra, til tað er moyrt og kjøtið gjøgnumstokið. Tillaga vætuna eftir tørvi.",
          "Lat hvíla nakrar minuttir fyri borðreiðslu."
        ]
      },
      "variants": [
        "Paella við sjómati er eitt annað slag, ikki klassiski valencianski varianturin."
      ],
      "serving": [
        "Borðreið beint úr pannuni."
      ],
      "commonMistakes": [
        "Rør ikki sum í risotto."
      ]
    }
  },
  "patatas-bravas": {
    "summary": "Broysknir eplabitar við kryddaðari bravas-sós.",
    "body": {
      "overview": "Epli verða stokkin ella friterð og fáa sós við papriku og chili omaná.",
      "history": "Patatas bravas er ein vælumtóktur tapasrættur á sponskum barrum.",
      "flavor": "Broyskið, mildliga søtt og sterkt av sósini.",
      "technique": "Turka eplini fyri steiking og lat sósina á beint fyri borðreiðslu.",
      "essentials": [
        "700 g epli",
        "olja",
        "1 ss olivinolja"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "700 g epli",
          "olja",
          "1 ss olivinolja",
          "1 ss hveitimjøl",
          "1 tsk søtt paprikapulvur",
          "sterkt paprikapulvur eftir smakki",
          "200 ml soð",
          "salt"
        ],
        "steps": [
          "Sker eplini í bitar og turka teir.",
          "Vend í eitt sindur av olju og baka við 220 °C, til teir eru gullinbrúnir og moyrir.",
          "Hita olivinolju og rør mjøl og papriku í uttan at brenna kryddið.",
          "Lat soð í so við og við og smákóka sósina til hóskandi tjúkt.",
          "Stoyt sósina omaná eplini."
        ]
      },
      "variants": [
        "Summi borðreiða við tomatsós, aioli ella báðum."
      ],
      "serving": [
        "Borðreið heitt sum tapas."
      ],
      "commonMistakes": [
        "Stoyt ikki sósina á langt fyri borðreiðslu."
      ]
    }
  },
  "tortilla-espanola": {
    "summary": "Tjúkk sponsk eggjakøka við eplum og møguliga leyki.",
    "body": {
      "overview": "Eplaflísar verða moyrdar í olju og blandaðar við eggjum fyri steiking.",
      "history": "Eplaeggjakøkan er ein sponskur gerandisklassikari. Ósemja er um nýtsluna av leyki.",
      "flavor": "Milt, sevjumikið og fyldigt.",
      "technique": "Steik eplini varliga, áðrenn tey verða blandað við eggjum.",
      "essentials": [
        "600 g epli",
        "6 egg",
        "1 leykur, eftir ynski"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 45 min",
        "ingredients": [
          "600 g epli",
          "6 egg",
          "1 leykur, eftir ynski",
          "olivinolja",
          "salt"
        ],
        "steps": [
          "Flysa eplini og sker í tunnar flísar.",
          "Steik epli og møguligan leyk varliga í olju, til tey eru moyr. Lat oljuna renna frá.",
          "Blanda við samanpískaðum eggjum og salti.",
          "Steik á pannu við miðallítlum hita, vend við hjálp av einum tallerki og steik, til eggið stívnar."
        ]
      },
      "variants": [
        "Við ella uttan leyk og við ymiskari tjúkt."
      ],
      "serving": [
        "Borðreið flógva í bitum ella sum tapas."
      ],
      "commonMistakes": [
        "Forðast nógvan hita, sum brennur yvirflatuna, áðrenn miðjan er liðug."
      ]
    }
  },
  "gazpacho": {
    "summary": "Køld sponsk grønmetissúpan við tomati, agurku og papriku.",
    "body": {
      "overview": "Rátt grønmeti verður mosað við olju, ediki og møguliga breyði.",
      "history": "Gazpacho verður serliga sett í samband við andalusiska matgerð og verður ofta borðreitt í heitum veðri.",
      "flavor": "Frískt, súrligt og fruktkent.",
      "technique": "Nýt búnar tomatar og køl súpuna fyri borðreiðslu.",
      "essentials": [
        "800 g búnir tomatar",
        "1 agurka",
        "1 grøn paprika"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 20 min + køling",
        "ingredients": [
          "800 g búnir tomatar",
          "1 agurka",
          "1 grøn paprika",
          "1 hvítleyksgeiri",
          "40 g breyð, eftir ynski",
          "3 ss olivinolja",
          "1–2 ss vínedikur",
          "salt",
          "kalt vatn eftir tørvi"
        ],
        "steps": [
          "Vaska og sker grønmetið.",
          "Legg breyðið á blot, um tað verður nýtt.",
          "Mosa grønmeti, breyð, olju og edik til slætta súpan.",
          "Smakka til, tillaga konsistensin við vatni og køl."
        ]
      },
      "variants": [
        "Salmorejo er ein skyld, tjúkkari tomatsúpan."
      ],
      "serving": [
        "Borðreið kalda við smátt hakkaðum grønmeti."
      ],
      "commonMistakes": [
        "Nýt ikki óbúnar tomatar, um tú vilt hava smakkin av búnum tomatum."
      ]
    }
  },
  "gambas-al-ajillo": {
    "summary": "Rækjur stoknar í olivinolju við hvítleyki og chili.",
    "body": {
      "overview": "Rækjurnar verða gjørdar skjótt til í angandi olju og borðreiddar heitar.",
      "history": "Gambas al ajillo hoyrir til sponsku tapassiðvenjuna, millum annað í Madrid.",
      "flavor": "Søtligur sjómatur, hvítleykur og mildur chilihiti.",
      "technique": "Hita oljuna varliga við hvítleyki, áðrenn rækjurnar verða latnar í.",
      "essentials": [
        "400 g ráar, reinsaðar rækjur",
        "5 hvítleyksgeirar",
        "60 ml olivinolja"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 15 min",
        "ingredients": [
          "400 g ráar, reinsaðar rækjur",
          "5 hvítleyksgeirar",
          "60 ml olivinolja",
          "turkað chili",
          "salt",
          "persilla"
        ],
        "steps": [
          "Turka rækjurnar og sker hvítleykin í flísar.",
          "Hita olju við hvítleyki og chili uttan at brenna hvítleykin.",
          "Lat rækjurnar í og steik, til tær eru gjøgnumstoknar.",
          "Smakka til við salti og persillu."
        ]
      },
      "variants": [
        "Styrkin kann tillagast við ymiskari nøgd av chili."
      ],
      "serving": [
        "Borðreið við breyði til oljuna."
      ],
      "commonMistakes": [
        "Steik ikki rækjurnar so leingi, at tær verða seigar."
      ]
    }
  },
  "croquetas": {
    "summary": "Paneraðar kroketur við kremutari béchamelfyllu, ofta við skinku.",
    "body": {
      "overview": "Føst og køld béchamelblanding verður formað, panerað og friterð.",
      "history": "Croquetas er ein vælumtóktur spanskur tapasrættur. Skinka er klassisk fylla.",
      "flavor": "Broyskið uttan og bleytt og kremut innan.",
      "technique": "Køl fylluna væl fyri forming og panering.",
      "essentials": [
        "60 g smør",
        "75 g hveitimjøl",
        "500 ml mjólk"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min + køling",
        "ingredients": [
          "60 g smør",
          "75 g hveitimjøl",
          "500 ml mjólk",
          "100 g smátt hakkað skinka",
          "2 egg",
          "breyðmolar",
          "olja"
        ],
        "steps": [
          "Bræð smør, rør mjøl í og lat mjólkina í so við og við.",
          "Kóka til tjúkka blanding, lat skinkuna í og smakka til.",
          "Být í form og køl skjótt, áðrenn blandingin verður sett í køliskáp í fleiri tímar.",
          "Forma kroketur og vend í mjøli, eggi og breyðmolum.",
          "Fritera í smáum skamtum við 175 °C, til tær eru gullinbrúnar og heitar ígjøgnum."
        ]
      },
      "variants": [
        "Fylla við soppum, osti ella toski er eisini vanlig."
      ],
      "serving": [
        "Borðreið heitar sum tapas."
      ],
      "commonMistakes": [
        "Forma ikki kroketurnar, meðan fyllan er heit og leys."
      ]
    }
  },
  "moussaka": {
    "summary": "Ovnrættur við auberginu, kryddaðari kjøtsós og béchamel.",
    "body": {
      "overview": "Í grikska slagnum verða stokið grønmeti og kjøtsós løgd í løg undir tjúkkari hvítari sós.",
      "history": "Moussaka hoyrir til ein størri rættarbólk í eystara Miðjarðarhavsøkinum. Grikski ovnvarianturin er serliga kendur fyri béchamellagið.",
      "flavor": "Fyldigur kjøtsmakkur, bleyt aubergina og mildliga kryddað sós.",
      "technique": "Forsteik auberginuna og lat kjøtsósina kóka inn, áðrenn rætturin verður lagdur saman.",
      "essentials": [
        "2 auberginur",
        "400 g malið kjøt",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "2 auberginur",
          "400 g malið kjøt",
          "1 leykur",
          "400 g hakkaðir tomatar",
          "kanel",
          "40 g smør",
          "40 g mjøl",
          "500 ml mjólk",
          "60 g rivin ostur"
        ],
        "steps": [
          "Sker auberginurnar í flísar, pensla við olju og baka við 220 °C, til tær eru moyrar.",
          "Brúna kjøt og leyk, lat tomat og eitt sindur av kaneli í og kóka inn.",
          "Ger béchamel úr smøri, mjøli og mjólk.",
          "Legg auberginu og kjøtsós í form og legg béchamel og ost omaná.",
          "Baka við 190 °C, til rætturin er gullinbrúnur og heitur ígjøgnum. Lat hvíla fyri sundurbýting."
        ]
      },
      "variants": [
        "Epli kunnu vera í løgunum, og linsur kunnu koma í staðin fyri kjøtið í einum vegetarslagi."
      ],
      "serving": [
        "Borðreið flógvt við grønum salati."
      ],
      "commonMistakes": [
        "Forðast vatnutari kjøtsós og ráari auberginu."
      ]
    }
  },
  "souvlaki": {
    "summary": "Griksk grillspjót við kjøti, sitrón og oregano.",
    "body": {
      "overview": "Smá marinerað kjøtstykki verða grillað á spjótum og borðreidd við breyði ella á tallerki.",
      "history": "Souvlaki er vanligur grikskur gøtumatur. Kalamaki verður millum annað nýtt í Athen um kjøtspjótið.",
      "flavor": "Sevjumikið, súrligt og við kryddurtasmakki.",
      "technique": "Sker kjøtið í javnstórar bitar og grilla, til tað er gjøgnumstokið.",
      "essentials": [
        "600 g beinleyst høsnarungalærskjøt",
        "2 ss olivinolja",
        "1 sitrón"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30 min + marinering",
        "ingredients": [
          "600 g beinleyst høsnarungalærskjøt",
          "2 ss olivinolja",
          "1 sitrón",
          "2 hvítleyksgeirar",
          "2 tsk oregano",
          "salt",
          "pítubreyð"
        ],
        "steps": [
          "Sker kjøtið í bitar og marinera í olju, sitrón, hvítleyki og oregano í køliskápi.",
          "Set kjøtið á spjót.",
          "Grilla ella steik, til kjøtið er gjøgnumstokið.",
          "Borðreið við heitum pítubreyði, grønmeti og tzatziki."
        ]
      },
      "variants": [
        "Svínakjøt er eisini vanligt. Onnur sløg nýta lambskjøt ella grønmeti."
      ],
      "serving": [
        "Borðreið við tomati, leyki og tzatziki."
      ],
      "commonMistakes": [
        "Nýt ikki marinadu frá ráum kjøti sum kalda sós."
      ]
    }
  },
  "gyros": {
    "summary": "Grikskur kjøtrættur við tunnum flísum frá snúningsspjóti, ið stendur upp og niður.",
    "body": {
      "overview": "Kjøtið verður ofta borðreitt í pítu við leyki, tomati og tzatziki.",
      "history": "Gyros er ein týðandi partur av grikskum grill- og gøtumati og líkist döner og shawarma.",
      "flavor": "Stokið, sevjumikið og kryddað.",
      "technique": "Heima kunnu tunnir marineraðir kjøtstrimlar steikjast við nógvum hita. Hetta líkist smakkinum, men ikki grillháttinum.",
      "essentials": [
        "600 g beinleyst høsnarungalærskjøt",
        "2 ss olivinolja",
        "1 ss sitrónsaft"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 35 min + marinering",
        "ingredients": [
          "600 g beinleyst høsnarungalærskjøt",
          "2 ss olivinolja",
          "1 ss sitrónsaft",
          "hvítleykur",
          "oregano",
          "paprikapulvur",
          "4 pítubreyð",
          "tomatur",
          "reyðleykur",
          "tzatziki"
        ],
        "steps": [
          "Sker kjøtið í tunnar strimlar.",
          "Marinera í olju, sitrón og kryddi í køliskápi.",
          "Steik í smáum skamtum, til kjøtið er gjøgnumstokið og brúnað.",
          "Fyll heitt pítubreyð við kjøti, grønmeti og tzatziki."
        ]
      },
      "variants": [
        "Gyros úr svínakjøti ella høsnarunga er vanligt. Pommes frites kunnu vera í pítuni."
      ],
      "serving": [
        "Borðreið í pítu ella á tallerki."
      ],
      "commonMistakes": [
        "Fyll ikki pannuna ov nógv."
      ]
    }
  },
  "spanakopita": {
    "summary": "Griksk tertu úr filodeiggi við spinati, fetaosti og kryddurtum.",
    "body": {
      "overview": "Tunnar deiggjørk verða løgd um salta fyllu við kryddurtasmakki.",
      "history": "Spanakopita hoyrir til grikska siðin við fyltum tertum í mongum sniðum og støddum.",
      "flavor": "Broyskin løg, sevjumikið spinat og saltur fetaostur.",
      "technique": "Kroyst ov nógva vætu úr spinatinum og pensla deiggjørkini lætt við olju.",
      "essentials": [
        "250 g filodeiggj",
        "500 g spinat",
        "200 g fetaostur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 60 min",
        "ingredients": [
          "250 g filodeiggj",
          "500 g spinat",
          "200 g fetaostur",
          "3 várleykir",
          "dill",
          "2 egg",
          "olivinolja"
        ],
        "steps": [
          "Hita spinatið stutt, til tað fellur saman. Køl og kroyst vætuna úr.",
          "Blanda við smuldraðum fetaosti, várleyki, dill og eggjum.",
          "Legg fleiri oljupenslað filoørk í form, být fylluna og dekka við restini.",
          "Baka við 190 °C, til tertan er gullinbrún og fyllan stívnað."
        ]
      },
      "variants": [
        "Kann formast sum smáir tríkantar ella stór tertu."
      ],
      "serving": [
        "Borðreið flógva ella við stovuhita eftir stutta køling."
      ],
      "commonMistakes": [
        "Lat ikki filodeiggið torna, meðan tú arbeiðir."
      ]
    }
  },
  "tzatziki": {
    "summary": "Kalt grikskt jogurtdypp við agurku og hvítleyki.",
    "body": {
      "overview": "Tjúkt jogurt verður blandað við rivnari agurku, sum vætan er runnin frá, og smakktilfari.",
      "history": "Tzatziki verður borðreitt sum meze og afturvið grillmati í Grikkalandi. Skyldar jogurtsósir finnast í økinum.",
      "flavor": "Frískt, kremut, súrligt og við hvítleyksmakki.",
      "technique": "Tak ov nógva vætu úr agurkuni, áðrenn hon verður blandað í.",
      "essentials": [
        "400 g grikskt jogurt",
        "1 agurka",
        "1–2 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 15 min",
        "ingredients": [
          "400 g grikskt jogurt",
          "1 agurka",
          "1–2 hvítleyksgeirar",
          "1 ss olivinolja",
          "1 ss sitrónsaft",
          "dill, eftir ynski",
          "salt"
        ],
        "steps": [
          "Rív agurkuna og kroyst vætuna úr.",
          "Rør jogurt, agurku og fínt rivnan hvítleyk saman.",
          "Lat olju, sitrón og salt í eftir smakki.",
          "Køl til borðreiðslu."
        ]
      },
      "variants": [
        "Dill, mynta ella edikur verða nýtt í ymiskum sløgum."
      ],
      "serving": [
        "Borðreið við breyði, grønmeti, souvlaki ella gyros."
      ],
      "commonMistakes": [
        "Nýt ikki agurku uttan at lata vætuna renna frá."
      ]
    }
  },
  "pastitsio": {
    "summary": "Grikskt ovnbakað pasta við kryddaðari kjøtsós og béchamel.",
    "body": {
      "overview": "Pasta í rørskapi, kjøtsós og hvít sós verða løgd í form og gratinerað.",
      "history": "Pastitsio er kendur grikskur familjumatur við eyðkennum úr miðjarðarhavssiðinum við ovnbakaðum pasta.",
      "flavor": "Fyldigt, kremut og angandi við heitum kryddi.",
      "technique": "Kóka pastað eitt sindur styttri enn vanligt og lat kjøtsósina tjúkna.",
      "essentials": [
        "350 g pasta í rørskapi",
        "400 g malið kjøt",
        "1 leykur"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 90 min",
        "ingredients": [
          "350 g pasta í rørskapi",
          "400 g malið kjøt",
          "1 leykur",
          "400 g tomatar",
          "kanel",
          "40 g smør",
          "40 g mjøl",
          "500 ml mjólk",
          "80 g rivin ostur"
        ],
        "steps": [
          "Kóka pastað, til tað næstan er moyrt, og lat vatnið renna frá.",
          "Brúna kjøt og leyk, lat tomat og kanel í og kóka inn.",
          "Ger béchamel úr smøri, mjøli og mjólk.",
          "Legg pasta, kjøtsós og béchamel í løg í formi og legg ost omaná.",
          "Baka við 190 °C, til rætturin er gullinbrúnur og heitur ígjøgnum. Lat hvíla fyri sundurbýting."
        ]
      },
      "variants": [
        "Long pastitsiorør eru siðbundin, men onnur sløg av rørpasta kunnu nýtast heima."
      ],
      "serving": [
        "Borðreið við salati."
      ],
      "commonMistakes": [
        "Kóka ikki pastað ov nógv fyri ovnbaking."
      ]
    }
  },
  "nasi-goreng": {
    "summary": "Indonesiskt stokið rís við søtari sojasós, kryddi og ofta stoknum eggi.",
    "body": {
      "overview": "Kókað rís verður wokstokið við angandi tilfari, kecap manis og proteintilfari eftir ynski.",
      "history": "Nasi goreng er vanligur indonesiskur gerandismatur við mongum staðbundnum sløgum.",
      "flavor": "Søtligt, salt og stokið, við chili eftir smakki.",
      "technique": "Nýt kølt rís, ið hevur verið goymt á tryggan hátt, og steik í smáum skamtum.",
      "essentials": [
        "600 g kókað rís",
        "2 skalottuleykir",
        "2 hvítleyksgeirar"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 25 min",
        "ingredients": [
          "600 g kókað rís",
          "2 skalottuleykir",
          "2 hvítleyksgeirar",
          "2 ss kecap manis",
          "chili",
          "4 egg",
          "olja",
          "agurka"
        ],
        "steps": [
          "Steik hakkaðan leyk, hvítleyk og chili.",
          "Lat rísið í og steik, til tað er rúkandi heitt.",
          "Blanda kecap manis í og smakka til.",
          "Steik eggini fyri seg og borðreið við rísi og agurku."
        ]
      },
      "variants": [
        "Sløg við høsnarunga, sjómati ella geitarkjøti."
      ],
      "serving": [
        "Borðreið við stoknum eggi, agurku og krupuk."
      ],
      "commonMistakes": [
        "Nýt ikki rís, ið hevur staðið leingi við stovuhita."
      ]
    }
  },
  "mie-goreng": {
    "summary": "Stoknar hveitinudlur við grønmeti, eggjum og kryddaðari sós.",
    "body": {
      "overview": "Nudlurnar verða wokstoknar við angandi tilfari og sós. Søt sojasós er vanlig í indonesiskum sløgum.",
      "history": "Stoknar nudlur finnast í mongum suðureysturasiatiskum siðum, millum annað indonesiskum mie goreng og malaysiskum mee goreng.",
      "flavor": "Søtt-salt, angandi og eitt sindur sterkt.",
      "technique": "Ger nudlur og sós klárar, áðrenn wokpannan verður hitað.",
      "essentials": [
        "350 g hveitinudlur",
        "2 egg",
        "200 g kál"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 30 min",
        "ingredients": [
          "350 g hveitinudlur",
          "2 egg",
          "200 g kál",
          "1 gularót",
          "2 hvítleyksgeirar",
          "2 ss kecap manis",
          "1 ss sojasós",
          "chili",
          "olja"
        ],
        "steps": [
          "Kóka nudlurnar eftir leiðbeiningini og lat vatnið renna frá.",
          "Steik hvítleyk, chili og grønmeti.",
          "Lat eggini í og steik, til tey stívna.",
          "Blanda nudlur og sós í og steik skjótt við nógvum hita."
        ]
      },
      "variants": [
        "Malaysiskt mee goreng mamak hevur sín egna krydd- og tilfarssið."
      ],
      "serving": [
        "Borðreið við lime og várleyki."
      ],
      "commonMistakes": [
        "Forðast ov nógv kókaðar nudlur og ov fulla wokpannu."
      ]
    }
  },
  "rendang": {
    "summary": "Kjøt kókað leingi við kokosmjólk og kryddi til ein kraftmiklan, myrkan rætt.",
    "body": {
      "overview": "Kjøtið verður kókað í angandi kokosmjólk, sum so við og við kókar inn.",
      "history": "Rendang kemur úr matgerðini hjá Minangkabau-fólkinum í Vestursumatra og verður settur í samband við høgtíðir og gestablídni.",
      "flavor": "Djúpt, kryddað, fyldigt og angandi.",
      "technique": "Lat vætuna kóka spakuliga inn og rør oftari móti endanum.",
      "essentials": [
        "700 g neytakjøt til grýturætt",
        "600 ml kokosmjólk",
        "4 skalottuleykir"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 3–4 tímar",
        "ingredients": [
          "700 g neytakjøt til grýturætt",
          "600 ml kokosmjólk",
          "4 skalottuleykir",
          "3 hvítleyksgeirar",
          "galangal",
          "ingifer",
          "sitrónagras",
          "chili",
          "makrutlimebløð"
        ],
        "steps": [
          "Mal leyk, hvítleyk, galangal, ingifer og chili til mauk.",
          "Steik maukið og lat kokosmjólk, kjøt, sitrónagras og limebløð í.",
          "Lat smákóka, til kjøtið er moyrt og vætan kókað inn.",
          "Rør javnan móti endanum, til sósin liggur tætt um kjøtið."
        ]
      },
      "variants": [
        "Kalio hevur meira sós enn turrari rendang."
      ],
      "serving": [
        "Borðreið við rísi og grønmeti."
      ],
      "commonMistakes": [
        "Nýt ikki so nógvan hita, at kraftmikla kryddblandingin brennur."
      ]
    }
  },
  "satay": {
    "summary": "Smá grillað kjøtspjót, ofta borðreidd við kryddaðari sós.",
    "body": {
      "overview": "Marinerað kjøt verður grillað á spjótum. Jarðnøtasós er vanlig, men ikki allastaðni.",
      "history": "Sate er ein umfatandi indonesiskur matsiður, og satay er eisini vælumtókt í Malaysia og øðrum pørtum av Suðureysturasia.",
      "flavor": "Stokið, angandi og sevjumikið.",
      "technique": "Sker javnstórar kjøtbitar og halt ráa marinadu atskilda frá lidnari sós.",
      "essentials": [
        "600 g beinleyst høsnarungalærskjøt",
        "2 ss kecap manis",
        "1 tsk korianderfræ"
      ],
      "recipe": {
        "label": "Heimavariantur",
        "yield": "uml. 4 skamtar",
        "time": "uml. 35 min + marinering",
        "ingredients": [
          "600 g beinleyst høsnarungalærskjøt",
          "2 ss kecap manis",
          "1 tsk korianderfræ",
          "hvítleykur",
          "1 ss olja",
          "100 g jarðnøtasmør",
          "150 ml kokosmjólk",
          "lime",
          "chili"
        ],
        "steps": [
          "Marinera kjøtbitarnar í sojasós, koriander, hvítleyki og olju í køliskápi.",
          "Set kjøtið á spjót og grilla, til tað er gjøgnumstokið.",
          "Hita jarðnøtasmør, kokosmjólk og chili í aðrari grýtu.",
          "Smakka sósina til við lime og borðreið afturvið spjótunum."
        ]
      },
      "variants": [
        "Sate Padang og balinesiskt sate lilit eru egin økissløg."
      ],
      "serving": [
        "Borðreið við rísi, agurku og leyki."
      ],
      "commonMistakes": [
        "Borðreið ikki ráa marinadu sum dypp."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
