import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave8 = {
  "khao-pad": {
    "nn": {
      "summary": "Thailandsk steikt ris med egg, grønsaker og ofte kjøt eller sjømat.",
      "body": {
        "overview": "Kokt ris blir steikt med aromatiske ingrediensar og smakstilsetjingar i varm panne.",
        "history": "Khao pad er ein utbreidd thailandsk kvardags- og restaurantrett.",
        "flavor": "Mildt salt, aromatisk og rista.",
        "technique": "Bruk avkjølt ris som er oppbevart forsvarleg, og steik raskt ved høg varme.",
        "essentials": [
          "600 g kokt ris",
          "2 egg",
          "250 g kylling"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 25–40 min",
          "ingredients": [
            "600 g kokt ris",
            "2 egg",
            "250 g kylling",
            "2 kvitlauksfedd",
            "1 lauk",
            "vårlauk",
            "fiskesaus",
            "lime"
          ],
          "steps": [
            "Steik kvitlauk, lauk og kylling til kyllingen er gjennomsteikt.",
            "Tilset egg og rør til dei stivnar.",
            "Vend inn risen og steik til han er rykande varm.",
            "Smak til med fiskesaus og topp med vårlauk."
          ]
        },
        "variants": [
          "Khao pad goong med reker og khao pad gai med kylling."
        ],
        "serving": [
          "Server med lime, agurk og eventuelt chili i fiskesaus."
        ],
        "commonMistakes": [
          "Ikkje bruk ris som har stått lenge i romtemperatur."
        ]
      }
    },
    "sv": {
      "summary": "Thailändskt stekt ris med ägg, grönsaker och ofta kött eller skaldjur.",
      "body": {
        "overview": "Kokt ris steks med aromatiska ingredienser och smaksättare i het panna.",
        "history": "Khao pad är en vanlig thailändsk vardags- och restaurangrätt.",
        "flavor": "Milt salt, aromatiskt och rostat.",
        "technique": "Använd avsvalnat ris som förvarats säkert och stek snabbt på hög värme.",
        "essentials": [
          "600 g kokt ris",
          "2 ägg",
          "250 g kyckling"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 25–40 min",
          "ingredients": [
            "600 g kokt ris",
            "2 ägg",
            "250 g kyckling",
            "2 vitlöksklyftor",
            "1 lök",
            "salladslök",
            "fisksås",
            "lime"
          ],
          "steps": [
            "Stek vitlök, lök och kyckling tills kycklingen är genomstekt.",
            "Tillsätt ägg och rör tills de stelnar.",
            "Vänd ner riset och stek tills det är rykande hett.",
            "Smaka av med fisksås och toppa med salladslök."
          ]
        },
        "variants": [
          "Khao pad goong med räkor och khao pad gai med kyckling."
        ],
        "serving": [
          "Servera med lime, gurka och eventuellt chili i fisksås."
        ],
        "commonMistakes": [
          "Använd inte ris som stått länge i rumstemperatur."
        ]
      }
    },
    "da": {
      "summary": "Thailandske stegte ris med æg, grøntsager og ofte kød eller fisk og skaldyr.",
      "body": {
        "overview": "Kogte ris steges med aromatiske ingredienser og smagsgivere på en varm pande.",
        "history": "Khao pad er en udbredt thailandsk hverdags- og restaurantret.",
        "flavor": "Mildt salt, aromatisk og ristet.",
        "technique": "Brug afkølede ris, der er opbevaret forsvarligt, og steg hurtigt ved høj varme.",
        "essentials": [
          "600 g kogte ris",
          "2 æg",
          "250 g kylling"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 25–40 min",
          "ingredients": [
            "600 g kogte ris",
            "2 æg",
            "250 g kylling",
            "2 fed hvidløg",
            "1 løg",
            "forårsløg",
            "fiskesauce",
            "lime"
          ],
          "steps": [
            "Steg hvidløg, løg og kylling, til kyllingen er gennemstegt.",
            "Tilsæt æg, og rør, til de stivner.",
            "Vend risene i, og steg, til de er rygende varme.",
            "Smag til med fiskesauce, og top med forårsløg."
          ]
        },
        "variants": [
          "Khao pad goong med rejer og khao pad gai med kylling."
        ],
        "serving": [
          "Servér med lime, agurk og eventuelt chili i fiskesauce."
        ],
        "commonMistakes": [
          "Brug ikke ris, der har stået længe ved stuetemperatur."
        ]
      }
    },
    "fi": {
      "summary": "Thaimaalainen paistettu riisi, jossa on kananmunaa, kasviksia ja usein lihaa tai mereneläviä.",
      "body": {
        "overview": "Keitetty riisi paistetaan kuumalla pannulla aromaattisten ainesten ja mausteiden kanssa.",
        "history": "Khao pad on yleinen thaimaalainen arki- ja ravintolaruoka.",
        "flavor": "Miedosti suolainen, aromaattinen ja paahteinen.",
        "technique": "Käytä turvallisesti säilytettyä, jäähdytettyä riisiä ja paista nopeasti kovalla lämmöllä.",
        "essentials": [
          "600 g keitettyä riisiä",
          "2 kananmunaa",
          "250 g kanaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 25–40 min",
          "ingredients": [
            "600 g keitettyä riisiä",
            "2 kananmunaa",
            "250 g kanaa",
            "2 valkosipulinkynttä",
            "1 sipuli",
            "kevätsipulia",
            "kalakastiketta",
            "limettiä"
          ],
          "steps": [
            "Paista valkosipuli, sipuli ja kana, kunnes kana on läpikypsää.",
            "Lisää kananmunat ja sekoita, kunnes ne hyytyvät.",
            "Sekoita riisi joukkoon ja paista höyryävän kuumaksi.",
            "Mausta kalakastikkeella ja viimeistele kevätsipulilla."
          ]
        },
        "variants": [
          "Khao pad goong katkaravuilla ja khao pad gai kanalla."
        ],
        "serving": [
          "Tarjoa limetin, kurkun ja halutessasi kalakastikkeeseen sekoitetun chilin kanssa."
        ],
        "commonMistakes": [
          "Älä käytä pitkään huoneenlämmössä seissyttä riisiä."
        ]
      }
    },
    "is": {
      "summary": "Taílensk steikt hrísgrjón með eggjum, grænmeti og oft kjöti eða sjávarfangi.",
      "body": {
        "overview": "Soðin hrísgrjón eru steikt með ilmandi hráefnum og bragðefnum á heitri pönnu.",
        "history": "Khao pad er algengur taílenskur hversdags- og veitingahúsaréttur.",
        "flavor": "Mildilega salt, ilmandi og ristað.",
        "technique": "Notið kæld hrísgrjón sem hafa verið geymd á öruggan hátt og steikið hratt við háan hita.",
        "essentials": [
          "600 g soðin hrísgrjón",
          "2 egg",
          "250 g kjúklingur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 25–40 mín.",
          "ingredients": [
            "600 g soðin hrísgrjón",
            "2 egg",
            "250 g kjúklingur",
            "2 hvítlauksrif",
            "1 laukur",
            "vorlaukur",
            "fiskisósa",
            "límóna"
          ],
          "steps": [
            "Steikið hvítlauk, lauk og kjúkling þar til kjúklingurinn er gegnsteiktur.",
            "Bætið eggjum við og hrærið þar til þau stífna.",
            "Blandið hrísgrjónunum saman við og steikið þar til þau eru rjúkandi heit.",
            "Smakkið til með fiskisósu og setjið vorlauk ofan á."
          ]
        },
        "variants": [
          "Khao pad goong með rækjum og khao pad gai með kjúklingi."
        ],
        "serving": [
          "Berið fram með límónu, agúrku og ef til vill chili í fiskisósu."
        ],
        "commonMistakes": [
          "Notið ekki hrísgrjón sem hafa staðið lengi við stofuhita."
        ]
      }
    }
  },
  "chicken-tikka-masala-pakistan": {
    "nn": {
      "summary": "Marinerte, grilla kyllingbitar i ein krydra tomatbasert saus.",
      "body": {
        "overview": "Kylling tikka blir kombinert med ein kremete masalasaus.",
        "history": "Retten har sørasiatiske røter og er særleg kjend frå britisk curryrestauranttradisjon. Det nøyaktige opphavet er omdiskutert.",
        "flavor": "Fyldig, lett syrleg og aromatisk.",
        "technique": "Mariner kyllingen, grill han separat og lat han bli ferdig i sausen.",
        "essentials": [
          "600 g kyllinglårfilet",
          "150 g yoghurt",
          "garam masala"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min + marinering",
          "ingredients": [
            "600 g kyllinglårfilet",
            "150 g yoghurt",
            "garam masala",
            "ingefær og kvitlauk",
            "400 g tomatar",
            "1 lauk",
            "100 ml fløyte"
          ],
          "steps": [
            "Mariner kyllingen i yoghurt og krydder i kjøleskap.",
            "Grill kyllingen under omnsgrillen.",
            "Fres lauk, ingefær og kvitlauk, tilset tomat og krydder og lat småkoke.",
            "Tilset kylling og fløyte og kok til kyllingen er gjennomsteikt."
          ]
        },
        "variants": [
          "Styrke og mengd fløyte varierer."
        ],
        "serving": [
          "Server med ris eller naan."
        ],
        "commonMistakes": [
          "Ikkje bruk rå marinade som ferdig saus."
        ]
      }
    },
    "sv": {
      "summary": "Marinerade, grillade kycklingbitar i en kryddig tomatbaserad sås.",
      "body": {
        "overview": "Kyckling tikka kombineras med en krämig masalasås.",
        "history": "Rätten har sydasiatiska rötter och är särskilt känd från brittisk curryrestaurangtradition. Det exakta ursprunget är omdiskuterat.",
        "flavor": "Fyllig, lätt syrlig och aromatisk.",
        "technique": "Marinera kycklingen, grilla den separat och låt den bli klar i såsen.",
        "essentials": [
          "600 g kycklinglårfilé",
          "150 g yoghurt",
          "garam masala"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min + marinering",
          "ingredients": [
            "600 g kycklinglårfilé",
            "150 g yoghurt",
            "garam masala",
            "ingefära och vitlök",
            "400 g tomater",
            "1 lök",
            "100 ml grädde"
          ],
          "steps": [
            "Marinera kycklingen i yoghurt och kryddor i kylskåp.",
            "Grilla kycklingen under ugnens grill.",
            "Fräs lök, ingefära och vitlök, tillsätt tomat och kryddor och låt sjuda.",
            "Tillsätt kyckling och grädde och koka tills kycklingen är genomkokt."
          ]
        },
        "variants": [
          "Styrkan och mängden grädde varierar."
        ],
        "serving": [
          "Servera med ris eller naan."
        ],
        "commonMistakes": [
          "Använd inte rå marinad som färdig sås."
        ]
      }
    },
    "da": {
      "summary": "Marinerede, grillede kyllingestykker i en krydret tomatbaseret sauce.",
      "body": {
        "overview": "Kylling tikka kombineres med en cremet masalasauce.",
        "history": "Retten har sydasiatiske rødder og er især kendt fra britisk karryrestauranttradition. Den præcise oprindelse er omdiskuteret.",
        "flavor": "Fyldig, let syrlig og aromatisk.",
        "technique": "Marinér kyllingen, grill den separat, og lad den blive færdig i saucen.",
        "essentials": [
          "600 g kyllingelårfilet",
          "150 g yoghurt",
          "garam masala"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min + marinering",
          "ingredients": [
            "600 g kyllingelårfilet",
            "150 g yoghurt",
            "garam masala",
            "ingefær og hvidløg",
            "400 g tomater",
            "1 løg",
            "100 ml fløde"
          ],
          "steps": [
            "Marinér kyllingen i yoghurt og krydderier i køleskab.",
            "Grill kyllingen under ovnens grill.",
            "Svits løg, ingefær og hvidløg, tilsæt tomat og krydderier, og lad simre.",
            "Tilsæt kylling og fløde, og kog, til kyllingen er gennemtilberedt."
          ]
        },
        "variants": [
          "Styrken og mængden af fløde varierer."
        ],
        "serving": [
          "Servér med ris eller naan."
        ],
        "commonMistakes": [
          "Brug ikke rå marinade som færdig sauce."
        ]
      }
    },
    "fi": {
      "summary": "Marinoituja, grillattuja kananpaloja mausteisessa tomaattipohjaisessa kastikkeessa.",
      "body": {
        "overview": "Kana tikka yhdistetään kermaiseen masalakastikkeeseen.",
        "history": "Ruoalla on eteläaasialaiset juuret, ja se tunnetaan erityisesti brittiläisestä curryravintolaperinteestä. Tarkasta alkuperästä kiistellään.",
        "flavor": "Täyteläinen, hieman hapan ja aromaattinen.",
        "technique": "Marinoi kana, grillaa erikseen ja kypsennä loppuun kastikkeessa.",
        "essentials": [
          "600 g kanan paistileikettä",
          "150 g jogurttia",
          "garam masalaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min + marinointi",
          "ingredients": [
            "600 g kanan paistileikettä",
            "150 g jogurttia",
            "garam masalaa",
            "inkivääriä ja valkosipulia",
            "400 g tomaatteja",
            "1 sipuli",
            "100 ml kermaa"
          ],
          "steps": [
            "Marinoi kana jogurtissa ja mausteissa jääkaapissa.",
            "Grillaa kana uunin grillivastuksen alla.",
            "Kuullota sipuli, inkivääri ja valkosipuli, lisää tomaatti ja mausteet ja hauduta.",
            "Lisää kana ja kerma ja kypsennä kana läpikypsäksi."
          ]
        },
        "variants": [
          "Tulisuus ja kerman määrä vaihtelevat."
        ],
        "serving": [
          "Tarjoa riisin tai naanin kanssa."
        ],
        "commonMistakes": [
          "Älä käytä raakaa marinadia valmiina kastikkeena."
        ]
      }
    },
    "is": {
      "summary": "Marineraðir, grillaðir kjúklingabitar í kryddaðri tómatsósu.",
      "body": {
        "overview": "Kjúklingur tikka er sameinaður rjómakenndri masalasósu.",
        "history": "Rétturinn á rætur í Suður-Asíu og er einkum þekktur úr breskri karríveitingahúsahefð. Nákvæmur uppruni er umdeildur.",
        "flavor": "Bragðmikið, örlítið súrt og ilmandi.",
        "technique": "Marinerið kjúklinginn, grillið hann sér og ljúkið elduninni í sósunni.",
        "essentials": [
          "600 g úrbeinuð kjúklingalæri",
          "150 g jógúrt",
          "garam masala"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín. + marinering",
          "ingredients": [
            "600 g úrbeinuð kjúklingalæri",
            "150 g jógúrt",
            "garam masala",
            "engifer og hvítlaukur",
            "400 g tómatar",
            "1 laukur",
            "100 ml rjómi"
          ],
          "steps": [
            "Marinerið kjúklinginn í jógúrt og kryddi í ísskáp.",
            "Grillið kjúklinginn undir grillinu í ofninum.",
            "Steikið lauk, engifer og hvítlauk, bætið tómötum og kryddi við og látið malla.",
            "Bætið kjúklingi og rjóma við og sjóðið þar til kjúklingurinn er gegnsoðinn."
          ]
        },
        "variants": [
          "Styrkleiki og magn rjóma er mismunandi."
        ],
        "serving": [
          "Berið fram með hrísgrjónum eða naan."
        ],
        "commonMistakes": [
          "Notið ekki hráa marineringu sem tilbúna sósu."
        ]
      }
    }
  },
  "palak-paneer": {
    "nn": {
      "summary": "Nordindisk rett med paneer i krydra spinatsaus.",
      "body": {
        "overview": "Spinat blir purert til ein grøn saus som omgjev terningar av ferskost.",
        "history": "Palak paneer er knytt til nordindisk, særleg punjabisk, matkultur.",
        "flavor": "Mild, jordaktig og kremete.",
        "technique": "Forvell spinaten kort for å bevare fargen.",
        "essentials": [
          "400 g spinat",
          "250 g paneer",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40–60 min",
          "ingredients": [
            "400 g spinat",
            "250 g paneer",
            "1 lauk",
            "2 kvitlauksfedd",
            "ingefær",
            "spisskummen",
            "garam masala",
            "olje"
          ],
          "steps": [
            "Forvell spinaten kort og køyr til puré.",
            "Fres lauk, kvitlauk, ingefær og krydder.",
            "Tilset spinat og lat småkoke kort.",
            "Vend inn paneer og varm gjennom."
          ]
        },
        "variants": [
          "Saag paneer kan innehalde andre bladgrønsaker enn spinat."
        ],
        "serving": [
          "Server med roti, naan eller ris."
        ],
        "commonMistakes": [
          "Ikkje kok spinaten unødvendig lenge."
        ]
      }
    },
    "sv": {
      "summary": "Nordindisk rätt med paneer i kryddig spenatsås.",
      "body": {
        "overview": "Spenat mixas till en grön sås kring tärningar av färskost.",
        "history": "Palak paneer förknippas med nordindisk, särskilt punjabisk, matkultur.",
        "flavor": "Mild, jordig och krämig.",
        "technique": "Blanchera spenaten kort för att bevara färgen.",
        "essentials": [
          "400 g spenat",
          "250 g paneer",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40–60 min",
          "ingredients": [
            "400 g spenat",
            "250 g paneer",
            "1 lök",
            "2 vitlöksklyftor",
            "ingefära",
            "spiskummin",
            "garam masala",
            "olja"
          ],
          "steps": [
            "Blanchera spenaten kort och mixa till puré.",
            "Fräs lök, vitlök, ingefära och kryddor.",
            "Tillsätt spenat och låt sjuda kort.",
            "Vänd ner paneer och värm igenom."
          ]
        },
        "variants": [
          "Saag paneer kan innehålla andra bladgrönsaker än spenat."
        ],
        "serving": [
          "Servera med roti, naan eller ris."
        ],
        "commonMistakes": [
          "Koka inte spenaten onödigt länge."
        ]
      }
    },
    "da": {
      "summary": "Nordindisk ret med paneer i krydret spinatsauce.",
      "body": {
        "overview": "Spinat pureres til en grøn sauce, der omgiver tern af friskost.",
        "history": "Palak paneer forbindes med nordindisk, især punjabisk, madkultur.",
        "flavor": "Mild, jordagtig og cremet.",
        "technique": "Blanchér spinaten kort for at bevare farven.",
        "essentials": [
          "400 g spinat",
          "250 g paneer",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40–60 min",
          "ingredients": [
            "400 g spinat",
            "250 g paneer",
            "1 løg",
            "2 fed hvidløg",
            "ingefær",
            "spidskommen",
            "garam masala",
            "olie"
          ],
          "steps": [
            "Blanchér spinaten kort, og blend til puré.",
            "Svits løg, hvidløg, ingefær og krydderier.",
            "Tilsæt spinat, og lad simre kort.",
            "Vend paneer i, og varm igennem."
          ]
        },
        "variants": [
          "Saag paneer kan indeholde andre bladgrøntsager end spinat."
        ],
        "serving": [
          "Servér med roti, naan eller ris."
        ],
        "commonMistakes": [
          "Kog ikke spinaten unødigt længe."
        ]
      }
    },
    "fi": {
      "summary": "Pohjoisintialainen paneerjuustoruoka mausteisessa pinaattikastikkeessa.",
      "body": {
        "overview": "Pinaatti soseutetaan vihreäksi kastikkeeksi, joka ympäröi tuorejuustokuutioita.",
        "history": "Palak paneer yhdistetään Pohjois-Intian, erityisesti Punjabin, ruokakulttuuriin.",
        "flavor": "Mieto, maanläheinen ja kermainen.",
        "technique": "Ryöppää pinaatti nopeasti värin säilyttämiseksi.",
        "essentials": [
          "400 g pinaattia",
          "250 g paneeria",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40–60 min",
          "ingredients": [
            "400 g pinaattia",
            "250 g paneeria",
            "1 sipuli",
            "2 valkosipulinkynttä",
            "inkivääriä",
            "juustokuminaa",
            "garam masalaa",
            "öljyä"
          ],
          "steps": [
            "Ryöppää pinaatti nopeasti ja soseuta.",
            "Kuullota sipuli, valkosipuli, inkivääri ja mausteet.",
            "Lisää pinaatti ja hauduta hetki.",
            "Sekoita paneer joukkoon ja kuumenna."
          ]
        },
        "variants": [
          "Saag paneer voi sisältää muitakin lehtivihanneksia kuin pinaattia."
        ],
        "serving": [
          "Tarjoa rotin, naanin tai riisin kanssa."
        ],
        "commonMistakes": [
          "Älä keitä pinaattia tarpeettoman pitkään."
        ]
      }
    },
    "is": {
      "summary": "Norðurindverskur réttur með paneer í kryddaðri spínatsósu.",
      "body": {
        "overview": "Spínat er maukað í græna sósu sem umlykur teninga af ferskum osti.",
        "history": "Palak paneer tengist norðurindverskri matarmenningu, einkum Punjab.",
        "flavor": "Milt, jarðbundið og rjómakennt.",
        "technique": "Snöggsjóðið spínatið til að varðveita litinn.",
        "essentials": [
          "400 g spínat",
          "250 g paneer",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40–60 mín.",
          "ingredients": [
            "400 g spínat",
            "250 g paneer",
            "1 laukur",
            "2 hvítlauksrif",
            "engifer",
            "kúmen (cumin)",
            "garam masala",
            "olía"
          ],
          "steps": [
            "Snöggsjóðið spínatið og maukið.",
            "Steikið lauk, hvítlauk, engifer og krydd.",
            "Bætið spínati við og látið malla stutt.",
            "Blandið paneer saman við og hitið í gegn."
          ]
        },
        "variants": [
          "Saag paneer getur innihaldið annað laufgrænmeti en spínat."
        ],
        "serving": [
          "Berið fram með roti, naan eða hrísgrjónum."
        ],
        "commonMistakes": [
          "Sjóðið spínatið ekki lengur en þörf er á."
        ]
      }
    }
  },
  "rogan-josh": {
    "nn": {
      "summary": "Aromatisk kashmirsk kjøtgryte, ofte med lam eller geit.",
      "body": {
        "overview": "Kjøtet blir braisert med krydder og chili som gjev sausen raud farge.",
        "history": "Rogan josh har ein sentral plass i kashmirsk matkultur, med ulike kryddertradisjonar.",
        "flavor": "Rik, aromatisk og varm utan nødvendigvis å vere svært sterk.",
        "technique": "Braiser kjøtet på låg varme til det er mørt.",
        "essentials": [
          "600 g lammekjøt til gryte",
          "150 g yoghurt",
          "2 ts kashmirchili"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2 timar",
          "ingredients": [
            "600 g lammekjøt til gryte",
            "150 g yoghurt",
            "2 ts kashmirchili",
            "1 ts fennikelfrø",
            "tørka ingefær",
            "kardemomme",
            "nellik",
            "olje"
          ],
          "steps": [
            "Brun kjøtet i olje.",
            "Fres kryddera varsamt.",
            "Rør inn yoghurt gradvis og tilset litt vatn.",
            "Lat trekkje under lok til kjøtet er mørt."
          ]
        },
        "variants": [
          "Kashmirske variantar varierer mellom anna i bruk av lauk og kvitlauk."
        ],
        "serving": [
          "Server med ris."
        ],
        "commonMistakes": [
          "Ikkje lat kryddera svi seg i oljen."
        ]
      }
    },
    "sv": {
      "summary": "Aromatisk kashmirsk köttgryta, ofta med lamm eller get.",
      "body": {
        "overview": "Köttet bräseras med kryddor och chili som ger såsen en röd färg.",
        "history": "Rogan josh har en central plats i kashmirsk matkultur, med olika kryddtraditioner.",
        "flavor": "Rik, aromatisk och värmande utan att nödvändigtvis vara mycket stark.",
        "technique": "Bräsera köttet på låg värme tills det är mört.",
        "essentials": [
          "600 g lammkött till gryta",
          "150 g yoghurt",
          "2 tsk kashmirchili"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2 timmar",
          "ingredients": [
            "600 g lammkött till gryta",
            "150 g yoghurt",
            "2 tsk kashmirchili",
            "1 tsk fänkålsfrön",
            "torkad ingefära",
            "kardemumma",
            "kryddnejlika",
            "olja"
          ],
          "steps": [
            "Bryn köttet i olja.",
            "Fräs kryddorna försiktigt.",
            "Rör ner yoghurt gradvis och tillsätt lite vatten.",
            "Låt sjuda under lock tills köttet är mört."
          ]
        },
        "variants": [
          "Kashmirska varianter skiljer sig bland annat i användningen av lök och vitlök."
        ],
        "serving": [
          "Servera med ris."
        ],
        "commonMistakes": [
          "Låt inte kryddorna brännas i oljan."
        ]
      }
    },
    "da": {
      "summary": "Aromatisk kashmirsk kødgryde, ofte med lam eller ged.",
      "body": {
        "overview": "Kødet braiseres med krydderier og chili, der giver saucen en rød farve.",
        "history": "Rogan josh har en central plads i kashmirsk madkultur med forskellige krydderitraditioner.",
        "flavor": "Rig, aromatisk og varmende uden nødvendigvis at være meget stærk.",
        "technique": "Braisér kødet ved lav varme, til det er mørt.",
        "essentials": [
          "600 g lammekød til gryderet",
          "150 g yoghurt",
          "2 tsk kashmirchili"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2 timer",
          "ingredients": [
            "600 g lammekød til gryderet",
            "150 g yoghurt",
            "2 tsk kashmirchili",
            "1 tsk fennikelfrø",
            "tørret ingefær",
            "kardemomme",
            "nellike",
            "olie"
          ],
          "steps": [
            "Brun kødet i olie.",
            "Svits krydderierne forsigtigt.",
            "Rør yoghurt i gradvist, og tilsæt lidt vand.",
            "Lad simre under låg, til kødet er mørt."
          ]
        },
        "variants": [
          "Kashmirske varianter varierer blandt andet i brugen af løg og hvidløg."
        ],
        "serving": [
          "Servér med ris."
        ],
        "commonMistakes": [
          "Lad ikke krydderierne brænde på i olien."
        ]
      }
    },
    "fi": {
      "summary": "Aromaattinen kashmirilainen lihapata, usein lampaan- tai vuohenlihasta.",
      "body": {
        "overview": "Liha haudutetaan mausteiden ja chilin kanssa, jotka antavat kastikkeelle punaisen värin.",
        "history": "Rogan joshilla on keskeinen asema Kashmirin ruokakulttuurissa, jossa on erilaisia mausteperinteitä.",
        "flavor": "Runsas, aromaattinen ja lämmittävä olematta välttämättä hyvin tulinen.",
        "technique": "Hauduta liha miedolla lämmöllä mureaksi.",
        "essentials": [
          "600 g haudutettavaa lampaanlihaa",
          "150 g jogurttia",
          "2 tl kashmirchiliä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2 tuntia",
          "ingredients": [
            "600 g haudutettavaa lampaanlihaa",
            "150 g jogurttia",
            "2 tl kashmirchiliä",
            "1 tl fenkolinsiemeniä",
            "kuivattua inkivääriä",
            "kardemummaa",
            "neilikkaa",
            "öljyä"
          ],
          "steps": [
            "Ruskista liha öljyssä.",
            "Kuullota mausteet varovasti.",
            "Sekoita jogurtti joukkoon vähitellen ja lisää hieman vettä.",
            "Hauduta kannen alla, kunnes liha on mureaa."
          ]
        },
        "variants": [
          "Kashmirilaiset muunnelmat eroavat muun muassa sipulin ja valkosipulin käytössä."
        ],
        "serving": [
          "Tarjoa riisin kanssa."
        ],
        "commonMistakes": [
          "Älä polta mausteita öljyssä."
        ]
      }
    },
    "is": {
      "summary": "Ilmandi kashmírskur kjötpottréttur, oft með lamba- eða geitakjöti.",
      "body": {
        "overview": "Kjötið er látið malla með kryddi og chili sem gefa sósunni rauðan lit.",
        "history": "Rogan josh skipar mikilvægan sess í matarmenningu Kasmír, þar sem kryddhefðir eru mismunandi.",
        "flavor": "Bragðmikið, ilmandi og hlýtt án þess að vera endilega mjög sterkt.",
        "technique": "Látið kjötið malla við lágan hita þar til það er meyrt.",
        "essentials": [
          "600 g lambakjöt í pottrétt",
          "150 g jógúrt",
          "2 tsk kashmír-chili"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2 klst.",
          "ingredients": [
            "600 g lambakjöt í pottrétt",
            "150 g jógúrt",
            "2 tsk kashmír-chili",
            "1 tsk fenníkufræ",
            "þurrkað engifer",
            "kardimommur",
            "negull",
            "olía"
          ],
          "steps": [
            "Brúnið kjötið í olíu.",
            "Steikið kryddið varlega.",
            "Hrærið jógúrt smám saman út í og bætið smá vatni við.",
            "Látið malla undir loki þar til kjötið er meyrt."
          ]
        },
        "variants": [
          "Kashmírsk afbrigði eru meðal annars ólík hvað varðar notkun lauks og hvítlauks."
        ],
        "serving": [
          "Berið fram með hrísgrjónum."
        ],
        "commonMistakes": [
          "Látið kryddið ekki brenna í olíunni."
        ]
      }
    }
  },
  "vindaloo": {
    "nn": {
      "summary": "Syrleg og krydra gryterett frå Goa, tradisjonelt ofte med svinekjøt.",
      "body": {
        "overview": "Eddik, kvitlauk og chili pregar marinaden og sausen.",
        "history": "Vindaloo har samband med portugisisk marineringstradisjon, tilpassa lokale råvarer og krydder i Goa.",
        "flavor": "Syrleg, sterk og aromatisk.",
        "technique": "Mariner kjøtet og braiser det varsamt.",
        "essentials": [
          "600 g svinekjøt til gryte",
          "3 ss eddik",
          "5 kvitlauksfedd"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2 timar + marinering",
          "ingredients": [
            "600 g svinekjøt til gryte",
            "3 ss eddik",
            "5 kvitlauksfedd",
            "tørka chili",
            "spisskummen",
            "korianderfrø",
            "1 lauk",
            "olje"
          ],
          "steps": [
            "Mal chili og krydder med eddik og kvitlauk.",
            "Mariner kjøtet i kjøleskap.",
            "Fres lauk og tilset kjøt og marinade.",
            "Tilset litt vatn og braiser til kjøtet er mørt."
          ]
        },
        "variants": [
          "Restaurantvariantar brukar òg kylling eller lam."
        ],
        "serving": [
          "Server med ris eller brød."
        ],
        "commonMistakes": [
          "Ikkje gjer retten til berre ein sterk chilisaus. Syra er viktig."
        ]
      }
    },
    "sv": {
      "summary": "Syrlig och kryddig gryträtt från Goa, traditionellt ofta med fläskkött.",
      "body": {
        "overview": "Vinäger, vitlök och chili präglar marinaden och såsen.",
        "history": "Vindaloo har kopplingar till portugisisk marineringstradition, anpassad till lokala råvaror och kryddor i Goa.",
        "flavor": "Syrlig, stark och aromatisk.",
        "technique": "Marinera köttet och bräsera det försiktigt.",
        "essentials": [
          "600 g fläskkött till gryta",
          "3 msk vinäger",
          "5 vitlöksklyftor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2 timmar + marinering",
          "ingredients": [
            "600 g fläskkött till gryta",
            "3 msk vinäger",
            "5 vitlöksklyftor",
            "torkad chili",
            "spiskummin",
            "korianderfrön",
            "1 lök",
            "olja"
          ],
          "steps": [
            "Mal chili och kryddor med vinäger och vitlök.",
            "Marinera köttet i kylskåp.",
            "Fräs lök och tillsätt kött och marinad.",
            "Tillsätt lite vatten och bräsera tills köttet är mört."
          ]
        },
        "variants": [
          "Restaurangvarianter använder också kyckling eller lamm."
        ],
        "serving": [
          "Servera med ris eller bröd."
        ],
        "commonMistakes": [
          "Gör inte rätten till enbart en stark chilisås. Syran är viktig."
        ]
      }
    },
    "da": {
      "summary": "Syrlig og krydret gryderet fra Goa, traditionelt ofte med svinekød.",
      "body": {
        "overview": "Eddike, hvidløg og chili præger marinaden og saucen.",
        "history": "Vindaloo har forbindelser til portugisisk marineringstradition, tilpasset lokale råvarer og krydderier i Goa.",
        "flavor": "Syrlig, stærk og aromatisk.",
        "technique": "Marinér kødet, og braisér det forsigtigt.",
        "essentials": [
          "600 g svinekød til gryderet",
          "3 spsk eddike",
          "5 fed hvidløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2 timer + marinering",
          "ingredients": [
            "600 g svinekød til gryderet",
            "3 spsk eddike",
            "5 fed hvidløg",
            "tørret chili",
            "spidskommen",
            "korianderfrø",
            "1 løg",
            "olie"
          ],
          "steps": [
            "Mal chili og krydderier med eddike og hvidløg.",
            "Marinér kødet i køleskab.",
            "Svits løg, og tilsæt kød og marinade.",
            "Tilsæt lidt vand, og braisér, til kødet er mørt."
          ]
        },
        "variants": [
          "Restaurantvarianter bruger også kylling eller lam."
        ],
        "serving": [
          "Servér med ris eller brød."
        ],
        "commonMistakes": [
          "Gør ikke retten til blot en stærk chilisauce. Syren er vigtig."
        ]
      }
    },
    "fi": {
      "summary": "Hapan ja mausteinen goalaista alkuperää oleva pataruoka, perinteisesti usein porsaanlihasta.",
      "body": {
        "overview": "Etikka, valkosipuli ja chili hallitsevat marinadia ja kastiketta.",
        "history": "Vindaloolla on yhteyksiä portugalilaiseen marinointiperinteeseen, joka on sovitettu Goan paikallisiin raaka-aineisiin ja mausteisiin.",
        "flavor": "Hapan, tulinen ja aromaattinen.",
        "technique": "Marinoi liha ja hauduta se varovasti.",
        "essentials": [
          "600 g haudutettavaa porsaanlihaa",
          "3 rkl etikkaa",
          "5 valkosipulinkynttä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2 tuntia + marinointi",
          "ingredients": [
            "600 g haudutettavaa porsaanlihaa",
            "3 rkl etikkaa",
            "5 valkosipulinkynttä",
            "kuivattua chiliä",
            "juustokuminaa",
            "korianterinsiemeniä",
            "1 sipuli",
            "öljyä"
          ],
          "steps": [
            "Jauha chili ja mausteet etikan ja valkosipulin kanssa.",
            "Marinoi liha jääkaapissa.",
            "Kuullota sipuli ja lisää liha sekä marinadi.",
            "Lisää hieman vettä ja hauduta liha mureaksi."
          ]
        },
        "variants": [
          "Ravintolamuunnelmissa käytetään myös kanaa tai lammasta."
        ],
        "serving": [
          "Tarjoa riisin tai leivän kanssa."
        ],
        "commonMistakes": [
          "Älä tee ruoasta pelkkää tulista chilikastiketta. Happamuus on tärkeää."
        ]
      }
    },
    "is": {
      "summary": "Súr og kryddaður pottréttur frá Goa, hefðbundið oft með svínakjöti.",
      "body": {
        "overview": "Edik, hvítlaukur og chili einkenna marineringuna og sósuna.",
        "history": "Vindaloo tengist portúgalskri marineringarhefð sem hefur verið aðlöguð að staðbundnu hráefni og kryddi í Goa.",
        "flavor": "Súrt, sterkt og ilmandi.",
        "technique": "Marinerið kjötið og látið það malla varlega.",
        "essentials": [
          "600 g svínakjöt í pottrétt",
          "3 msk edik",
          "5 hvítlauksrif"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2 klst. + marinering",
          "ingredients": [
            "600 g svínakjöt í pottrétt",
            "3 msk edik",
            "5 hvítlauksrif",
            "þurrkað chili",
            "kúmen (cumin)",
            "kóríanderfræ",
            "1 laukur",
            "olía"
          ],
          "steps": [
            "Malið chili og krydd með ediki og hvítlauk.",
            "Marinerið kjötið í ísskáp.",
            "Steikið lauk og bætið kjöti og marineringu við.",
            "Bætið smá vatni við og látið malla þar til kjötið er meyrt."
          ]
        },
        "variants": [
          "Veitingahúsaafbrigði nota einnig kjúkling eða lambakjöt."
        ],
        "serving": [
          "Berið fram með hrísgrjónum eða brauði."
        ],
        "commonMistakes": [
          "Gerið réttinn ekki að eingöngu sterkri chilisósu. Sýran er mikilvæg."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
