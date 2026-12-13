import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts. Native linguistic and culinary review required before display.
export const greenlandicArticleReview15 = {
  "carbonara": {
    "summary": "Romami pasta manninnik, pecorino-mik, guanciale-mik qasilitsunillu qernertunik akulik. Pastap imia atorlugu qillalasumik miseqqanngortinneqartarpoq.",
    "body": {
      "overview": "Carbonara-mi akussat ikittuinnaapput, sanariaaserli pingaaruteqarpoq. Mannik, immussuaq, guanciale-p orsua pastallu imia stivelse-lik emulsioninngortillugit kinertunngortinneqartarput, flødesovs-imik atuisoqarnani.",
      "history": "Carbonara Romamut Lazio-mullu qanimut attuumassuteqarpoq, aallaavialli oqaluttuarisaanera oqallisigineqarpoq. Ullumikkut ilisimaneqartutut sorsunnersuup kingorna siammasissumik ilisimaneqalersimavoq Romamullu immikkut attuumassuteqalerluni.",
      "flavor": "Tarajortoq, qasilitsunik umamimillu mamaqartoq, guanciale-p siatap tungusunninneranik qaqqortarissatut mamassusianik pecorino romano-llu kimittussusianik akulik.",
      "technique": "Kissassuseq nakkutigilluagassaavoq: manniit immussuarlu pasta-mut kissartumut akuliunneqassapput toqqaannartumik assut kissartumiitinnagit. Pastap imia tarajornermut, kissassutsimut emulsionimullu naleqqussaatitut atorneqartarpoq.",
      "essentials": [
        "Pasta, amerlanertigut spaghetti imaluunniit rigatoni.",
        "Manniit imaluunniit manniit sungartaannik ilallugit.",
        "Pecorino romano qasilitsullu qernertut naammattut.",
        "Guanciale orsua aatsillugu sinaavilu seqummarissunngorlugit siataq."
      ],
      "recipe": {
        "label": "Carbonara Romami sanariaaseq tunngavigalugu",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 30",
        "ingredients": [
          "400 g spaghetti imaluunniit rigatoni",
          "150 g guanciale",
          "3 manniit",
          "2 manniit sungartaat",
          "100 g pecorino romano aserorteqqissaarneqartoq",
          "qasilitsut qernertut aserortilaarneqartut",
          "taratsut pastap imianut"
        ],
        "steps": [
          "Guanciale aggoruk sakkukitsumik siarlugu orsua aatsillunilu neqi kajortinnissaata tungaanut.",
          "Manniit, manniit sungartaat, pecorino qasilitsullu naammattut aalaterullugit kinertunngortikkit.",
          "Pasta al dente-mit sukanganerulaartillugu uuguk pastallu imia naammattoq toqqorlugu.",
          "Pasta guanciale-p orsuanut akuliuguk siatsivik kissartumit peeruk sekundinilu arlalinni nillorseeqqillugu.",
          "Manninnik akussat pastallu imia annikitsoq sukkasuumik aalaterullugit akuliukkit miseqqaq qillalillunilu manissunngornissaata tungaanut manniit aserortigaasutut issittunngortinnagit."
        ]
      },
      "variants": [
        "Spaghetti carbonara – ilusaa ilisimaneqarnerpaaq.",
        "Rigatoni-p qaava angineruvoq ilualu miseqqamut guanciale-mullu inissaqarnerulluni.",
        "Manniit ilivitsut sungartaallu annertussusii igasuni assigiinngillat."
      ],
      "serving": [
        "Pecorino qasilitsullu ilallugit ingerlaannaq sassaalliutigiuk.",
        "Miseqqaq qillalassaaq imerpalasualu pasta qallerluarsinnaassavaa kinertumik kinerneqarnani."
      ],
      "commonMistakes": [
        "Manniit toqqaannartumik assut kissartumi akuliullugit.",
        "Pastap imia emulsioniliornissamut annikippallaaq.",
        "Pastap imia tarajorpallaarlugu pecorino guanciale-lu tarajortereeraluartut."
      ]
    }
  },
  "pizza-margherita": {
    "summary": "Napolimi pizza naqittagaq fermenterigaq, tomatit, mozzarella, basilikum olivenuulialu assut kissartumi sivikitsumik iffiorlugit sanaaq.",
    "body": {
      "overview": "Margherita pisariitsutut isikkoqarpoq, akussalli tamarmik pitsaassusaat malunnartarpoq. Naqittagaq nikerarsinnaassaaq, sinaa pullassimassaaq, qeqqa saattuullunilu aqitsuussaaq, tomati nutaamik mamaqassaaq immussuarlu aatsitaq naqqanik isugutappallaalersitsissanngilaq.",
      "history": "Pizza Napolimi oqaluttuarisaanikkut sivisuumik ileqquuvoq. Margherita-mik taaguuteqarnerata dronningillu tikeraarnerata oqaluttuarineqarnera assigiinngisitaavoq. Tomatit, mozzarella basilikumilu Napolimi pizza-mut nunarsuarmi ilisarnaataalersimapput.",
      "flavor": "Tomatit seernartut, mozzarella immummik mamaqartoq, basilikum nutaaq naqittagarlu siataq. Akussat namminneq mamassusaat malunnarpoq.",
      "technique": "Fermenterineq naammattumik sivisussusilik tipigissutsimik nikerarsinnaassusermillu ineriartortitsivoq. Naqittagaq assannik ilusilersoruk sinaani silaannaq attatiinnarniarlugu kissarsuutillu kissassusia sapinngisamik qaffasitsillugu sukkasuumik iffioruk.",
      "essentials": [
        "Qajuusanik naqittagaq pitsaasoq fermenterineq nakkutigineqartoq.",
        "Tomatit aserortikkat mamassuseqarluartut imerpalasortaat annikippallaanngitsorlu annertuvallaanngitsoq.",
        "Mozzarella imia kuutsitaq.",
        "Basilikum, olivenuulia kissarsuutillu kissassusia qaffasissoq."
      ],
      "recipe": {
        "label": "Margherita angerlarsimaffimmi pizzasten imaluunniit stål atorlugu",
        "yield": "4 pizza-t",
        "time": "Miss. minutsit 45 + nalunaaquttap akunneri 8–24 fermenteriineq",
        "ingredients": [
          "600 g pizzamel imaluunniit qajuusat proteinillit",
          "390 g imeq",
          "15 g taratsut",
          "2 g gær panertoq",
          "1 dåse tomatit ilivitsut pitsaasut",
          "400 g mozzarella",
          "basilikum",
          "extra virgin olivenuulia"
        ],
        "steps": [
          "Qajuusat, imeq, gær taratsullu naqillugit nikerarsinnaasumik naqittagaliarikkit piffissaliussaq naapertorlugu nillertumi imaluunniit inip kissassusiani fermenterillugit.",
          "Sisamanut agguaruk akussat aqillutillu pullassimalernissaasa tungaanut kissassusiat naleqqussarlugu.",
          "Pizzastål imaluunniit ujaqqaq kissarsuutip kissassusiata annerpaaffiani minnerpaamik minutsit 45 siumut kissaguk.",
          "Naqittagaq assannik ilusilersoruk tomatinik saattunngorlugu qallersorlugu mozzarellamillu naleqquttumik ilallugu.",
          "Sapinngisamik sukkasuumik iffioruk sinaa kajortilluarnissaata tungaanut basilikum olivenuulialu naggataatigut ilillugit."
        ]
      },
      "variants": [
        "Pizza marinara immussuaqanngitsoq tomatinik, hvidløg-imik, oreganomik uuliamillu akulik.",
        "Napolimi sanariaaseq qeqqa aqitsoq sinaalu pullassimasoq cornicione.",
        "Angerlarsimaffimmi stål-imi sanaaq imermik annikinnerusumik akulik suliarikkuminartoq."
      ],
      "serving": [
        "Sinaa suli qaavatigut seqummaritsillugu iluatigullu aqitsillugu ingerlaannaq sassaalliutigiuk.",
        "Qaavanut annertuallaamik ilisinissaq pisariaqanngilaq, Margherita-mi akussat ikitsut oqimaaqatigiinnerat pingaaruteqarpoq."
      ],
      "commonMistakes": [
        "Mozzarella isugutappallaaq qeqqa aqilillugu.",
        "Siaarsaat atorlugu sinaani silaannaq tamaat naqillugu peersillugu.",
        "Siatsivik nillerpallaaq pizza kajortinnagu panertillugu."
      ]
    }
  },
  "arancini": {
    "summary": "Siciliami riisinik ammalortuliat imaluunniit kegle-tut ilusillit uuliamut qalaartillugit siatat seqummarissumik qallillit, ragù-mik, immussuarmik imaluunniit naatitanik imallit.",
    "body": {
      "overview": "Arancini riisinik uukkanik assannik nerineqarsinnaasumik aqqusinerni nerisassanngortitsivoq. Riisit nillortinneqartarput kinertumik imalimmut ilusilersorlugit, qallerlugit uuliamullu qalaartillugit siarlugit. Ilua isugutattumillu ataatsimoortuussaaq, qaavalu panertullunilu seqummarissalluni.",
      "history": "Riisinik imalinnik uuliamut qalaartillugit siatsineq Siciliami sivisuumik ileqquuvoq, ilusaa taaguutaalu sumiiffinni assigiinngillat, ilaatigut arancini aamma arancine. Ullumikkut aqqusinerni ileqquusumik nerisassatut neriniartarfiinnilu nutaanik sanariaatsitut nassaassaapput.",
      "flavor": "Riisit sakkukitsumik mamaqartut stivelse-llit imassap tarajortup, amerlanertigut tomatinik neqimillu akullip, immussuup aatsitap qallersuutillu siatap mamassusiannik oqimaaqatigiissaaripput.",
      "technique": "Riisit ilusiat attatiinnarsinnaassavaat nipittullutik, isugutappallaarnatilli. Imai kinertullutillu nillertassapput, ammalortullu qallerneqannginnerminni siatinnagillu nillortinneqassapput.",
      "essentials": [
        "Riisit nillortitat, piumagaanni qajumik safranimillu annikitsumik uutat.",
        "Imai kinertut soorlu ragù, immussuaq, ærter imaluunniit svampit.",
        "Qajuusat imaluunniit akussat imerpalasut iffiallu aserortigaq qalliutissatut.",
        "Uuliap kissassusia aalajaatsuutillugu siatsineq qaava panertuutinniarlugu."
      ],
      "recipe": {
        "label": "Arancini mozzarella-mik tomatragù-millu akullit",
        "yield": "10–12 stk.",
        "time": "Miss. minutsit 90 + nillortitsineq",
        "ingredients": [
          "350 g risottoriisit",
          "9 dl qajoq",
          "1 safrani annikitsoq, piumagaanni",
          "40 g parmesan",
          "250 g neqimik imaluunniit linsetinik ragù kinertoq",
          "150 g mozzarella aggugaq",
          "80 g qajuusat",
          "2 manniit",
          "150 g iffiaq aserortigaq",
          "uulia mamassuseqanngitsoq frituremut"
        ],
        "steps": [
          "Riisit qajumi aqillutillu panernerulernissaasa tungaanut uukkit parmesan akuliullugu brettimilu nillorteqqissaarlugit.",
          "Ragù kinillunilu nillertuunissaa mozzarellallu imia kuutsilluarsimanissaa qulakkeeruk.",
          "Riisit ragù-mik mozzarella-millu annikitsunik ilulilikkit sukangasunik ammalortunut imaluunniit kegle-nut ilusilersorlugit.",
          "Qajuusanut, manninnut iffiamullu aserortikkamut misutsikkit arancini-llu minnerpaamik minutsit 20 nillortillugit.",
          "Uuliamut qalaartillugit siakkit qaavisa naligiimmik kajortinnissaasa tungaanut ristimilu uulia sivikitsumik kuutsillugu sassaalliutilinnginnermi."
        ]
      },
      "variants": [
        "Al ragù neqimik miseqqalik ærterinik immussuarmillu akulik.",
        "Al burro immussuarmik amerlanertigullu skinkemik imaluunniit béchamel-imut assingusumik imalik.",
        "Naasuinnarnik sanaat svampinik, aubergine-mik imaluunniit spinatimik imallit."
      ],
      "serving": [
        "Kissartillugit minutsit marluk missaanni uninngatereerlugit sassaalliutigineqarsinnaapput imaat aalajangersimalerniassammata.",
        "Tamulugassatut, antipasto-tut imaluunniit aqqusinerni nerisassatut naleqqupput."
      ],
      "commonMistakes": [
        "Riisit isugutappallaat sianneranni aserortut.",
        "Imai kissartut imerpalasulluunniit kuuttut.",
        "Uulia nillerpallaaq qallersuut orsoqarpallaalersillugu."
      ]
    }
  },
  "pasta-alla-norma": {
    "summary": "Siciliami pasta tomatinik, aubergine-mik, basilikumimik ricotta tarajortumillu akulik, pingaartumik Catania-mut attuumassutilik.",
    "body": {
      "overview": "Pasta alla Norma-mi akussat ikitsut malunnaatillit ataatsimoortinneqarput: tomatinik miseqqaq, aubergine siataq imaluunniit uuliamut qalaartillugu siataq, pasta, basilikum nutaaq ricotta salata-lu. Tomatip tungusunninnera, aubergine-p aqissusia immussuullu tarajornera assigiinngissuseqartitsipput.",
      "history": "Nerisassiaq Catania-mut attuumassuteqarpoq Bellini-p opera-anut Norma-mut atsiunneqarsimasutut oqaluttuarineqarluni, taaguutilli aallaavia assigiinngitsumik oqaluttuarineqarpoq. Ullumikkut Siciliap pasta-nik nerisassaasa ilisimaneqarnerpaat ilagaat.",
      "flavor": "Tomatit tungusunnittut seernartullu, aubergine aqitsoq, basilikum qasilitsunik mamaqalaartoq ricotta-lu tarajortoq. Mamassuseq kimittoq oqimaatsuunani.",
      "technique": "Aubergine kajortilluarlugu siaguk imermik uunneqanngitsumik mamaqarunnaartillugu. Tomatinik miseqqaq pasta qallerluarsinnaanngorlugu kinersaruk, pastap imia annikitsoq miseqqamut akuliullugu aubergine immussuarlu ilanngutinnginneranni.",
      "essentials": [
        "Tomatit inereersut imaluunniit tomatit dåse-meersut pitsaasut.",
        "Aubergine kajortillunilu aqilillugu siataq imaluunniit uuliamut qalaartillugu siataq.",
        "Ricotta salata, ricotta nutaaq nalinginnaasoq pinnagu.",
        "Basilikum pasta-lu sukangalaartoq."
      ],
      "recipe": {
        "label": "Pasta alla Norma angerlarsimaffimmi",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 50",
        "ingredients": [
          "400 g rigatoni, maccheroni imaluunniit spaghetti",
          "2 auberginet",
          "700 g tomatit aggukkat imaluunniit ilivitsut dåse-meersut",
          "2 fed hvidløg",
          "olivenuulia",
          "1 bundt basilikum",
          "80–100 g ricotta salata",
          "taratsut qasilitsullu qernertut"
        ],
        "steps": [
          "Aubergine saattunngorlugu imaluunniit mikisunngorlugu aggoruk, annikitsumik taratseruk qaavatalu imia peeruk.",
          "Aubergine olivenuuliamut taartumik kajortillunilu aqilinissaata tungaanut siaguk immikkoortillugulu.",
          "Hvidløg sivikitsumik siaguk tomatit akuliullugit miseqqaq kinernissaata tungaanut sakkukitsumik qalaartillugu.",
          "Pasta al dente uuguk pastallu imia koppi ataaseq toqqorlugu.",
          "Pasta tomatinik miseqqamut pastap imianik annikitsumik akuleruguk aubergine amerlanersaa basilikumilu ilanngullugit.",
          "Aubergine sinneruttoq ricotta salata-lu aserortigaq naammattoq ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Catania-mi sanariaaseq maccheroni-mik imaluunniit pasta-mik allamik naatsumik akulik.",
        "Angerlarsimaffiit ilaasa aubergine kissarsuutikkut uutaq oqinnerusumik sananermi atortarpaat.",
        "Ricotta salata-p tarajornera panerneralu tunisassiortuni assigiinngissinnaapput."
      ],
      "serving": [
        "Ingerlaannaq sassaalliutigiuk pasta suli miseqqamit qillalitsillugu immussuarlu ersarissumik mamaqartillugu.",
        "Naatitat qorsuit pisariitsut illulerutitut naammapput, nerisassiaq kisimiilluni sassaalliutigineqarsinnaavoq."
      ],
      "commonMistakes": [
        "Aubergine uunneqanngitsoq imaluunniit kajortinneqarsimanngitsoq svampitut ilusilik atorlugu.",
        "Ricotta salata toqqaannartumik ricotta nutaamik taarserlugu.",
        "Tomatinik miseqqamik annertuallaamik akuliussineq pasta miseqqami imerpallaarlugu."
      ]
    }
  },
  "tacos-al-pastor": {
    "summary": "Mexicop qiterpasissuani tacos puulukip neqaanik marinadelikkamik spyd-imi napparissumi siatamik sanaat, saattunngorlugit aggukkat majsitortilla-mut uanitsunik korianderimillu ilallugit sassaalliutigineqartut.",
    "body": {
      "overview": "Al pastor Mexico-mi chili-nik majsinillu ileqqunik spyd-imi napparissumi siatsinermut Middelhavip kangianit nunasisunit eqqunneqartumut ataatsimoortitsivoq. Neqip sinaavi kajortuupput karamellinngorsimasunik, ilualu isugutattuaannarluni.",
      "history": "Nerisassiaq Mexicomi 1900-kkunni sumiiffimmi taco-nik ileqqut shawarma-mut assingusumik spyd-imi napparissumi siatsinerup naapinnerani ineriartortinneqarpoq. Pingaartumik Mexico City-mut nunallu qiterpasissuanut attuumassuteqarpoq.",
      "flavor": "Puulukip neqaa siataq isugutattoq, chili panertoq, achiote, seernartoq mamarsaatissallu, uanitsup uunneqanngitsup, korianderip salsa-llu mamassusiannik oqimaaqatigiissitaq. Ananas amerlanerni atorneqartarpoq tamaniunngitsoq.",
      "technique": "Angerlarsimaffimmi trompo-mi siatsineq assiginiarlugu puulukip neqaa saattunngorlugu aggugaq marinadelersoruk immikkoortukkaarlugulu assut kissartumi siaguk mikisunngorlugu aggortinnagu. Sinaat kajortut amerlasuut, neqi panertinnagu, anguniarneqarput.",
      "essentials": [
        "Puulukip neqaa saattunngorlugu aggugaq.",
        "Marinade chilimik panertumik, achiote-mik seernartumillu akulik.",
        "Majsitortillat mikisut.",
        "Uanitsoq, koriander, salsa lime-lu naggataatigut nutaamik mamassutsimut."
      ],
      "recipe": {
        "label": "Al pastor tunngavigalugu tacos siatsivimmi",
        "yield": "12 tacos",
        "time": "Miss. minutsit 45 + marinadelersuineq",
        "ingredients": [
          "700 g puulukip qungasiata neqaa saattunngorlugu aggugaq",
          "2 ss achiotepasta",
          "2 guajillo-chilit panertut, imermut kinisikkat",
          "2 ss eddike",
          "1 dl appelsinjuice",
          "2 fed hvidløg",
          "1 tsk oregano",
          "12 majsitortillat mikisut",
          "uanitsoq korianderilu",
          "lime, salsa ananas-ilu piumasaq naapertorlugu"
        ],
        "steps": [
          "Achiote, chili, eddike, appelsin, hvidløg mamarsaatissallu manissumik marinadenngortillugit aserortikkit.",
          "Puulukip neqaa minnerpaamik nalunaaquttap akunnerini marlunni nillataartitsivimmi marinadelersoruk, piumagaanni unnuaq naallugu.",
          "Neqi siatsivimmi assut kissartumi immikkoortukkaarlugu siaguk sinaavi kajortilluartillugit.",
          "Neqi sivikitsumik uninngatiguk mikisunngorlugulu aggoruk, piumagaanni naggataatigut sivikitsumik siatsivimmut utertillugu.",
          "Tortillat kissakkit neqimik, uanitsumik, korianderimik, salsa-mik, lime-mik piumagaannilu ananas-imik immikkit."
        ]
      },
      "variants": [
        "Taquería-mi trompo-mi siatat.",
        "Angerlarsimaffimmi siatsivimmi imaluunniit grillimi sanaat.",
        "Sumiiffiit ilaat trompo-p qaavanit ananas-imik sassaalliisarput, allat taamaaliorneq ajorput."
      ],
      "serving": [
        "Tacos mikisutut sassaalliutigineqartarput, amerlanertigut inummut arlallit.",
        "Salsa lime-lu neqip orsullip mamassusianut naleqquttumik malunnaateqassapput."
      ],
      "commonMistakes": [
        "Neqi issusuunik aggugaq sinaanik karamellinngorsimasunik peqanngitsoq.",
        "Marinade tungusunnippallaaq neqi uunnginnerani ikuallattoq.",
        "Tortillat nillertut panertullu imassap eqqaani qupisartut."
      ]
    }
  },
  "birria": {
    "summary": "Jalisco-mi nerisassiaq neqimik chilimik marinadelikkamik sivisuumik uukkamik kinertumillu qajulik, igaliatut imaluunniit tacos-imi sassaalliutigineqartoq.",
    "body": {
      "overview": "Birria sivisuumik iganermik chilinik panertunik, mamarsaatissanillu neqip gelatin-ianik miseqqaliornermik imaluunniit qajuliornermik tunngaveqarpoq. Quesabirria nutaaq nunani allani nuannarineqartoq sassaalliisarnerit ilagiinnarpaat.",
      "history": "Birria pingaartumik Jalisco-mut attuumassuteqarpoq, ileqquusumik amerlanertigut savaasap neqaanik sanaajusimalluni, nersussuup neqaa neqillu allat aamma siammasissumik atorneqarlutik. Nalliuttorsiornerni, neriniartarfinni immikkut ittuni aqqusinernilu sassaalliutigineqartarpoq.",
      "flavor": "Mamassuseqarluartoq, mamarsaatilik chilimik mamaqartoq, seernartumik, chilip inerititat panertut assingisaannik mamassusianik neqillu qajuatalu umami-annik akulik.",
      "technique": "Chilit panertut siariarlugit imermut kinikkit marinadenngortillugillu. Neqi avissaartikkuminarsinissaata tungaanut sakkukitsumik igajuk, qajup orsua peeruk mamassusialu immikkut naleqqussarlugu oqimaatsuunani kimittuuniassammat.",
      "essentials": [
        "Neqi sivisuumik uunneqarsinnaasoq soorlu tuimi neqaa, højryg imaluunniit savaasap neqaa.",
        "Mexicomi chilit panertut soorlu guajillo ancho-lu.",
        "Mamarsaatissat, eddike tipigissaatillu marinadimut.",
        "Consomé imaluunniit neqip qajua ilagalugu sassaalliutigineqartoq."
      ],
      "recipe": {
        "label": "Birria tunngavigalugu nersussuup neqaanik igaliaq",
        "yield": "Inunnut 6-nut",
        "time": "Miss. nalunaaquttap akunneri 4",
        "ingredients": [
          "1,5 kg højryg imaluunniit tuimi neqaa",
          "4 guajillo-chilit",
          "2 ancho-chilit",
          "3 fed hvidløg",
          "1 uanitsoq",
          "2 ss eddike",
          "1 tsk spidskommen",
          "1/2 tsk kanel",
          "1 tsk oregano",
          "1 l nersussuup qajua",
          "lime, uanitsoq korianderilu"
        ],
        "steps": [
          "Chilit panertut sivikitsumik siakkit naatitsissutaat peerukkit imermullu kissartumut kinillugit.",
          "Chilit hvidløg, uanitsoq, eddike mamarsaatissallu akullugit manissumik marinadenngortillugit aserortikkit.",
          "Neqi kajortillugu siaguk marinademik qajumillu qalleruk matoqqasumilu assut sakkukitsumik avissaartikkuminarsinissaata tungaanut igallugu.",
          "Neqi qaqiguk qajoq nakkartitsivikkut saliguk imaluunniit naleqqussarlugu orsua sinneruttoq mamassuseq naapertorlugu peerlugu.",
          "Neqi avissaartiguk qajumi imaluunniit tortillani kissartuni uanitsoq, koriander lime-lu ilagalugit sassaalliutigalugu."
        ]
      },
      "variants": [
        "Ileqquusumik savaasap neqaanik sanaat.",
        "Nersussuup neqaanik birria nutaanilu sassaalliisarnerni nalinginnaasoq.",
        "Quesabirria-tacos immussuarmik akullit qajup orsuanut siatat.",
        "Birria suppatut imaluunniit igaliatut consomé-mik ilalik."
      ],
      "serving": [
        "Lime, uanitsoq aggugaq korianderilu nutaamik mamassuseqartitsipput.",
        "Consomé tacos-inut misugassatut koppimi immikkut sassaalliutigineqarsinnaavoq."
      ],
      "commonMistakes": [
        "Uutsineq sivikippallaaq neqimik sukangasumik kinguneqartoq.",
        "Chilit panertut sakkortuumik ikuallatsillugit miseqqaq seernalaarnermik mamassuseqalerluni.",
        "Consomé-mi orsoq annertuallaaq seernartumillu mamarsaatissanillu oqimaaqatigiissitsinngitsoq."
      ]
    }
  },
  "cochinita-pibil": {
    "summary": "Yucatán-imi nerisassiaq puulukip neqaanik achiote-mik citrus-imillu marinadelikkamik sanaaq, ileqquusumik poortorlugu sivisuumik aqilluinnarnissaata tungaanut uutaq.",
    "body": {
      "overview": "Cochinita pibil achiote-mi annatto-mit aappaluttumik qalipaateqalersarpoq citrus-imillu seernartumik nutaamik mamassuseqalersarluni. Neqi isugutattumi sivisuumik uunneqartarpoq avissaartikkuminarsinissaata tungaanut, uanitsut aappalaartut syltet-it chililu kimittoq sassaalliinermi assigiinngissuseqartitsillutik.",
      "history": "Nerisassiaq Yucatán-imut pibil-imillu sanariaatsimut qanimut attuumassuteqarpoq, nerisassat poortorlugit nunami kissarsuummi uunneqartarlutik. Angerlarsimaffinni neriniartarfiinnilu nutaaliaasuni kissarsuut nalinginnaasoq atorneqakkajuppoq, achiote, citrus sivisuumillu uutsineq tunngaviullutik.",
      "flavor": "Achiote nunap mamassusiattut qasilitsunillu mamaqartoq, citrus, hvidløg mamarsaatissallu puulukip neqaanik mamassusilimmik akulliullutik, uanitsut aappalaartut seernartut oqimaaqatigiissaarillutik.",
      "technique": "Marinade neqimut sunniuteqarnissamut piffissaqassaaq, neqilu poortorluarlugu imaluunniit matoqqasumi nammineq imiani iganeqartassaaq. Naggataatungaani sinaat kajortinniarlugit sivikitsumik assut kissartumi siarneqarsinnaavoq.",
      "essentials": [
        "Puulukip tuimi imaluunniit qungasiata neqaa orsoqarlunilu ipiutaasalik.",
        "Achiotepasta imaluunniit annatto-mik recado rojo.",
        "Citrus seernartoq hvidløgilu.",
        "Uanitsoq aappalaartoq syltet chili-lu kimittoq qaavanut."
      ],
      "recipe": {
        "label": "Cochinita pibil kissarsuutikkut",
        "yield": "Inunnut 6-nut",
        "time": "Miss. nalunaaquttap akunneri 4 + marinadelersuineq",
        "ingredients": [
          "1,5 kg puulukip tuimi neqaa",
          "100 g achiotepasta",
          "1,5 dl appelsinjuice",
          "0,75 dl limep issera",
          "4 fed hvidløg",
          "1 tsk oregano",
          "1/2 tsk spidskommen",
          "2 uanitsut aappalaartut",
          "1 dl eddike",
          "majsitortillat",
          "habanero mamassuseq naapertorlugu"
        ],
        "steps": [
          "Achiote, citrus, hvidløg mamarsaatissallu akulerutikkit marinadelu puulukip neqaanut tanilluaruk.",
          "Minnerpaamik nalunaaquttap akunnerini sisamani nillataartitsivimmi marinadelersoruk, piumagaanni unnuaq naallugu.",
          "Neqi igamut matulluakkamut ikiguk imaluunniit bagepapir-imut folie-mullu poortorlugu avissaartikkuminarsinissaata tungaanut sakkukitsumik igallugu.",
          "Uanitsoq aappalaartoq saattunngorlugu aggoruk eddike-mut, lime-mut taratsunullu piumagaannilu habanero-mut annikitsumut sukkasuumik syltet-inngortillugu.",
          "Neqi nammineq qajuani avissaartiguk majsitortillani kissartuni uanitsoq syltet ilagalugu sassaalliutigalugu."
        ]
      },
      "variants": [
        "Ileqquusumik pibil nunami kissarsuummi sanaaq.",
        "Angerlarsimaffimmi igami matulluakkami imaluunniit kissarsuutikkut sanaaq.",
        "Tacos, tortas puuguttamilu sassaalliussat neqimik tassannga tunngavillit."
      ],
      "serving": [
        "Uanitsoq aappalaartoq syltet pinnersaatinnaanngilaq, seernassusiata neqip mamassusia oqimaaqatigiissaartippaa.",
        "Majsitortillat salsa-lu kimittoq naleqqupput."
      ],
      "commonMistakes": [
        "Neqi orsukippallaaq sivisuumik uutsinermi panertoq.",
        "Marinade seernarpianngitsoq neqimik oqimaatsumik mamaqartitsisoq.",
        "Neqip qajua kuillugu igillugu neqimut utertillugu akuliunnagu."
      ]
    }
  },
  "pozole": {
    "summary": "Mexicomi suppaliaq imaluunniit igaliaq majsinik nixtamaliserikkanik hominy-nik, neqimik imaluunniit akussanik allanik qaavanullu ilitassanik nutaanik assigiinngitsunik akulik.",
    "body": {
      "overview": "Pozole-mi majsit qajutut pingaaruteqarput. Hominy-p karringi angisuut majsitut tipigipput sukangalaartuullutillu, igaliallu kissartup mamassusia kål-imik, radiser-inik, uanitsunik, lime-mik, chilimik oreganomillu nerrivimmi oqimaaqatigiissinneqartarpoq.",
      "history": "Pozole Europamiut tikinnginnerannili majsinik ileqqunut attuumassuteqarpoq Mexicomilu sumiiffinni assigiinngitsorpassuarnik sanariaaseqarluni. Pozole aappalaartoq, qorsuk qaqortorlu sumiiffimmi chilit, naasut periutsillu tunngavigalugit qanoq allanngorsinnaaneranik takutitsipput.",
      "flavor": "Qajoq mamassuseqarluartoq kissartoq majsinik ersarissumik mamaqartoq, sassaalliinermi seernartumik nutaamik naatitanillu uunneqanngitsunik seqummarissunik ilalik.",
      "technique": "Hominy aqilluinnartuussaaq seqummarlunili nungunnani. Neqi sakkukitsumik uunneqassaaq qajoq ersarissuuniassammat. Qaavanut ilitassat nerrivimmi ilanngunneqassapput igami uunneqarnatik.",
      "essentials": [
        "Hominy imaluunniit pozolemajsit.",
        "Qajoq amerlanertigullu puulukip imaluunniit kukkukuup neqaa.",
        "Chili imaluunniit naasut sumiiffimmi sanariaaseq naapertorlugu.",
        "Qaavanut ilitassat nutaat naammattut: kål, radiser, uanitsoq, lime oregano-lu."
      ],
      "recipe": {
        "label": "Pozole rojo tunngavigalugu igaliaq",
        "yield": "Inunnut 6-nut",
        "time": "Miss. nalunaaquttap akunneri 2,5",
        "ingredients": [
          "1,2 kg puulukip tuimi neqaa angisuunngorlugu aggugaq",
          "2 dåser hominy angisuut, errortukkat",
          "4 guajillo-chilit",
          "2 ancho-chilit",
          "1 uanitsoq",
          "4 fed hvidløg",
          "2 l imeq imaluunniit qajoq",
          "oregano",
          "kål radiser-ilu",
          "lime tostadas-ilu sassaalliutinut"
        ],
        "steps": [
          "Puulukip neqaa, uanitsup affaa hvidløgilu qajumi sakkukitsumik neqip aqilinissaata tungaanut uukkit.",
          "Chilit siakkit imermut kinillugillu qajumik annikitsumik akullugit manissumik miseqqanngorlugit aserortikkit.",
          "Chilinillu miseqqaq nakkartitsivikkut igamut kuiguk hominy-lu ilanngullugu.",
          "Tamarmik sakkukitsumik qalaartikkit majsit aqilinissaasa qajullu mamassuseqalernissaata tungaanut neqi avissaartillugu imaluunniit aggorlugu.",
          "Kål saattunngorlugu aggugaq, radiser, uanitsoq, oregano, lime tostadas-ilu seqummarissut skålini immikkut ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Pozole blanco chili-nik imaluunniit naasunik ersarissumik qalipaateqartinneqanngitsoq.",
        "Pozole rojo chilinik aappalaartunik panertunik akulik.",
        "Pozole verde chilinik qorsunnik, naasunik sumiiffimmilu akussanik akulik."
      ],
      "serving": [
        "Nerisussat tamarmik nerrivimmi namminneq kimittussuseq, seernassuseq seqummarissuserlu naleqqussarsinnaavaat.",
        "Tostadas imaluunniit majsinik sanaat seqummarissut allaanerusumik ilusiliipput."
      ],
      "commonMistakes": [
        "Majsit nalinginnaasut hominy-mut taarsiullugit nerisassap immikkut ilisarnaataa annaallugu.",
        "Qaavanut ilitassat igami uullugit nutaamik mamassusaat annaallugu.",
        "Sakkortuumik qalaartitsineq neqi panertillugu qajorlu ersarissuunngitsoq."
      ]
    }
  },
  "fish-taco": {
    "summary": "Baja-mi sanariaaseq tunngavigalugu taco aalisagalik, amerlanertigut seqummarissumik qallerlugu siatamik imaluunniit grillikkamik, majsitortilla-mut kål-imik, miseqqamik kinertumik, salsa-mik lime-millu akulik.",
    "body": {
      "overview": "Fish taco-mi assigiinngissutsit pingaaruteqarput: aalisagaq kissartoq, tortilla aqitsoq, kål seqummarissoq, lime seernartoq miseqqarlu ataqatigiissaarisoq. Baja-mi aalisagaq uuliamut qalaartillugu siataq ilisimaneqarluarpoq, imarmiulli grillikkat aamma nalinginnaapput.",
      "history": "Aalisakkanik taco Baja California-mut sineriammilu illoqarfiit imarmiunik nutaanik peqarnerannut pingaartumik attuumassuteqarpoq. Kingusinnerusukkut Mexicop avannaata kitaani aqqusinerni nerisassiat nunani allani ilisimaneqarnerpaat ilagaat.",
      "flavor": "Nutaamik mamaqartoq, tarajortoq seernartorlu, aalisagaq siataq imaluunniit uuliamut qalaartillugu siataq, kål seqummarissoq, chili miseqqarlu kinertoq. Tortilla-p majsit mamassusiat suli ersarissaaq.",
      "technique": "Aalisagaq sivikitsumik uunneqassaaq. Uuliamut qalaartillugu siatsinermi akussat imerpalasut nillertassapput uulialu qalliut saattup seqummarissunngornissaanut kissassuseqassalluni. Grillinermi aalisagaq panerseqqaaruk sukkasuumillu siallugu.",
      "essentials": [
        "Aalisagaq qaqortoq aalajangersimasoq imaluunniit imarmiut nerisassaat allat.",
        "Majsitortillat mikisut.",
        "Kål saattunngorlugu aggugaq salsa-lu nutaaq.",
        "Lime miseqqarlu kinertoq seernartorlu."
      ],
      "recipe": {
        "label": "Baja tunngavigalugu fish tacos",
        "yield": "12 tacos",
        "time": "Miss. minutsit 40",
        "ingredients": [
          "700 g saarullik, sej imaluunniit aalisagaq qaqortoq aalajangersimasoq alla",
          "150 g qajuusat",
          "1 tsk bagepulver",
          "2 dl imeq kulsyrelik assut nillertoq imaluunniit øl",
          "taratsut chili-lu",
          "uulia mamassuseqanngitsoq frituremut",
          "12 majsitortillat",
          "300 g kål saattunngorlugu aggugaq",
          "1 dl jogurti imaluunniit mayonnaise",
          "lime, koriander salsa-lu"
        ],
        "steps": [
          "Aalisagaq takisuunngorlugu aggoruk panerseqqissaarlugulu.",
          "Qajuusat, bagepulver, mamarsaatissat imerpalasorlu assut nillertoq sukkasuumik akulerutikkit oqitsumik imerpalasuliamik.",
          "Aalisagaq akussanut misutsiguk uuliamullu kissartumut qalaartillugu siaguk qaava kajortillugu aalisagarlu uulluarsimaleqqissaartillugu.",
          "Jogurti imaluunniit mayonnaise, lime taratsullu atorlugit miseqqaliorit tortillallu kissallugit.",
          "Tacos aalisakkanik, kål-imik, miseqqamik, salsa-mik, korianderimik lime-millu naammattumik immikkit."
        ]
      },
      "variants": [
        "Baja-mi sanariaaseq uuliamut qalaartillugu seqummarissunngorlugu siataq.",
        "Aalisagaq grilligaq salsa oqinnerusoq kålilu ilagalugit.",
        "Shrimp tacos taama sananeqarput raajalli atorlugit.",
        "Tostadas imarmiunik assingusunillu qaavanut ilitanik akullit."
      ],
      "serving": [
        "Aalisagaq ingerlaannaq sassaalliutigiuk qaava aqilisinaveersaartillugu.",
        "Kål lime-lu nillertuutillugit nutaallu aalisagaq kissartoq akerlianik mamassuseqartissavaat."
      ],
      "commonMistakes": [
        "Aalisagaq isugutattoq qalliutissamik imerpallaalersitsisoq uuliamillu seeritsaartitsisoq.",
        "Uulia nillerpallaaq qallersuut orsoqarpallaalersillugu.",
        "Miseqqaq annertuallaaq aalisakkap mamassusianik tungaannarsisitsisoq tortilla-millu aqilisitsisoq."
      ]
    }
  },
  "smashburger": {
    "summary": "Burger sanariaaseq neqimik ammalortuliat sukangaanngitsut assut kissartumut naqillugit annertunerpaamik kajortumik qallersuutillit, kaagiliat saattut isugutattullu.",
    "body": {
      "overview": "Smashburger siatsinermut periutsimut taaguutaavoq. Burger issusuumik siumut ilusiilersornagu neqi ataasiarluni assut kissartumut sakkortuumik naqinneqartarpoq qaava annertooq toqqaannartumik attuutsillugu Maillard-imik kajortitsinermik pilersitsilluni.",
      "history": "USA-mi diner-ini siatsivinnilu burgerit saattut sivisuumik ileqquupput. Smashburger-imik taaguut nutaaliaasuni burgerinik neriniartarfiit aqqutigalugit ilisimaneqarlualersimavoq. Periuseq tunngaviusumik kissassutsimik qaffasissumik, sukkasuumik siatsinermik qaavatalu kajortinneqarneranik tunngaveqarpoq.",
      "flavor": "Neqi siatamik sakkortuumik mamaqartoq, taratsut, immussuaq aatsitaq iffiallu aqitsoq, amerlanertigut agurki syltet, uanitsoq burgersovs-ilu seernartoq oqimaaqatigiissaarillutik.",
      "technique": "Neqi nillertoq orsoqarluartoq atoruk ammalortunngorlugu naqinngikkaluarlugu ilusilersoruk, saviminermut imaluunniit støbejern-imut assut kissartumut ingerlaannaq naqillugu. Qaava kajortereerpat naqeqinnaveersaaruk neqip qajua aniatissannginnakku.",
      "essentials": [
        "Neqi aserortigaq isugutattuuniassammat orsoqarluartoq.",
        "Siatsivik oqimaatsoq assut kissartoq.",
        "Siannerup aallartinnerani ataasiarluni sakkortuumik naqitsineq.",
        "Burgeriffiaq aqitsoq, immussuaq qaavanullu ilitassat ikitsut mamassusillit."
      ],
      "recipe": {
        "label": "Smashburger marlunnik neqitalik",
        "yield": "4 burgerit",
        "time": "Miss. minutsit 25",
        "ingredients": [
          "600 g neqi aserortigaq miss. 20 % orsulik",
          "8 burgerimmussuarmik saattunngorlugit aggukkat",
          "4 burgeriffiat aqitsut",
          "taratsut qasilitsullu",
          "1 uanitsoq assut saattunngorlugu aggugaq",
          "agurki syltet",
          "mayonnaise, sennep ketchup-ilu mamassuseq naapertorlugu",
          "punneq annikitsoq iffianut"
        ],
        "steps": [
          "Neqi arfineq-pingasunik ammalortuliaruk sukangasumik naqinnagu.",
          "Burgeriffiat aggugaasa qaavi punnermut annikitsumut siakkit immikkoortillugillu.",
          "Neqimik ammalortuliat saviminermut imaluunniit støbejern-imut assut kissartumut ilikkit sekundit siulliit ingerlaneranni sakkortuumik saatsunngorlugit naqillugit.",
          "Taratseruk qaava taartumik kajortillugu siatsivimmit kaanngartillugu ataasiarlugulu mumillugu immussuarmillu qaavalersorlugu. Neqi uulluarsimaleqqissaartillugu siaguk.",
          "Burger-imut neqimik kaagiliat marluk qaleriiaakkit uanitsoq, agurki syltet miseqqarlu ilagalugit ingerlaannaq sassaalliutigalugu."
        ]
      },
      "variants": [
        "Dobbel smash neqimik saattorujussuarmik marlunnik akulik.",
        "Oklahoma onion burger uanitsumik assut saattumik neqimut naqinneqartumik akulik.",
        "Single smash burger oqinnerusoq neqimik ataatsimik akulik."
      ],
      "serving": [
        "Siatsivimmit ingerlaannaq sassaalliutigiuk burgerit saattut sukkasuumik nillertarput.",
        "Agurki syltet uanitsorlu uunneqanngitsoq imaluunniit siataq neqimut immussuarmullu seernassusermik allaanerusumillu ilusilimmik ilasaataapput."
      ],
      "commonMistakes": [
        "Siatsivik non-stick assut kissassuseqalersinnaanngitsoq imaluunniit kissassutsimik attassisinnaanngitsoq atorlugu.",
        "Neqi siumut ilusilersorlugu smash-ip sunniutaa annaallugu.",
        "Siannerup nalaani arlaleriarluni naqillugu qaava kajortereersoq neqip qajua aniatillugu."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
