import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave10 = {
  "gnocchi-al-pesto": {
    "nn": {
      "summary": "Mjuk potetgnocchi vend i basilikumpesto.",
      "body": {
        "overview": "Potetbaserte deigputer blir kombinerte med pesto av basilikum, pinjekjernar, ost og olivenolje.",
        "history": "Pesto alla genovese har røter i Liguria, medan gnocchi finst i mange italienske regionar.",
        "flavor": "Urtefrisk, nøtteaktig og mjuk.",
        "technique": "Bruk lite mjøl i potetdeigen og vend inn pestoen utan sterk varme.",
        "essentials": [
          "600 g mjølne poteter",
          "150 g kveitemjøl, omtrent",
          "1 egg"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 60 min",
          "ingredients": [
            "600 g mjølne poteter",
            "150 g kveitemjøl, omtrent",
            "1 egg",
            "40 g basilikum",
            "25 g pinjekjernar",
            "50 g parmesan",
            "1 kvitlauksfedd",
            "olivenolje"
          ],
          "steps": [
            "Kok potetene møre, skrell og mos dei.",
            "Bland varsamt med egg og akkurat nok mjøl til ein formbar deig.",
            "Rull ut, skjer i bitar og kok til dei flyt opp.",
            "Støyt eller miks pestoingrediensane og vend inn med litt kokevatn."
          ]
        },
        "variants": [
          "Pesto kan òg innehalde pecorino i tillegg til parmesan."
        ],
        "serving": [
          "Server med riven ost."
        ],
        "commonMistakes": [
          "Ikkje elt inn så mykje mjøl at gnocchiane blir tunge."
        ]
      }
    },
    "sv": {
      "summary": "Mjuka potatisgnocchi vända i basilikapesto.",
      "body": {
        "overview": "Potatisbaserade degkuddar kombineras med pesto av basilika, pinjenötter, ost och olivolja.",
        "history": "Pesto alla genovese har rötter i Ligurien, medan gnocchi finns i många italienska regioner.",
        "flavor": "Örtfrisk, nötig och mjuk.",
        "technique": "Använd lite mjöl i potatisdegen och vänd ner peston utan stark värme.",
        "essentials": [
          "600 g mjölig potatis",
          "150 g vetemjöl, ungefär",
          "1 ägg"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 60 min",
          "ingredients": [
            "600 g mjölig potatis",
            "150 g vetemjöl, ungefär",
            "1 ägg",
            "40 g basilika",
            "25 g pinjenötter",
            "50 g parmesan",
            "1 vitlöksklyfta",
            "olivolja"
          ],
          "steps": [
            "Koka potatisen mjuk, skala och mosa den.",
            "Blanda försiktigt med ägg och precis så mycket mjöl att degen kan formas.",
            "Rulla ut, skär i bitar och koka tills de flyter upp.",
            "Stöt eller mixa pestoingredienserna och vänd ner med lite kokvatten."
          ]
        },
        "variants": [
          "Pesto kan också innehålla pecorino utöver parmesan."
        ],
        "serving": [
          "Servera med riven ost."
        ],
        "commonMistakes": [
          "Knåda inte in så mycket mjöl att gnocchin blir tung."
        ]
      }
    },
    "da": {
      "summary": "Bløde kartoffelgnocchi vendt i basilikumpesto.",
      "body": {
        "overview": "Kartoffelbaserede dejpuder kombineres med pesto af basilikum, pinjekerner, ost og olivenolie.",
        "history": "Pesto alla genovese har rødder i Ligurien, mens gnocchi findes i mange italienske regioner.",
        "flavor": "Urtefrisk, nøddeagtig og blød.",
        "technique": "Brug lidt mel i kartoffeldejen, og vend pestoen i uden kraftig varme.",
        "essentials": [
          "600 g melede kartofler",
          "150 g hvedemel, omtrent",
          "1 æg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 60 min",
          "ingredients": [
            "600 g melede kartofler",
            "150 g hvedemel, omtrent",
            "1 æg",
            "40 g basilikum",
            "25 g pinjekerner",
            "50 g parmesan",
            "1 fed hvidløg",
            "olivenolie"
          ],
          "steps": [
            "Kog kartoflerne møre, skræl og mos dem.",
            "Bland forsigtigt med æg og netop nok mel til en formbar dej.",
            "Rul ud, skær i stykker, og kog, til de flyder op.",
            "Stød eller blend pestoingredienserne, og vend dem i med lidt kogevand."
          ]
        },
        "variants": [
          "Pesto kan også indeholde pecorino ud over parmesan."
        ],
        "serving": [
          "Servér med revet ost."
        ],
        "commonMistakes": [
          "Ælt ikke så meget mel i, at gnocchierne bliver tunge."
        ]
      }
    },
    "fi": {
      "summary": "Pehmeitä perunagnoccheja basilikapestossa.",
      "body": {
        "overview": "Perunataikinatyynyt yhdistetään basilikasta, pinjansiemenistä, juustosta ja oliiviöljystä tehtyyn pestoon.",
        "history": "Pesto alla genovesen juuret ovat Liguriassa, kun taas gnoccheja on monilla Italian alueilla.",
        "flavor": "Yrttisen raikas, pähkinäinen ja pehmeä.",
        "technique": "Käytä perunataikinaan vähän jauhoja ja sekoita pesto joukkoon kuumentamatta voimakkaasti.",
        "essentials": [
          "600 g jauhoisia perunoita",
          "150 g vehnäjauhoja, suunnilleen",
          "1 kananmuna"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 60 min",
          "ingredients": [
            "600 g jauhoisia perunoita",
            "150 g vehnäjauhoja, suunnilleen",
            "1 kananmuna",
            "40 g basilikaa",
            "25 g pinjansiemeniä",
            "50 g parmesaania",
            "1 valkosipulinkynsi",
            "oliiviöljyä"
          ],
          "steps": [
            "Keitä perunat pehmeiksi, kuori ja soseuta ne.",
            "Sekoita varovasti kananmunaan ja juuri sen verran jauhoja, että taikina on muotoiltavaa.",
            "Rullaa taikina, leikkaa paloiksi ja keitä, kunnes palat nousevat pintaan.",
            "Survo tai soseuta peston ainekset ja sekoita joukkoon hieman keitinvettä."
          ]
        },
        "variants": [
          "Pesto voi sisältää parmesaanin lisäksi pecorinoa."
        ],
        "serving": [
          "Tarjoa juustoraasteen kanssa."
        ],
        "commonMistakes": [
          "Älä vaivaa joukkoon niin paljon jauhoja, että gnoccheista tulee raskaita."
        ]
      }
    },
    "is": {
      "summary": "Mjúkt kartöflugnocchi blandað við basilíkupestó.",
      "body": {
        "overview": "Kartöfludeigskoddar eru bornir fram með pestói úr basilíku, furuhnetum, osti og ólífuolíu.",
        "history": "Pesto alla genovese á rætur í Liguríu en gnocchi er til í mörgum héruðum Ítalíu.",
        "flavor": "Ferskt kryddjurtabragð, hnetukeimur og mjúk áferð.",
        "technique": "Notið lítið hveiti í kartöfludeigið og blandið pestóinu saman við án mikils hita.",
        "essentials": [
          "600 g mjölmiklar kartöflur",
          "150 g hveiti, um það bil",
          "1 egg"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 60 mín.",
          "ingredients": [
            "600 g mjölmiklar kartöflur",
            "150 g hveiti, um það bil",
            "1 egg",
            "40 g basilíka",
            "25 g furuhnetur",
            "50 g parmesan",
            "1 hvítlauksrif",
            "ólífuolía"
          ],
          "steps": [
            "Sjóðið kartöflurnar þar til þær eru mjúkar, afhýðið og stappið.",
            "Blandið varlega saman við egg og rétt nægu hveiti til að móta deigið.",
            "Rúllið út, skerið í bita og sjóðið þar til þeir fljóta upp.",
            "Steytið eða maukið pestóhráefnin og blandið saman við með smá suðuvatni."
          ]
        },
        "variants": [
          "Pestó getur einnig innihaldið pecorino auk parmesan."
        ],
        "serving": [
          "Berið fram með rifnum osti."
        ],
        "commonMistakes": [
          "Hnoðið ekki svo mikið hveiti í deigið að gnocchi verði þungt."
        ]
      }
    }
  },
  "tiramisu": {
    "nn": {
      "summary": "Italiensk dessert med kaffi, savoiardi, mascarpone og kakao.",
      "body": {
        "overview": "Kjeks blir dyppa kort i kaffi og lagde lagvis med mascarponekrem.",
        "history": "Tiramisu er særleg knytt til Nordaust-Italia, og opphavet er omdiskutert.",
        "flavor": "Kremete, søtleg og bittersøt frå kaffi og kakao.",
        "technique": "Bruk avkjølt kaffi og lat desserten stivne i kjøleskap.",
        "essentials": [
          "250 g savoiardi",
          "500 g mascarpone",
          "250 ml kremfløyte"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 25 min + 4 timar kjøling",
          "ingredients": [
            "250 g savoiardi",
            "500 g mascarpone",
            "250 ml kremfløyte",
            "70 g sukker",
            "250 ml sterk kaffi",
            "kakao"
          ],
          "steps": [
            "Pisk fløyte og sukker og vend varsamt inn mascarpone.",
            "Dypp kjeksane raskt i kald kaffi.",
            "Legg kjeks og krem lagvis i ei form.",
            "Avkjøl i minst fire timar og sikt kakao over før servering."
          ]
        },
        "variants": [
          "Denne heimevarianten er utan rå egg, medan klassiske variantar ofte brukar egg."
        ],
        "serving": [
          "Server kald i porsjonar."
        ],
        "commonMistakes": [
          "Ikkje bløytlegg kjeksane så lenge at dei går i oppløysing."
        ]
      }
    },
    "sv": {
      "summary": "Italiensk dessert med kaffe, savoiardi, mascarpone och kakao.",
      "body": {
        "overview": "Kex doppas kort i kaffe och varvas med mascarponekräm.",
        "history": "Tiramisu förknippas särskilt med nordöstra Italien, och ursprunget är omdiskuterat.",
        "flavor": "Krämig, sötaktig och bittersöt av kaffe och kakao.",
        "technique": "Använd avsvalnat kaffe och låt desserten stelna i kylskåp.",
        "essentials": [
          "250 g savoiardi",
          "500 g mascarpone",
          "250 ml vispgrädde"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 25 min + 4 timmars kylning",
          "ingredients": [
            "250 g savoiardi",
            "500 g mascarpone",
            "250 ml vispgrädde",
            "70 g socker",
            "250 ml starkt kaffe",
            "kakao"
          ],
          "steps": [
            "Vispa grädde och socker och vänd försiktigt ner mascarpone.",
            "Doppa kexen snabbt i kallt kaffe.",
            "Varva kex och kräm i en form.",
            "Kyl i minst fyra timmar och sikta över kakao före servering."
          ]
        },
        "variants": [
          "Den här hemmavarianten är utan råa ägg, medan klassiska varianter ofta använder ägg."
        ],
        "serving": [
          "Servera kall i portioner."
        ],
        "commonMistakes": [
          "Blötlägg inte kexen så länge att de löses upp."
        ]
      }
    },
    "da": {
      "summary": "Italiensk dessert med kaffe, savoiardi, mascarpone og kakao.",
      "body": {
        "overview": "Kiks dyppes kort i kaffe og lægges lagvis med mascarponecreme.",
        "history": "Tiramisu forbindes især med det nordøstlige Italien, og oprindelsen er omdiskuteret.",
        "flavor": "Cremet, sødlig og bittersød fra kaffe og kakao.",
        "technique": "Brug afkølet kaffe, og lad desserten sætte sig i køleskab.",
        "essentials": [
          "250 g savoiardi",
          "500 g mascarpone",
          "250 ml piskefløde"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 25 min + 4 timers køling",
          "ingredients": [
            "250 g savoiardi",
            "500 g mascarpone",
            "250 ml piskefløde",
            "70 g sukker",
            "250 ml stærk kaffe",
            "kakao"
          ],
          "steps": [
            "Pisk fløde og sukker, og vend forsigtigt mascarpone i.",
            "Dyp hurtigt kiksene i kold kaffe.",
            "Læg kiks og creme lagvis i et fad.",
            "Køl i mindst fire timer, og sigt kakao over før servering."
          ]
        },
        "variants": [
          "Denne hjemmevariant er uden rå æg, mens klassiske varianter ofte bruger æg."
        ],
        "serving": [
          "Servér kold i portioner."
        ],
        "commonMistakes": [
          "Læg ikke kiksene så længe i blød, at de går i opløsning."
        ]
      }
    },
    "fi": {
      "summary": "Italialainen jälkiruoka, jossa on kahvia, savoiardikeksejä, mascarponea ja kaakaota.",
      "body": {
        "overview": "Keksit kastetaan nopeasti kahviin ja ladotaan kerroksittain mascarponekreemin kanssa.",
        "history": "Tiramisu yhdistetään erityisesti Koillis-Italiaan, ja sen alkuperästä kiistellään.",
        "flavor": "Kermainen, makeahko ja kahvin sekä kaakaon ansiosta karvasmakea.",
        "technique": "Käytä jäähdytettyä kahvia ja anna jälkiruoan jähmettyä jääkaapissa.",
        "essentials": [
          "250 g savoiardikeksejä",
          "500 g mascarponea",
          "250 ml kuohukermaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 25 min + 4 tunnin jäähdytys",
          "ingredients": [
            "250 g savoiardikeksejä",
            "500 g mascarponea",
            "250 ml kuohukermaa",
            "70 g sokeria",
            "250 ml vahvaa kahvia",
            "kaakaota"
          ],
          "steps": [
            "Vatkaa kerma ja sokeri ja kääntele mascarpone varovasti joukkoon.",
            "Kasta keksit nopeasti kylmään kahviin.",
            "Lado keksit ja kreemi kerroksittain vuokaan.",
            "Jäähdytä vähintään neljä tuntia ja siivilöi kaakao päälle ennen tarjoilua."
          ]
        },
        "variants": [
          "Tässä kotiversiossa ei käytetä raakoja kananmunia, mutta klassisissa muunnelmissa käytetään usein munia."
        ],
        "serving": [
          "Tarjoa kylmänä annoksina."
        ],
        "commonMistakes": [
          "Älä liota keksejä niin pitkään, että ne hajoavat."
        ]
      }
    },
    "is": {
      "summary": "Ítalskur eftirréttur með kaffi, savoiardi-kexi, mascarpone og kakói.",
      "body": {
        "overview": "Kexinu er dýft stutt í kaffi og það lagt í lög með mascarpone-kremi.",
        "history": "Tiramisu tengist einkum norðausturhluta Ítalíu og uppruninn er umdeildur.",
        "flavor": "Rjómakennt, sætlegt og beisksætt af kaffi og kakói.",
        "technique": "Notið kælt kaffi og látið eftirréttinn stífna í ísskáp.",
        "essentials": [
          "250 g savoiardi-kex",
          "500 g mascarpone",
          "250 ml þeytirjómi"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 25 mín. + 4 klst. kæling",
          "ingredients": [
            "250 g savoiardi-kex",
            "500 g mascarpone",
            "250 ml þeytirjómi",
            "70 g sykur",
            "250 ml sterkt kaffi",
            "kakó"
          ],
          "steps": [
            "Þeytið rjóma og sykur og blandið mascarpone varlega saman við.",
            "Dýfið kexinu hratt í kalt kaffi.",
            "Leggið kex og krem í lög í mót.",
            "Kælið í að minnsta kosti fjórar klukkustundir og sigtið kakó yfir fyrir framreiðslu."
          ]
        },
        "variants": [
          "Þessi heimaútgáfa er án hrárra eggja en klassísk afbrigði innihalda oft egg."
        ],
        "serving": [
          "Berið fram kalt í skömmtum."
        ],
        "commonMistakes": [
          "Leggið kexið ekki svo lengi í bleyti að það leysist upp."
        ]
      }
    }
  },
  "focaccia": {
    "nn": {
      "summary": "Italiensk flatbrød med olivenolje, ofte toppa med salt.",
      "body": {
        "overview": "Ein heva deig blir pressa ut i ei olja form og får særmerkte groper.",
        "history": "Focaccia finst i mange italienske regionar, og den genovesiske varianten er særleg kjend.",
        "flavor": "Mjukt, luftig og salt med gyllen skorpe.",
        "technique": "Lat deigen heve godt og bruk olivenolje i forma.",
        "essentials": [
          "500 g kveitemjøl",
          "380 ml vatn",
          "5 g tørrgjær"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min + heving",
          "ingredients": [
            "500 g kveitemjøl",
            "380 ml vatn",
            "5 g tørrgjær",
            "10 g salt",
            "olivenolje",
            "flaksalt"
          ],
          "steps": [
            "Bland mjøl, vatn, gjær og salt til ein klissete deig.",
            "Lat heve til luftig, gjerne med nokre brettingar undervegs.",
            "Fordel i olja form og lat etterheve.",
            "Lag groper med olja fingrar, dryp over olje og strø på salt.",
            "Steik ved 220 °C til gyllen."
          ]
        },
        "variants": [
          "Focaccia barese blir ofte toppa med tomatar og oliven."
        ],
        "serving": [
          "Server som brød til måltidet eller som mellommåltid."
        ],
        "commonMistakes": [
          "Ikkje press ut all lufta under forminga."
        ]
      }
    },
    "sv": {
      "summary": "Italienskt tunnbröd med olivolja, ofta toppat med salt.",
      "body": {
        "overview": "En jäst deg trycks ut i en oljad form och får karakteristiska gropar.",
        "history": "Focaccia finns i många italienska regioner, och den genuesiska varianten är särskilt känd.",
        "flavor": "Mjukt, luftigt och salt med gyllene skorpa.",
        "technique": "Låt degen jäsa ordentligt och använd olivolja i formen.",
        "essentials": [
          "500 g vetemjöl",
          "380 ml vatten",
          "5 g torrjäst"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min + jäsning",
          "ingredients": [
            "500 g vetemjöl",
            "380 ml vatten",
            "5 g torrjäst",
            "10 g salt",
            "olivolja",
            "flingsalt"
          ],
          "steps": [
            "Blanda mjöl, vatten, jäst och salt till en klibbig deg.",
            "Låt jäsa tills degen är luftig, gärna med några vikningar under tiden.",
            "Fördela i oljad form och låt jäsa igen.",
            "Gör gropar med oljade fingrar, ringla över olja och strö på salt.",
            "Grädda vid 220 °C tills brödet är gyllene."
          ]
        },
        "variants": [
          "Focaccia barese toppas ofta med tomater och oliver."
        ],
        "serving": [
          "Servera som bröd till måltiden eller som mellanmål."
        ],
        "commonMistakes": [
          "Tryck inte ut all luft när degen formas."
        ]
      }
    },
    "da": {
      "summary": "Italiensk fladbrød med olivenolie, ofte toppet med salt.",
      "body": {
        "overview": "En hævet dej trykkes ud i et olieret fad og får karakteristiske fordybninger.",
        "history": "Focaccia findes i mange italienske regioner, og den genovesiske variant er især kendt.",
        "flavor": "Blødt, luftigt og salt med gylden skorpe.",
        "technique": "Lad dejen hæve godt, og brug olivenolie i formen.",
        "essentials": [
          "500 g hvedemel",
          "380 ml vand",
          "5 g tørgær"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min + hævning",
          "ingredients": [
            "500 g hvedemel",
            "380 ml vand",
            "5 g tørgær",
            "10 g salt",
            "olivenolie",
            "flagesalt"
          ],
          "steps": [
            "Bland mel, vand, gær og salt til en klistret dej.",
            "Lad hæve, til dejen er luftig, gerne med nogle foldninger undervejs.",
            "Fordel i en olieret form, og lad efterhæve.",
            "Lav fordybninger med olierede fingre, dryp olie over, og drys salt på.",
            "Bag ved 220 °C, til brødet er gyldent."
          ]
        },
        "variants": [
          "Focaccia barese toppes ofte med tomater og oliven."
        ],
        "serving": [
          "Servér som brød til måltidet eller som mellemmåltid."
        ],
        "commonMistakes": [
          "Pres ikke al luften ud under formningen."
        ]
      }
    },
    "fi": {
      "summary": "Italialainen oliiviöljyä sisältävä litteä leipä, jonka päälle ripotellaan usein suolaa.",
      "body": {
        "overview": "Kohonnut taikina painellaan öljyttyyn vuokaan, ja siihen tehdään tunnusomaisia kuoppia.",
        "history": "Focacciaa valmistetaan monilla Italian alueilla, ja genovalainen muunnelma on erityisen tunnettu.",
        "flavor": "Pehmeä, ilmava ja suolainen, kullanruskea kuori.",
        "technique": "Anna taikinan kohota hyvin ja käytä vuoassa oliiviöljyä.",
        "essentials": [
          "500 g vehnäjauhoja",
          "380 ml vettä",
          "5 g kuivahiivaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min + kohotus",
          "ingredients": [
            "500 g vehnäjauhoja",
            "380 ml vettä",
            "5 g kuivahiivaa",
            "10 g suolaa",
            "oliiviöljyä",
            "hiutalesuolaa"
          ],
          "steps": [
            "Sekoita jauhot, vesi, hiiva ja suola tahmeaksi taikinaksi.",
            "Anna kohota ilmavaksi, halutessasi taittele taikinaa muutaman kerran kohotuksen aikana.",
            "Levitä öljyttyyn vuokaan ja anna kohota uudelleen.",
            "Painele kuoppia öljytyillä sormilla, valuta päälle öljyä ja ripottele suolaa.",
            "Paista 220 °C:ssa kullanruskeaksi."
          ]
        },
        "variants": [
          "Focaccia barese päällystetään usein tomaateilla ja oliiveilla."
        ],
        "serving": [
          "Tarjoa leipänä aterialla tai välipalana."
        ],
        "commonMistakes": [
          "Älä paina kaikkea ilmaa pois taikinasta muotoilun aikana."
        ]
      }
    },
    "is": {
      "summary": "Ítalskt flatbrauð með ólífuolíu, oft með salti ofan á.",
      "body": {
        "overview": "Heft deig er þrýst út í olíuborið mót og í það eru gerðar einkennandi dældir.",
        "history": "Focaccia er til í mörgum héruðum Ítalíu og genúska afbrigðið er sérstaklega þekkt.",
        "flavor": "Mjúkt, loftkennt og salt með gullinni skorpu.",
        "technique": "Látið deigið hefast vel og notið ólífuolíu í mótið.",
        "essentials": [
          "500 g hveiti",
          "380 ml vatn",
          "5 g þurrger"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín. + hefing",
          "ingredients": [
            "500 g hveiti",
            "380 ml vatn",
            "5 g þurrger",
            "10 g salt",
            "ólífuolía",
            "flögusalt"
          ],
          "steps": [
            "Blandið hveiti, vatni, geri og salti í klístrað deig.",
            "Látið hefast þar til það er loftkennt, gjarnan með nokkrum samanbrotum á meðan.",
            "Dreifið í olíuborið mót og látið hefast aftur.",
            "Gerið dældir með olíubornum fingrum, dreypið olíu yfir og stráið salti á.",
            "Bakið við 220 °C þar til brauðið er gullið."
          ]
        },
        "variants": [
          "Focaccia barese er oft með tómötum og ólífum ofan á."
        ],
        "serving": [
          "Berið fram með máltíð eða sem millimál."
        ],
        "commonMistakes": [
          "Þrýstið ekki öllu loftinu úr deiginu við mótun."
        ]
      }
    }
  },
  "tempura": {
    "nn": {
      "summary": "Japansk frityrrett med sjømat eller grønsaker i lett, sprø røre.",
      "body": {
        "overview": "Råvarene blir dyppa i kald mjølrøre og friterte raskt.",
        "history": "Tempura blei utvikla i Japan med historiske samband til portugisisk mattradisjon.",
        "flavor": "Lett, sprø og mild.",
        "technique": "Bland røra kort og hald henne kald.",
        "essentials": [
          "200 g reker",
          "200 g grønsaker",
          "100 g kveitemjøl"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–50 min",
          "ingredients": [
            "200 g reker",
            "200 g grønsaker",
            "100 g kveitemjøl",
            "150 ml iskaldt vatn",
            "1 egg",
            "frityrolje"
          ],
          "steps": [
            "Tørk råvarene godt.",
            "Bland egg, vatn og mjøl kort.",
            "Dypp råvarene i røra.",
            "Friter i små omgangar ved 170–180 °C til dei er gjennomsteikte og sprø."
          ]
        },
        "variants": [
          "Ebi tempura med reker og yasai tempura med grønsaker."
        ],
        "serving": [
          "Server med tentsuyu eller salt."
        ],
        "commonMistakes": [
          "Ikkje arbeid for mykje med røra."
        ]
      }
    },
    "sv": {
      "summary": "Japansk frityrrätt med fisk, skaldjur eller grönsaker i lätt, krispig smet.",
      "body": {
        "overview": "Råvarorna doppas i kall mjölsmet och friteras snabbt.",
        "history": "Tempura utvecklades i Japan med historiska kopplingar till portugisisk mattradition.",
        "flavor": "Lätt, krispig och mild.",
        "technique": "Blanda smeten kort och håll den kall.",
        "essentials": [
          "200 g räkor",
          "200 g grönsaker",
          "100 g vetemjöl"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–50 min",
          "ingredients": [
            "200 g räkor",
            "200 g grönsaker",
            "100 g vetemjöl",
            "150 ml iskallt vatten",
            "1 ägg",
            "frityrolja"
          ],
          "steps": [
            "Torka råvarorna ordentligt.",
            "Blanda ägg, vatten och mjöl kort.",
            "Doppa råvarorna i smeten.",
            "Fritera i små omgångar vid 170–180 °C tills de är genomstekta och krispiga."
          ]
        },
        "variants": [
          "Ebi tempura med räkor och yasai tempura med grönsaker."
        ],
        "serving": [
          "Servera med tentsuyu eller salt."
        ],
        "commonMistakes": [
          "Arbeta inte smeten för mycket."
        ]
      }
    },
    "da": {
      "summary": "Japansk fritureret med fisk og skaldyr eller grøntsager i let, sprød dej.",
      "body": {
        "overview": "Råvarerne dyppes i kold meldej og friteres hurtigt.",
        "history": "Tempura blev udviklet i Japan med historiske forbindelser til portugisisk madtradition.",
        "flavor": "Let, sprød og mild.",
        "technique": "Bland dejen kort, og hold den kold.",
        "essentials": [
          "200 g rejer",
          "200 g grøntsager",
          "100 g hvedemel"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–50 min",
          "ingredients": [
            "200 g rejer",
            "200 g grøntsager",
            "100 g hvedemel",
            "150 ml iskoldt vand",
            "1 æg",
            "fritureolie"
          ],
          "steps": [
            "Tør råvarerne godt.",
            "Bland æg, vand og mel kort.",
            "Dyp råvarerne i dejen.",
            "Fritér i små omgange ved 170–180 °C, til de er gennemtilberedte og sprøde."
          ]
        },
        "variants": [
          "Ebi tempura med rejer og yasai tempura med grøntsager."
        ],
        "serving": [
          "Servér med tentsuyu eller salt."
        ],
        "commonMistakes": [
          "Rør ikke dejen for meget."
        ]
      }
    },
    "fi": {
      "summary": "Japanilainen uppopaistettu ruoka, jossa on mereneläviä tai kasviksia kevyessä, rapeassa taikinakuoressa.",
      "body": {
        "overview": "Raaka-aineet kastetaan kylmään jauhotaikinaan ja uppopaistetaan nopeasti.",
        "history": "Tempura kehittyi Japanissa, ja sillä on historiallisia yhteyksiä portugalilaiseen ruokaperinteeseen.",
        "flavor": "Kevyt, rapea ja mieto.",
        "technique": "Sekoita taikinaa lyhyesti ja pidä se kylmänä.",
        "essentials": [
          "200 g katkarapuja",
          "200 g kasviksia",
          "100 g vehnäjauhoja"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–50 min",
          "ingredients": [
            "200 g katkarapuja",
            "200 g kasviksia",
            "100 g vehnäjauhoja",
            "150 ml jääkylmää vettä",
            "1 kananmuna",
            "uppopaistoöljyä"
          ],
          "steps": [
            "Kuivaa raaka-aineet hyvin.",
            "Sekoita kananmuna, vesi ja jauhot nopeasti.",
            "Kasta raaka-aineet taikinaan.",
            "Uppopaista pienissä erissä 170–180 °C:ssa läpikypsiksi ja rapeiksi."
          ]
        },
        "variants": [
          "Ebi tempura katkaravuilla ja yasai tempura kasviksilla."
        ],
        "serving": [
          "Tarjoa tentsuyun tai suolan kanssa."
        ],
        "commonMistakes": [
          "Älä sekoita taikinaa liikaa."
        ]
      }
    },
    "is": {
      "summary": "Japanskur djúpsteiktur réttur með sjávarfangi eða grænmeti í léttu, stökku deigi.",
      "body": {
        "overview": "Hráefnunum er dýft í kalt hveitideig og þau djúpsteikt hratt.",
        "history": "Tempura þróaðist í Japan með sögulegum tengslum við portúgalska matarhefð.",
        "flavor": "Létt, stökkt og milt.",
        "technique": "Blandið deiginu stutt og haldið því köldu.",
        "essentials": [
          "200 g rækjur",
          "200 g grænmeti",
          "100 g hveiti"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–50 mín.",
          "ingredients": [
            "200 g rækjur",
            "200 g grænmeti",
            "100 g hveiti",
            "150 ml ískalt vatn",
            "1 egg",
            "djúpsteikingarolía"
          ],
          "steps": [
            "Þerrið hráefnin vel.",
            "Blandið eggi, vatni og hveiti saman í stutta stund.",
            "Dýfið hráefnunum í deigið.",
            "Djúpsteikið í litlum skömmtum við 170–180 °C þar til þau eru gegnsteikt og stökk."
          ]
        },
        "variants": [
          "Ebi tempura með rækjum og yasai tempura með grænmeti."
        ],
        "serving": [
          "Berið fram með tentsuyu eða salti."
        ],
        "commonMistakes": [
          "Hrærið deigið ekki of mikið."
        ]
      }
    }
  },
  "okonomiyaki": {
    "nn": {
      "summary": "Japansk matpannekake med kål, egg og ulikt fyll.",
      "body": {
        "overview": "Osaka-varianten blandar kål i røra, medan Hiroshima-varianten ofte blir bygd i lag.",
        "history": "Retten er særleg knytt til Osaka og Hiroshima.",
        "flavor": "Saftig, rista og søt-salt frå sausen.",
        "technique": "Steik på middels varme til midten er ferdig.",
        "essentials": [
          "250 g kål",
          "150 g kveitemjøl",
          "150 ml dashi"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–50 min",
          "ingredients": [
            "250 g kål",
            "150 g kveitemjøl",
            "150 ml dashi",
            "2 egg",
            "150 g tynne svinekjøtskiver",
            "okonomiyakisaus",
            "majones"
          ],
          "steps": [
            "Bland mjøl, dashi og egg.",
            "Vend inn finsnitta kål.",
            "Form pannekaker i olja panne og legg kjøt på toppen.",
            "Snu og steik til kjøt og røre er gjennomsteikte."
          ]
        },
        "variants": [
          "Hiroshima-stil med lag og nudlar."
        ],
        "serving": [
          "Topp med saus, majones og gjerne bonito og aonori."
        ],
        "commonMistakes": [
          "Ikkje press pannekaka flat under steiking."
        ]
      }
    },
    "sv": {
      "summary": "Japansk matpannkaka med kål, ägg och olika fyllningar.",
      "body": {
        "overview": "Osakavarianten blandar kål i smeten, medan Hiroshimavarianten ofta byggs i lager.",
        "history": "Rätten förknippas särskilt med Osaka och Hiroshima.",
        "flavor": "Saftig, rostad och sötsalt av såsen.",
        "technique": "Stek på medelvärme tills mitten är klar.",
        "essentials": [
          "250 g kål",
          "150 g vetemjöl",
          "150 ml dashi"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–50 min",
          "ingredients": [
            "250 g kål",
            "150 g vetemjöl",
            "150 ml dashi",
            "2 ägg",
            "150 g tunna fläskskivor",
            "okonomiyakisås",
            "majonnäs"
          ],
          "steps": [
            "Blanda mjöl, dashi och ägg.",
            "Vänd ner finstrimlad kål.",
            "Forma pannkakor i oljad panna och lägg köttet ovanpå.",
            "Vänd och stek tills kött och smet är genomstekta."
          ]
        },
        "variants": [
          "Hiroshimastil med lager och nudlar."
        ],
        "serving": [
          "Toppa med sås, majonnäs och gärna bonito och aonori."
        ],
        "commonMistakes": [
          "Tryck inte pannkakan platt under stekningen."
        ]
      }
    },
    "da": {
      "summary": "Japansk madpandekage med kål, æg og forskelligt fyld.",
      "body": {
        "overview": "Osakavarianten blander kål i dejen, mens Hiroshimavarianten ofte bygges i lag.",
        "history": "Retten forbindes især med Osaka og Hiroshima.",
        "flavor": "Saftig, ristet og sød-salt fra saucen.",
        "technique": "Steg ved middel varme, til midten er færdig.",
        "essentials": [
          "250 g kål",
          "150 g hvedemel",
          "150 ml dashi"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–50 min",
          "ingredients": [
            "250 g kål",
            "150 g hvedemel",
            "150 ml dashi",
            "2 æg",
            "150 g tynde skiver svinekød",
            "okonomiyakisauce",
            "mayonnaise"
          ],
          "steps": [
            "Bland mel, dashi og æg.",
            "Vend fintsnittet kål i.",
            "Form pandekager på en olieret pande, og læg kød ovenpå.",
            "Vend og steg, til kød og dej er gennemstegt."
          ]
        },
        "variants": [
          "Hiroshimastil med lag og nudler."
        ],
        "serving": [
          "Top med sauce, mayonnaise og gerne bonito og aonori."
        ],
        "commonMistakes": [
          "Pres ikke pandekagen flad under stegningen."
        ]
      }
    },
    "fi": {
      "summary": "Japanilainen suolainen pannukakku, jossa on kaalia, kananmunaa ja erilaisia täytteitä.",
      "body": {
        "overview": "Osakan muunnelmassa kaali sekoitetaan taikinaan, kun taas Hiroshiman muunnelma kootaan usein kerroksittain.",
        "history": "Ruoka yhdistetään erityisesti Osakaan ja Hiroshimaan.",
        "flavor": "Mehukas, paahteinen ja kastikkeen ansiosta makeansuolainen.",
        "technique": "Paista keskilämmöllä, kunnes keskusta on kypsä.",
        "essentials": [
          "250 g kaalia",
          "150 g vehnäjauhoja",
          "150 ml dashilientä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–50 min",
          "ingredients": [
            "250 g kaalia",
            "150 g vehnäjauhoja",
            "150 ml dashilientä",
            "2 kananmunaa",
            "150 g ohuita porsaanlihaviipaleita",
            "okonomiyaki-kastiketta",
            "majoneesia"
          ],
          "steps": [
            "Sekoita jauhot, dashi ja kananmunat.",
            "Kääntele hienoksi suikaloitu kaali joukkoon.",
            "Muotoile pannukakut öljytylle pannulle ja aseta liha päälle.",
            "Käännä ja paista liha sekä taikina läpikypsiksi."
          ]
        },
        "variants": [
          "Hiroshiman tyyli, jossa on kerroksia ja nuudeleita."
        ],
        "serving": [
          "Viimeistele kastikkeella, majoneesilla ja halutessasi bonitolla ja aonorilla."
        ],
        "commonMistakes": [
          "Älä paina pannukakkua litteäksi paistamisen aikana."
        ]
      }
    },
    "is": {
      "summary": "Japönsk matarpönnukaka með káli, eggjum og ýmsu fylliefni.",
      "body": {
        "overview": "Í Osaka-afbrigðinu er káli blandað í deigið en Hiroshima-afbrigðið er oft sett saman í lögum.",
        "history": "Rétturinn tengist einkum Osaka og Hiroshima.",
        "flavor": "Safaríkt, ristað og sætsalt af sósunni.",
        "technique": "Steikið við miðlungshita þar til miðjan er elduð.",
        "essentials": [
          "250 g kál",
          "150 g hveiti",
          "150 ml dashi"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–50 mín.",
          "ingredients": [
            "250 g kál",
            "150 g hveiti",
            "150 ml dashi",
            "2 egg",
            "150 g þunnar svínakjötssneiðar",
            "okonomiyaki-sósa",
            "majónes"
          ],
          "steps": [
            "Blandið hveiti, dashi og eggjum saman.",
            "Blandið fínt skornu káli varlega saman við.",
            "Mótið pönnukökur á olíuborinni pönnu og leggið kjötið ofan á.",
            "Snúið við og steikið þar til kjötið og deigið eru gegnsteikt."
          ]
        },
        "variants": [
          "Hiroshima-stíll með lögum og núðlum."
        ],
        "serving": [
          "Setjið sósu, majónes og gjarnan bonito og aonori ofan á."
        ],
        "commonMistakes": [
          "Þrýstið pönnukökunni ekki flatri meðan hún steikist."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
