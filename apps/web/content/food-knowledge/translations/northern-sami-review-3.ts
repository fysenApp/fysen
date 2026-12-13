import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Northern Sami working drafts, condensed explanatory prose; NOT approved translations.
// Review all morphology, ingredient identity, culinary instructions and food safety before publication.
// Terminology references, not verification: https://giellatekno.uit.no/dicts/smedicts.nob.html
// https://www.rema.no/laermer/samisk-sprakuke/
// https://www.tine.no/presserom/nyhetsarkiv/de-er-samisk-sprakuke--test-en-tradisjonsrik-samisk-rett
// Uncertain terms include monneviessat, kikertat, favabønnerat, and several technical cooking terms.
// Do not import into public locale resolver until qualified review is complete.
export const northernSamiArticleReview3 = {
  "pizza-margherita": {
    "summary": "Napoli pizza mas leat fermenterejuvvon dáigi, tomáhtat, mozzarella, basilika ja oliivaolju; dat bassojuvvo hui alla lieggas oanehis áiggi.",
    "body": {
      "overview": "Dáigi galgá leat njuovžil ja ravda galgá leat áibbas, muhto guovddáš seakka ja dipma. Tomáhtat galget leat varas ja vuostá suddan.",
      "history": "Pizza lea boahtán Napoli biebmoárbevierus. Margherita nama birra leat máŋga muitalusa. Tomáhta, mozzarella ja basilika leat Napoli pizza dovddus mearkkat.",
      "flavor": "Suvrra tomáhtat, mozzarella, varas basilika ja basson dáigi.",
      "technique": "Divtte dáiggi buvttáhuvvat doarvái guhkit. Hábme gieđaiguin vai áibmu báhcá ravdii, ja báiste hui alla temperatuvrras.",
      "essentials": [
        "Nisojáffodáigi, mii lea fermenterejuvvon dárkilit.",
        "Mollon tomáhtat, eai menddo njuoskat.",
        "Mozzarella mas čáhci lea golgan eret.",
        "Basilika, oliivaolju ja alla báistintemperatuvra."
      ],
      "recipe": {
        "label": "Margherita ruovttu pizzageađggis dahje stálais",
        "yield": "4 pizza",
        "time": "Sullii 45 min + 8–24 diimmu fermenteren",
        "ingredients": [
          "600 g pizzajáffut dahje nana nisojáffut",
          "390 g čáhci",
          "15 g sálti",
          "2 g goikejeasta",
          "1 boaksa olles tomáhtaid",
          "400 g mozzarella",
          "basilika",
          "extra virgin oliivaolju"
        ],
        "steps": [
          "Soatkka jáfuid, čázi, jeastta ja sáltti njuovžilis dáigin. Divtte fermenteret jáldosis dahje lanja temperatuvrras áigeplána mielde.",
          "Juođe dáiggi njealljái ja divtte bihtáid šaddat dipmasin ja áibbasin.",
          "Ligge pizzastáli dahje geađggi ommana alimus temperatuvrras unnimusat 45 minuhta.",
          "Hábme dáiggi gieđaiguin, bija seakka tomáhtagearddi ja muttágis meari mozzarellain ala.",
          "Báistte jođánit dassážii go ravda lea ruškes, ja lasit basilika ja oliivaoljju."
        ]
      },
      "variants": [
        "Marinara lea vuostá haga, tomáhtaiguin, vilgeslávkkiin, oreganoin ja oljjuin.",
        "Napoli málle: dipma guovddáš ja áibbas ravda.",
        "Ruovttu ommanis sáhttá geavahit veahá unnit čázi dáiggis."
      ],
      "serving": [
        "Guossut dakkaviđe, go ravda lea garas olggobealde ja dipma siskkobealde.",
        "Ale bija menddo olu ávdnasiid pizza ala."
      ],
      "commonMistakes": [
        "Mozzarella mas lea menddo olu čáhci.",
        "Dáiggi ravdda deaddin dáiggesmávváriin.",
        "Menddo galbma báistinvuoládat."
      ]
    }
  },
  "carbonara": {
    "summary": "Roma pasta mas leat manit, pecorino, guanciale ja čáhppes bihppor, seaguhuvvon pastavuššančáziin sovssan.",
    "body": {
      "overview": "Sovsa šaddá dipma maniid, vuostá, guanciale-buoiddi ja pastavuššančázi seaguheamis, ii lávccas.",
      "history": "Carbonara gullá Roma ja Lazio biebmokultuvrii. Dárkilis álgu ii leat sihkkar. Dovddus hápmi šattai erenoamážit oassin Roma biebmokultuvrras soađi maŋŋá.",
      "flavor": "Sálttis, bihppora máhcu ja guanciale ja pecorino romano nana máhcu.",
      "technique": "Seagut manit ja vuostá liegga pastai, muhto ale alla liegga alde. Pastavuššančáhci mudde sovssa.",
      "essentials": [
        "Pasta, dávjá spaghetti dahje rigatoni.",
        "Monit dahje monit ja lassi monnefiskadasat.",
        "Pecorino romano ja olu čáhppes bihppor.",
        "Guanciale, mii bassojuvvo dassážii go buoidi suddá ja ravddat šaddet garasin."
      ],
      "recipe": {
        "label": "Roma málle carbonara",
        "yield": "4 oasi",
        "time": "Sullii 30 min",
        "ingredients": [
          "400 g spaghetti dahje rigatoni",
          "150 g guanciale",
          "3 mani",
          "2 monnefiskadasa (eggeplommer)",
          "100 g smávvát riibbojuvvon pecorino romano",
          "stuorát mollon čáhppes bihppor",
          "sálti pastavuššančáhcái"
        ],
        "steps": [
          "Čuohpa guanciale bihtáide ja báistte hiljit dassážii go buoidi suddá ja biergu lea fiskesruškes.",
          "Fiero moniid, monnefiskadasaid, pecorino ja olu bihppora suohkat seaguhussan.",
          "Vuošša pasta veahá garrasat go al dente ja vurke vuššančázi.",
          "Seagut pasta guanciale-buoiddis, váldde bánnu eret lieggas ja divtte galbmot moadde sekundda.",
          "Seagut monneseaguhusa ja smávva meariid vuššančázi mielde garrasit dassážii go sovsa lea njuovžil ja dipma, almmá ahte monit šaddet monnefiervun."
        ]
      },
      "variants": [
        "Spaghetti carbonara lea erenoamáš dovddus málle.",
        "Rigatoni siste leat saji sovssii ja guanciale-bihtáide.",
        "Moniid ja monnefiskadasaid mearri rievddada koahkkameasttiriid gaskkas."
      ],
      "serving": [
        "Guossut dakkaviđe lassi pecorinoin ja bihpporiin.",
        "Sovsa galgá gokčat pasta, ii leat suohkat čuolbma."
      ],
      "commonMistakes": [
        "Maniid lasiheapmi menddo alla lieggas.",
        "Menddo unnán pastavuššančázi.",
        "Menddo olu sáltti vuššančáhcái, go pecorino ja guanciale juo leat sálttis."
      ]
    }
  },
  "cacio-e-pepe": {
    "summary": "Roma pasta pecorino romanoin ja čáhppes bihpporiin, mas pastavuššančáhci dahká sovssa dipmasin.",
    "body": {
      "overview": "Cacio e pepe lea álkes pastabiebmu mas vuostá, temperatuvra ja vuššančáhci leat dehálaččat. Sovsa lea seaguhus, ii dušše suddan vuostá pasta alde.",
      "history": "Borramuš gullá Roma ja Lazio biebmoárbevieruide ja čatnasa dávjá guođoheddjiid álkes árgabiebmui. Restoráŋŋain lea sovssa hápmi dehálaš.",
      "flavor": "Pecorino sálttis máhcu, bihppor ja nissupasta njálggis máhcu.",
      "technique": "Vuostá galgá suddat liegga čázis, muhto ii menddo alla temperatuvrras. Lasit čázi dađistaga smávvát riibbojuvvon vuostái.",
      "essentials": [
        "Pasta, dávjá tonnarelli dahje spaghetti.",
        "Smávvát riibbojuvvon pecorino romano.",
        "Ođđa mollon čáhppes bihppor, veahá basson.",
        "Pastavuššančáhci, mas lea stárkka, sovssa čatnamii."
      ],
      "recipe": {
        "label": "Cacio e pepe",
        "yield": "4 oasi",
        "time": "Sullii 25 min",
        "ingredients": [
          "400 g spaghetti dahje tonnarelli",
          "150 g smávvát riibbojuvvon pecorino romano",
          "2 ts stuorát mollon čáhppes bihppor",
          "sálti",
          "olu pastavuššančáhci"
        ],
        "steps": [
          "Báistte bihppora oanehaččat stuorra bánnus dassážii go hádjá.",
          "Vuošša pasta veahá sáltečázis ja vurke máŋga desiliittera vuššančázi.",
          "Seagut pecorino veahá galbmon pastavuššančáziin suohkat ja njuovžilis seaguhussan.",
          "Seagut measta gárves pasta bihpporiin ja veahá vuššančáziin bánnus, ja váldde bánnu eret lieggas.",
          "Lasit vuostáseaguhusa dađistaga ja lasit vuššančázi dassážii go sovsa lea njuovžil ja gokčá pasta."
        ]
      },
      "variants": [
        "Tonnarelli lea garaseabbo ja addá eambbo stárkka.",
        "Spaghetti lea dábálaš molssaeaktu.",
        "Muhtun koahkkameasttarat geavahit sierralágan mollon bihppora."
      ],
      "serving": [
        "Guossut dakkaviđe; sovsa šaddá suohkkadin go galbmo.",
        "Lassi bihppor galgá hádját, ii gokčat vuostá mágu."
      ],
      "commonMistakes": [
        "Pecorino lasiheapmi menddo liegga bánnui.",
        "Menddo unnán vuššančázi.",
        "Menddo olu sáltti vuššančázis."
      ]
    }
  },
  "hummus": {
    "summary": "Dipma kikearta- ja tahiniborramuš Nuorta Gaskameara guovllus, sitrovnnain, vilgeslávkkiin ja oliivaoljuin.",
    "body": {
      "overview": "Hummusa hápmi sorjá das mo kikearttat vuššojuvvojit ja mollejuvvojit. Tahini addá mágu ja suohkadaga; sitrovdna ja sálti dárbbašuvvojit.",
      "history": "Kikearttat ja sesama leat guovllu dološ biebmoávdnasat. Hummus lea dehálaš máŋgga riikka biebmokultuvrras Levantas ja Gaska Nuortan. Dárkilis álgu lea digaštallon, ja dat lea guovllu borramuš, ii dušše ovtta riikka borramuš.",
      "flavor": "Dipma, sesama ja sitrovnna máhcu, veahá vilgeslávki, oliivaolju ja máisttat.",
      "technique": "Vuošša kikearttaid hui dipmasin ja geavat buori tahini. Fiero tahini sitrovnnain ja jiekŋagalbma čáziin ovdal kikearttaid lasiheami.",
      "essentials": [
        "Bures vuššon kikearttat.",
        "Tahini sesama siepmanais.",
        "Sitrovdna, vilgeslávki ja sálti.",
        "Oliivaolju, paprika, spisskummen dahje olles kikearttat."
      ],
      "recipe": {
        "label": "Erenoamáš dipma hummus",
        "yield": "1 stuorra lihtti",
        "time": "Sullii 20 min",
        "ingredients": [
          "500 g hui dipma vuššon kikearttat",
          "120 g tahini",
          "1 stuorra sitrovdna",
          "1–2 vilgeslávkbana",
          "1 ts sálti",
          "0,5–1 dl jiekŋagalbma čáhci",
          "2 ss oliivaolju",
          "paprika dahje spisskummen ala"
        ],
        "steps": [
          "Seagut tahini, sitrovnna, vilgeslávkki ja sáltti muhtun sekundda dassážii go seaguhus šaddá suohkkadin.",
          "Lasit jiekŋagalbma čázi dađistaga dassážii go tahini lea čuovgat ja áibbas.",
          "Lasit liegga dahje lanjat temperatuvrras hui dipma kikearttaid ja molle dassážii go seaguhus lea njuovžil.",
          "Lasit čázi, sitrovnna ja sáltti dárbbu mielde.",
          "Juoge vuollegis lihtái ja lasit oliivaoljju ja máisttaid ala."
        ]
      },
      "variants": [
        "Hummus mas lea lassi tahini ja njuovžilis hápmi.",
        "Alde sáhttá leat máisttalaš biergu, guopparat dahje olles kikearttat.",
        "Hummus fatteh čatná hummusa láibbiin ja eará gearddagiiguin."
      ],
      "serving": [
        "Guossut iđitbiepmuin, mezze-borramuššan dahje eará biepmu lusa.",
        "Liegga láibi, vuššakeahtes ruotnasat ja suvrra ruotnasat heivejit dasa."
      ],
      "commonMistakes": [
        "Kikearttat mat eai leat doarvái dipmat.",
        "Menddo unnán tahini dahje sitrovdna.",
        "Jiekŋagalbma hummus njuolga galmmihanskábes."
      ]
    }
  },
  "falafel": {
    "summary": "Oljjus basson bollat dahje duolba gáhkut njuoskkaduvvon kikearttaiguin dahje eará bádnišattuin, urtaiguin ja máisttaiguin.",
    "body": {
      "overview": "Falafel ráhkaduvvo dávjá vuššakeahtes, njuoskkaduvvon kikearttaiguin dahje favabønnerain, mat mollejuvvojit urtaiguin. Gáhku galgá leat garas olggobealde ja dipma siskkobealde.",
      "history": "Falafel álgu lea digaštallon, muhto das leat nana oktavuođat Egyptii ja Levantai. Ráhkadeapmi ja guossuheapmi rievddada guovlluid ja bearrašiid gaskkas.",
      "flavor": "Bádnišattuid, spisskummen, koriandera, vilgeslávkki ja varas urtaid máhcu.",
      "technique": "Njuoskat goike bádnišattuid, muhto ale vuošša daid ovdal mollema. Seaguhus galgá leat veahá njuoska ja stuorát mollejuvvon. Divtte dan vuoigŋat ovdal hábmema.",
      "essentials": [
        "Goike kikearttat dahje favabønnerat, mat njuoskkaduvvojit guhkit.",
        "Persilla, koriander, lávki ja vilgeslávki.",
        "Spisskummen ja eará guovllu máisttat.",
        "Doarvái liegga olju vai olggobealli šaddá garasin jođánit."
      ],
      "recipe": {
        "label": "Kikeartafalafel",
        "yield": "18–20 bihtá",
        "time": "Sullii 35 min + 12–18 diimmu njuoskkadeapmi",
        "ingredients": [
          "250 g goike kikearttat",
          "1 unna lávki",
          "3 vilgeslávkbana",
          "1 stuorra čorbma persilla",
          "1 unna čorbma koriander",
          "1 ts spisskummen",
          "1 ts mollon koriander",
          "1/2 ts gáhkkenbulvar",
          "1–1,5 ts sálti",
          "olju bassimii, mas ii leat nana máhcu"
        ],
        "steps": [
          "Njuoskat kikearttaid olu galbma čázis 12–18 diimmu ja goikat bures.",
          "Molle kikearttaid, lávkki, vilgeslávkki ja urtaid oanehis vuoruin, dassážii go leat veahá njuoska smávva bihtát.",
          "Seagut máisttaid, gáhkkenbulvara ja sáltti mielde ja divtte seaguhusa vuoigŋat unnimusat 20 minuhta.",
          "Hábme smávva bollaid dahje duolba gáhkuid ja geahččal ovtta oljjus ovdal earáid bassima.",
          "Báistte oljjus dassážii go leat sevdnjes fiskesruškadat ja garas olggobealde, ja ollásit lieggan siskkobealde. Divtte oljju golgat eret."
        ]
      },
      "variants": [
        "Levanta kikeartafalafel.",
        "Egypta ta’ameya favabønnerain ja olu ruoná urtaiguin.",
        "Falafel sesama siepmanaiguin alde.",
        "Ommanis basson málle lea eará hápmái go oljjus basson."
      ],
      "serving": [
        "Guossut pitaláibbis dahje mezze-borramuššan tahinisovssain, saláhtain ja suvrra ruotnasiiguin.",
        "Varas ja suvrra lasáhusat heivejit oljjus basson gáhkuide."
      ],
      "commonMistakes": [
        "Vuššon kikearttat sáhttet dahkat seaguhusa njuoskkasin.",
        "Seaguhusa molleheapmi nu smávvát ahte šaddá hummus.",
        "Menddo galbma olju."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
