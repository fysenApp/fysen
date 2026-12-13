import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave7 = {
  "massaman-curry": {
    "nn": {
      "summary": "Thailandsk curry med kokosmjølk, poteter, peanøtter og varme krydder.",
      "body": {
        "overview": "Kjøt og poteter trekkjer i ein fyldig saus med massamanpasta.",
        "history": "Massaman er ein thailandsk currytradisjon med muslimske og sørasiatiske kulinariske samband.",
        "flavor": "Mildt sterk, søtleg, syrleg og nøtteaktig.",
        "technique": "Lat kjøtet bli mørt før potetene blir kokte ferdige.",
        "essentials": [
          "500 g storfekjøt til gryte",
          "400 ml kokosmjølk",
          "3 ss massamanpasta"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2 timar",
          "ingredients": [
            "500 g storfekjøt til gryte",
            "400 ml kokosmjølk",
            "3 ss massamanpasta",
            "300 g poteter",
            "1 lauk",
            "50 g peanøtter",
            "tamarind og fiskesaus"
          ],
          "steps": [
            "Fres currypasta i litt kokosmjølk.",
            "Tilset kjøt og resten av kokosmjølka, og lat trekkje til kjøtet er mørt.",
            "Tilset poteter og lauk og kok til dei er møre.",
            "Smak til med tamarind og fiskesaus, og topp med peanøtter."
          ]
        },
        "variants": [
          "Kylling og tofu kan brukast i staden for storfekjøt."
        ],
        "serving": [
          "Server med jasminris."
        ],
        "commonMistakes": [
          "Ikkje kok potetene like lenge som seigt grytekjøt."
        ]
      }
    },
    "sv": {
      "summary": "Thailändsk curry med kokosmjölk, potatis, jordnötter och varma kryddor.",
      "body": {
        "overview": "Kött och potatis får sjuda i en fyllig sås med massamanpasta.",
        "history": "Massaman är en thailändsk currytradition med muslimska och sydasiatiska kulinariska kopplingar.",
        "flavor": "Milt stark, sötaktig, syrlig och nötaktig.",
        "technique": "Låt köttet bli mört innan potatisen kokas färdig.",
        "essentials": [
          "500 g nötkött till gryta",
          "400 ml kokosmjölk",
          "3 msk massamanpasta"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2 timmar",
          "ingredients": [
            "500 g nötkött till gryta",
            "400 ml kokosmjölk",
            "3 msk massamanpasta",
            "300 g potatis",
            "1 lök",
            "50 g jordnötter",
            "tamarind och fisksås"
          ],
          "steps": [
            "Fräs currypastan i lite kokosmjölk.",
            "Tillsätt köttet och resten av kokosmjölken och låt sjuda tills köttet är mört.",
            "Tillsätt potatis och lök och koka tills de är mjuka.",
            "Smaka av med tamarind och fisksås och toppa med jordnötter."
          ]
        },
        "variants": [
          "Kyckling och tofu kan användas i stället för nötkött."
        ],
        "serving": [
          "Servera med jasminris."
        ],
        "commonMistakes": [
          "Koka inte potatisen lika länge som segt grytkött."
        ]
      }
    },
    "da": {
      "summary": "Thailandsk karryret med kokosmælk, kartofler, jordnødder og varme krydderier.",
      "body": {
        "overview": "Kød og kartofler simrer i en fyldig sauce med massamanpasta.",
        "history": "Massaman er en thailandsk karrytradition med muslimske og sydasiatiske kulinariske forbindelser.",
        "flavor": "Mildt stærk, sødlig, syrlig og nøddeagtig.",
        "technique": "Lad kødet blive mørt, før kartoflerne koges færdige.",
        "essentials": [
          "500 g oksekød til gryderet",
          "400 ml kokosmælk",
          "3 spsk massamanpasta"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2 timer",
          "ingredients": [
            "500 g oksekød til gryderet",
            "400 ml kokosmælk",
            "3 spsk massamanpasta",
            "300 g kartofler",
            "1 løg",
            "50 g jordnødder",
            "tamarind og fiskesauce"
          ],
          "steps": [
            "Svits karrypastaen i lidt kokosmælk.",
            "Tilsæt kødet og resten af kokosmælken, og lad simre, til kødet er mørt.",
            "Tilsæt kartofler og løg, og kog dem møre.",
            "Smag til med tamarind og fiskesauce, og top med jordnødder."
          ]
        },
        "variants": [
          "Kylling og tofu kan bruges i stedet for oksekød."
        ],
        "serving": [
          "Servér med jasminris."
        ],
        "commonMistakes": [
          "Kog ikke kartoflerne lige så længe som sejt gryderetskød."
        ]
      }
    },
    "fi": {
      "summary": "Thaimaalainen curry, jossa on kookosmaitoa, perunoita, maapähkinöitä ja lämpimiä mausteita.",
      "body": {
        "overview": "Lihaa ja perunoita haudutetaan täyteläisessä massamantahnakastikkeessa.",
        "history": "Massaman on thaimaalainen curryperinne, jolla on yhteyksiä muslimien ja Etelä-Aasian ruokakulttuureihin.",
        "flavor": "Miedosti tulinen, makeahko, hapan ja pähkinäinen.",
        "technique": "Anna lihan mureutua ennen perunoiden kypsentämistä loppuun.",
        "essentials": [
          "500 g haudutettavaa naudanlihaa",
          "400 ml kookosmaitoa",
          "3 rkl massamantahnaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2 tuntia",
          "ingredients": [
            "500 g haudutettavaa naudanlihaa",
            "400 ml kookosmaitoa",
            "3 rkl massamantahnaa",
            "300 g perunoita",
            "1 sipuli",
            "50 g maapähkinöitä",
            "tamarindia ja kalakastiketta"
          ],
          "steps": [
            "Kuullota currytahna tilkassa kookosmaitoa.",
            "Lisää liha ja loppu kookosmaito ja hauduta liha mureaksi.",
            "Lisää perunat ja sipuli ja keitä pehmeiksi.",
            "Mausta tamarindilla ja kalakastikkeella, viimeistele maapähkinöillä."
          ]
        },
        "variants": [
          "Naudanlihan sijasta voi käyttää kanaa tai tofua."
        ],
        "serving": [
          "Tarjoa jasmiiniriisin kanssa."
        ],
        "commonMistakes": [
          "Älä keitä perunoita yhtä kauan kuin sitkeää patalihaa."
        ]
      }
    },
    "is": {
      "summary": "Taílenskt karrí með kókosmjólk, kartöflum, jarðhnetum og hlýjum kryddum.",
      "body": {
        "overview": "Kjöt og kartöflur eru látin malla í bragðmikilli sósu með massaman-mauki.",
        "history": "Massaman er taílensk karríhefð með tengsl við matarmenningu múslima og Suður-Asíu.",
        "flavor": "Mildilega sterkt, sætlegt, súrt og hnetukennt.",
        "technique": "Látið kjötið verða meyrt áður en kartöflurnar eru soðnar til fulls.",
        "essentials": [
          "500 g nautakjöt í pottrétt",
          "400 ml kókosmjólk",
          "3 msk massaman-mauk"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2 klst.",
          "ingredients": [
            "500 g nautakjöt í pottrétt",
            "400 ml kókosmjólk",
            "3 msk massaman-mauk",
            "300 g kartöflur",
            "1 laukur",
            "50 g jarðhnetur",
            "tamarind og fiskisósa"
          ],
          "steps": [
            "Steikið karrímaukið í smá kókosmjólk.",
            "Bætið kjötinu og afganginum af kókosmjólkinni við og látið malla þar til kjötið er meyrt.",
            "Bætið kartöflum og lauk við og sjóðið þar til mjúkt.",
            "Smakkið til með tamarind og fiskisósu og setjið jarðhnetur ofan á."
          ]
        },
        "variants": [
          "Nota má kjúkling eða tófú í stað nautakjöts."
        ],
        "serving": [
          "Berið fram með jasmínhrísgrjónum."
        ],
        "commonMistakes": [
          "Sjóðið kartöflurnar ekki jafn lengi og seigt kjöt í pottrétt."
        ]
      }
    }
  },
  "panang-curry": {
    "nn": {
      "summary": "Fyldig thailandsk curry med kokosmjølk, panang-currypasta og makrutlimeblad.",
      "body": {
        "overview": "Panang har gjerne tjukkare saus enn mange andre thailandske curryrettar.",
        "history": "Retten er ein etablert del av thailandsk currykultur.",
        "flavor": "Kremete, salt, søtleg og aromatisk.",
        "technique": "Reduser kokosmjølka varsamt før kjøtet blir tilsett.",
        "essentials": [
          "400 g storfekjøt i tynne skiver",
          "400 ml kokosmjølk",
          "2 ss panangpasta"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 25–40 min",
          "ingredients": [
            "400 g storfekjøt i tynne skiver",
            "400 ml kokosmjølk",
            "2 ss panangpasta",
            "4 makrutlimeblad",
            "fiskesaus",
            "palmesukker"
          ],
          "steps": [
            "Fres pastaen i den tjukke delen av kokosmjølka.",
            "Tilset resten av mjølka og lat sausen tjukne litt.",
            "Tilset kjøtet og kok til det er ferdig.",
            "Smak til med fiskesaus og sukker, og topp med finsnitta limeblad."
          ]
        },
        "variants": [
          "Variant med kylling eller tofu."
        ],
        "serving": [
          "Server med ris."
        ],
        "commonMistakes": [
          "Ikkje tynn ut sausen unødvendig med mykje vatn."
        ]
      }
    },
    "sv": {
      "summary": "Fyllig thailändsk curry med kokosmjölk, panangcurrypasta och makrutlimeblad.",
      "body": {
        "overview": "Panang har ofta en tjockare sås än många andra thailändska curryrätter.",
        "history": "Rätten är en etablerad del av thailändsk currykultur.",
        "flavor": "Krämig, salt, sötaktig och aromatisk.",
        "technique": "Reducera kokosmjölken försiktigt innan köttet tillsätts.",
        "essentials": [
          "400 g nötkött i tunna skivor",
          "400 ml kokosmjölk",
          "2 msk panangpasta"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 25–40 min",
          "ingredients": [
            "400 g nötkött i tunna skivor",
            "400 ml kokosmjölk",
            "2 msk panangpasta",
            "4 makrutlimeblad",
            "fisksås",
            "palmsocker"
          ],
          "steps": [
            "Fräs pastan i den tjocka delen av kokosmjölken.",
            "Tillsätt resten av mjölken och låt såsen tjockna lite.",
            "Tillsätt köttet och koka tills det är klart.",
            "Smaka av med fisksås och socker och toppa med finstrimlade limeblad."
          ]
        },
        "variants": [
          "Varianter med kyckling eller tofu."
        ],
        "serving": [
          "Servera med ris."
        ],
        "commonMistakes": [
          "Späd inte ut såsen i onödan med mycket vatten."
        ]
      }
    },
    "da": {
      "summary": "Fyldig thailandsk karryret med kokosmælk, panangkarrypasta og makrutlimeblade.",
      "body": {
        "overview": "Panang har ofte en tykkere sauce end mange andre thailandske karryretter.",
        "history": "Retten er en etableret del af thailandsk karrykultur.",
        "flavor": "Cremet, salt, sødlig og aromatisk.",
        "technique": "Reducér kokosmælken forsigtigt, før kødet tilsættes.",
        "essentials": [
          "400 g oksekød i tynde skiver",
          "400 ml kokosmælk",
          "2 spsk panangpasta"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 25–40 min",
          "ingredients": [
            "400 g oksekød i tynde skiver",
            "400 ml kokosmælk",
            "2 spsk panangpasta",
            "4 makrutlimeblade",
            "fiskesauce",
            "palmesukker"
          ],
          "steps": [
            "Svits pastaen i den tykke del af kokosmælken.",
            "Tilsæt resten af mælken, og lad saucen tykne lidt.",
            "Tilsæt kødet, og kog, til det er færdigt.",
            "Smag til med fiskesauce og sukker, og top med fintstrimlede limeblade."
          ]
        },
        "variants": [
          "Varianter med kylling eller tofu."
        ],
        "serving": [
          "Servér med ris."
        ],
        "commonMistakes": [
          "Fortynd ikke saucen unødigt med meget vand."
        ]
      }
    },
    "fi": {
      "summary": "Täyteläinen thaimaalainen curry, jossa on kookosmaitoa, panangcurrytahnaa ja makrutlimetin lehtiä.",
      "body": {
        "overview": "Panangin kastike on usein paksumpaa kuin monissa muissa thaimaalaisissa curryruoissa.",
        "history": "Ruoka on vakiintunut osa thaimaalaista curryperinnettä.",
        "flavor": "Kermainen, suolainen, makeahko ja aromaattinen.",
        "technique": "Keitä kookosmaitoa varovasti kokoon ennen lihan lisäämistä.",
        "essentials": [
          "400 g ohuita naudanlihaviipaleita",
          "400 ml kookosmaitoa",
          "2 rkl panangtahnaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 25–40 min",
          "ingredients": [
            "400 g ohuita naudanlihaviipaleita",
            "400 ml kookosmaitoa",
            "2 rkl panangtahnaa",
            "4 makrutlimetin lehteä",
            "kalakastiketta",
            "palmusokeria"
          ],
          "steps": [
            "Kuullota tahna kookosmaidon paksussa osassa.",
            "Lisää loppu maito ja anna kastikkeen hieman sakeutua.",
            "Lisää liha ja kypsennä.",
            "Mausta kalakastikkeella ja sokerilla, viimeistele ohuiksi suikaloiduilla limetinlehdillä."
          ]
        },
        "variants": [
          "Muunnelmia kanalla tai tofulla."
        ],
        "serving": [
          "Tarjoa riisin kanssa."
        ],
        "commonMistakes": [
          "Älä ohenna kastiketta tarpeettomasti runsaalla vedellä."
        ]
      }
    },
    "is": {
      "summary": "Bragðmikið taílenskt karrí með kókosmjólk, panang-karrímauki og makrut-límónulaufum.",
      "body": {
        "overview": "Panang er oft með þykkari sósu en margir aðrir taílenskir karríréttir.",
        "history": "Rétturinn er rótgróinn hluti taílenskrar karríhefðar.",
        "flavor": "Rjómakennt, salt, sætlegt og ilmandi.",
        "technique": "Sjóðið kókosmjólkina varlega niður áður en kjötinu er bætt við.",
        "essentials": [
          "400 g nautakjöt í þunnum sneiðum",
          "400 ml kókosmjólk",
          "2 msk panang-mauk"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 25–40 mín.",
          "ingredients": [
            "400 g nautakjöt í þunnum sneiðum",
            "400 ml kókosmjólk",
            "2 msk panang-mauk",
            "4 makrut-límónulauf",
            "fiskisósa",
            "pálmasykur"
          ],
          "steps": [
            "Steikið maukið í þykka hluta kókosmjólkurinnar.",
            "Bætið afganginum af mjólkinni við og látið sósuna þykkna lítillega.",
            "Bætið kjötinu við og eldið þar til það er tilbúið.",
            "Smakkið til með fiskisósu og sykri og setjið fínt skorin límónulauf ofan á."
          ]
        },
        "variants": [
          "Afbrigði með kjúklingi eða tófú."
        ],
        "serving": [
          "Berið fram með hrísgrjónum."
        ],
        "commonMistakes": [
          "Þynnið sósuna ekki að óþörfu með miklu vatni."
        ]
      }
    }
  },
  "som-tam": {
    "nn": {
      "summary": "Thailandsk salat av strimla grøn papaya med lime, chili og fiskesaus.",
      "body": {
        "overview": "Papayaen blir vend med ein dressing som blir støyten saman i mortar.",
        "history": "Grøn papayasalat har sterke tradisjonar i Laos og nordaustlege Thailand, med fleire lokale former.",
        "flavor": "Sprø, syrleg, sterk og salt.",
        "technique": "Støyt dressingen lett og vend inn papayaen utan å knuse han.",
        "essentials": [
          "400 g grøn papaya",
          "2 lime",
          "2 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 25–40 min",
          "ingredients": [
            "400 g grøn papaya",
            "2 lime",
            "2 kvitlauksfedd",
            "chili etter smak",
            "2 ss fiskesaus",
            "1 ss palmesukker",
            "cherrytomatar",
            "peanøtter"
          ],
          "steps": [
            "Skrell og strimle papayaen.",
            "Støyt kvitlauk og chili i mortar.",
            "Bland inn lime, fiskesaus og sukker.",
            "Vend inn tomatar, papaya og peanøtter."
          ]
        },
        "variants": [
          "Som tam Thai og variantar med fermentert fisk."
        ],
        "serving": [
          "Server med klebrig ris og grillmat."
        ],
        "commonMistakes": [
          "Unngå mogen, søt papaya dersom målet er sprø grøn papayasalat."
        ]
      }
    },
    "sv": {
      "summary": "Thailändsk sallad av strimlad grön papaya med lime, chili och fisksås.",
      "body": {
        "overview": "Papayan blandas med en dressing som stöts samman i mortel.",
        "history": "Grön papayasallad har starka traditioner i Laos och nordöstra Thailand, med flera lokala former.",
        "flavor": "Krispig, syrlig, stark och salt.",
        "technique": "Stöt dressingen lätt och vänd ner papayan utan att krossa den.",
        "essentials": [
          "400 g grön papaya",
          "2 lime",
          "2 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 25–40 min",
          "ingredients": [
            "400 g grön papaya",
            "2 lime",
            "2 vitlöksklyftor",
            "chili efter smak",
            "2 msk fisksås",
            "1 msk palmsocker",
            "cocktailtomater",
            "jordnötter"
          ],
          "steps": [
            "Skala och strimla papayan.",
            "Stöt vitlök och chili i mortel.",
            "Blanda i lime, fisksås och socker.",
            "Vänd ner tomater, papaya och jordnötter."
          ]
        },
        "variants": [
          "Som tam Thai och varianter med fermenterad fisk."
        ],
        "serving": [
          "Servera med klibbigt ris och grillmat."
        ],
        "commonMistakes": [
          "Undvik mogen, söt papaya om målet är krispig grön papayasallad."
        ]
      }
    },
    "da": {
      "summary": "Thailandsk salat af strimlet grøn papaya med lime, chili og fiskesauce.",
      "body": {
        "overview": "Papayaen vendes med en dressing, der stødes sammen i en morter.",
        "history": "Grøn papayasalat har stærke traditioner i Laos og det nordøstlige Thailand med flere lokale former.",
        "flavor": "Sprød, syrlig, stærk og salt.",
        "technique": "Stød dressingen let, og vend papayaen i uden at knuse den.",
        "essentials": [
          "400 g grøn papaya",
          "2 lime",
          "2 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 25–40 min",
          "ingredients": [
            "400 g grøn papaya",
            "2 lime",
            "2 fed hvidløg",
            "chili efter smag",
            "2 spsk fiskesauce",
            "1 spsk palmesukker",
            "cherrytomater",
            "jordnødder"
          ],
          "steps": [
            "Skræl og striml papayaen.",
            "Stød hvidløg og chili i en morter.",
            "Bland lime, fiskesauce og sukker i.",
            "Vend tomater, papaya og jordnødder i."
          ]
        },
        "variants": [
          "Som tam Thai og varianter med fermenteret fisk."
        ],
        "serving": [
          "Servér med klæbrige ris og grillmad."
        ],
        "commonMistakes": [
          "Undgå moden, sød papaya, hvis målet er sprød grøn papayasalat."
        ]
      }
    },
    "fi": {
      "summary": "Thaimaalainen suikaloidusta vihreästä papaijasta valmistettu salaatti, jossa on limettiä, chiliä ja kalakastiketta.",
      "body": {
        "overview": "Papaija sekoitetaan huhmareessa valmistettuun kastikkeeseen.",
        "history": "Vihreällä papaijasalaatilla on vahvat perinteet Laosissa ja Koillis-Thaimaassa, ja siitä on useita paikallisia muunnelmia.",
        "flavor": "Rapea, hapan, tulinen ja suolainen.",
        "technique": "Survo kastikkeen ainekset kevyesti ja sekoita papaija joukkoon murskaamatta sitä.",
        "essentials": [
          "400 g vihreää papaijaa",
          "2 limettiä",
          "2 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 25–40 min",
          "ingredients": [
            "400 g vihreää papaijaa",
            "2 limettiä",
            "2 valkosipulinkynttä",
            "chiliä maun mukaan",
            "2 rkl kalakastiketta",
            "1 rkl palmusokeria",
            "kirsikkatomaatteja",
            "maapähkinöitä"
          ],
          "steps": [
            "Kuori ja suikaloi papaija.",
            "Survo valkosipuli ja chili huhmareessa.",
            "Sekoita joukkoon limetti, kalakastike ja sokeri.",
            "Kääntele joukkoon tomaatit, papaija ja maapähkinät."
          ]
        },
        "variants": [
          "Som tam Thai ja fermentoitua kalaa sisältävät muunnelmat."
        ],
        "serving": [
          "Tarjoa tahmean riisin ja grilliruoan kanssa."
        ],
        "commonMistakes": [
          "Vältä kypsää, makeaa papaijaa, jos tavoitteena on rapea vihreä papaijasalaatti."
        ]
      }
    },
    "is": {
      "summary": "Taílenskt salat úr rifinni grænni papæju með límónu, chili og fiskisósu.",
      "body": {
        "overview": "Papæjunni er blandað saman við dressingu sem er steytt í mortéli.",
        "history": "Grænt papæjusalat á sér ríka hefð í Laos og norðausturhluta Taílands, með ýmsum staðbundnum afbrigðum.",
        "flavor": "Stökkt, súrt, sterkt og salt.",
        "technique": "Steytið dressinguna létt og blandið papæjunni saman við án þess að kremja hana.",
        "essentials": [
          "400 g græn papæja",
          "2 límónur",
          "2 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 25–40 mín.",
          "ingredients": [
            "400 g græn papæja",
            "2 límónur",
            "2 hvítlauksrif",
            "chili eftir smekk",
            "2 msk fiskisósa",
            "1 msk pálmasykur",
            "kirsuberjatómatar",
            "jarðhnetur"
          ],
          "steps": [
            "Afhýðið papæjuna og skerið í strimla.",
            "Steytið hvítlauk og chili í mortéli.",
            "Blandið límónu, fiskisósu og sykri saman við.",
            "Blandið tómötum, papæju og jarðhnetum saman við."
          ]
        },
        "variants": [
          "Som tam Thai og afbrigði með gerjuðum fiski."
        ],
        "serving": [
          "Berið fram með klístruðum hrísgrjónum og grillmat."
        ],
        "commonMistakes": [
          "Forðist þroskaða, sæta papæju ef markmiðið er stökkt grænt papæjusalat."
        ]
      }
    }
  },
  "tom-kha-gai": {
    "nn": {
      "summary": "Thailandsk kokossuppe med kylling, galangal og sitrongras.",
      "body": {
        "overview": "Kokosmjølk gjev fylde medan galangal og lime gjev særmerkt aroma.",
        "history": "Tom kha er ein kjend thailandsk suppetype, og gai tyder kylling.",
        "flavor": "Kremete, syrleg og aromatisk med moderat chilivarme.",
        "technique": "Lat dei aromatiske ingrediensane trekkje i krafta og tilset limesaft til slutt.",
        "essentials": [
          "400 g kylling",
          "400 ml kokosmjølk",
          "500 ml kraft"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 25–40 min",
          "ingredients": [
            "400 g kylling",
            "400 ml kokosmjølk",
            "500 ml kraft",
            "galangal",
            "2 stilkar sitrongras",
            "makrutlimeblad",
            "150 g sopp",
            "lime",
            "fiskesaus"
          ],
          "steps": [
            "Varm kraft med galangal, sitrongras og limeblad.",
            "Tilset kokosmjølk, kylling og sopp.",
            "Lat småkoke til kyllingen er gjennomsteikt.",
            "Smak til med lime og fiskesaus."
          ]
        },
        "variants": [
          "Tom kha med sopp eller sjømat."
        ],
        "serving": [
          "Server med ris eller som del av eit større måltid."
        ],
        "commonMistakes": [
          "Ikkje byt ut galangal med ingefær utan å rekne med ein annan smak."
        ]
      }
    },
    "sv": {
      "summary": "Thailändsk kokossoppa med kyckling, galangal och citrongräs.",
      "body": {
        "overview": "Kokosmjölk ger fyllighet medan galangal och lime ger karakteristisk arom.",
        "history": "Tom kha är en välkänd thailändsk sopptyp, och gai betyder kyckling.",
        "flavor": "Krämig, syrlig och aromatisk med måttlig chilihetta.",
        "technique": "Låt de aromatiska ingredienserna dra i buljongen och tillsätt limesaft sist.",
        "essentials": [
          "400 g kyckling",
          "400 ml kokosmjölk",
          "500 ml buljong"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 25–40 min",
          "ingredients": [
            "400 g kyckling",
            "400 ml kokosmjölk",
            "500 ml buljong",
            "galangal",
            "2 stjälkar citrongräs",
            "makrutlimeblad",
            "150 g svamp",
            "lime",
            "fisksås"
          ],
          "steps": [
            "Värm buljongen med galangal, citrongräs och limeblad.",
            "Tillsätt kokosmjölk, kyckling och svamp.",
            "Låt sjuda tills kycklingen är genomkokt.",
            "Smaka av med lime och fisksås."
          ]
        },
        "variants": [
          "Tom kha med svamp eller skaldjur."
        ],
        "serving": [
          "Servera med ris eller som del av en större måltid."
        ],
        "commonMistakes": [
          "Byt inte ut galangal mot ingefära utan att räkna med en annan smak."
        ]
      }
    },
    "da": {
      "summary": "Thailandsk kokossuppe med kylling, galanga og citrongræs.",
      "body": {
        "overview": "Kokosmælk giver fylde, mens galanga og lime giver karakteristisk aroma.",
        "history": "Tom kha er en kendt thailandsk suppetype, og gai betyder kylling.",
        "flavor": "Cremet, syrlig og aromatisk med moderat chilistyrke.",
        "technique": "Lad de aromatiske ingredienser trække i fonden, og tilsæt limesaft til sidst.",
        "essentials": [
          "400 g kylling",
          "400 ml kokosmælk",
          "500 ml fond"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 25–40 min",
          "ingredients": [
            "400 g kylling",
            "400 ml kokosmælk",
            "500 ml fond",
            "galanga",
            "2 stilke citrongræs",
            "makrutlimeblade",
            "150 g svampe",
            "lime",
            "fiskesauce"
          ],
          "steps": [
            "Varm fonden med galanga, citrongræs og limeblade.",
            "Tilsæt kokosmælk, kylling og svampe.",
            "Lad simre, til kyllingen er gennemtilberedt.",
            "Smag til med lime og fiskesauce."
          ]
        },
        "variants": [
          "Tom kha med svampe eller fisk og skaldyr."
        ],
        "serving": [
          "Servér med ris eller som del af et større måltid."
        ],
        "commonMistakes": [
          "Erstat ikke galanga med ingefær uden at forvente en anden smag."
        ]
      }
    },
    "fi": {
      "summary": "Thaimaalainen kookoskeitto, jossa on kanaa, galangalia ja sitruunaruohoa.",
      "body": {
        "overview": "Kookosmaito tuo täyteläisyyttä, galangal ja limetti ominaisen aromin.",
        "history": "Tom kha on tunnettu thaimaalainen keittotyyppi, ja gai tarkoittaa kanaa.",
        "flavor": "Kermainen, hapan ja aromaattinen, kohtalaisen tulinen.",
        "technique": "Anna aromaattisten ainesten maustaa liemi ja lisää limettimehu lopuksi.",
        "essentials": [
          "400 g kanaa",
          "400 ml kookosmaitoa",
          "500 ml lientä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 25–40 min",
          "ingredients": [
            "400 g kanaa",
            "400 ml kookosmaitoa",
            "500 ml lientä",
            "galangalia",
            "2 vartta sitruunaruohoa",
            "makrutlimetin lehtiä",
            "150 g sieniä",
            "limettiä",
            "kalakastiketta"
          ],
          "steps": [
            "Kuumenna liemi galangalin, sitruunaruohon ja limetinlehtien kanssa.",
            "Lisää kookosmaito, kana ja sienet.",
            "Hauduta, kunnes kana on läpikypsää.",
            "Mausta limetillä ja kalakastikkeella."
          ]
        },
        "variants": [
          "Tom kha sienillä tai merenelävillä."
        ],
        "serving": [
          "Tarjoa riisin kanssa tai osana suurempaa ateriaa."
        ],
        "commonMistakes": [
          "Älä korvaa galangalia inkiväärillä varautumatta erilaiseen makuun."
        ]
      }
    },
    "is": {
      "summary": "Taílensk kókossúpa með kjúklingi, galangal og sítrónugrasi.",
      "body": {
        "overview": "Kókosmjólkin gefur fyllingu en galangal og límóna gefa einkennandi ilm.",
        "history": "Tom kha er þekkt taílensk súputegund og gai merkir kjúkling.",
        "flavor": "Rjómakennt, súrt og ilmandi með hóflegum chilistyrk.",
        "technique": "Látið ilmandi hráefnin draga í soðinu og bætið límónusafa við í lokin.",
        "essentials": [
          "400 g kjúklingur",
          "400 ml kókosmjólk",
          "500 ml soð"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 25–40 mín.",
          "ingredients": [
            "400 g kjúklingur",
            "400 ml kókosmjólk",
            "500 ml soð",
            "galangal",
            "2 stilkar sítrónugras",
            "makrut-límónulauf",
            "150 g sveppir",
            "límóna",
            "fiskisósa"
          ],
          "steps": [
            "Hitið soðið með galangal, sítrónugrasi og límónulaufum.",
            "Bætið kókosmjólk, kjúklingi og sveppum við.",
            "Látið malla þar til kjúklingurinn er gegnsoðinn.",
            "Smakkið til með límónu og fiskisósu."
          ]
        },
        "variants": [
          "Tom kha með sveppum eða sjávarfangi."
        ],
        "serving": [
          "Berið fram með hrísgrjónum eða sem hluta af stærri máltíð."
        ],
        "commonMistakes": [
          "Skiptið ekki galangal út fyrir engifer án þess að búast við öðru bragði."
        ]
      }
    }
  },
  "pad-see-ew": {
    "nn": {
      "summary": "Thailandske breie risnudlar steikte med soyasaus, egg og grønsaker.",
      "body": {
        "overview": "Nudlane blir woksteikte med mørk soyasaus, ofte saman med kinesisk brokkoli og kjøt.",
        "history": "Retten høyrer til thailandsk nudelmat med kinesisk kulinarisk innverknad.",
        "flavor": "Salt, lett søt og rista.",
        "technique": "Steik små porsjonar på høg varme slik at nudlane får steikjeskorpe.",
        "essentials": [
          "400 g breie risnudlar",
          "250 g kylling",
          "2 egg"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 25–40 min",
          "ingredients": [
            "400 g breie risnudlar",
            "250 g kylling",
            "2 egg",
            "200 g gai lan",
            "2 ss soyasaus",
            "1 ss mørk soyasaus",
            "kvitlauk",
            "olje"
          ],
          "steps": [
            "Klargjer nudlane etter rettleiinga på pakken.",
            "Steik kvitlauk og kylling til kyllingen er gjennomsteikt.",
            "Tilset egg og grønsaker.",
            "Vend inn nudlar og soyasaus og steik raskt på høg varme."
          ]
        },
        "variants": [
          "Variant med svin, storfekjøt eller tofu."
        ],
        "serving": [
          "Server med chili i eddik etter smak."
        ],
        "commonMistakes": [
          "Ikkje overfyll woken eller rør så hardt at nudlane går sund."
        ]
      }
    },
    "sv": {
      "summary": "Thailändska breda risnudlar stekta med soja, ägg och grönsaker.",
      "body": {
        "overview": "Nudlarna wokas med mörk soja, ofta tillsammans med kinesisk broccoli och kött.",
        "history": "Rätten tillhör thailändsk nudelmat med kinesiskt kulinariskt inflytande.",
        "flavor": "Salt, lätt söt och rostad.",
        "technique": "Stek små portioner på hög värme så att nudlarna får stekyta.",
        "essentials": [
          "400 g breda risnudlar",
          "250 g kyckling",
          "2 ägg"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 25–40 min",
          "ingredients": [
            "400 g breda risnudlar",
            "250 g kyckling",
            "2 ägg",
            "200 g gai lan",
            "2 msk soja",
            "1 msk mörk soja",
            "vitlök",
            "olja"
          ],
          "steps": [
            "Förbered nudlarna enligt förpackningen.",
            "Stek vitlök och kyckling tills kycklingen är genomstekt.",
            "Tillsätt ägg och grönsaker.",
            "Vänd ner nudlar och soja och stek snabbt på hög värme."
          ]
        },
        "variants": [
          "Varianter med fläsk, nötkött eller tofu."
        ],
        "serving": [
          "Servera med chili i vinäger efter smak."
        ],
        "commonMistakes": [
          "Överfyll inte woken och rör inte så kraftigt att nudlarna går sönder."
        ]
      }
    },
    "da": {
      "summary": "Thailandske brede risnudler stegt med sojasauce, æg og grøntsager.",
      "body": {
        "overview": "Nudlerne woksteges med mørk sojasauce, ofte sammen med kinesisk broccoli og kød.",
        "history": "Retten hører til thailandsk nudelmad med kinesisk kulinarisk indflydelse.",
        "flavor": "Salt, let sød og ristet.",
        "technique": "Steg små portioner ved høj varme, så nudlerne får stegeskorpe.",
        "essentials": [
          "400 g brede risnudler",
          "250 g kylling",
          "2 æg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 25–40 min",
          "ingredients": [
            "400 g brede risnudler",
            "250 g kylling",
            "2 æg",
            "200 g gai lan",
            "2 spsk sojasauce",
            "1 spsk mørk sojasauce",
            "hvidløg",
            "olie"
          ],
          "steps": [
            "Klargør nudlerne efter pakken.",
            "Steg hvidløg og kylling, til kyllingen er gennemstegt.",
            "Tilsæt æg og grøntsager.",
            "Vend nudler og sojasauce i, og steg hurtigt ved høj varme."
          ]
        },
        "variants": [
          "Varianter med svinekød, oksekød eller tofu."
        ],
        "serving": [
          "Servér med chili i eddike efter smag."
        ],
        "commonMistakes": [
          "Overfyld ikke wokken, og rør ikke så kraftigt, at nudlerne går i stykker."
        ]
      }
    },
    "fi": {
      "summary": "Thaimaalaisia leveitä riisinuudeleita paistettuna soijakastikkeen, kananmunan ja kasvisten kanssa.",
      "body": {
        "overview": "Nuudelit wokataan tumman soijakastikkeen kanssa, usein kiinalaisen parsakaalin ja lihan kera.",
        "history": "Ruoka kuuluu thaimaalaiseen nuudeliperinteeseen, jossa on kiinalaisia vaikutteita.",
        "flavor": "Suolainen, hieman makea ja paahteinen.",
        "technique": "Paista pienissä erissä kovalla lämmöllä, jotta nuudelit saavat paistopintaa.",
        "essentials": [
          "400 g leveitä riisinuudeleita",
          "250 g kanaa",
          "2 kananmunaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 25–40 min",
          "ingredients": [
            "400 g leveitä riisinuudeleita",
            "250 g kanaa",
            "2 kananmunaa",
            "200 g gai lania",
            "2 rkl soijakastiketta",
            "1 rkl tummaa soijakastiketta",
            "valkosipulia",
            "öljyä"
          ],
          "steps": [
            "Valmistele nuudelit pakkauksen ohjeen mukaan.",
            "Paista valkosipuli ja kana, kunnes kana on läpikypsää.",
            "Lisää kananmunat ja kasvikset.",
            "Sekoita nuudelit ja soijakastike joukkoon ja paista nopeasti kovalla lämmöllä."
          ]
        },
        "variants": [
          "Muunnelmia porsaanlihalla, naudanlihalla tai tofulla."
        ],
        "serving": [
          "Tarjoa etikkaan säilötyn chilin kanssa maun mukaan."
        ],
        "commonMistakes": [
          "Älä täytä wokkipannua liikaa tai sekoita niin voimakkaasti, että nuudelit katkeavat."
        ]
      }
    },
    "is": {
      "summary": "Breiðar taílenskar hrísgrjónanúðlur steiktar með sojasósu, eggjum og grænmeti.",
      "body": {
        "overview": "Núðlurnar eru woksteiktar með dökkri sojasósu, oft með kínversku spergilkáli og kjöti.",
        "history": "Rétturinn tilheyrir taílenskri núðlumatargerð með kínverskum áhrifum.",
        "flavor": "Salt, örlítið sætt og ristað.",
        "technique": "Steikið litla skammta við háan hita svo núðlurnar fái steikingarskorpu.",
        "essentials": [
          "400 g breiðar hrísgrjónanúðlur",
          "250 g kjúklingur",
          "2 egg"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 25–40 mín.",
          "ingredients": [
            "400 g breiðar hrísgrjónanúðlur",
            "250 g kjúklingur",
            "2 egg",
            "200 g gai lan",
            "2 msk sojasósa",
            "1 msk dökk sojasósa",
            "hvítlaukur",
            "olía"
          ],
          "steps": [
            "Undirbúið núðlurnar samkvæmt pakkanum.",
            "Steikið hvítlauk og kjúkling þar til kjúklingurinn er gegnsteiktur.",
            "Bætið eggjum og grænmeti við.",
            "Blandið núðlum og sojasósu saman við og steikið hratt við háan hita."
          ]
        },
        "variants": [
          "Afbrigði með svínakjöti, nautakjöti eða tófú."
        ],
        "serving": [
          "Berið fram með chili í ediki eftir smekk."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki wokpönnuna og hrærið ekki svo kröftuglega að núðlurnar slitni."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
