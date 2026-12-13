import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave9 = {
  "malai-kofta": {
    "nn": {
      "summary": "Indisk rett med mjuke grønsaks- eller paneerbollar i ein fyldig saus.",
      "body": {
        "overview": "Bollar av potet og paneer blir steikte eller friterte og serverte med kremete saus.",
        "history": "Retten er kjend frå nordindisk restaurant- og festmat.",
        "flavor": "Mildt krydra, kremete og mjuk.",
        "technique": "Hald koftabollane nokså tørre før steiking.",
        "essentials": [
          "300 g kokte poteter",
          "200 g paneer",
          "2 ss maisstivelse"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40–60 min",
          "ingredients": [
            "300 g kokte poteter",
            "200 g paneer",
            "2 ss maisstivelse",
            "1 lauk",
            "300 g tomatar",
            "50 g cashewnøtter",
            "100 ml fløyte",
            "garam masala",
            "olje"
          ],
          "steps": [
            "Mos potet og paneer, bland med stivelse og form bollar.",
            "Steik eller friter bollane til dei er gylne.",
            "Kok lauk, tomatar og cashewnøtter og køyr glatt.",
            "Smak til sausen med krydder og fløyte, og legg i bollane rett før servering."
          ]
        },
        "variants": [
          "Kofta kan òg lagast med andre grønsaker."
        ],
        "serving": [
          "Server med naan eller ris."
        ],
        "commonMistakes": [
          "Ikkje lat bollane liggje lenge i sausen før servering."
        ]
      }
    },
    "sv": {
      "summary": "Indisk rätt med mjuka grönsaks- eller paneerbollar i en fyllig sås.",
      "body": {
        "overview": "Bollar av potatis och paneer steks eller friteras och serveras med krämig sås.",
        "history": "Rätten är känd från nordindisk restaurang- och festmat.",
        "flavor": "Milt kryddig, krämig och mjuk.",
        "technique": "Håll koftabollarna förhållandevis torra före stekning.",
        "essentials": [
          "300 g kokt potatis",
          "200 g paneer",
          "2 msk majsstärkelse"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40–60 min",
          "ingredients": [
            "300 g kokt potatis",
            "200 g paneer",
            "2 msk majsstärkelse",
            "1 lök",
            "300 g tomater",
            "50 g cashewnötter",
            "100 ml grädde",
            "garam masala",
            "olja"
          ],
          "steps": [
            "Mosa potatis och paneer, blanda med stärkelse och forma bollar.",
            "Stek eller fritera bollarna gyllene.",
            "Koka lök, tomater och cashewnötter och mixa slätt.",
            "Smaka av såsen med kryddor och grädde och lägg i bollarna strax före servering."
          ]
        },
        "variants": [
          "Kofta kan också göras med andra grönsaker."
        ],
        "serving": [
          "Servera med naan eller ris."
        ],
        "commonMistakes": [
          "Låt inte bollarna ligga länge i såsen före servering."
        ]
      }
    },
    "da": {
      "summary": "Indisk ret med bløde grøntsags- eller paneerboller i en fyldig sauce.",
      "body": {
        "overview": "Boller af kartoffel og paneer steges eller friteres og serveres med cremet sauce.",
        "history": "Retten er kendt fra nordindisk restaurant- og festmad.",
        "flavor": "Mildt krydret, cremet og blød.",
        "technique": "Hold koftabollerne forholdsvis tørre før stegning.",
        "essentials": [
          "300 g kogte kartofler",
          "200 g paneer",
          "2 spsk majsstivelse"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40–60 min",
          "ingredients": [
            "300 g kogte kartofler",
            "200 g paneer",
            "2 spsk majsstivelse",
            "1 løg",
            "300 g tomater",
            "50 g cashewnødder",
            "100 ml fløde",
            "garam masala",
            "olie"
          ],
          "steps": [
            "Mos kartofler og paneer, bland med stivelse, og form boller.",
            "Steg eller fritér bollerne gyldne.",
            "Kog løg, tomater og cashewnødder, og blend glat.",
            "Smag saucen til med krydderier og fløde, og læg bollerne i lige før servering."
          ]
        },
        "variants": [
          "Kofta kan også laves med andre grøntsager."
        ],
        "serving": [
          "Servér med naan eller ris."
        ],
        "commonMistakes": [
          "Lad ikke bollerne ligge længe i saucen før servering."
        ]
      }
    },
    "fi": {
      "summary": "Intialainen ruoka, jossa on pehmeitä kasvis- tai paneerpyöryköitä täyteläisessä kastikkeessa.",
      "body": {
        "overview": "Perunasta ja paneerista tehdyt pyörykät paistetaan tai uppopaistetaan ja tarjotaan kermaisen kastikkeen kanssa.",
        "history": "Ruoka tunnetaan Pohjois-Intian ravintola- ja juhlaruokana.",
        "flavor": "Miedosti mausteinen, kermainen ja pehmeä.",
        "technique": "Pidä koftapyörykät suhteellisen kuivina ennen paistamista.",
        "essentials": [
          "300 g keitettyjä perunoita",
          "200 g paneeria",
          "2 rkl maissitärkkelystä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40–60 min",
          "ingredients": [
            "300 g keitettyjä perunoita",
            "200 g paneeria",
            "2 rkl maissitärkkelystä",
            "1 sipuli",
            "300 g tomaatteja",
            "50 g cashewpähkinöitä",
            "100 ml kermaa",
            "garam masalaa",
            "öljyä"
          ],
          "steps": [
            "Soseuta perunat ja paneer, sekoita tärkkelys joukkoon ja muotoile pyöryköitä.",
            "Paista tai uppopaista pyörykät kullanruskeiksi.",
            "Keitä sipuli, tomaatit ja cashewpähkinät ja soseuta tasaiseksi.",
            "Mausta kastike mausteilla ja kermalla, lisää pyörykät juuri ennen tarjoilua."
          ]
        },
        "variants": [
          "Koftaa voi tehdä myös muista kasviksista."
        ],
        "serving": [
          "Tarjoa naanin tai riisin kanssa."
        ],
        "commonMistakes": [
          "Älä anna pyöryköiden olla pitkään kastikkeessa ennen tarjoilua."
        ]
      }
    },
    "is": {
      "summary": "Indverskur réttur með mjúkum grænmetis- eða paneer-bollum í bragðmikilli sósu.",
      "body": {
        "overview": "Bollur úr kartöflum og paneer eru steiktar eða djúpsteiktar og bornar fram með rjómakenndri sósu.",
        "history": "Rétturinn er þekktur úr norðurindverskum veitingahúsa- og hátíðarmat.",
        "flavor": "Mildilega kryddað, rjómakennt og mjúkt.",
        "technique": "Hafið kofta-bollurnar fremur þurrar fyrir steikingu.",
        "essentials": [
          "300 g soðnar kartöflur",
          "200 g paneer",
          "2 msk maíssterkja"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40–60 mín.",
          "ingredients": [
            "300 g soðnar kartöflur",
            "200 g paneer",
            "2 msk maíssterkja",
            "1 laukur",
            "300 g tómatar",
            "50 g kasjúhnetur",
            "100 ml rjómi",
            "garam masala",
            "olía"
          ],
          "steps": [
            "Stappið kartöflur og paneer, blandið sterkju saman við og mótið bollur.",
            "Steikið eða djúpsteikið bollurnar þar til þær eru gullnar.",
            "Sjóðið lauk, tómata og kasjúhnetur og maukið þar til slétt.",
            "Smakkið sósuna til með kryddi og rjóma og setjið bollurnar út í rétt fyrir framreiðslu."
          ]
        },
        "variants": [
          "Einnig má búa til kofta úr öðru grænmeti."
        ],
        "serving": [
          "Berið fram með naan eða hrísgrjónum."
        ],
        "commonMistakes": [
          "Látið bollurnar ekki liggja lengi í sósunni fyrir framreiðslu."
        ]
      }
    }
  },
  "aloo-gobi": {
    "nn": {
      "summary": "Indisk grønsaksrett med poteter, blomkål og krydder.",
      "body": {
        "overview": "Poteter og blomkål blir steikte eller trekte saman med aromatiske ingrediensar.",
        "history": "Aloo gobi er vanleg i nordindisk og pakistansk heimemat.",
        "flavor": "Jordaktig, mildt sterk og aromatisk.",
        "technique": "Tilpass koketida slik at blomkålen held på forma.",
        "essentials": [
          "400 g poteter",
          "1 liten blomkål",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40–60 min",
          "ingredients": [
            "400 g poteter",
            "1 liten blomkål",
            "1 lauk",
            "2 tomatar",
            "ingefær",
            "spisskummen",
            "gurkemeie",
            "koriander",
            "olje"
          ],
          "steps": [
            "Fres spisskummen, lauk og ingefær.",
            "Tilset tomat og krydder.",
            "Vend inn potetbitar og litt vatn, og lat trekkje under lok.",
            "Tilset blomkål og kok til grønsakene er møre."
          ]
        },
        "variants": [
          "Det finst tørre og meir sausete variantar."
        ],
        "serving": [
          "Server med roti og dal."
        ],
        "commonMistakes": [
          "Ikkje tilset for mykje vatn eller kok blomkålen til mos."
        ]
      }
    },
    "sv": {
      "summary": "Indisk grönsaksrätt med potatis, blomkål och kryddor.",
      "body": {
        "overview": "Potatis och blomkål steks eller får sjuda med aromatiska ingredienser.",
        "history": "Aloo gobi är vanlig i nordindisk och pakistansk husmanskost.",
        "flavor": "Jordig, milt stark och aromatisk.",
        "technique": "Anpassa koktiden så att blomkålen behåller formen.",
        "essentials": [
          "400 g potatis",
          "1 litet blomkålshuvud",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40–60 min",
          "ingredients": [
            "400 g potatis",
            "1 litet blomkålshuvud",
            "1 lök",
            "2 tomater",
            "ingefära",
            "spiskummin",
            "gurkmeja",
            "koriander",
            "olja"
          ],
          "steps": [
            "Fräs spiskummin, lök och ingefära.",
            "Tillsätt tomat och kryddor.",
            "Vänd ner potatisbitar och lite vatten och låt sjuda under lock.",
            "Tillsätt blomkål och koka tills grönsakerna är mjuka."
          ]
        },
        "variants": [
          "Det finns torra och mer såsiga varianter."
        ],
        "serving": [
          "Servera med roti och dal."
        ],
        "commonMistakes": [
          "Tillsätt inte för mycket vatten och koka inte blomkålen till mos."
        ]
      }
    },
    "da": {
      "summary": "Indisk grøntsagsret med kartofler, blomkål og krydderier.",
      "body": {
        "overview": "Kartofler og blomkål steges eller simrer sammen med aromatiske ingredienser.",
        "history": "Aloo gobi er almindelig i nordindisk og pakistansk hjemmemad.",
        "flavor": "Jordagtig, mildt stærk og aromatisk.",
        "technique": "Tilpas kogetiden, så blomkålen bevarer formen.",
        "essentials": [
          "400 g kartofler",
          "1 lille blomkål",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40–60 min",
          "ingredients": [
            "400 g kartofler",
            "1 lille blomkål",
            "1 løg",
            "2 tomater",
            "ingefær",
            "spidskommen",
            "gurkemeje",
            "koriander",
            "olie"
          ],
          "steps": [
            "Svits spidskommen, løg og ingefær.",
            "Tilsæt tomat og krydderier.",
            "Vend kartoffelstykker og lidt vand i, og lad simre under låg.",
            "Tilsæt blomkål, og kog, til grøntsagerne er møre."
          ]
        },
        "variants": [
          "Der findes tørre varianter og varianter med mere sauce."
        ],
        "serving": [
          "Servér med roti og dal."
        ],
        "commonMistakes": [
          "Tilsæt ikke for meget vand, og kog ikke blomkålen til mos."
        ]
      }
    },
    "fi": {
      "summary": "Intialainen kasvisruoka, jossa on perunoita, kukkakaalia ja mausteita.",
      "body": {
        "overview": "Perunat ja kukkakaali paistetaan tai haudutetaan aromaattisten ainesten kanssa.",
        "history": "Aloo gobi on tavallista pohjoisintialaista ja pakistanilaista kotiruokaa.",
        "flavor": "Maanläheinen, miedosti tulinen ja aromaattinen.",
        "technique": "Sovita kypsennysaika niin, että kukkakaali säilyttää muotonsa.",
        "essentials": [
          "400 g perunoita",
          "1 pieni kukkakaali",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40–60 min",
          "ingredients": [
            "400 g perunoita",
            "1 pieni kukkakaali",
            "1 sipuli",
            "2 tomaattia",
            "inkivääriä",
            "juustokuminaa",
            "kurkumaa",
            "korianteria",
            "öljyä"
          ],
          "steps": [
            "Kuullota juustokumina, sipuli ja inkivääri.",
            "Lisää tomaatti ja mausteet.",
            "Sekoita joukkoon perunapalat ja hieman vettä, hauduta kannen alla.",
            "Lisää kukkakaali ja kypsennä kasvikset pehmeiksi."
          ]
        },
        "variants": [
          "On olemassa kuivia ja kastikkeisempia muunnelmia."
        ],
        "serving": [
          "Tarjoa rotin ja dalin kanssa."
        ],
        "commonMistakes": [
          "Älä lisää liikaa vettä äläkä keitä kukkakaalia soseeksi."
        ]
      }
    },
    "is": {
      "summary": "Indverskur grænmetisréttur með kartöflum, blómkáli og kryddi.",
      "body": {
        "overview": "Kartöflur og blómkál eru steikt eða látin malla með ilmandi hráefnum.",
        "history": "Aloo gobi er algengur heimilismatur á Norður-Indlandi og í Pakistan.",
        "flavor": "Jarðbundið, mildilega sterkt og ilmandi.",
        "technique": "Stillið suðutímann þannig að blómkálið haldi lögun sinni.",
        "essentials": [
          "400 g kartöflur",
          "1 lítið blómkálshöfuð",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40–60 mín.",
          "ingredients": [
            "400 g kartöflur",
            "1 lítið blómkálshöfuð",
            "1 laukur",
            "2 tómatar",
            "engifer",
            "kúmen (cumin)",
            "túrmerik",
            "kóríander",
            "olía"
          ],
          "steps": [
            "Steikið kúmen, lauk og engifer.",
            "Bætið tómötum og kryddi við.",
            "Blandið kartöflubitunum og smá vatni saman við og látið malla undir loki.",
            "Bætið blómkáli við og sjóðið þar til grænmetið er mjúkt."
          ]
        },
        "variants": [
          "Til eru þurr afbrigði og önnur með meiri sósu."
        ],
        "serving": [
          "Berið fram með roti og dal."
        ],
        "commonMistakes": [
          "Bætið ekki of miklu vatni við og sjóðið blómkálið ekki í mauk."
        ]
      }
    }
  },
  "lasagne-alla-bolognese": {
    "nn": {
      "summary": "Omnsbakt pasta med lag av ragù, béchamel og parmesan.",
      "body": {
        "overview": "Pastaplater blir lagde lagvis med kjøtsaus og kvit saus.",
        "history": "Retten er knytt til Bologna og tradisjonen for fersk pasta i Emilia-Romagna.",
        "flavor": "Fyldig, kremete og med gratinert overflate.",
        "technique": "Kok ragùen langsamt og fordel sausane jamt.",
        "essentials": [
          "250 g lasagneplater",
          "400 g kjøtdeig",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2 timar",
          "ingredients": [
            "250 g lasagneplater",
            "400 g kjøtdeig",
            "1 lauk",
            "1 gulrot",
            "1 selleristilk",
            "400 g tomatar",
            "500 ml mjølk",
            "40 g smør",
            "40 g mjøl",
            "80 g parmesan"
          ],
          "steps": [
            "Fres finhakka grønsaker og brun kjøtet.",
            "Tilset tomatar og lat sausen småkoke i minst ein time.",
            "Lag béchamel av smør, mjøl og mjølk.",
            "Legg sausane og pastaplatene lagvis i ei form, og topp med parmesan.",
            "Steik ved 190 °C til pastaen er mør og toppen gyllen."
          ]
        },
        "variants": [
          "Grøne spinatpastaplater blir tradisjonelt brukte i Bologna."
        ],
        "serving": [
          "Lat lasagnen kvile før han blir skoren opp."
        ],
        "commonMistakes": [
          "Ikkje lat tørre pastaplater liggje utan nok saus."
        ]
      }
    },
    "sv": {
      "summary": "Ugnsbakad pasta med lager av ragù, béchamel och parmesan.",
      "body": {
        "overview": "Pastaplattor varvas med köttsås och vit sås.",
        "history": "Rätten förknippas med Bologna och Emilia-Romagnas tradition av färsk pasta.",
        "flavor": "Fyllig, krämig och med gratinerad yta.",
        "technique": "Koka ragùn långsamt och fördela såserna jämnt.",
        "essentials": [
          "250 g lasagneplattor",
          "400 g köttfärs",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2 timmar",
          "ingredients": [
            "250 g lasagneplattor",
            "400 g köttfärs",
            "1 lök",
            "1 morot",
            "1 selleristjälk",
            "400 g tomater",
            "500 ml mjölk",
            "40 g smör",
            "40 g mjöl",
            "80 g parmesan"
          ],
          "steps": [
            "Fräs finhackade grönsaker och bryn köttet.",
            "Tillsätt tomater och låt såsen sjuda i minst en timme.",
            "Gör béchamel av smör, mjöl och mjölk.",
            "Varva såserna och pastaplattorna i en form och toppa med parmesan.",
            "Grädda vid 190 °C tills pastan är mjuk och ytan gyllene."
          ]
        },
        "variants": [
          "Gröna spenatpastaplattor används traditionellt i Bologna."
        ],
        "serving": [
          "Låt lasagnen vila innan den skärs upp."
        ],
        "commonMistakes": [
          "Låt inte torra pastaplattor ligga utan tillräckligt med sås."
        ]
      }
    },
    "da": {
      "summary": "Ovnbagt pasta med lag af ragù, béchamel og parmesan.",
      "body": {
        "overview": "Pastaplader lægges lagvis med kødsauce og hvid sauce.",
        "history": "Retten forbindes med Bologna og Emilia-Romagnas tradition for frisk pasta.",
        "flavor": "Fyldig, cremet og med gratineret overflade.",
        "technique": "Kog ragùen langsomt, og fordel saucerne jævnt.",
        "essentials": [
          "250 g lasagneplader",
          "400 g hakket kød",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2 timer",
          "ingredients": [
            "250 g lasagneplader",
            "400 g hakket kød",
            "1 løg",
            "1 gulerod",
            "1 selleristilk",
            "400 g tomater",
            "500 ml mælk",
            "40 g smør",
            "40 g mel",
            "80 g parmesan"
          ],
          "steps": [
            "Svits finthakkede grøntsager, og brun kødet.",
            "Tilsæt tomater, og lad saucen simre i mindst en time.",
            "Lav béchamel af smør, mel og mælk.",
            "Læg saucerne og pastapladerne lagvis i et fad, og top med parmesan.",
            "Bag ved 190 °C, til pastaen er mør, og toppen er gylden."
          ]
        },
        "variants": [
          "Grønne spinatpastaplader bruges traditionelt i Bologna."
        ],
        "serving": [
          "Lad lasagnen hvile, før den skæres ud."
        ],
        "commonMistakes": [
          "Lad ikke tørre pastaplader ligge uden tilstrækkelig sauce."
        ]
      }
    },
    "fi": {
      "summary": "Uunissa paistettu pasta, jossa on kerroksittain ragùkastiketta, béchamelkastiketta ja parmesaania.",
      "body": {
        "overview": "Pastalevyt ladotaan kerroksittain lihakastikkeen ja valkokastikkeen kanssa.",
        "history": "Ruoka yhdistetään Bolognaan ja Emilia-Romagnan tuorepastaperinteeseen.",
        "flavor": "Täyteläinen ja kermainen, pinnalta gratinoitu.",
        "technique": "Hauduta ragù hitaasti ja levitä kastikkeet tasaisesti.",
        "essentials": [
          "250 g lasagnelevyjä",
          "400 g jauhelihaa",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2 tuntia",
          "ingredients": [
            "250 g lasagnelevyjä",
            "400 g jauhelihaa",
            "1 sipuli",
            "1 porkkana",
            "1 sellerinvarsi",
            "400 g tomaatteja",
            "500 ml maitoa",
            "40 g voita",
            "40 g jauhoja",
            "80 g parmesaania"
          ],
          "steps": [
            "Kuullota hienonnetut kasvikset ja ruskista liha.",
            "Lisää tomaatit ja hauduta kastiketta vähintään tunti.",
            "Valmista béchamel voista, jauhoista ja maidosta.",
            "Lado kastikkeet ja pastalevyt kerroksittain vuokaan ja ripottele päälle parmesaania.",
            "Paista 190 °C:ssa, kunnes pasta on pehmeää ja pinta kullanruskea."
          ]
        },
        "variants": [
          "Bolognassa käytetään perinteisesti vihreitä pinaattipastalevyjä."
        ],
        "serving": [
          "Anna lasagnen vetäytyä ennen leikkaamista."
        ],
        "commonMistakes": [
          "Älä jätä kuivia pastalevyjä ilman riittävää määrää kastiketta."
        ]
      }
    },
    "is": {
      "summary": "Ofnbakað pasta með lögum af ragù, béchamel og parmesan.",
      "body": {
        "overview": "Pastaplötur eru lagðar í lög með kjötsósu og hvítri sósu.",
        "history": "Rétturinn tengist Bologna og hefð Emilia-Romagna fyrir ferskt pasta.",
        "flavor": "Bragðmikið, rjómakennt og með gratíneruðu yfirborði.",
        "technique": "Látið ragù-sósuna malla lengi og dreifið sósunum jafnt.",
        "essentials": [
          "250 g lasagnaplötur",
          "400 g hakk",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2 klst.",
          "ingredients": [
            "250 g lasagnaplötur",
            "400 g hakk",
            "1 laukur",
            "1 gulrót",
            "1 sellerístilkur",
            "400 g tómatar",
            "500 ml mjólk",
            "40 g smjör",
            "40 g hveiti",
            "80 g parmesan"
          ],
          "steps": [
            "Steikið fínsaxað grænmeti og brúnið kjötið.",
            "Bætið tómötum við og látið sósuna malla í að minnsta kosti eina klukkustund.",
            "Búið til béchamel úr smjöri, hveiti og mjólk.",
            "Leggið sósurnar og pastaplöturnar í lög í eldfast mót og setjið parmesan ofan á.",
            "Bakið við 190 °C þar til pastað er mjúkt og yfirborðið gullið."
          ]
        },
        "variants": [
          "Grænar spínatpastaplötur eru hefðbundnar í Bologna."
        ],
        "serving": [
          "Látið lasagnað hvíla áður en það er skorið."
        ],
        "commonMistakes": [
          "Látið þurrar pastaplötur ekki liggja án nægrar sósu."
        ]
      }
    }
  },
  "risotto-alla-milanese": {
    "nn": {
      "summary": "Kremete risotto frå Milano med safran og parmesan.",
      "body": {
        "overview": "Ris blir kokt gradvis med kraft og avslutta med smør og ost.",
        "history": "Safranrisotto er ein klassisk rett i Milano, ofte servert saman med ossobuco.",
        "flavor": "Mildt nøtteaktig, aromatisk og fyldig.",
        "technique": "Bruk varm kraft og avslutt med smør og ost utanfor varmen.",
        "essentials": [
          "320 g carnaroliris",
          "1 liten lauk",
          "1 l varm kraft"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 35 min",
          "ingredients": [
            "320 g carnaroliris",
            "1 liten lauk",
            "1 l varm kraft",
            "1 dl kvitvin eller ekstra kraft",
            "safran",
            "50 g smør",
            "60 g parmesan"
          ],
          "steps": [
            "Fres lauk i litt smør og tilset risen.",
            "Tilset vin eller kraft og lat væska trekkje inn.",
            "Tilset varm kraft gradvis under omrøring.",
            "Rør inn safran mot slutten og kok til risen er al dente.",
            "Ta av varmen og rør inn smør og parmesan."
          ]
        },
        "variants": [
          "Tradisjonelle variantar kan innehalde oksemarg."
        ],
        "serving": [
          "Server straks, åleine eller med ossobuco."
        ],
        "commonMistakes": [
          "Ikkje kok risen til graut eller lat risottoen bli tørr."
        ]
      }
    },
    "sv": {
      "summary": "Krämig risotto från Milano med saffran och parmesan.",
      "body": {
        "overview": "Ris kokas gradvis med buljong och avslutas med smör och ost.",
        "history": "Saffransrisotto är en klassisk rätt i Milano, ofta serverad med ossobuco.",
        "flavor": "Milt nötig, aromatisk och fyllig.",
        "technique": "Använd varm buljong och avsluta med smör och ost vid sidan av värmen.",
        "essentials": [
          "320 g carnaroliris",
          "1 liten lök",
          "1 l varm buljong"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 35 min",
          "ingredients": [
            "320 g carnaroliris",
            "1 liten lök",
            "1 l varm buljong",
            "1 dl vitt vin eller extra buljong",
            "saffran",
            "50 g smör",
            "60 g parmesan"
          ],
          "steps": [
            "Fräs lök i lite smör och tillsätt riset.",
            "Tillsätt vin eller buljong och låt vätskan absorberas.",
            "Tillsätt varm buljong gradvis under omrörning.",
            "Rör ner saffran mot slutet och koka tills riset är al dente.",
            "Ta från värmen och rör ner smör och parmesan."
          ]
        },
        "variants": [
          "Traditionella varianter kan innehålla oxmärg."
        ],
        "serving": [
          "Servera genast, för sig eller med ossobuco."
        ],
        "commonMistakes": [
          "Koka inte riset till gröt och låt inte risotton bli torr."
        ]
      }
    },
    "da": {
      "summary": "Cremet risotto fra Milano med safran og parmesan.",
      "body": {
        "overview": "Ris koges gradvist med fond og afsluttes med smør og ost.",
        "history": "Safranrisotto er en klassisk ret i Milano, ofte serveret med ossobuco.",
        "flavor": "Mildt nøddeagtig, aromatisk og fyldig.",
        "technique": "Brug varm fond, og afslut med smør og ost væk fra varmen.",
        "essentials": [
          "320 g carnaroliris",
          "1 lille løg",
          "1 l varm fond"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 35 min",
          "ingredients": [
            "320 g carnaroliris",
            "1 lille løg",
            "1 l varm fond",
            "1 dl hvidvin eller ekstra fond",
            "safran",
            "50 g smør",
            "60 g parmesan"
          ],
          "steps": [
            "Svits løg i lidt smør, og tilsæt risene.",
            "Tilsæt vin eller fond, og lad væsken trænge ind.",
            "Tilsæt varm fond gradvist under omrøring.",
            "Rør safran i mod slutningen, og kog, til risene er al dente.",
            "Tag gryden af varmen, og rør smør og parmesan i."
          ]
        },
        "variants": [
          "Traditionelle varianter kan indeholde oksemarv."
        ],
        "serving": [
          "Servér straks, alene eller med ossobuco."
        ],
        "commonMistakes": [
          "Kog ikke risene til grød, og lad ikke risottoen blive tør."
        ]
      }
    },
    "fi": {
      "summary": "Milanolainen kermainen risotto, jossa on sahramia ja parmesaania.",
      "body": {
        "overview": "Riisi kypsennetään lisäämällä lientä vähitellen ja viimeistellään voilla ja juustolla.",
        "history": "Sahramirisotto on Milanon klassikkoruoka, jota tarjotaan usein ossobucon kanssa.",
        "flavor": "Miedosti pähkinäinen, aromaattinen ja täyteläinen.",
        "technique": "Käytä kuumaa lientä ja viimeistele voilla ja juustolla pois liedeltä.",
        "essentials": [
          "320 g carnaroliriisiä",
          "1 pieni sipuli",
          "1 l kuumaa lientä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 35 min",
          "ingredients": [
            "320 g carnaroliriisiä",
            "1 pieni sipuli",
            "1 l kuumaa lientä",
            "1 dl valkoviiniä tai lisää lientä",
            "sahramia",
            "50 g voita",
            "60 g parmesaania"
          ],
          "steps": [
            "Kuullota sipuli tilkassa voita ja lisää riisi.",
            "Lisää viini tai liemi ja anna nesteen imeytyä.",
            "Lisää kuumaa lientä vähitellen sekoittaen.",
            "Sekoita sahrami joukkoon loppuvaiheessa ja kypsennä riisi al denteksi.",
            "Ota pois liedeltä ja sekoita voi ja parmesaani joukkoon."
          ]
        },
        "variants": [
          "Perinteiset muunnelmat voivat sisältää naudan luuydintä."
        ],
        "serving": [
          "Tarjoa heti sellaisenaan tai ossobucon kanssa."
        ],
        "commonMistakes": [
          "Älä keitä riisiä puuroksi äläkä anna risoton kuivua."
        ]
      }
    },
    "is": {
      "summary": "Rjómakennt risotto frá Mílanó með saffrani og parmesan.",
      "body": {
        "overview": "Hrísgrjón eru soðin með soði sem bætt er við smám saman og að lokum er smjöri og osti blandað saman við.",
        "history": "Saffranrisotto er klassískur réttur í Mílanó, oft borinn fram með ossobuco.",
        "flavor": "Mildilega hnetukennt, ilmandi og bragðmikið.",
        "technique": "Notið heitt soð og blandið smjöri og osti saman við eftir að potturinn hefur verið tekinn af hitanum.",
        "essentials": [
          "320 g carnaroli-hrísgrjón",
          "1 lítill laukur",
          "1 l heitt soð"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 35 mín.",
          "ingredients": [
            "320 g carnaroli-hrísgrjón",
            "1 lítill laukur",
            "1 l heitt soð",
            "1 dl hvítvín eða meira soð",
            "saffran",
            "50 g smjör",
            "60 g parmesan"
          ],
          "steps": [
            "Steikið lauk í smá smjöri og bætið hrísgrjónunum við.",
            "Bætið víni eða soði við og látið vökvann ganga inn í hrísgrjónin.",
            "Bætið heitu soði smám saman við undir hræringu.",
            "Hrærið saffrani saman við undir lokin og sjóðið þar til hrísgrjónin eru al dente.",
            "Takið af hitanum og hrærið smjöri og parmesan saman við."
          ]
        },
        "variants": [
          "Hefðbundin afbrigði geta innihaldið nautamerg."
        ],
        "serving": [
          "Berið fram strax, eitt og sér eða með ossobuco."
        ],
        "commonMistakes": [
          "Sjóðið hrísgrjónin ekki í graut og látið risottoið ekki þorna."
        ]
      }
    }
  },
  "ossobuco": {
    "nn": {
      "summary": "Langtidsbraisert kalveskank, gjerne med gremolata.",
      "body": {
        "overview": "Skanken blir braisert med grønsaker og kraft til kjøtet blir mørt.",
        "history": "Ossobuco alla milanese høyrer til det klassiske kjøkkenet i Milano.",
        "flavor": "Fyldig kjøtsmak med frisk sitron og persille.",
        "technique": "Braiser på låg varme under lok.",
        "essentials": [
          "4 skiver kalveskank",
          "1 lauk",
          "1 gulrot"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2,5 timar",
          "ingredients": [
            "4 skiver kalveskank",
            "1 lauk",
            "1 gulrot",
            "1 selleristilk",
            "500 ml kraft",
            "mjøl",
            "olje",
            "persille",
            "sitron",
            "kvitlauk"
          ],
          "steps": [
            "Vend skankane lett i mjøl og brun dei.",
            "Fres hakka grønsaker og tilset kraft.",
            "Legg kjøtet tilbake og braiser under lok til det er mørt, rundt to timar.",
            "Bland hakka persille, sitronskal og kvitlauk og strø over."
          ]
        },
        "variants": [
          "Det finst variantar med tomat, medan lyse sausar òg er tradisjonelle."
        ],
        "serving": [
          "Server med risotto alla milanese eller polenta."
        ],
        "commonMistakes": [
          "Unngå hard koking som kan gjere kjøtet tørt."
        ]
      }
    },
    "sv": {
      "summary": "Långbräserad kalvlägg, gärna med gremolata.",
      "body": {
        "overview": "Läggen bräseras med grönsaker och buljong tills köttet blir mört.",
        "history": "Ossobuco alla milanese hör till Milanos klassiska kök.",
        "flavor": "Fyllig köttsmak med frisk citron och persilja.",
        "technique": "Bräsera på låg värme under lock.",
        "essentials": [
          "4 skivor kalvlägg",
          "1 lök",
          "1 morot"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2,5 timmar",
          "ingredients": [
            "4 skivor kalvlägg",
            "1 lök",
            "1 morot",
            "1 selleristjälk",
            "500 ml buljong",
            "mjöl",
            "olja",
            "persilja",
            "citron",
            "vitlök"
          ],
          "steps": [
            "Vänd läggen lätt i mjöl och bryn dem.",
            "Fräs hackade grönsaker och tillsätt buljong.",
            "Lägg tillbaka köttet och bräsera under lock tills det är mört, omkring två timmar.",
            "Blanda hackad persilja, citronskal och vitlök och strö över."
          ]
        },
        "variants": [
          "Varianter med tomat finns, men ljusa såser är också traditionella."
        ],
        "serving": [
          "Servera med risotto alla milanese eller polenta."
        ],
        "commonMistakes": [
          "Undvik kraftig kokning som kan göra köttet torrt."
        ]
      }
    },
    "da": {
      "summary": "Langtidsbraiseret kalveskank, gerne med gremolata.",
      "body": {
        "overview": "Skanken braiseres med grøntsager og fond, til kødet bliver mørt.",
        "history": "Ossobuco alla milanese hører til Milanos klassiske køkken.",
        "flavor": "Fyldig kødsmag med frisk citron og persille.",
        "technique": "Braisér ved lav varme under låg.",
        "essentials": [
          "4 skiver kalveskank",
          "1 løg",
          "1 gulerod"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2,5 timer",
          "ingredients": [
            "4 skiver kalveskank",
            "1 løg",
            "1 gulerod",
            "1 selleristilk",
            "500 ml fond",
            "mel",
            "olie",
            "persille",
            "citron",
            "hvidløg"
          ],
          "steps": [
            "Vend skankene let i mel, og brun dem.",
            "Svits hakkede grøntsager, og tilsæt fond.",
            "Læg kødet tilbage, og braisér under låg, til det er mørt, omkring to timer.",
            "Bland hakket persille, citronskal og hvidløg, og drys over."
          ]
        },
        "variants": [
          "Der findes varianter med tomat, mens lyse saucer også er traditionelle."
        ],
        "serving": [
          "Servér med risotto alla milanese eller polenta."
        ],
        "commonMistakes": [
          "Undgå kraftig kogning, som kan gøre kødet tørt."
        ]
      }
    },
    "fi": {
      "summary": "Pitkään haudutettu vasikanpotka, usein gremolatan kanssa.",
      "body": {
        "overview": "Potka haudutetaan kasvisten ja liemen kanssa, kunnes liha on mureaa.",
        "history": "Ossobuco alla milanese kuuluu Milanon klassiseen keittiöön.",
        "flavor": "Täyteläinen lihan maku, raikas sitruuna ja persilja.",
        "technique": "Hauduta miedolla lämmöllä kannen alla.",
        "essentials": [
          "4 vasikanpotkakiekkoa",
          "1 sipuli",
          "1 porkkana"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2,5 tuntia",
          "ingredients": [
            "4 vasikanpotkakiekkoa",
            "1 sipuli",
            "1 porkkana",
            "1 sellerinvarsi",
            "500 ml lientä",
            "jauhoja",
            "öljyä",
            "persiljaa",
            "sitruunaa",
            "valkosipulia"
          ],
          "steps": [
            "Kierittele potkakiekot kevyesti jauhoissa ja ruskista.",
            "Kuullota pilkotut kasvikset ja lisää liemi.",
            "Laita liha takaisin ja hauduta kannen alla mureaksi, noin kaksi tuntia.",
            "Sekoita hienonnettu persilja, sitruunankuori ja valkosipuli ja ripottele päälle."
          ]
        },
        "variants": [
          "Tomaatillisia muunnelmia on olemassa, mutta vaaleat kastikkeet ovat myös perinteisiä."
        ],
        "serving": [
          "Tarjoa risotto alla milanesen tai polentan kanssa."
        ],
        "commonMistakes": [
          "Vältä voimakasta keittämistä, joka voi kuivattaa lihan."
        ]
      }
    },
    "is": {
      "summary": "Lengi hægeldaður kálfaskanki, gjarnan með gremolata.",
      "body": {
        "overview": "Skankinn er látinn malla með grænmeti og soði þar til kjötið er meyrt.",
        "history": "Ossobuco alla milanese tilheyrir klassískri matargerð Mílanó.",
        "flavor": "Bragðmikið kjöt með ferskri sítrónu og steinselju.",
        "technique": "Látið malla við lágan hita undir loki.",
        "essentials": [
          "4 sneiðar af kálfaskanka",
          "1 laukur",
          "1 gulrót"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2,5 klst.",
          "ingredients": [
            "4 sneiðar af kálfaskanka",
            "1 laukur",
            "1 gulrót",
            "1 sellerístilkur",
            "500 ml soð",
            "hveiti",
            "olía",
            "steinselja",
            "sítróna",
            "hvítlaukur"
          ],
          "steps": [
            "Veltið skönkunum létt upp úr hveiti og brúnið þá.",
            "Steikið saxað grænmeti og bætið soði við.",
            "Setjið kjötið aftur í pottinn og látið malla undir loki þar til það er meyrt, um tvær klukkustundir.",
            "Blandið saxaðri steinselju, sítrónuberki og hvítlauk saman og stráið yfir."
          ]
        },
        "variants": [
          "Til eru afbrigði með tómötum en ljósar sósur eru einnig hefðbundnar."
        ],
        "serving": [
          "Berið fram með risotto alla milanese eða polenta."
        ],
        "commonMistakes": [
          "Forðist kröftuga suðu sem getur þurrkað kjötið."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
