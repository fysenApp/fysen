import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave14 = {
  "ceviche": {
    "nn": {
      "summary": "Fisk eller sjømat med sitrus, lauk og chili.",
      "body": {
        "overview": "I klassiske variantar blir rå fisk marinert i sitrus. Syra endrar teksturen, men gjer ikkje fisken mikrobiologisk trygg.",
        "history": "Ceviche har ein særleg sentral plass i Peru og finst i ulike former langs kystane i Latin-Amerika, mellom anna i Mexico.",
        "flavor": "Frisk, syrleg, salt og aromatisk.",
        "technique": "Hald sjømaten kald. Denne heimevarianten brukar gjennomkokte reker.",
        "essentials": [
          "400 g kokte, avkjølte reker",
          "4 lime",
          "1 raudlauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 20 min",
          "ingredients": [
            "400 g kokte, avkjølte reker",
            "4 lime",
            "1 raudlauk",
            "chili",
            "koriander",
            "1 agurk",
            "salt"
          ],
          "steps": [
            "Skjer lauk og agurk i små bitar.",
            "Bland limesaft, chili og salt.",
            "Vend inn dei kalde, kokte rekene og grønsakene.",
            "Hald kjølig og server straks med koriander."
          ]
        },
        "variants": [
          "Peruanske fiskebaserte variantar og meksikanske variantar med reker, tomat eller avokado."
        ],
        "serving": [
          "Server med tostadas eller, i peruansk stil, mais og søtpotet."
        ],
        "commonMistakes": [
          "Ikkje rekn med at limesaft drep parasittar eller sjukdomsframkallande bakteriar."
        ]
      }
    },
    "sv": {
      "summary": "Fisk eller skaldjur med citrus, lök och chili.",
      "body": {
        "overview": "I klassiska varianter marineras rå fisk i citrus. Syran förändrar konsistensen men gör inte fisken mikrobiologiskt säker.",
        "history": "Ceviche har en särskilt central plats i Peru och finns i olika former längs Latinamerikas kuster, bland annat i Mexiko.",
        "flavor": "Frisk, syrlig, salt och aromatisk.",
        "technique": "Håll skaldjuren kalla. Den här hemmavarianten använder genomkokta räkor.",
        "essentials": [
          "400 g kokta, avsvalnade räkor",
          "4 lime",
          "1 rödlök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 20 min",
          "ingredients": [
            "400 g kokta, avsvalnade räkor",
            "4 lime",
            "1 rödlök",
            "chili",
            "koriander",
            "1 gurka",
            "salt"
          ],
          "steps": [
            "Skär lök och gurka i små bitar.",
            "Blanda limesaft, chili och salt.",
            "Vänd ner de kalla, kokta räkorna och grönsakerna.",
            "Håll kallt och servera genast med koriander."
          ]
        },
        "variants": [
          "Peruanska fiskbaserade varianter och mexikanska varianter med räkor, tomat eller avokado."
        ],
        "serving": [
          "Servera med tostadas eller, i peruansk stil, majs och sötpotatis."
        ],
        "commonMistakes": [
          "Räkna inte med att limesaft dödar parasiter eller sjukdomsframkallande bakterier."
        ]
      }
    },
    "da": {
      "summary": "Fisk eller skaldyr med citrus, løg og chili.",
      "body": {
        "overview": "I klassiske varianter marineres rå fisk i citrus. Syren ændrer konsistensen, men gør ikke fisken mikrobiologisk sikker.",
        "history": "Ceviche har en særlig central plads i Peru og findes i forskellige former langs Latinamerikas kyster, blandt andet i Mexico.",
        "flavor": "Frisk, syrlig, salt og aromatisk.",
        "technique": "Hold fisk og skaldyr kolde. Denne hjemmevariant bruger gennemkogte rejer.",
        "essentials": [
          "400 g kogte, afkølede rejer",
          "4 lime",
          "1 rødløg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 20 min",
          "ingredients": [
            "400 g kogte, afkølede rejer",
            "4 lime",
            "1 rødløg",
            "chili",
            "koriander",
            "1 agurk",
            "salt"
          ],
          "steps": [
            "Skær løg og agurk i små stykker.",
            "Bland limesaft, chili og salt.",
            "Vend de kolde, kogte rejer og grøntsagerne i.",
            "Hold køligt, og servér straks med koriander."
          ]
        },
        "variants": [
          "Peruvianske fiskebaserede varianter og mexicanske varianter med rejer, tomat eller avocado."
        ],
        "serving": [
          "Servér med tostadas eller, i peruviansk stil, majs og søde kartofler."
        ],
        "commonMistakes": [
          "Regn ikke med, at limesaft dræber parasitter eller sygdomsfremkaldende bakterier."
        ]
      }
    },
    "fi": {
      "summary": "Kala- tai äyriäisruoka, jossa on sitrushedelmiä, sipulia ja chiliä.",
      "body": {
        "overview": "Klassisissa muunnelmissa raakaa kalaa marinoidaan sitrusmehussa. Happo muuttaa rakennetta, mutta ei tee kalasta mikrobiologisesti turvallista.",
        "history": "Ceviche on erityisen keskeinen ruoka Perussa, ja siitä on eri muunnelmia Latinalaisen Amerikan rannikoilla, myös Meksikossa.",
        "flavor": "Raikas, hapan, suolainen ja aromaattinen.",
        "technique": "Pidä merenelävät kylminä. Tässä kotiversiossa käytetään läpikypsiksi keitettyjä katkarapuja.",
        "essentials": [
          "400 g keitettyjä, jäähdytettyjä katkarapuja",
          "4 limettiä",
          "1 punasipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 20 min",
          "ingredients": [
            "400 g keitettyjä, jäähdytettyjä katkarapuja",
            "4 limettiä",
            "1 punasipuli",
            "chiliä",
            "korianteria",
            "1 kurkku",
            "suolaa"
          ],
          "steps": [
            "Leikkaa sipuli ja kurkku pieniksi paloiksi.",
            "Sekoita limettimehu, chili ja suola.",
            "Kääntele kylmät keitetyt katkaravut ja kasvikset joukkoon.",
            "Pidä kylmänä ja tarjoa heti korianterin kanssa."
          ]
        },
        "variants": [
          "Perulaisia kalapohjaisia muunnelmia ja meksikolaisia muunnelmia katkaravuilla, tomaatilla tai avokadolla."
        ],
        "serving": [
          "Tarjoa tostadojen tai perulaiseen tapaan maissin ja bataatin kanssa."
        ],
        "commonMistakes": [
          "Älä oleta, että limettimehu tappaa loiset tai taudinaiheuttajabakteerit."
        ]
      }
    },
    "is": {
      "summary": "Fiskur eða sjávarfang með sítrusávöxtum, lauk og chili.",
      "body": {
        "overview": "Í klassískum afbrigðum er hrár fiskur marineraður í sítrussafa. Sýran breytir áferðinni en gerir fiskinn ekki örverufræðilega öruggan.",
        "history": "Ceviche skipar mikilvægan sess í Perú og er til í ýmsum útgáfum við strendur Rómönsku Ameríku, meðal annars í Mexíkó.",
        "flavor": "Ferskt, súrt, salt og ilmandi.",
        "technique": "Haldið sjávarfanginu köldu. Í þessari heimaútgáfu eru notaðar gegnsoðnar rækjur.",
        "essentials": [
          "400 g soðnar, kældar rækjur",
          "4 límónur",
          "1 rauðlaukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 20 mín.",
          "ingredients": [
            "400 g soðnar, kældar rækjur",
            "4 límónur",
            "1 rauðlaukur",
            "chili",
            "kóríander",
            "1 agúrka",
            "salt"
          ],
          "steps": [
            "Skerið lauk og agúrku í litla bita.",
            "Blandið límónusafa, chili og salti saman.",
            "Blandið köldu, soðnu rækjunum og grænmetinu saman við.",
            "Haldið köldu og berið strax fram með kóríander."
          ]
        },
        "variants": [
          "Perúsk afbrigði með fiski og mexíkósk afbrigði með rækjum, tómötum eða avókadó."
        ],
        "serving": [
          "Berið fram með tostadas eða að perúskum hætti með maís og sætum kartöflum."
        ],
        "commonMistakes": [
          "Treystið ekki á að límónusafi drepi sníkjudýr eða sjúkdómsvaldandi bakteríur."
        ]
      }
    }
  },
  "lahmacun": {
    "nn": {
      "summary": "Tynt flatbrød med krydra kjøtdeig, tomat og urter.",
      "body": {
        "overview": "Ei finhakka kjøtblanding blir fordelt over tynn deig og steikt ved høg varme.",
        "history": "Lahmacun er utbreidd i Tyrkia, med regionale variantar mellom anna i Gaziantep og Şanlıurfa.",
        "flavor": "Sprø kantar, saftig fyll og aromatiske krydder.",
        "technique": "Kjevle deigen tynt og bruk eit tynt lag fyll.",
        "essentials": [
          "300 g kveitemjøl",
          "170 ml vatn",
          "salt"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "300 g kveitemjøl",
            "170 ml vatn",
            "salt",
            "250 g kjøtdeig av lam eller storfe",
            "1 tomat",
            "1 lauk",
            "persille",
            "paprikapulver"
          ],
          "steps": [
            "Elt mjøl, vatn og salt til glatt deig og lat kvile.",
            "Finhakk grønsakene og bland med kjøt og krydder.",
            "Del deigen i seks og kjevle tynt, og fordel kjøtblandinga.",
            "Steik ved 240–250 °C til deigen er gyllen og kjøtfyllet gjennomsteikt."
          ]
        },
        "variants": [
          "Krydder og mengda kvitlauk varierer regionalt."
        ],
        "serving": [
          "Server med persille, lauk og sitron."
        ],
        "commonMistakes": [
          "Ikkje legg på eit tjukt, vått lag fyll."
        ]
      }
    },
    "sv": {
      "summary": "Tunt flatbröd med kryddad köttfärs, tomat och örter.",
      "body": {
        "overview": "En finhackad köttblandning fördelas över tunn deg och gräddas på hög värme.",
        "history": "Lahmacun är utbredd i Turkiet, med regionala varianter bland annat i Gaziantep och Şanlıurfa.",
        "flavor": "Krispiga kanter, saftig fyllning och aromatiska kryddor.",
        "technique": "Kavla degen tunt och använd ett tunt lager fyllning.",
        "essentials": [
          "300 g vetemjöl",
          "170 ml vatten",
          "salt"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "300 g vetemjöl",
            "170 ml vatten",
            "salt",
            "250 g lamm- eller nötfärs",
            "1 tomat",
            "1 lök",
            "persilja",
            "paprikapulver"
          ],
          "steps": [
            "Knåda mjöl, vatten och salt till en slät deg och låt vila.",
            "Finhacka grönsakerna och blanda med kött och kryddor.",
            "Dela degen i sex delar, kavla tunt och fördela köttblandningen.",
            "Grädda vid 240–250 °C tills degen är gyllene och köttfyllningen genomstekt."
          ]
        },
        "variants": [
          "Kryddor och mängden vitlök varierar regionalt."
        ],
        "serving": [
          "Servera med persilja, lök och citron."
        ],
        "commonMistakes": [
          "Lägg inte på ett tjockt, vått lager fyllning."
        ]
      }
    },
    "da": {
      "summary": "Tyndt fladbrød med krydret hakket kød, tomat og urter.",
      "body": {
        "overview": "En finthakket kødblanding fordeles over tynd dej og bages ved høj varme.",
        "history": "Lahmacun er udbredt i Tyrkiet med regionale varianter blandt andet i Gaziantep og Şanlıurfa.",
        "flavor": "Sprøde kanter, saftigt fyld og aromatiske krydderier.",
        "technique": "Rul dejen tyndt ud, og brug et tyndt lag fyld.",
        "essentials": [
          "300 g hvedemel",
          "170 ml vand",
          "salt"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "300 g hvedemel",
            "170 ml vand",
            "salt",
            "250 g hakket lamme- eller oksekød",
            "1 tomat",
            "1 løg",
            "persille",
            "paprikapulver"
          ],
          "steps": [
            "Ælt mel, vand og salt til en glat dej, og lad den hvile.",
            "Hak grøntsagerne fint, og bland med kød og krydderier.",
            "Del dejen i seks, rul den tyndt ud, og fordel kødblandingen.",
            "Bag ved 240–250 °C, til dejen er gylden, og kødfyldet gennemstegt."
          ]
        },
        "variants": [
          "Krydderier og mængden af hvidløg varierer regionalt."
        ],
        "serving": [
          "Servér med persille, løg og citron."
        ],
        "commonMistakes": [
          "Læg ikke et tykt, vådt lag fyld på."
        ]
      }
    },
    "fi": {
      "summary": "Ohut leipä, jossa on maustettua jauhelihaa, tomaattia ja yrttejä.",
      "body": {
        "overview": "Hienonnettu lihaseos levitetään ohuelle taikinalle ja paistetaan korkeassa lämpötilassa.",
        "history": "Lahmacun on yleinen Turkissa, ja siitä on alueellisia muunnelmia muun muassa Gaziantepissa ja Şanlıurfassa.",
        "flavor": "Rapeat reunat, mehukas täyte ja aromaattiset mausteet.",
        "technique": "Kauli taikina ohueksi ja käytä ohut kerros täytettä.",
        "essentials": [
          "300 g vehnäjauhoja",
          "170 ml vettä",
          "suolaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "300 g vehnäjauhoja",
            "170 ml vettä",
            "suolaa",
            "250 g lampaan- tai naudanjauhelihaa",
            "1 tomaatti",
            "1 sipuli",
            "persiljaa",
            "paprikajauhetta"
          ],
          "steps": [
            "Vaivaa jauhot, vesi ja suola tasaiseksi taikinaksi ja anna levätä.",
            "Hienonna kasvikset ja sekoita lihaan ja mausteisiin.",
            "Jaa taikina kuuteen osaan, kauli ohueksi ja levitä lihaseos.",
            "Paista 240–250 °C:ssa, kunnes taikina on kullanruskeaa ja lihatäyte läpikypsää."
          ]
        },
        "variants": [
          "Mausteet ja valkosipulin määrä vaihtelevat alueittain."
        ],
        "serving": [
          "Tarjoa persiljan, sipulin ja sitruunan kanssa."
        ],
        "commonMistakes": [
          "Älä levitä liian paksua, märkää täytekerrosta."
        ]
      }
    },
    "is": {
      "summary": "Þunnt flatbrauð með krydduðu hakki, tómötum og kryddjurtum.",
      "body": {
        "overview": "Fínsaxaðri kjötblöndu er dreift yfir þunnt deig og bakað við háan hita.",
        "history": "Lahmacun er útbreitt í Tyrklandi með svæðisbundnum afbrigðum meðal annars í Gaziantep og Şanlıurfa.",
        "flavor": "Stökkir kantar, safarík fylling og ilmandi krydd.",
        "technique": "Fletjið deigið þunnt út og notið þunnt lag af fyllingu.",
        "essentials": [
          "300 g hveiti",
          "170 ml vatn",
          "salt"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "300 g hveiti",
            "170 ml vatn",
            "salt",
            "250 g lamba- eða nautahakk",
            "1 tómatur",
            "1 laukur",
            "steinselja",
            "paprikuduft"
          ],
          "steps": [
            "Hnoðið hveiti, vatn og salt í slétt deig og látið hvíla.",
            "Fínsaxið grænmetið og blandið við kjöt og krydd.",
            "Skiptið deiginu í sex hluta, fletjið þunnt út og dreifið kjötblöndunni yfir.",
            "Bakið við 240–250 °C þar til deigið er gullið og kjötfyllingin gegnsteikt."
          ]
        },
        "variants": [
          "Krydd og magn hvítlauks er mismunandi eftir svæðum."
        ],
        "serving": [
          "Berið fram með steinselju, lauk og sítrónu."
        ],
        "commonMistakes": [
          "Setjið ekki þykkt, blautt lag af fyllingu á deigið."
        ]
      }
    }
  },
  "manti": {
    "nn": {
      "summary": "Små tyrkiske deigpakkar med kjøtfyll, ofte med kvitlauksyoghurt.",
      "body": {
        "overview": "Tynne deigbitar blir fylte, lukka og kokte før sausen blir tilsett.",
        "history": "Kayseri er særleg kjend for sine små mantı, medan andre regionar har større variantar.",
        "flavor": "Mjuk deig, saftig fyll og syrleg yoghurt.",
        "technique": "Hald deigen tildekt medan du formar små pakkar.",
        "essentials": [
          "300 g kveitemjøl",
          "1 egg",
          "vatn og salt"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "300 g kveitemjøl",
            "1 egg",
            "vatn og salt",
            "250 g kjøtdeig",
            "1 liten lauk",
            "300 g yoghurt",
            "2 kvitlauksfedd",
            "smør",
            "paprikaflak"
          ],
          "steps": [
            "Elt mjøl, egg, vatn og salt til fast deig og lat kvile.",
            "Bland kjøtdeig med riven lauk og salt.",
            "Kjevle ut, skjer i små firkantar, fyll og forsegl.",
            "Kok til deigen er mør og kjøtet gjennomsteikt, og topp med kvitlauksyoghurt og paprikasmør."
          ]
        },
        "variants": [
          "Kayseri mantısı og større hingel-variantar."
        ],
        "serving": [
          "Server varmt med kjølig yoghurt."
        ],
        "commonMistakes": [
          "Ikkje overfyll dei små deigpakkane."
        ]
      }
    },
    "sv": {
      "summary": "Små turkiska degknyten med köttfyllning, ofta med vitlöksyoghurt.",
      "body": {
        "overview": "Tunna degbitar fylls, försluts och kokas innan såsen tillsätts.",
        "history": "Kayseri är särskilt känt för sina små mantı, medan andra regioner har större varianter.",
        "flavor": "Mjuk deg, saftig fyllning och syrlig yoghurt.",
        "technique": "Håll degen täckt medan du formar små knyten.",
        "essentials": [
          "300 g vetemjöl",
          "1 ägg",
          "vatten och salt"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "300 g vetemjöl",
            "1 ägg",
            "vatten och salt",
            "250 g köttfärs",
            "1 liten lök",
            "300 g yoghurt",
            "2 vitlöksklyftor",
            "smör",
            "paprikaflingor"
          ],
          "steps": [
            "Knåda mjöl, ägg, vatten och salt till en fast deg och låt vila.",
            "Blanda köttfärs med riven lök och salt.",
            "Kavla ut, skär i små fyrkanter, fyll och förslut.",
            "Koka tills degen är mjuk och köttet genomkokt, toppa med vitlöksyoghurt och paprikasmör."
          ]
        },
        "variants": [
          "Kayseri mantısı och större hingelvarianter."
        ],
        "serving": [
          "Servera varmt med kall yoghurt."
        ],
        "commonMistakes": [
          "Överfyll inte de små degknytena."
        ]
      }
    },
    "da": {
      "summary": "Små tyrkiske dejpakker med kødfyld, ofte med hvidløgsyoghurt.",
      "body": {
        "overview": "Tynde dejstykker fyldes, lukkes og koges, før saucen tilsættes.",
        "history": "Kayseri er især kendt for sine små mantı, mens andre regioner har større varianter.",
        "flavor": "Blød dej, saftigt fyld og syrlig yoghurt.",
        "technique": "Hold dejen dækket til, mens du former små pakker.",
        "essentials": [
          "300 g hvedemel",
          "1 æg",
          "vand og salt"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "300 g hvedemel",
            "1 æg",
            "vand og salt",
            "250 g hakket kød",
            "1 lille løg",
            "300 g yoghurt",
            "2 fed hvidløg",
            "smør",
            "paprikaflager"
          ],
          "steps": [
            "Ælt mel, æg, vand og salt til en fast dej, og lad den hvile.",
            "Bland hakket kød med revet løg og salt.",
            "Rul ud, skær i små firkanter, fyld og forsegl.",
            "Kog, til dejen er mør, og kødet gennemkogt, og top med hvidløgsyoghurt og paprikasmør."
          ]
        },
        "variants": [
          "Kayseri mantısı og større hingel-varianter."
        ],
        "serving": [
          "Servér varmt med kølig yoghurt."
        ],
        "commonMistakes": [
          "Overfyld ikke de små dejpakker."
        ]
      }
    },
    "fi": {
      "summary": "Pieniä turkkilaisia lihatäytteisiä taikinanyyttejä, usein valkosipulijogurtin kanssa.",
      "body": {
        "overview": "Ohuet taikinapalat täytetään, suljetaan ja keitetään ennen kastikkeen lisäämistä.",
        "history": "Kayseri tunnetaan erityisesti pienistä mantı-nyyteistään, muilla alueilla on suurempia muunnelmia.",
        "flavor": "Pehmeä taikina, mehukas täyte ja hapan jogurtti.",
        "technique": "Pidä taikina peitettynä pieniä nyyttejä muotoillessasi.",
        "essentials": [
          "300 g vehnäjauhoja",
          "1 kananmuna",
          "vettä ja suolaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "300 g vehnäjauhoja",
            "1 kananmuna",
            "vettä ja suolaa",
            "250 g jauhelihaa",
            "1 pieni sipuli",
            "300 g jogurttia",
            "2 valkosipulinkynttä",
            "voita",
            "paprikahiutaleita"
          ],
          "steps": [
            "Vaivaa jauhot, kananmuna, vesi ja suola kiinteäksi taikinaksi ja anna levätä.",
            "Sekoita jauheliha raastettuun sipuliin ja suolaan.",
            "Kauli, leikkaa pieniksi neliöiksi, täytä ja sulje.",
            "Keitä, kunnes taikina on pehmeää ja liha läpikypsää, ja lisää valkosipulijogurtti ja paprikavoi."
          ]
        },
        "variants": [
          "Kayseri mantısı ja suuremmat hingel-muunnelmat."
        ],
        "serving": [
          "Tarjoa lämpimänä viileän jogurtin kanssa."
        ],
        "commonMistakes": [
          "Älä täytä pieniä nyyttejä liian täyteen."
        ]
      }
    },
    "is": {
      "summary": "Litlir tyrkneskir deigbögglar með kjötfyllingu, oft með hvítlauksjógúrti.",
      "body": {
        "overview": "Þunnir deigbitar eru fylltir, þeim lokað og þeir soðnir áður en sósu er bætt við.",
        "history": "Kayseri er einkum þekkt fyrir litla mantı-böggla en önnur svæði hafa stærri afbrigði.",
        "flavor": "Mjúkt deig, safarík fylling og súrt jógúrt.",
        "technique": "Hafið deigið undir ábreiðu meðan litlu bögglarnir eru mótaðir.",
        "essentials": [
          "300 g hveiti",
          "1 egg",
          "vatn og salt"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "300 g hveiti",
            "1 egg",
            "vatn og salt",
            "250 g hakk",
            "1 lítill laukur",
            "300 g jógúrt",
            "2 hvítlauksrif",
            "smjör",
            "paprikuflögur"
          ],
          "steps": [
            "Hnoðið hveiti, egg, vatn og salt í stíft deig og látið hvíla.",
            "Blandið hakki við rifinn lauk og salt.",
            "Fletjið út, skerið í litla ferninga, fyllið og lokið.",
            "Sjóðið þar til deigið er mjúkt og kjötið gegnsoðið og setjið hvítlauksjógúrt og paprikusmjör ofan á."
          ]
        },
        "variants": [
          "Kayseri mantısı og stærri hingel-afbrigði."
        ],
        "serving": [
          "Berið fram heitt með köldu jógúrti."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki litlu deigbögglana."
        ]
      }
    }
  },
  "doner": {
    "nn": {
      "summary": "Tyrkisk kebab av kjøt steikt på roterande, ståande spyd.",
      "body": {
        "overview": "Kjøtet blir skore av i tynne skiver etter kvart som overflata blir steikt.",
        "history": "Döner er ein etablert tyrkisk kjøt- og gatemattradisjon og blir òg servert som tallerkenrett.",
        "flavor": "Rista, saftig og krydra.",
        "technique": "Heimevarianten brukar tynne kjøtskiver i varm panne, ikkje roterande spyd.",
        "essentials": [
          "600 g beinfri kyllinglårfilet",
          "2 ss yoghurt",
          "1 ss olje"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30 min + marinering",
          "ingredients": [
            "600 g beinfri kyllinglårfilet",
            "2 ss yoghurt",
            "1 ss olje",
            "paprikapulver",
            "spisskummen",
            "kvitlauk",
            "salt",
            "brød og salat"
          ],
          "steps": [
            "Skjer kyllingen i tynne strimlar.",
            "Mariner med yoghurt, olje og krydder i kjøleskap.",
            "Steik i små omgangar på høg varme til gjennomsteikt.",
            "Server i brød eller på tallerken med salat."
          ]
        },
        "variants": [
          "Döner av lam, storfe eller kylling, og dürüm i rulla flatbrød."
        ],
        "serving": [
          "Server med lauk, tomat og ønskt saus."
        ],
        "commonMistakes": [
          "Ikkje overfyll steikepanna eller bruk rå marinade som saus."
        ]
      }
    },
    "sv": {
      "summary": "Turkisk kebab av kött stekt på roterande, stående spett.",
      "body": {
        "overview": "Köttet skärs av i tunna skivor efter hand som ytan steks.",
        "history": "Döner är en etablerad turkisk kött- och gatumattradition och serveras även som tallriksrätt.",
        "flavor": "Rostad, saftig och kryddig.",
        "technique": "Hemmavarianten använder tunna köttskivor i het panna, inte ett roterande spett.",
        "essentials": [
          "600 g benfri kycklinglårfilé",
          "2 msk yoghurt",
          "1 msk olja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30 min + marinering",
          "ingredients": [
            "600 g benfri kycklinglårfilé",
            "2 msk yoghurt",
            "1 msk olja",
            "paprikapulver",
            "spiskummin",
            "vitlök",
            "salt",
            "bröd och sallad"
          ],
          "steps": [
            "Skär kycklingen i tunna strimlor.",
            "Marinera med yoghurt, olja och kryddor i kylskåp.",
            "Stek i små omgångar på hög värme tills kycklingen är genomstekt.",
            "Servera i bröd eller på tallrik med sallad."
          ]
        },
        "variants": [
          "Döner av lamm, nöt eller kyckling, och dürüm i rullat flatbröd."
        ],
        "serving": [
          "Servera med lök, tomat och valfri sås."
        ],
        "commonMistakes": [
          "Överfyll inte stekpannan och använd inte rå marinad som sås."
        ]
      }
    },
    "da": {
      "summary": "Tyrkisk kebab af kød stegt på et roterende, lodret spyd.",
      "body": {
        "overview": "Kødet skæres af i tynde skiver, efterhånden som overfladen steges.",
        "history": "Döner er en etableret tyrkisk kød- og gademadstradition og serveres også som tallerkenret.",
        "flavor": "Ristet, saftig og krydret.",
        "technique": "Hjemmevarianten bruger tynde kødskiver på en varm pande, ikke et roterende spyd.",
        "essentials": [
          "600 g udbenet kyllingelårfilet",
          "2 spsk yoghurt",
          "1 spsk olie"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30 min + marinering",
          "ingredients": [
            "600 g udbenet kyllingelårfilet",
            "2 spsk yoghurt",
            "1 spsk olie",
            "paprikapulver",
            "spidskommen",
            "hvidløg",
            "salt",
            "brød og salat"
          ],
          "steps": [
            "Skær kyllingen i tynde strimler.",
            "Marinér med yoghurt, olie og krydderier i køleskab.",
            "Steg ad små omgange ved høj varme, til kyllingen er gennemstegt.",
            "Servér i brød eller på en tallerken med salat."
          ]
        },
        "variants": [
          "Döner af lam, oksekød eller kylling, og dürüm i rullet fladbrød."
        ],
        "serving": [
          "Servér med løg, tomat og ønsket sauce."
        ],
        "commonMistakes": [
          "Overfyld ikke stegepanden, og brug ikke rå marinade som sauce."
        ]
      }
    },
    "fi": {
      "summary": "Turkkilainen kebab, jonka liha paistetaan pyörivässä pystysuorassa vartaassa.",
      "body": {
        "overview": "Lihaa leikataan ohuiksi viipaleiksi sitä mukaa kuin pinta kypsyy.",
        "history": "Döner on vakiintunut turkkilainen liha- ja katuruokaperinne, ja sitä tarjotaan myös lautasannoksena.",
        "flavor": "Paahteinen, mehukas ja mausteinen.",
        "technique": "Kotiversiossa ohuet lihaviipaleet paistetaan kuumalla pannulla eikä pyörivässä vartaassa.",
        "essentials": [
          "600 g luutonta kanan reisilihaa",
          "2 rkl jogurttia",
          "1 rkl öljyä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30 min + marinointi",
          "ingredients": [
            "600 g luutonta kanan reisilihaa",
            "2 rkl jogurttia",
            "1 rkl öljyä",
            "paprikajauhetta",
            "juustokuminaa",
            "valkosipulia",
            "suolaa",
            "leipää ja salaattia"
          ],
          "steps": [
            "Leikkaa kana ohuiksi suikaleiksi.",
            "Marinoi jogurtin, öljyn ja mausteiden kanssa jääkaapissa.",
            "Paista pienissä erissä kovalla lämmöllä läpikypsäksi.",
            "Tarjoa leivän sisällä tai lautasella salaatin kanssa."
          ]
        },
        "variants": [
          "Döneriä lampaasta, naudasta tai kanasta sekä dürüm käärityssä ohutleivässä."
        ],
        "serving": [
          "Tarjoa sipulin, tomaatin ja haluamasi kastikkeen kanssa."
        ],
        "commonMistakes": [
          "Älä täytä pannua liikaa äläkä käytä raakaa marinadia kastikkeena."
        ]
      }
    },
    "is": {
      "summary": "Tyrkneskur kebab úr kjöti sem steikt er á lóðréttum snúningsspjóti.",
      "body": {
        "overview": "Kjötið er skorið af í þunnar sneiðar eftir því sem yfirborðið steikist.",
        "history": "Döner er rótgróin tyrknesk kjöt- og götumatarhefð og er einnig borinn fram á diski.",
        "flavor": "Ristað, safaríkt og kryddað.",
        "technique": "Í heimaútgáfunni eru þunnar kjötsneiðar steiktar á heitri pönnu í stað snúningsspjóts.",
        "essentials": [
          "600 g úrbeinuð kjúklingalæri",
          "2 msk jógúrt",
          "1 msk olía"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30 mín. + marinering",
          "ingredients": [
            "600 g úrbeinuð kjúklingalæri",
            "2 msk jógúrt",
            "1 msk olía",
            "paprikuduft",
            "kúmen (cumin)",
            "hvítlaukur",
            "salt",
            "brauð og salat"
          ],
          "steps": [
            "Skerið kjúklinginn í þunnar ræmur.",
            "Marinerið með jógúrti, olíu og kryddi í ísskáp.",
            "Steikið í litlum skömmtum við háan hita þar til kjúklingurinn er gegnsteiktur.",
            "Berið fram í brauði eða á diski með salati."
          ]
        },
        "variants": [
          "Döner úr lamba-, nauta- eða kjúklingakjöti og dürüm í upprúlluðu flatbrauði."
        ],
        "serving": [
          "Berið fram með lauk, tómötum og sósu að eigin vali."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki steikarpönnuna og notið ekki hráa marineringu sem sósu."
        ]
      }
    }
  },
  "kofte": {
    "nn": {
      "summary": "Tyrkiske kjøtbollar eller kjøtkaker, ofte grilla.",
      "body": {
        "overview": "Kjøtdeig blir forma med lauk og krydder, og samansetjinga varierer regionalt.",
        "history": "Tyrkia har ei rekkje lokale köfte-tradisjonar, mellom anna i Tekirdağ og Burdur.",
        "flavor": "Saftig, rista og aromatisk.",
        "technique": "Form jamne kaker og steik til gjennomsteikte.",
        "essentials": [
          "500 g kjøtdeig",
          "1 liten lauk",
          "2 ss brødsmular"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min",
          "ingredients": [
            "500 g kjøtdeig",
            "1 liten lauk",
            "2 ss brødsmular",
            "persille",
            "spisskummen",
            "pepar",
            "salt"
          ],
          "steps": [
            "Riv lauken og bland med kjøt og krydder.",
            "Form små, flate kjøtkaker.",
            "Lat kvile kjølig i 20 minutt.",
            "Grill eller steik i panne til gjennomsteikte."
          ]
        },
        "variants": [
          "Şiş köfte på spyd og İzmir köfte med tomatsaus."
        ],
        "serving": [
          "Server med salat, brød eller piyaz."
        ],
        "commonMistakes": [
          "Ikkje steik på så høg varme at utsida brenn før midten er ferdig."
        ]
      }
    },
    "sv": {
      "summary": "Turkiska köttbullar eller köttfärsbiffar, ofta grillade.",
      "body": {
        "overview": "Köttfärs formas med lök och kryddor, och sammansättningen varierar regionalt.",
        "history": "Turkiet har många lokala köftetraditioner, bland annat i Tekirdağ och Burdur.",
        "flavor": "Saftig, rostad och aromatisk.",
        "technique": "Forma jämna biffar och stek tills de är genomstekta.",
        "essentials": [
          "500 g köttfärs",
          "1 liten lök",
          "2 msk brödsmulor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min",
          "ingredients": [
            "500 g köttfärs",
            "1 liten lök",
            "2 msk brödsmulor",
            "persilja",
            "spiskummin",
            "peppar",
            "salt"
          ],
          "steps": [
            "Riv löken och blanda med kött och kryddor.",
            "Forma små, platta biffar.",
            "Låt vila kallt i 20 minuter.",
            "Grilla eller stek i panna tills biffarna är genomstekta."
          ]
        },
        "variants": [
          "Şiş köfte på spett och İzmir köfte med tomatsås."
        ],
        "serving": [
          "Servera med sallad, bröd eller piyaz."
        ],
        "commonMistakes": [
          "Stek inte på så hög värme att utsidan bränns innan mitten är klar."
        ]
      }
    },
    "da": {
      "summary": "Tyrkiske kødboller eller frikadeller, ofte grillede.",
      "body": {
        "overview": "Hakket kød formes med løg og krydderier, og sammensætningen varierer regionalt.",
        "history": "Tyrkiet har en række lokale köfte-traditioner, blandt andet i Tekirdağ og Burdur.",
        "flavor": "Saftig, ristet og aromatisk.",
        "technique": "Form ensartede bøffer, og steg dem gennemstegte.",
        "essentials": [
          "500 g hakket kød",
          "1 lille løg",
          "2 spsk brødkrummer"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min",
          "ingredients": [
            "500 g hakket kød",
            "1 lille løg",
            "2 spsk brødkrummer",
            "persille",
            "spidskommen",
            "peber",
            "salt"
          ],
          "steps": [
            "Riv løget, og bland med kød og krydderier.",
            "Form små, flade frikadeller.",
            "Lad hvile køligt i 20 minutter.",
            "Grill eller steg på en pande, til de er gennemstegte."
          ]
        },
        "variants": [
          "Şiş köfte på spyd og İzmir köfte med tomatsauce."
        ],
        "serving": [
          "Servér med salat, brød eller piyaz."
        ],
        "commonMistakes": [
          "Steg ikke ved så høj varme, at ydersiden brænder, før midten er færdig."
        ]
      }
    },
    "fi": {
      "summary": "Turkkilaisia lihapullia tai jauhelihapihvejä, usein grillattuina.",
      "body": {
        "overview": "Jauheliha muotoillaan sipulin ja mausteiden kanssa, ja koostumus vaihtelee alueittain.",
        "history": "Turkissa on monia paikallisia köfteperinteitä muun muassa Tekirdağissa ja Burdurissa.",
        "flavor": "Mehukas, paahteinen ja aromaattinen.",
        "technique": "Muotoile tasakokoisia pihvejä ja paista läpikypsiksi.",
        "essentials": [
          "500 g jauhelihaa",
          "1 pieni sipuli",
          "2 rkl korppujauhoja"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min",
          "ingredients": [
            "500 g jauhelihaa",
            "1 pieni sipuli",
            "2 rkl korppujauhoja",
            "persiljaa",
            "juustokuminaa",
            "pippuria",
            "suolaa"
          ],
          "steps": [
            "Raasta sipuli ja sekoita lihaan ja mausteisiin.",
            "Muotoile pieniä litteitä pihvejä.",
            "Anna levätä kylmässä 20 minuuttia.",
            "Grillaa tai paista pannulla läpikypsiksi."
          ]
        },
        "variants": [
          "Şiş köfte vartaassa ja İzmir köfte tomaattikastikkeessa."
        ],
        "serving": [
          "Tarjoa salaatin, leivän tai piyazin kanssa."
        ],
        "commonMistakes": [
          "Älä paista niin kovalla lämmöllä, että pinta palaa ennen kuin keskusta on kypsä."
        ]
      }
    },
    "is": {
      "summary": "Tyrkneskar kjötbollur eða kjötbuff, oft grilluð.",
      "body": {
        "overview": "Hakk er mótað með lauk og kryddi og samsetningin er mismunandi eftir svæðum.",
        "history": "Í Tyrklandi eru margar staðbundnar köfte-hefðir, meðal annars í Tekirdağ og Burdur.",
        "flavor": "Safaríkt, ristað og ilmandi.",
        "technique": "Mótið jafnstór buff og steikið þar til þau eru gegnsteikt.",
        "essentials": [
          "500 g hakk",
          "1 lítill laukur",
          "2 msk brauðmylsna"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín.",
          "ingredients": [
            "500 g hakk",
            "1 lítill laukur",
            "2 msk brauðmylsna",
            "steinselja",
            "kúmen (cumin)",
            "pipar",
            "salt"
          ],
          "steps": [
            "Rífið laukinn og blandið við kjöt og krydd.",
            "Mótið lítil, flöt kjötbuff.",
            "Látið hvíla í kæli í 20 mínútur.",
            "Grillið eða steikið á pönnu þar til buffin eru gegnsteikt."
          ]
        },
        "variants": [
          "Şiş köfte á spjóti og İzmir köfte með tómatsósu."
        ],
        "serving": [
          "Berið fram með salati, brauði eða piyaz."
        ],
        "commonMistakes": [
          "Steikið ekki við svo háan hita að yfirborðið brenni áður en miðjan er tilbúin."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
