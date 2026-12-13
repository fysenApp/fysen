import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Northern Sami working drafts from the corresponding Norwegian articles; condensed prose.
// NOT approved translations. Qualified native review required, especially ingredient identities, grammar, cooking and food safety.
// Loanwords and technical vocabulary are provisional. Do not import into runtime until approved.
// Reference for further review: https://giellatekno.uit.no/dicts/smedicts.nob.html
export const northernSamiArticleReview7 = {
  "ramen": {
    "summary": "Japána nudelamális mas leat liemi, tare, nudelat, hádját olju ja lasáhusat.",
    "body": {
      "overview": "Ramen lea máŋgga nudelamáli oktasaš namma, ii okta ráhkadanvuohki. Liemi, sálttis ja umamimáhcu tare, njuovžilis nudelat ja hádját olju galget heivet oktii.",
      "history": "Ramen ovdánii Japánis Kiinna nisojáffonudeliid váikkuhusain. 1900-logus šadde máŋga báikkálaš málle, nugo shoyu, shio, tonkotsu ja miso.",
      "flavor": "Máhcu sáhttá leat geahppis ja sálttis, fermenterejuvvon dahje hui nana. Umami ja liegga máli, nudeliid ja lasáhusaid iešguđetlágan hámiid gaskasaš erohusat leat dehálaččat.",
      "technique": "Ráhkat liema, tare ja hádját oljju sierra ja heivet daid lihtis. Vuošša nudeliid easka ovdal guossuheami; ale divtte daid leat liemis guhkit ovdal borrama.",
      "essentials": [
        "Vuoncá-, svina-, mearrabiebmo-, guoppar- dahje ruotnasaliemi.",
        "Tare – nana máisttavuođđu sojasovssas, misos dahje sáltis.",
        "Alkálaš nisojáffonudelat.",
        "Hádját olju, manit, giđđalávki, nori, guopparat dahje biergu."
      ],
      "recipe": {
        "label": "Shoyu málle ruovttus",
        "yield": "4 oasi",
        "time": "Sullii 60 min",
        "ingredients": [
          "1,5 l vuoncá- dahje ruotnasaliemi",
          "30 g ingefær láhkiin",
          "4 vilgeslávkbana, veahá mollon",
          "150 g shiitake dahje eará guopparat",
          "5 ss sojasovsa",
          "1 ss riisaeddik",
          "1 ts sesamaolju",
          "400 g ramen- dahje nisojáffonudelat",
          "4 mani, jus háliidat",
          "giđđalávki, nori ja eará lasáhusat"
        ],
        "steps": [
          "Divtte liema, ingefær, vilgeslávkki ja guoppariid vuoššat hiljit 25–30 minuhta.",
          "Seagut sojasovssa, riisaeddihka ja sesamaoljju ja juoge tare njeallje lihtái.",
          "Ráhkat lasáhusaid ja vuošša vejolaš maniid 6–7 minuhta ovdal jođánis galmmema.",
          "Vuošša nudeliid sierra ovdal guossuheami ja divtte čázi golgat eret.",
          "Njorre liegga liema tare ala, lasit nudeliid ja lasáhusaid ja geahččal mágu ovdal sáltti lasiheami."
        ]
      },
      "variants": [
        "Shoyu sojasovssain ja čielga liemis.",
        "Miso fermenterejuvvon máguiguin.",
        "Tonkotsu svinaliemiin.",
        "Shio sáltti vuođul."
      ],
      "serving": [
        "Guossut hui lieggasin ja bora dakkaviđe.",
        "Manit, varas giđđalávki ja nori addet iešguđetlágan hámiid."
      ],
      "commonMistakes": [
        "Nudeliid vuššan ieš liemis.",
        "Menddo olu sálti ovdal tare lasiheami.",
        "Menddo olu lasáhusat."
      ]
    }
  },
  "sushi": {
    "summary": "Japána biebmošládja eddihiin máisttaduvvon riissain, guoliin, mearriebiepmuin, ruotnasiiguin dahje eará ávdnasiiguin.",
    "body": {
      "overview": "Sushi váldoávnnas lea riisa. Nigiri, maki, chirashi ja eará mállet ráhkaduvvojit eddihiin máisttaduvvon riissas. Vuoššakeahtes guolli lea dušše okta vejolaš lasáhus.",
      "history": "Sushi lea ovdánan guoli seailluheamis fermenterejuvvon riissain. Edomae-sushi ovdánii Edos, dálá Tokyos, varas ávdnasiiguin ja jođánis guossuhemiin.",
      "flavor": "Geahppis suvrra ja njálggis riisa, sálti ja ávdnasiid iežaset máhcu. Temperatuvra ja hápmi leat dehálaččat.",
      "technique": "Basa riissa, vuošša dárkilit ja seagut eddihka várrogasat mielde. Hábme nigiri almmá garra deaddima haga.",
      "essentials": [
        "Japána oanehis siepmanaš riisa.",
        "Riisaeddik, sohkar ja sálti liegga riisii.",
        "Guolli, mearrabiebmu, manit dahje ruotnasat.",
        "Nori, wasabi ja sojasovsa."
      ],
      "recipe": {
        "label": "Álkes maki ruovttus",
        "yield": "4 rulla",
        "time": "Sullii 50 min",
        "ingredients": [
          "300 g sushiriisa",
          "3,5 dl čáhci",
          "4 ss riisaeddik",
          "2 ss sohkar",
          "1 ts sálti",
          "4 noriláhki",
          "avokado ja gurká guhkes bihtáin",
          "200 g ollásit lieggain ráhkaduvvon luossa dahje eará sihkkaris lasáhus",
          "sojasovsa ja suvrra ingefær"
        ],
        "steps": [
          "Basa riissa dassážii go čáhci lea measta čielggas, ja divtte čázi golgat eret.",
          "Vuošša riissa páhka bagadusa mielde ja divtte vuoigŋat gokčasa vuolde.",
          "Suddada sohkára ja sáltti riisaeddihkas ja seagut várrogasat liegga riisii.",
          "Juoge seakka riisagearddi nori ala, bija deavdda linnjái ja rulle gitta bambusmáhtain dahje báistinbáhpáriin.",
          "Divtte rullaid vuoigŋat moadde minuhta ja čuohpa njuoska, basilis niibbiin."
        ]
      },
      "variants": [
        "Nigiri gieđain hábmejuvvon riissain ja lasáhusain alde.",
        "Maki noris rullejuvvon riissain ja deavddain.",
        "Chirashi riisa lihtis lasáhusaiguin alde.",
        "Temaki: gieđain rullejuvvon nori, keglehápmásaš."
      ],
      "serving": [
        "Sushi lea buoremus go riisa ii leat nu galbma go galmmihanskábes.",
        "Geavat sojasovssa veahá máistun."
      ],
      "commonMistakes": [
        "Menddo njuoska riisa.",
        "Menddo olu riisa makirullas.",
        "Riissa menddo nana deaddin."
      ]
    }
  },
  "katsu": {
    "summary": "Japána jáfuin, maniiguin ja pankoin gokčojuvvon ja oljjus basson biergu, mas lea garas olggobealli ja njálggis siskkobealli.",
    "body": {
      "overview": "Biergu dahje eará ávnnas gokčojuvvo jáfuin, maniiguin ja pankoin ovdal bassima. Tonkatsu ja chicken katsu leat dovddus mállet.",
      "history": "Katsu ovdánii Japána ja oarjemáilmmi yōshoku-biebmoárbevieruid oktavuođas 1800-logu loahpas ja 1900-logu álggus.",
      "flavor": "Dipma ja njálggis siskkobealli, garas panko ja njálggis-suvrra tonkatsusovsa.",
      "technique": "Biergobihtát galget leat ovttalágan assodaga. Olju galgá leat doarvái lieggas. Ale deaddil panko menddo garrasit.",
      "essentials": [
        "Svinafilehta, kotelehtta dahje vuoncábiergu ovttalágan assodagain.",
        "Jáffut ja manit.",
        "Stuorát pankoborcagat.",
        "Tonkatsusovsa ja seakkát čuhppojuvvon kála."
      ],
      "recipe": {
        "label": "Chicken katsu ruovttus",
        "yield": "4 oasi",
        "time": "Sullii 35 min",
        "ingredients": [
          "4 smávva vuoncáfilehta",
          "sálti ja bihppor",
          "60 g nisojáffut",
          "2 mani",
          "120 g panko",
          "Olju bassimii, mas ii leat nana máhcu.",
          "seakkát čuhppojuvvon kála",
          "tonkatsusovsa dahje njálggis-suvrra ruškes sovsa"
        ],
        "steps": [
          "Deaddil vuoncábierggu várrogasat ovttalágan assodahkii ja lasit máisttaid.",
          "Jorgal jáfuin, maniiguin ja maŋimusat pankoin.",
          "Ligge oljju gaskamearálaš alla lieggas ja báistte filehtaid fiskesruškadin goappaš bealde.",
          "Dárkkis ahte vuoncábiergu lea ollásit basson ja divtte dan vuoigŋat oanehaččat ruvttis.",
          "Čuohpa láhkkiide ja guossut kálain ja sovssain."
        ]
      },
      "variants": [
        "Tonkatsu svinabiergguin.",
        "Chicken katsu vuoncábiergguin.",
        "Katsu curry Japána curryin ja riissain.",
        "Katsu sando dipma láibbis."
      ],
      "serving": [
        "Čuohpa láhkkiide ovdal guossuheami.",
        "Seakkát čuhppojuvvon kála addá varas mágu."
      ],
      "commonMistakes": [
        "Menddo galbma olju.",
        "Biergu mas lea iešguđetlágan assodat: ravddat sáhttet goikat ja siskkobealli báhcit vuššakeahttá.",
        "Gárves katsu maid bávkan dahká dipman."
      ]
    }
  },
  "pho": {
    "summary": "Vietnam nudelamális čielga hádját liemiin, riisanudeliiguin, urtaiguin ja dávjá gusa- dahje vuoncábiergguin.",
    "body": {
      "overview": "Phở váldoávnnas lea liemi. Čielga liemi ráhkaduvvo basson lávkkiin, ingefærin ja máisttaiguin.",
      "history": "Phở čatnasa Davvi-Vietnamii ja ovdánii 1900-logu álggus. Davviguovllu mállet leat dávjá unnit lasáhusaiguin, muhto máttaguovllu mállet guossuhuvvojit dávjá eambbo urtaiguin ja lasáhusaiguin.",
      "flavor": "Hádját, veahá njálggis, stjerneanis, kanel ja basson lávki. Urtat, lime ja chili lasihuvvojit mágu mielde.",
      "technique": "Vuošša liema hiljit ja váldde šávnnji eret liema alde. Báistte máisttaid ovdal liemii lasiheami ja doala nudeliid sierra guossuheami rádjai.",
      "essentials": [
        "Čielga gusa- dahje vuoncáliemi.",
        "Basson lávki ja ingefær.",
        "Stjerneanis, kanel ja eará máisttat.",
        "Duolba riisanudelat ja varas urtat."
      ],
      "recipe": {
        "label": "Álkes phở gà",
        "yield": "4 oasi",
        "time": "Sullii 75 min",
        "ingredients": [
          "1,5 l buorre vuoncáliemi",
          "400 g kyllinglår (vuoncájuolgebiergu)",
          "1 lávki, juhkkojuvvon",
          "50 g ingefær",
          "2 stjerneanis",
          "1 unna kanelstávra",
          "2 ss guollesovsa",
          "300 g duolba riisanudelat",
          "giđđalávki ja koriander",
          "lime ja chili"
        ],
        "steps": [
          "Báistte lávkki ja ingefær goike bánnus dassážii go čuohppanbealde leat sevdnjes báikkit.",
          "Divtte liema, vuoncábierggu, lávkki, ingefær ja máisttaid vuoššat hiljit dassážii go biergu lea dipma.",
          "Váldde vuoncábierggu eret, sille liema ja geahččal mágu guollesovssain.",
          "Vuošša riisanudeliid sierra ja juoge liegga lihtiide láhkkiide čuhppojuvvon vuoncábiergguin.",
          "Njorre duolli liegga liema ala ja guossut urtaiguin, limein ja chiliin."
        ]
      },
      "variants": [
        "Phở bò gusabiergguin.",
        "Phở gà vuoncábiergguin.",
        "Davviguovllu málle unnit lasáhusaiguin.",
        "Máttaguovllu málle eambbo urtaiguin ja bønnespireriiguin."
      ],
      "serving": [
        "Lasit urtaid ja lime veahá hávális.",
        "Liemi galgá leat hui lieggas."
      ],
      "commonMistakes": [
        "Liema garra vuššan.",
        "Menddo olu máisttat.",
        "Nudeliid guođđin guhkit oktii čadnon."
      ]
    }
  },
  "butter-chicken": {
    "summary": "Davvi-India vuoncábiergu suohkat tomáhta- ja vuodjasovssas, dovddus maiddái murgh makhani namain.",
    "body": {
      "overview": "Marinerejuvvon vuoncábiergu grillejuvvo dahje bassojuvvo ja lasihuvvo tomáhta-, vuodja- ja dávjá lávccasovssii. Tomáhta suvrra máhcu ja máisttat galget oidnot.",
      "history": "Borramuš čatnasa Delhi restoráŋŋaide India juohkima maŋŋá. Tandoor-ommanis basson vuoncábiergu dahje báhcán grillen biergu seaguhuvvo makhani-sovssii.",
      "flavor": "Suohkat, geahppis máisttat, tomáhta ja vuodja, dávjá kasuri methi hájain.",
      "technique": "Marinere vuoncábierggu ja báistte alla lieggas. Vuošša tomáhtasovssa suohkadin ovdal vuoja ja lávcca lasiheami.",
      "essentials": [
        "Vuoncábiergu marinerejuvvon jogurttain, ingefærin, vilgeslávkkiin ja máisttaiguin.",
        "Tomáhtasovsa mii lea vuššon suohkadin.",
        "Vuodja ja vejolaš lákca.",
        "Kasuri methi dahje eará hádját máisttat."
      ],
      "recipe": {
        "label": "Butter chicken ruovttus",
        "yield": "4 oasi",
        "time": "Sullii 75 min + marineren",
        "ingredients": [
          "700 g kyllinglår (vuoncájuolgebiergu) bihtáin",
          "150 g jogurta",
          "2 ss riibbojuvvon ingefær ja vilgeslávki",
          "1 ts garam masala",
          "1 ts mollon spisskummen",
          "1 ts chilipulvar mágu mielde",
          "500 g mollon tomáhtat",
          "50 g vuodja",
          "1 dl kremfløte (lákca)",
          "1 ts kasuri methi, jus háliidat",
          "sálti ja sitrovdna"
        ],
        "steps": [
          "Marinere vuoncábierggu jogurttain, beali ingefær- ja vilgeslávkeseaguhusain ja máisttaiguin unnimusat 30 minuhta galmmihanskábes.",
          "Báistte dahje grille vuoncábierggu alla lieggas moatti vuorus dassážii go das lea čielga ivdni.",
          "Vuošša tomáhtaid báhcán ingefærin, vilgeslávkkiin ja máisttaiguin dassážii go sovsa lea suohkat ja njuovžil.",
          "Seagut vuoja ja lávcca mielde, lasit vuoncábierggu ja vuošša sovssas ollásit gárvásin.",
          "Geahččal mágu sálttiin, sitrovnnain ja mollon kasuri methiin ovdal guossuheami."
        ]
      },
      "variants": [
        "Restoráŋŋamálle sillojuvvon njuovžilis sovssain.",
        "Unnit lávcca ja eambbo tomáhtaid.",
        "Paneer dahje tofu seamma sovssas."
      ],
      "serving": [
        "Guossut basmatiriissain, naanain dahje rotiin.",
        "Varas saláhta dahje suvrra ruotnasat heivejit sovssa lusa."
      ],
      "commonMistakes": [
        "Vuoššakeahtes vuoncábierggu vuššan njuolga sovssas ovdal bassima.",
        "Menddo olu sohkar.",
        "Menddo olu lákca mii gokčá tomáhta ja máisttaid mágu."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
