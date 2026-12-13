import type { FoodKnowledgeArticle } from "../types.ts";

type NordicLocale = "nn" | "sv" | "da" | "fi" | "is";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Editorial drafts, pending linguistic review. Canonical data remains unchanged.
export const nordicArticleWave12 = {
  "xiaolongbao": {
    "nn": {
      "summary": "Dampa kinesiske deigpakkar med kjøtfyll og varm kraft inni.",
      "body": {
        "overview": "Stivna kraft blir blanda i fyllet og smeltar under dampinga.",
        "history": "Xiaolongbao er særleg knytt til Jiangnan-regionen og Shanghai-området.",
        "flavor": "Saftig, mildt krydra og rik på umami.",
        "technique": "Avkjøl kraftgeléen godt og forsegl deigen grundig.",
        "essentials": [
          "300 g kveitemjøl",
          "150 ml vatn, omtrent",
          "300 g svinekjøtdeig"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 90 min + kjøling av kraft",
          "ingredients": [
            "300 g kveitemjøl",
            "150 ml vatn, omtrent",
            "300 g svinekjøtdeig",
            "200 g fast kraftgelé",
            "ingefær",
            "soyasaus",
            "vårlauk"
          ],
          "steps": [
            "Elt mjøl og vatn til ein glatt deig og lat han kvile.",
            "Bland kjøt med aromatiske ingrediensar og terningar av kald kraftgelé.",
            "Kjevle ut små, tynne deigskiver, fyll og lukk med faldar.",
            "Damp i korg til kjøtfyllet er gjennomsteikt."
          ]
        },
        "variants": [
          "Det finst variantar med krabbe og svinekjøt."
        ],
        "serving": [
          "Server med svart eddik og ingefær. Lat den varme krafta kjølne litt før du et."
        ],
        "commonMistakes": [
          "Ikkje bruk flytande kraft i fyllet eller lag hol i deigen."
        ]
      }
    },
    "sv": {
      "summary": "Ångkokta kinesiska degknyten med köttfyllning och varm buljong inuti.",
      "body": {
        "overview": "Stelnad buljong blandas i fyllningen och smälter under ångkokningen.",
        "history": "Xiaolongbao förknippas särskilt med Jiangnanregionen och Shanghaiområdet.",
        "flavor": "Saftig, milt kryddig och rik på umami.",
        "technique": "Kyl buljonggelén ordentligt och förslut degen noggrant.",
        "essentials": [
          "300 g vetemjöl",
          "150 ml vatten, ungefär",
          "300 g fläskfärs"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 90 min + kylning av buljong",
          "ingredients": [
            "300 g vetemjöl",
            "150 ml vatten, ungefär",
            "300 g fläskfärs",
            "200 g fast buljonggelé",
            "ingefära",
            "soja",
            "salladslök"
          ],
          "steps": [
            "Knåda mjöl och vatten till en slät deg och låt vila.",
            "Blanda köttet med aromatiska ingredienser och tärningar av kall buljonggelé.",
            "Kavla ut små tunna degplattor, fyll och förslut med veck.",
            "Ångkoka i korg tills köttfyllningen är genomkokt."
          ]
        },
        "variants": [
          "Varianter med krabba och fläskkött förekommer."
        ],
        "serving": [
          "Servera med svart vinäger och ingefära. Låt den varma buljongen svalna något innan du äter."
        ],
        "commonMistakes": [
          "Använd inte flytande buljong i fyllningen och gör inga hål i degen."
        ]
      }
    },
    "da": {
      "summary": "Dampede kinesiske dejpakker med kødfyld og varm fond indeni.",
      "body": {
        "overview": "Stivnet fond blandes i fyldet og smelter under dampningen.",
        "history": "Xiaolongbao forbindes især med Jiangnan-regionen og Shanghaiområdet.",
        "flavor": "Saftig, mildt krydret og rig på umami.",
        "technique": "Afkøl fondgeléen godt, og forsegl dejen omhyggeligt.",
        "essentials": [
          "300 g hvedemel",
          "150 ml vand, omtrent",
          "300 g hakket svinekød"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 90 min + køling af fond",
          "ingredients": [
            "300 g hvedemel",
            "150 ml vand, omtrent",
            "300 g hakket svinekød",
            "200 g fast fondgelé",
            "ingefær",
            "sojasauce",
            "forårsløg"
          ],
          "steps": [
            "Ælt mel og vand til en glat dej, og lad den hvile.",
            "Bland kødet med aromatiske ingredienser og tern af kold fondgelé.",
            "Rul små, tynde dejskiver ud, fyld dem, og luk med folder.",
            "Damp i en kurv, til kødfyldet er gennemtilberedt."
          ]
        },
        "variants": [
          "Der findes varianter med krabbe og svinekød."
        ],
        "serving": [
          "Servér med sort eddike og ingefær. Lad den varme fond køle lidt af, før du spiser."
        ],
        "commonMistakes": [
          "Brug ikke flydende fond i fyldet, og lav ikke huller i dejen."
        ]
      }
    },
    "fi": {
      "summary": "Höyrytettyjä kiinalaisia taikinanyyttejä, joiden sisällä on lihatäytettä ja kuumaa lientä.",
      "body": {
        "overview": "Hyytelöity liemi sekoitetaan täytteeseen, ja se sulaa höyrytyksen aikana.",
        "history": "Xiaolongbao yhdistetään erityisesti Jiangnanin alueeseen ja Shanghain seutuun.",
        "flavor": "Mehukas, miedosti mausteinen ja umamipitoinen.",
        "technique": "Jäähdytä liemihyytelö hyvin ja sulje taikina huolellisesti.",
        "essentials": [
          "300 g vehnäjauhoja",
          "150 ml vettä, suunnilleen",
          "300 g porsaan jauhelihaa"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 90 min + liemen jäähdytys",
          "ingredients": [
            "300 g vehnäjauhoja",
            "150 ml vettä, suunnilleen",
            "300 g porsaan jauhelihaa",
            "200 g kiinteää liemihyytelöä",
            "inkivääriä",
            "soijakastiketta",
            "kevätsipulia"
          ],
          "steps": [
            "Vaivaa jauhot ja vesi tasaiseksi taikinaksi ja anna levätä.",
            "Sekoita liha aromaattisiin aineksiin ja kylmän liemihyytelön kuutioihin.",
            "Kauli pieniä ohuita taikinalevyjä, täytä ja sulje laskostamalla.",
            "Höyrytä korissa, kunnes lihatäyte on läpikypsää."
          ]
        },
        "variants": [
          "On myös rapua ja porsaanlihaa sisältäviä muunnelmia."
        ],
        "serving": [
          "Tarjoa mustan etikan ja inkiväärin kanssa. Anna kuuman liemen jäähtyä hieman ennen syömistä."
        ],
        "commonMistakes": [
          "Älä käytä täytteessä nestemäistä lientä tai tee taikinaan reikiä."
        ]
      }
    },
    "is": {
      "summary": "Gufusoðnir kínverskir deigbögglar með kjötfyllingu og heitu soði inni í.",
      "body": {
        "overview": "Stífnuðu soði er blandað í fyllinguna og það bráðnar við gufusuðuna.",
        "history": "Xiaolongbao tengist einkum Jiangnan-héraði og Shanghai-svæðinu.",
        "flavor": "Safaríkt, mildilega kryddað og ríkt af umami.",
        "technique": "Kælið soðhlaupið vel og lokið deiginu vandlega.",
        "essentials": [
          "300 g hveiti",
          "150 ml vatn, um það bil",
          "300 g svínahakk"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 90 mín. + kæling soðs",
          "ingredients": [
            "300 g hveiti",
            "150 ml vatn, um það bil",
            "300 g svínahakk",
            "200 g stíft soðhlaup",
            "engifer",
            "sojasósa",
            "vorlaukur"
          ],
          "steps": [
            "Hnoðið hveiti og vatn í slétt deig og látið hvíla.",
            "Blandið kjöti við ilmandi hráefni og teninga af köldu soðhlaupi.",
            "Fletjið út litla þunna deighringi, fyllið og lokið með fellingum.",
            "Gufusjóðið í körfu þar til kjötfyllingin er gegnsoðin."
          ]
        },
        "variants": [
          "Til eru afbrigði með krabba og svínakjöti."
        ],
        "serving": [
          "Berið fram með svörtu ediki og engifer. Látið heita soðið kólna lítillega áður en borðað er."
        ],
        "commonMistakes": [
          "Notið ekki fljótandi soð í fyllinguna og gerið ekki göt á deigið."
        ]
      }
    }
  },
  "char-siu": {
    "nn": {
      "summary": "Kantonesisk omnssteikt svinekjøt med søtleg, blank glasering.",
      "body": {
        "overview": "Kjøtet blir marinert med soyasaus og aromatiske krydder før steiking.",
        "history": "Char siu er ein del av den kantonesiske siu mei-tradisjonen med steikt kjøt.",
        "flavor": "Søt-salt, aromatisk og rista.",
        "technique": "Glaser kjøtet mot slutten for å unngå brent sukker.",
        "essentials": [
          "700 g svinenakke",
          "2 ss hoisinsaus",
          "2 ss soyasaus"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 1 time + marinering",
          "ingredients": [
            "700 g svinenakke",
            "2 ss hoisinsaus",
            "2 ss soyasaus",
            "1 ss honning",
            "1 ts five spice",
            "kvitlauk"
          ],
          "steps": [
            "Bland marinaden og set av ein rein porsjon til glasering.",
            "Mariner kjøtet i kjøleskap i fleire timar.",
            "Steik på rist ved 200 °C til kjøtet når minst 63 °C i kjernen, og lat kvile i minst tre minutt.",
            "Pensle med den reserverte glaseringa mot slutten og skjer i skiver."
          ]
        },
        "variants": [
          "Ulike stykke av svin og ulike søtingsmiddel blir brukte."
        ],
        "serving": [
          "Server med ris, nudlar eller i bao."
        ],
        "commonMistakes": [
          "Ikkje bruk marinade som har vore i kontakt med rått kjøt, som ferdig glasering."
        ]
      }
    },
    "sv": {
      "summary": "Kantonesiskt ugnsstekt fläskkött med sötaktig, blank glasering.",
      "body": {
        "overview": "Köttet marineras med soja och aromatiska kryddor före stekning.",
        "history": "Char siu är en del av den kantonesiska siu mei-traditionen med stekt kött.",
        "flavor": "Sötsalt, aromatiskt och rostat.",
        "technique": "Glasera köttet mot slutet för att undvika bränt socker.",
        "essentials": [
          "700 g fläskkarré",
          "2 msk hoisinsås",
          "2 msk soja"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 1 timme + marinering",
          "ingredients": [
            "700 g fläskkarré",
            "2 msk hoisinsås",
            "2 msk soja",
            "1 msk honung",
            "1 tsk five spice",
            "vitlök"
          ],
          "steps": [
            "Blanda marinaden och spara en ren portion till glasering.",
            "Marinera köttet i kylskåp i flera timmar.",
            "Stek på galler vid 200 °C tills köttet når minst 63 °C i kärnan och låt vila minst tre minuter.",
            "Pensla med den sparade glaseringen mot slutet och skär i skivor."
          ]
        },
        "variants": [
          "Olika styckningsdetaljer av fläsk och olika sötningsmedel används."
        ],
        "serving": [
          "Servera med ris, nudlar eller i bao."
        ],
        "commonMistakes": [
          "Använd inte marinad som varit i kontakt med rått kött som färdig glasering."
        ]
      }
    },
    "da": {
      "summary": "Kantonesisk ovnstegt svinekød med sødlig, blank glasering.",
      "body": {
        "overview": "Kødet marineres med sojasauce og aromatiske krydderier før stegning.",
        "history": "Char siu er en del af den kantonesiske siu mei-tradition med stegt kød.",
        "flavor": "Sød-salt, aromatisk og ristet.",
        "technique": "Glasér kødet mod slutningen for at undgå brændt sukker.",
        "essentials": [
          "700 g svinenakke",
          "2 spsk hoisinsauce",
          "2 spsk sojasauce"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 1 time + marinering",
          "ingredients": [
            "700 g svinenakke",
            "2 spsk hoisinsauce",
            "2 spsk sojasauce",
            "1 spsk honning",
            "1 tsk five spice",
            "hvidløg"
          ],
          "steps": [
            "Bland marinaden, og reservér en ren portion til glasering.",
            "Marinér kødet i køleskab i flere timer.",
            "Steg på rist ved 200 °C, til kødet når mindst 63 °C i kernen, og lad det hvile mindst tre minutter.",
            "Pensl med den reserverede glasering mod slutningen, og skær i skiver."
          ]
        },
        "variants": [
          "Der bruges forskellige udskæringer af svin og forskellige sødemidler."
        ],
        "serving": [
          "Servér med ris, nudler eller i bao."
        ],
        "commonMistakes": [
          "Brug ikke marinade, der har været i kontakt med råt kød, som færdig glasering."
        ]
      }
    },
    "fi": {
      "summary": "Kantonilainen uunissa paistettu porsaanliha, jossa on makeahko, kiiltävä glaseeraus.",
      "body": {
        "overview": "Liha marinoidaan soijakastikkeella ja aromaattisilla mausteilla ennen paistamista.",
        "history": "Char siu kuuluu kantonilaiseen siu mei -paistilihaperinteeseen.",
        "flavor": "Makeansuolainen, aromaattinen ja paahteinen.",
        "technique": "Glaseeraa liha loppuvaiheessa, jotta sokeri ei pala.",
        "essentials": [
          "700 g porsaan kassleria",
          "2 rkl hoisinkastiketta",
          "2 rkl soijakastiketta"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 1 tunti + marinointi",
          "ingredients": [
            "700 g porsaan kassleria",
            "2 rkl hoisinkastiketta",
            "2 rkl soijakastiketta",
            "1 rkl hunajaa",
            "1 tl viismaustetta",
            "valkosipulia"
          ],
          "steps": [
            "Sekoita marinadi ja varaa puhdas annos glaseeraukseen.",
            "Marinoi lihaa jääkaapissa useita tunteja.",
            "Paista ritilällä 200 °C:ssa, kunnes lihan sisälämpötila on vähintään 63 °C, ja anna levätä vähintään kolme minuuttia.",
            "Sivele varattu glaseeraus lihan pintaan loppuvaiheessa ja viipaloi liha."
          ]
        },
        "variants": [
          "Käytetään eri porsaanlihan osia ja erilaisia makeutusaineita."
        ],
        "serving": [
          "Tarjoa riisin tai nuudelien kanssa tai baon täytteenä."
        ],
        "commonMistakes": [
          "Älä käytä raa'an lihan kanssa kosketuksissa ollutta marinadia valmiina glaseerauksena."
        ]
      }
    },
    "is": {
      "summary": "Kantónskt ofnsteikt svínakjöt með sætlegum, gljáandi hjúp.",
      "body": {
        "overview": "Kjötið er marinerað með sojasósu og ilmandi kryddi fyrir steikingu.",
        "history": "Char siu er hluti kantónskrar siu mei-hefðar fyrir steikt kjöt.",
        "flavor": "Sætsalt, ilmandi og ristað.",
        "technique": "Penslið gljáanum á undir lokin til að forðast brenndan sykur.",
        "essentials": [
          "700 g svínahnakki",
          "2 msk hoisin-sósa",
          "2 msk sojasósa"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 1 klst. + marinering",
          "ingredients": [
            "700 g svínahnakki",
            "2 msk hoisin-sósa",
            "2 msk sojasósa",
            "1 msk hunang",
            "1 tsk five spice-krydd",
            "hvítlaukur"
          ],
          "steps": [
            "Blandið marineringuna og takið hreinan skammt frá fyrir gljáann.",
            "Marinerið kjötið í ísskáp í nokkrar klukkustundir.",
            "Steikið á grind við 200 °C þar til kjarnhiti kjötsins nær minnst 63 °C og látið hvíla í minnst þrjár mínútur.",
            "Penslið með frátekna gljáanum undir lokin og skerið í sneiðar."
          ]
        },
        "variants": [
          "Mismunandi hlutar svínakjöts og sætuefni eru notuð."
        ],
        "serving": [
          "Berið fram með hrísgrjónum, núðlum eða í bao."
        ],
        "commonMistakes": [
          "Notið ekki marineringu sem hefur komist í snertingu við hrátt kjöt sem tilbúinn gljáa."
        ]
      }
    }
  },
  "chow-mein": {
    "nn": {
      "summary": "Kinesisk rett med steikte kveitenudlar, grønsaker og eventuelt kjøt.",
      "body": {
        "overview": "Nudlane blir steikte med soyasaus og tilbehøyr, og teksturen varierer frå mjuk til sprø.",
        "history": "Chow mein har mange former i kinesiske kjøkken og internasjonale kinesiske restauranttradisjonar.",
        "flavor": "Rista, salt og aromatisk.",
        "technique": "Kok nudlane til dei akkurat er møre, og steik i små omgangar.",
        "essentials": [
          "350 g eggnudlar",
          "250 g kylling",
          "150 g kål"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 30 min",
          "ingredients": [
            "350 g eggnudlar",
            "250 g kylling",
            "150 g kål",
            "1 gulrot",
            "bønnespirer",
            "2 ss soyasaus",
            "1 ss østerssaus",
            "olje"
          ],
          "steps": [
            "Kok nudlane etter rettleiinga og lat dei renne av.",
            "Skjer grønsaker og kylling i tynne bitar.",
            "Steik kyllingen gjennom og tilset grønsakene.",
            "Vend inn nudlar og saus og steik raskt på høg varme."
          ]
        },
        "variants": [
          "Variant med sprø nudlar, sjømat eller tofu."
        ],
        "serving": [
          "Server straks frå woken."
        ],
        "commonMistakes": [
          "Ikkje overfyll panna slik at nudlane dampkokar."
        ]
      }
    },
    "sv": {
      "summary": "Kinesisk rätt med stekta vetenudlar, grönsaker och eventuellt kött.",
      "body": {
        "overview": "Nudlarna steks med soja och tillbehör, och konsistensen varierar från mjuk till krispig.",
        "history": "Chow mein har många former i kinesiska kök och internationella kinesiska restaurangtraditioner.",
        "flavor": "Rostad, salt och aromatisk.",
        "technique": "Koka nudlarna precis mjuka och stek i små omgångar.",
        "essentials": [
          "350 g äggnudlar",
          "250 g kyckling",
          "150 g kål"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 30 min",
          "ingredients": [
            "350 g äggnudlar",
            "250 g kyckling",
            "150 g kål",
            "1 morot",
            "böngroddar",
            "2 msk soja",
            "1 msk ostronsås",
            "olja"
          ],
          "steps": [
            "Koka nudlarna enligt anvisningarna och låt rinna av.",
            "Skär grönsaker och kyckling i tunna bitar.",
            "Stek kycklingen genomstekt och tillsätt grönsakerna.",
            "Vänd ner nudlar och sås och stek snabbt på hög värme."
          ]
        },
        "variants": [
          "Varianter med krispiga nudlar, fisk och skaldjur eller tofu."
        ],
        "serving": [
          "Servera genast från woken."
        ],
        "commonMistakes": [
          "Överfyll inte pannan så att nudlarna ångkokas."
        ]
      }
    },
    "da": {
      "summary": "Kinesisk ret med stegte hvedenudler, grøntsager og eventuelt kød.",
      "body": {
        "overview": "Nudlerne steges med sojasauce og tilbehør, og konsistensen varierer fra blød til sprød.",
        "history": "Chow mein har mange former i kinesiske køkkener og internationale kinesiske restauranttraditioner.",
        "flavor": "Ristet, salt og aromatisk.",
        "technique": "Kog nudlerne netop møre, og steg i små omgange.",
        "essentials": [
          "350 g ægnudler",
          "250 g kylling",
          "150 g kål"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 30 min",
          "ingredients": [
            "350 g ægnudler",
            "250 g kylling",
            "150 g kål",
            "1 gulerod",
            "bønnespirer",
            "2 spsk sojasauce",
            "1 spsk østerssauce",
            "olie"
          ],
          "steps": [
            "Kog nudlerne efter anvisningen, og lad dem dryppe af.",
            "Skær grøntsager og kylling i tynde stykker.",
            "Gennemsteg kyllingen, og tilsæt grøntsagerne.",
            "Vend nudler og sauce i, og steg hurtigt ved høj varme."
          ]
        },
        "variants": [
          "Varianter med sprøde nudler, fisk og skaldyr eller tofu."
        ],
        "serving": [
          "Servér straks fra wokken."
        ],
        "commonMistakes": [
          "Overfyld ikke panden, så nudlerne dampkoges."
        ]
      }
    },
    "fi": {
      "summary": "Kiinalainen ruoka, jossa on paistettuja vehnänuudeleita, kasviksia ja mahdollisesti lihaa.",
      "body": {
        "overview": "Nuudelit paistetaan soijakastikkeen ja lisukkeiden kanssa, ja niiden rakenne vaihtelee pehmeästä rapeaan.",
        "history": "Chow meinista on monia muunnelmia kiinalaisissa keittiöissä ja kansainvälisessä kiinalaisessa ravintolaperinteessä.",
        "flavor": "Paahteinen, suolainen ja aromaattinen.",
        "technique": "Keitä nuudelit juuri kypsiksi ja paista pienissä erissä.",
        "essentials": [
          "350 g munanuudeleita",
          "250 g kanaa",
          "150 g kaalia"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 30 min",
          "ingredients": [
            "350 g munanuudeleita",
            "250 g kanaa",
            "150 g kaalia",
            "1 porkkana",
            "pavunituja",
            "2 rkl soijakastiketta",
            "1 rkl osterikastiketta",
            "öljyä"
          ],
          "steps": [
            "Keitä nuudelit ohjeen mukaan ja valuta.",
            "Leikkaa kasvikset ja kana ohuiksi paloiksi.",
            "Paista kana läpikypsäksi ja lisää kasvikset.",
            "Sekoita nuudelit ja kastike joukkoon ja paista nopeasti kovalla lämmöllä."
          ]
        },
        "variants": [
          "Muunnelmia rapeilla nuudeleilla, merenelävillä tai tofulla."
        ],
        "serving": [
          "Tarjoa heti wokkipannulta."
        ],
        "commonMistakes": [
          "Älä täytä pannua liikaa, jotta nuudelit eivät höyrysty."
        ]
      }
    },
    "is": {
      "summary": "Kínverskur réttur með steiktum hveitinúðlum, grænmeti og ef til vill kjöti.",
      "body": {
        "overview": "Núðlurnar eru steiktar með sojasósu og meðlæti og áferðin er allt frá mjúkri til stökkrar.",
        "history": "Chow mein er til í mörgum útgáfum í kínverskri matargerð og á kínverskum veitingahúsum víða um heim.",
        "flavor": "Ristað, salt og ilmandi.",
        "technique": "Sjóðið núðlurnar þar til þær eru rétt mjúkar og steikið í litlum skömmtum.",
        "essentials": [
          "350 g eggjanúðlur",
          "250 g kjúklingur",
          "150 g kál"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 30 mín.",
          "ingredients": [
            "350 g eggjanúðlur",
            "250 g kjúklingur",
            "150 g kál",
            "1 gulrót",
            "baunaspírur",
            "2 msk sojasósa",
            "1 msk ostrusósa",
            "olía"
          ],
          "steps": [
            "Sjóðið núðlurnar samkvæmt leiðbeiningum og látið renna af þeim.",
            "Skerið grænmeti og kjúkling í þunna bita.",
            "Gegnsteikið kjúklinginn og bætið grænmetinu við.",
            "Blandið núðlum og sósu saman við og steikið hratt við háan hita."
          ]
        },
        "variants": [
          "Afbrigði með stökkum núðlum, sjávarfangi eða tófú."
        ],
        "serving": [
          "Berið fram strax af wokpönnunni."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki pönnuna svo núðlurnar gufusjóðist."
        ]
      }
    }
  },
  "wonton-soup": {
    "nn": {
      "summary": "Kinesisk suppe med små fylte deigpakkar i klar kraft.",
      "body": {
        "overview": "Tynne wontonark blir fylte med kjøt eller reker og kokte.",
        "history": "Wontonsuppe finst i fleire kinesiske regionale tradisjonar, mellom anna kantonesisk nudelsuppe.",
        "flavor": "Mild, aromatisk og fyldig med mjuke deigpakkar.",
        "technique": "Forsegl arka godt og kok wontonane separat dersom krafta skal haldast klar.",
        "essentials": [
          "24 wontonark",
          "250 g svinekjøtdeig",
          "100 g reker"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 45 min",
          "ingredients": [
            "24 wontonark",
            "250 g svinekjøtdeig",
            "100 g reker",
            "ingefær",
            "soyasaus",
            "1 l kyllingkraft",
            "pak choi",
            "vårlauk"
          ],
          "steps": [
            "Finhakk rekene og bland med kjøt, ingefær og soyasaus.",
            "Fyll wontonarka og lukk kantane med litt vatn.",
            "Kok wontonane til fyllet er gjennomkokt.",
            "Varm kraft med pak choi og server wontonane i suppa med vårlauk."
          ]
        },
        "variants": [
          "Hongkong-stil blir ofte servert med tynne eggnudlar."
        ],
        "serving": [
          "Server med vårlauk og eventuelt chiliolje."
        ],
        "commonMistakes": [
          "Ikkje overfyll dei tynne arka."
        ]
      }
    },
    "sv": {
      "summary": "Kinesisk soppa med små fyllda degknyten i klar buljong.",
      "body": {
        "overview": "Tunna wontonark fylls med kött eller räkor och kokas.",
        "history": "Wontonsoppa finns i flera kinesiska regionala traditioner, bland annat kantonesisk nudelsoppa.",
        "flavor": "Mild, aromatisk och fyllig med mjuka degknyten.",
        "technique": "Förslut arken väl och koka wonton separat om buljongen ska hållas klar.",
        "essentials": [
          "24 wontonark",
          "250 g fläskfärs",
          "100 g räkor"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 45 min",
          "ingredients": [
            "24 wontonark",
            "250 g fläskfärs",
            "100 g räkor",
            "ingefära",
            "soja",
            "1 l kycklingbuljong",
            "pak choi",
            "salladslök"
          ],
          "steps": [
            "Finhacka räkorna och blanda med kött, ingefära och soja.",
            "Fyll wontonarken och förslut kanterna med lite vatten.",
            "Koka wonton tills fyllningen är genomkokt.",
            "Värm buljong med pak choi och servera wonton i soppan med salladslök."
          ]
        },
        "variants": [
          "Hongkongstil serveras ofta med tunna äggnudlar."
        ],
        "serving": [
          "Servera med salladslök och eventuellt chiliolja."
        ],
        "commonMistakes": [
          "Överfyll inte de tunna arken."
        ]
      }
    },
    "da": {
      "summary": "Kinesisk suppe med små fyldte dejpakker i klar fond.",
      "body": {
        "overview": "Tynde wontonark fyldes med kød eller rejer og koges.",
        "history": "Wontonsuppe findes i flere kinesiske regionale traditioner, blandt andet kantonesisk nudelsuppe.",
        "flavor": "Mild, aromatisk og fyldig med bløde dejpakker.",
        "technique": "Forsegl arkene godt, og kog wontonerne separat, hvis fonden skal holdes klar.",
        "essentials": [
          "24 wontonark",
          "250 g hakket svinekød",
          "100 g rejer"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 45 min",
          "ingredients": [
            "24 wontonark",
            "250 g hakket svinekød",
            "100 g rejer",
            "ingefær",
            "sojasauce",
            "1 l kyllingefond",
            "pak choi",
            "forårsløg"
          ],
          "steps": [
            "Hak rejerne fint, og bland med kød, ingefær og sojasauce.",
            "Fyld wontonarkene, og luk kanterne med lidt vand.",
            "Kog wontonerne, til fyldet er gennemkogt.",
            "Varm fond med pak choi, og servér wontonerne i suppen med forårsløg."
          ]
        },
        "variants": [
          "Hongkong-stil serveres ofte med tynde ægnudler."
        ],
        "serving": [
          "Servér med forårsløg og eventuelt chiliolie."
        ],
        "commonMistakes": [
          "Overfyld ikke de tynde ark."
        ]
      }
    },
    "fi": {
      "summary": "Kiinalainen keitto, jossa on pieniä täytettyjä taikinanyyttejä kirkkaassa liemessä.",
      "body": {
        "overview": "Ohuet wontonlevyt täytetään lihalla tai katkaravuilla ja keitetään.",
        "history": "Wontonkeittoa on useissa Kiinan alueellisissa ruokaperinteissä, kuten kantonilaisessa nuudelikeitossa.",
        "flavor": "Mieto, aromaattinen ja täyteläinen, pehmeitä taikinanyyttejä.",
        "technique": "Sulje levyt hyvin ja keitä wontonit erikseen, jos haluat pitää liemen kirkkaana.",
        "essentials": [
          "24 wontonlevyä",
          "250 g porsaan jauhelihaa",
          "100 g katkarapuja"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 45 min",
          "ingredients": [
            "24 wontonlevyä",
            "250 g porsaan jauhelihaa",
            "100 g katkarapuja",
            "inkivääriä",
            "soijakastiketta",
            "1 l kanalientä",
            "pak choita",
            "kevätsipulia"
          ],
          "steps": [
            "Hienonna katkaravut ja sekoita lihaan, inkivääriin ja soijakastikkeeseen.",
            "Täytä wontonlevyt ja sulje reunat pienellä määrällä vettä.",
            "Keitä wontonit, kunnes täyte on läpikypsää.",
            "Kuumenna liemi pak choin kanssa ja tarjoa wontonit keitossa kevätsipulin kanssa."
          ]
        },
        "variants": [
          "Hongkongilaiseen tyyliin keitto tarjotaan usein ohuiden munanuudelien kanssa."
        ],
        "serving": [
          "Tarjoa kevätsipulin ja halutessasi chiliöljyn kanssa."
        ],
        "commonMistakes": [
          "Älä täytä ohuita levyjä liian täyteen."
        ]
      }
    },
    "is": {
      "summary": "Kínversk súpa með litlum fylltum deigbögglum í tæru soði.",
      "body": {
        "overview": "Þunnar wonton-deigplötur eru fylltar með kjöti eða rækjum og soðnar.",
        "history": "Wonton-súpa er til í nokkrum svæðisbundnum matarhefðum í Kína, meðal annars í kantónskri núðlusúpu.",
        "flavor": "Milt, ilmandi og bragðmikið með mjúkum deigbögglum.",
        "technique": "Lokið deigplötunum vel og sjóðið wonton sér ef halda á soðinu tæru.",
        "essentials": [
          "24 wonton-deigplötur",
          "250 g svínahakk",
          "100 g rækjur"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 45 mín.",
          "ingredients": [
            "24 wonton-deigplötur",
            "250 g svínahakk",
            "100 g rækjur",
            "engifer",
            "sojasósa",
            "1 l kjúklingasoð",
            "pak choi",
            "vorlaukur"
          ],
          "steps": [
            "Fínsaxið rækjurnar og blandið við kjöt, engifer og sojasósu.",
            "Fyllið wonton-deigplöturnar og lokið köntunum með smá vatni.",
            "Sjóðið wonton þar til fyllingin er gegnsoðin.",
            "Hitið soð með pak choi og berið wonton fram í súpunni með vorlauk."
          ]
        },
        "variants": [
          "Hong Kong-stíll er oft borinn fram með þunnum eggjanúðlum."
        ],
        "serving": [
          "Berið fram með vorlauk og ef til vill chiliolíu."
        ],
        "commonMistakes": [
          "Yfirfyllið ekki þunnu deigplöturnar."
        ]
      }
    }
  },
  "sweet-and-sour-pork": {
    "nn": {
      "summary": "Kinesisk rett med sprøsteikt svinekjøt i søt og syrleg saus.",
      "body": {
        "overview": "Kjøtbitar blir panerte og steikte før dei raskt blir vende med saus og grønsaker.",
        "history": "Den kantonesiske varianten gu lou yuk har blitt utbreidd på kinesiske restaurantar internasjonalt.",
        "flavor": "Søt, syrleg og sprø med saftig kjøt.",
        "technique": "Vend kjøtet i sausen rett før servering.",
        "essentials": [
          "500 g svinekjøt i terningar",
          "1 egg",
          "maisstivelse"
        ],
        "recipe": {
          "label": "Heimevariant",
          "yield": "ca. 4 porsjonar",
          "time": "ca. 40 min",
          "ingredients": [
            "500 g svinekjøt i terningar",
            "1 egg",
            "maisstivelse",
            "1 paprika",
            "1 lauk",
            "150 g ananas",
            "3 ss eddik",
            "2 ss sukker",
            "2 ss ketchup",
            "olje"
          ],
          "steps": [
            "Vend kjøtet i egg og stivelse.",
            "Steik i små omgangar til gyllent og gjennomsteikt.",
            "Fres paprika og lauk, tilset ananas, eddik, sukker og ketchup.",
            "Lat sausen tjukne litt og vend inn kjøtet rett før servering."
          ]
        },
        "variants": [
          "Det finst variantar med kylling eller andre frukter. Ananas er ikkje obligatorisk."
        ],
        "serving": [
          "Server med ris."
        ],
        "commonMistakes": [
          "Ikkje lat det sprøsteikte kjøtet liggje lenge i sausen."
        ]
      }
    },
    "sv": {
      "summary": "Kinesisk rätt med krispigt stekt fläskkött i sötsur sås.",
      "body": {
        "overview": "Köttbitar paneras och steks innan de snabbt blandas med sås och grönsaker.",
        "history": "Den kantonesiska varianten gu lou yuk har blivit vanlig på kinesiska restauranger internationellt.",
        "flavor": "Söt, syrlig och krispig med saftigt kött.",
        "technique": "Vänd ner köttet i såsen strax före servering.",
        "essentials": [
          "500 g tärnat fläskkött",
          "1 ägg",
          "majsstärkelse"
        ],
        "recipe": {
          "label": "Hemmavariant",
          "yield": "ca 4 portioner",
          "time": "ca 40 min",
          "ingredients": [
            "500 g tärnat fläskkött",
            "1 ägg",
            "majsstärkelse",
            "1 paprika",
            "1 lök",
            "150 g ananas",
            "3 msk vinäger",
            "2 msk socker",
            "2 msk ketchup",
            "olja"
          ],
          "steps": [
            "Vänd köttet i ägg och stärkelse.",
            "Stek i små omgångar tills det är gyllene och genomstekt.",
            "Fräs paprika och lök, tillsätt ananas, vinäger, socker och ketchup.",
            "Låt såsen tjockna lite och vänd ner köttet strax före servering."
          ]
        },
        "variants": [
          "Varianter med kyckling eller andra frukter finns. Ananas är inte obligatoriskt."
        ],
        "serving": [
          "Servera med ris."
        ],
        "commonMistakes": [
          "Låt inte det krispigt stekta köttet ligga länge i såsen."
        ]
      }
    },
    "da": {
      "summary": "Kinesisk ret med sprødstegt svinekød i sød og syrlig sauce.",
      "body": {
        "overview": "Kødstykker paneres og steges, før de hurtigt vendes med sauce og grøntsager.",
        "history": "Den kantonesiske variant gu lou yuk er blevet udbredt på kinesiske restauranter internationalt.",
        "flavor": "Sød, syrlig og sprød med saftigt kød.",
        "technique": "Vend kødet i saucen lige før servering.",
        "essentials": [
          "500 g svinekød i tern",
          "1 æg",
          "majsstivelse"
        ],
        "recipe": {
          "label": "Hjemmevariant",
          "yield": "ca. 4 portioner",
          "time": "ca. 40 min",
          "ingredients": [
            "500 g svinekød i tern",
            "1 æg",
            "majsstivelse",
            "1 peberfrugt",
            "1 løg",
            "150 g ananas",
            "3 spsk eddike",
            "2 spsk sukker",
            "2 spsk ketchup",
            "olie"
          ],
          "steps": [
            "Vend kødet i æg og stivelse.",
            "Steg i små omgange, til det er gyldent og gennemstegt.",
            "Svits peberfrugt og løg, tilsæt ananas, eddike, sukker og ketchup.",
            "Lad saucen tykne lidt, og vend kødet i lige før servering."
          ]
        },
        "variants": [
          "Der findes varianter med kylling eller andre frugter. Ananas er ikke obligatorisk."
        ],
        "serving": [
          "Servér med ris."
        ],
        "commonMistakes": [
          "Lad ikke det sprødstegte kød ligge længe i saucen."
        ]
      }
    },
    "fi": {
      "summary": "Kiinalainen ruoka, jossa on rapeaksi paistettua porsaanlihaa hapanimeläkastikkeessa.",
      "body": {
        "overview": "Lihapalat paneroidaan ja paistetaan ennen nopeaa sekoittamista kastikkeeseen ja kasviksiin.",
        "history": "Kantonilainen gu lou yuk -muunnelma on levinnyt kiinalaisiin ravintoloihin kansainvälisesti.",
        "flavor": "Makea, hapan ja rapea, liha on mehukasta.",
        "technique": "Kääntele liha kastikkeeseen juuri ennen tarjoilua.",
        "essentials": [
          "500 g kuutioitua porsaanlihaa",
          "1 kananmuna",
          "maissitärkkelystä"
        ],
        "recipe": {
          "label": "Kotiversio",
          "yield": "noin 4 annosta",
          "time": "noin 40 min",
          "ingredients": [
            "500 g kuutioitua porsaanlihaa",
            "1 kananmuna",
            "maissitärkkelystä",
            "1 paprika",
            "1 sipuli",
            "150 g ananasta",
            "3 rkl etikkaa",
            "2 rkl sokeria",
            "2 rkl ketsuppia",
            "öljyä"
          ],
          "steps": [
            "Kääntele liha kananmunassa ja tärkkelyksessä.",
            "Paista pienissä erissä kullanruskeaksi ja läpikypsäksi.",
            "Kuullota paprika ja sipuli, lisää ananas, etikka, sokeri ja ketsuppi.",
            "Anna kastikkeen hieman sakeutua ja kääntele liha joukkoon juuri ennen tarjoilua."
          ]
        },
        "variants": [
          "On myös kanaa tai muita hedelmiä sisältäviä muunnelmia. Ananas ei ole välttämätön."
        ],
        "serving": [
          "Tarjoa riisin kanssa."
        ],
        "commonMistakes": [
          "Älä anna rapeaksi paistetun lihan olla pitkään kastikkeessa."
        ]
      }
    },
    "is": {
      "summary": "Kínverskur réttur með stökksteiktu svínakjöti í sætri og súrri sósu.",
      "body": {
        "overview": "Kjötbitar eru hjúpaðir og steiktir áður en þeim er hratt blandað saman við sósu og grænmeti.",
        "history": "Kantónska afbrigðið gu lou yuk hefur orðið útbreitt á kínverskum veitingahúsum víða um heim.",
        "flavor": "Sætt, súrt og stökkt með safaríku kjöti.",
        "technique": "Blandið kjötinu saman við sósuna rétt fyrir framreiðslu.",
        "essentials": [
          "500 g svínakjöt í teningum",
          "1 egg",
          "maíssterkja"
        ],
        "recipe": {
          "label": "Heimaútgáfa",
          "yield": "um 4 skammtar",
          "time": "um 40 mín.",
          "ingredients": [
            "500 g svínakjöt í teningum",
            "1 egg",
            "maíssterkja",
            "1 paprika",
            "1 laukur",
            "150 g ananas",
            "3 msk edik",
            "2 msk sykur",
            "2 msk tómatsósa",
            "olía"
          ],
          "steps": [
            "Veltið kjötinu upp úr eggi og sterkju.",
            "Steikið í litlum skömmtum þar til það er gullið og gegnsteikt.",
            "Steikið papriku og lauk, bætið ananas, ediki, sykri og tómatsósu við.",
            "Látið sósuna þykkna lítillega og blandið kjötinu saman við rétt fyrir framreiðslu."
          ]
        },
        "variants": [
          "Til eru afbrigði með kjúklingi eða öðrum ávöxtum. Ananas er ekki nauðsynlegur."
        ],
        "serving": [
          "Berið fram með hrísgrjónum."
        ],
        "commonMistakes": [
          "Látið stökksteikta kjötið ekki liggja lengi í sósunni."
        ]
      }
    }
  }
} as const satisfies Readonly<Record<string, Record<NordicLocale, { summary: string; body: ArticleBody }>>>;
