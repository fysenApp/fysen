import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted working drafts; NOT approved translations. Source: articles/additional-dishes.ts.
// Review all terminology, grammar and food safety instructions before activation.
// Terminology reference: MatPrat Norwegian–Sami meat cuts glossary (biergodáigi = minced meat):
// https://www.matprat.no/oppdelingsguiden/norsk---samisk-ordliste-med-stykningsdeler-for-reinsdyr/
// Dictionary review: https://dicts.uit.no/smedicts.nob.html
// Some uncertain terms retain Norwegian identifiers. Do not import into the public runtime.
export const northernSamiArticleReview16 = {
  "feijoada": {
    "summary": "Brasil ruitoborramuš čáhppes bønneriiguin ja iešguđetlágan svinabiergguin.",
    "body": {
      "overview": "Bønnerat vuššojuvvojit biergguin ja máisttaiguin dassážii go liemi lea suohkat ja sevdnjes.",
      "history": "Feijoada lea dovddus Brasil oktasaš málli. Dan álgobáikki birra leat iešguđetlágan muitalusat.",
      "flavor": "Nana, sálttis ja dávjá suovvamáhcu.",
      "technique": "Njuoskat goike bønneriid ja vuošša bures dipmán; geahččal sáltti loahpas.",
      "essentials": [
        "350 g goike čáhppes bønnerat",
        "400 g svinačeabetbiergu (svinenakke)",
        "150 g suovastuvvon márfi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2–3 diimmu + njuoskadeapmi",
        "ingredients": [
          "350 g goike čáhppes bønnerat",
          "400 g svinačeabetbiergu (svinenakke)",
          "150 g suovastuvvon márfi",
          "100 g bacon",
          "1 lávki",
          "3 vilgeslávkbana",
          "2 lágermuorralastta",
          "čáhci"
        ],
        "steps": [
          "Njuoskat bønneriid ija badjel galmmihanskábes, njorre čázi eret ja basa bønneriid.",
          "Báistte bierggu, bacon ja lávkki veahá ruškadin ruitos.",
          "Lasit bønneriid, vilgeslávkki, lágermuorralasttaid ja čázi dassážii go gokčá buot. Vuošša garrasit unnimusat 10 minuhta, unnida liegga ja vuošša hiljit dassážii go bønnerat ja biergu leat dipmat.",
          "Lasit márffi loahpas, ligge ollásit ja geahččal mágu."
        ]
      },
      "variants": [
        "Iešguđetlágan biergobihtát ja sáltejuvvon biergu geavahuvvojit; dát lea álkkis ruovttumálle."
      ],
      "serving": [
        "Guossut riissain, farofain, seakkát čuhppojuvvon ruonákálain ja appelsiinain."
      ],
      "commonMistakes": [
        "Ale sálte álggus jus biergu lea juo sálttis."
      ]
    }
  },
  "pastel-de-nata": {
    "summary": "Portugála vuodjadáiggetearhta monnekremiin ja karamellerejuvvon sajiiguin.",
    "body": {
      "overview": "Seakka vuodjadáigi deavdojuvvo monnekremiin ja bassojuvvo alla lieggas.",
      "history": "Pastéis de nata gullá Portugála njálggis láibunárbevierrui, erenoamážit Lisboa ja Belém guovlluide.",
      "flavor": "Garas, dipma ja njálggis, veahá karamellamáhcu.",
      "technique": "Geavat galbma butterdeigi ja ovddalgihtii bures liggejuvvon ommana; dát lea heivehuvvon ruovttumálle.",
      "essentials": [
        "300 g butterdeigi (vuodjadáigi)",
        "300 ml mielki",
        "100 g sohkar"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 12 smávva tearhta",
        "time": "Sullii 50 min",
        "ingredients": [
          "300 g butterdeigi (vuodjadáigi)",
          "300 ml mielki",
          "100 g sohkar",
          "4 monnefiskada",
          "1 ss maisastárkka",
          "sitrovnnanáhkki",
          "1 kanelastávra"
        ],
        "steps": [
          "Ligge mielkki sitrovnnanáhkiin ja kaneliin. Váldde máisttaid eret.",
          "Fiero monnefiskadiid, sohkára ja stárkka, lasit liegga mielkki dađistaga ja ligge seaguhettiin dassážii go krema suohku. Galmmet veahá.",
          "Rulle butterdeiggi oktii, čuohpa láhkkiide ja deaddil smávva tearhtahámiide.",
          "Deavdde hámiid ja báistte 240–250 °C temperatuvrras ommana ja hámiid gierdama mielde, dassážii go dáigi lea fiskesruškes ja krema nana."
        ]
      },
      "variants": [
        "Pastéis de Belém lea sierra Belém buvtta, ii oktasaš namma buot pastéis de nata láddagii."
      ],
      "serving": [
        "Guossut lieggasin kaneliin ja gáfein."
      ],
      "commonMistakes": [
        "Ale deavdde hámiid ollásit iige divtte dáiggi liegganit ovdal bassima."
      ]
    }
  },
  "pierogi": {
    "summary": "Polska dáiggebihtát sálttis dahje njálggis deavddain, dábálaččat vuššon.",
    "body": {
      "overview": "Seakka jáffodáigi máhccutuvvo deavdda birra. Dán ruovttumállii geavahuvvojit buđehat ja varas vuostá.",
      "history": "Pierogi leat guovddáš Polska biebmokultuvrras, earret eará kála- ja guopparadeavddain juovllaid áigge.",
      "flavor": "Dipma dáigi ja geahppes, nana deavdda.",
      "technique": "Hábme dáiggi dássedit ja deaddil ravddaid bures oktii.",
      "essentials": [
        "350 g nisojáffut",
        "180 ml liegga čáhci",
        "1 ss olju"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "350 g nisojáffut",
          "180 ml liegga čáhci",
          "1 ss olju",
          "400 g buđehat",
          "200 g twaróg dahje čázihis cottage cheese",
          "1 lávki",
          "sálti ja bihppor"
        ],
        "steps": [
          "Seagut jáfuid, čázi, oljju ja sáltti njuovžilis dáigin; divtte vuoigŋat.",
          "Vuošša buđehiid ja molle vuostáin ja basson lávkkiin.",
          "Hábme dáiggi seakkasin, čuohpa jorba bihtáid, deavdde ja gidde bures.",
          "Vuošša vuoruid mielde sáltejuvvon čázis dassážii go dáigi lea ollásit vuššon."
        ]
      },
      "variants": [
        "Pierogi biergguin, suvrra kálain ja guoppariiguin dahje šattuiguin leat eará mállet."
      ],
      "serving": [
        "Guossut basson lávkkiin ja loahppelákca."
      ],
      "commonMistakes": [
        "Ale bija deavdda dáiggi ravddaide go giddet."
      ]
    }
  },
  "bigos": {
    "summary": "Guhkit vuššon Polska ruitu suvrra kálain, varas kálain ja biergguin.",
    "body": {
      "overview": "Kála ja biergu vuššojuvvojit guoppariiguin ja máisttaiguin suohkat ruitoborramuššan.",
      "history": "Bigosas lea guhkes historjá Polska biebmokultuvrras ja dat lea dovddus dálve- ja feasttabiebmun.",
      "flavor": "Suvrra, nana ja dávjá suovvamáhcu.",
      "technique": "Vuošša ruito hiljit guhkes áiggi.",
      "essentials": [
        "500 g suvrra kála (surkål)",
        "400 g oaivekála",
        "400 g svinačeabetbiergu"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 3 diimmu",
        "ingredients": [
          "500 g suvrra kála (surkål)",
          "400 g oaivekála",
          "400 g svinačeabetbiergu",
          "200 g suovastuvvon márfi",
          "1 lávki",
          "20 g goikaduvvon guopparat",
          "2 lágermuorralastta",
          "bihppor",
          "čáhci dahje liemi"
        ],
        "steps": [
          "Njuoskat guoppariid liegga čázis.",
          "Báistte bierggu ja lávkki ruškadin.",
          "Lasit čuhppojuvvon kála, suvrra kála, guoppariid, máisttaid ja veahá liema.",
          "Vuošša hiljit gokčasa vuolde dassážii go biergu ja kála leat dipmat; lasit márffi loahpas ja ligge ollásit."
        ]
      },
      "variants": [
        "Goikaduvvon sviskerat ja iešguđetlágan bierggut geavahuvvojit muhtun málle mielde."
      ],
      "serving": [
        "Guossut grova láibbiin."
      ],
      "commonMistakes": [
        "Ale lasit menddo olu sáltti ovdal go leat geahččalan kála ja márffi mágu."
      ]
    }
  },
  "zurek": {
    "summary": "Polska suvrra mális fermenterejuvvon jáfuin, dávjá rugajáfuin.",
    "body": {
      "overview": "Zakwas addá liemii mágu; mális guossuhuvvo dávjá márffiin ja maniiguin.",
      "history": "Żur ja żurek leat nana Polska árbevierut, maiddái beassážiid áigge. Namma ja jáffošládja molsašuddet guovllu mielde.",
      "flavor": "Suvrra, nana ja hádját merianain.",
      "technique": "Geavat gárves heivvolaš zakwas ja geahččal mágu dađistaga.",
      "essentials": [
        "1 l liemi",
        "300 ml gárves rugazakwas mállái",
        "300 g varas vilges márfi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 45 min",
        "ingredients": [
          "1 l liemi",
          "300 ml gárves rugazakwas mállái",
          "300 g varas vilges márfi",
          "300 g buđehat",
          "2 vilgeslávkbana",
          "meriana",
          "4 garrasat vuššon mani",
          "loahppelákca mágu mielde"
        ],
        "steps": [
          "Vuošša buđehiid liemis dipmán.",
          "Vuošša márffi hiljit ollásit gárvásin ja čuohpa láhkkiide.",
          "Seagut zakwas dađistaga mielde ja vuošša málli hiljit.",
          "Geahččal mágu vilgeslávkkiin, merianain ja vejolaš loahppelávccain; guossut maniiguin ja márffiin."
        ]
      },
      "variants": [
        "Gávdnojit mállet suovastuvvon biergguin dahje bierggu haga; vilges barszcz lea sullasaš mális."
      ],
      "serving": [
        "Guossut láibbiin."
      ],
      "commonMistakes": [
        "Ale lasit buot zakwas ovdal suvrra mágu geahččaleami."
      ]
    }
  },
  "golabki": {
    "summary": "Polska kálarullat biergodáigge- ja riisadeavddain.",
    "body": {
      "overview": "Dipma kálalasttat máhccutuvvojit deavdda birra ja vuššojuvvojit hiljit liemis dahje sovssas.",
      "history": "Gołąbki lea viidát leavvan Polska málle deavdojuvvon kálalasttain; dákkár árbevierru gávdno máŋgga Eurohpá biebmokultuvrras.",
      "flavor": "Geahppes kálamáhcu, nana biergu ja suvrra tomáhtasovsa.",
      "technique": "Divtte lasttaid dipmot ja čuohpa assás gaskasuona veahá ovdal rullema.",
      "essentials": [
        "1 oaivekála",
        "500 g biergodáigi",
        "150 g vuššon riisa"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "1 oaivekála",
          "500 g biergodáigi",
          "150 g vuššon riisa",
          "1 lávki",
          "400 g passata",
          "200 ml liemi",
          "sálti ja bihppor"
        ],
        "steps": [
          "Vuošša kálalasttaid oanehaččat dassážii go sáhttet máhccut.",
          "Seagut biergodáiggi, vuššon riissa, smávvát čuhppojuvvon lávkki ja máisttaid.",
          "Juoge deavdda lasttaide, máhccut ravddaid sisa ja rulle.",
          "Bija rullaid ruitui giddejuvvon bealli vulos, lasit liema ja passata ja vuošša hiljit gokčasa vuolde dassážii go deavdda lea ollásit vuššon (unnimusat 71 °C gusa- dahje svinabiergodáiggis)."
        ]
      },
      "variants": [
        "Deavddat bokhvetain dahje guoppariiguin leat eará mállet."
      ],
      "serving": [
        "Guossut tomáhta- dahje guopparsovssain."
      ],
      "commonMistakes": [
        "Ale rihko lasttaid máhccudettiin garra lasttaid deavdda birra."
      ]
    }
  },
  "borsjtsj": {
    "summary": "Ruksesruohtasat vuođđun mállis liemiin, ruotnasiiguin ja dávjá biergguin.",
    "body": {
      "overview": "Rødbeter addet mállái ivnni ja mágu; dán ruovttumállii leat buđehat, kála ja bønnerat.",
      "history": "Ukraina borsjtsj-kultuvra biddjojuvvui UNESCO immateriála kulturárbbi dárbbašlaš suodjaleami listui 2022. Sullasaš málit gávdnojit máŋgga riikkas.",
      "flavor": "Njálggis, suvrra ja ruohtasmáhcu.",
      "technique": "Geahččal suvrra mágu dađistaga ja ale vuošša ruotnasiid mollasin.",
      "essentials": [
        "400 g rødbeter (ruksesruohtasat)",
        "300 g buđehat",
        "200 g kála"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "400 g rødbeter (ruksesruohtasat)",
          "300 g buđehat",
          "200 g kála",
          "1 rušpi",
          "1 lávki",
          "200 g vuššon bønnerat",
          "1,2 l ruotnasaliemi",
          "2 ss tomáhtapuré",
          "eddik mágu mielde",
          "dilla"
        ],
        "steps": [
          "Báistte lávkki, rušppi ja riibbojuvvon rødbeter veahá oljjus tomáhtapuréin.",
          "Lasit liema ja buđehiid ja vuošša measta dipmán.",
          "Lasit kála, rødbeteseaguhusa ja bønneriid; vuošša hiljit dassážii go ruotnasat leat dipmat.",
          "Geahččal mágu eddihiin, sálttiin ja dillain."
        ]
      },
      "variants": [
        "Gávdnojit mállet biergoliemiin, svinabiergguin dahje ealliávdnasiid haga."
      ],
      "serving": [
        "Guossut loahppelávccain ja láibbiin dahje vilgeslávkeláibbiin."
      ],
      "commonMistakes": [
        "Ale lasit olu eddihka almmá mágu geahččaleami haga."
      ]
    }
  },
  "varenyky": {
    "summary": "Ukraina deavdojuvvon dáiggebihtát mat dábálaččat vuššojuvvojit.",
    "body": {
      "overview": "Jáffodáigi gokčá deavdda mas sáhttet leat buđehat, vuostá, kála dahje muorjjit.",
      "history": "Varenyky lea guovddáš Ukraina biebmoárbevierru ja sulastahttá Polska pierogi.",
      "flavor": "Dipma dáigi ja nana, geahppes máhcu buđetmálle mielde.",
      "technique": "Divtte dáiggi vuoigŋat ja gidde ravddaid bures ovdal vuššama.",
      "essentials": [
        "350 g nisojáffut",
        "180 ml čáhci",
        "1 ss olju"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 80 min",
        "ingredients": [
          "350 g nisojáffut",
          "180 ml čáhci",
          "1 ss olju",
          "500 g buđehat",
          "2 lávkki",
          "sálti",
          "loahppelákca guossuhepmái"
        ],
        "steps": [
          "Seagut jáfuid, čázi, oljju ja sáltti njuovžilis dáigin ja divtte vuoigŋat.",
          "Vuošša buđehiid ja molle daid beali basson lávkkiiguin.",
          "Hábme dáiggi seakkasin, čuohpa jorba bihtáid ja máhccut galbmon deavdda birra.",
          "Vuošša vuoruid mielde sáltejuvvon čázis dassážii go dáigi lea ollásit vuššon."
        ]
      },
      "variants": [
        "Suvrra kála, varas vuostá dahje kirsebær addet sálttis dahje njálggis málle."
      ],
      "serving": [
        "Guossut buđetvarenyky basson lávkkiin ja loahppelávccain."
      ],
      "commonMistakes": [
        "Ale deavdde menddo ollu."
      ]
    }
  },
  "khachapuri": {
    "summary": "Georgia láibi vuostádeavddain.",
    "body": {
      "overview": "Gávdnojit máŋga guovllulaš hámi, earret eará jorba vuostáláibbit ja Adsjaria fatnasa hápmásaš láibbit.",
      "history": "Khachapuri lea guovddáš oassi Georgia biebmokultuvrras mas leat čielga guovllulaš iešvuođat.",
      "flavor": "Nana, sálttis ja dipma fiskesruškes láibeolggobealiin.",
      "technique": "Geavat loktan dáiggi mii sáhttá geassit ja vuostá mii suddá bures.",
      "essentials": [
        "400 g nisojáffut",
        "250 ml čáhci",
        "5 g goike jeasta"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "2 láibbi",
        "time": "Sullii 45 min + loktaneapmi",
        "ingredients": [
          "400 g nisojáffut",
          "250 ml čáhci",
          "5 g goike jeasta",
          "1 ts sálti",
          "250 g mozzarella",
          "150 g feta",
          "2 mani",
          "vuodja"
        ],
        "steps": [
          "Seagut jáfuid, čázi, jeasta ja sáltti dáigin ja divtte dáiggi loktanit sullii duppalin.",
          "Juođe guovtti oassái, hábme seakkasin ja ráhkat fatnasa hápmásaš láibbiid loktejuvvon ravddaiguin.",
          "Juoge riibbojuvvon vuostá ja báistte 220 °C temperatuvrras fiskesruškadin.",
          "Bija ovtta moni goappaš láibái loahpas ja báistte dassážii go monni lea nana. Lasit veahá vuoja ala."
        ]
      },
      "variants": [
        "Imeruli lea jorba ja vuostáin deavdojuvvon; adjaruli lea rabas fatnasa hápmásaš. Mozzarella ja feta leat ruovttumálle Georgia vuostáid sadjái."
      ],
      "serving": [
        "Guossut lieggasin, vejolaččat juogaduvvon máŋgga olbmui."
      ],
      "commonMistakes": [
        "Ale deavdde láibbiid nu ollu ahte vuostá golgá eret."
      ]
    }
  },
  "khinkali": {
    "summary": "Stuorra vuššon Georgia dáiggebihtát njálggis deavddain ja liemiin siste.",
    "body": {
      "overview": "Nana jáffodáigi máhccutuvvo biergodeavdda birra mas lea lasihuvvon liemi.",
      "history": "Khinkali lea nana árbevierru Georgia várreguovlluin ja gávdno máŋgga guovllulaš málle mielde.",
      "flavor": "Njálggis, bihppormáhcu ja nana.",
      "technique": "Gidde dáiggi bures ja doala biergodeavdda galbmasin hábmema áigge.",
      "essentials": [
        "400 g nisojáffut",
        "200 ml čáhci",
        "1 ts sálti"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "400 g nisojáffut",
          "200 ml čáhci",
          "1 ts sálti",
          "400 g biergodáigi",
          "1 lávki",
          "100 ml galbma liemi",
          "bihppor",
          "koriander mágu mielde"
        ],
        "steps": [
          "Seagut jáfuid, čázi ja sáltti nana dáigin ja divtte vuoigŋat.",
          "Seagut biergodáiggi, smávvát čuhppojuvvon lávkki ja máisttaid; lasit galbma liema dađistaga.",
          "Hábme dáiggi seakkasin, čuohpa stuorra jorba bihtáid, deavdde ja gidde ravddaid máhccumiiguin.",
          "Vuošša vuoruid mielde sáltejuvvon čázis dassážii go dáigi ja biergodeavdda leat ollásit vuššon (unnimusat 71 °C gusa- dahje svinabiergodáiggis)."
        ]
      },
      "variants": [
        "Várre- ja gávpotmállet sáhttet geavahit iešguđetlágan urtaid ja bierguid; guopparadeavdda gávdno maiddái."
      ],
      "serving": [
        "Guossut čáhppes bihpporiin. Divtte liema galbmot veahá ovdal borrama."
      ],
      "commonMistakes": [
        "Ale ráhkat ráiggiid dáiggis iige lasit menddo olu liema deavddas."
      ]
    }
  },
  "lobio": {
    "summary": "Georgia bønneborramuš, dávjá lávkkiin, korianderin ja máisttaiguin.",
    "body": {
      "overview": "Vuoššon bønnerat mollejuvvojit muhtun muddui suohkat ruitoborramuššan.",
      "history": "Bønneriin lea nana sadji Georgia biebmokultuvrras, ja lobio gávdno liegga ja galbma málle mielde.",
      "flavor": "Nana, urtamáhcu ja bønnemáhcu.",
      "technique": "Geavat gárvves vuššon bønneriid ja vurke veahá čázi hámi várás.",
      "essentials": [
        "800 g vuššon kidneybønner, čázi haga",
        "1 lávki",
        "3 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 35 min",
        "ingredients": [
          "800 g vuššon kidneybønner, čázi haga",
          "1 lávki",
          "3 vilgeslávkbana",
          "1 ts mollejuvvon koriander",
          "varas koriander",
          "2 ss olju",
          "150 ml čáhci",
          "viidnaeddik mágu mielde"
        ],
        "steps": [
          "Báistte smávvát čuhppojuvvon lávkki ja vilgeslávkki oljjus.",
          "Lasit bønneriid, čázi ja mollejuvvon koriander.",
          "Vuošša hiljit ja molle muhtun bønneriid ruito ravdda vuostá.",
          "Geahččal mágu sálttiin, eddihiin ja varas korianderin."
        ]
      },
      "variants": [
        "Muhtun mállet sisttisdollet valnøtteriid dahje eará máisttaid; galbma bønnesaláhtat gávdnojit maiddái."
      ],
      "serving": [
        "Guossut maisaláibbiin dahje láibbiin ja suvrra ruotnasiiguin."
      ],
      "commonMistakes": [
        "Ale geavat vuššakeahtes kidneybønneriid njuolga ruitos."
      ]
    }
  },
  "chakhokhbili": {
    "summary": "Georgia vuoncábiergoruitu tomáhtaiguin, lávkkiin ja varas urtaiguin.",
    "body": {
      "overview": "Vuoncábiergu bassojuvvo ruškadin ja vuššojuvvo hiljit tomáhtasovssas; urtat lasihuvvojit loahpas.",
      "history": "Chakhokhbili gullá Georgia ruitobiebmoárbevierrui.",
      "flavor": "Varas tomáhtamáhcu, njálggis vuoncábiergu ja varas urtat.",
      "technique": "Báistte vuoncábierggu ruškadin ovdal go vuoššat dan sovssas gárvásin.",
      "essentials": [
        "800 g kyllinglår (vuoncájuolgebiergu)",
        "3 lávkki",
        "600 g tomáhtat"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "800 g kyllinglår (vuoncájuolgebiergu)",
          "3 lávkki",
          "600 g tomáhtat",
          "3 vilgeslávkbana",
          "varas koriander",
          "basilika",
          "chili mágu mielde",
          "olju"
        ],
        "steps": [
          "Báistte vuoncábierggu ruškadin ruitos.",
          "Báistte lávkkiid dipmán ja lasit čuhppojuvvon tomáhtaid, vilgeslávkki ja chili.",
          "Bija vuoncábierggu fas ruitui ja vuošša hiljit gokčasa vuolde dassážii go lea ollásit vuššon ja dipma.",
          "Váldde gokčasa eret dárbbu mielde vai sovsa suohku ja lasit urtaid loahpas."
        ]
      },
      "variants": [
        "Chili mearri ja urtašlájat molsašuddet."
      ],
      "serving": [
        "Guossut láibbiin dahje riissain."
      ],
      "commonMistakes": [
        "Ale vuošša varas urtaid dárbbašmeahttun guhkit."
      ]
    }
  },
  "khorovats": {
    "summary": "Armenia grillabiebmu, dávjá biergu spiddas grillen ruotnasiiguin.",
    "body": {
      "overview": "Biergu grillejuvvo alla lieggas ja guossuhuvvo dávjá láibbiin, lávkkiin ja urtaiguin.",
      "history": "Khorovats lea dehálaš Armenia grillenárbevierru mas leat sierra biebmofestiválat.",
      "flavor": "Basson, njálggis ja hádját.",
      "technique": "Čuohpa ovttasturrosaš bihtáid ja grille várrogasat gárvásin.",
      "essentials": [
        "700 g svinačeabetbiergu bihtáin",
        "2 lávkki",
        "sálti ja bihppor"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 min + marineren",
        "ingredients": [
          "700 g svinačeabetbiergu bihtáin",
          "2 lávkki",
          "sálti ja bihppor",
          "2 paprika",
          "1 aubergine",
          "lavash"
        ],
        "steps": [
          "Seagut bierggu lávkeláhkiiguin ja máisttaiguin ja marinere galbmasis.",
          "Bija bierggu spiddiide ja grille gaskamearálaš dahje alla lieggas.",
          "Dárkkis ahte olles svinabiergobihtát olahit unnimusat 63 °C ja ožžot unnimusat golbma minuhta vuoigŋama.",
          "Grille ruotnasiid sierra ja guossut lavashain."
        ]
      },
      "variants": [
        "Gusabiergu, láppisbiergu ja grillen ruotnasat geavahuvvojit maiddái."
      ],
      "serving": [
        "Guossut lavashain, lávkkiin ja varas urtaiguin."
      ],
      "commonMistakes": [
        "Ale bija vuššakeahtes marináda gárves grillen bierggu ala."
      ]
    }
  },
  "dolma": {
    "summary": "Deavdojuvvon viidnelasttat dahje ruotnasat; dát Armenia mielde ráhkaduvvon málle lea biergguin ja riissain.",
    "body": {
      "overview": "Viidnelasttat máhccutuvvojit máisttalaš deavdda birra ja vuššojuvvojit várrogasat ruitos.",
      "history": "Tolma lea dovddus Armenia biebmoárbevierru. Sullasaš dolma-biepmut gávdnojit Kaukasusas, Gaska-Nuorttas ja Gaskameara riikkain.",
      "flavor": "Urtamáhcu, nana ja veahá suvrra.",
      "technique": "Basa sáltejuvvon viidnelasttaid bures ja rulle nu ahte riisas lea sadji stuorrut.",
      "essentials": [
        "30 viidnelastta glásas",
        "400 g biergodáigi",
        "80 g riisa"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "30 viidnelastta glásas",
          "400 g biergodáigi",
          "80 g riisa",
          "1 lávki",
          "persilla",
          "mynte",
          "400 ml liemi",
          "sitrovdna"
        ],
        "steps": [
          "Basa viidnelasttaid ja čuohpa garra stávrraid eret.",
          "Seagut biergodáiggi bassojuvvon riissain, smávvát čuhppojuvvon lávkkiin ja urtaiguin.",
          "Bija veahá deavdda juohke lastii ja máhccut smávva rullan.",
          "Bija rullaid gitta ruitui, lasit liema ja vuošša hiljit gokčasa vuolde dassážii go riisa lea dipma ja biergodeavdda ollásit vuššon (unnimusat 71 °C gusa- dahje svinabiergodáiggis)."
        ]
      },
      "variants": [
        "Bierguhis mállet riissain, bønneriiguin dahje linssaiguin gávdnojit, earret eará Armenia pasuts tolma."
      ],
      "serving": [
        "Guossut jogurttain ja sitrovnnain."
      ],
      "commonMistakes": [
        "Ale rulle nu garrasit ahte lasttat mannet rikki go riisa stuorru."
      ]
    }
  },
  "ghormeh-sabzi": {
    "summary": "Persia urtaruitu biergguin, bønneriiguin ja goikaduvvon limein.",
    "body": {
      "overview": "Smávvát čuhppojuvvon urtat bassojuvvojit ja vuššojuvvojit hiljit biergguin ja bønneriiguin nana ruitoborramuššan.",
      "history": "Ghormeh sabzi lea árbevirolaš Irana khoresh, dábálaččat guossuhuvvon riissain.",
      "flavor": "Urtamáhcu, suvrra ja nana.",
      "technique": "Báistte urtaid várrogasat ja vuošša ruito hiljit dassážii go biergu lea dipma.",
      "essentials": [
        "500 g lábbábiergu ruitobiebmui",
        "300 g persilla, koriander ja giđđalávki",
        "1 ts goikaduvvon bukkehornkløver"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2,5 diimmu",
        "ingredients": [
          "500 g lábbábiergu ruitobiebmui",
          "300 g persilla, koriander ja giđđalávki",
          "1 ts goikaduvvon bukkehornkløver",
          "250 g vuššon kidneybønner",
          "2 goikaduvvon lime",
          "1 lávki",
          "gurkemeie",
          "olju",
          "čáhci"
        ],
        "steps": [
          "Báistte lávkki ja bierggu ruškadin gurkemeiein.",
          "Čuohpa urtaid smávvát ja báistte sierra oljjus.",
          "Lasit urtaid, ráiggejuvvon goikaduvvon lime ja čázi biergui. Vuošša hiljit dassážii go biergu lea dipma.",
          "Lasit vuššon bønneriid loahpas ja geahččal mágu."
        ]
      },
      "variants": [
        "Gusabiergu sáhttá geavahuvvot lábbábierggu sadjái; urtaseaguhus molsašuddá."
      ],
      "serving": [
        "Guossut basmatiriissain."
      ],
      "commonMistakes": [
        "Ale buoltte urtaid iige geavat menddo olu bukkehornkløver."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
