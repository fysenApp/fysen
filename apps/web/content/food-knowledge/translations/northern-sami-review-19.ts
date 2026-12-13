import type { FoodKnowledgeArticle } from "../types.ts";
type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted review drafts only, not approved translations. Sources: corresponding individual articles.
// All list entries retained; Norwegian specialized ingredient names retained where uncertain.
// Added explicit refrigeration for raw meat marinades and a 74°C poultry check in biryani; confirm with source maintainers.
// Review all vocabulary, grammar, culinary meaning and safety instructions before activation.
// Terminology reference: https://www.matprat.no/oppdelingsguiden/norsk---samisk-ordliste-med-stykningsdeler-for-reinsdyr/
export const northernSamiArticleReview19 = {
  "birria": {
    "summary": "Jalisco borramuš guhkit vuššon, chiliin marinerejuvvon biergguin ja nana liemiin, guossuhuvvo ruitoborramuššan dahje tacosin.",
    "body": {
      "overview": "Birria ráhkaduvvo hiljit. Sovsa dahje liemi ráhkaduvvo goikaduvvon chiliin, máisttaiguin ja bierggu gelatiinain. Ođđa quesabirria lea okta guossuhanvuohki, ii olles borramuša definerehus.",
      "history": "Birria čatnasa erenoamážit Jalisco guvlui; árbevirolaččat geavahuvvui dávjá gáiccabiergu, muhto gusabiergu ja eará biergošlájat leat maiddái dábálaččat. Guossuhuvvo feasttain ja restoráŋŋain ja gáhtabiebmun.",
      "flavor": "Nana, liegga ja chilimáhcu suvrra ja goikaduvvon šattuid máhcuin; guhkit vuššon biergu ja liemi addet umami.",
      "technique": "Báistte goikaduvvon chiliid oanehaččat ja njuoskat daid ovdal marináda ráhkadeami. Vuošša bierggu hiljit dassážii go sáhttá juhkkojuvvot; váldde liige buoiddi liemis eret ja heivet mágu.",
      "essentials": [
        "Biergu mii heive guhkes vuššamii, omd. bog, høyrygg dahje gáiccabiergu.",
        "Goikaduvvon Meksiko chilit, nugo guajillo ja ancho.",
        "Máisttat, eddik ja hádját ávdnasat marinádas.",
        "Consomé dahje vuššanliemi bierggu lusa."
      ],
      "recipe": {
        "label": "Birria mielde ráhkaduvvon gusabiergoruitu",
        "yield": "6 oasi",
        "time": "Sullii 4 diimmu",
        "ingredients": [
          "1,5 kg høyrygg dahje bog",
          "4 guajillo-chili",
          "2 ancho-chili",
          "3 vilgeslávkbana",
          "1 lávki",
          "2 ss eddik",
          "1 ts spisskummen",
          "1/2 ts kanel",
          "1 ts oregano",
          "1 l gusabiergoliemi",
          "lime, lávki ja koriander"
        ],
        "steps": [
          "Báistte goikaduvvon chiliid oanehaččat, váldde siepmanaid eret ja njuoskat liegga čázis.",
          "Molle chiliid vilgeslávkkiin, lávkkiin, eddihiin ja máisttaiguin njuovžilis marinádan.",
          "Báistte bierggu ruškadin, gokča marinádain ja liemiin ja vuošša hui hiljit dassážii go biergu juhkkojuvvo álkit.",
          "Váldde bierggu eret, silte dahje heivet liema ja váldde liige buoiddi eret mágu mielde.",
          "Juoge bierggu suorggiide ja guossut liemis dahje liegga tortilláin lávkkiin, korianderin ja limein."
        ]
      },
      "variants": [
        "Árbevirolaš gáiccabiergomállet.",
        "Gusabirria lea hui dábálaš ođđa guossuhanvuogiin.",
        "Quesabirria-tacos vuostáin, basson liema buoiddis.",
        "Birria mállisin dahje ruitoborramuššan consomé-liemiin."
      ],
      "serving": [
        "Lime, čuhppojuvvon lávki ja koriander addet varas mágu.",
        "Consomé sáhttá guossuhuvvot sierra gohpus tacos lusa."
      ],
      "commonMistakes": [
        "Menddo oanehis vuššanáigi dagaha garra bierggu.",
        "Goikaduvvon chiliid buollin dagaha goarvi sovssa.",
        "Menddo olu buoidi liemis, unnán suvrra ja máisttat."
      ]
    }
  },
  "biryani": {
    "summary": "Hádját Mátta-Asia riisaborramuš basmatiriissain, máisttalaš deavddain, urtaiguin ja dávjá biergguin dahje ruotnasiiguin, geardálagaid vuššon bávkkanusain.",
    "body": {
      "overview": "Biryani lea viiddis borramušjoavku stuorra guovllulaš erohusaiguin. Máŋga málle vuođđuduvvo muhtun muddui vuššon basmatiriisii, nana máisttalaš deavddai ja loahpalaš dum-vuššamii, mas ruitu giddejuvvo vai riisa ja deavdda ožžot nubbi nuppi mágu.",
      "history": "Biryanis lea máŋggabealat historjá Mátta-Asia ja Persia váikkuhusaiguin. Hyderabad, Lucknow, Kolkata ja eará sajit leat ovdánahttán sierra málle; okta ráhkadanvuohki ii ovddas buot málle.",
      "flavor": "Hádját ja máŋggalágan máhcu, ii dušše garra: kardemumma, kanel, urtat, basson lávki ja safrána addet mágu.",
      "technique": "Vuošša riissa muhtun muddui ovdal gearddagiiguin bidjama, vai ii šatta mollasin. Gitta ruitu ja vuollegis liegga diktet bávkkanusa vuoššat riissa gárvásin garrasit seaguheami haga.",
      "essentials": [
        "Guhkes gordne basmatiriisa, bassojuvvon ja dávjá njuoskaduvvon.",
        "Máisttalaš biergo-, guolle- dahje ruotnasadeavdda.",
        "Basson lávki, urtat ja olles máisttat.",
        "Gearddagat ja hiljit dum-vuššan gitta gokčasa vuolde."
      ],
      "recipe": {
        "label": "Vuoncábiryani ruovttus",
        "yield": "4–5 oasi",
        "time": "Sullii 90 min",
        "ingredients": [
          "350 g basmatiriisa",
          "600 g kyllinglår bihtáin",
          "150 g jogurta",
          "2 stuorra lávkki seakka láhkiin",
          "4 vilgeslávkbana",
          "30 g ingefær",
          "1 ts spisskummen",
          "1 ts koriander",
          "1 ts garam masala",
          "1 kanelastávra ja 4 kardemommekapsler",
          "mynte ja koriander",
          "safrán čáhci, jus háliidat"
        ],
        "steps": [
          "Basa riissa bures ja njuoskat 20–30 minuhta.",
          "Marinere vuoncábierggu jogurttain, ingefærin, vilgeslávkkiin, máisttaiguin ja sálttiin galmmihanskábes.",
          "Báistte lávkkiid fiskesruškadin ja váldde muhtun oasi eret lasáhussan ovdal vuoncábierggu bassima báhcán lávkkiiguin.",
          "Vuošša riissa sáltejuvvon čázis sullii 70 proseantta gárvásin ja njorre čázi eret.",
          "Bija riissa, vuoncábierggu, urtaid ja basson lávkkiid geardálagaid, gidde ruito ja vuošša bávkkanusain hui vuollegis lieggas 20–25 minuhta; dárkkis ahte vuoncábiergu lea ollásit gárvvis, unnimusat 74 °C, ja divtte vuoigŋat."
        ]
      },
      "variants": [
        "Hyderabadi: nana hádját máhcu ja dum-vuššan.",
        "Lucknowi/Awadhi: geahppaset máisttat ja dárkilis gearddagat.",
        "Kolkata: dávjá geahppaseabbo ja buđehat leat máŋgga málles.",
        "Bierguhis biryani ruotnasiiguin, paneerain dahje bønneriiguin."
      ],
      "serving": [
        "Guossut dávjá raitain, saláhtain dahje suvrra lasáhusain.",
        "Luovvat riissa várrogasat guossuheamis vai guhkes gordnet ja gearddagat bissu."
      ],
      "commonMistakes": [
        "Ale vuošša riissa ollásit ovdal dum-vuššama.",
        "Menddo njuoska deavdda dagaha mollasaš vuođu.",
        "Ale seagut garrasit maŋŋá vuššama vai riisagordnet eai mana rikki."
      ]
    }
  },
  "cochinita-pibil": {
    "summary": "Yucatán borramuš svinabiergguin mii marinerejuvvo achiotein ja sitrusain, árbevirolaččat guhkit vuššon gitta gohčosis ja hui dipma.",
    "body": {
      "overview": "Cochinita pibil oažžu rukses ivnni achiote annattos ja varas mágu suvrra sitrusas. Biergu vuššojuvvo guhkit njuoska birrasis dassážii go sáhttá juhkkojuvvot, ja suvrra rukses lávki ja garra chili addet eará mágu.",
      "history": "Borramuš čatnasa Yucatán guvlui ja pibil-vuohkái mas biebmu vuššojuvvo gohčosis eatnanommanis. Ođđa ruovttu- ja restoráŋŋamállet geavahit dávjá dábálaš ommana, muhto doalahit achiote, sitrus ja guhkes vuššama.",
      "flavor": "Achiote, sitrus, vilgeslávki ja máisttat nana svinabiergguin, suvrra rukses lávkkiin.",
      "technique": "Divtte marináda vaikkuhit, vuošša bierggu gitta gohčosis dahje gokčasa vuolde iežas liemis. Alla liegga loahpas sáhttá addit ruškes ravddaid.",
      "essentials": [
        "Svinebog dahje svinenakke doarvái buoiddiin ja čatnanávnnasiin.",
        "Achiotepasta dahje annatto-vuođđosaš recado rojo.",
        "Suvrra sitrus ja vilgeslávki.",
        "Suvrra rukses lávki ja garra chili lasáhussan."
      ],
      "recipe": {
        "label": "Cochinita pibil ommanis",
        "yield": "6 oasi",
        "time": "Sullii 4 diimmu + marineren",
        "ingredients": [
          "1,5 kg svinebog",
          "100 g achiotepasta",
          "1,5 dl appelsiinasáhppi",
          "0,75 dl limesáhppi",
          "4 vilgeslávkbana",
          "1 ts oregano",
          "1/2 ts spisskummen",
          "2 rukses lávkki",
          "1 dl eddik",
          "maisatortillat",
          "habanero mágu mielde"
        ],
        "steps": [
          "Seagut achiote, sitrus, vilgeslávkki ja máisttaid ja ruvvet marináda svinabierggu ala.",
          "Marinere galmmihanskábes unnimusat njeallje diimmu, vejolaččat ija badjel.",
          "Bija bierggu gitta ruitui dahje gokča báhkinbáhpáriin ja foliin ja báistte hiljit dassážii go biergu juhkkojuvvo álkit.",
          "Čuohpa rukses lávkkiid seakkasin ja bija daid oanehaččat eddihkii, limei, sálttiin ja vejolaččat habaneroi.",
          "Juoge bierggu suorggiide bassinliemis ja guossut liegga maisatortilláin suvrra lávkkiin."
        ]
      },
      "variants": [
        "Árbevirolaš pibil eatnanommanis.",
        "Ruovttumálle gitta ruitos dahje ommanis.",
        "Tacos, tortas ja láhtemállet seamma biergguin."
      ],
      "serving": [
        "Suvrra rukses lávki addá suvrra mágu nana biergui.",
        "Maisatortillat ja garra salsa heivejit lusa."
      ],
      "commonMistakes": [
        "Menddo seakka buoidihis biergu goiká guhkes bassimis.",
        "Menddo unnán suvrra marinádas.",
        "Ale njorre bassinliema eret; seagut dan fas biergguin."
      ]
    }
  },
  "dal-makhani": {
    "summary": "Dipma Punjab dal olles čáhppes uradbønneriiguin ja rukses kidneybønneriiguin. Bønnerat vuššojuvvojit hiljit tomáhtaiguin ja máisttaiguin; loahpas lasihuvvojit vuodja ja lákca.",
    "body": {
      "overview": "Dal makhani lea nana bønneruitu. Olles uradbønnerat addet sevdnjes ivnni ja dipma hámi go vuššojuvvojit dipmán; rukses bønnerat leat veahá nanaseappot.",
      "history": "Dal makhani gullá Davvi-India Punjab biebmokultuvrii. Borramuš ráhkaduvvo sihke ruovttus ja restoráŋŋain, gos nana vuodja- ja lákcamálle lea dábálaš.",
      "flavor": "Uradbønneriin lea eatnanmáhcu, tomáhtain suvrra máhcu, ja vuodja ja lákca geahppudit chili ja ingefær garrudaga. Muhtun restoráŋŋamállet leat veahá suovvamáhcuin.",
      "technique": "Vuošša njuoskaduvvon uradbønneriid ollásit dipmán ovdal go seagut tomáhta- ja máisttavuođuin. Molle muhtun bønneriid ruito ravdda vuostá ja vuošša hiljit dassážii go seaguhus suohku.",
      "essentials": [
        "Olles čáhppes uradbønnerat (sabut urad dal).",
        "Rukses kidneybønnerat (rajma).",
        "Tomáhta, ingefær, spisskummen ja chili.",
        "Vuodja ja lákca addet nana mágu."
      ],
      "recipe": {
        "label": "Dal makhani urad ja rajma bønneriiguin",
        "yield": "4 oasi",
        "time": "Sullii 1 diibmu 30 min + njuoskadeapmi",
        "ingredients": [
          "160 g olles čáhppes uradbønnerat, njuoskaduvvon ija badjel",
          "120 g vuššon rukses kidneybønnerat boahkus, čázi haga",
          "1 unna lávki, smávvát čuhppojuvvon",
          "2 vilgeslávkbana ja 2 cm ingefær, smávvát riibbojuvvon",
          "250 g passerte tomáhtat",
          "1 ts spisskummensiepmana, ½ ts chilipulvar ja ½ ts garam masala",
          "2 ss vuodja, ½ dl lákca ja sálti"
        ],
        "steps": [
          "Basa uradbønneriid ja vuošša ođđa čázis dassážii go leat ollásit dipmat. Vurke veahá vuššančázi.",
          "Ligge vuoja ruitos. Báistte spisskummen oanehaččat, báistte lávkki dipmán ja lasit vilgeslávkki ja ingefær.",
          "Seagut tomáhtaid ja chili mielde. Vuošša suohkat vuođđun.",
          "Lasit uradbønneriid, kidneybønneriid ja veahá vuššančázi. Molle muhtun bønneriid ja vuošša hiljit 20–30 minuhta. Seagut muhtumin.",
          "Seagut garam masala ja lávcca mielde loahpas ja geahččal mágu sálttiin."
        ]
      },
      "variants": [
        "Ruovttumállet unnán lávccain.",
        "Nana restoráŋŋamállet eambbo vuodjain dahje geahppes suovvamáhcuin."
      ],
      "serving": [
        "Guossut lieggasin naanain, rotiin dahje riissain.",
        "Veahá lákca dahje varas koriander sáhttá lasihuvvot ala."
      ],
      "commonMistakes": [
        "Ale lasit uradbønneriid ovdal go leat ollásit vuššon.",
        "Ale lasit nu olu čázi ahte ruitoborramuš šaddá golggin."
      ]
    }
  },
  "pozole": {
    "summary": "Meksiko mális dahje ruitoborramuš nixtamalerejuvvon maisain (hominy), biergguin dahje eará ávdnasiiguin ja olu varas lasáhusaiguin.",
    "body": {
      "overview": "Pozoles lea maisa nu dehálaš go liemi. Stuorra hominy-gordnet addet čielga maisamágu ja nana hámi; liegga ruitoborramuš guossuhuvvo kálain, reddikiin, lávkkiin, limein, chiliin ja oreganoin.",
      "history": "Pozoles leat dološ ruohttasat Kolumbusa ovdaláiggi maisaárbevieruin, ja dat gávdno máŋgga Meksiko guovllu málle mielde. Rukses, ruoná ja vilges pozole čájehit erohusaid chiliin, urtain ja ráhkadanvuogiin.",
      "flavor": "Nana liegga liemi čielga maisamáhcuin, varas suvrra ja ruotnasiid garra hámiin guossuheamis.",
      "technique": "Vuošša hominy dipmán almmá rikki manama haga, ja vuošša bierggu hiljit vai liemi bissá čielggasin. Lasáhusat biddjojuvvojit beavddis, eai ruitui vuššamii.",
      "essentials": [
        "Hominy dahje pozolemaisa.",
        "Liemi ja dávjá svinabiergu dahje vuoncábiergu.",
        "Chili- dahje urtavuođđu guovllulaš málle mielde.",
        "Olu varas lasáhusat: kála, reddik, lávki, lime ja oregano."
      ],
      "recipe": {
        "label": "Pozole rojo mielde ráhkaduvvon ruitoborramuš",
        "yield": "6 oasi",
        "time": "Sullii 2,5 diimmu",
        "ingredients": [
          "1,2 kg svinebog stuorra bihtáin",
          "2 stuorra boahkku hominy, bassojuvvon",
          "4 guajillo-chili",
          "2 ancho-chili",
          "1 lávki",
          "4 vilgeslávkbana",
          "2 l čáhci dahje liemi",
          "oregano",
          "kála ja reddik",
          "lime ja tostadas guossuhepmái"
        ],
        "steps": [
          "Vuošša svinabierggu, bealle lávkki ja vilgeslávkki hiljit liemis dassážii go biergu lea dipma.",
          "Báistte chiliid ja njuoskat daid, molle veahá liemiin njuovžilis sovssan.",
          "Silte chilisovssa ruitui ja lasit hominy.",
          "Vuošša hiljit dassážii go maisa lea dipma ja liemis lea nana máhcu; juoge dahje čuohpa bierggu.",
          "Guossut sierra lihtiiguin mas leat seakkát čuhppojuvvon kála, reddik, lávki, oregano, lime ja garas tostadas."
        ]
      },
      "variants": [
        "Pozole blanco almmá čielga chili- dahje urtaivnni haga.",
        "Pozole rojo goikaduvvon rukses chiliin.",
        "Pozole verde ruoná chiliin, urtain ja guovllulaš ávdnasiiguin."
      ],
      "serving": [
        "Juohke guossi vállje garrudaga, suvrra ja garra lasáhusaid iežas mágu mielde.",
        "Tostadas dahje eará garas maisabuvttat addet eará hámi."
      ],
      "commonMistakes": [
        "Dábálaš maisa hominy sadjái rievdada borramuša.",
        "Lasáhusaid vuššan ruitos jávkada varas mágu.",
        "Menddo garra vuššan goikada bierggu ja dahká liema eahpečielggasin."
      ]
    }
  },
  "shawarma": {
    "summary": "Máisttalaš biergu ceaggut jorgaleaddji spiddas, čuhppojuvvon seakka bihtáide ja guossuhuvvon láibbiin, sovssain, saláhtain ja suvrra ruotnasiiguin.",
    "body": {
      "overview": "Shawarmas leat dehálaččat marineren ja bassinviidodat. Ceaggut spiddas olggobealli bassojuvvo ruškadin ja siskkobealli bissu njálggisin; seakka láhkit čuhppojuvvojit eret dađistaga go leat gárvvisat.",
      "history": "Ceaggut jorgaleaddji biergospidde ovdánii osmanalaš guovllus ja oaččui iešguđetlágan báikkálaš hámiid, earret eará shawarma, döner ja maŋŋelis gyro. Shawarma lea erenoamážit viidát leavvan Levantta ja arábalaš biebmokultuvrrain.",
      "flavor": "Hádját máisttat, basson ja njálggis, dávjá vilgeslávkesovssain, tahiniin, suvrra ruotnasiiguin ja varas ruotnasiiguin.",
      "technique": "Ruovttus marinere seakka bierggu, báistte alla lieggas smávva vuoruin ja ligge jođánit ommanis dahje bánnus, vai biergu ii vuššo iežas liemis.",
      "essentials": [
        "Vuoncá-, lábbá- dahje gusabiergu, seakka láhkiin dahje geardálagaid.",
        "Marináda hádját máisttaiguin, suvrra ja eará ávdnasiiguin.",
        "Duolba láibi dahje pita.",
        "Sovsa ja suvrra lasáhusat nugo toum, tahini ja suvrra ruotnasat."
      ],
      "recipe": {
        "label": "Vuoncáshawarma bánnus",
        "yield": "4 oasi",
        "time": "Sullii 45 min + marineren",
        "ingredients": [
          "700 g kyllinglår seakka guhkes bihtáin",
          "2 ss jogurta",
          "2 ss sitrovnnasáhppi",
          "2 ss oliivaolju",
          "3 vilgeslávkbana",
          "1 ts spisskummen",
          "1 ts paprika",
          "1/2 ts gurkemeie",
          "1/2 ts kanel dahje allehånde",
          "pita, saláhta ja suvrra ruotnasat (pickles)",
          "toum dahje tahinisovsa"
        ],
        "steps": [
          "Seagut vuoncábierggu jogurttain, sitrovnnain, oljjuin, vilgeslávkkiin ja máisttaiguin ja marinere galmmihanskábes unnimusat ovtta diimmu.",
          "Váldde liige marináda eret vai biergu sáhttá bassot ruškadin.",
          "Báistte hui liegga bánnus smávva vuoruin dassážii go bierggus leat sevdnjes ravddat ja lea ollásit basson.",
          "Divtte bierggu vuoigŋat oanehaččat ja čuohpa vejolaččat seakkáseabbon ovdal loahpalaš oanehis bassima.",
          "Guossut liegga láibbis sovssain, saláhtain ja suvrra ruotnasiiguin."
        ]
      },
      "variants": [
        "Vuoncáshawarma vilgeslávkesovssain toum.",
        "Lábbá- dahje gusashawarma tahinisovssain.",
        "Láhtemálle riissain, saláhtain ja láibbiin sierra."
      ],
      "serving": [
        "Láibi ja biergu galget guossuhuvvot lieggasin, suvrra ruotnasat ja saláhta varasin ja galbmasin.",
        "Suvrra ja vilgeslávkesovsa leat dehálaččat nana bierggu lusa."
      ],
      "commonMistakes": [
        "Menddo olu biergu bánnus dagaha ahte dat vuššo, ii basso ruškadin.",
        "Menddo suohkat sovsa ja unnán suvrra lasáhusat.",
        "Buoidihis biergu ja menddo guhkes bassináigi."
      ]
    }
  },
  "tacos-al-pastor": {
    "summary": "Gaska-Meksiko tacos marinerejuvvon svinabiergguin mii bassojuvvo ceaggut spiddas, čuhppojuvvo seakkasin ja guossuhuvvo maisatortilláin lávkkiin ja korianderin.",
    "body": {
      "overview": "Al pastor ovttastahttá Meksiko chili- ja maisaárbevieruid ceaggut spiddein mii bođii Nuorta-Gaskameara sisafárrema bokte. Bierggus šaddet sevdnjes karamellerejuvvon ravddat ja njálggis siskkobealli.",
      "history": "Borramuš ovdánii Meksikos 1900-logus báikkálaš taco-árbevieruid ja ceaggut spidde bassima gaskkas, mii sulastahttá shawarma. Dat čatnasa erenoamážit Mexico City ja riikka guovddáš guovlluide.",
      "flavor": "Basson njálggis svinabiergu goikaduvvon chiliin, achiotein, suvrra ja máisttaiguin, varas lávkkiin, korianderin ja salsain. Ananas lea dábálaš máŋgga málles, muhto ii buot.",
      "technique": "Ruovttus sáhttá marinerejuvvon seakka svinabiergoláhkiid báistit hui alla lieggas smávva vuoruin ovdal čuohppama. Mihttu lea olu ruškes ravddat goike bierggu haga.",
      "essentials": [
        "Seakka svinabiergoláhkit.",
        "Marináda goikaduvvon chiliin, achiotein ja suvrra ávdnasiiguin.",
        "Smávva maisatortillat.",
        "Lávki, koriander, salsa ja lime varas lasáhussan."
      ],
      "recipe": {
        "label": "Al pastor mielde ráhkaduvvon tacos bánnus",
        "yield": "12 tacos",
        "time": "Sullii 45 min + marineren",
        "ingredients": [
          "700 g svinenakke seakka láhkiin",
          "2 ss achiotepasta",
          "2 goikaduvvon guajillo-chili, njuoskaduvvon",
          "2 ss eddik",
          "1 dl appelsiinasáhppi",
          "2 vilgeslávkbana",
          "1 ts oregano",
          "12 smávva maisatortillat",
          "lávki ja koriander",
          "lime, salsa ja ananas háliidusa mielde"
        ],
        "steps": [
          "Molle achiote, chili, eddihka, appelsiina, vilgeslávkki ja máisttaid njuovžilis marinádan.",
          "Marinere svinabierggu galmmihanskábes unnimusat guokte diimmu, vejolaččat ija badjel.",
          "Báistte bierggu hui liegga bánnus smávva vuoruin vai ravddat šaddet ruškadin ja biergu lea gárvvis.",
          "Divtte bierggu vuoigŋat oanehaččat ja čuohpa smávva bihtáide; báistte vejolaččat vel oanehaččat.",
          "Ligge tortilláid ja deavdde biergguin, lávkkiin, korianderin, salsain, limein ja vejolaččat ananasain."
        ]
      },
      "variants": [
        "Trompo-spiddas basson taquería-málle.",
        "Ruovttumálle bánnus dahje grillis basson.",
        "Muhtun sajiin guossuhuvvo ananas trompo alde, eará sajiin ii."
      ],
      "serving": [
        "Guossut smávva tacosin, dávjá máŋga juohke olbmui.",
        "Salsa ja lime galget addit čielga suvrra mágu buoiddis biergui."
      ],
      "commonMistakes": [
        "Menddo assás biergobihtát almmá karamellerejuvvon ravddaid haga.",
        "Menddo njálggis marináda buollá ovdal bierggu gárváneami.",
        "Galbma goike tortillat mannet rikki deavdda birra."
      ]
    }
  },
  "tandoori": {
    "summary": "Davvi-India ráhkadanvuohki mas marinerejuvvon biergu dahje eará ávdnasat bassojuvvojit alla lieggas tandoor-ommanis.",
    "body": {
      "overview": "Tandoori lea vuosttažettiin ráhkadanvuohki. Ávdnasat marinerejuvvojit dávjá jogurttain, suvrra ávdnasiiguin ja máisttaiguin ovdal alla liegga tandoor-ommanis, mii addá jođánis bassima, ruškes ravddaid ja njálggis siskkobeali.",
      "history": "Tandoor-ommaniin leat guhkes árbevierut Mátta- ja Gaska-Asias. Tandoori chicken čatnasa Davvi-India ja Punjab restoráŋŋabiebmui ja šattai dovddus oassin India ođđa biebmokultuvrras 1900-logus.",
      "flavor": "Suvrra jogurta, hádját máisttat, suovva ja sevdnjes ravddat addet nana mágu, mii ii dárbbaš leat hui garra. Sitrovdna, lávki ja chutney addet varas mágu.",
      "technique": "Divtte marináda vaikkuhit, muhto ávdnasa olggobealli ii galgga leat menddo njuoskan ovdal alla liegga. Ruovttus geavat hui liegga ommana dahje grilla, ja bija ávdnasiid nu ahte eai leat gitta guhtet guimmiid.",
      "essentials": [
        "Jogurta máisttaiguin mii veahkeha bierggu dipmot.",
        "Ingefær, vilgeslávki ja máisttat nugo spisskummen, koriander ja garam masala.",
        "Suvrra máhcu sitrovnnas dahje limes.",
        "Alla njuolga liegga mii addá ruškes ravddaid almmá siskkobeali goikadeami haga."
      ],
      "recipe": {
        "label": "Tandoori mielde ráhkaduvvon vuoncábiergu ruovttus",
        "yield": "4 oasi",
        "time": "45 min + marineren",
        "ingredients": [
          "700 g kyllinglår dávtti haga",
          "150 g jogurta mágu haga",
          "2 ss sitrovnnasáhppi",
          "3 vilgeslávkbana, riibbojuvvon",
          "20 g ingefær, riibbojuvvon",
          "1 ts spisskummen",
          "1 ts mollejuvvon koriander",
          "1 ts garam masala",
          "1 ts paprika dahje kashmiri chili",
          "sálti",
          "1 ss olju mágu haga"
        ],
        "steps": [
          "Seagut jogurtta, sitrovnna, ingefær, vilgeslávkki, máisttaid ja sáltti.",
          "Seagut vuoncábierggu marinádain ja divtte leat galmmihanskábes unnimusat 2 diimmu, vejolaččat ija badjel.",
          "Ligge ommana nu alla lieggas go vejolaš ommana ja neavvuid gierdama mielde, vejolaččat grillain dahje liegga báhkinkivváin/stállepláhtain.",
          "Bija vuoncábierggu ruvttii dahje pláhtii nu ahte bihtát eai leat gitta guhtet guimmiid ja báistte dassážii go leat sevdnjes ravddat ja biergu lea ollásit basson.",
          "Divtte bierggu vuoigŋat oanehaččat ja guossut sitrovnnain, lávkkiin, korianderin ja chutneyin."
        ]
      },
      "variants": [
        "Tandoori chicken: árbevirolaš restoráŋŋamálle vuoncábiergguin.",
        "Paneer tikka: paneer ja ruotnasat sullasaš marinádain ja alla lieggas.",
        "Fish tikka: nana guolli, oaneheappot marinerejuvvon ja jođánit basson.",
        "Tandoori ruotnasat: blomkål, guopparat dahje paprika heivejit."
      ],
      "serving": [
        "Guossut naanain dahje riissain, varas lávkkiin, sitrovnnain ja ruoná chutneyin.",
        "Tandoori sáhttá leat váldoborramuš dahje oassi stuorát málli."
      ],
      "commonMistakes": [
        "Menddo vuollegis liegga dagaha ahte ávdnasat vuššojuvvojit marinádas eaige basso.",
        "Menddo olu njuoska marináda olggobealde.",
        "Buoidihis biergu ja menddo guhkes bassináigi."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
