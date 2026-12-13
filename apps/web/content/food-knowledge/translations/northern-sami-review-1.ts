import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Northern Sami working drafts. Provisional terminology and grammar; qualified native culinary and linguistic review required.
// Reference resources for terminology (not validation of these translations):
// https://giellatekno.uit.no/dicts/smedicts.nob.html
// https://www.matprat.no/reinsdyrkjott-nordsamisk/
// https://www.tine.no/presserom/nyhetsarkiv/de-er-samisk-sprakuke--test-en-tradisjonsrik-samisk-rett
// https://www.rema.no/laermer/samisk-sprakuke/
// Review-only; never import into the public resolver before approval.
export const northernSamiArticleReview1 = {
  "pizza-marinara": {
    "summary": "Napoli pizza mas leat tomáhtat, vilgeslávki, oregano ja oliivaolju, muhto ii leat vuostá.",
    "body": {
      "overview": "Álkes tomáhtapizza mas dáigi ja ávdnasat leat guovddážis.",
      "history": "Marinara gullá Napoli árbevirolaš pizzaráhkadeapmái.",
      "flavor": "Tomáhta varas máhcu, vilgeslávki ja basson dáigi.",
      "technique": "Báste pizza hui liegga pizzageađggis dahje stálais.",
      "essentials": [
        "500 g pizzadáigi",
        "250 g mollon tomáhtaid",
        "2 vilgeslávkebana"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 2–4 oasi",
        "time": "Sullii 30–45 minuhta",
        "ingredients": [
          "500 g pizzadáigi",
          "250 g mollon tomáhtaid",
          "2 vilgeslávkebana",
          "oregano",
          "oliivaolju"
        ],
        "steps": [
          "Juođe dáiggi ja hábme dan.",
          "Juoge tomáhtaid, vilgeslávkki ja oregano pizza ala.",
          "Njorre veahá oljju ala.",
          "Báste ovddalgihtii liggejuvvon pizzastálais ommana alimus temperatuvrras dassážii go pizza lea gárvvis."
        ]
      },
      "variants": [
        "Tomáhtaid šládja ja vilgeslávkki meari sáhttá molsašuddat."
      ],
      "serving": [
        "Guossut dakkaviđe go pizza lea basson."
      ],
      "commonMistakes": [
        "Ale bija menddo olu njuoska sovssa pizza ala."
      ]
    }
  },
  "farikal": {
    "summary": "Láppis- dahje sávzabiergu mii vuššojuvvo dipmán kála ja olles pehperaiguin.",
    "body": {
      "overview": "Biergu ja kála biddjojuvvojit geardálagaid ruitui veahá čáziin.",
      "history": "Fårikål lea Norgga našunálaborramuš, mii gullá erenoamážit čavčča láppisbiergodáigái.",
      "flavor": "Kála geahppis njálggis máhcu, bierggu nana máhcu ja pehper.",
      "technique": "Vuošša hiljit gokčasa vuolde dassážii go biergu álkit luovvana dávttis.",
      "essentials": [
        "1,2 kg sávza- dahje láppisbierggu fårikålii",
        "1,2 kg olles kála",
        "2 teskjea olles čáhppes pehpera"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 2,5 diimmu",
        "ingredients": [
          "1,2 kg sávza- dahje láppisbierggu fårikålii",
          "1,2 kg olles kála",
          "2 teskjea olles čáhppes pehpera",
          "sálti",
          "300 ml čáhci"
        ],
        "steps": [
          "Čuohpa kála stuorra bihtáide.",
          "Bija bierggu ja kála geardálagaid ruitui sáltti ja pehperaiguin.",
          "Lasit čázi ja vuošša hiljit gokčasa vuolde sullii guokte diimmu, dassážii go biergu lea dipma.",
          "Geahččal mágu ja lasit sáltti dárbbu mielde."
        ]
      },
      "variants": [
        "Muhtumat lasihit veahá jáfuid vai liemi šaddá suohkadeabbo."
      ],
      "serving": [
        "Guossut vuššon buđehiguin."
      ],
      "commonMistakes": [
        "Ale vuošša garrasit iige lasit menddo olu čázi."
      ]
    }
  },
  "smorrebrod": {
    "summary": "Rabassii ráhkaduvvon dánskalaš láibebihttá, dávjá roggaláibbis, mas leat bierggut, guolit dahje eará borramušat alde.",
    "body": {
      "overview": "Láibbi ala biddjojuvvojit guolli, biergu, manit dahje ruotnasat mat heivejit oktii.",
      "history": "Smørrebrød lea guovddáš oassi Dánmárkku gaskabeaivemáliid ja restoráŋŋaid borramuškultuvrras.",
      "flavor": "Nana roggaláibi, dipma aldebiepmu ja varas dahje suvrra lasáhusat leat vuostálasat.",
      "technique": "Vállje aldebiepmuid mat heivejit oktii ja ráhkat láibebihtáid easka ovdal guossuheami.",
      "essentials": [
        "4 roggaláibebihtá",
        "vuodja",
        "2 vuššon mani"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 20 minuhta",
        "ingredients": [
          "4 roggaláibebihtá",
          "vuodja",
          "2 vuššon mani",
          "150 g vuššon rekerat",
          "majonesa",
          "sitrovnnat",
          "dilla"
        ],
        "steps": [
          "Voiddas roggaláibbi vuojaiguin.",
          "Čuohpa maniid láhkkiide ja bija láibbi ala.",
          "Juoge vuššon rekeriid ja veahá majonesa ala.",
          "Čiŋat dillaiguin ja sitrovnnain."
        ]
      },
      "variants": [
        "Silli, roastbiff remuládain ja leverpostei leat eará dábálaš molssaeavttut."
      ],
      "serving": [
        "Guossut gaskabeaivemállisin niibbiin ja gáffaliin."
      ],
      "commonMistakes": [
        "Ale divtte njuoska aldebiepmu guhkit leat láibbi alde."
      ]
    }
  },
  "lohikeitto": {
    "summary": "Suoma luossamális mas leat buđehat, dilla ja dávjá lákca.",
    "body": {
      "overview": "Buđehat ja ruotnasat vuššojuvvojit liemis ovdal go luossa lasihuvvo loahpas.",
      "history": "Lohikeitto lea suopmelaš guollemális, mas leat sihke lákcain ráhkaduvvon ja čielga báikkálaš molssaeavttut.",
      "flavor": "Geahppis, buorre ja dilla addá varas mágu.",
      "technique": "Vuošša luosa hiljit, ale guhkit go dárbbašat.",
      "essentials": [
        "500 g luossafiletta mas eai leat dávttit",
        "500 g buđehat",
        "1 purrelávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 35 minuhta",
        "ingredients": [
          "500 g luossafiletta mas eai leat dávttit",
          "500 g buđehat",
          "1 purrelávki",
          "2 rušppi",
          "800 ml guolleliema",
          "200 ml lákca",
          "dilla",
          "vuodja"
        ],
        "steps": [
          "Báste purrelávkki veahá vuojas.",
          "Lasit guolleliema, buđehat ja rušppiid, ja vuošša dassážii go leat dipmat.",
          "Lasit lávcca ja luosa bihtáid, vuošša hiljit dassážii go guolli lea ollásit vuššon.",
          "Geahččal mágu ja lasit dilla."
        ]
      },
      "variants": [
        "Kainuus lea molssaeaktu mas ii leat lákca."
      ],
      "serving": [
        "Guossut roggaláibbiin."
      ],
      "commonMistakes": [
        "Ale vuošša luosa nu guhkit ahte dat goiká."
      ]
    }
  },
  "plokkfiskur": {
    "summary": "Islánddalaš guolleborramuš mas leat vuššon vilges guolli, buđehat ja čuvges sovsa.",
    "body": {
      "overview": "Guollebihtát ja buđehat seaguhuvvojit suohkat sovsii mas lea lávki.",
      "history": "Plokkfiskur lea islánddalaš árbevirolaš árgabiebmu, masa sáhttá geavahit maiddái guolebázahusaid.",
      "flavor": "Geahppis máhcu, dipma ja galggašuvvon borramuš.",
      "technique": "Seagut guoli várrogasat sovsii vai guollebihtát bisuhuvvojit.",
      "essentials": [
        "500 g dorski dahje hyse",
        "500 g buđehat",
        "1 lávki"
      ],
      "recipe": {
        "label": "Ruovttus ráhkaduvvon molssaeaktu",
        "yield": "Sullii 4 oasi",
        "time": "Sullii 40 minuhta",
        "ingredients": [
          "500 g dorski dahje hyse",
          "500 g buđehat",
          "1 lávki",
          "40 g vuodja",
          "40 g jáffut",
          "400 ml mielki",
          "sálti ja pehper"
        ],
        "steps": [
          "Vuošša buđehiid dipmán ja guoli dassážii go dat lea ollásit vuššon.",
          "Báste lávkki vuojas ja seagut jáfuid mielde.",
          "Lasit mielkki dađistaga ja vuošša sovssa hiljit.",
          "Seagut buđetbihtáid ja guollebihtáid sovsii, ligge ollásit ja geahččal mágu."
        ]
      },
      "variants": [
        "Muhtun molssaeavttut bassejuvvojit ommanis vuostáin alde."
      ],
      "serving": [
        "Guossut islánddalaš roggaláibbiin dahje eará sevdnjes láibbiin."
      ],
      "commonMistakes": [
        "Ale seagut nu garrasit ahte guolli mollonojuvvo ollásit."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
