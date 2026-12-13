import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted review drafts, NOT approved translations.
// Source: articles/additional-dishes.ts. All vocabulary, grammar, ingredient names and food safety instructions require qualified Northern Sami review.
// Reference for future review: https://giellatekno.uit.no/dicts/smedicts.nob.html
// Do not import into public runtime before approval.
export const northernSamiArticleReview12 = {
  "coq-au-vin": {
    "summary": "Vuoncábiergu mii vuššojuvvo hiljit viinnas baconain, lávkkiin ja guoppariiguin.",
    "body": {
      "overview": "Vuoncábiergobihtát báistot ruškadin ja vuššojuvvojit viidnasovssas máisttaiguin.",
      "history": "Árbevirolaččat geavahuvvojedje boarrásat vuoncáčeabet mat dárbbašedje guhkes vuššanáiggi; dál geavahuvvo dávjá vuoncábiergu.",
      "flavor": "Nana máhcu urtaiguin ja viinnain.",
      "technique": "Báistte vuoncábierggu ruškadin ja divtte sovssa vuoššat hiljit.",
      "essentials": [
        "1 kg vuoncáčibbi",
        "100 g bacon",
        "200 g guopparat"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "1 kg vuoncáčibbi",
          "100 g bacon",
          "200 g guopparat",
          "150 g smávva lávkkit",
          "400 ml rukses viidna",
          "200 ml liemi",
          "timian",
          "vilgeslávki"
        ],
        "steps": [
          "Báistte bacon ja vuoncábierggu ruškadin ruitos.",
          "Báistte lávkkiid ja vilgeslávkki.",
          "Lasit viinna, liema ja timian ja vuošša hiljit dassážii go vuoncábiergu lea ollásit vuššon ja dipma.",
          "Báistte guoppariid ja seagut mielde."
        ]
      },
      "variants": [
        "Coq au riesling lea vilges viinnain ráhkaduvvon málle."
      ],
      "serving": [
        "Guossut buđehiiguin dahje láibbiin."
      ],
      "commonMistakes": [
        "Ale vuošša vuoncábierggu nu garrasit ahte biergu goiká."
      ]
    }
  },
  "ratatouille": {
    "summary": "Frankriikka ruotnasaruitu auberginein, squashain, paprikain ja tomáhtaiguin.",
    "body": {
      "overview": "Ruotnasat bassojuvvojit ja seaguhuvvojit hádját tomáhtasovssii.",
      "history": "Ratatouille čatnasa Mátta-Frankriikka biebmoárbevieruide, erenoamážit Nice ja Provence guovlluide.",
      "flavor": "Varas ruotnasamáhcu ja urtat.",
      "technique": "Báistte ruotnasiid smávva vuoruin vai dat doallet hámi.",
      "essentials": [
        "1 aubergine",
        "2 squash",
        "2 paprika"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 50 min",
        "ingredients": [
          "1 aubergine",
          "2 squash",
          "2 paprika",
          "400 g tomáhtat",
          "1 lávki",
          "3 vilgeslávkbana",
          "oliivaolju",
          "basilika"
        ],
        "steps": [
          "Čuohpa ruotnasiid bihtáide.",
          "Báistte aubergine, squash ja paprika sierra ruškadin.",
          "Báistte lávkki ja vilgeslávkki ja lasit tomáhtaid.",
          "Seagut ruotnasiid oktii ja vuošša hiljit dassážii go leat dipmat; geahččal mágu basilikain."
        ]
      },
      "variants": [
        "Sáhttá guossuhuvvot bihtáin dahje ommanis basson."
      ],
      "serving": [
        "Guossut váldoborramuššan láibbiin dahje lasáhussan."
      ],
      "commonMistakes": [
        "Ale vuošša buot ruotnasiid mollasin."
      ]
    }
  },
  "bouillabaisse": {
    "summary": "Provence guollemális hádját liemiin, safránain ja iešguđetlágan guoliiguin.",
    "body": {
      "overview": "Guolli vuššojuvvo hiljit liemis mas leat fennikel, tomáhtat ja máisttat.",
      "history": "Bouillabaisse čatnasa erenoamážit Marseille guolástusárbevierrui.",
      "flavor": "Mearramáhcu, nana ja hádját.",
      "technique": "Ráhkat liema ovdal guoli lasiheami vai guollebihtát eai vuššo menddo guhkit.",
      "essentials": [
        "700 g vilges guolli",
        "1 l guolleliemi",
        "1 fennikel"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "700 g vilges guolli",
          "1 l guolleliemi",
          "1 fennikel",
          "1 lávki",
          "400 g tomáhtat",
          "vilgeslávki",
          "safrána",
          "oliivaolju"
        ],
        "steps": [
          "Báistte fennikel, lávkki ja vilgeslávkki oljjus.",
          "Lasit tomáhtaid, safrána ja liema ja vuošša hiljit.",
          "Čuohpa guoli stuorra bihtáide ja vuošša várrogasat liemis dassážii go lea ollásit vuššon.",
          "Geahččal mágu ja guossut láibbiin."
        ]
      },
      "variants": [
        "Marseille árbevirolaš mállet geavahit máŋga báikkálaš guollešlája; dát lea álkkis ruovttumálle."
      ],
      "serving": [
        "Guossut basson láibbiin ja rouille-sovssain."
      ],
      "commonMistakes": [
        "Ale vuošša guoli guhkit gárves liemis."
      ]
    }
  },
  "quiche-lorraine": {
    "summary": "Frankriikka pai baconain ja monne- ja lávccadeavddain.",
    "body": {
      "overview": "Paidáiggi vuođđu deavdojuvvo monneseaguhusain ja bassojuvvo dassážii go deavdda šaddá nanasin.",
      "history": "Quiche lorraine lea boahtán Lorraine guovllus Nuortadavvi-Frankriikkas.",
      "flavor": "Garas vuođđu, dipma deavdda ja sálttis bacon.",
      "technique": "Báistte vuođu ovdal deavdda lasiheami.",
      "essentials": [
        "1 paidáigi 24 cm hápmái",
        "150 g bacon",
        "4 mani"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "1 paidáigi 24 cm hápmái",
          "150 g bacon",
          "4 mani",
          "250 ml lákca",
          "100 ml mielki",
          "muskat"
        ],
        "steps": [
          "Bija paidáiggi hápmái, ráhkat smávva ráiggiid vuođđui ja báistte ovddalgihtii 190 °C temperatuvrras.",
          "Báistte bacon ja divtte buoiddi golgat eret.",
          "Fiero maniid, lávcca, mielkki ja muskat oktii.",
          "Juoge bacon vuođđui, njorre monneseaguhusa ala ja báistte 175 °C temperatuvrras dassážii go deavdda lea nana."
        ]
      },
      "variants": [
        "Máŋga ođđasit málle geavahit vuostá; árbevirolaš Lorraine málle ii dárbbaš vuostá."
      ],
      "serving": [
        "Guossut lieggasin ruoná saláhtain."
      ],
      "commonMistakes": [
        "Ale njorre deavdda vuššakeahtes vuođđui jus háliidat garas vuođu."
      ]
    }
  },
  "croque-monsieur": {
    "summary": "Frankriikka liegga vuostáláibi skiŋkkain, dávjá béchamelsovssain basson ommanis.",
    "body": {
      "overview": "Láibeláhkit deavdojuvvojit skiŋkkain ja vuostáin, ja sovsa lasihuvvo ala ovdal ommanis bassima.",
      "history": "Croque monsieur lea dovddus Frankriikka kafea- ja bistrobiebmu.",
      "flavor": "Garas láibi, sálttis skiŋka ja suddan vuostá.",
      "technique": "Geavat suohkat béchamel vai láibi ii šatta menddo njuoskan.",
      "essentials": [
        "8 láibeláhki",
        "150 g vuššon skiŋka",
        "160 g gruyère"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30 min",
        "ingredients": [
          "8 láibeláhki",
          "150 g vuššon skiŋka",
          "160 g gruyère",
          "25 g vuodja",
          "25 g jáffut",
          "250 ml mielki",
          "dijonsennep"
        ],
        "steps": [
          "Ráhkat suohkat béchamel vuodjas, jáfuin ja mielkkis.",
          "Voiddas láibbi veahá senneppiin ja bija skiŋkka ja vuostá láhkiid gaskii.",
          "Lasit béchamel ja báhcán vuostá ala.",
          "Báistte ommanis 220 °C temperatuvrras dassážii go lea fiskesruškes ja ollásit lieggas."
        ]
      },
      "variants": [
        "Croque madame guossuhuvvo basson moniin alde."
      ],
      "serving": [
        "Guossut saláhtain."
      ],
      "commonMistakes": [
        "Ale geavat menddo olu golggi sovssa."
      ]
    }
  },
  "paella-valenciana": {
    "summary": "Riisaborramuš vuoncábiergguin, kaniinabiergguin, bønneriiguin ja safránain.",
    "body": {
      "overview": "Riisa vuššojuvvo govda vuollegis bánnus biergguin, ruotnasiiguin ja liemiin.",
      "history": "Paella lea boahtán Valencia guovllus gos báikkálaš ávdnasat ja riisagilvin leat dehálaččat.",
      "flavor": "Nana, hádját ja vejolaš garas riisavuođđu, socarrat.",
      "technique": "Juoge riissa dássedit ja ale seagut maŋŋá go riisa lea lasihuvvon.",
      "essentials": [
        "320 g jorbas paellariisa",
        "400 g vuoncábiergu",
        "300 g kaniinabiergu"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 75 min",
        "ingredients": [
          "320 g jorbas paellariisa",
          "400 g vuoncábiergu",
          "300 g kaniinabiergu",
          "200 g ruoná bønnerat",
          "150 g vuššon stuorra vilges bønnerat",
          "150 g tomáhta",
          "1 l čáhci dahje liemi, sullii",
          "safrána",
          "paprikapulvar",
          "oliivaolju"
        ],
        "steps": [
          "Báistte biergobihtáid ruškadin govda bánnus.",
          "Báistte ruoná bønneriid ja riibbojuvvon tomáhta, lasit paprikapulvara ja čázi dahje liema.",
          "Vuošša bierggu hiljit, lasit safrána, vilges bønneriid ja riissa.",
          "Vuošša riissa seaguhettiin haga dassážii go lea dipma ja biergu lea ollásit vuššon; lasit čázi dárbbu mielde.",
          "Divtte vuoigŋat moadde minuhta ovdal guossuheami."
        ]
      },
      "variants": [
        "Mearrabiebmupaella lea eará málle, ii árbevirolaš Valencia paella."
      ],
      "serving": [
        "Guossut njuolga bánnus."
      ],
      "commonMistakes": [
        "Ale seagut nugo risotto."
      ]
    }
  },
  "croquetas": {
    "summary": "Garas olggobealálaš kroketat dipma béchameldeavddain, dávjá skiŋkkain.",
    "body": {
      "overview": "Nana galbmon béchamelseaguhus hábmejuvvo, gokčojuvvo láibeborcagiiguin ja bassojuvvo oljjus.",
      "history": "Croquetas leat dovddus Spánia tapasbiebmu; skiŋka lea árbevirolaš deavdda.",
      "flavor": "Garas olggobealli ja dipma siskkobealli.",
      "technique": "Galmmet deavdda bures ovdal hábmema ja gokčama.",
      "essentials": [
        "60 g vuodja",
        "75 g nisojáffut",
        "500 ml mielki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min + galmmen",
        "ingredients": [
          "60 g vuodja",
          "75 g nisojáffut",
          "500 ml mielki",
          "100 g smávvát čuhppojuvvon skiŋka",
          "2 mani",
          "láibeborcagat",
          "olju"
        ],
        "steps": [
          "Šolgat vuoja, seagut jáfuid mielde ja lasit mielkki dađistaga.",
          "Vuošša suohkat seaguhussan, lasit skiŋkka ja geahččal mágu.",
          "Juoge hápmái ja galmmet jođánit ovdal máŋga diimmu galmmihanskábes.",
          "Hábme kroketaid ja jorgal jáfuin, maniiguin ja láibeborcagiiguin.",
          "Báistte oljjus smávva vuoruin 175 °C temperatuvrras dassážii go leat fiskesruškadat ja ollásit lieggasat."
        ]
      },
      "variants": [
        "Deavddat guoppariiguin, vuostáin dahje dorskiin leat maiddái dábálaččat."
      ],
      "serving": [
        "Guossut lieggasin tapasan."
      ],
      "commonMistakes": [
        "Ale hábme kroketaid go deavdda lea ain lieggas ja golggi."
      ]
    }
  },
  "moussaka": {
    "summary": "Ommanis basson borramuš auberginein, máisttalaš biergosovssain ja béchamelain.",
    "body": {
      "overview": "Greikka málle basson ruotnasat ja biergosovsa biddjojuvvojit geardálagaid suohkat vilges sovssa vuollái.",
      "history": "Moussaka gullá Nuorta Gaskameara biebmošlájaide; Greikka málle lea dovddus béchamelgearddi dihte.",
      "flavor": "Nana biergomáhcu, dipma aubergine ja geahppes máisttat.",
      "technique": "Báistte aubergine ovddalgihtii ja vuošša biergosovssa suohkadin.",
      "essentials": [
        "2 aubergine",
        "400 g biergodáiggi",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "2 aubergine",
          "400 g biergodáiggi",
          "1 lávki",
          "400 g čuhppojuvvon tomáhtat",
          "kanel",
          "40 g vuodja",
          "40 g jáffut",
          "500 ml mielki",
          "60 g riibbojuvvon vuostá"
        ],
        "steps": [
          "Čuohpa aubergine láhkkiide, voiddas oljjuin ja báistte 220 °C temperatuvrras dassážii go lea dipma.",
          "Báistte bierggu ja lávkki ruškadin, lasit tomáhtaid ja veahá kanel ja vuošša suohkadin.",
          "Ráhkat béchamel vuodjas, jáfuin ja mielkkis.",
          "Bija aubergine ja biergosovssa hápmái, lasit béchamel ja vuostá ala.",
          "Báistte 190 °C temperatuvrras dassážii go lea fiskesruškes ja ollásit lieggas. Divtte vuoigŋat ovdal juohkima."
        ]
      },
      "variants": [
        "Buđehat sáhttet leat gearddagiiguin; linssat sáhttet boahtit bierggu sadjái."
      ],
      "serving": [
        "Guossut lieggasin ruoná saláhtain."
      ],
      "commonMistakes": [
        "Ale geavat menddo golggi biergosovssa iige vuššakeahtes aubergine."
      ]
    }
  },
  "souvlaki": {
    "summary": "Greikka grillenspiddet biergguin, sitrovnnain ja oreganoin.",
    "body": {
      "overview": "Smávva marinerejuvvon biergobihtát grillejuvvojit spiddas ja guossuhuvvojit láibbiin dahje láhtis.",
      "history": "Souvlaki lea viidát leavvan Greikka gáhtabiebmu; Athenas spiddi gohčodit maiddái kalamaki.",
      "flavor": "Njálggis, suvrra ja urtamáhcu.",
      "technique": "Čuohpa bierggu ovttasturrosaš bihtáide ja grille ollásit gárvásin.",
      "essentials": [
        "600 g vuoncáčibbi filehta",
        "2 ss oliivaolju",
        "1 sitrovdna"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 30 min + marineren",
        "ingredients": [
          "600 g vuoncáčibbi filehta",
          "2 ss oliivaolju",
          "1 sitrovdna",
          "2 vilgeslávkbana",
          "2 ts oregano",
          "sálti",
          "pitaláibi"
        ],
        "steps": [
          "Čuohpa bierggu bihtáide ja marinere oljjuin, sitrovnnain, vilgeslávkkiin ja oreganoin galmmihanskábes.",
          "Bija bierggu spiddiide.",
          "Grille dahje báistte ollásit gárvásin.",
          "Guossut liegga pitaláibbiin, ruotnasiiguin ja tzatzikiin."
        ]
      },
      "variants": [
        "Svinabiergu lea maiddái dábálaš; eará mállet geavahit láppisbierggu dahje ruotnasiid."
      ],
      "serving": [
        "Guossut tomáhtaiguin, lávkkiin ja tzatzikiin."
      ],
      "commonMistakes": [
        "Ale geavat marináda mii lea leamaš oktavuođas vuššakeahtes biergguin galbma sovssan."
      ]
    }
  },
  "gyros": {
    "summary": "Greikka biergoborramuš seakka láhkiiguin jorgaleaddji ceaggut grillenspiddas.",
    "body": {
      "overview": "Biergu guossuhuvvo dávjá pitaláibbis lávkkiin, tomáhtain ja tzatzikiin.",
      "history": "Gyros lea dehálaš oassi Greikka grillen- ja gáhtabiebmokultuvrras, sulastahttá döner ja shawarma.",
      "flavor": "Basson, njálggis ja máisttalaš.",
      "technique": "Ruovttus sáhttá báistit seakka marinerejuvvon biergobihtáid alla lieggas; dát čuovvu mágu, ii grillenvuogi.",
      "essentials": [
        "600 g vuoncáčibbi filehta",
        "2 ss oliivaolju",
        "1 ss sitrovnnalihti"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 35 min + marineren",
        "ingredients": [
          "600 g vuoncáčibbi filehta",
          "2 ss oliivaolju",
          "1 ss sitrovnnalihti",
          "vilgeslávki",
          "oregano",
          "paprikapulvar",
          "4 pitaláibi",
          "tomáhta",
          "rukses lávki",
          "tzatziki"
        ],
        "steps": [
          "Čuohpa bierggu seakka guhkes bihtáide.",
          "Marinere oljjuin, sitrovnnain ja máisttaiguin galmmihanskábes.",
          "Báistte smávva vuoruin dassážii go lea ollásit basson ja ruškes.",
          "Deavdde liegga pitaláibbi biergguin, ruotnasiiguin ja tzatzikiin."
        ]
      },
      "variants": [
        "Gyros svinabiergguin dahje vuoncábiergguin lea dábálaš; oljjus basson buđehat sáhttet leat pitas."
      ],
      "serving": [
        "Guossut pitas dahje láhtis."
      ],
      "commonMistakes": [
        "Ale deavdde bánnu menddo ollu."
      ]
    }
  },
  "spanakopita": {
    "summary": "Greikka filodáiggepai spináhtain, fetain ja urtaiguin.",
    "body": {
      "overview": "Seakka dáiggeláhkit gokčet sálttis urtadeavdda.",
      "history": "Spanakopita gullá Greikka deavdojuvvon paiárbevierrui mas leat máŋga hámi ja sturrodaga.",
      "flavor": "Garas gearddagat, njálggis spináhta ja sálttis feta.",
      "technique": "Deaddil liigečázi eret spináhtas ja voiddas dáiggeláhkiid veahá oljjuin.",
      "essentials": [
        "250 g filodáigi",
        "500 g spináhta",
        "200 g feta"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "250 g filodáigi",
          "500 g spináhta",
          "200 g feta",
          "3 giđđalávkki",
          "dilla",
          "2 mani",
          "oliivaolju"
        ],
        "steps": [
          "Ligge spináhta oanehaččat dassážii go lea dipma; galmmet ja deaddil čázi eret.",
          "Seagut mollon fetain, giđđalávkkiin, dillain ja maniiguin.",
          "Bija máŋga oljjuin voiddasuvvon filoláhki hápmái, juoge deavdda ja gokča báhcán láhkiiguin.",
          "Báistte 190 °C temperatuvrras dassážii go lea fiskesruškes ja deavdda lea nana."
        ]
      },
      "variants": [
        "Sáhttá hábmejuvvot smávva golbmačiegagin dahje stuorra pain."
      ],
      "serving": [
        "Guossut lieggasin dahje lanjat temperatuvrras oanehis galmmema maŋŋá."
      ],
      "commonMistakes": [
        "Ale divtte filodáiggi goikat ráhkadeami áigge."
      ]
    }
  },
  "pastitsio": {
    "summary": "Greikka ommanis basson pasta máisttalaš biergosovssain ja béchamelain.",
    "body": {
      "overview": "Guhkes ráiggepastat, biergosovsa ja vilges sovsa biddjojuvvojit hápmái ja bassojuvvojit ommanis.",
      "history": "Pastitsio lea dovddus Greikka bearašbiebmu mii gullá Gaskameara ommanis basson pastaárbevierrui.",
      "flavor": "Nana, dipma ja hádját máisttaiguin.",
      "technique": "Vuošša pasta veahá oaneheappot go dábálaččat ja divtte biergosovssa suohkut.",
      "essentials": [
        "350 g ráiggepastat",
        "400 g biergodáiggi",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "350 g ráiggepastat",
          "400 g biergodáiggi",
          "1 lávki",
          "400 g tomáhtat",
          "kanel",
          "40 g vuodja",
          "40 g jáffut",
          "500 ml mielki",
          "80 g riibbojuvvon vuostá"
        ],
        "steps": [
          "Vuošša pasta dassážii go lea measta dipma ja divtte čázi golgat eret.",
          "Báistte bierggu ja lávkki ruškadin, lasit tomáhtaid ja kanel ja vuošša suohkadin.",
          "Ráhkat béchamel vuodjas, jáfuin ja mielkkis.",
          "Bija pasta, biergosovssa ja béchamel geardálagaid hápmái ja lasit vuostá ala.",
          "Báistte 190 °C temperatuvrras dassážii go lea fiskesruškes ja ollásit lieggas; divtte vuoigŋat ovdal juohkima."
        ]
      },
      "variants": [
        "Guhkes pastitsioráiggepastat leat árbevirolaččat, muhto eará ráiggepastat sáhttet geavahuvvot ruovttus."
      ],
      "serving": [
        "Guossut saláhtain."
      ],
      "commonMistakes": [
        "Ale vuošša pasta menddo guhkit ovdal ommanis bassima."
      ]
    }
  },
  "nasi-goreng": {
    "summary": "Indonesia basson riisa njálggis sojasovssain, máisttaiguin ja dávjá basson moniin.",
    "body": {
      "overview": "Vuoššon riisa bassojuvvo wokas máisttaiguin, kecap manis ja vejolaš biergguin dahje eará ávdnasiiguin.",
      "history": "Nasi goreng lea viidát leavvan Indonesia árgabiebmu mas leat máŋga báikkálaš málle.",
      "flavor": "Njálggis, sálttis ja basson máhcu, chili mágu mielde.",
      "technique": "Geavat galbmon riissa mii lea dorvvolaččat vurkejuvvon, ja báistte smávva vuoruin.",
      "essentials": [
        "600 g vuššon riisa",
        "2 sjalottalávkki",
        "2 vilgeslávkbana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 25 min",
        "ingredients": [
          "600 g vuššon riisa",
          "2 sjalottalávkki",
          "2 vilgeslávkbana",
          "2 ss kecap manis",
          "chili",
          "4 mani",
          "olju",
          "gurká"
        ],
        "steps": [
          "Báistte čuhppojuvvon lávkki, vilgeslávkki ja chili.",
          "Lasit riissa ja báistte dassážii go lea hui lieggas.",
          "Seagut kecap manis mielde ja geahččal mágu.",
          "Báistte maniid sierra ja guossut riissain ja gurkkáin."
        ]
      },
      "variants": [
        "Mállet vuoncábiergguin, mearriebiepmuin dahje gáiccabiergguin."
      ],
      "serving": [
        "Guossut basson moniin, gurkkáin ja krupukain."
      ],
      "commonMistakes": [
        "Ale geavat riissa mii lea guhkit leamaš lanjat temperatuvrras."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
