import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave6 = {
  "bun-bo-hue": {
    "nn": {
      "summary": "Sterk vietnamesisk nudelsuppe med storfekjøt, sitrongras og chili.",
      "body": {
        "overview": "Runde risnudlar blir serverte i aromatisk kjøtkraft, ofte med fermentert rekepasta.",
        "history": "Retten er knytt til Huế i det sentrale Vietnam.",
        "flavor": "Sterk, fyldig og sitrusprega.",
        "technique": "Lat krafta trekkje med sitrongras og smak til gradvis.",
        "essentials": [
          "500 g storfekjøt til koking",
          "1,5 l kraft",
          "3 stilkar sitrongras"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2 timar",
          "ingredients": [
            "500 g storfekjøt til koking",
            "1,5 l kraft",
            "3 stilkar sitrongras",
            "300 g tjukke risnudlar",
            "chiliolje",
            "fiskesaus",
            "rekepasta etter smak"
          ],
          "steps": [
            "Lat kjøtet trekkje i kraft med banka sitrongras til det er mørt.",
            "Smak til med fiskesaus, chili og litt rekepasta.",
            "Kok nudlane separat.",
            "Skjer kjøtet og server i krafta med nudlar."
          ]
        },
        "variants": [
          "Tradisjonelle variantar kan òg innehalde svinekjøt og andre kjøtprodukt."
        ],
        "serving": [
          "Server med lime, urter og lauk i skiver."
        ],
        "commonMistakes": [
          "Ikkje overdøyv krafta med for mykje rekepasta."
        ]
      }
    },
    "sv": {
      "summary": "Stark vietnamesisk nudelsoppa med nötkött, citrongräs och chili.",
      "body": {
        "overview": "Runda risnudlar serveras i aromatisk köttbuljong, ofta med fermenterad räkpasta.",
        "history": "Rätten förknippas med Huế i centrala Vietnam.",
        "flavor": "Stark, fyllig och med citrustoner.",
        "technique": "Låt buljongen dra med citrongräs och smaka av gradvis.",
        "essentials": [
          "500 g nötkött för kokning",
          "1,5 l buljong",
          "3 stjälkar citrongräs"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2 timmar",
          "ingredients": [
            "500 g nötkött för kokning",
            "1,5 l buljong",
            "3 stjälkar citrongräs",
            "300 g tjocka risnudlar",
            "chiliolja",
            "fisksås",
            "räkpasta efter smak"
          ],
          "steps": [
            "Låt köttet sjuda i buljong med krossat citrongräs tills det är mört.",
            "Smaka av med fisksås, chili och lite räkpasta.",
            "Koka nudlarna separat.",
            "Skär köttet och servera i buljongen med nudlar."
          ]
        },
        "variants": [
          "Traditionella varianter kan även innehålla fläskkött och andra köttprodukter."
        ],
        "serving": [
          "Servera med lime, örter och skivad lök."
        ],
        "commonMistakes": [
          "Överrösta inte buljongen med för mycket räkpasta."
        ]
      }
    },
    "da": {
      "summary": "Stærk vietnamesisk nudelsuppe med oksekød, citrongræs og chili.",
      "body": {
        "overview": "Runde risnudler serveres i aromatisk kødbouillon, ofte med fermenteret rejepasta.",
        "history": "Retten er knyttet til Huế i det centrale Vietnam.",
        "flavor": "Stærk, fyldig og citruspræget.",
        "technique": "Lad bouillonen trække med citrongræs, og smag gradvist til.",
        "essentials": [
          "500 g oksekød til kogning",
          "1,5 l fond",
          "3 stilke citrongræs"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2 timer",
          "ingredients": [
            "500 g oksekød til kogning",
            "1,5 l fond",
            "3 stilke citrongræs",
            "300 g tykke risnudler",
            "chiliolie",
            "fiskesauce",
            "rejepasta efter smag"
          ],
          "steps": [
            "Lad kødet simre i fond med banket citrongræs, til det er mørt.",
            "Smag til med fiskesauce, chili og lidt rejepasta.",
            "Kog nudlerne separat.",
            "Skær kødet, og servér det i fonden med nudler."
          ]
        },
        "variants": [
          "Traditionelle varianter kan også indeholde svinekød og andre kødprodukter."
        ],
        "serving": [
          "Servér med lime, urter og løg i skiver."
        ],
        "commonMistakes": [
          "Overdøv ikke fonden med for meget rejepasta."
        ]
      }
    },
    "fi": {
      "summary": "Tulinen vietnamilainen nuudelikeitto, jossa on naudanlihaa, sitruunaruohoa ja chiliä.",
      "body": {
        "overview": "Pyöreät riisinuudelit tarjotaan aromaattisessa lihaliemessä, usein fermentoidun katkaraputahnan kanssa.",
        "history": "Ruoka liittyy Keski-Vietnamissa sijaitsevaan Huếhin.",
        "flavor": "Tulinen, täyteläinen ja sitruksinen.",
        "technique": "Anna sitruunaruohon maustaa liemi ja lisää mausteita vähitellen.",
        "essentials": [
          "500 g keittämiseen sopivaa naudanlihaa",
          "1,5 l lientä",
          "3 vartta sitruunaruohoa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2 tuntia",
          "ingredients": [
            "500 g keittämiseen sopivaa naudanlihaa",
            "1,5 l lientä",
            "3 vartta sitruunaruohoa",
            "300 g paksuja riisinuudeleita",
            "chiliöljyä",
            "kalakastiketta",
            "katkaraputahnaa maun mukaan"
          ],
          "steps": [
            "Hauduta lihaa liemessä murskatun sitruunaruohon kanssa mureaksi.",
            "Mausta kalakastikkeella, chilillä ja pienellä määrällä katkaraputahnaa.",
            "Keitä nuudelit erikseen.",
            "Viipaloi liha ja tarjoa liemessä nuudelien kanssa."
          ]
        },
        "variants": [
          "Perinteiset muunnelmat voivat sisältää myös porsaanlihaa ja muita lihatuotteita."
        ],
        "serving": [
          "Tarjoa limetin, yrttien ja viipaloidun sipulin kanssa."
        ],
        "commonMistakes": [
          "Älä peitä liemen makua liialla katkaraputahnalla."
        ]
      }
    },
    "is": {
      "summary": "Sterk víetnömsk núðlusúpa með nautakjöti, sítrónugrasi og chili.",
      "body": {
        "overview": "Sívalar hrísgrjónanúðlur eru bornar fram í ilmandi kjötsoði, oft með gerjuðu rækjumauki.",
        "history": "Rétturinn tengist Huế í miðhluta Víetnam.",
        "flavor": "Sterkt, bragðmikið og með sítruskeim.",
        "technique": "Látið sítrónugras draga í soðinu og smakkið til smám saman.",
        "essentials": [
          "500 g nautakjöt til suðu",
          "1,5 l soð",
          "3 stilkar sítrónugras"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2 klst.",
          "ingredients": [
            "500 g nautakjöt til suðu",
            "1,5 l soð",
            "3 stilkar sítrónugras",
            "300 g þykkar hrísgrjónanúðlur",
            "chiliolía",
            "fiskisósa",
            "rækjumauk eftir smekk"
          ],
          "steps": [
            "Látið kjötið malla í soði með mörðu sítrónugrasi þar til það er meyrt.",
            "Smakkið til með fiskisósu, chili og smá rækjumauki.",
            "Sjóðið núðlurnar sér.",
            "Skerið kjötið og berið fram í soðinu með núðlum."
          ]
        },
        "variants": [
          "Hefðbundin afbrigði geta einnig innihaldið svínakjöt og aðrar kjötvörur."
        ],
        "serving": [
          "Berið fram með límónu, kryddjurtum og lauk í sneiðum."
        ],
        "commonMistakes": [
          "Yfirgnæfið ekki bragð soðsins með of miklu rækjumauki."
        ]
      }
    }
  },
  "cao-lau": {
    "nn": {
      "summary": "Nudelrett frå Hội An med svinekjøt, urter og sprøtt tilbehøyr.",
      "body": {
        "overview": "Faste nudlar blir serverte med lite kraft, krydra kjøt og grønsaker.",
        "history": "Cao lầu er nært knytt til den lokale matkulturen i Hội An.",
        "flavor": "Salt, urtefrisk og med kontrastar mellom mjukt og sprøtt.",
        "technique": "Bruk faste nudlar og konsentrert sjy. Heimevarianten etterliknar retten.",
        "essentials": [
          "300 g tjukke risnudlar",
          "400 g svinekjøt",
          "2 ss soyasaus"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2 timar",
          "ingredients": [
            "300 g tjukke risnudlar",
            "400 g svinekjøt",
            "2 ss soyasaus",
            "kvitlauk",
            "200 ml kraft",
            "bønnespirer",
            "urter",
            "sprøtt rispapir"
          ],
          "steps": [
            "Braiser svinekjøtet med soyasaus, kvitlauk og kraft til det er mørt.",
            "Kok nudlane etter rettleiinga.",
            "Skjer kjøtet og fordel nudlar og grønsaker i skåler.",
            "Tilset litt sjy og sprøtt rispapir."
          ]
        },
        "variants": [
          "Heimevarianten brukar tilgjengelege nudlar i staden for lokale cao lầu-nudlar."
        ],
        "serving": [
          "Server med friske urter og lime etter smak."
        ],
        "commonMistakes": [
          "Ikkje fyll skåla med kraft som ei suppe."
        ]
      }
    },
    "sv": {
      "summary": "Nudelrätt från Hội An med fläskkött, örter och krispiga tillbehör.",
      "body": {
        "overview": "Fasta nudlar serveras med lite buljong, kryddat kött och grönsaker.",
        "history": "Cao lầu är nära förknippad med Hội Ans lokala matkultur.",
        "flavor": "Salt, örtfrisk och med kontraster mellan mjukt och krispigt.",
        "technique": "Använd fasta nudlar och koncentrerad sky. Hemmavarianten efterliknar rätten.",
        "essentials": [
          "300 g tjocka risnudlar",
          "400 g fläskkött",
          "2 msk soja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2 timmar",
          "ingredients": [
            "300 g tjocka risnudlar",
            "400 g fläskkött",
            "2 msk soja",
            "vitlök",
            "200 ml buljong",
            "böngroddar",
            "örter",
            "krispigt rispapper"
          ],
          "steps": [
            "Bräsera fläskköttet med soja, vitlök och buljong tills det är mört.",
            "Koka nudlarna enligt anvisningarna.",
            "Skär köttet och fördela nudlar och grönsaker i skålar.",
            "Tillsätt lite sky och krispigt rispapper."
          ]
        },
        "variants": [
          "Hemmavarianten använder tillgängliga nudlar i stället för lokala cao lầu-nudlar."
        ],
        "serving": [
          "Servera med färska örter och lime efter smak."
        ],
        "commonMistakes": [
          "Fyll inte skålen med buljong som till en soppa."
        ]
      }
    },
    "da": {
      "summary": "Nudelret fra Hội An med svinekød, urter og sprødt tilbehør.",
      "body": {
        "overview": "Faste nudler serveres med lidt fond, krydret kød og grøntsager.",
        "history": "Cao lầu er tæt knyttet til Hội Ans lokale madkultur.",
        "flavor": "Salt, urtefrisk og med kontraster mellem blødt og sprødt.",
        "technique": "Brug faste nudler og koncentreret sky. Hjemmevarianten efterligner retten.",
        "essentials": [
          "300 g tykke risnudler",
          "400 g svinekød",
          "2 spsk sojasauce"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2 timer",
          "ingredients": [
            "300 g tykke risnudler",
            "400 g svinekød",
            "2 spsk sojasauce",
            "hvidløg",
            "200 ml fond",
            "bønnespirer",
            "urter",
            "sprødt rispapir"
          ],
          "steps": [
            "Braisér svinekødet med sojasauce, hvidløg og fond, til det er mørt.",
            "Kog nudlerne efter anvisningen.",
            "Skær kødet, og fordel nudler og grøntsager i skåle.",
            "Tilsæt lidt sky og sprødt rispapir."
          ]
        },
        "variants": [
          "Hjemmevarianten bruger tilgængelige nudler i stedet for lokale cao lầu-nudler."
        ],
        "serving": [
          "Servér med friske urter og lime efter smag."
        ],
        "commonMistakes": [
          "Fyld ikke skålen med fond som en suppe."
        ]
      }
    },
    "fi": {
      "summary": "Hội Anin nuudeliruoka, jossa on porsaanlihaa, yrttejä ja rapeita lisukkeita.",
      "body": {
        "overview": "Kiinteät nuudelit tarjotaan vähässä liemessä maustetun lihan ja kasvisten kanssa.",
        "history": "Cao lầu liittyy läheisesti Hội Anin paikalliseen ruokakulttuuriin.",
        "flavor": "Suolainen ja yrttisen raikas, pehmeän ja rapean kontrasti.",
        "technique": "Käytä kiinteitä nuudeleita ja tiivistä paistolientä. Kotiversio jäljittelee ruokaa.",
        "essentials": [
          "300 g paksuja riisinuudeleita",
          "400 g porsaanlihaa",
          "2 rkl soijakastiketta"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2 tuntia",
          "ingredients": [
            "300 g paksuja riisinuudeleita",
            "400 g porsaanlihaa",
            "2 rkl soijakastiketta",
            "valkosipulia",
            "200 ml lientä",
            "pavunituja",
            "yrttejä",
            "rapeaa riisipaperia"
          ],
          "steps": [
            "Hauduta porsaanliha soijakastikkeen, valkosipulin ja liemen kanssa mureaksi.",
            "Keitä nuudelit ohjeen mukaan.",
            "Viipaloi liha ja jaa nuudelit ja kasvikset kulhoihin.",
            "Lisää hieman paistolientä ja rapeaa riisipaperia."
          ]
        },
        "variants": [
          "Kotiversiossa käytetään saatavilla olevia nuudeleita paikallisten cao lầu -nuudelien sijaan."
        ],
        "serving": [
          "Tarjoa tuoreiden yrttien ja limetin kanssa maun mukaan."
        ],
        "commonMistakes": [
          "Älä täytä kulhoa liemellä kuten keittoa."
        ]
      }
    },
    "is": {
      "summary": "Núðluréttur frá Hội An með svínakjöti, kryddjurtum og stökku meðlæti.",
      "body": {
        "overview": "Þéttar núðlur eru bornar fram með litlu soði, krydduðu kjöti og grænmeti.",
        "history": "Cao lầu tengist náið staðbundinni matarmenningu Hội An.",
        "flavor": "Salt, ferskt kryddjurtabragð og andstæður mjúkrar og stökkrar áferðar.",
        "technique": "Notið þéttar núðlur og þykkt kjötsoð. Heimaútgáfan líkir eftir réttinum.",
        "essentials": [
          "300 g þykkar hrísgrjónanúðlur",
          "400 g svínakjöt",
          "2 msk sojasósa"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2 klst.",
          "ingredients": [
            "300 g þykkar hrísgrjónanúðlur",
            "400 g svínakjöt",
            "2 msk sojasósa",
            "hvítlaukur",
            "200 ml soð",
            "baunaspírur",
            "kryddjurtir",
            "stökkur hrísgrjónapappír"
          ],
          "steps": [
            "Látið svínakjötið malla með sojasósu, hvítlauk og soði þar til það er meyrt.",
            "Sjóðið núðlurnar samkvæmt leiðbeiningum.",
            "Skerið kjötið og skiptið núðlum og grænmeti í skálar.",
            "Bætið smá kjötsoði og stökkum hrísgrjónapappír við."
          ]
        },
        "variants": [
          "Í heimaútgáfunni eru tiltækar núðlur notaðar í stað staðbundinna cao lầu-núðlna."
        ],
        "serving": [
          "Berið fram með ferskum kryddjurtum og límónu eftir smekk."
        ],
        "commonMistakes": [
          "Fyllið ekki skálina af soði eins og um súpu sé að ræða."
        ]
      }
    }
  },
  "com-tam": {
    "nn": {
      "summary": "Vietnamesisk broten ris, ofte med grilla svinekotelett.",
      "body": {
        "overview": "Små riskorn blir serverte med kjøt, sylta grønsaker og fiskesausdressing.",
        "history": "Cơm tấm er særleg knytt til Sør-Vietnam og Ho Chi Minh-byen.",
        "flavor": "Søtleg, salt, rista og frisk.",
        "technique": "Mariner kjøtet og lag risen separat.",
        "essentials": [
          "300 g broten ris",
          "4 svinekotelettar",
          "2 ss fiskesaus"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min + marinering",
          "ingredients": [
            "300 g broten ris",
            "4 svinekotelettar",
            "2 ss fiskesaus",
            "1 ss sukker",
            "kvitlauk",
            "agurk",
            "sylta gulrot"
          ],
          "steps": [
            "Mariner kotelettane i fiskesaus, sukker og kvitlauk i kjøleskap.",
            "Kok risen etter rettleiinga på pakken.",
            "Grill kjøtet til det er ferdig.",
            "Server med agurk, sylta gulrot og dressing."
          ]
        },
        "variants": [
          "Kan òg serverast med dampa egg- og kjøtpudding eller strimla svineskinn."
        ],
        "serving": [
          "Server med nước chấm og vårlaukolje."
        ],
        "commonMistakes": [
          "Unngå å brenne den sukkerhaldige marinaden."
        ]
      }
    },
    "sv": {
      "summary": "Vietnamesiskt brutet ris, ofta med grillad fläskkotlett.",
      "body": {
        "overview": "Små riskorn serveras med kött, inlagda grönsaker och fisksåsdressing.",
        "history": "Cơm tấm förknippas särskilt med södra Vietnam och Ho Chi Minh-staden.",
        "flavor": "Sötaktig, salt, rostad och frisk.",
        "technique": "Marinera köttet och tillaga riset separat.",
        "essentials": [
          "300 g brutet ris",
          "4 fläskkotletter",
          "2 msk fisksås"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min + marinering",
          "ingredients": [
            "300 g brutet ris",
            "4 fläskkotletter",
            "2 msk fisksås",
            "1 msk socker",
            "vitlök",
            "gurka",
            "inlagd morot"
          ],
          "steps": [
            "Marinera kotletterna i fisksås, socker och vitlök i kylskåp.",
            "Koka riset enligt förpackningen.",
            "Grilla köttet tills det är klart.",
            "Servera med gurka, inlagd morot och dressing."
          ]
        },
        "variants": [
          "Kan även serveras med ångkokt ägg- och köttpudding eller strimlad grissvål."
        ],
        "serving": [
          "Servera med nước chấm och salladslöksolja."
        ],
        "commonMistakes": [
          "Undvik att bränna den sockerhaltiga marinaden."
        ]
      }
    },
    "da": {
      "summary": "Vietnamesiske knækkede ris, ofte med grillet svinekotelet.",
      "body": {
        "overview": "Små riskorn serveres med kød, syltede grøntsager og fiskesaucedressing.",
        "history": "Cơm tấm forbindes især med det sydlige Vietnam og Ho Chi Minh-byen.",
        "flavor": "Sødlig, salt, ristet og frisk.",
        "technique": "Marinér kødet, og tilbered risene separat.",
        "essentials": [
          "300 g knækkede ris",
          "4 svinekoteletter",
          "2 spsk fiskesauce"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min + marinering",
          "ingredients": [
            "300 g knækkede ris",
            "4 svinekoteletter",
            "2 spsk fiskesauce",
            "1 spsk sukker",
            "hvidløg",
            "agurk",
            "syltet gulerod"
          ],
          "steps": [
            "Marinér koteletterne i fiskesauce, sukker og hvidløg i køleskab.",
            "Kog risene efter pakken.",
            "Grill kødet, til det er færdigt.",
            "Servér med agurk, syltet gulerod og dressing."
          ]
        },
        "variants": [
          "Kan også serveres med dampet ægge- og kødbudding eller strimlet svineskind."
        ],
        "serving": [
          "Servér med nước chấm og forårsløgsolie."
        ],
        "commonMistakes": [
          "Undgå at brænde den sukkerholdige marinade."
        ]
      }
    },
    "fi": {
      "summary": "Vietnamilainen rikottu riisi, usein grillatun porsaankyljyksen kanssa.",
      "body": {
        "overview": "Pienet riisinjyvät tarjotaan lihan, pikkelöityjen kasvisten ja kalakastikekastikkeen kanssa.",
        "history": "Cơm tấm yhdistetään erityisesti Etelä-Vietnamiin ja Ho Chi Minhin kaupunkiin.",
        "flavor": "Makeahko, suolainen, paahteinen ja raikas.",
        "technique": "Marinoi liha ja kypsennä riisi erikseen.",
        "essentials": [
          "300 g rikottua riisiä",
          "4 porsaankyljystä",
          "2 rkl kalakastiketta"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min + marinointi",
          "ingredients": [
            "300 g rikottua riisiä",
            "4 porsaankyljystä",
            "2 rkl kalakastiketta",
            "1 rkl sokeria",
            "valkosipulia",
            "kurkkua",
            "pikkelöityä porkkanaa"
          ],
          "steps": [
            "Marinoi kyljykset kalakastikkeessa, sokerissa ja valkosipulissa jääkaapissa.",
            "Keitä riisi pakkauksen ohjeen mukaan.",
            "Grillaa liha kypsäksi.",
            "Tarjoa kurkun, pikkelöidyn porkkanan ja kastikkeen kanssa."
          ]
        },
        "variants": [
          "Voidaan tarjota myös höyrytetyn muna-lihamurekkeen tai suikaloidun siannahasta valmistetun lisukkeen kanssa."
        ],
        "serving": [
          "Tarjoa nước chấmin ja kevätsipuliöljyn kanssa."
        ],
        "commonMistakes": [
          "Varo polttamasta sokeripitoista marinadia."
        ]
      }
    },
    "is": {
      "summary": "Víetnömsk brotin hrísgrjón, oft með grillaðri svínakótelettu.",
      "body": {
        "overview": "Smá hrísgrjón eru borin fram með kjöti, súrsuðu grænmeti og fiskisósudressingu.",
        "history": "Cơm tấm tengist einkum Suður-Víetnam og Ho Chi Minh-borg.",
        "flavor": "Sætlegt, salt, ristað og ferskt.",
        "technique": "Marinerið kjötið og eldið hrísgrjónin sér.",
        "essentials": [
          "300 g brotin hrísgrjón",
          "4 svínakótelettur",
          "2 msk fiskisósa"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín. + marinering",
          "ingredients": [
            "300 g brotin hrísgrjón",
            "4 svínakótelettur",
            "2 msk fiskisósa",
            "1 msk sykur",
            "hvítlaukur",
            "agúrka",
            "súrsuð gulrót"
          ],
          "steps": [
            "Marinerið kóteletturnar í fiskisósu, sykri og hvítlauk í ísskáp.",
            "Sjóðið hrísgrjónin samkvæmt pakkanum.",
            "Grillið kjötið þar til það er tilbúið.",
            "Berið fram með agúrku, súrsuðum gulrótum og dressingu."
          ]
        },
        "variants": [
          "Einnig má bera réttinn fram með gufusoðnum eggja- og kjötbúðingi eða rifnu svínaskinni."
        ],
        "serving": [
          "Berið fram með nước chấm og vorlauksolíu."
        ],
        "commonMistakes": [
          "Forðist að brenna sykraða marineringuna."
        ]
      }
    }
  },
  "bun-rieu": {
    "nn": {
      "summary": "Vietnamesisk risnudelsuppe med tomat og ofte krabbefyll.",
      "body": {
        "overview": "Krafta får syre frå tomatar og smak frå krabbe eller andre sjømatprodukt.",
        "history": "Bún riêu finst i fleire regionale og lokale variantar i Vietnam.",
        "flavor": "Syrleg, frisk og rik på umami.",
        "technique": "Lat tomatkrafta småkoke og tilset krabbeblandinga varsamt.",
        "essentials": [
          "300 g risnudlar",
          "1 l kraft",
          "400 g tomatar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "300 g risnudlar",
            "1 l kraft",
            "400 g tomatar",
            "200 g krabbekjøt",
            "2 egg",
            "200 g tofu",
            "fiskesaus"
          ],
          "steps": [
            "Kok tomatane i kraft til dei er mjuke.",
            "Bland krabbekjøt med egg og legg små porsjonar i småkokande kraft.",
            "Lat eggblandinga bli gjennomkokt og tilset tofu.",
            "Kok nudlar separat og server med krafta."
          ]
        },
        "variants": [
          "Variant med sniglar, tofu eller ulike kjøtprodukt."
        ],
        "serving": [
          "Server med urter og lime."
        ],
        "commonMistakes": [
          "Ikkje rør kraftig medan krabbeblandinga stivnar."
        ]
      }
    },
    "sv": {
      "summary": "Vietnamesisk risnudelsoppa med tomat och ofta krabbfyllning.",
      "body": {
        "overview": "Buljongen får syra från tomater och smak från krabba eller andra skaldjursprodukter.",
        "history": "Bún riêu finns i flera regionala och lokala varianter i Vietnam.",
        "flavor": "Syrlig, frisk och rik på umami.",
        "technique": "Låt tomatbuljongen sjuda och tillsätt krabbblandningen försiktigt.",
        "essentials": [
          "300 g risnudlar",
          "1 l buljong",
          "400 g tomater"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "300 g risnudlar",
            "1 l buljong",
            "400 g tomater",
            "200 g krabbkött",
            "2 ägg",
            "200 g tofu",
            "fisksås"
          ],
          "steps": [
            "Koka tomaterna i buljong tills de är mjuka.",
            "Blanda krabbkött med ägg och lägg små portioner i sjudande buljong.",
            "Låt äggblandningen bli genomkokt och tillsätt tofu.",
            "Koka nudlarna separat och servera med buljongen."
          ]
        },
        "variants": [
          "Varianter med snäckor, tofu eller olika köttprodukter."
        ],
        "serving": [
          "Servera med örter och lime."
        ],
        "commonMistakes": [
          "Rör inte kraftigt medan krabbblandningen stelnar."
        ]
      }
    },
    "da": {
      "summary": "Vietnamesisk risnudelsuppe med tomat og ofte krabbefyld.",
      "body": {
        "overview": "Fonden får syre fra tomater og smag fra krabbe eller andre skaldyrsprodukter.",
        "history": "Bún riêu findes i flere regionale og lokale varianter i Vietnam.",
        "flavor": "Syrlig, frisk og rig på umami.",
        "technique": "Lad tomatfonden simre, og tilsæt forsigtigt krabbeblandingen.",
        "essentials": [
          "300 g risnudler",
          "1 l fond",
          "400 g tomater"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "300 g risnudler",
            "1 l fond",
            "400 g tomater",
            "200 g krabbekød",
            "2 æg",
            "200 g tofu",
            "fiskesauce"
          ],
          "steps": [
            "Kog tomaterne i fond, til de er bløde.",
            "Bland krabbekød med æg, og læg små portioner i simrende fond.",
            "Lad æggeblandingen blive gennemkogt, og tilsæt tofu.",
            "Kog nudlerne separat, og servér med fonden."
          ]
        },
        "variants": [
          "Varianter med snegle, tofu eller forskellige kødprodukter."
        ],
        "serving": [
          "Servér med urter og lime."
        ],
        "commonMistakes": [
          "Rør ikke kraftigt, mens krabbeblandingen stivner."
        ]
      }
    },
    "fi": {
      "summary": "Vietnamilainen riisinuudelikeitto, jossa on tomaattia ja usein raputäytettä.",
      "body": {
        "overview": "Liemi saa happamuutta tomaateista ja makua ravusta tai muista merenelävistä.",
        "history": "Bún riêusta on Vietnamissa useita alueellisia ja paikallisia muunnelmia.",
        "flavor": "Hapan, raikas ja umamipitoinen.",
        "technique": "Anna tomaattiliemen hautua ja lisää rapuseos varovasti.",
        "essentials": [
          "300 g riisinuudeleita",
          "1 l lientä",
          "400 g tomaatteja"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "300 g riisinuudeleita",
            "1 l lientä",
            "400 g tomaatteja",
            "200 g ravunlihaa",
            "2 kananmunaa",
            "200 g tofua",
            "kalakastiketta"
          ],
          "steps": [
            "Keitä tomaatit liemessä pehmeiksi.",
            "Sekoita ravunliha kananmuniin ja lisää pieniä annoksia poreilevaan liemeen.",
            "Kypsennä munaseos läpikypsäksi ja lisää tofu.",
            "Keitä nuudelit erikseen ja tarjoa liemen kanssa."
          ]
        },
        "variants": [
          "Muunnelmia etanoilla, tofulla tai erilaisilla lihatuotteilla."
        ],
        "serving": [
          "Tarjoa yrttien ja limetin kanssa."
        ],
        "commonMistakes": [
          "Älä sekoita voimakkaasti rapuseoksen hyytyessä."
        ]
      }
    },
    "is": {
      "summary": "Víetnömsk hrísgrjónanúðlusúpa með tómötum og oft krabbafyllingu.",
      "body": {
        "overview": "Soðið fær sýru frá tómötum og bragð frá krabba eða öðrum sjávarafurðum.",
        "history": "Bún riêu er til í ýmsum svæðisbundnum og staðbundnum afbrigðum í Víetnam.",
        "flavor": "Súrt, ferskt og ríkt af umami.",
        "technique": "Látið tómatsoðið malla og bætið krabbablöndunni varlega við.",
        "essentials": [
          "300 g hrísgrjónanúðlur",
          "1 l soð",
          "400 g tómatar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "300 g hrísgrjónanúðlur",
            "1 l soð",
            "400 g tómatar",
            "200 g krabbakjöt",
            "2 egg",
            "200 g tófú",
            "fiskisósa"
          ],
          "steps": [
            "Sjóðið tómatana í soði þar til þeir eru mjúkir.",
            "Blandið krabbakjöti við egg og setjið litla skammta í mallandi soðið.",
            "Látið eggjablönduna gegnsoðna og bætið tófú við.",
            "Sjóðið núðlurnar sér og berið fram með soðinu."
          ]
        },
        "variants": [
          "Afbrigði með sniglum, tófú eða ýmsum kjötvörum."
        ],
        "serving": [
          "Berið fram með kryddjurtum og límónu."
        ],
        "commonMistakes": [
          "Hrærið ekki kröftuglega á meðan krabbablandan stífnar."
        ]
      }
    }
  },
  "banh-cuon": {
    "nn": {
      "summary": "Tynne dampa risplater, ofte rulla rundt svinekjøt og sopp.",
      "body": {
        "overview": "Mjuke risplater blir fylte med steikt kjøt og finhakka sopp.",
        "history": "Retten er særleg kjend frå nordvietnamesisk frukosttradisjon.",
        "flavor": "Mjuk, mild og aromatisk med salt-syrleg dipp.",
        "technique": "Bruk tynn røre og kort damptid. Ei panne med lok kan brukast heime.",
        "essentials": [
          "150 g rismjøl",
          "50 g tapiokastivelse",
          "450 ml vatn"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "150 g rismjøl",
            "50 g tapiokastivelse",
            "450 ml vatn",
            "250 g svinekjøtdeig",
            "30 g tørka tresopp",
            "lauk",
            "olje"
          ],
          "steps": [
            "Bland mjøl, stivelse og vatn og lat røra kvile.",
            "Bløytlegg soppen og steik han med lauk og kjøt til gjennomsteikt.",
            "Hell eit tynt lag røre i lett olja panne, dekk til og damp til plata stivnar.",
            "Lyft plata varsamt ut, fyll og rull."
          ]
        },
        "variants": [
          "Bánh cuốn kan òg serverast utan kjøtfyll."
        ],
        "serving": [
          "Server med steikt sjalottlauk og nước chấm."
        ],
        "commonMistakes": [
          "Ikkje steik risplatene til dei blir sprø."
        ]
      }
    },
    "sv": {
      "summary": "Tunna ångkokta risplattor, ofta rullade kring fläskkött och svamp.",
      "body": {
        "overview": "Mjuka risplattor fylls med stekt kött och finhackad svamp.",
        "history": "Rätten är särskilt känd från nordvietnamesisk frukosttradition.",
        "flavor": "Mjuk, mild och aromatisk med salt-syrlig dippsås.",
        "technique": "Använd tunn smet och kort ångkokningstid. En panna med lock kan användas hemma.",
        "essentials": [
          "150 g rismjöl",
          "50 g tapiokastärkelse",
          "450 ml vatten"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "150 g rismjöl",
            "50 g tapiokastärkelse",
            "450 ml vatten",
            "250 g fläskfärs",
            "30 g torkad öronsvamp",
            "lök",
            "olja"
          ],
          "steps": [
            "Blanda mjöl, stärkelse och vatten och låt smeten vila.",
            "Blötlägg svampen och stek den med lök och kött tills allt är genomstekt.",
            "Häll ett tunt lager smet i lätt oljad panna, täck med lock och ångkoka tills plattan stelnar.",
            "Lyft försiktigt ur plattan, fyll och rulla."
          ]
        },
        "variants": [
          "Bánh cuốn kan även serveras utan köttfyllning."
        ],
        "serving": [
          "Servera med stekt schalottenlök och nước chấm."
        ],
        "commonMistakes": [
          "Stek inte risplattorna så att de blir krispiga."
        ]
      }
    },
    "da": {
      "summary": "Tynde dampede risplader, ofte rullet om svinekød og svampe.",
      "body": {
        "overview": "Bløde risplader fyldes med stegt kød og finthakkede svampe.",
        "history": "Retten er især kendt fra nordvietnamesisk morgenmadstradition.",
        "flavor": "Blød, mild og aromatisk med salt-syrlig dip.",
        "technique": "Brug tynd dej og kort damptid. En pande med låg kan bruges hjemme.",
        "essentials": [
          "150 g rismel",
          "50 g tapiokastivelse",
          "450 ml vand"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "150 g rismel",
            "50 g tapiokastivelse",
            "450 ml vand",
            "250 g hakket svinekød",
            "30 g tørrede træsvampe",
            "løg",
            "olie"
          ],
          "steps": [
            "Bland mel, stivelse og vand, og lad dejen hvile.",
            "Læg svampene i blød, og steg dem med løg og kød, til kødet er gennemstegt.",
            "Hæld et tyndt lag dej på en let olieret pande, dæk til, og damp, til pladen har sat sig.",
            "Løft forsigtigt pladen ud, fyld og rul."
          ]
        },
        "variants": [
          "Bánh cuốn kan også serveres uden kødfyld."
        ],
        "serving": [
          "Servér med stegte skalotteløg og nước chấm."
        ],
        "commonMistakes": [
          "Steg ikke rispladerne sprøde."
        ]
      }
    },
    "fi": {
      "summary": "Ohuita höyrytettyjä riisilevyjä, usein porsaanliha- ja sienitäytteen ympärille rullattuina.",
      "body": {
        "overview": "Pehmeät riisilevyt täytetään paistetulla lihalla ja hienonnetuilla sienillä.",
        "history": "Ruoka tunnetaan erityisesti Pohjois-Vietnamin aamiaisperinteestä.",
        "flavor": "Pehmeä, mieto ja aromaattinen suolaisen happaman dipin kanssa.",
        "technique": "Käytä ohutta taikinaa ja lyhyttä höyrytysaikaa. Kotona voi käyttää kannellista pannua.",
        "essentials": [
          "150 g riisijauhoa",
          "50 g tapiokatärkkelystä",
          "450 ml vettä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "150 g riisijauhoa",
            "50 g tapiokatärkkelystä",
            "450 ml vettä",
            "250 g porsaan jauhelihaa",
            "30 g kuivattuja puunkorvasieniä (wood ear)",
            "sipulia",
            "öljyä"
          ],
          "steps": [
            "Sekoita jauhot, tärkkelys ja vesi ja anna taikinan levätä.",
            "Liota sienet ja paista ne sipulin ja lihan kanssa, kunnes liha on läpikypsää.",
            "Kaada ohut kerros taikinaa kevyesti öljytylle pannulle, peitä kannella ja höyrytä, kunnes levy hyytyy.",
            "Nosta levy varovasti pois, täytä ja rullaa."
          ]
        },
        "variants": [
          "Bánh cuốn voidaan tarjota myös ilman lihatäytettä."
        ],
        "serving": [
          "Tarjoa paistetun salottisipulin ja nước chấmin kanssa."
        ],
        "commonMistakes": [
          "Älä paista riisilevyjä rapeiksi."
        ]
      }
    },
    "is": {
      "summary": "Þunnar gufusoðnar hrísgrjónaplötur, oft vafðar utan um svínakjöt og sveppi.",
      "body": {
        "overview": "Mjúkar hrísgrjónaplötur eru fylltar með steiktu kjöti og fínsöxuðum sveppum.",
        "history": "Rétturinn er einkum þekktur úr morgunverðarhefð Norður-Víetnam.",
        "flavor": "Mjúkt, milt og ilmandi með saltsúrri ídýfu.",
        "technique": "Notið þunnt deig og stuttan gufusuðutíma. Nota má pönnu með loki heima.",
        "essentials": [
          "150 g hrísgrjónamjöl",
          "50 g tapíókasterkja",
          "450 ml vatn"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "150 g hrísgrjónamjöl",
            "50 g tapíókasterkja",
            "450 ml vatn",
            "250 g svínahakk",
            "30 g þurrkaðir viðareyrnasveppir",
            "laukur",
            "olía"
          ],
          "steps": [
            "Blandið mjöli, sterkju og vatni saman og látið deigið hvíla.",
            "Leggið sveppina í bleyti og steikið þá með lauk og kjöti þar til kjötið er gegnsteikt.",
            "Hellið þunnu lagi af deigi á létt olíuborna pönnu, lokið og gufusjóðið þar til platan stífnar.",
            "Lyftið plötunni varlega af, fyllið og rúllið upp."
          ]
        },
        "variants": [
          "Bánh cuốn má einnig bera fram án kjötfyllingar."
        ],
        "serving": [
          "Berið fram með steiktum skalottlauk og nước chấm."
        ],
        "commonMistakes": [
          "Steikið hrísgrjónaplöturnar ekki þar til þær verða stökkar."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
