import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave17 = {
  "ratatouille": {
    "nn": {
      "summary": "Fransk grønsaksgryte med aubergine, squash, paprika og tomat.",
      "body": {
        "overview": "Grønsakene blir steikte og blanda i ein aromatisk tomatbase.",
        "history": "Ratatouille er knytt til det sørfranske kjøkkenet, særleg Nice og Provence.",
        "flavor": "Fruktig, mild og urtefrisk.",
        "technique": "Steik grønsakene i omgangar for å bevare teksturen.",
        "essentials": [
          "1 aubergine",
          "2 squash",
          "2 paprika"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 50 min",
          "ingredients": [
            "1 aubergine",
            "2 squash",
            "2 paprika",
            "400 g tomatar",
            "1 lauk",
            "3 kvitlauksfedd",
            "olivenolje",
            "basilikum"
          ],
          "steps": [
            "Skjer grønsakene i bitar.",
            "Brun aubergine, squash og paprika separat.",
            "Fres lauk og kvitlauk og tilset tomat.",
            "Vend grønsakene saman og lat småkoke til møre, og smak til med basilikum."
          ]
        },
        "variants": [
          "Kan serverast rustikt i bitar eller i omnsbakte variantar."
        ],
        "serving": [
          "Server som hovudrett med brød eller som tilbehøyr."
        ],
        "commonMistakes": [
          "Ikkje kok alle grønsakene til mos."
        ]
      }
    },
    "sv": {
      "summary": "Fransk grönsaksgryta med aubergine, zucchini, paprika och tomat.",
      "body": {
        "overview": "Grönsakerna steks och blandas i en aromatisk tomatbas.",
        "history": "Ratatouille förknippas med det sydfranska köket, särskilt Nice och Provence.",
        "flavor": "Fruktig, mild och örtfrisk.",
        "technique": "Stek grönsakerna i omgångar för att bevara konsistensen.",
        "essentials": [
          "1 aubergine",
          "2 zucchini",
          "2 paprikor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 50 min",
          "ingredients": [
            "1 aubergine",
            "2 zucchini",
            "2 paprikor",
            "400 g tomater",
            "1 lök",
            "3 vitlöksklyftor",
            "olivolja",
            "basilika"
          ],
          "steps": [
            "Skär grönsakerna i bitar.",
            "Bryn aubergine, zucchini och paprika separat.",
            "Fräs lök och vitlök och tillsätt tomat.",
            "Blanda grönsakerna och låt sjuda tills de är mjuka, smaka av med basilika."
          ]
        },
        "variants": [
          "Kan serveras rustikt i bitar eller i ugnsbakade varianter."
        ],
        "serving": [
          "Servera som huvudrätt med bröd eller som tillbehör."
        ],
        "commonMistakes": [
          "Koka inte alla grönsaker till mos."
        ]
      }
    },
    "da": {
      "summary": "Fransk grøntsagsgryde med aubergine, squash, peberfrugt og tomat.",
      "body": {
        "overview": "Grøntsagerne steges og blandes i en aromatisk tomatbase.",
        "history": "Ratatouille forbindes med det sydfranske køkken, især Nice og Provence.",
        "flavor": "Frugtig, mild og urtefrisk.",
        "technique": "Steg grøntsagerne ad flere omgange for at bevare konsistensen.",
        "essentials": [
          "1 aubergine",
          "2 squash",
          "2 peberfrugter"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 50 min",
          "ingredients": [
            "1 aubergine",
            "2 squash",
            "2 peberfrugter",
            "400 g tomater",
            "1 løg",
            "3 fed hvidløg",
            "olivenolie",
            "basilikum"
          ],
          "steps": [
            "Skær grøntsagerne i stykker.",
            "Brun aubergine, squash og peberfrugt hver for sig.",
            "Svits løg og hvidløg, og tilsæt tomat.",
            "Vend grøntsagerne sammen, og lad simre, til de er møre, og smag til med basilikum."
          ]
        },
        "variants": [
          "Kan serveres rustikt i stykker eller i ovnbagte varianter."
        ],
        "serving": [
          "Servér som hovedret med brød eller som tilbehør."
        ],
        "commonMistakes": [
          "Kog ikke alle grøntsagerne til mos."
        ]
      }
    },
    "fi": {
      "summary": "Ranskalainen kasvispata, jossa on munakoisoa, kesäkurpitsaa, paprikaa ja tomaattia.",
      "body": {
        "overview": "Kasvikset paistetaan ja sekoitetaan aromaattiseen tomaattipohjaan.",
        "history": "Ratatouille yhdistetään Etelä-Ranskan keittiöön, erityisesti Nizzaan ja Provenceen.",
        "flavor": "Hedelmäinen, mieto ja yrttisen raikas.",
        "technique": "Paista kasvikset erissä, jotta niiden rakenne säilyy.",
        "essentials": [
          "1 munakoiso",
          "2 kesäkurpitsaa",
          "2 paprikaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 50 min",
          "ingredients": [
            "1 munakoiso",
            "2 kesäkurpitsaa",
            "2 paprikaa",
            "400 g tomaatteja",
            "1 sipuli",
            "3 valkosipulinkynttä",
            "oliiviöljyä",
            "basilikaa"
          ],
          "steps": [
            "Leikkaa kasvikset paloiksi.",
            "Ruskista munakoiso, kesäkurpitsa ja paprika erikseen.",
            "Kuullota sipuli ja valkosipuli ja lisää tomaatti.",
            "Sekoita kasvikset yhteen, hauduta pehmeiksi ja mausta basilikalla."
          ]
        },
        "variants": [
          "Voidaan tarjota rouheina paloina tai uunissa kypsennettyinä muunnelmina."
        ],
        "serving": [
          "Tarjoa pääruokana leivän kanssa tai lisukkeena."
        ],
        "commonMistakes": [
          "Älä keitä kaikkia kasviksia soseeksi."
        ]
      }
    },
    "is": {
      "summary": "Franskur grænmetispottréttur með eggaldini, kúrbít, papriku og tómötum.",
      "body": {
        "overview": "Grænmetið er steikt og blandað saman við ilmandi tómatgrunn.",
        "history": "Ratatouille tengist suðurfranskri matargerð, einkum Nice og Provence.",
        "flavor": "Ávaxtakennt, milt og með fersku kryddjurtabragði.",
        "technique": "Steikið grænmetið í skömmtum til að varðveita áferðina.",
        "essentials": [
          "1 eggaldin",
          "2 kúrbítar",
          "2 paprikur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 50 mín.",
          "ingredients": [
            "1 eggaldin",
            "2 kúrbítar",
            "2 paprikur",
            "400 g tómatar",
            "1 laukur",
            "3 hvítlauksrif",
            "ólífuolía",
            "basilíka"
          ],
          "steps": [
            "Skerið grænmetið í bita.",
            "Brúnið eggaldin, kúrbít og papriku hvert fyrir sig.",
            "Steikið lauk og hvítlauk og bætið tómötum við.",
            "Blandið grænmetinu saman, látið malla þar til það er mjúkt og smakkið til með basilíku."
          ]
        },
        "variants": [
          "Má bera fram í grófum bitum eða í ofnbökuðum afbrigðum."
        ],
        "serving": [
          "Berið fram sem aðalrétt með brauði eða sem meðlæti."
        ],
        "commonMistakes": [
          "Sjóðið grænmetið ekki allt í mauk."
        ]
      }
    }
  },
  "bouillabaisse": {
    "nn": {
      "summary": "Provençalsk fiskesuppe med aromatisk kraft, safran og ulike fiskeslag.",
      "body": {
        "overview": "Fisk trekkjer i ei kraft med fennikel, tomat og krydder.",
        "history": "Bouillabaisse er særleg knytt til fiskartradisjonen i Marseille.",
        "flavor": "Maritim, fyldig og aromatisk.",
        "technique": "Bygg opp krafta før fisken blir tilsett, slik at fiskestykka ikkje blir overkokte.",
        "essentials": [
          "700 g kvit fisk",
          "1 l fiskekraft",
          "1 fennikel"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "700 g kvit fisk",
            "1 l fiskekraft",
            "1 fennikel",
            "1 lauk",
            "400 g tomatar",
            "kvitlauk",
            "safran",
            "olivenolje"
          ],
          "steps": [
            "Fres fennikel, lauk og kvitlauk i olje.",
            "Tilset tomat, safran og kraft og lat småkoke.",
            "Skjer fisken i store stykke og trekk han varsamt i krafta til gjennomkokt.",
            "Smak til og server med brød."
          ]
        },
        "variants": [
          "Tradisjonelle Marseille-variantar brukar fleire lokale fiskeslag. Dette er ein forenkla heimevariant."
        ],
        "serving": [
          "Server med rista brød og rouille."
        ],
        "commonMistakes": [
          "Ikkje lat fisken koke lenge i ferdig kraft."
        ]
      }
    },
    "sv": {
      "summary": "Provensalsk fisksoppa med aromatisk buljong, saffran och olika fiskarter.",
      "body": {
        "overview": "Fisken får sjuda i en buljong med fänkål, tomat och kryddor.",
        "history": "Bouillabaisse förknippas särskilt med Marseilles fisketradition.",
        "flavor": "Havssmak, fyllig och aromatisk.",
        "technique": "Bygg upp buljongens smak innan fisken tillsätts så att fiskbitarna inte kokas för länge.",
        "essentials": [
          "700 g vit fisk",
          "1 l fiskbuljong",
          "1 fänkål"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "700 g vit fisk",
            "1 l fiskbuljong",
            "1 fänkål",
            "1 lök",
            "400 g tomater",
            "vitlök",
            "saffran",
            "olivolja"
          ],
          "steps": [
            "Fräs fänkål, lök och vitlök i olja.",
            "Tillsätt tomat, saffran och buljong och låt sjuda.",
            "Skär fisken i stora bitar och låt den sjuda försiktigt i buljongen tills den är genomkokt.",
            "Smaka av och servera med bröd."
          ]
        },
        "variants": [
          "Traditionella Marseillevarianter använder flera lokala fiskarter. Detta är en förenklad hemmavariant."
        ],
        "serving": [
          "Servera med rostat bröd och rouille."
        ],
        "commonMistakes": [
          "Låt inte fisken koka länge i den färdiga buljongen."
        ]
      }
    },
    "da": {
      "summary": "Provencalsk fiskesuppe med aromatisk fond, safran og forskellige fiskearter.",
      "body": {
        "overview": "Fisk simrer i en fond med fennikel, tomat og krydderier.",
        "history": "Bouillabaisse er især knyttet til Marseilles fiskertradition.",
        "flavor": "Smag af hav, fyldig og aromatisk.",
        "technique": "Byg smagen i fonden op, før fisken tilsættes, så fiskestykkerne ikke koges for længe.",
        "essentials": [
          "700 g hvid fisk",
          "1 l fiskefond",
          "1 fennikel"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "700 g hvid fisk",
            "1 l fiskefond",
            "1 fennikel",
            "1 løg",
            "400 g tomater",
            "hvidløg",
            "safran",
            "olivenolie"
          ],
          "steps": [
            "Svits fennikel, løg og hvidløg i olie.",
            "Tilsæt tomat, safran og fond, og lad simre.",
            "Skær fisken i store stykker, og lad den simre forsigtigt i fonden, til den er gennemkogt.",
            "Smag til, og servér med brød."
          ]
        },
        "variants": [
          "Traditionelle Marseille-varianter bruger flere lokale fiskearter. Dette er en forenklet hjemmevariant."
        ],
        "serving": [
          "Servér med ristet brød og rouille."
        ],
        "commonMistakes": [
          "Lad ikke fisken koge længe i den færdige fond."
        ]
      }
    },
    "fi": {
      "summary": "Provencelainen kalakeitto, jossa on aromaattista lientä, sahramia ja erilaisia kalalajeja.",
      "body": {
        "overview": "Kala haudutetaan liemessä, jossa on fenkolia, tomaattia ja mausteita.",
        "history": "Bouillabaisse liittyy erityisesti Marseillen kalastajaperinteeseen.",
        "flavor": "Merellinen, täyteläinen ja aromaattinen.",
        "technique": "Valmista maukas liemi ennen kalan lisäämistä, jotta kalapalat eivät kypsy liikaa.",
        "essentials": [
          "700 g vaaleaa kalaa",
          "1 l kalalientä",
          "1 fenkoli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "700 g vaaleaa kalaa",
            "1 l kalalientä",
            "1 fenkoli",
            "1 sipuli",
            "400 g tomaatteja",
            "valkosipulia",
            "sahramia",
            "oliiviöljyä"
          ],
          "steps": [
            "Kuullota fenkoli, sipuli ja valkosipuli öljyssä.",
            "Lisää tomaatti, sahrami ja liemi ja hauduta.",
            "Leikkaa kala suuriksi paloiksi ja hauduta varovasti liemessä läpikypsäksi.",
            "Mausta ja tarjoa leivän kanssa."
          ]
        },
        "variants": [
          "Perinteisissä Marseillen muunnelmissa käytetään useita paikallisia kalalajeja. Tämä on yksinkertaistettu kotiversio."
        ],
        "serving": [
          "Tarjoa paahdetun leivän ja rouillen kanssa."
        ],
        "commonMistakes": [
          "Älä keitä kalaa pitkään valmiissa liemessä."
        ]
      }
    },
    "is": {
      "summary": "Provencensk fiskisúpa með ilmandi soði, saffrani og ýmsum fisktegundum.",
      "body": {
        "overview": "Fiskur er látinn malla í soði með fenníku, tómötum og kryddi.",
        "history": "Bouillabaisse tengist einkum fiskveiðihefð Marseille.",
        "flavor": "Sjávarbragð, kraftmikið og ilmandi.",
        "technique": "Byggið upp bragð soðsins áður en fiskinum er bætt við svo fiskbitarnir ofsoðni ekki.",
        "essentials": [
          "700 g hvítur fiskur",
          "1 l fisksoð",
          "1 fenníka"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "700 g hvítur fiskur",
            "1 l fisksoð",
            "1 fenníka",
            "1 laukur",
            "400 g tómatar",
            "hvítlaukur",
            "saffran",
            "ólífuolía"
          ],
          "steps": [
            "Steikið fenníku, lauk og hvítlauk í olíu.",
            "Bætið tómötum, saffrani og soði við og látið malla.",
            "Skerið fiskinn í stóra bita og látið malla varlega í soðinu þar til hann er gegnsoðinn.",
            "Smakkið til og berið fram með brauði."
          ]
        },
        "variants": [
          "Hefðbundin Marseille-afbrigði nota nokkrar staðbundnar fisktegundir. Þetta er einfölduð heimaútgáfa."
        ],
        "serving": [
          "Berið fram með ristuðu brauði og rouille."
        ],
        "commonMistakes": [
          "Látið fiskinn ekki sjóða lengi í tilbúnu soðinu."
        ]
      }
    }
  },
  "quiche-lorraine": {
    "nn": {
      "summary": "Fransk pai med bacon og fyll av egg og fløyte.",
      "body": {
        "overview": "Ein mørdeigsbotn blir fylt med eggeblanding og steikt til fyllet stivnar.",
        "history": "Quiche lorraine har røter i Lorraine i det nordaustlege Frankrike.",
        "flavor": "Sprø botn, kremete fyll og salt bacon.",
        "technique": "Førsteik botnen før fyllet blir helt i.",
        "essentials": [
          "1 paideig til 24 cm form",
          "150 g bacon",
          "4 egg"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "1 paideig til 24 cm form",
            "150 g bacon",
            "4 egg",
            "250 ml fløyte",
            "100 ml mjølk",
            "muskat"
          ],
          "steps": [
            "Kle forma med paideig, prikk botnen og førsteik ved 190 °C.",
            "Steik baconet og lat det renne av.",
            "Visp egg, fløyte, mjølk og muskat saman.",
            "Fordel bacon i botnen, hell over eggeblandinga og steik ved 175 °C til fyllet har stivna."
          ]
        },
        "variants": [
          "Mange nyare variantar tilset ost. Den klassiske Lorraine-varianten treng ikkje ost."
        ],
        "serving": [
          "Server lun med grøn salat."
        ],
        "commonMistakes": [
          "Ikkje hell fyllet i ein uførsteikt botn dersom du ønskjer ein sprø botn."
        ]
      }
    },
    "sv": {
      "summary": "Fransk paj med bacon och fyllning av ägg och grädde.",
      "body": {
        "overview": "Ett mördegsskal fylls med äggstanning och gräddas tills fyllningen stelnar.",
        "history": "Quiche lorraine har rötter i Lorraine i nordöstra Frankrike.",
        "flavor": "Krispigt pajskal, krämig fyllning och salt bacon.",
        "technique": "Förgrädda pajskalet innan fyllningen hälls i.",
        "essentials": [
          "1 pajdeg till en form på 24 cm",
          "150 g bacon",
          "4 ägg"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "1 pajdeg till en form på 24 cm",
            "150 g bacon",
            "4 ägg",
            "250 ml grädde",
            "100 ml mjölk",
            "muskot"
          ],
          "steps": [
            "Klä formen med pajdeg, nagga botten och förgrädda vid 190 °C.",
            "Stek baconet och låt rinna av.",
            "Vispa ihop ägg, grädde, mjölk och muskot.",
            "Fördela bacon i pajskalet, häll över äggstanningen och grädda vid 175 °C tills fyllningen stelnat."
          ]
        },
        "variants": [
          "Många nyare varianter tillsätter ost. Den klassiska Lorrainevarianten behöver inte ost."
        ],
        "serving": [
          "Servera ljummen med grönsallad."
        ],
        "commonMistakes": [
          "Häll inte fyllningen i ett oförgräddat pajskal om du vill ha en krispig botten."
        ]
      }
    },
    "da": {
      "summary": "Fransk tærte med bacon og fyld af æg og fløde.",
      "body": {
        "overview": "En mørdejsbund fyldes med æggemasse og bages, til fyldet har sat sig.",
        "history": "Quiche lorraine har rødder i Lorraine i det nordøstlige Frankrig.",
        "flavor": "Sprød bund, cremet fyld og salt bacon.",
        "technique": "Forbag bunden, før fyldet hældes i.",
        "essentials": [
          "1 tærtedej til en form på 24 cm",
          "150 g bacon",
          "4 æg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "1 tærtedej til en form på 24 cm",
            "150 g bacon",
            "4 æg",
            "250 ml fløde",
            "100 ml mælk",
            "muskatnød"
          ],
          "steps": [
            "Beklæd formen med tærtedej, prik bunden, og forbag ved 190 °C.",
            "Steg baconet, og lad det dryppe af.",
            "Pisk æg, fløde, mælk og muskatnød sammen.",
            "Fordel bacon på bunden, hæld æggemassen over, og bag ved 175 °C, til fyldet har sat sig."
          ]
        },
        "variants": [
          "Mange nyere varianter tilsætter ost. Den klassiske Lorraine-variant behøver ikke ost."
        ],
        "serving": [
          "Servér lun med grøn salat."
        ],
        "commonMistakes": [
          "Hæld ikke fyldet i en uforbagt bund, hvis du ønsker en sprød bund."
        ]
      }
    },
    "fi": {
      "summary": "Ranskalainen piirakka, jossa on pekonia sekä muna-kermatäyte.",
      "body": {
        "overview": "Murotaikinapohja täytetään munaseoksella ja paistetaan, kunnes täyte hyytyy.",
        "history": "Quiche lorrainen juuret ovat Koillis-Ranskan Lorrainessa.",
        "flavor": "Rapea pohja, kermainen täyte ja suolainen pekoni.",
        "technique": "Esipaista pohja ennen täytteen kaatamista.",
        "essentials": [
          "1 piirakkataikina 24 cm:n vuokaan",
          "150 g pekonia",
          "4 kananmunaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "1 piirakkataikina 24 cm:n vuokaan",
            "150 g pekonia",
            "4 kananmunaa",
            "250 ml kermaa",
            "100 ml maitoa",
            "muskottipähkinää"
          ],
          "steps": [
            "Vuoraa vuoka taikinalla, pistele pohja ja esipaista 190 °C:ssa.",
            "Paista pekoni ja valuta ylimääräinen rasva.",
            "Vatkaa kananmunat, kerma, maito ja muskottipähkinä yhteen.",
            "Levitä pekoni pohjalle, kaada munaseos päälle ja paista 175 °C:ssa, kunnes täyte on hyytynyt."
          ]
        },
        "variants": [
          "Moniin uudempiin muunnelmiin lisätään juustoa. Klassinen Lorraine-muunnelma ei tarvitse juustoa."
        ],
        "serving": [
          "Tarjoa haaleana vihreän salaatin kanssa."
        ],
        "commonMistakes": [
          "Älä kaada täytettä esipaistamattomalle pohjalle, jos haluat rapean pohjan."
        ]
      }
    },
    "is": {
      "summary": "Frönsk baka með beikoni og fyllingu úr eggjum og rjóma.",
      "body": {
        "overview": "Smjördeigsbotn er fylltur með eggjablöndu og bakaður þar til fyllingin stífnar.",
        "history": "Quiche lorraine á rætur í Lorraine í norðausturhluta Frakklands.",
        "flavor": "Stökkur botn, rjómakennd fylling og salt beikon.",
        "technique": "Forbakið botninn áður en fyllingunni er hellt í hann.",
        "essentials": [
          "1 bökudeig í 24 cm form",
          "150 g beikon",
          "4 egg"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "1 bökudeig í 24 cm form",
            "150 g beikon",
            "4 egg",
            "250 ml rjómi",
            "100 ml mjólk",
            "múskat"
          ],
          "steps": [
            "Klæðið formið með bökudeigi, stingið göt á botninn og forbakið við 190 °C.",
            "Steikið beikonið og látið renna af því.",
            "Þeytið egg, rjóma, mjólk og múskat saman.",
            "Dreifið beikoni á botninn, hellið eggjablöndunni yfir og bakið við 175 °C þar til fyllingin hefur stífnað."
          ]
        },
        "variants": [
          "Í mörgum nýrri afbrigðum er osti bætt við. Klassíska Lorraine-afbrigðið þarf ekki ost."
        ],
        "serving": [
          "Berið fram volgt með grænu salati."
        ],
        "commonMistakes": [
          "Hellið fyllingunni ekki á óforbakaðan botn ef óskað er eftir stökkum botni."
        ]
      }
    }
  },
  "croque-monsieur": {
    "nn": {
      "summary": "Fransk varmt ostesmørbrød med skinke, ofte gratinert med béchamel.",
      "body": {
        "overview": "Brødskiver blir fylte med skinke og ost, toppa med saus og gratinerte.",
        "history": "Croque monsieur er ein kjend del av fransk kafé- og bistromat.",
        "flavor": "Sprøtt brød, salt skinke og smelta ost.",
        "technique": "Bruk ein tjukk béchamel som ikkje gjer brødet gjennomvått.",
        "essentials": [
          "8 skiver brød",
          "150 g kokt skinke",
          "160 g gruyère"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30 min",
          "ingredients": [
            "8 skiver brød",
            "150 g kokt skinke",
            "160 g gruyère",
            "25 g smør",
            "25 g mjøl",
            "250 ml mjølk",
            "dijonsennep"
          ],
          "steps": [
            "Lag ein tjukk béchamel av smør, mjøl og mjølk.",
            "Smør brødet med litt sennep og legg skinke og ost mellom skivene.",
            "Topp med béchamel og resten av osten.",
            "Gratiner ved 220 °C til gyllent og gjennomvarmt."
          ]
        },
        "variants": [
          "Croque madame blir toppa med steikt egg."
        ],
        "serving": [
          "Server med salat."
        ],
        "commonMistakes": [
          "Unngå for mykje tynn saus."
        ]
      }
    },
    "sv": {
      "summary": "Fransk varm ostsmörgås med skinka, ofta gratinerad med béchamel.",
      "body": {
        "overview": "Brödskivor fylls med skinka och ost, toppas med sås och gratineras.",
        "history": "Croque monsieur är en välkänd del av fransk kafé- och bistromat.",
        "flavor": "Krispigt bröd, salt skinka och smält ost.",
        "technique": "Använd en tjock béchamel som inte gör brödet genomblött.",
        "essentials": [
          "8 skivor bröd",
          "150 g kokt skinka",
          "160 g gruyère"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30 min",
          "ingredients": [
            "8 skivor bröd",
            "150 g kokt skinka",
            "160 g gruyère",
            "25 g smör",
            "25 g mjöl",
            "250 ml mjölk",
            "dijonsenap"
          ],
          "steps": [
            "Gör en tjock béchamel av smör, mjöl och mjölk.",
            "Bred lite senap på brödet och lägg skinka och ost mellan skivorna.",
            "Toppa med béchamel och resten av osten.",
            "Gratinera vid 220 °C tills smörgåsarna är gyllene och genomvarma."
          ]
        },
        "variants": [
          "Croque madame toppas med stekt ägg."
        ],
        "serving": [
          "Servera med sallad."
        ],
        "commonMistakes": [
          "Undvik för mycket tunn sås."
        ]
      }
    },
    "da": {
      "summary": "Fransk varm ostesandwich med skinke, ofte gratineret med béchamel.",
      "body": {
        "overview": "Brødskiver fyldes med skinke og ost, toppes med sauce og gratineres.",
        "history": "Croque monsieur er en kendt del af fransk café- og bistromad.",
        "flavor": "Sprødt brød, salt skinke og smeltet ost.",
        "technique": "Brug en tyk béchamel, som ikke gør brødet gennemblødt.",
        "essentials": [
          "8 skiver brød",
          "150 g kogt skinke",
          "160 g gruyère"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30 min",
          "ingredients": [
            "8 skiver brød",
            "150 g kogt skinke",
            "160 g gruyère",
            "25 g smør",
            "25 g mel",
            "250 ml mælk",
            "dijonsennep"
          ],
          "steps": [
            "Lav en tyk béchamel af smør, mel og mælk.",
            "Smør lidt sennep på brødet, og læg skinke og ost mellem skiverne.",
            "Top med béchamel og resten af osten.",
            "Gratinér ved 220 °C, til sandwichene er gyldne og gennemvarme."
          ]
        },
        "variants": [
          "Croque madame toppes med spejlæg."
        ],
        "serving": [
          "Servér med salat."
        ],
        "commonMistakes": [
          "Undgå for meget tynd sauce."
        ]
      }
    },
    "fi": {
      "summary": "Ranskalainen lämmin juusto-kinkkuvoileipä, joka gratinoidaan usein béchamelkastikkeella.",
      "body": {
        "overview": "Leipäviipaleet täytetään kinkulla ja juustolla, peitetään kastikkeella ja gratinoidaan.",
        "history": "Croque monsieur on tunnettu osa ranskalaista kahvila- ja bistroruokaa.",
        "flavor": "Rapea leipä, suolainen kinkku ja sulanut juusto.",
        "technique": "Käytä paksua béchamelkastiketta, joka ei kastele leipää läpimäräksi.",
        "essentials": [
          "8 viipaletta leipää",
          "150 g keittokinkkua",
          "160 g gruyèrejuustoa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30 min",
          "ingredients": [
            "8 viipaletta leipää",
            "150 g keittokinkkua",
            "160 g gruyèrejuustoa",
            "25 g voita",
            "25 g jauhoja",
            "250 ml maitoa",
            "dijonsinappia"
          ],
          "steps": [
            "Valmista paksu béchamel voista, jauhoista ja maidosta.",
            "Levitä leiville hieman sinappia ja aseta kinkku ja juusto viipaleiden väliin.",
            "Lisää päälle béchamel ja loppu juusto.",
            "Gratinoi 220 °C:ssa, kunnes leivät ovat kullanruskeita ja kuumia kauttaaltaan."
          ]
        },
        "variants": [
          "Croque madamen päälle lisätään paistettu kananmuna."
        ],
        "serving": [
          "Tarjoa salaatin kanssa."
        ],
        "commonMistakes": [
          "Vältä liian runsasta ohutta kastiketta."
        ]
      }
    },
    "is": {
      "summary": "Frönsk heit ostasamloka með skinku, oft gratíneruð með béchamel-sósu.",
      "body": {
        "overview": "Brauðsneiðar eru fylltar með skinku og osti, þaktar sósu og gratíneraðar.",
        "history": "Croque monsieur er þekktur hluti franskrar kaffihúsa- og bístrómatargerðar.",
        "flavor": "Stökkt brauð, sölt skinka og bráðinn ostur.",
        "technique": "Notið þykka béchamel-sósu sem gerir brauðið ekki gegnblautt.",
        "essentials": [
          "8 brauðsneiðar",
          "150 g soðin skinka",
          "160 g gruyère"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30 mín.",
          "ingredients": [
            "8 brauðsneiðar",
            "150 g soðin skinka",
            "160 g gruyère",
            "25 g smjör",
            "25 g hveiti",
            "250 ml mjólk",
            "Dijon-sinnep"
          ],
          "steps": [
            "Búið til þykka béchamel-sósu úr smjöri, hveiti og mjólk.",
            "Smyrjið brauðið með smá sinnepi og leggið skinku og ost á milli sneiðanna.",
            "Setjið béchamel-sósu og afganginn af ostinum ofan á.",
            "Gratínerið við 220 °C þar til samlokurnar eru gullnar og heitar í gegn."
          ]
        },
        "variants": [
          "Croque madame er með steiktu eggi ofan á."
        ],
        "serving": [
          "Berið fram með salati."
        ],
        "commonMistakes": [
          "Forðist of mikið af þunnri sósu."
        ]
      }
    }
  },
  "paella-valenciana": {
    "nn": {
      "summary": "Risrett med kylling, kanin, bønner og safran.",
      "body": {
        "overview": "Ris blir laga i ei vid, grunn panne med kjøt, grønsaker og kraft.",
        "history": "Paella har røter i Valencia-regionen, der lokale råvarer og risdyrking pregar retten.",
        "flavor": "Fyldig, aromatisk og med mogleg sprø risbotn, socarrat.",
        "technique": "Fordel risen jamt og unngå omrøring etter at han er tilsett.",
        "essentials": [
          "320 g rundkorna paellaris",
          "400 g kylling",
          "300 g kanin"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 75 min",
          "ingredients": [
            "320 g rundkorna paellaris",
            "400 g kylling",
            "300 g kanin",
            "200 g grøne bønner",
            "150 g kokte store kvite bønner",
            "150 g tomat",
            "1 l vatn eller kraft, omtrent",
            "safran",
            "paprikapulver",
            "olivenolje"
          ],
          "steps": [
            "Brun kjøtstykka i ei vid panne.",
            "Fres grøne bønner og riven tomat, tilset paprikapulver og vatn eller kraft.",
            "Lat kjøtet trekkje, tilset safran, kvite bønner og ris.",
            "Kok risen utan omrøring til mør og kjøtet er gjennomsteikt, og juster væskemengda ved behov.",
            "Lat kvile nokre minutt før servering."
          ]
        },
        "variants": [
          "Sjømatpaella er ein annan paellatype, ikkje den klassiske valencianske varianten."
        ],
        "serving": [
          "Server direkte frå panna."
        ],
        "commonMistakes": [
          "Ikkje rør som ved risotto."
        ]
      }
    },
    "sv": {
      "summary": "Risrätt med kyckling, kanin, bönor och saffran.",
      "body": {
        "overview": "Ris tillagas i en vid, grund panna med kött, grönsaker och buljong.",
        "history": "Paella har rötter i Valenciaregionen, där lokala råvaror och risodling präglar rätten.",
        "flavor": "Fyllig, aromatisk och med möjlighet till krispig risbotten, socarrat.",
        "technique": "Fördela riset jämnt och undvik omrörning när det har tillsatts.",
        "essentials": [
          "320 g rundkornigt paellaris",
          "400 g kyckling",
          "300 g kanin"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 75 min",
          "ingredients": [
            "320 g rundkornigt paellaris",
            "400 g kyckling",
            "300 g kanin",
            "200 g gröna bönor",
            "150 g kokta stora vita bönor",
            "150 g tomat",
            "1 l vatten eller buljong, ungefär",
            "saffran",
            "paprikapulver",
            "olivolja"
          ],
          "steps": [
            "Bryn köttbitarna i en vid panna.",
            "Fräs gröna bönor och riven tomat, tillsätt paprikapulver och vatten eller buljong.",
            "Låt köttet sjuda, tillsätt saffran, vita bönor och ris.",
            "Koka riset utan omrörning tills det är mjukt och köttet är genomstekt, justera vätskemängden vid behov.",
            "Låt vila några minuter före servering."
          ]
        },
        "variants": [
          "Paella med fisk och skaldjur är en annan typ av paella, inte den klassiska valencianska varianten."
        ],
        "serving": [
          "Servera direkt ur pannan."
        ],
        "commonMistakes": [
          "Rör inte som vid risotto."
        ]
      }
    },
    "da": {
      "summary": "Risret med kylling, kanin, bønner og safran.",
      "body": {
        "overview": "Ris tilberedes i en bred, lav pande med kød, grøntsager og fond.",
        "history": "Paella har rødder i Valencia-regionen, hvor lokale råvarer og risdyrkning præger retten.",
        "flavor": "Fyldig, aromatisk og med mulighed for en sprød risbund, socarrat.",
        "technique": "Fordel risene jævnt, og undgå omrøring, efter at de er tilsat.",
        "essentials": [
          "320 g rundkornede paellaris",
          "400 g kylling",
          "300 g kanin"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 75 min",
          "ingredients": [
            "320 g rundkornede paellaris",
            "400 g kylling",
            "300 g kanin",
            "200 g grønne bønner",
            "150 g kogte store hvide bønner",
            "150 g tomat",
            "1 l vand eller fond, omtrent",
            "safran",
            "paprikapulver",
            "olivenolie"
          ],
          "steps": [
            "Brun kødstykkerne på en bred pande.",
            "Svits grønne bønner og revet tomat, og tilsæt paprikapulver og vand eller fond.",
            "Lad kødet simre, og tilsæt safran, hvide bønner og ris.",
            "Kog risene uden omrøring, til de er møre, og kødet er gennemtilberedt, og justér væskemængden ved behov.",
            "Lad hvile et par minutter før servering."
          ]
        },
        "variants": [
          "Paella med fisk og skaldyr er en anden paellatype, ikke den klassiske valencianske variant."
        ],
        "serving": [
          "Servér direkte fra panden."
        ],
        "commonMistakes": [
          "Rør ikke som ved risotto."
        ]
      }
    },
    "fi": {
      "summary": "Riisiruoka, jossa on kanaa, kania, papuja ja sahramia.",
      "body": {
        "overview": "Riisi kypsennetään leveässä matalassa pannussa lihan, kasvisten ja liemen kanssa.",
        "history": "Paellan juuret ovat Valencian alueella, jossa paikalliset raaka-aineet ja riisinviljely määrittävät ruokaa.",
        "flavor": "Täyteläinen ja aromaattinen, pohjalle voi muodostua rapea riisikerros eli socarrat.",
        "technique": "Levitä riisi tasaisesti ja vältä sekoittamista sen lisäämisen jälkeen.",
        "essentials": [
          "320 g pyöreäjyväistä paellariisiä",
          "400 g kanaa",
          "300 g kania"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 75 min",
          "ingredients": [
            "320 g pyöreäjyväistä paellariisiä",
            "400 g kanaa",
            "300 g kania",
            "200 g vihreitä papuja",
            "150 g keitettyjä suuria valkoisia papuja",
            "150 g tomaattia",
            "1 l vettä tai lientä, suunnilleen",
            "sahramia",
            "paprikajauhetta",
            "oliiviöljyä"
          ],
          "steps": [
            "Ruskista lihapalat leveällä pannulla.",
            "Kuullota vihreät pavut ja raastettu tomaatti, lisää paprikajauhe ja vesi tai liemi.",
            "Hauduta lihaa, lisää sahrami, valkoiset pavut ja riisi.",
            "Kypsennä riisi sekoittamatta pehmeäksi ja liha läpikypsäksi, säädä tarvittaessa nesteen määrää.",
            "Anna vetäytyä muutama minuutti ennen tarjoilua."
          ]
        },
        "variants": [
          "Mereneläväpaella on toinen paellatyyppi, ei klassinen valencialainen muunnelma."
        ],
        "serving": [
          "Tarjoa suoraan pannulta."
        ],
        "commonMistakes": [
          "Älä sekoita kuten risottoa."
        ]
      }
    },
    "is": {
      "summary": "Hrísgrjónaréttur með kjúklingi, kanínu, baunum og saffrani.",
      "body": {
        "overview": "Hrísgrjón eru elduð á breiðri, grunnri pönnu með kjöti, grænmeti og soði.",
        "history": "Paella á rætur í Valencia-héraði þar sem staðbundið hráefni og hrísgrjónarækt einkenna réttinn.",
        "flavor": "Bragðmikið og ilmandi, með möguleika á stökkum hrísgrjónabotni, socarrat.",
        "technique": "Dreifið hrísgrjónunum jafnt og forðist að hræra eftir að þeim hefur verið bætt við.",
        "essentials": [
          "320 g kringlótt paella-hrísgrjón",
          "400 g kjúklingur",
          "300 g kanínukjöt"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 75 mín.",
          "ingredients": [
            "320 g kringlótt paella-hrísgrjón",
            "400 g kjúklingur",
            "300 g kanínukjöt",
            "200 g grænar baunir",
            "150 g soðnar stórar hvítar baunir",
            "150 g tómatar",
            "1 l vatn eða soð, um það bil",
            "saffran",
            "paprikuduft",
            "ólífuolía"
          ],
          "steps": [
            "Brúnið kjötbitana á breiðri pönnu.",
            "Steikið grænar baunir og rifna tómata, bætið paprikudufti og vatni eða soði við.",
            "Látið kjötið malla, bætið saffrani, hvítum baunum og hrísgrjónum við.",
            "Sjóðið hrísgrjónin án þess að hræra þar til þau eru mjúk og kjötið gegnsteikt, stillið vökvamagnið eftir þörfum.",
            "Látið hvíla í nokkrar mínútur fyrir framreiðslu."
          ]
        },
        "variants": [
          "Paella með sjávarfangi er önnur tegund paella, ekki klassíska Valencia-afbrigðið."
        ],
        "serving": [
          "Berið fram beint af pönnunni."
        ],
        "commonMistakes": [
          "Hrærið ekki eins og þegar risotto er eldað."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
