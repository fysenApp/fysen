import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave4 = {
  "saltimbocca": {
    "nn": {
      "summary": "Tynne kalveskiver med prosciutto og salvie.",
      "body": {
        "overview": "Kjøtet blir steikt raskt og servert med ein enkel sjysaus.",
        "history": "Saltimbocca alla romana er ein klassikar i romersk restauranttradisjon.",
        "flavor": "Mørt kjøt, salt skinke og aromatisk salvie.",
        "technique": "Steik dei tynne skivene kort for å bevare safta.",
        "essentials": [
          "400 g tynne kalveskiver",
          "8 skiver prosciutto",
          "8 salvieblad"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g tynne kalveskiver",
            "8 skiver prosciutto",
            "8 salvieblad",
            "smør",
            "100 ml kvitvin eller kraft"
          ],
          "steps": [
            "Legg prosciutto og salvie på kalveskivene og fest med tannpirkar.",
            "Steik kort på begge sider til kjøtet er ferdig.",
            "Ta ut kjøtet og kok ut panna med vin eller kraft.",
            "Rør inn smør og server sausen over kjøtet."
          ]
        },
        "variants": [
          "Nokre heimevariantar brukar kylling."
        ],
        "serving": [
          "Server med grønsaker eller poteter."
        ],
        "commonMistakes": [
          "Ikkje steik tynne kalveskiver for lenge."
        ]
      }
    },
    "sv": {
      "summary": "Tunna kalvskivor med prosciutto och salvia.",
      "body": {
        "overview": "Köttet steks snabbt och serveras med en enkel skysås.",
        "history": "Saltimbocca alla romana är en klassiker i romersk restaurangtradition.",
        "flavor": "Mört kött, salt skinka och aromatisk salvia.",
        "technique": "Stek de tunna skivorna kort för att bevara saftigheten.",
        "essentials": [
          "400 g tunna kalvskivor",
          "8 skivor prosciutto",
          "8 salviablad"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "400 g tunna kalvskivor",
            "8 skivor prosciutto",
            "8 salviablad",
            "smör",
            "100 ml vitt vin eller buljong"
          ],
          "steps": [
            "Lägg prosciutto och salvia på kalvskivorna och fäst med tandpetare.",
            "Stek kort på båda sidor tills köttet är klart.",
            "Ta upp köttet och vispa ur pannan med vin eller buljong.",
            "Rör ner smör och servera såsen över köttet."
          ]
        },
        "variants": [
          "Vissa hemmavarianter använder kyckling."
        ],
        "serving": [
          "Servera med grönsaker eller potatis."
        ],
        "commonMistakes": [
          "Stek inte tunna kalvskivor för länge."
        ]
      }
    },
    "da": {
      "summary": "Tynde kalveskiver med prosciutto og salvie.",
      "body": {
        "overview": "Kødet steges hurtigt og serveres med en enkel skysauce.",
        "history": "Saltimbocca alla romana er en klassiker i romersk restauranttradition.",
        "flavor": "Mørt kød, salt skinke og aromatisk salvie.",
        "technique": "Steg de tynde skiver kort for at bevare saftigheden.",
        "essentials": [
          "400 g tynde kalveskiver",
          "8 skiver prosciutto",
          "8 salvieblade"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g tynde kalveskiver",
            "8 skiver prosciutto",
            "8 salvieblade",
            "smør",
            "100 ml hvidvin eller fond"
          ],
          "steps": [
            "Læg prosciutto og salvie på kalveskiverne, og fastgør med tandstikker.",
            "Steg kort på begge sider, til kødet er færdigt.",
            "Tag kødet af panden, og kog panden af med vin eller fond.",
            "Rør smør i, og servér saucen over kødet."
          ]
        },
        "variants": [
          "Nogle hjemmevarianter bruger kylling."
        ],
        "serving": [
          "Servér med grøntsager eller kartofler."
        ],
        "commonMistakes": [
          "Steg ikke tynde kalveskiver for længe."
        ]
      }
    },
    "fi": {
      "summary": "Ohuita vasikanlihaviipaleita prosciutton ja salvian kanssa.",
      "body": {
        "overview": "Liha paistetaan nopeasti ja tarjotaan yksinkertaisen paistoliemikastikkeen kanssa.",
        "history": "Saltimbocca alla romana on roomalaisen ravintolaperinteen klassikko.",
        "flavor": "Mureaa lihaa, suolaista kinkkua ja aromaattista salviaa.",
        "technique": "Paista ohuita viipaleita lyhyesti, jotta ne pysyvät mehukkaina.",
        "essentials": [
          "400 g ohuita vasikanlihaviipaleita",
          "8 viipaletta prosciuttoa",
          "8 salvianlehteä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "400 g ohuita vasikanlihaviipaleita",
            "8 viipaletta prosciuttoa",
            "8 salvianlehteä",
            "voita",
            "100 ml valkoviiniä tai lientä"
          ],
          "steps": [
            "Aseta prosciutto ja salvia vasikanlihaviipaleille ja kiinnitä hammastikulla.",
            "Paista lyhyesti molemmin puolin kypsiksi.",
            "Nosta liha pannulta ja irrota paistopinta viinillä tai liemellä.",
            "Sekoita voi joukkoon ja tarjoa kastike lihan päällä."
          ]
        },
        "variants": [
          "Joissakin kotiversioissa käytetään kanaa."
        ],
        "serving": [
          "Tarjoa kasvisten tai perunoiden kanssa."
        ],
        "commonMistakes": [
          "Älä paista ohuita vasikanlihaviipaleita liian pitkään."
        ]
      }
    },
    "is": {
      "summary": "Þunnar kálfakjötssneiðar með prosciutto og salvíu.",
      "body": {
        "overview": "Kjötið er steikt hratt og borið fram með einfaldri sósu úr steikingarsafa.",
        "history": "Saltimbocca alla romana er klassískur réttur í rómverskri veitingahúsahefð.",
        "flavor": "Meyrt kjöt, sölt skinka og ilmandi salvía.",
        "technique": "Steikið þunnu sneiðarnar stutt svo þær haldist safaríkar.",
        "essentials": [
          "400 g þunnar kálfakjötssneiðar",
          "8 sneiðar af prosciutto",
          "8 salvíulauf"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "400 g þunnar kálfakjötssneiðar",
            "8 sneiðar af prosciutto",
            "8 salvíulauf",
            "smjör",
            "100 ml hvítvín eða soð"
          ],
          "steps": [
            "Leggið prosciutto og salvíu á kálfakjötssneiðarnar og festið með tannstöngli.",
            "Steikið stutt á báðum hliðum þar til kjötið er tilbúið.",
            "Takið kjötið af pönnunni og losið steikingarsafann með víni eða soði.",
            "Hrærið smjöri saman við og berið sósuna fram yfir kjötinu."
          ]
        },
        "variants": [
          "Í sumum heimaútgáfum er kjúklingur notaður."
        ],
        "serving": [
          "Berið fram með grænmeti eða kartöflum."
        ],
        "commonMistakes": [
          "Steikið þunnar kálfakjötssneiðar ekki of lengi."
        ]
      }
    }
  },
  "cannoli": {
    "nn": {
      "summary": "Sicilianske sprø deigrøyr fylte med søta ricotta.",
      "body": {
        "overview": "Friterte skal blir fylte med ein krem av avrunnen ricotta.",
        "history": "Cannoli er ein kjend del av konditortradisjonen på Sicilia.",
        "flavor": "Sprøtt skal og mild, kremete sødme.",
        "technique": "Lat ricotta renne av og fyll skala rett før servering.",
        "essentials": [
          "12 ferdige cannoliskal",
          "500 g ricotta",
          "100 g melis"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 20 min + avrenning",
          "ingredients": [
            "12 ferdige cannoliskal",
            "500 g ricotta",
            "100 g melis",
            "50 g mørk sjokolade",
            "pistasjnøtter"
          ],
          "steps": [
            "Lat ricotta renne av i kjøleskap.",
            "Rør glatt med melis og hakka sjokolade.",
            "Fyll skala med sprøytepose.",
            "Pynt endane med hakka pistasjnøtter."
          ]
        },
        "variants": [
          "Fyll med kandisert appelsinskal eller sjokolade."
        ],
        "serving": [
          "Server nyleg fylte som dessert."
        ],
        "commonMistakes": [
          "Ikkje fyll skala lenge før servering."
        ]
      }
    },
    "sv": {
      "summary": "Sicilianska spröda degrör fyllda med sötad ricotta.",
      "body": {
        "overview": "Friterade skal fylls med en kräm av avrunnen ricotta.",
        "history": "Cannoli är en välkänd del av Siciliens konditortradition.",
        "flavor": "Krispigt skal och mild, krämig sötma.",
        "technique": "Låt ricottan rinna av och fyll skalen strax före servering.",
        "essentials": [
          "12 färdiga cannoliskal",
          "500 g ricotta",
          "100 g florsocker"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 20 min + avrinning",
          "ingredients": [
            "12 färdiga cannoliskal",
            "500 g ricotta",
            "100 g florsocker",
            "50 g mörk choklad",
            "pistagenötter"
          ],
          "steps": [
            "Låt ricottan rinna av i kylskåp.",
            "Rör slätt med florsocker och hackad choklad.",
            "Fyll skalen med spritspåse.",
            "Garnera ändarna med hackade pistagenötter."
          ]
        },
        "variants": [
          "Fyllning med kanderat apelsinskal eller choklad."
        ],
        "serving": [
          "Servera nyfyllda som dessert."
        ],
        "commonMistakes": [
          "Fyll inte skalen långt före servering."
        ]
      }
    },
    "da": {
      "summary": "Sicilianske sprøde dejrør fyldt med sødet ricotta.",
      "body": {
        "overview": "Friterede skaller fyldes med en creme af afdryppet ricotta.",
        "history": "Cannoli er en kendt del af Siciliens konditortradition.",
        "flavor": "Sprød skal og mild, cremet sødme.",
        "technique": "Lad ricottaen dryppe af, og fyld skallerne lige før servering.",
        "essentials": [
          "12 færdige cannoliskaller",
          "500 g ricotta",
          "100 g flormelis"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 20 min + afdrypning",
          "ingredients": [
            "12 færdige cannoliskaller",
            "500 g ricotta",
            "100 g flormelis",
            "50 g mørk chokolade",
            "pistacienødder"
          ],
          "steps": [
            "Lad ricottaen dryppe af i køleskab.",
            "Rør glat med flormelis og hakket chokolade.",
            "Fyld skallerne med en sprøjtepose.",
            "Pynt enderne med hakkede pistacienødder."
          ]
        },
        "variants": [
          "Fyld med kandiseret appelsinskal eller chokolade."
        ],
        "serving": [
          "Servér friskfyldte som dessert."
        ],
        "commonMistakes": [
          "Fyld ikke skallerne længe før servering."
        ]
      }
    },
    "fi": {
      "summary": "Sisilialaisia rapeita taikinaputkia, jotka täytetään makeutetulla ricottalla.",
      "body": {
        "overview": "Uppopaistetut kuoret täytetään valutetusta ricottasta tehdyllä kreemillä.",
        "history": "Cannolit ovat tunnettu osa Sisilian leivonnaisperinnettä.",
        "flavor": "Rapea kuori ja mieto, kermainen makeus.",
        "technique": "Valuta ricotta ja täytä kuoret juuri ennen tarjoilua.",
        "essentials": [
          "12 valmista cannolikuorta",
          "500 g ricottaa",
          "100 g tomusokeria"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 20 min + valutus",
          "ingredients": [
            "12 valmista cannolikuorta",
            "500 g ricottaa",
            "100 g tomusokeria",
            "50 g tummaa suklaata",
            "pistaasipähkinöitä"
          ],
          "steps": [
            "Valuta ricotta jääkaapissa.",
            "Sekoita tasaiseksi tomusokerin ja rouhitun suklaan kanssa.",
            "Täytä kuoret pursotinpussilla.",
            "Koristele päät rouhituilla pistaasipähkinöillä."
          ]
        },
        "variants": [
          "Täyte, jossa on sokeroitua appelsiininkuorta tai suklaata."
        ],
        "serving": [
          "Tarjoa vastatäytettyinä jälkiruoaksi."
        ],
        "commonMistakes": [
          "Älä täytä kuoria kauan ennen tarjoilua."
        ]
      }
    },
    "is": {
      "summary": "Sikileysk stökk deigrör fyllt með sætu ricotta.",
      "body": {
        "overview": "Djúpsteiktar skeljar eru fylltar með kremi úr sigtuðu ricotta.",
        "history": "Cannoli eru þekktur hluti sikileyskrar kökugerðarhefðar.",
        "flavor": "Stökk skel og mild, rjómakennd sæta.",
        "technique": "Látið renna af ricotta og fyllið skeljarnar rétt fyrir framreiðslu.",
        "essentials": [
          "12 tilbúnar cannoliskeljar",
          "500 g ricotta",
          "100 g flórsykur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 20 mín. + afrennsli",
          "ingredients": [
            "12 tilbúnar cannoliskeljar",
            "500 g ricotta",
            "100 g flórsykur",
            "50 g dökkt súkkulaði",
            "pistasíuhnetur"
          ],
          "steps": [
            "Látið renna af ricotta í ísskáp.",
            "Hrærið slétt með flórsykri og söxuðu súkkulaði.",
            "Fyllið skeljarnar með sprautupoka.",
            "Skreytið endana með söxuðum pistasíuhnetum."
          ]
        },
        "variants": [
          "Fylling með sykruðum appelsínuberki eða súkkulaði."
        ],
        "serving": [
          "Berið fram nýfyllt sem eftirrétt."
        ],
        "commonMistakes": [
          "Fyllið ekki skeljarnar löngu fyrir framreiðslu."
        ]
      }
    }
  },
  "quesadilla": {
    "nn": {
      "summary": "Meksikansk tortilla med fyll, bretta og varma på steikjeplate.",
      "body": {
        "overview": "Ost er vanleg, men fyllet og bruken av ost varierer regionalt.",
        "history": "Quesadilla finst i mange former i meksikansk kvardagsmat og gatemat.",
        "flavor": "Rista tortilla med saftig fyll og eventuelt smelta ost.",
        "technique": "Steik på middels varme slik at tortillaen ikkje brenn før fyllet er varmt.",
        "essentials": [
          "8 tortillaer",
          "250 g ost som smeltar godt",
          "150 g sopp"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "8 tortillaer",
            "250 g ost som smeltar godt",
            "150 g sopp",
            "1 lauk",
            "olje",
            "salsa"
          ],
          "steps": [
            "Steik sopp og lauk til væska har fordampa.",
            "Legg fyll og ost på tortillaene.",
            "Brett og steik på begge sider.",
            "Skjer opp og server med salsa."
          ]
        },
        "variants": [
          "Fyllet kan vere sopp, squashblomar eller kjøt, og ost er ikkje obligatorisk alle stader."
        ],
        "serving": [
          "Server med salsa og eventuelt guacamole."
        ],
        "commonMistakes": [
          "Unngå for vått eller stort fyll."
        ]
      }
    },
    "sv": {
      "summary": "Mexikansk tortilla med fyllning, vikt och värmd på stekhäll.",
      "body": {
        "overview": "Ost är vanligt, men fyllningen och användningen av ost varierar regionalt.",
        "history": "Quesadilla finns i många former i mexikansk vardagsmat och gatumat.",
        "flavor": "Rostad tortilla med saftig fyllning och eventuellt smält ost.",
        "technique": "Stek på medelvärme så att tortillan inte bränns innan fyllningen är varm.",
        "essentials": [
          "8 tortillas",
          "250 g ost som smälter bra",
          "150 g svamp"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "8 tortillas",
            "250 g ost som smälter bra",
            "150 g svamp",
            "1 lök",
            "olja",
            "salsa"
          ],
          "steps": [
            "Stek svamp och lök tills vätskan avdunstat.",
            "Lägg fyllning och ost på tortillabröden.",
            "Vik och stek på båda sidor.",
            "Skär upp och servera med salsa."
          ]
        },
        "variants": [
          "Fyllningen kan vara svamp, squashblommor eller kött, och ost är inte obligatoriskt överallt."
        ],
        "serving": [
          "Servera med salsa och eventuellt guacamole."
        ],
        "commonMistakes": [
          "Undvik för blöt eller riklig fyllning."
        ]
      }
    },
    "da": {
      "summary": "Mexicansk tortilla med fyld, foldet og varmet på stegeplade.",
      "body": {
        "overview": "Ost er almindeligt, men fyldet og brugen af ost varierer regionalt.",
        "history": "Quesadilla findes i mange former i mexicansk hverdagsmad og gademad.",
        "flavor": "Ristet tortilla med saftigt fyld og eventuelt smeltet ost.",
        "technique": "Steg ved middel varme, så tortillaen ikke brænder, før fyldet er varmt.",
        "essentials": [
          "8 tortillas",
          "250 g ost, der smelter godt",
          "150 g svampe"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "8 tortillas",
            "250 g ost, der smelter godt",
            "150 g svampe",
            "1 løg",
            "olie",
            "salsa"
          ],
          "steps": [
            "Steg svampe og løg, til væden er fordampet.",
            "Læg fyld og ost på tortillaerne.",
            "Fold og steg på begge sider.",
            "Skær ud, og servér med salsa."
          ]
        },
        "variants": [
          "Fyldet kan være svampe, squashblomster eller kød, og ost er ikke obligatorisk alle steder."
        ],
        "serving": [
          "Servér med salsa og eventuelt guacamole."
        ],
        "commonMistakes": [
          "Undgå for vådt eller for meget fyld."
        ]
      }
    },
    "fi": {
      "summary": "Meksikolainen täytetty tortilla, joka taitetaan ja kuumennetaan paistolevyllä.",
      "body": {
        "overview": "Juusto on tavallista, mutta täyte ja juuston käyttö vaihtelevat alueittain.",
        "history": "Quesadillaa on monenlaista meksikolaisessa arki- ja katuruoassa.",
        "flavor": "Paahdettu tortilla, mehukas täyte ja mahdollisesti sulanut juusto.",
        "technique": "Paista keskilämmöllä, jotta tortilla ei pala ennen täytteen lämpenemistä.",
        "essentials": [
          "8 tortillaa",
          "250 g hyvin sulavaa juustoa",
          "150 g sieniä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "8 tortillaa",
            "250 g hyvin sulavaa juustoa",
            "150 g sieniä",
            "1 sipuli",
            "öljyä",
            "salsaa"
          ],
          "steps": [
            "Paista sieniä ja sipulia, kunnes neste on haihtunut.",
            "Levitä täyte ja juusto tortilloille.",
            "Taita ja paista molemmin puolin.",
            "Leikkaa paloiksi ja tarjoa salsan kanssa."
          ]
        },
        "variants": [
          "Täytteenä voi olla sieniä, kesäkurpitsankukkia tai lihaa, eikä juusto ole kaikkialla välttämätön."
        ],
        "serving": [
          "Tarjoa salsan ja halutessasi guacamolen kanssa."
        ],
        "commonMistakes": [
          "Vältä liian märkää tai runsasta täytettä."
        ]
      }
    },
    "is": {
      "summary": "Mexíkósk tortilla með fyllingu, brotin saman og hituð á steikingarplötu.",
      "body": {
        "overview": "Ostur er algengur en fylling og notkun osts er mismunandi eftir svæðum.",
        "history": "Quesadilla er til í mörgum útgáfum í mexíkóskum heimilismat og götumat.",
        "flavor": "Ristuð tortilla með safaríkri fyllingu og stundum bráðnum osti.",
        "technique": "Steikið við miðlungshita svo tortillan brenni ekki áður en fyllingin hitnar.",
        "essentials": [
          "8 tortillur",
          "250 g ostur sem bráðnar vel",
          "150 g sveppir"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "8 tortillur",
            "250 g ostur sem bráðnar vel",
            "150 g sveppir",
            "1 laukur",
            "olía",
            "salsa"
          ],
          "steps": [
            "Steikið sveppi og lauk þar til vökvinn hefur gufað upp.",
            "Setjið fyllingu og ost á tortillurnar.",
            "Brjótið saman og steikið á báðum hliðum.",
            "Skerið í bita og berið fram með salsa."
          ]
        },
        "variants": [
          "Fyllingin getur verið sveppir, kúrbítsblóm eða kjöt og ostur er ekki alls staðar nauðsynlegur."
        ],
        "serving": [
          "Berið fram með salsa og ef vill guacamole."
        ],
        "commonMistakes": [
          "Forðist of blauta eða mikla fyllingu."
        ]
      }
    }
  },
  "bibimbap": {
    "nn": {
      "summary": "Koreansk risrett med grønsaker, gochujang og ofte egg eller kjøt.",
      "body": {
        "overview": "Ingrediensane blir laga kvar for seg og blanda med ris ved bordet.",
        "history": "Bibimbap finst i fleire regionale former, mellom anna i Jeonju.",
        "flavor": "Sterk, nøtteaktig og frisk, med kontrastar mellom grønsakene.",
        "technique": "Steik eller forvell grønsakene kvar for seg.",
        "essentials": [
          "400 g kokt ris",
          "200 g spinat",
          "2 gulrøter"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g kokt ris",
            "200 g spinat",
            "2 gulrøter",
            "150 g bønnespirer",
            "4 egg",
            "gochujang",
            "sesamolje"
          ],
          "steps": [
            "Lag grønsakene kvar for seg og smak til med sesamolje.",
            "Steik egga slik du ønskjer.",
            "Fordel varm ris i skåler og legg på grønsaker og egg.",
            "Server med gochujang og bland før måltidet."
          ]
        },
        "variants": [
          "Dolsot bibimbap blir servert i ei varm steinskål."
        ],
        "serving": [
          "Server med kimchi."
        ],
        "commonMistakes": [
          "Unngå å gjere alle grønsakene blaute."
        ]
      }
    },
    "sv": {
      "summary": "Koreansk risrätt med grönsaker, gochujang och ofta ägg eller kött.",
      "body": {
        "overview": "Ingredienserna tillagas separat och blandas med ris vid bordet.",
        "history": "Bibimbap finns i flera regionala former, bland annat i Jeonju.",
        "flavor": "Stark, nötig och frisk, med kontraster mellan grönsakerna.",
        "technique": "Stek eller blanchera grönsakerna var för sig.",
        "essentials": [
          "400 g kokt ris",
          "200 g spenat",
          "2 morötter"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30–45 min",
          "ingredients": [
            "400 g kokt ris",
            "200 g spenat",
            "2 morötter",
            "150 g böngroddar",
            "4 ägg",
            "gochujang",
            "sesamolja"
          ],
          "steps": [
            "Tillaga grönsakerna separat och smaka av med sesamolja.",
            "Stek äggen efter önskemål.",
            "Fördela varmt ris i skålar och lägg på grönsaker och ägg.",
            "Servera med gochujang och blanda före måltiden."
          ]
        },
        "variants": [
          "Dolsot bibimbap serveras i en het stenskål."
        ],
        "serving": [
          "Servera med kimchi."
        ],
        "commonMistakes": [
          "Undvik att göra alla grönsaker mjuka och sladdriga."
        ]
      }
    },
    "da": {
      "summary": "Koreansk risret med grøntsager, gochujang og ofte æg eller kød.",
      "body": {
        "overview": "Ingredienserne tilberedes separat og blandes med ris ved bordet.",
        "history": "Bibimbap findes i flere regionale former, blandt andet i Jeonju.",
        "flavor": "Stærk, nøddeagtig og frisk med kontraster mellem grøntsagerne.",
        "technique": "Steg eller blanchér grøntsagerne hver for sig.",
        "essentials": [
          "400 g kogte ris",
          "200 g spinat",
          "2 gulerødder"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30–45 min",
          "ingredients": [
            "400 g kogte ris",
            "200 g spinat",
            "2 gulerødder",
            "150 g bønnespirer",
            "4 æg",
            "gochujang",
            "sesamolie"
          ],
          "steps": [
            "Tilbered grøntsagerne separat, og smag til med sesamolie.",
            "Steg æggene efter ønske.",
            "Fordel varme ris i skåle, og læg grøntsager og æg på.",
            "Servér med gochujang, og bland før måltidet."
          ]
        },
        "variants": [
          "Dolsot bibimbap serveres i en varm stenskål."
        ],
        "serving": [
          "Servér med kimchi."
        ],
        "commonMistakes": [
          "Undgå at gøre alle grøntsagerne bløde."
        ]
      }
    },
    "fi": {
      "summary": "Korealainen riisiruoka, jossa on kasviksia, gochujangia ja usein kananmunaa tai lihaa.",
      "body": {
        "overview": "Ainekset kypsennetään erikseen ja sekoitetaan riisiin pöydässä.",
        "history": "Bibimbapista on useita alueellisia muunnelmia, muun muassa Jeonjussa.",
        "flavor": "Tulinen, pähkinäinen ja raikas, kasvisten erilaiset rakenteet korostuvat.",
        "technique": "Paista tai ryöppää kasvikset erikseen.",
        "essentials": [
          "400 g keitettyä riisiä",
          "200 g pinaattia",
          "2 porkkanaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30–45 min",
          "ingredients": [
            "400 g keitettyä riisiä",
            "200 g pinaattia",
            "2 porkkanaa",
            "150 g pavunituja",
            "4 kananmunaa",
            "gochujangia",
            "seesamiöljyä"
          ],
          "steps": [
            "Kypsennä kasvikset erikseen ja mausta seesamiöljyllä.",
            "Paista kananmunat haluamallasi tavalla.",
            "Jaa lämmin riisi kulhoihin ja lisää kasvikset ja munat.",
            "Tarjoa gochujangin kanssa ja sekoita ennen syömistä."
          ]
        },
        "variants": [
          "Dolsot bibimbap tarjoillaan kuumassa kivikulhossa."
        ],
        "serving": [
          "Tarjoa kimchin kanssa."
        ],
        "commonMistakes": [
          "Vältä kaikkien kasvisten kypsentämistä liian pehmeiksi."
        ]
      }
    },
    "is": {
      "summary": "Kóreskur hrísgrjónaréttur með grænmeti, gochujang og oft eggi eða kjöti.",
      "body": {
        "overview": "Hráefnin eru elduð hvert í sínu lagi og blandað við hrísgrjón við borðið.",
        "history": "Bibimbap er til í ýmsum svæðisbundnum útgáfum, meðal annars í Jeonju.",
        "flavor": "Sterkt, hnetukennt og ferskt með ólíkri áferð grænmetis.",
        "technique": "Steikið eða snöggsjóðið grænmetið hvert í sínu lagi.",
        "essentials": [
          "400 g soðin hrísgrjón",
          "200 g spínat",
          "2 gulrætur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30–45 mín.",
          "ingredients": [
            "400 g soðin hrísgrjón",
            "200 g spínat",
            "2 gulrætur",
            "150 g baunaspírur",
            "4 egg",
            "gochujang",
            "sesamolía"
          ],
          "steps": [
            "Eldið grænmetið sér og smakkið til með sesamolíu.",
            "Steikið eggin eftir smekk.",
            "Skiptið heitum hrísgrjónum í skálar og setjið grænmeti og egg ofan á.",
            "Berið fram með gochujang og blandið saman fyrir máltíðina."
          ]
        },
        "variants": [
          "Dolsot bibimbap er borið fram í heitri steinskál."
        ],
        "serving": [
          "Berið fram með kimchi."
        ],
        "commonMistakes": [
          "Forðist að elda allt grænmetið of mjúkt."
        ]
      }
    }
  },
  "bulgogi": {
    "nn": {
      "summary": "Tynne skiver marinert koreansk storfekjøt, steikte eller grilla.",
      "body": {
        "overview": "Soyasaus, kvitlauk, sukker og sesamolje gjev kjøtet særmerkt smak.",
        "history": "Bulgogi er ein kjend del av koreansk grillmat.",
        "flavor": "Søtleg, salt og rista.",
        "technique": "Skjer kjøtet tynt på tvers av fibrane og steik i små omgangar.",
        "essentials": [
          "500 g storfekjøt",
          "3 ss soyasaus",
          "1 ss sukker"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 25 min + marinering",
          "ingredients": [
            "500 g storfekjøt",
            "3 ss soyasaus",
            "1 ss sukker",
            "2 kvitlauksfedd",
            "1 ss sesamolje",
            "1 lita pære",
            "vårlauk"
          ],
          "steps": [
            "Riv pæra og bland marinaden.",
            "Skjer kjøtet tynt og mariner i kjøleskap i 30 minutt.",
            "Steik i små omgangar til kjøtet er ferdig.",
            "Topp med vårlauk."
          ]
        },
        "variants": [
          "Variant med svin eller sterk marinade finst òg."
        ],
        "serving": [
          "Server med ris, salatblad og banchan."
        ],
        "commonMistakes": [
          "Ikkje overfyll steikjepanna."
        ]
      }
    },
    "sv": {
      "summary": "Tunna skivor marinerat koreanskt nötkött, stekta eller grillade.",
      "body": {
        "overview": "Soja, vitlök, socker och sesamolja ger köttet dess karakteristiska smak.",
        "history": "Bulgogi är en välkänd del av koreansk grillmat.",
        "flavor": "Sötaktig, salt och rostad.",
        "technique": "Skär köttet tunt tvärs över fibrerna och stek i små omgångar.",
        "essentials": [
          "500 g nötkött",
          "3 msk soja",
          "1 msk socker"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 25 min + marinering",
          "ingredients": [
            "500 g nötkött",
            "3 msk soja",
            "1 msk socker",
            "2 vitlöksklyftor",
            "1 msk sesamolja",
            "1 litet päron",
            "salladslök"
          ],
          "steps": [
            "Riv päronet och blanda marinaden.",
            "Skär köttet tunt och marinera i kylskåp i 30 minuter.",
            "Stek i små omgångar tills köttet är klart.",
            "Toppa med salladslök."
          ]
        },
        "variants": [
          "Varianter med fläsk eller stark marinad finns också."
        ],
        "serving": [
          "Servera med ris, salladsblad och banchan."
        ],
        "commonMistakes": [
          "Överfyll inte stekpannan."
        ]
      }
    },
    "da": {
      "summary": "Tynde skiver marineret koreansk oksekød, stegt eller grillet.",
      "body": {
        "overview": "Sojasauce, hvidløg, sukker og sesamolie giver kødet karakteristisk smag.",
        "history": "Bulgogi er en kendt del af koreansk grillmad.",
        "flavor": "Sødlig, salt og ristet.",
        "technique": "Skær kødet tyndt på tværs af fibrene, og steg ad små omgange.",
        "essentials": [
          "500 g oksekød",
          "3 spsk sojasauce",
          "1 spsk sukker"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 25 min + marinering",
          "ingredients": [
            "500 g oksekød",
            "3 spsk sojasauce",
            "1 spsk sukker",
            "2 fed hvidløg",
            "1 spsk sesamolie",
            "1 lille pære",
            "forårsløg"
          ],
          "steps": [
            "Riv pæren, og bland marinaden.",
            "Skær kødet tyndt, og marinér i køleskab i 30 minutter.",
            "Steg ad små omgange, til kødet er færdigt.",
            "Top med forårsløg."
          ]
        },
        "variants": [
          "Der findes også varianter med svinekød eller stærk marinade."
        ],
        "serving": [
          "Servér med ris, salatblade og banchan."
        ],
        "commonMistakes": [
          "Overfyld ikke stegepanden."
        ]
      }
    },
    "fi": {
      "summary": "Ohuita marinoituja korealaisia naudanlihaviipaleita paistettuina tai grillattuina.",
      "body": {
        "overview": "Soijakastike, valkosipuli, sokeri ja seesamiöljy antavat lihalle ominaisen maun.",
        "history": "Bulgogi on tunnettu korealainen grilliruoka.",
        "flavor": "Makeahko, suolainen ja paahteinen.",
        "technique": "Viipaloi liha ohuesti poikkisyin ja paista pienissä erissä.",
        "essentials": [
          "500 g naudanlihaa",
          "3 rkl soijakastiketta",
          "1 rkl sokeria"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 25 min + marinointi",
          "ingredients": [
            "500 g naudanlihaa",
            "3 rkl soijakastiketta",
            "1 rkl sokeria",
            "2 valkosipulinkynttä",
            "1 rkl seesamiöljyä",
            "1 pieni päärynä",
            "kevätsipulia"
          ],
          "steps": [
            "Raasta päärynä ja sekoita marinadi.",
            "Viipaloi liha ohuesti ja marinoi jääkaapissa 30 minuuttia.",
            "Paista pienissä erissä kypsäksi.",
            "Viimeistele kevätsipulilla."
          ]
        },
        "variants": [
          "Myös porsaanlihasta tai tulisella marinadilla tehtyjä muunnelmia on olemassa."
        ],
        "serving": [
          "Tarjoa riisin, salaatinlehtien ja banchanin kanssa."
        ],
        "commonMistakes": [
          "Älä täytä paistinpannua liian täyteen."
        ]
      }
    },
    "is": {
      "summary": "Þunnar sneiðar af marineruðu kóresku nautakjöti, steiktar eða grillaðar.",
      "body": {
        "overview": "Sojasósa, hvítlaukur, sykur og sesamolía gefa kjötinu einkennandi bragð.",
        "history": "Bulgogi er þekktur hluti kóreskrar grillmatargerðar.",
        "flavor": "Sætlegt, salt og ristað.",
        "technique": "Skerið kjötið þunnt þvert á vöðvaþræðina og steikið í litlum skömmtum.",
        "essentials": [
          "500 g nautakjöt",
          "3 msk sojasósa",
          "1 msk sykur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 25 mín. + marinering",
          "ingredients": [
            "500 g nautakjöt",
            "3 msk sojasósa",
            "1 msk sykur",
            "2 hvítlauksrif",
            "1 msk sesamolía",
            "1 lítil pera",
            "vorlaukur"
          ],
          "steps": [
            "Rífið peruna og blandið marineringuna.",
            "Skerið kjötið þunnt og marinerið í ísskáp í 30 mínútur.",
            "Steikið í litlum skömmtum þar til kjötið er tilbúið.",
            "Setjið vorlauk ofan á."
          ]
        },
        "variants": [
          "Einnig eru til afbrigði með svínakjöti eða sterkri marineringu."
        ],
        "serving": [
          "Berið fram með hrísgrjónum, salatblöðum og banchan."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki steikarpönnuna."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
