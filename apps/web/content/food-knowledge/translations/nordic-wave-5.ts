import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave5 = {
  "japchae": {
    "nn": {
      "summary": "Koreanske glasnudlar av søtpotetstivelse med grønsaker og soya- og sesamsaus.",
      "body": {
        "overview": "Nudlane blir blanda med steikte grønsaker og eventuelt kjøt.",
        "history": "Japchae blir servert både til fest og som kvardagsmat i Korea.",
        "flavor": "Elastiske nudlar, mild sødme og sesamaroma.",
        "technique": "Lag grønsakene kvar for seg for å bevare teksturen.",
        "essentials": [
          "200 g dangmyeon",
          "1 gulrot",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "200 g dangmyeon",
            "1 gulrot",
            "1 lauk",
            "150 g spinat",
            "100 g sopp",
            "3 ss soyasaus",
            "sesamolje",
            "sukker"
          ],
          "steps": [
            "Kok nudlane etter rettleiinga på pakken.",
            "Steik lauk, gulrot og sopp, og forvell spinaten.",
            "Bland nudlane med grønsakene, soyasaus og litt sukker.",
            "Smak til med sesamolje."
          ]
        },
        "variants": [
          "Variant med storfekjøt eller utan kjøt."
        ],
        "serving": [
          "Server lun eller ved romtemperatur som del av måltidet."
        ],
        "commonMistakes": [
          "Ikkje kok glasnudlane for lenge."
        ]
      }
    },
    "sv": {
      "summary": "Koreanska glasnudlar av sötpotatisstärkelse med grönsaker och soja- och sesamsås.",
      "body": {
        "overview": "Nudlarna blandas med stekta grönsaker och eventuellt kött.",
        "history": "Japchae serveras både till fest och som vardagsmat i Korea.",
        "flavor": "Elastiska nudlar, mild sötma och sesamarom.",
        "technique": "Tillaga grönsakerna separat för att bevara konsistensen.",
        "essentials": [
          "200 g dangmyeon",
          "1 morot",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "200 g dangmyeon",
            "1 morot",
            "1 lök",
            "150 g spenat",
            "100 g svamp",
            "3 msk soja",
            "sesamolja",
            "socker"
          ],
          "steps": [
            "Koka nudlarna enligt anvisningarna på förpackningen.",
            "Stek lök, morot och svamp och blanchera spenaten.",
            "Blanda nudlarna med grönsakerna, soja och lite socker.",
            "Smaka av med sesamolja."
          ]
        },
        "variants": [
          "Varianter med nötkött eller utan kött."
        ],
        "serving": [
          "Servera ljummen eller rumstempererad som del av måltiden."
        ],
        "commonMistakes": [
          "Överkoka inte glasnudlarna."
        ]
      }
    },
    "da": {
      "summary": "Koreanske glasnudler af sødkartoffelstivelse med grøntsager og soja-sesamsauce.",
      "body": {
        "overview": "Nudlerne blandes med stegte grøntsager og eventuelt kød.",
        "history": "Japchae serveres både til fest og som hverdagsmad i Korea.",
        "flavor": "Elastiske nudler, mild sødme og sesamaroma.",
        "technique": "Tilbered grøntsagerne separat for at bevare konsistensen.",
        "essentials": [
          "200 g dangmyeon",
          "1 gulerod",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "200 g dangmyeon",
            "1 gulerod",
            "1 løg",
            "150 g spinat",
            "100 g svampe",
            "3 spsk sojasauce",
            "sesamolie",
            "sukker"
          ],
          "steps": [
            "Kog nudlerne efter anvisningen på pakken.",
            "Steg løg, gulerod og svampe, og blanchér spinaten.",
            "Bland nudlerne med grøntsagerne, sojasauce og lidt sukker.",
            "Smag til med sesamolie."
          ]
        },
        "variants": [
          "Varianter med oksekød eller uden kød."
        ],
        "serving": [
          "Servér lun eller ved stuetemperatur som del af måltidet."
        ],
        "commonMistakes": [
          "Kog ikke glasnudlerne for længe."
        ]
      }
    },
    "fi": {
      "summary": "Korealaisia bataattitärkkelyksestä valmistettuja lasinuudeleita kasvisten ja soija-seesamikastikkeen kanssa.",
      "body": {
        "overview": "Nuudelit sekoitetaan paistettuihin kasviksiin ja haluttaessa lihaan.",
        "history": "Japchaeta tarjotaan Koreassa sekä juhla- että arkiruokana.",
        "flavor": "Kimmoisat nuudelit, mieto makeus ja seesamin aromi.",
        "technique": "Kypsennä kasvikset erikseen, jotta niiden rakenne säilyy.",
        "essentials": [
          "200 g dangmyeon-nuudeleita",
          "1 porkkana",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "200 g dangmyeon-nuudeleita",
            "1 porkkana",
            "1 sipuli",
            "150 g pinaattia",
            "100 g sieniä",
            "3 rkl soijakastiketta",
            "seesamiöljyä",
            "sokeria"
          ],
          "steps": [
            "Keitä nuudelit pakkauksen ohjeen mukaan.",
            "Paista sipuli, porkkana ja sienet ja ryöppää pinaatti.",
            "Sekoita nuudelit kasviksiin, soijakastikkeeseen ja pieneen määrään sokeria.",
            "Mausta seesamiöljyllä."
          ]
        },
        "variants": [
          "Muunnelmia naudanlihalla tai ilman lihaa."
        ],
        "serving": [
          "Tarjoa haaleana tai huoneenlämpöisenä osana ateriaa."
        ],
        "commonMistakes": [
          "Älä keitä lasinuudeleita liian pitkään."
        ]
      }
    },
    "is": {
      "summary": "Kóreskar glernúðlur úr sætkartöflusterkju með grænmeti og soja- og sesamsósu.",
      "body": {
        "overview": "Núðlunum er blandað saman við steikt grænmeti og ef til vill kjöt.",
        "history": "Japchae er borið fram bæði við hátíðleg tækifæri og í hversdagsmat í Kóreu.",
        "flavor": "Teygjanlegar núðlur, mild sæta og sesamilmur.",
        "technique": "Eldið grænmetið hvert í sínu lagi til að varðveita áferðina.",
        "essentials": [
          "200 g dangmyeon",
          "1 gulrót",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "200 g dangmyeon",
            "1 gulrót",
            "1 laukur",
            "150 g spínat",
            "100 g sveppir",
            "3 msk sojasósa",
            "sesamolía",
            "sykur"
          ],
          "steps": [
            "Sjóðið núðlurnar samkvæmt leiðbeiningum á pakkanum.",
            "Steikið lauk, gulrót og sveppi og snöggsjóðið spínatið.",
            "Blandið núðlunum saman við grænmetið, sojasósu og smá sykur.",
            "Smakkið til með sesamolíu."
          ]
        },
        "variants": [
          "Afbrigði með nautakjöti eða án kjöts."
        ],
        "serving": [
          "Berið fram volgt eða við stofuhita sem hluta af máltíð."
        ],
        "commonMistakes": [
          "Ofsjóðið ekki glernúðlurnar."
        ]
      }
    }
  },
  "kimchi-jjigae": {
    "nn": {
      "summary": "Koreansk gryte med fermentert kimchi, tofu og ofte svinekjøt.",
      "body": {
        "overview": "Mogen kimchi gjev gryta syre, chili og umami.",
        "history": "Kimchi jjigae er ein vanleg koreansk heimerett.",
        "flavor": "Syrleg, sterk og fyldig.",
        "technique": "Bruk godt mogna kimchi og lat gryta småkoke.",
        "essentials": [
          "300 g kimchi",
          "200 g tofu",
          "200 g svinekjøt"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "300 g kimchi",
            "200 g tofu",
            "200 g svinekjøt",
            "500 ml kraft",
            "1 lauk",
            "gochugaru"
          ],
          "steps": [
            "Steik svinekjøt og kimchi kort.",
            "Tilset kraft, lauk og chili etter smak.",
            "Lat småkoke til kjøtet er gjennomsteikt.",
            "Tilset tofu mot slutten."
          ]
        },
        "variants": [
          "Variant med tunfisk eller utan kjøt."
        ],
        "serving": [
          "Server med ris og små siderettar."
        ],
        "commonMistakes": [
          "Ikkje salt før du har smakt på kimchikrafta."
        ]
      }
    },
    "sv": {
      "summary": "Koreansk gryta med fermenterad kimchi, tofu och ofta fläskkött.",
      "body": {
        "overview": "Mogen kimchi ger grytan syra, chili och umami.",
        "history": "Kimchi jjigae är en vanlig koreansk hemmarätt.",
        "flavor": "Syrlig, stark och fyllig.",
        "technique": "Använd välmognad kimchi och låt grytan sjuda.",
        "essentials": [
          "300 g kimchi",
          "200 g tofu",
          "200 g fläskkött"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "300 g kimchi",
            "200 g tofu",
            "200 g fläskkött",
            "500 ml buljong",
            "1 lök",
            "gochugaru"
          ],
          "steps": [
            "Fräs fläskkött och kimchi kort.",
            "Tillsätt buljong, lök och chili efter smak.",
            "Låt sjuda tills köttet är genomkokt.",
            "Tillsätt tofu mot slutet."
          ]
        },
        "variants": [
          "Varianter med tonfisk eller utan kött."
        ],
        "serving": [
          "Servera med ris och små sidorätter."
        ],
        "commonMistakes": [
          "Salta inte innan du smakat på kimchibuljongen."
        ]
      }
    },
    "da": {
      "summary": "Koreansk gryde med fermenteret kimchi, tofu og ofte svinekød.",
      "body": {
        "overview": "Moden kimchi giver gryden syre, chili og umami.",
        "history": "Kimchi jjigae er en almindelig koreansk hjemmeret.",
        "flavor": "Syrlig, stærk og fyldig.",
        "technique": "Brug velmodnet kimchi, og lad gryden simre.",
        "essentials": [
          "300 g kimchi",
          "200 g tofu",
          "200 g svinekød"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "300 g kimchi",
            "200 g tofu",
            "200 g svinekød",
            "500 ml fond",
            "1 løg",
            "gochugaru"
          ],
          "steps": [
            "Steg svinekød og kimchi kort.",
            "Tilsæt fond, løg og chili efter smag.",
            "Lad simre, til kødet er gennemtilberedt.",
            "Tilsæt tofu mod slutningen."
          ]
        },
        "variants": [
          "Varianter med tun eller uden kød."
        ],
        "serving": [
          "Servér med ris og små sideretter."
        ],
        "commonMistakes": [
          "Salt ikke, før du har smagt på kimchifonden."
        ]
      }
    },
    "fi": {
      "summary": "Korealainen pata fermentoidusta kimchistä, tofusta ja usein porsaanlihasta.",
      "body": {
        "overview": "Kypsynyt kimchi antaa padalle happamuutta, chiliä ja umamia.",
        "history": "Kimchi jjigae on tavallinen korealainen kotiruoka.",
        "flavor": "Hapan, tulinen ja täyteläinen.",
        "technique": "Käytä hyvin kypsynyttä kimchiä ja anna padan hautua.",
        "essentials": [
          "300 g kimchiä",
          "200 g tofua",
          "200 g porsaanlihaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "300 g kimchiä",
            "200 g tofua",
            "200 g porsaanlihaa",
            "500 ml lientä",
            "1 sipuli",
            "gochugarua"
          ],
          "steps": [
            "Paista porsaanlihaa ja kimchiä hetki.",
            "Lisää liemi, sipuli ja chiliä maun mukaan.",
            "Hauduta, kunnes liha on läpikypsää.",
            "Lisää tofu loppuvaiheessa."
          ]
        },
        "variants": [
          "Muunnelmia tonnikalalla tai ilman lihaa."
        ],
        "serving": [
          "Tarjoa riisin ja pienten lisukkeiden kanssa."
        ],
        "commonMistakes": [
          "Älä lisää suolaa ennen kuin olet maistanut kimchilientä."
        ]
      }
    },
    "is": {
      "summary": "Kóreskur pottréttur með gerjuðu kimchi, tófú og oft svínakjöti.",
      "body": {
        "overview": "Vel þroskað kimchi gefur réttinum sýru, chili og umami.",
        "history": "Kimchi jjigae er algengur kóreskur heimilisréttur.",
        "flavor": "Súrt, sterkt og bragðmikið.",
        "technique": "Notið vel þroskað kimchi og látið réttinn malla.",
        "essentials": [
          "300 g kimchi",
          "200 g tófú",
          "200 g svínakjöt"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "300 g kimchi",
            "200 g tófú",
            "200 g svínakjöt",
            "500 ml soð",
            "1 laukur",
            "gochugaru"
          ],
          "steps": [
            "Steikið svínakjöt og kimchi stutt.",
            "Bætið soði, lauk og chili eftir smekk við.",
            "Látið malla þar til kjötið er gegnsoðið.",
            "Bætið tófú við undir lokin."
          ]
        },
        "variants": [
          "Afbrigði með túnfiski eða án kjöts."
        ],
        "serving": [
          "Berið fram með hrísgrjónum og litlum meðlætisréttum."
        ],
        "commonMistakes": [
          "Saltið ekki fyrr en þið hafið smakkað kimchi-soðið."
        ]
      }
    }
  },
  "tteokbokki": {
    "nn": {
      "summary": "Koreanske riskaker i ein søtleg og sterk chilisaus.",
      "body": {
        "overview": "Sylindriske riskaker blir kokte i ein saus med gochujang.",
        "history": "Den raude, sterke varianten er kjend frå koreansk gatemat.",
        "flavor": "Seig, mjuk og søtsterk.",
        "technique": "Lat riskakene småkoke til dei blir møre og sausen tjuknar.",
        "essentials": [
          "400 g koreanske riskaker",
          "500 ml kraft",
          "2 ss gochujang"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g koreanske riskaker",
            "500 ml kraft",
            "2 ss gochujang",
            "1 ss sukker",
            "1 ss soyasaus",
            "vårlauk"
          ],
          "steps": [
            "Bløytlegg riskakene ved behov etter rettleiinga på pakken.",
            "Kok opp kraft med gochujang, sukker og soyasaus.",
            "Tilset riskakene og småkok under omrøring til dei er møre.",
            "Topp med vårlauk."
          ]
        },
        "variants": [
          "Gungjung tteokbokki brukar ein soyabasert saus."
        ],
        "serving": [
          "Server gjerne med fiskekaker eller kokt egg."
        ],
        "commonMistakes": [
          "Ikkje lat sausen koke tørr før riskakene er møre."
        ]
      }
    },
    "sv": {
      "summary": "Koreanska riskakor i en sötaktig och stark chilisås.",
      "body": {
        "overview": "Cylindriska riskakor kokas i en sås med gochujang.",
        "history": "Den röda, starka varianten är känd från koreansk gatumat.",
        "flavor": "Seg, mjuk och sötstark.",
        "technique": "Låt riskakorna sjuda tills de mjuknar och såsen tjocknar.",
        "essentials": [
          "400 g koreanska riskakor",
          "500 ml buljong",
          "2 msk gochujang"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "400 g koreanska riskakor",
            "500 ml buljong",
            "2 msk gochujang",
            "1 msk socker",
            "1 msk soja",
            "salladslök"
          ],
          "steps": [
            "Blötlägg riskakorna vid behov enligt förpackningen.",
            "Koka upp buljong med gochujang, socker och soja.",
            "Tillsätt riskakorna och låt sjuda under omrörning tills de är mjuka.",
            "Toppa med salladslök."
          ]
        },
        "variants": [
          "Gungjung tteokbokki har en sojabaserad sås."
        ],
        "serving": [
          "Servera gärna med fiskkakor eller kokt ägg."
        ],
        "commonMistakes": [
          "Låt inte såsen koka torr innan riskakorna är mjuka."
        ]
      }
    },
    "da": {
      "summary": "Koreanske riskager i en sødlig og stærk chilisauce.",
      "body": {
        "overview": "Cylindriske riskager koges i en sauce med gochujang.",
        "history": "Den røde, stærke variant er kendt fra koreansk gademad.",
        "flavor": "Sej, blød og sødstærk.",
        "technique": "Lad riskagerne simre, til de er møre, og saucen tykner.",
        "essentials": [
          "400 g koreanske riskager",
          "500 ml fond",
          "2 spsk gochujang"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g koreanske riskager",
            "500 ml fond",
            "2 spsk gochujang",
            "1 spsk sukker",
            "1 spsk sojasauce",
            "forårsløg"
          ],
          "steps": [
            "Læg riskagerne i blød efter behov ifølge pakken.",
            "Bring fond med gochujang, sukker og sojasauce i kog.",
            "Tilsæt riskagerne, og lad simre under omrøring, til de er møre.",
            "Top med forårsløg."
          ]
        },
        "variants": [
          "Gungjung tteokbokki bruger en sojabaseret sauce."
        ],
        "serving": [
          "Servér gerne med fiskekager eller kogt æg."
        ],
        "commonMistakes": [
          "Lad ikke saucen koge tør, før riskagerne er møre."
        ]
      }
    },
    "fi": {
      "summary": "Korealaisia riisikakkuja makeahkossa ja tulisessa chilikastikkeessa.",
      "body": {
        "overview": "Sylinterinmuotoiset riisikakut keitetään gochujangia sisältävässä kastikkeessa.",
        "history": "Punainen, tulinen muunnelma tunnetaan korealaisena katuruokana.",
        "flavor": "Sitkeä, pehmeä ja makeantulinen.",
        "technique": "Hauduta riisikakkuja, kunnes ne pehmenevät ja kastike sakeutuu.",
        "essentials": [
          "400 g korealaisia riisikakkuja",
          "500 ml lientä",
          "2 rkl gochujangia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "400 g korealaisia riisikakkuja",
            "500 ml lientä",
            "2 rkl gochujangia",
            "1 rkl sokeria",
            "1 rkl soijakastiketta",
            "kevätsipulia"
          ],
          "steps": [
            "Liota riisikakut tarvittaessa pakkauksen ohjeen mukaan.",
            "Kuumenna liemi kiehuvaksi gochujangin, sokerin ja soijakastikkeen kanssa.",
            "Lisää riisikakut ja hauduta sekoittaen pehmeiksi.",
            "Viimeistele kevätsipulilla."
          ]
        },
        "variants": [
          "Gungjung tteokbokkissa käytetään soijapohjaista kastiketta."
        ],
        "serving": [
          "Tarjoa halutessasi kalakakkujen tai keitetyn kananmunan kanssa."
        ],
        "commonMistakes": [
          "Älä anna kastikkeen kiehua kuiviin ennen riisikakkujen pehmenemistä."
        ]
      }
    },
    "is": {
      "summary": "Kóreskar hrísgrjónakökur í sætlegri og sterkri chilisósu.",
      "body": {
        "overview": "Sívalar hrísgrjónakökur eru soðnar í sósu með gochujang.",
        "history": "Rauða, sterka afbrigðið er þekkt úr kóreskum götumat.",
        "flavor": "Seigt, mjúkt, sætt og sterkt.",
        "technique": "Látið hrísgrjónakökurnar malla þar til þær mýkjast og sósan þykknar.",
        "essentials": [
          "400 g kóreskar hrísgrjónakökur",
          "500 ml soð",
          "2 msk gochujang"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "400 g kóreskar hrísgrjónakökur",
            "500 ml soð",
            "2 msk gochujang",
            "1 msk sykur",
            "1 msk sojasósa",
            "vorlaukur"
          ],
          "steps": [
            "Leggið hrísgrjónakökurnar í bleyti ef þörf krefur samkvæmt pakkanum.",
            "Hitið soð með gochujang, sykri og sojasósu að suðu.",
            "Bætið hrísgrjónakökunum við og látið malla undir hræringu þar til þær eru mjúkar.",
            "Setjið vorlauk ofan á."
          ]
        },
        "variants": [
          "Gungjung tteokbokki er með sojagrunnsósu."
        ],
        "serving": [
          "Berið gjarnan fram með fiskikökum eða soðnu eggi."
        ],
        "commonMistakes": [
          "Látið sósuna ekki sjóða upp áður en hrísgrjónakökurnar eru mjúkar."
        ]
      }
    }
  },
  "samgyeopsal": {
    "nn": {
      "summary": "Koreansk grillrett av skiver av svinebuk.",
      "body": {
        "overview": "Kjøtet blir gjerne grilla ved bordet og ete med salatblad og tilbehøyr.",
        "history": "Samgyeopsal er vanleg i koreansk sosial grillmatkultur.",
        "flavor": "Fyldig og rista, balansert av friskt tilbehøyr.",
        "technique": "Grill i moderate omgangar og lat feittet renne av.",
        "essentials": [
          "600 g svinebuk i skiver",
          "salatblad",
          "kvitlauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "600 g svinebuk i skiver",
            "salatblad",
            "kvitlauk",
            "ssamjang",
            "kimchi",
            "ris"
          ],
          "steps": [
            "Grill kjøtet på varm grill eller panne til det er gjennomsteikt.",
            "Skjer i munnfullar med rein saks eller kniv.",
            "Legg kjøt, ssamjang og tilbehøyr i salatblad.",
            "Server straks."
          ]
        },
        "variants": [
          "Tjukkleiken på kjøtskivene varierer, og kjøtet kan serverast umarinert."
        ],
        "serving": [
          "Server med kimchi, ris og kvitlauk."
        ],
        "commonMistakes": [
          "Unngå å bruke same reiskap til rått og ferdig kjøt utan vask."
        ]
      }
    },
    "sv": {
      "summary": "Koreansk grillrätt av skivor av sidfläsk.",
      "body": {
        "overview": "Köttet grillas gärna vid bordet och äts med salladsblad och tillbehör.",
        "history": "Samgyeopsal är vanligt i den koreanska sociala grillkulturen.",
        "flavor": "Fyllig och rostad, balanserad av friska tillbehör.",
        "technique": "Grilla i lagom stora omgångar och låt fettet rinna av.",
        "essentials": [
          "600 g skivat sidfläsk",
          "salladsblad",
          "vitlök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "600 g skivat sidfläsk",
            "salladsblad",
            "vitlök",
            "ssamjang",
            "kimchi",
            "ris"
          ],
          "steps": [
            "Grilla köttet på het grill eller stekpanna tills det är genomstekt.",
            "Skär i munsbitar med ren sax eller kniv.",
            "Lägg kött, ssamjang och tillbehör i salladsblad.",
            "Servera genast."
          ]
        },
        "variants": [
          "Köttskivornas tjocklek varierar och köttet kan serveras omarinerat."
        ],
        "serving": [
          "Servera med kimchi, ris och vitlök."
        ],
        "commonMistakes": [
          "Använd inte samma redskap till rått och färdigt kött utan att diska dem."
        ]
      }
    },
    "da": {
      "summary": "Koreansk grillret af skiver af svinebryst.",
      "body": {
        "overview": "Kødet grilles gerne ved bordet og spises med salatblade og tilbehør.",
        "history": "Samgyeopsal er almindeligt i koreansk social grillmadkultur.",
        "flavor": "Fyldig og ristet, afbalanceret af friskt tilbehør.",
        "technique": "Grill i moderate portioner, og lad fedtet dryppe af.",
        "essentials": [
          "600 g svinebryst i skiver",
          "salatblade",
          "hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "600 g svinebryst i skiver",
            "salatblade",
            "hvidløg",
            "ssamjang",
            "kimchi",
            "ris"
          ],
          "steps": [
            "Grill kødet på en varm grill eller pande, til det er gennemstegt.",
            "Skær i mundrette stykker med ren saks eller kniv.",
            "Læg kød, ssamjang og tilbehør i salatblade.",
            "Servér straks."
          ]
        },
        "variants": [
          "Kødskivernes tykkelse varierer, og kødet kan serveres umarineret."
        ],
        "serving": [
          "Servér med kimchi, ris og hvidløg."
        ],
        "commonMistakes": [
          "Undgå at bruge samme redskab til råt og færdigt kød uden at vaske det."
        ]
      }
    },
    "fi": {
      "summary": "Korealainen grilliruoka viipaloidusta porsaan kyljestä.",
      "body": {
        "overview": "Liha grillataan usein pöydässä ja syödään salaatinlehtien ja lisukkeiden kanssa.",
        "history": "Samgyeopsal on yleinen osa korealaista yhteisöllistä grilliruokakulttuuria.",
        "flavor": "Täyteläinen ja paahteinen, raikkaat lisukkeet tasapainottavat makua.",
        "technique": "Grillaa sopivissa erissä ja anna rasvan valua pois.",
        "essentials": [
          "600 g viipaloitua porsaan kylkeä",
          "salaatinlehtiä",
          "valkosipulia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "600 g viipaloitua porsaan kylkeä",
            "salaatinlehtiä",
            "valkosipulia",
            "ssamjangia",
            "kimchiä",
            "riisiä"
          ],
          "steps": [
            "Grillaa liha kuumalla grillillä tai pannulla läpikypsäksi.",
            "Leikkaa suupaloiksi puhtailla saksilla tai veitsellä.",
            "Laita lihaa, ssamjangia ja lisukkeita salaatinlehdelle.",
            "Tarjoa heti."
          ]
        },
        "variants": [
          "Lihaviipaleiden paksuus vaihtelee ja liha voidaan tarjota marinoimattomana."
        ],
        "serving": [
          "Tarjoa kimchin, riisin ja valkosipulin kanssa."
        ],
        "commonMistakes": [
          "Älä käytä samaa välinettä raakaan ja kypsään lihaan pesemättä sitä."
        ]
      }
    },
    "is": {
      "summary": "Kóreskur grillréttur úr sneiðum af svínasíðu.",
      "body": {
        "overview": "Kjötið er gjarnan grillað við borðið og borðað með salatblöðum og meðlæti.",
        "history": "Samgyeopsal er algengur í félagslegri grillmenningu Kóreu.",
        "flavor": "Bragðmikið og ristað, í jafnvægi við ferskt meðlæti.",
        "technique": "Grillið í hæfilegum skömmtum og látið fituna renna af.",
        "essentials": [
          "600 g svínasíða í sneiðum",
          "salatblöð",
          "hvítlaukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "600 g svínasíða í sneiðum",
            "salatblöð",
            "hvítlaukur",
            "ssamjang",
            "kimchi",
            "hrísgrjón"
          ],
          "steps": [
            "Grillið kjötið á heitu grilli eða pönnu þar til það er gegnsteikt.",
            "Skerið í munnbita með hreinum skærum eða hnífi.",
            "Setjið kjöt, ssamjang og meðlæti í salatblað.",
            "Berið fram strax."
          ]
        },
        "variants": [
          "Þykkt kjötsneiðanna er mismunandi og kjötið má bera fram ómarinerað."
        ],
        "serving": [
          "Berið fram með kimchi, hrísgrjónum og hvítlauk."
        ],
        "commonMistakes": [
          "Notið ekki sama áhald fyrir hrátt og eldað kjöt án þess að þvo það."
        ]
      }
    }
  },
  "banh-xeo": {
    "nn": {
      "summary": "Sprø vietnamesisk rispannekake med gurkemeie, bønnespirer og ofte reker eller svin.",
      "body": {
        "overview": "Ei tynn røre blir steikt sprø og bretta over fyllet.",
        "history": "Retten finst i fleire regionale former i Vietnam.",
        "flavor": "Sprø, mildt krydra og frisk med urter.",
        "technique": "Bruk ei varm panne og eit tynt lag røre.",
        "essentials": [
          "200 g rismjøl",
          "300 ml vatn",
          "100 ml kokosmjølk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "200 g rismjøl",
            "300 ml vatn",
            "100 ml kokosmjølk",
            "½ ts gurkemeie",
            "200 g reker",
            "150 g bønnespirer",
            "olje"
          ],
          "steps": [
            "Bland mjøl, vatn, kokosmjølk og gurkemeie.",
            "Steik rekene til dei er gjennomsteikte.",
            "Hell eit tynt lag røre i varm olja panne.",
            "Tilset reker og spirer, steik til pannekaka er sprø og brett."
          ]
        },
        "variants": [
          "Små pannekaker i sentrale Vietnam og større variantar i sør."
        ],
        "serving": [
          "Server med salat, urter og nước chấm."
        ],
        "commonMistakes": [
          "Unngå for tjukk røre."
        ]
      }
    },
    "sv": {
      "summary": "Krispig vietnamesisk rispannkaka med gurkmeja, böngroddar och ofta räkor eller fläsk.",
      "body": {
        "overview": "En tunn smet steks krispig och viks över fyllningen.",
        "history": "Rätten finns i flera regionala former i Vietnam.",
        "flavor": "Krispig, milt kryddad och frisk med örter.",
        "technique": "Använd en het panna och ett tunt lager smet.",
        "essentials": [
          "200 g rismjöl",
          "300 ml vatten",
          "100 ml kokosmjölk"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "200 g rismjöl",
            "300 ml vatten",
            "100 ml kokosmjölk",
            "½ tsk gurkmeja",
            "200 g räkor",
            "150 g böngroddar",
            "olja"
          ],
          "steps": [
            "Blanda mjöl, vatten, kokosmjölk och gurkmeja.",
            "Stek räkorna tills de är genomstekta.",
            "Häll ett tunt lager smet i het oljad panna.",
            "Tillsätt räkor och groddar, stek krispigt och vik."
          ]
        },
        "variants": [
          "Små pannkakor i centrala Vietnam och större varianter i söder."
        ],
        "serving": [
          "Servera med sallad, örter och nước chấm."
        ],
        "commonMistakes": [
          "Undvik för tjock smet."
        ]
      }
    },
    "da": {
      "summary": "Sprød vietnamesisk rispandekage med gurkemeje, bønnespirer og ofte rejer eller svinekød.",
      "body": {
        "overview": "En tynd dej steges sprød og foldes over fyldet.",
        "history": "Retten findes i flere regionale former i Vietnam.",
        "flavor": "Sprød, mildt krydret og frisk med urter.",
        "technique": "Brug en varm pande og et tyndt lag dej.",
        "essentials": [
          "200 g rismel",
          "300 ml vand",
          "100 ml kokosmælk"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "200 g rismel",
            "300 ml vand",
            "100 ml kokosmælk",
            "½ tsk gurkemeje",
            "200 g rejer",
            "150 g bønnespirer",
            "olie"
          ],
          "steps": [
            "Bland mel, vand, kokosmælk og gurkemeje.",
            "Steg rejerne, til de er gennemtilberedte.",
            "Hæld et tyndt lag dej på en varm olieret pande.",
            "Tilsæt rejer og spirer, steg til sprød, og fold."
          ]
        },
        "variants": [
          "Små pandekager i det centrale Vietnam og større varianter i syd."
        ],
        "serving": [
          "Servér med salat, urter og nước chấm."
        ],
        "commonMistakes": [
          "Undgå for tyk dej."
        ]
      }
    },
    "fi": {
      "summary": "Rapea vietnamilainen riisilettu, jossa on kurkumaa, pavunituja ja usein katkarapuja tai porsaanlihaa.",
      "body": {
        "overview": "Ohut taikina paistetaan rapeaksi ja taitetaan täytteen päälle.",
        "history": "Ruokalajista on Vietnamissa useita alueellisia muunnelmia.",
        "flavor": "Rapea, miedosti mausteinen ja yrttien ansiosta raikas.",
        "technique": "Käytä kuumaa pannua ja ohutta taikinakerrosta.",
        "essentials": [
          "200 g riisijauhoa",
          "300 ml vettä",
          "100 ml kookosmaitoa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "200 g riisijauhoa",
            "300 ml vettä",
            "100 ml kookosmaitoa",
            "½ tl kurkumaa",
            "200 g katkarapuja",
            "150 g pavunituja",
            "öljyä"
          ],
          "steps": [
            "Sekoita jauhot, vesi, kookosmaito ja kurkuma.",
            "Paista katkaravut läpikypsiksi.",
            "Kaada ohut kerros taikinaa kuumalle öljytylle pannulle.",
            "Lisää katkaravut ja idut, paista rapeaksi ja taita."
          ]
        },
        "variants": [
          "Keski-Vietnamissa pieniä lettuja ja etelässä suurempia muunnelmia."
        ],
        "serving": [
          "Tarjoa salaatin, yrttien ja nước chấmin kanssa."
        ],
        "commonMistakes": [
          "Vältä liian paksua taikinaa."
        ]
      }
    },
    "is": {
      "summary": "Stökk víetnömsk hrísgrjónapönnukaka með túrmeriki, baunaspírum og oft rækjum eða svínakjöti.",
      "body": {
        "overview": "Þunnt deig er steikt þar til það er stökkt og brotið yfir fyllinguna.",
        "history": "Rétturinn er til í ýmsum svæðisbundnum útgáfum í Víetnam.",
        "flavor": "Stökkt, mildilega kryddað og ferskt með kryddjurtum.",
        "technique": "Notið heita pönnu og þunnt lag af deigi.",
        "essentials": [
          "200 g hrísgrjónamjöl",
          "300 ml vatn",
          "100 ml kókosmjólk"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "200 g hrísgrjónamjöl",
            "300 ml vatn",
            "100 ml kókosmjólk",
            "½ tsk túrmerik",
            "200 g rækjur",
            "150 g baunaspírur",
            "olía"
          ],
          "steps": [
            "Blandið mjöli, vatni, kókosmjólk og túrmeriki saman.",
            "Steikið rækjurnar þar til þær eru gegnsteiktar.",
            "Hellið þunnu lagi af deigi á heita olíuborna pönnu.",
            "Bætið rækjum og spírum við, steikið þar til stökkt og brjótið saman."
          ]
        },
        "variants": [
          "Litlar pönnukökur í miðhluta Víetnam og stærri afbrigði í suðri."
        ],
        "serving": [
          "Berið fram með salati, kryddjurtum og nước chấm."
        ],
        "commonMistakes": [
          "Forðist of þykkt deig."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
