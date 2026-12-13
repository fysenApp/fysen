import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave16 = {
  "smorrebrod": {
    "nn": {
      "summary": "Ope dansk smørbrød, ofte på rugbrød med pålegg og garnityr.",
      "body": {
        "overview": "Brødet blir toppa med gjennomtenkte kombinasjonar av fisk, kjøt, egg eller grønsaker.",
        "history": "Smørrebrød er ein sentral del av dansk lunsj- og restaurantkultur.",
        "flavor": "Kontrastar mellom kraftig rugbrød, kremete pålegg og friskt eller syrleg tilbehøyr.",
        "technique": "Vel pålegg som passar saman, og set saman rett før servering.",
        "essentials": [
          "4 skiver rugbrød",
          "smør",
          "2 kokte egg"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 20 min",
          "ingredients": [
            "4 skiver rugbrød",
            "smør",
            "2 kokte egg",
            "150 g kokte reker",
            "majones",
            "sitron",
            "dill"
          ],
          "steps": [
            "Smør rugbrødet.",
            "Skjer egga i skiver og legg på brødet.",
            "Fordel reker og litt majones.",
            "Pynt med dill og sitron."
          ]
        },
        "variants": [
          "Sild, roastbiff med remulade og leverpostei er andre vanlege variantar."
        ],
        "serving": [
          "Server som lunsj med kniv og gaffel."
        ],
        "commonMistakes": [
          "Unngå å la fuktig pålegg liggje lenge på brødet."
        ]
      }
    },
    "sv": {
      "summary": "Öppen dansk smörgås, ofta på rågbröd med pålägg och garnering.",
      "body": {
        "overview": "Brödet toppas med genomtänkta kombinationer av fisk, kött, ägg eller grönsaker.",
        "history": "Smørrebrød är en central del av dansk lunch- och restaurangkultur.",
        "flavor": "Kontraster mellan kraftigt rågbröd, krämigt pålägg och friska eller syrliga tillbehör.",
        "technique": "Välj pålägg som passar ihop och lägg samman strax före servering.",
        "essentials": [
          "4 skivor rågbröd",
          "smör",
          "2 kokta ägg"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 20 min",
          "ingredients": [
            "4 skivor rågbröd",
            "smör",
            "2 kokta ägg",
            "150 g kokta räkor",
            "majonnäs",
            "citron",
            "dill"
          ],
          "steps": [
            "Bred smör på rågbrödet.",
            "Skiva äggen och lägg på brödet.",
            "Fördela räkor och lite majonnäs.",
            "Garnera med dill och citron."
          ]
        },
        "variants": [
          "Sill, rostbiff med remoulad och leverpastej är andra vanliga varianter."
        ],
        "serving": [
          "Servera till lunch med kniv och gaffel."
        ],
        "commonMistakes": [
          "Undvik att låta fuktiga pålägg ligga länge på brödet."
        ]
      }
    },
    "da": {
      "summary": "Åbent dansk smørrebrød, ofte på rugbrød med pålæg og pynt.",
      "body": {
        "overview": "Brødet toppes med gennemtænkte kombinationer af fisk, kød, æg eller grøntsager.",
        "history": "Smørrebrød er en central del af dansk frokost- og restaurantkultur.",
        "flavor": "Kontraster mellem kraftigt rugbrød, cremet pålæg og friskt eller syrligt tilbehør.",
        "technique": "Vælg pålæg, der passer sammen, og anret lige før servering.",
        "essentials": [
          "4 skiver rugbrød",
          "smør",
          "2 kogte æg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 20 min",
          "ingredients": [
            "4 skiver rugbrød",
            "smør",
            "2 kogte æg",
            "150 g kogte rejer",
            "mayonnaise",
            "citron",
            "dild"
          ],
          "steps": [
            "Smør rugbrødet.",
            "Skær æggene i skiver, og læg dem på brødet.",
            "Fordel rejer og lidt mayonnaise.",
            "Pynt med dild og citron."
          ]
        },
        "variants": [
          "Sild, roastbeef med remoulade og leverpostej er andre almindelige varianter."
        ],
        "serving": [
          "Servér til frokost med kniv og gaffel."
        ],
        "commonMistakes": [
          "Undgå at lade fugtigt pålæg ligge længe på brødet."
        ]
      }
    },
    "fi": {
      "summary": "Tanskalainen avoin voileipä, usein ruisleivällä, päällisillä ja koristeilla.",
      "body": {
        "overview": "Leivän päälle kootaan harkittuja yhdistelmiä kalasta, lihasta, kananmunasta tai kasviksista.",
        "history": "Smørrebrød on keskeinen osa tanskalaista lounas- ja ravintolakulttuuria.",
        "flavor": "Voimakkaan ruisleivän, kermaisten päällisten ja raikkaiden tai happamien lisukkeiden kontrasti.",
        "technique": "Valitse yhteensopivat päälliset ja kokoa leivät juuri ennen tarjoilua.",
        "essentials": [
          "4 viipaletta ruisleipää",
          "voita",
          "2 keitettyä kananmunaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 20 min",
          "ingredients": [
            "4 viipaletta ruisleipää",
            "voita",
            "2 keitettyä kananmunaa",
            "150 g keitettyjä katkarapuja",
            "majoneesia",
            "sitruunaa",
            "tilliä"
          ],
          "steps": [
            "Voitele ruisleipä.",
            "Viipaloi kananmunat ja aseta leivälle.",
            "Jaa päälle katkaravut ja hieman majoneesia.",
            "Koristele tillillä ja sitruunalla."
          ]
        },
        "variants": [
          "Silli, paahtopaisti remouladekastikkeella ja maksapasteija ovat muita yleisiä muunnelmia."
        ],
        "serving": [
          "Tarjoa lounaaksi veitsen ja haarukan kanssa."
        ],
        "commonMistakes": [
          "Vältä kosteiden päällisten pitämistä pitkään leivän päällä."
        ]
      }
    },
    "is": {
      "summary": "Opin dönsk samloka, oft á rúgbrauði með áleggi og skrauti.",
      "body": {
        "overview": "Brauðið er þakið vel völdum samsetningum af fiski, kjöti, eggjum eða grænmeti.",
        "history": "Smørrebrød skipar stóran sess í danskri hádegis- og veitingahúsamenningu.",
        "flavor": "Andstæður kraftmikils rúgbrauðs, rjómakennds áleggs og fersks eða súrs meðlætis.",
        "technique": "Veljið álegg sem passar saman og setjið saman rétt fyrir framreiðslu.",
        "essentials": [
          "4 sneiðar af rúgbrauði",
          "smjör",
          "2 soðin egg"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 20 mín.",
          "ingredients": [
            "4 sneiðar af rúgbrauði",
            "smjör",
            "2 soðin egg",
            "150 g soðnar rækjur",
            "majónes",
            "sítróna",
            "dill"
          ],
          "steps": [
            "Smyrjið rúgbrauðið.",
            "Skerið eggin í sneiðar og leggið á brauðið.",
            "Dreifið rækjum og smá majónesi yfir.",
            "Skreytið með dilli og sítrónu."
          ]
        },
        "variants": [
          "Síld, roastbeef með remúlaði og lifrarkæfa eru önnur algeng afbrigði."
        ],
        "serving": [
          "Berið fram í hádeginu með hníf og gaffli."
        ],
        "commonMistakes": [
          "Forðist að láta rakt álegg liggja lengi á brauðinu."
        ]
      }
    }
  },
  "lohikeitto": {
    "nn": {
      "summary": "Finsk laksesuppe med poteter, dill og ofte fløyte.",
      "body": {
        "overview": "Poteter og grønsaker blir kokte i kraft før laksen blir tilsett mot slutten.",
        "history": "Lohikeitto er ei finsk fiskesuppe med både kremete og klare regionale variantar.",
        "flavor": "Mild, fyldig og frisk av dill.",
        "technique": "Lat laksen trekkje varsamt, utan langvarig koking.",
        "essentials": [
          "500 g laksefilet utan bein",
          "500 g poteter",
          "1 purre"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 35 min",
          "ingredients": [
            "500 g laksefilet utan bein",
            "500 g poteter",
            "1 purre",
            "2 gulrøter",
            "800 ml fiskekraft",
            "200 ml fløyte",
            "dill",
            "smør"
          ],
          "steps": [
            "Fres purre i smør.",
            "Tilset kraft, poteter og gulrot og kok til grønsakene er møre.",
            "Tilset fløyte og laks i terningar, og lat trekkje til fisken er gjennomkokt.",
            "Smak til og tilset dill."
          ]
        },
        "variants": [
          "I Kainuu finst ein variant utan fløyte."
        ],
        "serving": [
          "Server med rugbrød."
        ],
        "commonMistakes": [
          "Ikkje kok laksen så lenge at han blir tørr."
        ]
      }
    },
    "sv": {
      "summary": "Finsk laxsoppa med potatis, dill och ofta grädde.",
      "body": {
        "overview": "Potatis och grönsaker kokas i buljong innan laxen tillsätts mot slutet.",
        "history": "Lohikeitto är en finsk fisksoppa med både krämiga och klara regionala varianter.",
        "flavor": "Mild, fyllig och frisk av dill.",
        "technique": "Låt laxen sjuda försiktigt utan långvarig kokning.",
        "essentials": [
          "500 g benfri laxfilé",
          "500 g potatis",
          "1 purjolök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 35 min",
          "ingredients": [
            "500 g benfri laxfilé",
            "500 g potatis",
            "1 purjolök",
            "2 morötter",
            "800 ml fiskbuljong",
            "200 ml grädde",
            "dill",
            "smör"
          ],
          "steps": [
            "Fräs purjolök i smör.",
            "Tillsätt buljong, potatis och morot och koka tills de är mjuka.",
            "Tillsätt grädde och tärnad lax och låt sjuda tills fisken är genomkokt.",
            "Smaka av och tillsätt dill."
          ]
        },
        "variants": [
          "I Kajanaland finns en variant utan grädde."
        ],
        "serving": [
          "Servera med rågbröd."
        ],
        "commonMistakes": [
          "Koka inte laxen så länge att den blir torr."
        ]
      }
    },
    "da": {
      "summary": "Finsk laksesuppe med kartofler, dild og ofte fløde.",
      "body": {
        "overview": "Kartofler og grøntsager koges i fond, før laksen tilsættes mod slutningen.",
        "history": "Lohikeitto er en finsk fiskesuppe med både cremede og klare regionale varianter.",
        "flavor": "Mild, fyldig og frisk af dild.",
        "technique": "Lad laksen simre forsigtigt uden langvarig kogning.",
        "essentials": [
          "500 g laksefilet uden ben",
          "500 g kartofler",
          "1 porre"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 35 min",
          "ingredients": [
            "500 g laksefilet uden ben",
            "500 g kartofler",
            "1 porre",
            "2 gulerødder",
            "800 ml fiskefond",
            "200 ml fløde",
            "dild",
            "smør"
          ],
          "steps": [
            "Svits porre i smør.",
            "Tilsæt fond, kartofler og gulerod, og kog dem møre.",
            "Tilsæt fløde og laks i tern, og lad simre, til fisken er gennemkogt.",
            "Smag til, og tilsæt dild."
          ]
        },
        "variants": [
          "I Kainuu findes en variant uden fløde."
        ],
        "serving": [
          "Servér med rugbrød."
        ],
        "commonMistakes": [
          "Kog ikke laksen så længe, at den bliver tør."
        ]
      }
    },
    "fi": {
      "summary": "Suomalainen lohikeitto, jossa on perunoita, tilliä ja usein kermaa.",
      "body": {
        "overview": "Perunat ja kasvikset keitetään liemessä ennen lohen lisäämistä loppuvaiheessa.",
        "history": "Lohikeitosta on Suomessa sekä kermaisia että kirkasliemisiä alueellisia muunnelmia.",
        "flavor": "Mieto ja täyteläinen, tillin raikastama.",
        "technique": "Kypsennä lohi varovasti hauduttamalla, älä keitä pitkään.",
        "essentials": [
          "500 g ruodotonta lohifileetä",
          "500 g perunoita",
          "1 purjo"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 35 min",
          "ingredients": [
            "500 g ruodotonta lohifileetä",
            "500 g perunoita",
            "1 purjo",
            "2 porkkanaa",
            "800 ml kalalientä",
            "200 ml kermaa",
            "tilliä",
            "voita"
          ],
          "steps": [
            "Kuullota purjo voissa.",
            "Lisää liemi, perunat ja porkkanat ja keitä pehmeiksi.",
            "Lisää kerma ja kuutioitu lohi, hauduta kala läpikypsäksi.",
            "Mausta ja lisää tilli."
          ]
        },
        "variants": [
          "Kainuussa tunnetaan kermaton muunnelma."
        ],
        "serving": [
          "Tarjoa ruisleivän kanssa."
        ],
        "commonMistakes": [
          "Älä keitä lohta niin pitkään, että se kuivuu."
        ]
      }
    },
    "is": {
      "summary": "Finnsk laxasúpa með kartöflum, dilli og oft rjóma.",
      "body": {
        "overview": "Kartöflur og grænmeti eru soðin í soði áður en laxinum er bætt við undir lokin.",
        "history": "Lohikeitto er finnsk fiskisúpa með bæði rjómakenndum og tærum svæðisbundnum afbrigðum.",
        "flavor": "Milt, bragðmikið og ferskt af dilli.",
        "technique": "Látið laxinn malla varlega án langvarandi suðu.",
        "essentials": [
          "500 g beinlaus laxaflök",
          "500 g kartöflur",
          "1 blaðlaukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 35 mín.",
          "ingredients": [
            "500 g beinlaus laxaflök",
            "500 g kartöflur",
            "1 blaðlaukur",
            "2 gulrætur",
            "800 ml fisksoð",
            "200 ml rjómi",
            "dill",
            "smjör"
          ],
          "steps": [
            "Steikið blaðlauk í smjöri.",
            "Bætið soði, kartöflum og gulrótum við og sjóðið þar til mjúkt.",
            "Bætið rjóma og laxateningum við og látið malla þar til fiskurinn er gegnsoðinn.",
            "Smakkið til og bætið dilli við."
          ]
        },
        "variants": [
          "Í Kainuu er til afbrigði án rjóma."
        ],
        "serving": [
          "Berið fram með rúgbrauði."
        ],
        "commonMistakes": [
          "Sjóðið laxinn ekki svo lengi að hann verði þurr."
        ]
      }
    }
  },
  "plokkfiskur": {
    "nn": {
      "summary": "Islandsk fiskerett med kokt kvit fisk, poteter og lys saus.",
      "body": {
        "overview": "Flaka fisk og poteter blir vende i ein kremete saus med lauk.",
        "history": "Plokkfiskur er tradisjonell islandsk kvardagsmat som òg eignar seg til å bruke fiskerestar.",
        "flavor": "Mild, kremete og mettande.",
        "technique": "Vend fisken varsamt inn i sausen så noko av flakstrukturen blir bevart.",
        "essentials": [
          "500 g torsk eller hyse",
          "500 g poteter",
          "1 lauk"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min",
          "ingredients": [
            "500 g torsk eller hyse",
            "500 g poteter",
            "1 lauk",
            "40 g smør",
            "40 g mjøl",
            "400 ml mjølk",
            "salt og pepar"
          ],
          "steps": [
            "Kok potetene møre og trekk fisken til gjennomkokt.",
            "Fres lauk i smør og rør inn mjøl.",
            "Spe med mjølk og lat sausen småkoke.",
            "Vend inn potetbitar og flaka fisk, varm gjennom og smak til."
          ]
        },
        "variants": [
          "Nokre variantar blir gratinerte med ost."
        ],
        "serving": [
          "Server med islandsk rugbrød eller anna mørkt brød."
        ],
        "commonMistakes": [
          "Ikkje rør så hardt at fisken blir heilt mosa."
        ]
      }
    },
    "sv": {
      "summary": "Isländsk fiskrätt med kokt vit fisk, potatis och ljus sås.",
      "body": {
        "overview": "Fisk i bitar och potatis vänds ner i en krämig sås med lök.",
        "history": "Plokkfiskur är traditionell isländsk vardagsmat som också passar för fiskrester.",
        "flavor": "Mild, krämig och mättande.",
        "technique": "Vänd försiktigt ner fisken i såsen så att en del av fiskens struktur bevaras.",
        "essentials": [
          "500 g torsk eller kolja",
          "500 g potatis",
          "1 lök"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min",
          "ingredients": [
            "500 g torsk eller kolja",
            "500 g potatis",
            "1 lök",
            "40 g smör",
            "40 g mjöl",
            "400 ml mjölk",
            "salt och peppar"
          ],
          "steps": [
            "Koka potatisen mjuk och sjud fisken tills den är genomkokt.",
            "Fräs lök i smör och rör ner mjöl.",
            "Späd med mjölk och låt såsen sjuda.",
            "Vänd ner potatisbitar och fisk i bitar, värm igenom och smaka av."
          ]
        },
        "variants": [
          "Vissa varianter gratineras med ost."
        ],
        "serving": [
          "Servera med isländskt rågbröd eller annat mörkt bröd."
        ],
        "commonMistakes": [
          "Rör inte så kraftigt att fisken blir helt mosad."
        ]
      }
    },
    "da": {
      "summary": "Islandsk fiskeret med kogt hvid fisk, kartofler og lys sauce.",
      "body": {
        "overview": "Fisk i flager og kartofler vendes i en cremet sauce med løg.",
        "history": "Plokkfiskur er traditionel islandsk hverdagsmad, som også egner sig til at bruge fiskerester.",
        "flavor": "Mild, cremet og mættende.",
        "technique": "Vend forsigtigt fisken i saucen, så noget af flagestrukturen bevares.",
        "essentials": [
          "500 g torsk eller kuller",
          "500 g kartofler",
          "1 løg"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min",
          "ingredients": [
            "500 g torsk eller kuller",
            "500 g kartofler",
            "1 løg",
            "40 g smør",
            "40 g mel",
            "400 ml mælk",
            "salt og peber"
          ],
          "steps": [
            "Kog kartoflerne møre, og lad fisken simre, til den er gennemkogt.",
            "Svits løg i smør, og rør mel i.",
            "Spæd med mælk, og lad saucen simre.",
            "Vend kartoffelstykker og fisk i flager i, varm igennem, og smag til."
          ]
        },
        "variants": [
          "Nogle varianter gratineres med ost."
        ],
        "serving": [
          "Servér med islandsk rugbrød eller andet mørkt brød."
        ],
        "commonMistakes": [
          "Rør ikke så kraftigt, at fisken bliver helt moset."
        ]
      }
    },
    "fi": {
      "summary": "Islantilainen kalaruoka, jossa on keitettyä vaaleaa kalaa, perunoita ja vaaleaa kastiketta.",
      "body": {
        "overview": "Paloiteltu kala ja perunat sekoitetaan kermaiseen sipulikastikkeeseen.",
        "history": "Plokkfiskur on perinteistä islantilaista arkiruokaa, johon voi hyödyntää myös ylijääneen kalan.",
        "flavor": "Mieto, kermainen ja täyttävä.",
        "technique": "Kääntele kala varovasti kastikkeeseen, jotta kalan rakenne säilyy osittain.",
        "essentials": [
          "500 g turskaa tai koljaa",
          "500 g perunoita",
          "1 sipuli"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min",
          "ingredients": [
            "500 g turskaa tai koljaa",
            "500 g perunoita",
            "1 sipuli",
            "40 g voita",
            "40 g jauhoja",
            "400 ml maitoa",
            "suolaa ja pippuria"
          ],
          "steps": [
            "Keitä perunat pehmeiksi ja hauduta kala läpikypsäksi.",
            "Kuullota sipuli voissa ja sekoita jauhot joukkoon.",
            "Lisää maito vähitellen ja anna kastikkeen hautua.",
            "Kääntele joukkoon perunapalat ja paloiteltu kala, kuumenna ja mausta."
          ]
        },
        "variants": [
          "Jotkin muunnelmat gratinoidaan juustolla."
        ],
        "serving": [
          "Tarjoa islantilaisen ruisleivän tai muun tumman leivän kanssa."
        ],
        "commonMistakes": [
          "Älä sekoita niin voimakkaasti, että kala soseutuu kokonaan."
        ]
      }
    },
    "is": {
      "summary": "Íslenskur fiskréttur með soðnum hvítum fiski, kartöflum og hvítri sósu.",
      "body": {
        "overview": "Fiskur í flögum og kartöflur eru sett í rjómakennda sósu með lauk.",
        "history": "Plokkfiskur er hefðbundinn íslenskur hversdagsmatur sem hentar einnig vel til að nýta fiskafganga.",
        "flavor": "Milt, rjómakennt og mettandi.",
        "technique": "Blandið fiskinum varlega saman við sósuna svo eitthvað af flögum fisksins haldist.",
        "essentials": [
          "500 g þorskur eða ýsa",
          "500 g kartöflur",
          "1 laukur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín.",
          "ingredients": [
            "500 g þorskur eða ýsa",
            "500 g kartöflur",
            "1 laukur",
            "40 g smjör",
            "40 g hveiti",
            "400 ml mjólk",
            "salt og pipar"
          ],
          "steps": [
            "Sjóðið kartöflurnar þar til þær eru mjúkar og fiskinn þar til hann er gegnsoðinn.",
            "Steikið lauk í smjöri og hrærið hveiti saman við.",
            "Bætið mjólkinni smám saman við og látið sósuna malla.",
            "Blandið kartöflubitum og fiski í flögum saman við, hitið í gegn og smakkið til."
          ]
        },
        "variants": [
          "Sum afbrigði eru gratíneruð með osti."
        ],
        "serving": [
          "Berið fram með íslensku rúgbrauði eða öðru dökku brauði."
        ],
        "commonMistakes": [
          "Hrærið ekki svo kröftuglega að fiskurinn verði alveg að mauki."
        ]
      }
    }
  },
  "boeuf-bourguignon": {
    "nn": {
      "summary": "Fransk storfekjøtgryte med raudvin, sopp og lauk.",
      "body": {
        "overview": "Grytekjøt blir braisert langsamt i ein aromatisk saus.",
        "history": "Retten er knytt til kjøkkenet og vintradisjonen i Bourgogne.",
        "flavor": "Djup, fyldig og aromatisk.",
        "technique": "Brun kjøtet i omgangar og lat det trekkje til mørt.",
        "essentials": [
          "800 g storfekjøt til gryte",
          "100 g bacon",
          "2 gulrøter"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 3 timar",
          "ingredients": [
            "800 g storfekjøt til gryte",
            "100 g bacon",
            "2 gulrøter",
            "1 lauk",
            "400 ml raudvin",
            "250 ml kraft",
            "200 g sopp",
            "timian",
            "mjøl",
            "smør"
          ],
          "steps": [
            "Brun kjøtet og baconet.",
            "Fres lauk og gulrot, dryss over litt mjøl og tilset vin, kraft og timian.",
            "Lat trekkje under lok til kjøtet er mørt, omtrent to til tre timar.",
            "Steik soppen separat og vend han inn før servering."
          ]
        },
        "variants": [
          "Nokre variantar brukar perlelauk og vinmarinering over natta."
        ],
        "serving": [
          "Server med potetmos eller brød."
        ],
        "commonMistakes": [
          "Unngå hard koking."
        ]
      }
    },
    "sv": {
      "summary": "Fransk nötköttsgryta med rödvin, svamp och lök.",
      "body": {
        "overview": "Grytkött bräseras långsamt i en aromatisk sås.",
        "history": "Rätten förknippas med Bourgognes kök och vintradition.",
        "flavor": "Djup, fyllig och aromatisk.",
        "technique": "Bryn köttet i omgångar och låt det sjuda tills det är mört.",
        "essentials": [
          "800 g nötkött till gryta",
          "100 g bacon",
          "2 morötter"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 3 timmar",
          "ingredients": [
            "800 g nötkött till gryta",
            "100 g bacon",
            "2 morötter",
            "1 lök",
            "400 ml rödvin",
            "250 ml buljong",
            "200 g svamp",
            "timjan",
            "mjöl",
            "smör"
          ],
          "steps": [
            "Bryn köttet och baconet.",
            "Fräs lök och morot, strö över lite mjöl och tillsätt vin, buljong och timjan.",
            "Låt sjuda under lock tills köttet är mört, ungefär två till tre timmar.",
            "Stek svampen separat och vänd ner den före servering."
          ]
        },
        "variants": [
          "Vissa varianter använder pärllök och marinering i vin över natten."
        ],
        "serving": [
          "Servera med potatismos eller bröd."
        ],
        "commonMistakes": [
          "Undvik kraftig kokning."
        ]
      }
    },
    "da": {
      "summary": "Fransk oksekødsgryde med rødvin, svampe og løg.",
      "body": {
        "overview": "Grydekød braiseres langsomt i en aromatisk sauce.",
        "history": "Retten forbindes med Bourgognes køkken og vintradition.",
        "flavor": "Dyb, fyldig og aromatisk.",
        "technique": "Brun kødet ad flere omgange, og lad det simre, til det er mørt.",
        "essentials": [
          "800 g oksekød til gryderet",
          "100 g bacon",
          "2 gulerødder"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 3 timer",
          "ingredients": [
            "800 g oksekød til gryderet",
            "100 g bacon",
            "2 gulerødder",
            "1 løg",
            "400 ml rødvin",
            "250 ml fond",
            "200 g svampe",
            "timian",
            "mel",
            "smør"
          ],
          "steps": [
            "Brun kødet og baconet.",
            "Svits løg og gulerod, drys lidt mel over, og tilsæt vin, fond og timian.",
            "Lad simre under låg, til kødet er mørt, omtrent to til tre timer.",
            "Steg svampene separat, og vend dem i før servering."
          ]
        },
        "variants": [
          "Nogle varianter bruger perleløg og marinering i vin natten over."
        ],
        "serving": [
          "Servér med kartoffelmos eller brød."
        ],
        "commonMistakes": [
          "Undgå kraftig kogning."
        ]
      }
    },
    "fi": {
      "summary": "Ranskalainen naudanlihapata, jossa on punaviiniä, sieniä ja sipulia.",
      "body": {
        "overview": "Patalihaa haudutetaan hitaasti aromaattisessa kastikkeessa.",
        "history": "Ruoka yhdistetään Burgundin keittiöön ja viiniperinteeseen.",
        "flavor": "Syvä, täyteläinen ja aromaattinen.",
        "technique": "Ruskista liha erissä ja hauduta mureaksi.",
        "essentials": [
          "800 g haudutettavaa naudanlihaa",
          "100 g pekonia",
          "2 porkkanaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 3 tuntia",
          "ingredients": [
            "800 g haudutettavaa naudanlihaa",
            "100 g pekonia",
            "2 porkkanaa",
            "1 sipuli",
            "400 ml punaviiniä",
            "250 ml lientä",
            "200 g sieniä",
            "timjamia",
            "jauhoja",
            "voita"
          ],
          "steps": [
            "Ruskista liha ja pekoni.",
            "Kuullota sipuli ja porkkana, ripottele päälle hieman jauhoja ja lisää viini, liemi ja timjami.",
            "Hauduta kannen alla, kunnes liha on mureaa, noin kaksi tai kolme tuntia.",
            "Paista sienet erikseen ja kääntele joukkoon ennen tarjoilua."
          ]
        },
        "variants": [
          "Joissakin muunnelmissa käytetään helmisipuleita ja yön yli kestävää viinimarinointia."
        ],
        "serving": [
          "Tarjoa perunamuusin tai leivän kanssa."
        ],
        "commonMistakes": [
          "Vältä voimakasta kiehumista."
        ]
      }
    },
    "is": {
      "summary": "Franskur nautakjötsréttur með rauðvíni, sveppum og lauk.",
      "body": {
        "overview": "Pottréttarkjöt er látið malla hægt í ilmandi sósu.",
        "history": "Rétturinn tengist matargerð og vínhefð Búrgúndar.",
        "flavor": "Djúpt bragð, kraftmikið og ilmandi.",
        "technique": "Brúnið kjötið í skömmtum og látið það malla þar til það er meyrt.",
        "essentials": [
          "800 g nautakjöt í pottrétt",
          "100 g beikon",
          "2 gulrætur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 3 klst.",
          "ingredients": [
            "800 g nautakjöt í pottrétt",
            "100 g beikon",
            "2 gulrætur",
            "1 laukur",
            "400 ml rauðvín",
            "250 ml soð",
            "200 g sveppir",
            "timjan",
            "hveiti",
            "smjör"
          ],
          "steps": [
            "Brúnið kjötið og beikonið.",
            "Steikið lauk og gulrætur, stráið smá hveiti yfir og bætið víni, soði og timjan við.",
            "Látið malla undir loki þar til kjötið er meyrt, um tvær til þrjár klukkustundir.",
            "Steikið sveppina sér og blandið saman við fyrir framreiðslu."
          ]
        },
        "variants": [
          "Sum afbrigði nota perlulauk og marineringu í víni yfir nótt."
        ],
        "serving": [
          "Berið fram með kartöflumús eða brauði."
        ],
        "commonMistakes": [
          "Forðist kröftuga suðu."
        ]
      }
    }
  },
  "coq-au-vin": {
    "nn": {
      "summary": "Kylling braisert i vin med bacon, lauk og sopp.",
      "body": {
        "overview": "Kyllingstykke blir bruna og trekte i vinsaus med aromatiske ingrediensar.",
        "history": "Tradisjonelt kunne retten bruke eldre hanar som trong lang tilbereding, medan ein i dag ofte brukar kylling.",
        "flavor": "Fyldig, urteprega og vinaktig.",
        "technique": "Brun kyllingen og lat sausen småkoke varsamt.",
        "essentials": [
          "1 kg kyllinglår",
          "100 g bacon",
          "200 g sopp"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min",
          "ingredients": [
            "1 kg kyllinglår",
            "100 g bacon",
            "200 g sopp",
            "150 g små lauk",
            "400 ml raudvin",
            "200 ml kraft",
            "timian",
            "kvitlauk"
          ],
          "steps": [
            "Brun bacon og kylling i ei gryte.",
            "Fres lauk og kvitlauk.",
            "Tilset vin, kraft og timian og lat kyllingen trekkje til gjennomsteikt og mør.",
            "Steik soppen og vend han inn."
          ]
        },
        "variants": [
          "Coq au riesling er ein kvitvinsvariant."
        ],
        "serving": [
          "Server med poteter eller brød."
        ],
        "commonMistakes": [
          "Ikkje kok kyllingen så hardt at kjøtet blir tørt."
        ]
      }
    },
    "sv": {
      "summary": "Kyckling bräserad i vin med bacon, lök och svamp.",
      "body": {
        "overview": "Kycklingbitar bryns och får sjuda i vinsås med aromatiska ingredienser.",
        "history": "Traditionellt kunde rätten tillagas med äldre tuppar som behövde lång tillagning, medan kyckling ofta används i dag.",
        "flavor": "Fyllig, örtig och vinaktig.",
        "technique": "Bryn kycklingen och låt såsen sjuda försiktigt.",
        "essentials": [
          "1 kg kycklinglår",
          "100 g bacon",
          "200 g svamp"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min",
          "ingredients": [
            "1 kg kycklinglår",
            "100 g bacon",
            "200 g svamp",
            "150 g små lökar",
            "400 ml rödvin",
            "200 ml buljong",
            "timjan",
            "vitlök"
          ],
          "steps": [
            "Bryn bacon och kyckling i en gryta.",
            "Fräs lök och vitlök.",
            "Tillsätt vin, buljong och timjan och låt kycklingen sjuda tills den är genomkokt och mör.",
            "Stek svampen och vänd ner den."
          ]
        },
        "variants": [
          "Coq au riesling är en vitvinsvariant."
        ],
        "serving": [
          "Servera med potatis eller bröd."
        ],
        "commonMistakes": [
          "Koka inte kycklingen så häftigt att köttet blir torrt."
        ]
      }
    },
    "da": {
      "summary": "Kylling braiseret i vin med bacon, løg og svampe.",
      "body": {
        "overview": "Kyllingestykker brunes og simrer i vinsauce med aromatiske ingredienser.",
        "history": "Traditionelt kunne retten bruge ældre haner, der krævede lang tilberedning, mens man i dag ofte bruger kylling.",
        "flavor": "Fyldig, urtepræget og med vinsmag.",
        "technique": "Brun kyllingen, og lad saucen simre forsigtigt.",
        "essentials": [
          "1 kg kyllingelår",
          "100 g bacon",
          "200 g svampe"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min",
          "ingredients": [
            "1 kg kyllingelår",
            "100 g bacon",
            "200 g svampe",
            "150 g små løg",
            "400 ml rødvin",
            "200 ml fond",
            "timian",
            "hvidløg"
          ],
          "steps": [
            "Brun bacon og kylling i en gryde.",
            "Svits løg og hvidløg.",
            "Tilsæt vin, fond og timian, og lad kyllingen simre, til den er gennemtilberedt og mør.",
            "Steg svampene, og vend dem i."
          ]
        },
        "variants": [
          "Coq au riesling er en hvidvinsvariant."
        ],
        "serving": [
          "Servér med kartofler eller brød."
        ],
        "commonMistakes": [
          "Kog ikke kyllingen så kraftigt, at kødet bliver tørt."
        ]
      }
    },
    "fi": {
      "summary": "Viinissä haudutettua kanaa, pekonia, sipulia ja sieniä.",
      "body": {
        "overview": "Kananpalat ruskistetaan ja haudutetaan viinikastikkeessa aromaattisten ainesten kanssa.",
        "history": "Perinteisesti ruokaan saatettiin käyttää vanhoja kukkoja, jotka tarvitsivat pitkän kypsennysajan. Nykyään käytetään usein kanaa.",
        "flavor": "Täyteläinen, yrttinen ja viininen.",
        "technique": "Ruskista kana ja anna kastikkeen hautua varovasti.",
        "essentials": [
          "1 kg kanan reisiä",
          "100 g pekonia",
          "200 g sieniä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min",
          "ingredients": [
            "1 kg kanan reisiä",
            "100 g pekonia",
            "200 g sieniä",
            "150 g pieniä sipuleita",
            "400 ml punaviiniä",
            "200 ml lientä",
            "timjamia",
            "valkosipulia"
          ],
          "steps": [
            "Ruskista pekoni ja kana padassa.",
            "Kuullota sipuli ja valkosipuli.",
            "Lisää viini, liemi ja timjami ja hauduta kana läpikypsäksi ja mureaksi.",
            "Paista sienet ja sekoita joukkoon."
          ]
        },
        "variants": [
          "Coq au riesling on valkoviinimuunnelma."
        ],
        "serving": [
          "Tarjoa perunoiden tai leivän kanssa."
        ],
        "commonMistakes": [
          "Älä keitä kanaa niin voimakkaasti, että liha kuivuu."
        ]
      }
    },
    "is": {
      "summary": "Kjúklingur hægeldaður í víni með beikoni, lauk og sveppum.",
      "body": {
        "overview": "Kjúklingabitar eru brúnaðir og látnir malla í vínsósu með ilmandi hráefnum.",
        "history": "Hefðbundið var stundum notast við eldri hana sem þurftu langan eldunartíma, en í dag er oft notaður kjúklingur.",
        "flavor": "Bragðmikið, kryddjurtakennt og með vínkeim.",
        "technique": "Brúnið kjúklinginn og látið sósuna malla varlega.",
        "essentials": [
          "1 kg kjúklingalæri",
          "100 g beikon",
          "200 g sveppir"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín.",
          "ingredients": [
            "1 kg kjúklingalæri",
            "100 g beikon",
            "200 g sveppir",
            "150 g litlir laukar",
            "400 ml rauðvín",
            "200 ml soð",
            "timjan",
            "hvítlaukur"
          ],
          "steps": [
            "Brúnið beikon og kjúkling í potti.",
            "Steikið lauk og hvítlauk.",
            "Bætið víni, soði og timjan við og látið kjúklinginn malla þar til hann er gegnsoðinn og meyr.",
            "Steikið sveppina og blandið saman við."
          ]
        },
        "variants": [
          "Coq au riesling er afbrigði með hvítvíni."
        ],
        "serving": [
          "Berið fram með kartöflum eða brauði."
        ],
        "commonMistakes": [
          "Sjóðið kjúklinginn ekki svo kröftuglega að kjötið verði þurrt."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
