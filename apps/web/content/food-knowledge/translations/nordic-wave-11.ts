import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave11 = {
  "takoyaki": {
    "nn": {
      "summary": "Runde japanske småkaker med blekksprut, steikte i spesialpanne.",
      "body": {
        "overview": "Flytande dashi-røre blir fylt med kokt blekksprut og vend i halvkuleforma fordjupingar.",
        "history": "Takoyaki er særleg knytt til gatematen i Osaka.",
        "flavor": "Rista utside og mjuk, varm kjerne.",
        "technique": "Bruk takoyakipanne og vend kulene gradvis.",
        "essentials": [
          "150 g kveitemjøl",
          "450 ml dashi",
          "2 egg"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–50 min",
          "ingredients": [
            "150 g kveitemjøl",
            "450 ml dashi",
            "2 egg",
            "150 g kokt blekksprut",
            "vårlauk",
            "sylta ingefær",
            "olje"
          ],
          "steps": [
            "Bland mjøl, dashi og egg.",
            "Smør og varm takoyakipanna.",
            "Hell i røre og tilset blekksprut og vårlauk.",
            "Vend gradvis med ein pinne til kulene er runde og gjennomsteikte."
          ]
        },
        "variants": [
          "Heimevariantar kan bruke reker i staden for blekksprut."
        ],
        "serving": [
          "Server med takoyakisaus, majones og bonito."
        ],
        "commonMistakes": [
          "Ver merksam på at kjernen er svært varm ved servering."
        ]
      }
    },
    "sv": {
      "summary": "Runda japanska småkakor med bläckfisk, stekta i specialpanna.",
      "body": {
        "overview": "Flytande dashismeten fylls med kokt bläckfisk och vänds i halvklotformade fördjupningar.",
        "history": "Takoyaki förknippas särskilt med Osakas gatumat.",
        "flavor": "Rostad utsida och mjuk, varm kärna.",
        "technique": "Använd en takoyakipanna och vänd bollarna gradvis.",
        "essentials": [
          "150 g vetemjöl",
          "450 ml dashi",
          "2 ägg"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–50 min",
          "ingredients": [
            "150 g vetemjöl",
            "450 ml dashi",
            "2 ägg",
            "150 g kokt bläckfisk",
            "salladslök",
            "inlagd ingefära",
            "olja"
          ],
          "steps": [
            "Blanda mjöl, dashi och ägg.",
            "Smörj och värm takoyakipannan.",
            "Häll i smet och tillsätt bläckfisk och salladslök.",
            "Vänd gradvis med en pinne tills bollarna är runda och genomstekta."
          ]
        },
        "variants": [
          "Hemmavarianter kan använda räkor i stället för bläckfisk."
        ],
        "serving": [
          "Servera med takoyakisås, majonnäs och bonito."
        ],
        "commonMistakes": [
          "Tänk på att kärnan är mycket varm vid servering."
        ]
      }
    },
    "da": {
      "summary": "Runde japanske småkager med blæksprutte, stegt i en specialpande.",
      "body": {
        "overview": "Flydende dashidej fyldes med kogt blæksprutte og vendes i halvkugleformede fordybninger.",
        "history": "Takoyaki forbindes især med Osakas gademad.",
        "flavor": "Ristet yderside og blød, varm kerne.",
        "technique": "Brug en takoyakipande, og vend kuglerne gradvist.",
        "essentials": [
          "150 g hvedemel",
          "450 ml dashi",
          "2 æg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–50 min",
          "ingredients": [
            "150 g hvedemel",
            "450 ml dashi",
            "2 æg",
            "150 g kogt blæksprutte",
            "forårsløg",
            "syltet ingefær",
            "olie"
          ],
          "steps": [
            "Bland mel, dashi og æg.",
            "Smør og varm takoyakipanden.",
            "Hæld dej i, og tilsæt blæksprutte og forårsløg.",
            "Vend gradvist med en pind, til kuglerne er runde og gennemstegte."
          ]
        },
        "variants": [
          "Hjemmevarianter kan bruge rejer i stedet for blæksprutte."
        ],
        "serving": [
          "Servér med takoyakisauce, mayonnaise og bonito."
        ],
        "commonMistakes": [
          "Vær opmærksom på, at kernen er meget varm ved servering."
        ]
      }
    },
    "fi": {
      "summary": "Pyöreitä japanilaisia mustekalapalleroita, jotka paistetaan erityisellä pannulla.",
      "body": {
        "overview": "Juokseva dashitaikina täytetään keitetyllä mustekalalla ja käännellään puolipallon muotoisissa syvennyksissä.",
        "history": "Takoyaki yhdistetään erityisesti Osakan katuruokaan.",
        "flavor": "Paahteinen pinta ja pehmeä, lämmin sisus.",
        "technique": "Käytä takoyakipannua ja käännä palleroita vähitellen.",
        "essentials": [
          "150 g vehnäjauhoja",
          "450 ml dashilientä",
          "2 kananmunaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–50 min",
          "ingredients": [
            "150 g vehnäjauhoja",
            "450 ml dashilientä",
            "2 kananmunaa",
            "150 g keitettyä mustekalaa",
            "kevätsipulia",
            "pikkelöityä inkivääriä",
            "öljyä"
          ],
          "steps": [
            "Sekoita jauhot, dashi ja kananmunat.",
            "Voitele ja kuumenna takoyakipannu.",
            "Kaada taikinaa syvennyksiin ja lisää mustekala ja kevätsipuli.",
            "Kääntele tikulla vähitellen, kunnes pallerot ovat pyöreitä ja läpikypsiä."
          ]
        },
        "variants": [
          "Kotiversioissa voi käyttää katkarapuja mustekalan sijasta."
        ],
        "serving": [
          "Tarjoa takoyakikastikkeen, majoneesin ja boniton kanssa."
        ],
        "commonMistakes": [
          "Huomaa, että sisus on tarjoiltaessa erittäin kuuma."
        ]
      }
    },
    "is": {
      "summary": "Kringlóttar japanskar deigkúlur með kolkrabba, steiktar á sérpönnu.",
      "body": {
        "overview": "Fljótandi dashi-deig er fyllt með soðnum kolkrabba og snúið í hálfkúlulaga dældum.",
        "history": "Takoyaki tengist einkum götumat í Osaka.",
        "flavor": "Ristað ytra byrði og mjúkur, heitur kjarni.",
        "technique": "Notið takoyaki-pönnu og snúið kúlunum smám saman.",
        "essentials": [
          "150 g hveiti",
          "450 ml dashi",
          "2 egg"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–50 mín.",
          "ingredients": [
            "150 g hveiti",
            "450 ml dashi",
            "2 egg",
            "150 g soðinn kolkrabbi",
            "vorlaukur",
            "súrsuð engifer",
            "olía"
          ],
          "steps": [
            "Blandið hveiti, dashi og eggjum saman.",
            "Smyrjið og hitið takoyaki-pönnuna.",
            "Hellið deigi í dældirnar og bætið kolkrabba og vorlauk við.",
            "Snúið smám saman með pinna þar til kúlurnar eru kringlóttar og gegnsteiktar."
          ]
        },
        "variants": [
          "Í heimaútgáfum má nota rækjur í stað kolkrabba."
        ],
        "serving": [
          "Berið fram með takoyaki-sósu, majónesi og bonito."
        ],
        "commonMistakes": [
          "Gætið þess að kjarninn er mjög heitur þegar rétturinn er borinn fram."
        ]
      }
    }
  },
  "sukiyaki": {
    "nn": {
      "summary": "Japansk gryterett med tynt storfekjøt, tofu og grønsaker i søtleg soyasaus.",
      "body": {
        "overview": "Ingrediensane blir laga i ei grunn gryte med soyasaus, sukker og mirin.",
        "history": "Sukiyaki er ein etablert japansk gryterett med regionale tilberedingsmåtar.",
        "flavor": "Søt, salt og fyldig.",
        "technique": "Lag kjøtet raskt i den konsentrerte sausen.",
        "essentials": [
          "400 g tynne storfekjøtskiver",
          "200 g tofu",
          "200 g kinakål"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–50 min",
          "ingredients": [
            "400 g tynne storfekjøtskiver",
            "200 g tofu",
            "200 g kinakål",
            "100 g sopp",
            "shiratakinudlar",
            "100 ml dashi",
            "4 ss soyasaus",
            "3 ss mirin",
            "1 ss sukker"
          ],
          "steps": [
            "Bland dashi, soyasaus, mirin og sukker.",
            "Brun kjøtet kort i gryta.",
            "Tilset saus, tofu, sopp, nudlar og kål.",
            "Lat trekkje til grønsakene er møre og kjøtet ferdig."
          ]
        },
        "variants": [
          "Kantō- og Kansai-stil har ulike framgangsmåtar."
        ],
        "serving": [
          "Server med ris. Bruk pasteurisert egg dersom det skal serverast rått som dipp."
        ],
        "commonMistakes": [
          "Ikkje lat dei tynne kjøtskivene koke unødvendig lenge."
        ]
      }
    },
    "sv": {
      "summary": "Japansk gryträtt med tunt nötkött, tofu och grönsaker i sötaktig sojasås.",
      "body": {
        "overview": "Ingredienserna tillagas i en grund gryta med soja, socker och mirin.",
        "history": "Sukiyaki är en etablerad japansk gryträtt med regionala tillagningssätt.",
        "flavor": "Söt, salt och fyllig.",
        "technique": "Tillaga köttet snabbt i den koncentrerade såsen.",
        "essentials": [
          "400 g tunna nötköttsskivor",
          "200 g tofu",
          "200 g salladskål"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–50 min",
          "ingredients": [
            "400 g tunna nötköttsskivor",
            "200 g tofu",
            "200 g salladskål",
            "100 g svamp",
            "shiratakinudlar",
            "100 ml dashi",
            "4 msk soja",
            "3 msk mirin",
            "1 msk socker"
          ],
          "steps": [
            "Blanda dashi, soja, mirin och socker.",
            "Bryn köttet kort i grytan.",
            "Tillsätt sås, tofu, svamp, nudlar och kål.",
            "Låt sjuda tills grönsakerna är mjuka och köttet klart."
          ]
        },
        "variants": [
          "Kantō- och Kansai-stil har olika tillagningssätt."
        ],
        "serving": [
          "Servera med ris. Använd pastöriserat ägg om det ska serveras rått som dipp."
        ],
        "commonMistakes": [
          "Låt inte de tunna köttskivorna koka onödigt länge."
        ]
      }
    },
    "da": {
      "summary": "Japansk gryderet med tynde skiver oksekød, tofu og grøntsager i sødlig sojasauce.",
      "body": {
        "overview": "Ingredienserne tilberedes i en lav gryde med sojasauce, sukker og mirin.",
        "history": "Sukiyaki er en etableret japansk gryderet med regionale tilberedningsmåder.",
        "flavor": "Sød, salt og fyldig.",
        "technique": "Tilbered kødet hurtigt i den koncentrerede sauce.",
        "essentials": [
          "400 g tynde skiver oksekød",
          "200 g tofu",
          "200 g kinakål"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–50 min",
          "ingredients": [
            "400 g tynde skiver oksekød",
            "200 g tofu",
            "200 g kinakål",
            "100 g svampe",
            "shiratakinudler",
            "100 ml dashi",
            "4 spsk sojasauce",
            "3 spsk mirin",
            "1 spsk sukker"
          ],
          "steps": [
            "Bland dashi, sojasauce, mirin og sukker.",
            "Brun kødet kort i gryden.",
            "Tilsæt sauce, tofu, svampe, nudler og kål.",
            "Lad simre, til grøntsagerne er møre, og kødet er færdigt."
          ]
        },
        "variants": [
          "Kantō- og Kansai-stil har forskellige fremgangsmåder."
        ],
        "serving": [
          "Servér med ris. Brug pasteuriseret æg, hvis det skal serveres råt som dip."
        ],
        "commonMistakes": [
          "Lad ikke de tynde kødskiver koge unødigt længe."
        ]
      }
    },
    "fi": {
      "summary": "Japanilainen pataruoka, jossa on ohuita naudanlihaviipaleita, tofua ja kasviksia makeahkossa soijakastikkeessa.",
      "body": {
        "overview": "Ainekset kypsennetään matalassa padassa soijakastikkeen, sokerin ja mirinin kanssa.",
        "history": "Sukiyaki on vakiintunut japanilainen pataruoka, jolla on alueellisia valmistustapoja.",
        "flavor": "Makea, suolainen ja täyteläinen.",
        "technique": "Kypsennä liha nopeasti väkevässä kastikkeessa.",
        "essentials": [
          "400 g ohuita naudanlihaviipaleita",
          "200 g tofua",
          "200 g kiinankaalia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–50 min",
          "ingredients": [
            "400 g ohuita naudanlihaviipaleita",
            "200 g tofua",
            "200 g kiinankaalia",
            "100 g sieniä",
            "shiratakinuudeleita",
            "100 ml dashilientä",
            "4 rkl soijakastiketta",
            "3 rkl miriniä",
            "1 rkl sokeria"
          ],
          "steps": [
            "Sekoita dashi, soijakastike, mirin ja sokeri.",
            "Ruskista liha nopeasti padassa.",
            "Lisää kastike, tofu, sienet, nuudelit ja kaali.",
            "Hauduta, kunnes kasvikset ovat pehmeitä ja liha kypsää."
          ]
        },
        "variants": [
          "Kantōn ja Kansain valmistustavat eroavat toisistaan."
        ],
        "serving": [
          "Tarjoa riisin kanssa. Käytä pastöroitua kananmunaa, jos muna tarjotaan raakana dippinä."
        ],
        "commonMistakes": [
          "Älä keitä ohuita lihaviipaleita tarpeettoman pitkään."
        ]
      }
    },
    "is": {
      "summary": "Japanskur pottréttur með þunnum nautakjötssneiðum, tófú og grænmeti í sætlegri sojasósu.",
      "body": {
        "overview": "Hráefnin eru elduð í grunnum potti með sojasósu, sykri og mirin.",
        "history": "Sukiyaki er rótgróinn japanskur pottréttur með svæðisbundnum eldunaraðferðum.",
        "flavor": "Sætt, salt og bragðmikið.",
        "technique": "Eldið kjötið hratt í bragðmikilli, þéttri sósunni.",
        "essentials": [
          "400 g þunnar nautakjötssneiðar",
          "200 g tófú",
          "200 g kínakál"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–50 mín.",
          "ingredients": [
            "400 g þunnar nautakjötssneiðar",
            "200 g tófú",
            "200 g kínakál",
            "100 g sveppir",
            "shirataki-núðlur",
            "100 ml dashi",
            "4 msk sojasósa",
            "3 msk mirin",
            "1 msk sykur"
          ],
          "steps": [
            "Blandið dashi, sojasósu, mirin og sykri saman.",
            "Brúnið kjötið stutt í pottinum.",
            "Bætið sósu, tófú, sveppum, núðlum og káli við.",
            "Látið malla þar til grænmetið er mjúkt og kjötið tilbúið."
          ]
        },
        "variants": [
          "Kantō- og Kansai-stíll nota ólíkar aðferðir."
        ],
        "serving": [
          "Berið fram með hrísgrjónum. Notið gerilsneytt egg ef það er borið fram hrátt sem ídýfa."
        ],
        "commonMistakes": [
          "Sjóðið þunnu kjötsneiðarnar ekki lengur en þörf er á."
        ]
      }
    }
  },
  "shabu-shabu": {
    "nn": {
      "summary": "Japansk grytemåltid der tynne kjøtskiver og grønsaker trekkjer i varm kraft.",
      "body": {
        "overview": "Ingrediensane blir laga ved bordet og dyppa i saus.",
        "history": "Shabu-shabu er ein kjend japansk nabemono- eller gryterett.",
        "flavor": "Mild kraft med frisk eller nøtteaktig dipp.",
        "technique": "Trekk små porsjonar kjøt i varm kraft til det er ferdig.",
        "essentials": [
          "400 g tynne storfekjøtskiver",
          "1,5 l vatn",
          "kombu"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–50 min",
          "ingredients": [
            "400 g tynne storfekjøtskiver",
            "1,5 l vatn",
            "kombu",
            "200 g tofu",
            "kinakål",
            "sopp",
            "ponzu",
            "sesamsaus"
          ],
          "steps": [
            "Trekk kombu i vatn og ta han ut før krafta kokar.",
            "Tilset tofu, sopp og grønsaker.",
            "Trekk kjøtskivene i små omgangar til dei er ferdige.",
            "Server med ponzu og sesamsaus."
          ]
        },
        "variants": [
          "Variant med svinekjøt eller sjømat."
        ],
        "serving": [
          "Avslutt gjerne måltidet med nudlar i krafta."
        ],
        "commonMistakes": [
          "Bruk separate reiskapar til rått og ferdig kjøt."
        ]
      }
    },
    "sv": {
      "summary": "Japansk grytmåltid där tunna köttskivor och grönsaker får sjuda i varm buljong.",
      "body": {
        "overview": "Ingredienserna tillagas vid bordet och doppas i sås.",
        "history": "Shabu-shabu är en välkänd japansk nabemono- eller gryträtt.",
        "flavor": "Mild buljong med frisk eller nötig dippsås.",
        "technique": "Tillaga små portioner kött i varm buljong tills de är klara.",
        "essentials": [
          "400 g tunna nötköttsskivor",
          "1,5 l vatten",
          "kombu"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–50 min",
          "ingredients": [
            "400 g tunna nötköttsskivor",
            "1,5 l vatten",
            "kombu",
            "200 g tofu",
            "salladskål",
            "svamp",
            "ponzu",
            "sesamsås"
          ],
          "steps": [
            "Låt kombu dra i vatten och ta upp den innan buljongen kokar.",
            "Tillsätt tofu, svamp och grönsaker.",
            "Låt köttskivorna sjuda i små omgångar tills de är klara.",
            "Servera med ponzu och sesamsås."
          ]
        },
        "variants": [
          "Varianter med fläskkött eller fisk och skaldjur."
        ],
        "serving": [
          "Avsluta gärna måltiden med nudlar i buljongen."
        ],
        "commonMistakes": [
          "Använd separata redskap för rått och tillagat kött."
        ]
      }
    },
    "da": {
      "summary": "Japansk grydemåltid, hvor tynde kødskiver og grøntsager tilberedes i varm fond.",
      "body": {
        "overview": "Ingredienserne tilberedes ved bordet og dyppes i sauce.",
        "history": "Shabu-shabu er en kendt japansk nabemono- eller gryderet.",
        "flavor": "Mild fond med frisk eller nøddeagtig dip.",
        "technique": "Lad små portioner kød trække i varm fond, til de er færdige.",
        "essentials": [
          "400 g tynde skiver oksekød",
          "1,5 l vand",
          "kombu"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–50 min",
          "ingredients": [
            "400 g tynde skiver oksekød",
            "1,5 l vand",
            "kombu",
            "200 g tofu",
            "kinakål",
            "svampe",
            "ponzu",
            "sesamsauce"
          ],
          "steps": [
            "Lad kombu trække i vand, og tag den op, før fonden koger.",
            "Tilsæt tofu, svampe og grøntsager.",
            "Tilbered kødskiverne i små omgange, til de er færdige.",
            "Servér med ponzu og sesamsauce."
          ]
        },
        "variants": [
          "Varianter med svinekød eller fisk og skaldyr."
        ],
        "serving": [
          "Afslut gerne måltidet med nudler i fonden."
        ],
        "commonMistakes": [
          "Brug separate redskaber til råt og tilberedt kød."
        ]
      }
    },
    "fi": {
      "summary": "Japanilainen pata-ateria, jossa ohuita lihaviipaleita ja kasviksia kypsennetään kuumassa liemessä.",
      "body": {
        "overview": "Ainekset kypsennetään pöydässä ja kastetaan kastikkeeseen.",
        "history": "Shabu-shabu on tunnettu japanilainen nabemono- eli pataruoka.",
        "flavor": "Mieto liemi ja raikas tai pähkinäinen dippi.",
        "technique": "Kypsennä pieniä lihaeriä kuumassa liemessä.",
        "essentials": [
          "400 g ohuita naudanlihaviipaleita",
          "1,5 l vettä",
          "kombua"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–50 min",
          "ingredients": [
            "400 g ohuita naudanlihaviipaleita",
            "1,5 l vettä",
            "kombua",
            "200 g tofua",
            "kiinankaalia",
            "sieniä",
            "ponzua",
            "seesamikastiketta"
          ],
          "steps": [
            "Anna kombun maustaa vesi ja poista se ennen liemen kiehumista.",
            "Lisää tofu, sienet ja kasvikset.",
            "Kypsennä lihaviipaleet pienissä erissä.",
            "Tarjoa ponzun ja seesamikastikkeen kanssa."
          ]
        },
        "variants": [
          "Muunnelmia porsaanlihalla tai merenelävillä."
        ],
        "serving": [
          "Aterian voi viimeistellä kypsentämällä nuudeleita liemessä."
        ],
        "commonMistakes": [
          "Käytä eri välineitä raa'alle ja kypsälle lihalle."
        ]
      }
    },
    "is": {
      "summary": "Japönsk pottmáltíð þar sem þunnar kjötsneiðar og grænmeti eru elduð í heitu soði.",
      "body": {
        "overview": "Hráefnin eru elduð við borðið og þeim dýft í sósu.",
        "history": "Shabu-shabu er þekktur japanskur nabemono- eða pottréttur.",
        "flavor": "Milt soð með ferskri eða hnetukenndri ídýfu.",
        "technique": "Eldið litla skammta af kjöti í heitu soði þar til það er tilbúið.",
        "essentials": [
          "400 g þunnar nautakjötssneiðar",
          "1,5 l vatn",
          "kombu"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–50 mín.",
          "ingredients": [
            "400 g þunnar nautakjötssneiðar",
            "1,5 l vatn",
            "kombu",
            "200 g tófú",
            "kínakál",
            "sveppir",
            "ponzu",
            "sesamsósa"
          ],
          "steps": [
            "Látið kombu draga í vatninu og fjarlægið það áður en soðið sýður.",
            "Bætið tófú, sveppum og grænmeti við.",
            "Eldið kjötsneiðarnar í litlum skömmtum þar til þær eru tilbúnar.",
            "Berið fram með ponzu og sesamsósu."
          ]
        },
        "variants": [
          "Afbrigði með svínakjöti eða sjávarfangi."
        ],
        "serving": [
          "Gott er að ljúka máltíðinni með núðlum í soðinu."
        ],
        "commonMistakes": [
          "Notið aðskilin áhöld fyrir hrátt og eldað kjöt."
        ]
      }
    }
  },
  "katsudon": {
    "nn": {
      "summary": "Japansk risbolle med panert svinekotelett, lauk og egg.",
      "body": {
        "overview": "Tonkatsu trekkjer kort i ei søt-salt dashi- og soyablanding med egg.",
        "history": "Katsudon høyrer til den japanske donburi-tradisjonen med topping over ris.",
        "flavor": "Fyldig, søt-salt og saftig.",
        "technique": "Lat det panerte kjøtet trekkje kort i sausen før egget stivnar.",
        "essentials": [
          "4 svinekotelettar utan bein",
          "mjøl",
          "2 egg til panering"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–50 min",
          "ingredients": [
            "4 svinekotelettar utan bein",
            "mjøl",
            "2 egg til panering",
            "panko",
            "olje",
            "600 g kokt ris",
            "1 lauk",
            "200 ml dashi",
            "3 ss soyasaus",
            "2 ss mirin",
            "4 egg"
          ],
          "steps": [
            "Vend kotelettane i mjøl, egg og panko.",
            "Steik i olje til gjennomsteikte og skjer i strimlar.",
            "Kok lauk i dashi, soyasaus og mirin.",
            "Legg kjøtet i sausen, hell over samanpiska egg og lat det stivne.",
            "Server over varm ris."
          ]
        },
        "variants": [
          "Sauce katsudon blir servert med saus utan eggeblandinga."
        ],
        "serving": [
          "Topp gjerne med vårlauk."
        ],
        "commonMistakes": [
          "Ikkje lat paneringa trekkje så lenge at ho går i oppløysing."
        ]
      }
    },
    "sv": {
      "summary": "Japansk risskål med panerad fläskkotlett, lök och ägg.",
      "body": {
        "overview": "Tonkatsu får sjuda kort i en sötsalt blandning av dashi och soja med ägg.",
        "history": "Katsudon tillhör den japanska donburitraditionen med topping över ris.",
        "flavor": "Fyllig, sötsalt och saftig.",
        "technique": "Låt det panerade köttet sjuda kort i såsen innan ägget stelnar.",
        "essentials": [
          "4 benfria fläskkotletter",
          "mjöl",
          "2 ägg till panering"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–50 min",
          "ingredients": [
            "4 benfria fläskkotletter",
            "mjöl",
            "2 ägg till panering",
            "panko",
            "olja",
            "600 g kokt ris",
            "1 lök",
            "200 ml dashi",
            "3 msk soja",
            "2 msk mirin",
            "4 ägg"
          ],
          "steps": [
            "Vänd kotletterna i mjöl, ägg och panko.",
            "Stek i olja tills de är genomstekta och skär i strimlor.",
            "Koka lök i dashi, soja och mirin.",
            "Lägg köttet i såsen, häll över uppvispat ägg och låt det stelna.",
            "Servera över varmt ris."
          ]
        },
        "variants": [
          "Sauce katsudon serveras med sås utan äggblandningen."
        ],
        "serving": [
          "Toppa gärna med salladslök."
        ],
        "commonMistakes": [
          "Låt inte paneringen dra så länge att den löses upp."
        ]
      }
    },
    "da": {
      "summary": "Japansk risskål med paneret svinekotelet, løg og æg.",
      "body": {
        "overview": "Tonkatsu tilberedes kort i en sød-salt blanding af dashi og soja med æg.",
        "history": "Katsudon hører til den japanske donburi-tradition med fyld oven på ris.",
        "flavor": "Fyldig, sød-salt og saftig.",
        "technique": "Lad det panerede kød simre kort i saucen, før ægget sætter sig.",
        "essentials": [
          "4 svinekoteletter uden ben",
          "mel",
          "2 æg til panering"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–50 min",
          "ingredients": [
            "4 svinekoteletter uden ben",
            "mel",
            "2 æg til panering",
            "panko",
            "olie",
            "600 g kogte ris",
            "1 løg",
            "200 ml dashi",
            "3 spsk sojasauce",
            "2 spsk mirin",
            "4 æg"
          ],
          "steps": [
            "Vend koteletterne i mel, æg og panko.",
            "Steg i olie, til de er gennemstegte, og skær i strimler.",
            "Kog løg i dashi, sojasauce og mirin.",
            "Læg kødet i saucen, hæld sammenpisket æg over, og lad det sætte sig.",
            "Servér over varme ris."
          ]
        },
        "variants": [
          "Sauce katsudon serveres med sauce uden æggeblandingen."
        ],
        "serving": [
          "Top gerne med forårsløg."
        ],
        "commonMistakes": [
          "Lad ikke paneringen trække så længe, at den går i opløsning."
        ]
      }
    },
    "fi": {
      "summary": "Japanilainen riisikulho, jossa on paneroitu porsaankyljys, sipulia ja kananmunaa.",
      "body": {
        "overview": "Tonkatsua haudutetaan hetki makeansuolaisessa dashi-soijaseoksessa kananmunan kanssa.",
        "history": "Katsudon kuuluu japanilaiseen donburiperinteeseen, jossa riisin päälle asetellaan täytteitä.",
        "flavor": "Täyteläinen, makeansuolainen ja mehukas.",
        "technique": "Hauduta paneroitua lihaa kastikkeessa hetki ennen kananmunan hyytymistä.",
        "essentials": [
          "4 luutonta porsaankyljystä",
          "jauhoja",
          "2 kananmunaa panerointiin"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–50 min",
          "ingredients": [
            "4 luutonta porsaankyljystä",
            "jauhoja",
            "2 kananmunaa panerointiin",
            "pankojauhoja",
            "öljyä",
            "600 g keitettyä riisiä",
            "1 sipuli",
            "200 ml dashilientä",
            "3 rkl soijakastiketta",
            "2 rkl miriniä",
            "4 kananmunaa"
          ],
          "steps": [
            "Kääntele kyljykset jauhoissa, kananmunassa ja pankojauhoissa.",
            "Paista öljyssä läpikypsiksi ja leikkaa suikaleiksi.",
            "Keitä sipuli dashissa, soijakastikkeessa ja mirinissä.",
            "Aseta liha kastikkeeseen, kaada päälle vatkattu kananmuna ja anna hyytyä.",
            "Tarjoa kuuman riisin päällä."
          ]
        },
        "variants": [
          "Sauce katsudon tarjotaan kastikkeen kanssa ilman munaseosta."
        ],
        "serving": [
          "Viimeistele halutessasi kevätsipulilla."
        ],
        "commonMistakes": [
          "Älä anna paneroinnin liota niin pitkään, että se hajoaa."
        ]
      }
    },
    "is": {
      "summary": "Japönsk hrísgrjónaskál með brauðaðri svínakótelettu, lauk og eggi.",
      "body": {
        "overview": "Tonkatsu er látið malla stutt í sætsaltri blöndu af dashi og soja með eggi.",
        "history": "Katsudon tilheyrir japanskri donburi-hefð þar sem meðlæti er sett ofan á hrísgrjón.",
        "flavor": "Bragðmikið, sætsalt og safaríkt.",
        "technique": "Látið brauðaða kjötið malla stutt í sósunni áður en eggið stífnar.",
        "essentials": [
          "4 beinlausar svínakótelettur",
          "hveiti",
          "2 egg til brauðunar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–50 mín.",
          "ingredients": [
            "4 beinlausar svínakótelettur",
            "hveiti",
            "2 egg til brauðunar",
            "panko",
            "olía",
            "600 g soðin hrísgrjón",
            "1 laukur",
            "200 ml dashi",
            "3 msk sojasósa",
            "2 msk mirin",
            "4 egg"
          ],
          "steps": [
            "Veltið kótelettunum upp úr hveiti, eggi og panko.",
            "Steikið í olíu þar til þær eru gegnsteiktar og skerið í ræmur.",
            "Sjóðið lauk í dashi, sojasósu og mirin.",
            "Setjið kjötið í sósuna, hellið hrærðu eggi yfir og látið það stífna.",
            "Berið fram ofan á heitum hrísgrjónum."
          ]
        },
        "variants": [
          "Sauce katsudon er borið fram með sósu án eggjablöndunnar."
        ],
        "serving": [
          "Setjið gjarnan vorlauk ofan á."
        ],
        "commonMistakes": [
          "Látið brauðhjúpinn ekki liggja svo lengi í sósunni að hann leysist upp."
        ]
      }
    }
  },
  "kung-pao-chicken": {
    "nn": {
      "summary": "Sichuanrett med woksteikt kylling, tørka chili og peanøtter.",
      "body": {
        "overview": "Små kyllingbitar blir steikte raskt med aromatiske ingrediensar og ein konsentrert sursøt saus.",
        "history": "Gong bao ji ding er ein klassikar i Sichuan-kjøkkenet, med mange internasjonale restaurantvariantar.",
        "flavor": "Sterk, nøtteaktig, syrleg og lett døyvande frå sichuanpepar.",
        "technique": "Klargjer alle ingrediensane før woken blir varma opp.",
        "essentials": [
          "500 g kyllinglårfilet",
          "60 g peanøtter",
          "tørka chili"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30 min",
          "ingredients": [
            "500 g kyllinglårfilet",
            "60 g peanøtter",
            "tørka chili",
            "1 ts sichuanpepar",
            "2 ss soyasaus",
            "1 ss svart riseddik",
            "1 ts sukker",
            "maisstivelse",
            "vårlauk",
            "olje"
          ],
          "steps": [
            "Skjer kyllingen i små terningar og bland med litt soyasaus og stivelse.",
            "Bland eddik, sukker og resten av soyasausen.",
            "Fres chili og sichuanpepar kort, tilset kylling og steik han gjennom.",
            "Vend inn saus, vårlauk og peanøtter."
          ]
        },
        "variants": [
          "Restaurantvariantar kan innehalde paprika eller andre grønsaker."
        ],
        "serving": [
          "Server med dampa ris."
        ],
        "commonMistakes": [
          "Ikkje lat tørka chili svi seg."
        ]
      }
    },
    "sv": {
      "summary": "Sichuanrätt med wokad kyckling, torkad chili och jordnötter.",
      "body": {
        "overview": "Små kycklingbitar steks snabbt med aromatiska ingredienser och en koncentrerad sötsur sås.",
        "history": "Gong bao ji ding är en klassiker i Sichuanköket, med många internationella restaurangvarianter.",
        "flavor": "Stark, nötig, syrlig och lätt bedövande av sichuanpeppar.",
        "technique": "Förbered alla ingredienser innan woken värms upp.",
        "essentials": [
          "500 g kycklinglårfilé",
          "60 g jordnötter",
          "torkad chili"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30 min",
          "ingredients": [
            "500 g kycklinglårfilé",
            "60 g jordnötter",
            "torkad chili",
            "1 tsk sichuanpeppar",
            "2 msk soja",
            "1 msk svart risvinäger",
            "1 tsk socker",
            "majsstärkelse",
            "salladslök",
            "olja"
          ],
          "steps": [
            "Skär kycklingen i små tärningar och blanda med lite soja och stärkelse.",
            "Blanda vinäger, socker och resten av sojan.",
            "Fräs chili och sichuanpeppar kort, tillsätt kyckling och stek den genomstekt.",
            "Vänd ner sås, salladslök och jordnötter."
          ]
        },
        "variants": [
          "Restaurangvarianter kan innehålla paprika eller andra grönsaker."
        ],
        "serving": [
          "Servera med ångkokt ris."
        ],
        "commonMistakes": [
          "Låt inte den torkade chilin brännas."
        ]
      }
    },
    "da": {
      "summary": "Sichuanret med wokstegt kylling, tørret chili og jordnødder.",
      "body": {
        "overview": "Små kyllingestykker steges hurtigt med aromatiske ingredienser og en koncentreret sursød sauce.",
        "history": "Gong bao ji ding er en klassiker i Sichuan-køkkenet med mange internationale restaurantvarianter.",
        "flavor": "Stærk, nøddeagtig, syrlig og let bedøvende fra sichuanpeber.",
        "technique": "Klargør alle ingredienserne, før wokken varmes op.",
        "essentials": [
          "500 g kyllingelårfilet",
          "60 g jordnødder",
          "tørret chili"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30 min",
          "ingredients": [
            "500 g kyllingelårfilet",
            "60 g jordnødder",
            "tørret chili",
            "1 tsk sichuanpeber",
            "2 spsk sojasauce",
            "1 spsk sort riseddike",
            "1 tsk sukker",
            "majsstivelse",
            "forårsløg",
            "olie"
          ],
          "steps": [
            "Skær kyllingen i små tern, og bland med lidt sojasauce og stivelse.",
            "Bland eddike, sukker og resten af sojasaucen.",
            "Svits chili og sichuanpeber kort, tilsæt kylling, og gennemsteg den.",
            "Vend sauce, forårsløg og jordnødder i."
          ]
        },
        "variants": [
          "Restaurantvarianter kan indeholde peberfrugt eller andre grøntsager."
        ],
        "serving": [
          "Servér med dampede ris."
        ],
        "commonMistakes": [
          "Lad ikke tørret chili brænde på."
        ]
      }
    },
    "fi": {
      "summary": "Sichuanilainen wokattu kanaruoka, jossa on kuivattua chiliä ja maapähkinöitä.",
      "body": {
        "overview": "Pienet kananpalat paistetaan nopeasti aromaattisten ainesten ja väkevän hapanimeläkastikkeen kanssa.",
        "history": "Gong bao ji ding on sichuanilaisen keittiön klassikko, josta on monia kansainvälisiä ravintolamuunnelmia.",
        "flavor": "Tulinen, pähkinäinen, hapan ja sichuaninpippurin ansiosta hieman puuduttava.",
        "technique": "Valmistele kaikki ainekset ennen wokkipannun kuumentamista.",
        "essentials": [
          "500 g luutonta kanan reisilihaa",
          "60 g maapähkinöitä",
          "kuivattua chiliä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30 min",
          "ingredients": [
            "500 g luutonta kanan reisilihaa",
            "60 g maapähkinöitä",
            "kuivattua chiliä",
            "1 tl sichuaninpippuria",
            "2 rkl soijakastiketta",
            "1 rkl mustaa riisietikkaa",
            "1 tl sokeria",
            "maissitärkkelystä",
            "kevätsipulia",
            "öljyä"
          ],
          "steps": [
            "Leikkaa kana pieniksi kuutioiksi ja sekoita tilkkaan soijakastiketta ja tärkkelystä.",
            "Sekoita etikka, sokeri ja loppu soijakastike.",
            "Kuullota chiliä ja sichuaninpippuria hetki, lisää kana ja paista läpikypsäksi.",
            "Kääntele joukkoon kastike, kevätsipuli ja maapähkinät."
          ]
        },
        "variants": [
          "Ravintolamuunnelmat voivat sisältää paprikaa tai muita kasviksia."
        ],
        "serving": [
          "Tarjoa höyrytetyn riisin kanssa."
        ],
        "commonMistakes": [
          "Älä polta kuivattua chiliä."
        ]
      }
    },
    "is": {
      "summary": "Sichuan-réttur með woksteiktum kjúklingi, þurrkuðu chili og jarðhnetum.",
      "body": {
        "overview": "Litlir kjúklingabitar eru steiktir hratt með ilmandi hráefnum og bragðmikilli súrsætri sósu.",
        "history": "Gong bao ji ding er klassískur réttur í Sichuan-matargerð með mörgum alþjóðlegum veitingahúsaafbrigðum.",
        "flavor": "Sterkt, hnetukennt, súrt og örlítið deyfandi vegna Sichuan-pipars.",
        "technique": "Undirbúið öll hráefni áður en wokpannan er hituð.",
        "essentials": [
          "500 g úrbeinuð kjúklingalæri",
          "60 g jarðhnetur",
          "þurrkað chili"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30 mín.",
          "ingredients": [
            "500 g úrbeinuð kjúklingalæri",
            "60 g jarðhnetur",
            "þurrkað chili",
            "1 tsk Sichuan-pipar",
            "2 msk sojasósa",
            "1 msk svart hrísgrjónaedik",
            "1 tsk sykur",
            "maíssterkja",
            "vorlaukur",
            "olía"
          ],
          "steps": [
            "Skerið kjúklinginn í litla teninga og blandið við smá sojasósu og sterkju.",
            "Blandið ediki, sykri og afganginum af sojasósunni saman.",
            "Steikið chili og Sichuan-pipar stutt, bætið kjúklingi við og gegnsteikið.",
            "Blandið sósu, vorlauk og jarðhnetum saman við."
          ]
        },
        "variants": [
          "Veitingahúsaafbrigði geta innihaldið papriku eða annað grænmeti."
        ],
        "serving": [
          "Berið fram með gufusoðnum hrísgrjónum."
        ],
        "commonMistakes": [
          "Látið þurrkaða chili-piparinn ekki brenna."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
