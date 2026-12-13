import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted working drafts, NOT approved translations. Source: articles/additional-dishes.ts.
// Native speaker and culinary review required for every field. Unverified ingredient terms retained in Norwegian where necessary.
// Verified reference: https://www.matprat.no/oppdelingsguiden/norsk---samisk-ordliste-med-stykningsdeler-for-reinsdyr/ (biergodáigi).
// Verified reference: https://skolehager.no/plante/gulrot/ (rušpi).
// Dictionary resource: https://www.divvun.no/smedicts.nob.html
// Check all ingredient identities and food-safety instructions against source. Do not import into public runtime.
export const northernSamiArticleReview17 = {
  "fesenjan": {
    "summary": "Persia ruitoborramuš mollejuvvon valnøtteriiguin ja granáhtaeppelmelássain.",
    "body": {
      "overview": "Vuoncábiergu vuššojuvvo hiljit suohkat, sevdnjes nuohtasovssas mas lea suvrra šattomáhcu.",
      "history": "Fesenjan lea árbevirolaš Irana khoresh ja čatnasa dávjá feasttamálliide.",
      "flavor": "Njálggis-suvrra, nuohtamáhcu ja nana.",
      "technique": "Molle valnøtteriid smávvát ja vuošša sovssa hiljit, seagut dávjá.",
      "essentials": [
        "600 g kyllinglår (vuoncájuolgebiergu)",
        "200 g valnøtter",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "600 g kyllinglår (vuoncájuolgebiergu)",
          "200 g valnøtter",
          "1 lávki",
          "4 ss granáhtaeppelmelássa",
          "500 ml čáhci",
          "gurkemeie",
          "sálti",
          "olju"
        ],
        "steps": [
          "Molle valnøtteriid smávvát.",
          "Báistte lávkki ja vuoncábierggu ruškadin veahá oljjus.",
          "Lasit nuohtaid, čázi ja granáhtaeppelmelássa ja vuošša hiljit dassážii go vuoncábiergu lea ollásit vuššon ja sovsa suohkat.",
          "Lasit granáhtaeppelmelássa dahje veahá sohkára mágu mielde."
        ]
      },
      "variants": [
        "And dahje biergobollat geavahuvvojit maiddái; njálggis ja suvrra máhcu molsašuddá."
      ],
      "serving": [
        "Guossut Persia riissain."
      ],
      "commonMistakes": [
        "Ale geavat alla liegga mii buoltta nuohtasovssa."
      ]
    }
  },
  "chelo-kebab": {
    "summary": "Persia málli bávkkanusain vuššon riissain ja grillen kebabain.",
    "body": {
      "overview": "Chelo lea riisa mii vuššojuvvo bávkkanusain; kebabas leat máŋga šlája. Dát ruovttumálle geavaha biergodáiggis ráhkaduvvon koobideh.",
      "history": "Kebab riissain lea árbevirolaš málli Irana restoráŋŋain ja biebmokultuvrras.",
      "flavor": "Njálggis grillen biergu ja geahppes hádját riisa.",
      "technique": "Deaddil čázi eret riibbojuvvon lávkkis ja hábme bierggu govda spiddiide dahje guhkes gáhkun.",
      "essentials": [
        "500 g lábbá- dahje gusabiergodáigi",
        "1 lávki",
        "sálti ja bihppor"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "500 g lábbá- dahje gusabiergodáigi",
          "1 lávki",
          "sálti ja bihppor",
          "300 g basmatiriisa",
          "safrána mágu mielde",
          "vuodja",
          "4 tomáhta",
          "sumak"
        ],
        "steps": [
          "Basa riissa, vuošša measta dipmán ja vuošša gárvásin bávkkanusain gokčasa vuolde.",
          "Riibbo lávkki, deaddil čázi eret ja seagut biergguin ja máisttaiguin.",
          "Hábme guhkes kebabaid ja grille dahje báistte unnimusat 71 °C temperatuvrii siskkobealde.",
          "Grille tomáhtaid sierra ja guossut riissain, veahá vuodjain, safránain ja sumakain."
        ]
      },
      "variants": [
        "Chelo kabab sáhttá guossuhuvvot koobidehain dahje bargain, mii lea olles biergobihtáin ráhkaduvvon."
      ],
      "serving": [
        "Guossut grillen tomáhtain ja sumakain."
      ],
      "commonMistakes": [
        "Ale geavat menddo njuoska biergodáiggi."
      ]
    }
  },
  "kabuli-palaw": {
    "summary": "Afghanistan riisaborramuš dipma biergguin, rušppiiguin ja rosiinnaiguin.",
    "body": {
      "overview": "Guhkes gordne riisa vuššojuvvo bávkkanusain máisttalaš biergoliemis ja guossuhuvvo basson rušppibihtáiguin ja rosiinnaiguin.",
      "history": "Kabuli palaw lea Afghanistan dovddus našunálabiebmu ja guossuhuvvo dávjá feasttain.",
      "flavor": "Hádját, nana ja veahá njálggis.",
      "technique": "Vuošša bierggu vuos dipmán ja riissa bávkkanusain gárvásin, vai ii šatta mollasin.",
      "essentials": [
        "400 g basmatiriisa",
        "600 g lábbábiergu",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2 diimmu",
        "ingredients": [
          "400 g basmatiriisa",
          "600 g lábbábiergu",
          "1 lávki",
          "2 rušppi",
          "75 g rosiinnat",
          "kardemumma",
          "spisskummen",
          "olju",
          "čáhci",
          "sálti"
        ],
        "steps": [
          "Báistte lávkki ja bierggu ruškadin ja vuošša čáziin ja máisttaiguin dassážii go biergu lea dipma. Vurke liema.",
          "Báistte seakka rušppibihtáid ja rosiinnaid sierra veahá oljjus.",
          "Basa riissa ja vuošša measta dipmán, njorre čázi eret ja bija riissa bierggu ala veahá liemiin.",
          "Vuošša gárvásin bávkkanusain gitta gokčasa vuolde vuollegis lieggas. Guossut rušppiiguin ja rosiinnaiguin alde."
        ]
      },
      "variants": [
        "Gusabiergu sáhttá geavahuvvot lábbábierggu sadjái; nuohtat sáhttet lasihuvvot ala."
      ],
      "serving": [
        "Guossut stuorra láhtis."
      ],
      "commonMistakes": [
        "Ale lasit eambbo liema go riisa dárbbaša."
      ]
    }
  },
  "ashak": {
    "summary": "Afghanistan vuššon dáiggebihtát purre- dahje gandanadeavddain.",
    "body": {
      "overview": "Seakka dáiggebihtát guossuhuvvojit dávjá vilgeslávkejogurttain ja máisttalaš biergo- dahje linssasovssain.",
      "history": "Ashak lea dovddus Afghanistan borramuš mii guossuhuvvo maiddái stuorra feasttain.",
      "flavor": "Dipma, urtamáhcu ja jogurtta suvrra máhcu.",
      "technique": "Basa purre bures ja gidde dáiggebihtáid ravddaid dárkilit.",
      "essentials": [
        "300 g nisojáffut",
        "150 ml čáhci",
        "300 g purre"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "300 g nisojáffut",
          "150 ml čáhci",
          "300 g purre",
          "1 ss olju",
          "150 g goike rukses linssat",
          "1 lávki",
          "200 g čuhppojuvvon tomáhtat",
          "200 g jogurta",
          "vilgeslávki",
          "spisskummen"
        ],
        "steps": [
          "Seagut jáfuid ja čázi veahá sálttiin njuovžilis dáigin ja divtte vuoigŋat.",
          "Basa ja čuohpa purre seakkasin, seagut veahá oljjuin ja sálttiin.",
          "Hábme dáiggi seakkasin, čuohpa jorba bihtáid, deavdde purrein ja gidde.",
          "Vuošša dáiggebihtáid dipmán. Vuošša linssaid basson lávkkiin, tomáhtain ja máisttaiguin ollásit gárvásin.",
          "Guossut vilgeslávkejogurttain ja linssasovssain."
        ]
      },
      "variants": [
        "Biergosovsa lea maiddái dábálaš; gandana addá eará mágu go purre."
      ],
      "serving": [
        "Guossut veahá goikaduvvon myntein."
      ],
      "commonMistakes": [
        "Ale deavdde dáiggebihtáid menddo ollu iige geavat sáttosaš purre."
      ]
    }
  },
  "bolani": {
    "summary": "Seakka Afghanistan duolba láibi deavddain, earret eará buđehat, purre dahje gresskar.",
    "body": {
      "overview": "Dáigi máhccutuvvo seakka deavddagearddi birra ja bassojuvvo bánnus.",
      "history": "Bolani gullá Afghanistan láibe- ja smávvabiebmoárbevierrui.",
      "flavor": "Garas fiskesruškes olggobealli ja dipma máisttalaš deavdda.",
      "technique": "Hábme dáiggi seakkasin ja geavat galbmon deavdda.",
      "essentials": [
        "350 g nisojáffut",
        "180 ml čáhci",
        "1 ts sálti"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "6 láibbi",
        "time": "Sullii 60 min",
        "ingredients": [
          "350 g nisojáffut",
          "180 ml čáhci",
          "1 ts sálti",
          "400 g buđehat",
          "3 giđđalávkki",
          "koriander",
          "chili mágu mielde",
          "olju"
        ],
        "steps": [
          "Seagut jáfuid, čázi ja sáltti dáigin ja divtte vuoigŋat.",
          "Vuošša buđehiid, molle ja seagut smávvát čuhppojuvvon giđđalávkkiin, korianderin ja chiliin. Galmmet.",
          "Juođe dáiggi guđa oassái, hábme seakkasin ja bija deavdda ovtta beallái. Máhccut ja gidde.",
          "Báistte goappaš beali veahá oljjus dassážii go dáigi lea ollásit basson ja fiskesruškes."
        ]
      },
      "variants": [
        "Purre- dahje gresskardeavdda lea maiddái dábálaš."
      ],
      "serving": [
        "Guossut vilgeslávkejogurttain dahje ruoná chutneyin."
      ],
      "commonMistakes": [
        "Ale bija menddo assás deavddagearddi mii dahká bassima váttisin."
      ]
    }
  },
  "mac-and-cheese": {
    "summary": "Makaroni dipma vuostásovssain, dávjá ommanis basson.",
    "body": {
      "overview": "Vuoššon makaroni seaguhuvvo mielke- ja vuostásovssain. Ommanmálle oažžu fiskesruškes olggobeali.",
      "history": "Borramuš lea dovddus USA árgabeaivviid ja feasttaid biebmu, maiddái máttastáhtaid biebmoárbevieruin.",
      "flavor": "Dipma, sálttis ja nana, geahppes nuohtamáhcu vuostás.",
      "technique": "Šolgat vuosttá liegga sovssas almmá garra vuššama haga.",
      "essentials": [
        "300 g makaroni",
        "40 g vuodja",
        "40 g nisojáffut"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 min",
        "ingredients": [
          "300 g makaroni",
          "40 g vuodja",
          "40 g nisojáffut",
          "500 ml mielki",
          "250 g cheddar",
          "sálti",
          "bihppor"
        ],
        "steps": [
          "Vuošša makaroni veahá oaneheappot go páhka bagadus muitala.",
          "Šolgat vuoja, seagut jáfuid ja lasit mielkki dađistaga. Vuošša sovssa hiljit suohkadin.",
          "Váldde ruito eret lieggas ja seagut eanas vuostá mielde. Seagut makaroniin.",
          "Juoge hápmái, lasit báhcán vuostá ala ja báistte 200 °C temperatuvrras fiskesruškadin."
        ]
      },
      "variants": [
        "Ruitomálle guossuhuvvo ommanis bassima haga; láibeborcagat sáhttet addit garas olggobeali."
      ],
      "serving": [
        "Guossut váldoborramuššan dahje grillabiepmu lusa."
      ],
      "commonMistakes": [
        "Ale vuošša vuostásovssa garrasit maŋŋá vuostá lasiheami."
      ]
    }
  },
  "buffalo-wings": {
    "summary": "Garas basson vuoncásoaját garra suvrra sovssas.",
    "body": {
      "overview": "Soaját bassojuvvojit dahje bassojuvvojit oljjus ja seaguhuvvojit garra chilisovssain ja vuodjain.",
      "history": "Dovddus Buffalo málle čatnasa Anchor Bar 1960-loguide, muhto gávpoga soajátárbevierru lea boarráseabbo ja álgohistorjá lea digaštallojuvvon.",
      "flavor": "Garra, suvrra ja vuodjamáhcu garas olggobealiin.",
      "technique": "Goikat soajiid ovdal bassima ja seagut sovssain easka guossuheami áigge.",
      "essentials": [
        "1 kg vuoncásoaját",
        "1 ss olju",
        "sálti"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 50 min",
        "ingredients": [
          "1 kg vuoncásoaját",
          "1 ss olju",
          "sálti",
          "80 ml garra eddihkvuođđosaš chilisovsa",
          "40 g vuodja",
          "selleristávrrat",
          "blåmuggostdipp"
        ],
        "steps": [
          "Goikat soajiid, seagut oljjuin ja sálttiin ja juoge ruvttii ommanpláhta alde.",
          "Báistte 220 °C temperatuvrras garasin ja ollásit gárvásin, unnimusat 74 °C assámus biergooasis, dávtti guoskkakeahttá.",
          "Šolgat vuoja ja seagut chilisovssain.",
          "Seagut soajiid sovssain ja guossut dakkaviđe."
        ]
      },
      "variants": [
        "Ruovttumálle bassojuvvo ommanis; árbevirolaš Buffalo wings bassojuvvojit dávjá oljjus."
      ],
      "serving": [
        "Guossut selleriin ja blåmuggostdippain."
      ],
      "commonMistakes": [
        "Ale divtte soajiid leat guhkit sovssas jus galget bissut garasin."
      ]
    }
  },
  "pulled-pork": {
    "summary": "Guhkit basson svinabiergu mii juhkkojuvvo njálggis suorggiide.",
    "body": {
      "overview": "Svinebog dahje svinenakke bassojuvvo hiljit dassážii go biergu lea dipma.",
      "history": "Pulled pork lea dovddus USA barbecuekultuvrras, mas leat guovllulaš sovssat ja ráhkadanvuogit.",
      "flavor": "Nana, dipma ja máisttalaš; árbevirolaš suovasteamis lea suovvamáhcu.",
      "technique": "Geavat biergobihtá mas lea buoidi ja čatnanávnnas ja báistte dassážii go biergu sáhttá juhkkojuvvot suorggiide.",
      "essentials": [
        "1 kg svinebog dahje svinenakke",
        "2 ts paprikapulvar",
        "1 ts bihppor"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 5–6 diimmu",
        "ingredients": [
          "1 kg svinebog dahje svinenakke",
          "2 ts paprikapulvar",
          "1 ts bihppor",
          "1 ts vilgeslávkepulvar",
          "sálti",
          "1 dl ebelsáhppi",
          "2 ss ebelcidereddik",
          "barbecuesovsa mágu mielde"
        ],
        "steps": [
          "Ruvvet máisttaid bierggu ala.",
          "Bija ommanruitui ebelsáhpáin ja eddihiin, gokča ja báistte 150 °C temperatuvrras.",
          "Báistte dassážii go biergu álkit juhkkojuvvo, dávjá 4–6 diimmu sturrodaga mielde.",
          "Divtte vuoigŋat, juoge gáffaliiguin ja seagut veahá bassinliemiin ja háliiduvvon sovssain."
        ]
      },
      "variants": [
        "Eddihk- ja tomáhtavuođđosaš sovssat addet iešguđetlágan máguid. Ommanmálle addá dipma bierggu, ii suovvamágu."
      ],
      "serving": [
        "Guossut láibbis kálasaláhtain dahje láhtis."
      ],
      "commonMistakes": [
        "Ale heaitte bassima dušše go biergu lea olahan dorvvolaš vuolit temperatuvrra; dat ferte maiddái dipmot."
      ]
    }
  },
  "jambalaya": {
    "summary": "Máisttalaš riisaborramuš biergguin, ruotnasiiguin ja vejolaččat mearriebiepmuin.",
    "body": {
      "overview": "Riisa vuššojuvvo seamma ruitos máisttaiguin, liemiin ja eará ávdnasiiguin.",
      "history": "Jambalaya lea guovddáš Louisiana borramuš mas leat cajun- ja kreolamállet.",
      "flavor": "Nana, máisttalaš ja hádját.",
      "technique": "Heivet liemimeari riissii ja lasit rekeriid vuššama loahpas.",
      "essentials": [
        "300 g guhkes gordne riisa",
        "300 g kyllinglårfilet",
        "150 g andouille dahje eará suovastuvvon márfi"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 50 min",
        "ingredients": [
          "300 g guhkes gordne riisa",
          "300 g kyllinglårfilet",
          "150 g andouille dahje eará suovastuvvon márfi",
          "1 lávki",
          "1 paprika",
          "2 selleristávra",
          "2 vilgeslávkbana",
          "400 g tomáhtat",
          "600 ml liemi, sullii",
          "cajunmáisttat"
        ],
        "steps": [
          "Báistte vuoncábierggu ja márffi ruškadin stuorra ruitos.",
          "Báistte lávkki, paprika, selleri ja vilgeslávkki.",
          "Lasit tomáhtaid, riissa, liema ja máisttaid ja vuošša hiljit gokčasa vuolde.",
          "Vuošša dassážii go riisa lea dipma ja vuoncábiergu olaha unnimusat 74 °C; heivet liemimeari dárbbu mielde."
        ]
      },
      "variants": [
        "Kreolamállet geavahit dávjá tomáhtaid, muhto máŋga cajunmálle eai geavat daid."
      ],
      "serving": [
        "Guossut čiekŋalis láhtiin giđđalávkkiin."
      ],
      "commonMistakes": [
        "Ale lasit nu olu liema ahte riisa šaddá mollasin."
      ]
    }
  },
  "gumbo": {
    "summary": "Nana Louisiana ruitoborramuš dahje mális, dávjá sevdnjes jáffojeavnnain, biergguin dahje mearriebiepmuin.",
    "body": {
      "overview": "Liemi ráhkaduvvo hádját ruotnasiiguin ja jáffoseaguhusain; borramuš guossuhuvvo dávjá riissain sierra.",
      "history": "Gumbo čájeha máŋga Louisiana biebmoárbevieru ja lea stáhta virggálaš borramuš.",
      "flavor": "Nana, hádját ja basson máhcu jáffoseaguhusas.",
      "technique": "Seagut jáfuid ja oljju dávjá várrogasat lieggas dassážii go ivdni lea rievttes, almmá buollima haga.",
      "essentials": [
        "60 ml olju mágu haga",
        "60 g nisojáffut",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "60 ml olju mágu haga",
          "60 g nisojáffut",
          "1 lávki",
          "1 paprika",
          "2 selleristávra",
          "2 vilgeslávkbana",
          "600 g kyllinglårfilet",
          "200 g suovastuvvon márfi",
          "1,2 l liemi",
          "timian",
          "vuššon riisa guossuhepmái"
        ],
        "steps": [
          "Ligge oljju ja jáfuid ruitos mas lea assás vuođđu. Seagut várrogasat dassážii go seaguhus lea ruškes.",
          "Lasit čuhppojuvvon lávkki, paprika ja selleri ja báistte vel veahá.",
          "Lasit liema dađistaga ja lasit bierggu, márffi ja máisttaid.",
          "Vuošša hiljit dassážii go vuoncábiergu lea dipma ja ollásit vuššon, unnimusat 74 °C."
        ]
      },
      "variants": [
        "Mearrabiebmogumbo ja mállet okrain dahje filépulvarain leat eará máguiguin."
      ],
      "serving": [
        "Guossut vuššon riissain ja giđđalávkkiin."
      ],
      "commonMistakes": [
        "Ale geavat buollán jáffoseaguhusa; álggat ođđasit."
      ]
    }
  },
  "philly-cheesesteak": {
    "summary": "Liegga láibi hui seakka gusabiergoláhkiiguin ja suddan vuostáin.",
    "body": {
      "overview": "Biergu bassojuvvo jođánit liegga pláhtas ja biddjojuvvo guhkes láibái vuostáin ja vejolaččat lávkkiin.",
      "history": "Borramuš čatnasa Philadelphiai ja Pat Olivieri biergoláibái sullii 1930; vuostá lasihuvvui maŋŋelis.",
      "flavor": "Njálggis, sálttis ja nana.",
      "technique": "Čuohpa bierggu hui seakkasin ja báistte smávva vuoruin.",
      "essentials": [
        "500 g entrecôte seakka láhkiin",
        "1 stuorra lávki",
        "150 g provolone dahje eará vuostá mii suddá"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 25 min",
        "ingredients": [
          "500 g entrecôte seakka láhkiin",
          "1 stuorra lávki",
          "150 g provolone dahje eará vuostá mii suddá",
          "4 guhkes dipma smávvaláibbi",
          "olju",
          "sálti ja bihppor"
        ],
        "steps": [
          "Čuohpa lávkki láhkkiide ja báistte dipmán.",
          "Báistte seakka biergoláhkiid jođánit liegga pláhtas dahje bánnus gárvásin.",
          "Juoge vuostá bierggu ala ja divtte suddat.",
          "Deavdde liegga láibbiid biergguin, vuostáin ja vejolaččat basson lávkkiin."
        ]
      },
      "variants": [
        "Provolone, USA suddanvuostá ja Cheez Whiz leat dábálaš molssaeavttut."
      ],
      "serving": [
        "Guossut dakkaviđe láibbis."
      ],
      "commonMistakes": [
        "Ale geavat assás biergobihtáid mat dahket borrama váttisin."
      ]
    }
  },
  "lomo-saltado": {
    "summary": "Peru wokborramuš gusabiergguin, lávkkiin, tomáhtaiguin ja oljjus basson buđehiiguin.",
    "body": {
      "overview": "Biergu ja ruotnasat bassojuvvojit jođánit alla lieggas sojasovssain ja eddihiin.",
      "history": "Lomo saltado čájeha Kiinna váikkuhusa Lima biebmokultuvrii.",
      "flavor": "Basson, sálttis ja varas, veahá suvrra.",
      "technique": "Báistte bierggu smávva vuoruin ja lasit tomáhtaid loahpas.",
      "essentials": [
        "500 g gusabiergu (biffkjøtt)",
        "500 g buđehat dahje pommes frites",
        "1 rukses lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 min",
        "ingredients": [
          "500 g gusabiergu (biffkjøtt)",
          "500 g buđehat dahje pommes frites",
          "1 rukses lávki",
          "2 tomáhta",
          "1 ají amarillo dahje geahppes chili",
          "2 ss sojasovsa",
          "1 ss eddik",
          "olju",
          "vuššon riisa"
        ],
        "steps": [
          "Ráhkat pommes frites sierra.",
          "Čuohpa bierggu, lávkki ja tomáhtaid guhkes dahje stuorra bihtáide.",
          "Báistte bierggu jođánit liegga bánnus gárvásin. Báistte lávkki ja chili.",
          "Seagut tomáhtaid, bierggu, sojasovssa ja eddihka mielde. Guossut pommes frites ja riissain."
        ]
      },
      "variants": [
        "Vuoncábiergu dahje guopparat sáhttet geavahuvvot ruovttumálle mielde."
      ],
      "serving": [
        "Guossut dakkaviđe riissain ja garas buđehiiguin."
      ],
      "commonMistakes": [
        "Ale deavdde bánnu menddo ollu vai biergu ii vuššo iežas liemis."
      ]
    }
  },
  "aji-de-gallina": {
    "summary": "Peru dipma vuoncábiebmu fiskes chiliin ja láibbiin suohkaduvvon sovssain.",
    "body": {
      "overview": "Suorggiide juhkkojuvvon vuoncábiergu seaguhuvvo ají amarillo, mielkki, láibbi ja máisttaid sovssain.",
      "history": "Borramuš gullá Lima kreolabiebmokultuvrii mas leat Peru ja Spánia árbevierut.",
      "flavor": "Veahá garra, dipma ja nana.",
      "technique": "Geavat ají amarillo rievttes mágu várás; heivet meari garrudaga mielde.",
      "essentials": [
        "600 g kyllingfilet",
        "1 lávki",
        "2 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "600 g kyllingfilet",
          "1 lávki",
          "2 vilgeslávkbana",
          "2–3 ss ají amarillo-pasta",
          "3 láibevajahas",
          "250 ml mielki",
          "200 ml vuoncáliemi",
          "4 vuššon buđehat",
          "2 garrasat vuššon mani",
          "oliivat"
        ],
        "steps": [
          "Vuošša vuoncábierggu hiljit liemis unnimusat 74 °C temperatuvrii ja juoge seakka suorggiide.",
          "Njuoskat láibbi mielkkis ja molle dássedis seaguhussan.",
          "Báistte lávkki, vilgeslávkki ja chilipasta; lasit láibeseaguhusa ja liema dađistaga.",
          "Seagut vuoncábierggu mielde ja vuošša hiljit dassážii go sovsa lea nana. Guossut buđehiiguin, maniiguin ja oliivaiguin."
        ]
      },
      "variants": [
        "Muhtun mállet geavahit valnøtteriid dahje vuostá sovssas."
      ],
      "serving": [
        "Guossut vilges riissain ja vuššon buđehiiguin."
      ],
      "commonMistakes": [
        "Ale divtte mielkesovssa buollit dahje goikat."
      ]
    }
  },
  "anticuchos": {
    "summary": "Peru grillenspiddet, árbevirolaččat gusa váimmuin mii lea marinerejuvvon ají pancain.",
    "body": {
      "overview": "Smávva biergobihtát marinerejuvvojit máisttaiguin ja eddihiin ovdal grillema.",
      "history": "Anticuchos lea dovddus oassi Lima biebmokultuvrras mas lea afroperulaš váikkuhus.",
      "flavor": "Basson, hádját ja veahá suvrra.",
      "technique": "Buhtis bierggu ja čuohpa ovttasturrosaš bihtáide; grille várrogasat.",
      "essentials": [
        "600 g buhtistuvvon gusa váibmu (storfehjerte)",
        "2 ss ají panca-pasta",
        "2 ss eddik"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 35 min + marineren",
        "ingredients": [
          "600 g buhtistuvvon gusa váibmu (storfehjerte)",
          "2 ss ají panca-pasta",
          "2 ss eddik",
          "3 vilgeslávkbana",
          "1 ts spisskummen",
          "olju",
          "sálti",
          "buđehat"
        ],
        "steps": [
          "Váldde assás sierraide eret bierggus ja čuohpa ovttasturrosaš bihtáide.",
          "Seagut chilipasta, eddihka, vilgeslávkki, spisskummen ja oljju; marinere galmmihanskábes.",
          "Bija bierggu spiddiide ja grille ollásit gárvásin, unnimusat 71 °C siskkáldas orgánaide.",
          "Guossut vuššon buđehiiguin. Bálkes vuššakeahtes marináda."
        ]
      },
      "variants": [
        "Dábálaš biffbiergu sáhttá geavahuvvot heivehuvvon málle mielde."
      ],
      "serving": [
        "Guossut buđehiiguin, maisain ja chilisovssain."
      ],
      "commonMistakes": [
        "Ale geavat vuššakeahtes marináda gárves sovssan."
      ]
    }
  },
  "empanadas": {
    "summary": "Deavdojuvvon dáiggebiepmut, ommanis dahje oljjus basson; dát lea Argentina biergomálle mielde ráhkaduvvon.",
    "body": {
      "overview": "Jorba dáiggebihtát máhccutuvvojit galbmon deavdda birra ja giddejuvvojit ovdal bassima.",
      "history": "Empanadasas leat máŋga Latin-Amerihká árbevieru. Argentinas deavdda ja hápmi molsašuddet guovllu mielde.",
      "flavor": "Garas dahje dipma dáigi njálggis máisttalaš deavddain.",
      "technique": "Galmmet deavdda ja gidde dáiggi ravddaid bures.",
      "essentials": [
        "350 g nisojáffut",
        "80 g vuodja",
        "150 ml čáhci, sullii"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 12 empanadas",
        "time": "Sullii 75 min",
        "ingredients": [
          "350 g nisojáffut",
          "80 g vuodja",
          "150 ml čáhci, sullii",
          "400 g biergodáigi",
          "2 lávkki",
          "paprikapulvar",
          "spisskummen",
          "2 garrasat vuššon mani",
          "1 manni voiddasamii"
        ],
        "steps": [
          "Seagut jáfuid, vuoja, čázi ja sáltti dáigin ja divtte vuoigŋat galbmasis.",
          "Báistte lávkkiid ja biergodáiggi ollásit gárvásin; lasit máisttaid, galmmet ja seagut čuhppojuvvon vuššon maniiguin.",
          "Hábme dáiggi seakkasin ja čuohpa jorba bihtáid. Deavdde ja gidde ravddaid bures.",
          "Voiddas maniin ja báistte 200 °C temperatuvrras dassážii go leat fiskesruškadat ja ollásit lieggasat."
        ]
      },
      "variants": [
        "Mállet vuostáin, vuoncábiergguin, maisain dahje ruotnasiiguin gávdnojit."
      ],
      "serving": [
        "Guossut lieggasin smávvabiebmun dahje mállin."
      ],
      "commonMistakes": [
        "Ale geavat menddo njuoska dahje liegga deavdda."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
