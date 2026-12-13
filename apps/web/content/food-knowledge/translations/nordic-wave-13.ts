import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave13 = {
  "enchiladas": {
    "nn": {
      "summary": "Maistortillaer med fyll og chilisaus.",
      "body": {
        "overview": "Tortillaene blir fylte, rulla og dekte med saus.",
        "history": "Enchiladas finst i mange regionale meksikanske tradisjonar.",
        "flavor": "Fyldig, mildt syrleg og krydra.",
        "technique": "Mjuk opp tortillaene før dei blir rulla.",
        "essentials": [
          "12 maistortillaer",
          "400 g kokt kylling",
          "400 ml raud enchiladasaus"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min",
          "ingredients": [
            "12 maistortillaer",
            "400 g kokt kylling",
            "400 ml raud enchiladasaus",
            "150 g ost",
            "1 lauk"
          ],
          "steps": [
            "Varm tortillaene kort.",
            "Fyll med kylling og rull saman.",
            "Legg i ei form med saus og ost.",
            "Steik ved 190 °C til gjennomvarmt."
          ]
        },
        "variants": [
          "Enchiladas verdes med grøn tomatillosaus."
        ],
        "serving": [
          "Server med lauk og crema."
        ],
        "commonMistakes": [
          "Ikkje bruk tørre tortillaer som sprekk."
        ]
      }
    },
    "sv": {
      "summary": "Majstortillor med fyllning och chilisås.",
      "body": {
        "overview": "Tortillorna fylls, rullas och täcks med sås.",
        "history": "Enchiladas finns i många regionala mexikanska traditioner.",
        "flavor": "Fyllig, milt syrlig och kryddig.",
        "technique": "Mjuka upp tortillorna innan de rullas.",
        "essentials": [
          "12 majstortillor",
          "400 g kokt kyckling",
          "400 ml röd enchiladasås"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min",
          "ingredients": [
            "12 majstortillor",
            "400 g kokt kyckling",
            "400 ml röd enchiladasås",
            "150 g ost",
            "1 lök"
          ],
          "steps": [
            "Värm tortillorna kort.",
            "Fyll med kyckling och rulla ihop.",
            "Lägg i en form med sås och ost.",
            "Grädda vid 190 °C tills allt är genomvarmt."
          ]
        },
        "variants": [
          "Enchiladas verdes med grön tomatillosås."
        ],
        "serving": [
          "Servera med lök och crema."
        ],
        "commonMistakes": [
          "Använd inte torra tortillor som spricker."
        ]
      }
    },
    "da": {
      "summary": "Majstortillaer med fyld og chilisauce.",
      "body": {
        "overview": "Tortillaerne fyldes, rulles og dækkes med sauce.",
        "history": "Enchiladas findes i mange regionale mexicanske traditioner.",
        "flavor": "Fyldig, mildt syrlig og krydret.",
        "technique": "Blødgør tortillaerne, før de rulles.",
        "essentials": [
          "12 majstortillaer",
          "400 g kogt kylling",
          "400 ml rød enchiladasauce"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min",
          "ingredients": [
            "12 majstortillaer",
            "400 g kogt kylling",
            "400 ml rød enchiladasauce",
            "150 g ost",
            "1 løg"
          ],
          "steps": [
            "Varm tortillaerne kort.",
            "Fyld med kylling, og rul sammen.",
            "Læg i et fad med sauce og ost.",
            "Bag ved 190 °C, til det hele er gennemvarmt."
          ]
        },
        "variants": [
          "Enchiladas verdes med grøn tomatillosauce."
        ],
        "serving": [
          "Servér med løg og crema."
        ],
        "commonMistakes": [
          "Brug ikke tørre tortillaer, der revner."
        ]
      }
    },
    "fi": {
      "summary": "Maissitortilloja, joissa on täytettä ja chilikastiketta.",
      "body": {
        "overview": "Tortillat täytetään, rullataan ja peitetään kastikkeella.",
        "history": "Enchiladoja on monissa Meksikon alueellisissa ruokaperinteissä.",
        "flavor": "Täyteläinen, miedosti hapan ja mausteinen.",
        "technique": "Pehmennä tortillat ennen rullaamista.",
        "essentials": [
          "12 maissitortillaa",
          "400 g kypsää kanaa",
          "400 ml punaista enchiladakastiketta"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min",
          "ingredients": [
            "12 maissitortillaa",
            "400 g kypsää kanaa",
            "400 ml punaista enchiladakastiketta",
            "150 g juustoa",
            "1 sipuli"
          ],
          "steps": [
            "Lämmitä tortilloja hetki.",
            "Täytä kanalla ja rullaa.",
            "Aseta vuokaan kastikkeen ja juuston kanssa.",
            "Paista 190 °C:ssa, kunnes ruoka on kauttaaltaan kuumaa."
          ]
        },
        "variants": [
          "Enchiladas verdes vihreällä tomatillokastikkeella."
        ],
        "serving": [
          "Tarjoa sipulin ja creman kanssa."
        ],
        "commonMistakes": [
          "Älä käytä kuivia, halkeilevia tortilloja."
        ]
      }
    },
    "is": {
      "summary": "Maístortillur með fyllingu og chilisósu.",
      "body": {
        "overview": "Tortillurnar eru fylltar, rúllaðar upp og þaktar sósu.",
        "history": "Enchiladas eru til í mörgum svæðisbundnum matarhefðum Mexíkó.",
        "flavor": "Bragðmikið, mildilega súrt og kryddað.",
        "technique": "Mýkið tortillurnar áður en þeim er rúllað upp.",
        "essentials": [
          "12 maístortillur",
          "400 g soðinn kjúklingur",
          "400 ml rauð enchilada-sósa"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín.",
          "ingredients": [
            "12 maístortillur",
            "400 g soðinn kjúklingur",
            "400 ml rauð enchilada-sósa",
            "150 g ostur",
            "1 laukur"
          ],
          "steps": [
            "Hitið tortillurnar stutt.",
            "Fyllið með kjúklingi og rúllið upp.",
            "Setjið í eldfast mót með sósu og osti.",
            "Bakið við 190 °C þar til allt er heitt í gegn."
          ]
        },
        "variants": [
          "Enchiladas verdes með grænni tomatillo-sósu."
        ],
        "serving": [
          "Berið fram með lauk og crema."
        ],
        "commonMistakes": [
          "Notið ekki þurrar tortillur sem springa."
        ]
      }
    }
  },
  "burrito": {
    "nn": {
      "summary": "Kveitetortilla rulla rundt kjøt, bønner eller anna fyll.",
      "body": {
        "overview": "Ein stor, mjuk tortilla omsluttar eit konsentrert fyll.",
        "history": "Burrito er knytt til Nord-Mexico og har fått mange former i USA.",
        "flavor": "Mjuk, fyldig og krydra.",
        "technique": "Varm tortillaen og brett sidene inn før rulling.",
        "essentials": [
          "4 store kveitetortillaer",
          "300 g kokte bønner",
          "300 g kjøtdeig"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30 min",
          "ingredients": [
            "4 store kveitetortillaer",
            "300 g kokte bønner",
            "300 g kjøtdeig",
            "1 lauk",
            "spisskummen",
            "salsa"
          ],
          "steps": [
            "Steik lauk og kjøtdeig til kjøtet er gjennomsteikt.",
            "Tilset krydder og bønner.",
            "Varm tortillaene.",
            "Fordel fyll og salsa og rull tett."
          ]
        },
        "variants": [
          "Mission-burrito inneheld ofte ris og fleire typar tilbehøyr."
        ],
        "serving": [
          "Server med salsa."
        ],
        "commonMistakes": [
          "Unngå for mykje vått fyll."
        ]
      }
    },
    "sv": {
      "summary": "Vetetortilla rullad kring kött, bönor eller annan fyllning.",
      "body": {
        "overview": "En stor, mjuk tortilla omsluter en koncentrerad fyllning.",
        "history": "Burrito förknippas med norra Mexiko och har fått många former i USA.",
        "flavor": "Mjuk, fyllig och kryddig.",
        "technique": "Värm tortillan och vik in sidorna innan du rullar ihop den.",
        "essentials": [
          "4 stora vetetortillor",
          "300 g kokta bönor",
          "300 g köttfärs"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30 min",
          "ingredients": [
            "4 stora vetetortillor",
            "300 g kokta bönor",
            "300 g köttfärs",
            "1 lök",
            "spiskummin",
            "salsa"
          ],
          "steps": [
            "Stek lök och köttfärs tills färsen är genomstekt.",
            "Tillsätt kryddor och bönor.",
            "Värm tortillorna.",
            "Fördela fyllning och salsa och rulla tätt."
          ]
        },
        "variants": [
          "Mission-burrito innehåller ofta ris och flera sorters tillbehör."
        ],
        "serving": [
          "Servera med salsa."
        ],
        "commonMistakes": [
          "Undvik för mycket blöt fyllning."
        ]
      }
    },
    "da": {
      "summary": "Hvedetortilla rullet om kød, bønner eller andet fyld.",
      "body": {
        "overview": "En stor, blød tortilla omslutter et koncentreret fyld.",
        "history": "Burrito forbindes med det nordlige Mexico og har fået mange former i USA.",
        "flavor": "Blød, fyldig og krydret.",
        "technique": "Varm tortillaen, og fold siderne ind før rulning.",
        "essentials": [
          "4 store hvedetortillaer",
          "300 g kogte bønner",
          "300 g hakket kød"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30 min",
          "ingredients": [
            "4 store hvedetortillaer",
            "300 g kogte bønner",
            "300 g hakket kød",
            "1 løg",
            "spidskommen",
            "salsa"
          ],
          "steps": [
            "Steg løg og hakket kød, til kødet er gennemstegt.",
            "Tilsæt krydderier og bønner.",
            "Varm tortillaerne.",
            "Fordel fyld og salsa, og rul tæt sammen."
          ]
        },
        "variants": [
          "Mission-burrito indeholder ofte ris og flere slags tilbehør."
        ],
        "serving": [
          "Servér med salsa."
        ],
        "commonMistakes": [
          "Undgå for meget vådt fyld."
        ]
      }
    },
    "fi": {
      "summary": "Vehnätortilla, joka kääritään lihan, papujen tai muun täytteen ympärille.",
      "body": {
        "overview": "Suuri, pehmeä tortilla ympäröi tiiviin täytteen.",
        "history": "Burrito yhdistetään Pohjois-Meksikoon, ja siitä on kehittynyt monia muunnelmia Yhdysvalloissa.",
        "flavor": "Pehmeä, täyteläinen ja mausteinen.",
        "technique": "Lämmitä tortilla ja taita sivut sisään ennen rullaamista.",
        "essentials": [
          "4 suurta vehnätortillaa",
          "300 g keitettyjä papuja",
          "300 g jauhelihaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30 min",
          "ingredients": [
            "4 suurta vehnätortillaa",
            "300 g keitettyjä papuja",
            "300 g jauhelihaa",
            "1 sipuli",
            "juustokuminaa",
            "salsaa"
          ],
          "steps": [
            "Paista sipuli ja jauheliha, kunnes liha on läpikypsää.",
            "Lisää mausteet ja pavut.",
            "Lämmitä tortillat.",
            "Jaa täyte ja salsa tortilloille ja rullaa tiiviiksi."
          ]
        },
        "variants": [
          "Mission-burritossa on usein riisiä ja useita lisukkeita."
        ],
        "serving": [
          "Tarjoa salsan kanssa."
        ],
        "commonMistakes": [
          "Vältä liian runsasta märkää täytettä."
        ]
      }
    },
    "is": {
      "summary": "Hveititortilla vafin utan um kjöt, baunir eða aðra fyllingu.",
      "body": {
        "overview": "Stór og mjúk tortilla umlykur þétta fyllingu.",
        "history": "Burrito tengist Norður-Mexíkó og hefur tekið á sig ýmsar myndir í Bandaríkjunum.",
        "flavor": "Mjúkt, bragðmikið og kryddað.",
        "technique": "Hitið tortilluna og brjótið hliðarnar inn áður en henni er rúllað upp.",
        "essentials": [
          "4 stórar hveititortillur",
          "300 g soðnar baunir",
          "300 g hakk"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30 mín.",
          "ingredients": [
            "4 stórar hveititortillur",
            "300 g soðnar baunir",
            "300 g hakk",
            "1 laukur",
            "kúmen (cumin)",
            "salsa"
          ],
          "steps": [
            "Steikið lauk og hakk þar til hakkið er gegnsteikt.",
            "Bætið kryddi og baunum við.",
            "Hitið tortillurnar.",
            "Dreifið fyllingu og salsa og rúllið þétt upp."
          ]
        },
        "variants": [
          "Mission-burrito inniheldur oft hrísgrjón og ýmiss konar meðlæti."
        ],
        "serving": [
          "Berið fram með salsa."
        ],
        "commonMistakes": [
          "Forðist of mikla blauta fyllingu."
        ]
      }
    }
  },
  "tamales": {
    "nn": {
      "summary": "Dampa pakkar av maisdeig med salt eller søtt fyll.",
      "body": {
        "overview": "Masa blir smurd på maisblad eller bananblad, fylt og dampa.",
        "history": "Tamales har førkolumbiske røter i Mesoamerika og er viktige i mange festtradisjonar.",
        "flavor": "Mjuk maisdeig med aromatisk fyll.",
        "technique": "Bruk masa harina berekna på tamales og damp til deigen slepper bladet.",
        "essentials": [
          "300 g masa harina",
          "250–350 ml kraft",
          "100 g mjukt feitt"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2 timar",
          "ingredients": [
            "300 g masa harina",
            "250–350 ml kraft",
            "100 g mjukt feitt",
            "1 ts bakepulver",
            "300 g kokt kylling",
            "salsa",
            "tørka maisblad"
          ],
          "steps": [
            "Bløytlegg maisblada i varmt vatn.",
            "Pisk feittet og bland med masa harina, bakepulver og kraft til ein mjuk deig.",
            "Smør deig på blada, legg på kylling og salsa og brett.",
            "Damp i omtrent 60–90 minutt til deigen er fast og slepper blada."
          ]
        },
        "variants": [
          "Tamales med mole, chili eller søtt fyll."
        ],
        "serving": [
          "Fjern bladet før servering."
        ],
        "commonMistakes": [
          "Ikkje lat dampgryta koke tørr."
        ]
      }
    },
    "sv": {
      "summary": "Ångkokta paket av majsdeg med salt eller söt fyllning.",
      "body": {
        "overview": "Masa breds på majsblad eller bananblad, fylls och ångkokas.",
        "history": "Tamales har förkolumbianska rötter i Mesoamerika och är viktiga i många festtraditioner.",
        "flavor": "Mjuk majsdeg med aromatisk fyllning.",
        "technique": "Använd masa harina avsett för tamales och ångkoka tills degen lossnar från bladet.",
        "essentials": [
          "300 g masa harina",
          "250–350 ml buljong",
          "100 g mjukt fett"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2 timmar",
          "ingredients": [
            "300 g masa harina",
            "250–350 ml buljong",
            "100 g mjukt fett",
            "1 tsk bakpulver",
            "300 g kokt kyckling",
            "salsa",
            "torkade majsblad"
          ],
          "steps": [
            "Blötlägg majsbladen i varmt vatten.",
            "Vispa fettet och blanda med masa harina, bakpulver och buljong till en mjuk deg.",
            "Bred deg på bladen, lägg på kyckling och salsa och vik ihop.",
            "Ångkoka i ungefär 60–90 minuter tills degen är fast och lossnar från bladen."
          ]
        },
        "variants": [
          "Tamales med mole, chili eller söt fyllning."
        ],
        "serving": [
          "Ta bort bladet före servering."
        ],
        "commonMistakes": [
          "Låt inte ångkokaren koka torr."
        ]
      }
    },
    "da": {
      "summary": "Dampede pakker af majsdej med salt eller sødt fyld.",
      "body": {
        "overview": "Masa smøres på majsblade eller bananblade, fyldes og dampes.",
        "history": "Tamales har præcolumbianske rødder i Mesoamerika og er vigtige i mange festtraditioner.",
        "flavor": "Blød majsdej med aromatisk fyld.",
        "technique": "Brug masa harina beregnet til tamales, og damp, til dejen slipper bladet.",
        "essentials": [
          "300 g masa harina",
          "250–350 ml fond",
          "100 g blødt fedt"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2 timer",
          "ingredients": [
            "300 g masa harina",
            "250–350 ml fond",
            "100 g blødt fedt",
            "1 tsk bagepulver",
            "300 g kogt kylling",
            "salsa",
            "tørrede majsblade"
          ],
          "steps": [
            "Læg majsbladene i blød i varmt vand.",
            "Pisk fedtet, og bland med masa harina, bagepulver og fond til en blød dej.",
            "Smør dej på bladene, læg kylling og salsa på, og fold sammen.",
            "Damp i omtrent 60–90 minutter, til dejen er fast og slipper bladene."
          ]
        },
        "variants": [
          "Tamales med mole, chili eller sødt fyld."
        ],
        "serving": [
          "Fjern bladet før servering."
        ],
        "commonMistakes": [
          "Lad ikke dampgryden koge tør."
        ]
      }
    },
    "fi": {
      "summary": "Höyrytettyjä maissitaikinakääröjä, joissa on suolainen tai makea täyte.",
      "body": {
        "overview": "Masa levitetään maissin suojuslehdelle tai banaaninlehdelle, täytetään ja höyrytetään.",
        "history": "Tamaleilla on esikolumbiaaniset juuret Mesoamerikassa, ja ne ovat tärkeitä monissa juhlaperinteissä.",
        "flavor": "Pehmeä maissitaikina ja aromaattinen täyte.",
        "technique": "Käytä tamaleille tarkoitettua masa harinaa ja höyrytä, kunnes taikina irtoaa lehdestä.",
        "essentials": [
          "300 g masa harinaa",
          "250–350 ml lientä",
          "100 g pehmeää rasvaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2 tuntia",
          "ingredients": [
            "300 g masa harinaa",
            "250–350 ml lientä",
            "100 g pehmeää rasvaa",
            "1 tl leivinjauhetta",
            "300 g kypsää kanaa",
            "salsaa",
            "kuivattuja maissin suojuslehtiä"
          ],
          "steps": [
            "Liota maissin suojuslehtiä lämpimässä vedessä.",
            "Vatkaa rasva ja sekoita joukkoon masa harina, leivinjauhe ja liemi pehmeäksi taikinaksi.",
            "Levitä taikinaa lehdille, lisää kana ja salsa ja taita kääröt.",
            "Höyrytä noin 60–90 minuuttia, kunnes taikina on kiinteää ja irtoaa lehdistä."
          ]
        },
        "variants": [
          "Tamaleja molekastikkeella, chilillä tai makealla täytteellä."
        ],
        "serving": [
          "Poista lehti ennen tarjoilua."
        ],
        "commonMistakes": [
          "Älä anna höyrytyskattilan kiehua kuivaksi."
        ]
      }
    },
    "is": {
      "summary": "Gufusoðnir maísdeigbögglar með saltri eða sætri fyllingu.",
      "body": {
        "overview": "Masa er smurt á maíshýði eða bananalauf, fyllt og gufusoðið.",
        "history": "Tamales eiga rætur í Mesóameríku fyrir komu Kólumbusar og eru mikilvægir í mörgum hátíðarhefðum.",
        "flavor": "Mjúkt maísdeig með ilmandi fyllingu.",
        "technique": "Notið masa harina ætlað fyrir tamales og gufusjóðið þar til deigið losnar frá hýðinu.",
        "essentials": [
          "300 g masa harina",
          "250–350 ml soð",
          "100 g mjúk fita"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2 klst.",
          "ingredients": [
            "300 g masa harina",
            "250–350 ml soð",
            "100 g mjúk fita",
            "1 tsk lyftiduft",
            "300 g soðinn kjúklingur",
            "salsa",
            "þurrkuð maíshýði"
          ],
          "steps": [
            "Leggið maíshýðin í bleyti í heitu vatni.",
            "Þeytið fituna og blandið masa harina, lyftidufti og soði saman við í mjúkt deig.",
            "Smyrjið deigi á hýðin, setjið kjúkling og salsa á og brjótið saman.",
            "Gufusjóðið í um 60–90 mínútur þar til deigið er stíft og losnar frá hýðunum."
          ]
        },
        "variants": [
          "Tamales með mole, chili eða sætri fyllingu."
        ],
        "serving": [
          "Fjarlægið hýðið fyrir framreiðslu."
        ],
        "commonMistakes": [
          "Látið gufusuðupottinn ekki sjóða þurran."
        ]
      }
    }
  },
  "chilaquiles": {
    "nn": {
      "summary": "Maistortillachips vende i raud eller grøn saus.",
      "body": {
        "overview": "Sprø tortillabitar blir delvis mjukna i varm salsa.",
        "history": "Chilaquiles er ein kjend meksikansk frukostrett.",
        "flavor": "Sprøtt og mjukt, syrleg og krydra.",
        "technique": "Vend chipsen inn rett før servering for å bevare noko av sprøleiken.",
        "essentials": [
          "200 g tortillachips",
          "400 ml salsa roja eller verde",
          "4 egg"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 20 min",
          "ingredients": [
            "200 g tortillachips",
            "400 ml salsa roja eller verde",
            "4 egg",
            "100 g queso fresco",
            "crema",
            "lauk"
          ],
          "steps": [
            "Varm salsaen i ei panne.",
            "Steik egga separat.",
            "Vend chipsen i den varme sausen.",
            "Topp med egg, ost, crema og lauk."
          ]
        },
        "variants": [
          "Raude og grøne variantar med egg eller kylling."
        ],
        "serving": [
          "Server straks."
        ],
        "commonMistakes": [
          "Ikkje lat chipsen koke lenge dersom du ønskjer sprø tekstur."
        ]
      }
    },
    "sv": {
      "summary": "Majstortillachips vända i röd eller grön sås.",
      "body": {
        "overview": "Krispiga tortillabitar mjuknar delvis i varm salsa.",
        "history": "Chilaquiles är en välkänd mexikansk frukosträtt.",
        "flavor": "Krispigt och mjukt, syrligt och kryddigt.",
        "technique": "Vänd ner chipsen precis före servering för att bevara en del av krispigheten.",
        "essentials": [
          "200 g tortillachips",
          "400 ml salsa roja eller verde",
          "4 ägg"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 20 min",
          "ingredients": [
            "200 g tortillachips",
            "400 ml salsa roja eller verde",
            "4 ägg",
            "100 g queso fresco",
            "crema",
            "lök"
          ],
          "steps": [
            "Värm salsan i en panna.",
            "Stek äggen separat.",
            "Vänd ner chipsen i den varma såsen.",
            "Toppa med ägg, ost, crema och lök."
          ]
        },
        "variants": [
          "Röda och gröna varianter med ägg eller kyckling."
        ],
        "serving": [
          "Servera genast."
        ],
        "commonMistakes": [
          "Låt inte chipsen koka länge om du vill ha en krispig konsistens."
        ]
      }
    },
    "da": {
      "summary": "Majstortillachips vendt i rød eller grøn sauce.",
      "body": {
        "overview": "Sprøde tortillastykker blødgøres delvist i varm salsa.",
        "history": "Chilaquiles er en kendt mexicansk morgenmadsret.",
        "flavor": "Sprødt og blødt, syrligt og krydret.",
        "technique": "Vend chipsene i lige før servering for at bevare noget af sprødheden.",
        "essentials": [
          "200 g tortillachips",
          "400 ml salsa roja eller verde",
          "4 æg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 20 min",
          "ingredients": [
            "200 g tortillachips",
            "400 ml salsa roja eller verde",
            "4 æg",
            "100 g queso fresco",
            "crema",
            "løg"
          ],
          "steps": [
            "Varm salsaen på en pande.",
            "Steg æggene separat.",
            "Vend chipsene i den varme sauce.",
            "Top med æg, ost, crema og løg."
          ]
        },
        "variants": [
          "Røde og grønne varianter med æg eller kylling."
        ],
        "serving": [
          "Servér straks."
        ],
        "commonMistakes": [
          "Lad ikke chipsene koge længe, hvis du ønsker en sprød konsistens."
        ]
      }
    },
    "fi": {
      "summary": "Maissitortillasipsejä punaisessa tai vihreässä kastikkeessa.",
      "body": {
        "overview": "Rapeat tortillapalat pehmenevät osittain kuumassa salsassa.",
        "history": "Chilaquiles on tunnettu meksikolainen aamiaisruoka.",
        "flavor": "Rapea ja pehmeä, hapan ja mausteinen.",
        "technique": "Kääntele sipsit joukkoon juuri ennen tarjoilua, jotta ne säilyttävät osan rapeudestaan.",
        "essentials": [
          "200 g tortillasipsejä",
          "400 ml salsa rojaa tai verdeä",
          "4 kananmunaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 20 min",
          "ingredients": [
            "200 g tortillasipsejä",
            "400 ml salsa rojaa tai verdeä",
            "4 kananmunaa",
            "100 g queso frescoa",
            "cremaa",
            "sipulia"
          ],
          "steps": [
            "Kuumenna salsa pannulla.",
            "Paista kananmunat erikseen.",
            "Kääntele sipsit kuumaan kastikkeeseen.",
            "Viimeistele kananmunilla, juustolla, cremalla ja sipulilla."
          ]
        },
        "variants": [
          "Punaisia ja vihreitä muunnelmia kananmunalla tai kanalla."
        ],
        "serving": [
          "Tarjoa heti."
        ],
        "commonMistakes": [
          "Älä keitä sipsejä pitkään, jos haluat säilyttää rapean rakenteen."
        ]
      }
    },
    "is": {
      "summary": "Maístortilluflögur blandaðar við rauða eða græna sósu.",
      "body": {
        "overview": "Stökkir tortillubitar mýkjast að hluta í heitu salsa.",
        "history": "Chilaquiles er þekktur mexíkóskur morgunverðarréttur.",
        "flavor": "Stökkt og mjúkt, súrt og kryddað.",
        "technique": "Blandið flögunum saman við rétt fyrir framreiðslu svo þær haldi hluta af stökkri áferðinni.",
        "essentials": [
          "200 g tortilluflögur",
          "400 ml salsa roja eða verde",
          "4 egg"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 20 mín.",
          "ingredients": [
            "200 g tortilluflögur",
            "400 ml salsa roja eða verde",
            "4 egg",
            "100 g queso fresco",
            "crema",
            "laukur"
          ],
          "steps": [
            "Hitið salsa á pönnu.",
            "Steikið eggin sér.",
            "Blandið flögunum saman við heitu sósuna.",
            "Setjið egg, ost, crema og lauk ofan á."
          ]
        },
        "variants": [
          "Rauð og græn afbrigði með eggi eða kjúklingi."
        ],
        "serving": [
          "Berið fram strax."
        ],
        "commonMistakes": [
          "Sjóðið flögurnar ekki lengi ef þið viljið stökka áferð."
        ]
      }
    }
  },
  "mole-poblano": {
    "nn": {
      "summary": "Meksikansk saus med tørka chili, frø, krydder og ofte sjokolade.",
      "body": {
        "overview": "Ei rekkje rista ingrediensar blir malne og kokte saman til ein kompleks saus.",
        "history": "Mole poblano er særleg knytt til Puebla, og opphavsforteljingane varierer.",
        "flavor": "Djup, krydra, lett bitter og søtleg.",
        "technique": "Rist chiliane varsamt og lat sausen småkoke.",
        "essentials": [
          "4 tørka anchochiliar",
          "2 tørka pasillachiliar",
          "30 g sesamfrø"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 75 min",
          "ingredients": [
            "4 tørka anchochiliar",
            "2 tørka pasillachiliar",
            "30 g sesamfrø",
            "40 g mandlar",
            "1 lauk",
            "2 kvitlauksfedd",
            "1 tomat",
            "400 ml kraft",
            "20 g mørk sjokolade",
            "kanel",
            "600 g kokt kylling"
          ],
          "steps": [
            "Fjern stilkar og frø frå chiliane, rist kort og bløytlegg.",
            "Rist frø og mandlar og steik lauk, kvitlauk og tomat.",
            "Miks med chili, kraft og krydder til ein glatt saus.",
            "Småkok sausen, rør inn sjokolade og varm kyllingen i han."
          ]
        },
        "variants": [
          "Oppskrifta er ein forenkla heimevariant av ein omfattande sausetradisjon."
        ],
        "serving": [
          "Server med ris og sesamfrø."
        ],
        "commonMistakes": [
          "Ikkje brenn chiliane eller lat sjokoladen dominere."
        ]
      }
    },
    "sv": {
      "summary": "Mexikansk sås med torkad chili, frön, kryddor och ofta choklad.",
      "body": {
        "overview": "En rad rostade ingredienser mals och kokas samman till en komplex sås.",
        "history": "Mole poblano förknippas särskilt med Puebla, och ursprungsberättelserna varierar.",
        "flavor": "Djup, kryddig, lätt bitter och sötaktig.",
        "technique": "Rosta chilin försiktigt och låt såsen sjuda.",
        "essentials": [
          "4 torkade anchochilifrukter",
          "2 torkade pasillachilifrukter",
          "30 g sesamfrön"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 75 min",
          "ingredients": [
            "4 torkade anchochilifrukter",
            "2 torkade pasillachilifrukter",
            "30 g sesamfrön",
            "40 g mandlar",
            "1 lök",
            "2 vitlöksklyftor",
            "1 tomat",
            "400 ml buljong",
            "20 g mörk choklad",
            "kanel",
            "600 g kokt kyckling"
          ],
          "steps": [
            "Ta bort stjälkar och frön från chilin, rosta kort och blötlägg.",
            "Rosta frön och mandlar och stek lök, vitlök och tomat.",
            "Mixa med chili, buljong och kryddor till en slät sås.",
            "Låt såsen sjuda, rör ner choklad och värm kycklingen i den."
          ]
        },
        "variants": [
          "Receptet är en förenklad hemmavariant av en omfattande såstradition."
        ],
        "serving": [
          "Servera med ris och sesamfrön."
        ],
        "commonMistakes": [
          "Bränn inte chilin och låt inte chokladen dominera."
        ]
      }
    },
    "da": {
      "summary": "Mexicansk sauce med tørret chili, frø, krydderier og ofte chokolade.",
      "body": {
        "overview": "En række ristede ingredienser males og koges sammen til en kompleks sauce.",
        "history": "Mole poblano forbindes især med Puebla, og oprindelsesfortællingerne varierer.",
        "flavor": "Dyb, krydret, let bitter og sødlig.",
        "technique": "Rist chilierne forsigtigt, og lad saucen simre.",
        "essentials": [
          "4 tørrede anchochilier",
          "2 tørrede pasillachilier",
          "30 g sesamfrø"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 75 min",
          "ingredients": [
            "4 tørrede anchochilier",
            "2 tørrede pasillachilier",
            "30 g sesamfrø",
            "40 g mandler",
            "1 løg",
            "2 fed hvidløg",
            "1 tomat",
            "400 ml fond",
            "20 g mørk chokolade",
            "kanel",
            "600 g kogt kylling"
          ],
          "steps": [
            "Fjern stilke og frø fra chilierne, rist kort, og læg dem i blød.",
            "Rist frø og mandler, og steg løg, hvidløg og tomat.",
            "Blend med chili, fond og krydderier til en glat sauce.",
            "Lad saucen simre, rør chokolade i, og varm kyllingen i den."
          ]
        },
        "variants": [
          "Opskriften er en forenklet hjemmevariant af en omfattende saucetradition."
        ],
        "serving": [
          "Servér med ris og sesamfrø."
        ],
        "commonMistakes": [
          "Brænd ikke chilierne, og lad ikke chokoladen dominere."
        ]
      }
    },
    "fi": {
      "summary": "Meksikolainen kastike, jossa on kuivattua chiliä, siemeniä, mausteita ja usein suklaata.",
      "body": {
        "overview": "Useita paahdettuja aineksia jauhetaan ja keitetään yhteen moniulotteiseksi kastikkeeksi.",
        "history": "Mole poblano yhdistetään erityisesti Pueblaan, ja sen alkuperästä kerrotaan erilaisia tarinoita.",
        "flavor": "Syvä, mausteinen, hieman karvas ja makeahko.",
        "technique": "Paahda chilit varovasti ja anna kastikkeen hautua.",
        "essentials": [
          "4 kuivattua anchochiliä",
          "2 kuivattua pasillachiliä",
          "30 g seesaminsiemeniä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 75 min",
          "ingredients": [
            "4 kuivattua anchochiliä",
            "2 kuivattua pasillachiliä",
            "30 g seesaminsiemeniä",
            "40 g manteleita",
            "1 sipuli",
            "2 valkosipulinkynttä",
            "1 tomaatti",
            "400 ml lientä",
            "20 g tummaa suklaata",
            "kanelia",
            "600 g kypsää kanaa"
          ],
          "steps": [
            "Poista chileistä kannat ja siemenet, paahda hetki ja liota.",
            "Paahda siemenet ja mantelit ja paista sipuli, valkosipuli ja tomaatti.",
            "Soseuta chilien, liemen ja mausteiden kanssa tasaiseksi kastikkeeksi.",
            "Hauduta kastike, sekoita suklaa joukkoon ja kuumenna kana kastikkeessa."
          ]
        },
        "variants": [
          "Resepti on yksinkertaistettu kotiversio laajasta kastikeperinteestä."
        ],
        "serving": [
          "Tarjoa riisin ja seesaminsiementen kanssa."
        ],
        "commonMistakes": [
          "Älä polta chilejä äläkä anna suklaan maun hallita."
        ]
      }
    },
    "is": {
      "summary": "Mexíkósk sósa með þurrkuðu chili, fræjum, kryddi og oft súkkulaði.",
      "body": {
        "overview": "Ýmis ristuð hráefni eru möluð og soðin saman í margbrotna sósu.",
        "history": "Mole poblano tengist einkum Puebla og frásagnir af uppruna hennar eru mismunandi.",
        "flavor": "Djúpt bragð, kryddað, örlítið beiskt og sætlegt.",
        "technique": "Ristið chili-piparinn varlega og látið sósuna malla.",
        "essentials": [
          "4 þurrkaðir ancho-chili-piprar",
          "2 þurrkaðir pasilla-chili-piprar",
          "30 g sesamfræ"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 75 mín.",
          "ingredients": [
            "4 þurrkaðir ancho-chili-piprar",
            "2 þurrkaðir pasilla-chili-piprar",
            "30 g sesamfræ",
            "40 g möndlur",
            "1 laukur",
            "2 hvítlauksrif",
            "1 tómatur",
            "400 ml soð",
            "20 g dökkt súkkulaði",
            "kanill",
            "600 g soðinn kjúklingur"
          ],
          "steps": [
            "Fjarlægið stilka og fræ úr chili-piprunum, ristið stutt og leggið í bleyti.",
            "Ristið fræ og möndlur og steikið lauk, hvítlauk og tómat.",
            "Maukið með chili, soði og kryddi í slétta sósu.",
            "Látið sósuna malla, hrærið súkkulaðinu saman við og hitið kjúklinginn í sósunni."
          ]
        },
        "variants": [
          "Uppskriftin er einfölduð heimaútgáfa af víðfeðmri sósuhefð."
        ],
        "serving": [
          "Berið fram með hrísgrjónum og sesamfræjum."
        ],
        "commonMistakes": [
          "Brennið ekki chili-piparinn og látið súkkulaðið ekki yfirgnæfa bragðið."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
