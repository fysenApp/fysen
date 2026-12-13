import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave15 = {
  "baba-ganoush": {
    "nn": {
      "summary": "Auberginedipp med røykpreg, sitron og ofte tahini.",
      "body": {
        "overview": "Auberginen blir grilla eller omnssteikt til mjuk og blanda med smakstilsetjingar.",
        "history": "Retten inngår i levantinske mezetradisjonar, og namn og ingrediensar varierer lokalt.",
        "flavor": "Røykprega, syrleg og kremete.",
        "technique": "Lat den steikte auberginen renne av før han blir mosa.",
        "essentials": [
          "2 store auberginar",
          "2 ss tahini",
          "1 sitron"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 50 min",
          "ingredients": [
            "2 store auberginar",
            "2 ss tahini",
            "1 sitron",
            "1 kvitlauksfedd",
            "olivenolje",
            "salt"
          ],
          "steps": [
            "Prikk auberginane og steik ved 230 °C til dei er heilt mjuke.",
            "Avkjøl litt, del og skrap ut innmaten.",
            "Lat overflødig væske renne av.",
            "Mos med tahini, sitron, kvitlauk og salt, og topp med olje."
          ]
        },
        "variants": [
          "Tahinibaserte variantar blir òg kalla mutabbal i delar av Levanten."
        ],
        "serving": [
          "Server med pitabrød og andre smårettar."
        ],
        "commonMistakes": [
          "Ikkje bruk aubergine som framleis er fast inni."
        ]
      }
    },
    "sv": {
      "summary": "Auberginedipp med rökig smak, citron och ofta tahini.",
      "body": {
        "overview": "Auberginen grillas eller ugnsbakas tills den är mjuk och blandas med smaksättare.",
        "history": "Rätten ingår i levantinska mezetraditioner, och namn och ingredienser varierar lokalt.",
        "flavor": "Rökig, syrlig och krämig.",
        "technique": "Låt den tillagade auberginen rinna av innan den mosas.",
        "essentials": [
          "2 stora auberginer",
          "2 msk tahini",
          "1 citron"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 50 min",
          "ingredients": [
            "2 stora auberginer",
            "2 msk tahini",
            "1 citron",
            "1 vitlöksklyfta",
            "olivolja",
            "salt"
          ],
          "steps": [
            "Stick hål i auberginerna och baka vid 230 °C tills de är helt mjuka.",
            "Låt svalna något, dela och skrapa ur fruktköttet.",
            "Låt överflödig vätska rinna av.",
            "Mosa med tahini, citron, vitlök och salt och ringla över olja."
          ]
        },
        "variants": [
          "Tahinibaserade varianter kallas även mutabbal i delar av Levanten."
        ],
        "serving": [
          "Servera med pitabröd och andra smårätter."
        ],
        "commonMistakes": [
          "Använd inte aubergine som fortfarande är fast inuti."
        ]
      }
    },
    "da": {
      "summary": "Auberginedip med røget smag, citron og ofte tahin.",
      "body": {
        "overview": "Auberginen grilles eller ovnbages, til den er blød, og blandes med smagsgivere.",
        "history": "Retten indgår i levantinske mezetraditioner, og navne og ingredienser varierer lokalt.",
        "flavor": "Røget, syrlig og cremet.",
        "technique": "Lad den tilberedte aubergine dryppe af, før den moses.",
        "essentials": [
          "2 store auberginer",
          "2 spsk tahin",
          "1 citron"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 50 min",
          "ingredients": [
            "2 store auberginer",
            "2 spsk tahin",
            "1 citron",
            "1 fed hvidløg",
            "olivenolie",
            "salt"
          ],
          "steps": [
            "Prik auberginerne, og bag ved 230 °C, til de er helt bløde.",
            "Afkøl lidt, del dem, og skrab indmaden ud.",
            "Lad overskydende væske dryppe af.",
            "Mos med tahin, citron, hvidløg og salt, og dryp olie over."
          ]
        },
        "variants": [
          "Tahinbaserede varianter kaldes også mutabbal i dele af Levanten."
        ],
        "serving": [
          "Servér med pitabrød og andre småretter."
        ],
        "commonMistakes": [
          "Brug ikke aubergine, der stadig er fast indeni."
        ]
      }
    },
    "fi": {
      "summary": "Savunmakuinen munakoisodippi, jossa on sitruunaa ja usein tahinia.",
      "body": {
        "overview": "Munakoiso grillataan tai paahdetaan uunissa pehmeäksi ja sekoitetaan mausteisiin.",
        "history": "Ruoka kuuluu Levantin mezepöydän perinteisiin, ja nimet ja ainekset vaihtelevat paikallisesti.",
        "flavor": "Savuinen, hapan ja kermainen.",
        "technique": "Valuta kypsennetty munakoiso ennen soseuttamista.",
        "essentials": [
          "2 suurta munakoisoa",
          "2 rkl tahinia",
          "1 sitruuna"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 50 min",
          "ingredients": [
            "2 suurta munakoisoa",
            "2 rkl tahinia",
            "1 sitruuna",
            "1 valkosipulinkynsi",
            "oliiviöljyä",
            "suolaa"
          ],
          "steps": [
            "Pistele munakoisot ja paahda 230 °C:ssa täysin pehmeiksi.",
            "Anna jäähtyä hieman, halkaise ja kaavi sisus.",
            "Valuta ylimääräinen neste.",
            "Soseuta tahinin, sitruunan, valkosipulin ja suolan kanssa ja valuta päälle öljyä."
          ]
        },
        "variants": [
          "Tahinipohjaisia muunnelmia kutsutaan osissa Levanttia myös mutabbaliksi."
        ],
        "serving": [
          "Tarjoa pitaleivän ja muiden pienten ruokalajien kanssa."
        ],
        "commonMistakes": [
          "Älä käytä munakoisoa, joka on sisältä vielä kiinteä."
        ]
      }
    },
    "is": {
      "summary": "Eggaldinídýfa með reykbragði, sítrónu og oft tahini.",
      "body": {
        "overview": "Eggaldinið er grillað eða bakað þar til það er mjúkt og blandað saman við bragðefni.",
        "history": "Rétturinn tilheyrir meze-hefðum Levant-svæðisins og heiti og hráefni eru mismunandi eftir stöðum.",
        "flavor": "Reykt, súrt og rjómakennt.",
        "technique": "Látið renna af elduðu eggaldininu áður en það er stappað.",
        "essentials": [
          "2 stór eggaldin",
          "2 msk tahini",
          "1 sítróna"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 50 mín.",
          "ingredients": [
            "2 stór eggaldin",
            "2 msk tahini",
            "1 sítróna",
            "1 hvítlauksrif",
            "ólífuolía",
            "salt"
          ],
          "steps": [
            "Stingið göt á eggaldinin og bakið við 230 °C þar til þau eru alveg mjúk.",
            "Látið kólna lítillega, kljúfið og skafið aldinkjötið úr.",
            "Látið umframvökva renna af.",
            "Stappið með tahini, sítrónu, hvítlauk og salti og dreypið olíu yfir."
          ]
        },
        "variants": [
          "Afbrigði með tahini eru einnig kölluð mutabbal á hluta Levant-svæðisins."
        ],
        "serving": [
          "Berið fram með pítubrauði og öðrum smáréttum."
        ],
        "commonMistakes": [
          "Notið ekki eggaldin sem enn er hart að innan."
        ]
      }
    }
  },
  "tabbouleh": {
    "nn": {
      "summary": "Levantinsk urtesalat med persille, tomat, bulgur og sitron.",
      "body": {
        "overview": "Finhakka urter blir blanda med litt bulgur og ein enkel sitron- og oljedressing.",
        "history": "Tabbouleh er særleg kjend frå libanesisk og syrisk matkultur og blir ofte servert som meze.",
        "flavor": "Frisk, syrleg og urteprega.",
        "technique": "Tørk urtene godt og finhakk dei med skarp kniv.",
        "essentials": [
          "2 store buntar bladpersille",
          "1 liten bunt mynte",
          "3 tomatar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 25 min",
          "ingredients": [
            "2 store buntar bladpersille",
            "1 liten bunt mynte",
            "3 tomatar",
            "50 g fin bulgur",
            "2 vårlaukar",
            "1–2 sitronar",
            "3 ss olivenolje",
            "salt"
          ],
          "steps": [
            "Lag bulguren etter rettleiinga på pakken og lat renne av.",
            "Vask og tørk urtene, og finhakk dei.",
            "Skjer tomat og vårlauk smått.",
            "Bland alt med sitronsaft, olivenolje og salt."
          ]
        },
        "variants": [
          "Tilhøvet mellom bulgur og urter varierer, og persille dominerer i mange levantinske variantar."
        ],
        "serving": [
          "Server kjølig som meze eller til grillmat."
        ],
        "commonMistakes": [
          "Ikkje lat bulguren dominere salaten dersom du ønskjer ein urteprega variant."
        ]
      }
    },
    "sv": {
      "summary": "Levantinsk örtsallad med persilja, tomat, bulgur och citron.",
      "body": {
        "overview": "Finhackade örter blandas med lite bulgur och en enkel citron- och oljedressing.",
        "history": "Tabbouleh är särskilt känd från libanesisk och syrisk matkultur och serveras ofta som meze.",
        "flavor": "Frisk, syrlig och örtig.",
        "technique": "Torka örterna väl och finhacka dem med en vass kniv.",
        "essentials": [
          "2 stora knippen bladpersilja",
          "1 litet knippe mynta",
          "3 tomater"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 25 min",
          "ingredients": [
            "2 stora knippen bladpersilja",
            "1 litet knippe mynta",
            "3 tomater",
            "50 g fin bulgur",
            "2 salladslökar",
            "1–2 citroner",
            "3 msk olivolja",
            "salt"
          ],
          "steps": [
            "Tillaga bulgurn enligt förpackningen och låt rinna av.",
            "Skölj och torka örterna och finhacka dem.",
            "Skär tomater och salladslök i små bitar.",
            "Blanda allt med citronsaft, olivolja och salt."
          ]
        },
        "variants": [
          "Förhållandet mellan bulgur och örter varierar, och persilja dominerar i många levantinska varianter."
        ],
        "serving": [
          "Servera sval som meze eller till grillmat."
        ],
        "commonMistakes": [
          "Låt inte bulgurn dominera salladen om du vill ha en örtig variant."
        ]
      }
    },
    "da": {
      "summary": "Levantinsk urtesalat med persille, tomat, bulgur og citron.",
      "body": {
        "overview": "Finthakkede urter blandes med lidt bulgur og en enkel citron- og oliedressing.",
        "history": "Tabbouleh er især kendt fra libanesisk og syrisk madkultur og serveres ofte som meze.",
        "flavor": "Frisk, syrlig og urtepræget.",
        "technique": "Tør urterne godt, og hak dem fint med en skarp kniv.",
        "essentials": [
          "2 store bundter bredbladet persille",
          "1 lille bundt mynte",
          "3 tomater"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 25 min",
          "ingredients": [
            "2 store bundter bredbladet persille",
            "1 lille bundt mynte",
            "3 tomater",
            "50 g fin bulgur",
            "2 forårsløg",
            "1–2 citroner",
            "3 spsk olivenolie",
            "salt"
          ],
          "steps": [
            "Tilbered bulguren efter pakkens anvisning, og lad den dryppe af.",
            "Vask og tør urterne, og hak dem fint.",
            "Skær tomater og forårsløg i små stykker.",
            "Bland det hele med citronsaft, olivenolie og salt."
          ]
        },
        "variants": [
          "Forholdet mellem bulgur og urter varierer, og persille dominerer i mange levantinske varianter."
        ],
        "serving": [
          "Servér kølig som meze eller til grillmad."
        ],
        "commonMistakes": [
          "Lad ikke bulguren dominere salaten, hvis du ønsker en urtepræget variant."
        ]
      }
    },
    "fi": {
      "summary": "Levanttilainen yrttisalaatti, jossa on persiljaa, tomaattia, bulguria ja sitruunaa.",
      "body": {
        "overview": "Hienonnetut yrtit sekoitetaan pieneen määrään bulguria ja yksinkertaiseen sitruuna-öljykastikkeeseen.",
        "history": "Tabbouleh tunnetaan erityisesti libanonilaisesta ja syyrialaisesta ruokakulttuurista, ja sitä tarjotaan usein mezenä.",
        "flavor": "Raikas, hapan ja yrttinen.",
        "technique": "Kuivaa yrtit hyvin ja hienonna terävällä veitsellä.",
        "essentials": [
          "2 suurta nippua lehtipersiljaa",
          "1 pieni nippu minttua",
          "3 tomaattia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 25 min",
          "ingredients": [
            "2 suurta nippua lehtipersiljaa",
            "1 pieni nippu minttua",
            "3 tomaattia",
            "50 g hienoa bulguria",
            "2 kevätsipulia",
            "1–2 sitruunaa",
            "3 rkl oliiviöljyä",
            "suolaa"
          ],
          "steps": [
            "Valmista bulgur pakkauksen ohjeen mukaan ja valuta.",
            "Pese ja kuivaa yrtit ja hienonna ne.",
            "Leikkaa tomaatit ja kevätsipulit pieniksi paloiksi.",
            "Sekoita kaikki sitruunamehun, oliiviöljyn ja suolan kanssa."
          ]
        },
        "variants": [
          "Bulgurin ja yrttien suhde vaihtelee, ja persilja on pääosassa monissa Levantin muunnelmissa."
        ],
        "serving": [
          "Tarjoa viileänä mezenä tai grilliruoan lisukkeena."
        ],
        "commonMistakes": [
          "Älä anna bulgurin hallita salaattia, jos haluat yrttisen muunnelman."
        ]
      }
    },
    "is": {
      "summary": "Levantskt jurtasalat með steinselju, tómötum, bulgur og sítrónu.",
      "body": {
        "overview": "Fínsöxuðum kryddjurtum er blandað við lítið magn af bulgur og einfalda dressingu úr sítrónu og olíu.",
        "history": "Tabbouleh er einkum þekkt úr líbanskri og sýrlenskri matarmenningu og er oft borið fram sem meze.",
        "flavor": "Ferskt, súrt og með kryddjurtabragði.",
        "technique": "Þerrið kryddjurtirnar vel og fínsaxið með beittum hníf.",
        "essentials": [
          "2 stór búnt af flatblaða steinselju",
          "1 lítið búnt af myntu",
          "3 tómatar"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 25 mín.",
          "ingredients": [
            "2 stór búnt af flatblaða steinselju",
            "1 lítið búnt af myntu",
            "3 tómatar",
            "50 g fínt bulgur",
            "2 vorlaukar",
            "1–2 sítrónur",
            "3 msk ólífuolía",
            "salt"
          ],
          "steps": [
            "Eldið bulgur samkvæmt leiðbeiningum á pakkanum og látið renna af því.",
            "Þvoið og þerrið kryddjurtirnar og fínsaxið þær.",
            "Skerið tómata og vorlauk smátt.",
            "Blandið öllu saman við sítrónusafa, ólífuolíu og salt."
          ]
        },
        "variants": [
          "Hlutfall bulgur og kryddjurta er mismunandi og steinselja er í aðalhlutverki í mörgum levantískum afbrigðum."
        ],
        "serving": [
          "Berið fram kalt sem meze eða með grillmat."
        ],
        "commonMistakes": [
          "Látið bulgur ekki vera yfirgnæfandi í salatinu ef óskað er eftir miklu kryddjurtabragði."
        ]
      }
    }
  },
  "farikal": {
    "nn": {
      "summary": "Lam eller fårekjøt kokt mørt saman med kål og heil pepar.",
      "body": {
        "overview": "Kjøt og kål blir lagde lagvis i ei gryte med litt vatn.",
        "history": "Fårikål er ein norsk nasjonalrett og er særleg knytt til lammesesongen om hausten.",
        "flavor": "Mild kålsødme, kraftig kjøtsmak og pepar.",
        "technique": "Lat gryta trekkje roleg under lok til kjøtet losnar lett frå beinet.",
        "essentials": [
          "1,2 kg fårikålkjøt",
          "1,2 kg hovudkål",
          "2 ts heil svart pepar"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 2,5 timar",
          "ingredients": [
            "1,2 kg fårikålkjøt",
            "1,2 kg hovudkål",
            "2 ts heil svart pepar",
            "salt",
            "300 ml vatn"
          ],
          "steps": [
            "Skjer kålen i båtar.",
            "Legg kjøt og kål lagvis med salt og pepar.",
            "Tilset vatn og lat trekkje under lok i omtrent to timar, til kjøtet er mørt.",
            "Smak til med salt."
          ]
        },
        "variants": [
          "Nokre jamnar krafta lett med mjøl."
        ],
        "serving": [
          "Server med kokte poteter."
        ],
        "commonMistakes": [
          "Unngå hard koking og for mykje vatn."
        ]
      }
    },
    "sv": {
      "summary": "Lamm- eller fårkött som kokas mört med kål och hel peppar.",
      "body": {
        "overview": "Kött och kål varvas i en gryta med lite vatten.",
        "history": "Fårikål är en norsk nationalrätt och förknippas särskilt med höstens lammsäsong.",
        "flavor": "Mild kålsötma, kraftig köttsmak och peppar.",
        "technique": "Låt grytan sjuda försiktigt under lock tills köttet lätt lossnar från benet.",
        "essentials": [
          "1,2 kg lamm- eller fårkött med ben",
          "1,2 kg vitkål",
          "2 tsk hel svartpeppar"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 2,5 timmar",
          "ingredients": [
            "1,2 kg lamm- eller fårkött med ben",
            "1,2 kg vitkål",
            "2 tsk hel svartpeppar",
            "salt",
            "300 ml vatten"
          ],
          "steps": [
            "Skär kålen i klyftor.",
            "Varva kött och kål med salt och peppar.",
            "Tillsätt vatten och låt sjuda under lock i ungefär två timmar, tills köttet är mört.",
            "Smaka av med salt."
          ]
        },
        "variants": [
          "En del reder buljongen lätt med mjöl."
        ],
        "serving": [
          "Servera med kokt potatis."
        ],
        "commonMistakes": [
          "Undvik kraftig kokning och för mycket vatten."
        ]
      }
    },
    "da": {
      "summary": "Lam eller fårekød kogt mørt sammen med kål og hel peber.",
      "body": {
        "overview": "Kød og kål lægges lagvis i en gryde med lidt vand.",
        "history": "Fårikål er en norsk nationalret og forbindes især med efterårets lammesæson.",
        "flavor": "Mild kålsødme, kraftig kødsmag og peber.",
        "technique": "Lad gryden simre stille under låg, til kødet let løsner sig fra benet.",
        "essentials": [
          "1,2 kg lamme- eller fårekød med ben",
          "1,2 kg hvidkål",
          "2 tsk hel sort peber"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 2,5 timer",
          "ingredients": [
            "1,2 kg lamme- eller fårekød med ben",
            "1,2 kg hvidkål",
            "2 tsk hel sort peber",
            "salt",
            "300 ml vand"
          ],
          "steps": [
            "Skær kålen i både.",
            "Læg kød og kål lagvis med salt og peber.",
            "Tilsæt vand, og lad simre under låg i omtrent to timer, til kødet er mørt.",
            "Smag til med salt."
          ]
        },
        "variants": [
          "Nogle jævner fonden let med mel."
        ],
        "serving": [
          "Servér med kogte kartofler."
        ],
        "commonMistakes": [
          "Undgå kraftig kogning og for meget vand."
        ]
      }
    },
    "fi": {
      "summary": "Kaalia ja kokonaisia pippureita sisältävä mureaksi haudutettu lampaanliharuoka.",
      "body": {
        "overview": "Liha ja kaali ladotaan kerroksittain pataan pienen vesimäärän kanssa.",
        "history": "Fårikål on norjalainen kansallisruoka, joka yhdistetään erityisesti syksyn karitsakauteen.",
        "flavor": "Kaalin mieto makeus, voimakas lihan maku ja pippuri.",
        "technique": "Anna padan hautua rauhallisesti kannen alla, kunnes liha irtoaa helposti luusta.",
        "essentials": [
          "1,2 kg luullista lampaan- tai karitsanlihaa",
          "1,2 kg keräkaalia",
          "2 tl kokonaisia mustapippureita"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 2,5 tuntia",
          "ingredients": [
            "1,2 kg luullista lampaan- tai karitsanlihaa",
            "1,2 kg keräkaalia",
            "2 tl kokonaisia mustapippureita",
            "suolaa",
            "300 ml vettä"
          ],
          "steps": [
            "Leikkaa kaali lohkoiksi.",
            "Lado liha ja kaali kerroksittain suolan ja pippurin kanssa.",
            "Lisää vesi ja hauduta kannen alla noin kaksi tuntia, kunnes liha on mureaa.",
            "Mausta suolalla."
          ]
        },
        "variants": [
          "Jotkut suurustavat liemen kevyesti jauhoilla."
        ],
        "serving": [
          "Tarjoa keitettyjen perunoiden kanssa."
        ],
        "commonMistakes": [
          "Vältä voimakasta kiehumista ja liikaa vettä."
        ]
      }
    },
    "is": {
      "summary": "Lamba- eða kindakjöt soðið þar til það er meyrt með káli og heilum piparkornum.",
      "body": {
        "overview": "Kjöt og kál eru sett í lög í pott með smá vatni.",
        "history": "Fårikål er norskur þjóðarréttur og tengist einkum lambakjötstímabilinu á haustin.",
        "flavor": "Mild sæta kálsins, kraftmikið kjötbragð og pipar.",
        "technique": "Látið réttinn malla rólega undir loki þar til kjötið losnar auðveldlega frá beininu.",
        "essentials": [
          "1,2 kg lamba- eða kindakjöt með beini",
          "1,2 kg hvítkál",
          "2 tsk heil svört piparkorn"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 2,5 klst.",
          "ingredients": [
            "1,2 kg lamba- eða kindakjöt með beini",
            "1,2 kg hvítkál",
            "2 tsk heil svört piparkorn",
            "salt",
            "300 ml vatn"
          ],
          "steps": [
            "Skerið kálið í báta.",
            "Setjið kjöt og kál í lög með salti og pipar.",
            "Bætið vatni við og látið malla undir loki í um tvær klukkustundir þar til kjötið er meyrt.",
            "Smakkið til með salti."
          ]
        },
        "variants": [
          "Sumir þykkja soðið lítillega með hveiti."
        ],
        "serving": [
          "Berið fram með soðnum kartöflum."
        ],
        "commonMistakes": [
          "Forðist kröftuga suðu og of mikið vatn."
        ]
      }
    }
  },
  "kjottkaker": {
    "nn": {
      "summary": "Norske kjøtkaker med brun saus, poteter og tradisjonelt tilbehøyr.",
      "body": {
        "overview": "Krydra kjøtfarse blir forma til flate kaker, bruna og trekte ferdige i saus.",
        "history": "Kjøtkaker i brun saus er ein etablert del av norsk husmannskost.",
        "flavor": "Fyldig kjøtsmak med mildt krydder og bruna saus.",
        "technique": "Spe farsen gradvis med kald mjølk og brun kakene før dei blir trekte ferdige.",
        "essentials": [
          "500 g kjøtdeig",
          "1 ts salt",
          "2 ss potetmjøl"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "500 g kjøtdeig",
            "1 ts salt",
            "2 ss potetmjøl",
            "150 ml mjølk",
            "pepar og muskat",
            "smør",
            "3 ss kveitemjøl",
            "500 ml kraft"
          ],
          "steps": [
            "Bland kjøtdeig med salt, potetmjøl og krydder, og spe med mjølk.",
            "Form kaker og brun i smør.",
            "Brun mjøl i smør og visp gradvis inn kraft.",
            "Lat kjøtkakene trekkje i sausen til dei er gjennomsteikte."
          ]
        },
        "variants": [
          "Blir serverte mellom anna med kålstuing eller ertestuing."
        ],
        "serving": [
          "Server med poteter og tyttebær."
        ],
        "commonMistakes": [
          "Ikkje tilset all mjølka på éin gong."
        ]
      }
    },
    "sv": {
      "summary": "Norska köttfärsbiffar med brunsås, potatis och traditionella tillbehör.",
      "body": {
        "overview": "Kryddad köttfärs formas till platta biffar, bryns och får sjuda färdigt i sås.",
        "history": "Kjøttkaker i brunsås är en etablerad del av norsk husmanskost.",
        "flavor": "Fyllig köttsmak med milda kryddor och brynt sås.",
        "technique": "Späd färsen gradvis med kall mjölk och bryn biffarna innan de får sjuda färdigt.",
        "essentials": [
          "500 g köttfärs",
          "1 tsk salt",
          "2 msk potatismjöl"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "500 g köttfärs",
            "1 tsk salt",
            "2 msk potatismjöl",
            "150 ml mjölk",
            "peppar och muskot",
            "smör",
            "3 msk vetemjöl",
            "500 ml buljong"
          ],
          "steps": [
            "Blanda köttfärs med salt, potatismjöl och kryddor och späd med mjölk.",
            "Forma biffar och bryn i smör.",
            "Bryn mjöl i smör och vispa gradvis ner buljongen.",
            "Låt biffarna sjuda i såsen tills de är genomstekta."
          ]
        },
        "variants": [
          "Serveras bland annat med stuvad kål eller ärtstuvning."
        ],
        "serving": [
          "Servera med potatis och lingon."
        ],
        "commonMistakes": [
          "Tillsätt inte all mjölk på en gång."
        ]
      }
    },
    "da": {
      "summary": "Norske frikadeller med brun sauce, kartofler og traditionelt tilbehør.",
      "body": {
        "overview": "Krydret kødfars formes til flade frikadeller, brunes og simrer færdige i sauce.",
        "history": "Kjøttkaker i brun sauce er en etableret del af norsk husmandskost.",
        "flavor": "Fyldig kødsmag med milde krydderier og brunet sauce.",
        "technique": "Rør gradvist kold mælk i farsen, og brun frikadellerne, før de simrer færdige.",
        "essentials": [
          "500 g hakket kød",
          "1 tsk salt",
          "2 spsk kartoffelmel"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "500 g hakket kød",
            "1 tsk salt",
            "2 spsk kartoffelmel",
            "150 ml mælk",
            "peber og muskatnød",
            "smør",
            "3 spsk hvedemel",
            "500 ml fond"
          ],
          "steps": [
            "Bland hakket kød med salt, kartoffelmel og krydderier, og rør mælken i.",
            "Form frikadeller, og brun dem i smør.",
            "Brun mel i smør, og pisk fonden i gradvist.",
            "Lad frikadellerne simre i saucen, til de er gennemstegte."
          ]
        },
        "variants": [
          "Serveres blandt andet med stuvet kål eller stuvede ærter."
        ],
        "serving": [
          "Servér med kartofler og tyttebær."
        ],
        "commonMistakes": [
          "Tilsæt ikke al mælken på én gang."
        ]
      }
    },
    "fi": {
      "summary": "Norjalaisia jauhelihapihvejä ruskean kastikkeen, perunoiden ja perinteisten lisukkeiden kanssa.",
      "body": {
        "overview": "Maustettu jauhelihamassa muotoillaan litteiksi pihveiksi, ruskistetaan ja haudutetaan kypsiksi kastikkeessa.",
        "history": "Kjøttkaker ruskeassa kastikkeessa kuuluu perinteiseen norjalaiseen kotiruokaan.",
        "flavor": "Täyteläinen lihan maku, miedot mausteet ja ruskistettu kastike.",
        "technique": "Lisää kylmää maitoa jauhelihamassaan vähitellen ja ruskista pihvit ennen loppukypsennystä.",
        "essentials": [
          "500 g jauhelihaa",
          "1 tl suolaa",
          "2 rkl perunajauhoja"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "500 g jauhelihaa",
            "1 tl suolaa",
            "2 rkl perunajauhoja",
            "150 ml maitoa",
            "pippuria ja muskottipähkinää",
            "voita",
            "3 rkl vehnäjauhoja",
            "500 ml lientä"
          ],
          "steps": [
            "Sekoita jauheliha, suola, perunajauhot ja mausteet ja lisää maito vähitellen.",
            "Muotoile pihvit ja ruskista voissa.",
            "Ruskista jauhot voissa ja vatkaa liemi joukkoon vähitellen.",
            "Hauduta pihvit kastikkeessa läpikypsiksi."
          ]
        },
        "variants": [
          "Tarjotaan muun muassa kaali- tai hernemuhennoksen kanssa."
        ],
        "serving": [
          "Tarjoa perunoiden ja puolukoiden kanssa."
        ],
        "commonMistakes": [
          "Älä lisää kaikkea maitoa kerralla."
        ]
      }
    },
    "is": {
      "summary": "Norsk kjötbuff með brúnni sósu, kartöflum og hefðbundnu meðlæti.",
      "body": {
        "overview": "Kryddað hakk er mótað í flöt buff, brúnað og látið malla í sósu þar til það er tilbúið.",
        "history": "Kjøttkaker í brúnni sósu eru rótgróinn hluti norsks heimilismatar.",
        "flavor": "Kraftmikið kjötbragð með mildu kryddi og brúnni sósu.",
        "technique": "Bætið kaldri mjólk smám saman í hakkið og brúnið buffin áður en þau eru fullelduð.",
        "essentials": [
          "500 g hakk",
          "1 tsk salt",
          "2 msk kartöflumjöl"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "500 g hakk",
            "1 tsk salt",
            "2 msk kartöflumjöl",
            "150 ml mjólk",
            "pipar og múskat",
            "smjör",
            "3 msk hveiti",
            "500 ml soð"
          ],
          "steps": [
            "Blandið hakki við salt, kartöflumjöl og krydd og bætið mjólkinni smám saman við.",
            "Mótið buff og brúnið í smjöri.",
            "Brúnið hveiti í smjöri og þeytið soðinu smám saman saman við.",
            "Látið buffin malla í sósunni þar til þau eru gegnsteikt."
          ]
        },
        "variants": [
          "Eru meðal annars borin fram með káli eða baunum í jafningi."
        ],
        "serving": [
          "Berið fram með kartöflum og týtuberjum."
        ],
        "commonMistakes": [
          "Bætið ekki allri mjólkinni við í einu."
        ]
      }
    }
  },
  "kottbullar": {
    "nn": {
      "summary": "Små svenske kjøtbollar, ofte med fløytesaus, potetmos og tyttebær.",
      "body": {
        "overview": "Kjøtfarse med lauk og oppbløytte brødsmular blir rulla til små bollar.",
        "history": "Köttbullar høyrer til svensk husmannskost og er òg vanlege på julebordet.",
        "flavor": "Saftig, mildt krydra og fyldig.",
        "technique": "Form små, jamne bollar og steik i omgangar.",
        "essentials": [
          "500 g kjøtdeig",
          "1 liten lauk",
          "50 g brødsmular"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "500 g kjøtdeig",
            "1 liten lauk",
            "50 g brødsmular",
            "100 ml mjølk",
            "1 egg",
            "salt og pepar",
            "smør",
            "200 ml fløyte",
            "200 ml kraft"
          ],
          "steps": [
            "Lat brødsmulane trekkje i mjølka.",
            "Bland med kjøt, finhakka lauk, egg og krydder.",
            "Form små bollar og steik til gjennomsteikte.",
            "Kok ut panna med kraft og fløyte til saus."
          ]
        },
        "variants": [
          "Blandingsfarse av storfe og svin er vanleg."
        ],
        "serving": [
          "Server med potetmos, tyttebær og gjerne agurk."
        ],
        "commonMistakes": [
          "Ikkje overfyll steikepanna."
        ]
      }
    },
    "sv": {
      "summary": "Små svenska köttbullar, ofta med gräddsås, potatismos och lingon.",
      "body": {
        "overview": "Köttfärs med lök och uppblötta brödsmulor rullas till små bullar.",
        "history": "Köttbullar hör till svensk husmanskost och är också vanliga på julbordet.",
        "flavor": "Saftiga, milt kryddade och fylliga.",
        "technique": "Forma små, jämna bullar och stek i omgångar.",
        "essentials": [
          "500 g köttfärs",
          "1 liten lök",
          "50 g brödsmulor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "500 g köttfärs",
            "1 liten lök",
            "50 g brödsmulor",
            "100 ml mjölk",
            "1 ägg",
            "salt och peppar",
            "smör",
            "200 ml grädde",
            "200 ml buljong"
          ],
          "steps": [
            "Låt brödsmulorna svälla i mjölken.",
            "Blanda med köttfärs, finhackad lök, ägg och kryddor.",
            "Forma små bullar och stek tills de är genomstekta.",
            "Vispa ur pannan med buljong och grädde till en sås."
          ]
        },
        "variants": [
          "Blandfärs av nöt och fläsk är vanligt."
        ],
        "serving": [
          "Servera med potatismos, lingon och gärna gurka."
        ],
        "commonMistakes": [
          "Överfyll inte stekpannan."
        ]
      }
    },
    "da": {
      "summary": "Små svenske kødboller, ofte med flødesauce, kartoffelmos og tyttebær.",
      "body": {
        "overview": "Kødfars med løg og opblødte brødkrummer rulles til små boller.",
        "history": "Köttbullar hører til svensk husmandskost og er også almindelige på julebordet.",
        "flavor": "Saftige, mildt krydrede og fyldige.",
        "technique": "Form små, ensartede boller, og steg ad flere omgange.",
        "essentials": [
          "500 g hakket kød",
          "1 lille løg",
          "50 g brødkrummer"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "500 g hakket kød",
            "1 lille løg",
            "50 g brødkrummer",
            "100 ml mælk",
            "1 æg",
            "salt og peber",
            "smør",
            "200 ml fløde",
            "200 ml fond"
          ],
          "steps": [
            "Lad brødkrummerne trække i mælken.",
            "Bland med kød, finthakket løg, æg og krydderier.",
            "Form små boller, og steg dem gennemstegte.",
            "Kog panden af med fond og fløde til en sauce."
          ]
        },
        "variants": [
          "En blanding af hakket okse- og svinekød er almindelig."
        ],
        "serving": [
          "Servér med kartoffelmos, tyttebær og gerne agurk."
        ],
        "commonMistakes": [
          "Overfyld ikke stegepanden."
        ]
      }
    },
    "fi": {
      "summary": "Pieniä ruotsalaisia lihapullia, usein kermakastikkeen, perunamuusin ja puolukoiden kanssa.",
      "body": {
        "overview": "Jauhelihamassa, jossa on sipulia ja liotettuja leivänmuruja, pyöritellään pieniksi pulliksi.",
        "history": "Köttbullar kuuluu ruotsalaiseen kotiruokaperinteeseen ja on tavallinen myös joulupöydässä.",
        "flavor": "Mehukas, miedosti maustettu ja täyteläinen.",
        "technique": "Muotoile pieniä tasakokoisia pullia ja paista erissä.",
        "essentials": [
          "500 g jauhelihaa",
          "1 pieni sipuli",
          "50 g leivänmuruja"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "500 g jauhelihaa",
            "1 pieni sipuli",
            "50 g leivänmuruja",
            "100 ml maitoa",
            "1 kananmuna",
            "suolaa ja pippuria",
            "voita",
            "200 ml kermaa",
            "200 ml lientä"
          ],
          "steps": [
            "Anna leivänmurujen turvota maidossa.",
            "Sekoita jauhelihaan, hienonnettuun sipuliin, kananmunaan ja mausteisiin.",
            "Muotoile pieniä pullia ja paista läpikypsiksi.",
            "Irrota pannun paistopinta liemellä ja kermalla ja keitä kastikkeeksi."
          ]
        },
        "variants": [
          "Naudan- ja porsaanlihan sekoitus on yleinen."
        ],
        "serving": [
          "Tarjoa perunamuusin, puolukoiden ja halutessasi kurkun kanssa."
        ],
        "commonMistakes": [
          "Älä täytä paistinpannua liikaa."
        ]
      }
    },
    "is": {
      "summary": "Litlar sænskar kjötbollur, oft með rjómasósu, kartöflumús og týtuberjum.",
      "body": {
        "overview": "Hakk með lauk og bleyttri brauðmylsnu er mótað í litlar bollur.",
        "history": "Köttbullar tilheyra sænskum heimilismat og eru einnig algengar á jólahlaðborðum.",
        "flavor": "Safaríkt, mildilega kryddað og bragðmikið.",
        "technique": "Mótið litlar, jafnstórar bollur og steikið í skömmtum.",
        "essentials": [
          "500 g hakk",
          "1 lítill laukur",
          "50 g brauðmylsna"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "500 g hakk",
            "1 lítill laukur",
            "50 g brauðmylsna",
            "100 ml mjólk",
            "1 egg",
            "salt og pipar",
            "smjör",
            "200 ml rjómi",
            "200 ml soð"
          ],
          "steps": [
            "Látið brauðmylsnuna draga í mjólkinni.",
            "Blandið við hakk, fínsaxaðan lauk, egg og krydd.",
            "Mótið litlar bollur og steikið þar til þær eru gegnsteiktar.",
            "Losið steikarsafann af pönnunni með soði og rjóma og búið til sósu."
          ]
        },
        "variants": [
          "Blanda af nauta- og svínahakki er algeng."
        ],
        "serving": [
          "Berið fram með kartöflumús, týtuberjum og gjarnan agúrku."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki steikarpönnuna."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
