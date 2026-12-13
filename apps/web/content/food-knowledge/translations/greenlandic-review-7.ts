import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts with provisional loanwords.
// Native linguistic and culinary review required before any display or runtime activation.
export const greenlandicArticleReview7 = {
  "amatriciana": {
    "summary": "Italiami pasta tomatinik, guanciale-mik pecorino-millu akulik.",
    "body": {
      "overview": "Puulukip ersaata neqaa tomatinik miseqqamut orsumik mamassusermillu ilasaataavoq.",
      "history": "Amatriciana Amatricemi aallaaveqarpoq Romamilu nerisassiornermi pingaaruteqarluni.",
      "flavor": "Tarajortoq mamassusilik, tomatinik chilimillu mamaqartoq.",
      "technique": "Guanciale sakkukitsumik siaguk orsua aatsillugu.",
      "essentials": [
        "350 g bucatini",
        "150 g guanciale",
        "400 g tomatit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "350 g bucatini",
          "150 g guanciale",
          "400 g tomatit",
          "80 g pecorino romano",
          "chili"
        ],
        "steps": [
          "Guanciale takisuunngorlugu aggorlugu kajortinnissaata tungaanut siaguk.",
          "Tomatit chili-lu akuliukkit miseqqarlu sakkukitsumik qalaartillugu.",
          "Pasta al dente uuguk miseqqamullu akuliullugu.",
          "Pecorino aserortigaq qaavanut iliguk."
        ]
      },
      "variants": [
        "Bucatini spaghetti-mik taarserneqarsinnaavoq."
      ],
      "serving": [
        "Kissartillugu pecorino ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Immussuaq akuliutinnginnerani miseqqaq tarajorpallaarsertinnaveersaaruk."
      ]
    }
  },
  "saltimbocca": {
    "summary": "Nersussuaraap neqaa saattunngorlugu aggugaq prosciutto-mik salvie-millu akulik.",
    "body": {
      "overview": "Neqi sukkasuumik siarneqartarpoq, siatsivimmilu qajumik miseqqalerlugu sassaalliutigineqartarluni.",
      "history": "Saltimbocca alla romana Romami neriniartarfinni ilisimaneqarluartuuvoq.",
      "flavor": "Neqi aqitsoq, skinke tarajortoq salvie-lu mamassusilik.",
      "technique": "Neqi saattunngorlugu aggugaq sivikitsumik siaguk isugutattuaannarnissaa pillugu.",
      "essentials": [
        "400 g nersussuaraap neqaa saattunngorlugu aggugaq",
        "8 skiver prosciutto",
        "8 salviebladit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "400 g nersussuaraap neqaa saattunngorlugu aggugaq",
          "8 skiver prosciutto",
          "8 salviebladit",
          "punneq",
          "100 ml hvidvin imaluunniit qajoq"
        ],
        "steps": [
          "Prosciutto salvie-lu neqip qaavanut ilikkit qitsuutinillu ikkussuullugit.",
          "Illugiillugit sivikitsumik siaguk neqi uulluarsimalernissaata tungaanut.",
          "Neqi peeruk siatsivimmilu sinnikut hvidvin-imik imaluunniit qajumik qalaartillugit.",
          "Punneq akuliuguk miseqqarlu neqip qaavanut kuillugu sassaalliutigalugu."
        ]
      },
      "variants": [
        "Angerlarsimaffimmi sanariaatsit ilaasa kukkukuup neqaa atortarpaat."
      ],
      "serving": [
        "Naatitat imaluunniit naatsiiat ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Nersussuaraap neqaa saattunngorlugu aggugaq sivisuallaamik siatinaveersaaruk."
      ]
    }
  },
  "lasagne-alla-bolognese": {
    "summary": "Pasta kissarsuutikkut uutaq ragù, béchamel parmesanilu qaleriiaarlugit sanaaq.",
    "body": {
      "overview": "Pastap saattortai neqimik miseqqamik qaqortumillu miseqqamik qaleriiaarlugit ilineqartarput.",
      "history": "Nerisassiaq Bolognami Emilia-Romagnamilu pastanik nutaanik sanariaatsinut attuumassuteqarpoq.",
      "flavor": "Kinertoq, mamassusilik qaavalu kajortitaq.",
      "technique": "Ragù sakkukitsumik sivisuumik uuguk miseqqallu naligiimmik agguarlugit.",
      "essentials": [
        "250 g lasagneplader",
        "400 g neqi aserortigaq",
        "1 uanitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2",
        "ingredients": [
          "250 g lasagneplader",
          "400 g neqi aserortigaq",
          "1 uanitsoq",
          "1 gulerod",
          "1 selleristængel",
          "400 g tomatit",
          "500 ml immuk",
          "40 g punneq",
          "40 g qajuusat",
          "80 g parmesan"
        ],
        "steps": [
          "Naatitat mikisunngorlugit aggukkat siakkit neqilu kajortillugu siallugu.",
          "Tomatit akuliukkit miseqqarlu minnerpaamik nalunaaquttap akunnerani ataatsimi sakkukitsumik qalaartillugu.",
          "Punneq, qajuusat immullu atorlugit béchamel sanaguk.",
          "Miseqqat pastallu saattortai formimut qaleriiaarlugit ikikkit parmesanilu qaavanut ilillugu.",
          "190 °C-mi pastap aqilinissaata qaavatalu kajortinnissaata tungaanut uuguk."
        ]
      },
      "variants": [
        "Bolognami spinatitalinnik pastanik qorsunnik atuineq ileqquuvoq."
      ],
      "serving": [
        "Lasagne aggortinnagu uninngatiguk."
      ],
      "commonMistakes": [
        "Pastap saattortai panertut miseqqamik naammanngitsumik qallernaveersaakkit."
      ]
    }
  },
  "risotto-alla-milanese": {
    "summary": "Milanomi risotto kinertoq safranilik parmesanilillu.",
    "body": {
      "overview": "Riisit qajumik annikitsukkuutaarlugu akullugit uunneqartarput, naggataatigut punnermik immussuarmillu akoorneqarlutik.",
      "history": "Safranrisotto Milanomi ileqquusumik nerisassiaavoq, amerlanertigut ossobuco ilagalugu sassaalliutigineqarluni.",
      "flavor": "Qaqqortarissatut mamaqalaartoq, mamarsaatilik kinertorlu.",
      "technique": "Qajoq kissartoq atoruk punnerlu immussuarlu kissartumit peersereernerup kingorna akuliullugit.",
      "essentials": [
        "320 g carnaroliriisit",
        "1 uanitsoq mikisoq",
        "1 l qajoq kissartoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 35",
        "ingredients": [
          "320 g carnaroliriisit",
          "1 uanitsoq mikisoq",
          "1 l qajoq kissartoq",
          "1 dl hvidvin imaluunniit qajoq ilassutissaq",
          "safran",
          "50 g punneq",
          "60 g parmesan"
        ],
        "steps": [
          "Uanitsoq punnermut annikitsumut siaguk riisillu akuliullugit.",
          "Hvidvin imaluunniit qajoq akuliuguk riisinut milluarneqarnissaata tungaanut.",
          "Qajoq kissartoq annikitsukkuutaarlugu akuliuguk aalatillugit.",
          "Safran naggataatungaani akuliuguk riisillu al dente uullugit.",
          "Igaq kissartumit peeruk punnerlu parmesanilu akuliullugit."
        ]
      },
      "variants": [
        "Ileqquusumik sanani nersussuup saanisa qarsui atorneqarsinnaapput."
      ],
      "serving": [
        "Ingerlaannaq kisimi imaluunniit ossobuco ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Riisit kinertunngorlugit seqummarlutillu nungunnissaasa tungaanut uunnaveersaakkit risotto-lu panertinnaveersaaruk."
      ]
    }
  },
  "ossobuco": {
    "summary": "Nersussuaraap niuata neqaa saanilik sivisuumik igagaq, amerlanertigut gremolata-mik ilalik.",
    "body": {
      "overview": "Neqi naatitanik qajumillu akullugu matoqqasumi aqilinissaata tungaanut uunneqartarpoq.",
      "history": "Ossobuco alla milanese Milanomi nerisassiat ileqquusut ilagaat.",
      "flavor": "Neqip mamassusia, citroni persille-lu nutaat mamassusaat.",
      "technique": "Matulerlugu sakkukitsumik kissassusilimmi sivisuumik igajuk.",
      "essentials": [
        "4 skiver nersussuaraap niuata neqaa saanilik",
        "1 uanitsoq",
        "1 gulerod"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2,5",
        "ingredients": [
          "4 skiver nersussuaraap niuata neqaa saanilik",
          "1 uanitsoq",
          "1 gulerod",
          "1 selleristængel",
          "500 ml qajoq",
          "qajuusat",
          "uulia",
          "persille",
          "citroni",
          "hvidløg"
        ],
        "steps": [
          "Neqi qajuusanik annikitsumik qalleruk kajortillugulu siarlugu.",
          "Naatitat aggukkat siakkit qajorlu akuliullugu.",
          "Neqi igamut utertillugu matuleruk nalunaaquttap akunneri marluk missaanni aqilinissaata tungaanut igallugu.",
          "Persille aggugaq, citronip qalipaa hvidløgilu akulerutikkit qaavanullu ilillugit."
        ]
      },
      "variants": [
        "Tomatitalinnik sanaartorneqartarpoq miseqqallu qaamasut aamma ileqquupput."
      ],
      "serving": [
        "Risotto alla milanese imaluunniit polenta ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Sakkortuumik qalaartitsinaveersaarit, neqi panertinnginniassammat."
      ]
    }
  },
  "tempura": {
    "summary": "Japanimi imarmiut nerisassaat imaluunniit naatitat naqittakkamut oqitsumut seqummarissumullu misullugit uuliamut qalaartillugit siatat.",
    "body": {
      "overview": "Akussat nillertumik qajuusanik imerpalasuliamut misutsinneqartarput sukkasuumillu uuliamut qalaartillugit siarneqarlutik.",
      "history": "Tempura Japanimi ineriartortinneqarpoq Portugalimilu nerisassiornermut oqaluttuarisaanikkut attuumassuteqarluni.",
      "flavor": "Oqitsoq, seqummarissoq sakkukitsumillu mamaqartoq.",
      "technique": "Akussat sivikitsumik akulerutikkit nillertuutillugillu.",
      "essentials": [
        "200 g raajat",
        "200 g naatitat",
        "100 g qajuusat"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–50",
        "ingredients": [
          "200 g raajat",
          "200 g naatitat",
          "100 g qajuusat",
          "150 ml imeq assut nillertoq",
          "1 mannik",
          "uulia frituremut atugassaq"
        ],
        "steps": [
          "Akussat panerseqqissaarukkit.",
          "Mannik, imeq qajuusallu sivikitsumik akulerutikkit.",
          "Akussat naqittakkamut imerpalasumut misutsikkit.",
          "Immikkoortukkaarlugit 170–180 °C-mi uuliamut qalaartillugit siakkit, uulluarsimaleqqissaartillugit seqummarissunngortillugillu."
        ]
      },
      "variants": [
        "Ebi tempura raajalik aamma yasai tempura naatitalik."
      ],
      "serving": [
        "Tentsuyu imaluunniit taratsut ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Akussat imerpalasut sivisuallaamik aalatinaveersaakkit."
      ]
    }
  },
  "okonomiyaki": {
    "summary": "Japanimi pandekage nerisassaq kålilik, mannilillu, assigiinngitsunik imalik.",
    "body": {
      "overview": "Osakami kål akussanut akuliunneqartarpoq Hiroshimamilu amerlanertigut qaleriiaarlugit sananeqartarluni.",
      "history": "Nerisassiaq pingaartumik Osaka-mut Hiroshima-mullu attuumassuteqarpoq.",
      "flavor": "Isugutattoq, siatamik mamaqartoq miseqqalu tungusunnittumik tarajortumillu mamaqartoq.",
      "technique": "Akunnattumik kissassusilimmi qeqqa uulluarsimaleqqissaartillugu siaguk.",
      "essentials": [
        "250 g kål",
        "150 g qajuusat",
        "150 ml dashi"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–50",
        "ingredients": [
          "250 g kål",
          "150 g qajuusat",
          "150 ml dashi",
          "2 manniit",
          "150 g puulukip neqaa saattunngorlugu aggugaq",
          "okonomiyakisovs",
          "mayonnaise"
        ],
        "steps": [
          "Qajuusat, dashi manniillu akulerutikkit.",
          "Kål saattunngorlugu aggugaq akuliuguk.",
          "Siatsivimmi uulialimmi pandekagiliorit neqilu qaavanut ilillugu.",
          "Mumiguk neqilu akussallu uulluarsimaleqqissaartillugit siarlugit."
        ]
      },
      "variants": [
        "Hiroshima-stil qaleriiaagaavoq nudlitalillunilu."
      ],
      "serving": [
        "Miseqqamik, mayonnaise-mik piumagaannilu bonito-mik aonori-millu qaavalersorlugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Pandekage siatitsillutit naqillugu saatsunngortinnaveersaaruk."
      ]
    }
  },
  "takoyaki": {
    "summary": "Japanimi ammalortut mikisut blæksprutte-mik imallit, siatsivimmi immikkut ittumi siatat.",
    "body": {
      "overview": "Dashi-mik akussat imerpalasut blæksprutte-mik uukkamik immerneqartarput itersanilu ammalortuni mumisinneqartarlutik.",
      "history": "Takoyaki pingaartumik Osakami aqqusinerni nerisassiornermut attuumassuteqarpoq.",
      "flavor": "Qaava siataq ilualu aqitsoq kissartorlu.",
      "technique": "Takoyaki-siatsivik atoruk ammalortullu annikitsukkuutaarlugit mumisillugit.",
      "essentials": [
        "150 g qajuusat",
        "450 ml dashi",
        "2 manniit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–50",
        "ingredients": [
          "150 g qajuusat",
          "450 ml dashi",
          "2 manniit",
          "150 g blæksprutte uutaq",
          "forårsløg",
          "ingefær syltet",
          "uulia"
        ],
        "steps": [
          "Qajuusat, dashi manniillu akulerutikkit.",
          "Takoyaki-siatsivik uuliamik tanillugu kissaguk.",
          "Akussat kuikkit blæksprutte forårsløgilu ikillugit.",
          "Mumittaammik annikitsukkuutaarlugit mumisikkit ammalortunngornissaasa uulluarsimaleqqissaarnissaasalu tungaanut."
        ]
      },
      "variants": [
        "Angerlarsimaffimmi blæksprutte raajanik taarserneqarsinnaavoq."
      ],
      "serving": [
        "Takoyakisovs, mayonnaise bonito-lu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Sassaalliutilerneranni ilui assut kissartuusinnaapput, mianersorit."
      ]
    }
  },
  "sukiyaki": {
    "summary": "Japanimi igaliaq nersussuup neqaanik saattunngorlugu aggukkamik, tofu-mik naatitanillu sojasovs-imi tungusunnittumi igagaq.",
    "body": {
      "overview": "Akussat igami itisuunngitsumi sojasovs, sioraasat mirinilu akullugit uunneqartarput.",
      "history": "Sukiyaki Japanimi ileqquusumik igaliaavoq sumiiffinni assigiinngitsunik sanariaaseqarluni.",
      "flavor": "Tungusunnittoq, tarajortoq mamassusilillu.",
      "technique": "Neqi miseqqami kinertumi sukkasuumik uuguk.",
      "essentials": [
        "400 g nersussuup neqaa saattunngorlugu aggugaq",
        "200 g tofu",
        "200 g kinakål"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–50",
        "ingredients": [
          "400 g nersussuup neqaa saattunngorlugu aggugaq",
          "200 g tofu",
          "200 g kinakål",
          "100 g svampit",
          "shiratakinudlit",
          "100 ml dashi",
          "4 ss sojasovs",
          "3 ss mirin",
          "1 ss sioraasat"
        ],
        "steps": [
          "Dashi, sojasovs, mirin sioraasallu akulerutikkit.",
          "Neqi igami sivikitsumik kajortillugu siaguk.",
          "Miseqqaq, tofu, svampit, nudlit kålilu akuliukkit.",
          "Naatitat aqilinissaasa neqillu uulluarsimalernissaata tungaanut sakkukitsumik qalaartiguk."
        ]
      },
      "variants": [
        "Kantō-p Kansai-llu sanariaasii assigiinngillat."
      ],
      "serving": [
        "Riisit ilagalugit sassaalliutigiuk. Mannik uunneqanngitsoq misugassatut atorneqarpat pasteuriserigaq atoruk."
      ],
      "commonMistakes": [
        "Neqi saattunngorlugu aggugaq pisariaqanngitsumik sivisuumik uunnaveersaaruk."
      ]
    }
  },
  "shabu-shabu": {
    "summary": "Japanimi igami nerisassat neqinik saattunngorlugit aggukkanik naatitanillu qajumi kissartumi uutsiviusut.",
    "body": {
      "overview": "Akussat nerrivimmi uunneqartarput miseqqamullu misutsinneqarlutik.",
      "history": "Shabu-shabu Japanimi nabemono-tut igaliaqartarnermi ilisimaneqarpoq.",
      "flavor": "Qajoq sakkukitsumik mamaqartoq, miseqqaq nutaanik imaluunniit qaqqortarissanik mamaqartoq.",
      "technique": "Neqi immikkoortukkaarlugu qajumi kissartumi uuguk.",
      "essentials": [
        "400 g nersussuup neqaa saattunngorlugu aggugaq",
        "1,5 l imeq",
        "kombu"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–50",
        "ingredients": [
          "400 g nersussuup neqaa saattunngorlugu aggugaq",
          "1,5 l imeq",
          "kombu",
          "200 g tofu",
          "kinakål",
          "svampit",
          "ponzu",
          "sesamsovs"
        ],
        "steps": [
          "Kombu imermut kinisiguk qajoq qalaalinnginnerani peerlugu.",
          "Tofu, svampit naatitallu akuliukkit.",
          "Neqi saattunngorlugu aggugaq immikkoortukkaarlugu uullugu piareersaruk.",
          "Ponzu sesamsovs-ilu ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Puulukip neqaanik imaluunniit imarmiunik akullit."
      ],
      "serving": [
        "Nerinerup naanerani nudlit qajumi uullugit nerineqarsinnaapput."
      ],
      "commonMistakes": [
        "Neqimut uunneqanngitsumut uutaasumullu atortut immikkut ittut atukkit."
      ]
    }
  },
  "katsudon": {
    "summary": "Japanimi riisinik skålimi nerisassiaq puulukip kotelet-ianik qallerlugu siatamik, uanitsunik manninnillu akulik.",
    "body": {
      "overview": "Tonkatsu dashi-mik sojasovs-imillu tungusunnittumik tarajortumillu miseqqami manninnik akulimmi sivikitsumik uunneqartarpoq.",
      "history": "Katsudon Japanimi donburi-mut, riisit qaavanut nerisassanik ilisisarnermut, ilaavoq.",
      "flavor": "Mamassusilik, tungusunnittoq tarajortoq isugutattorlu.",
      "technique": "Neqi qallerlugu siataq miseqqami sivikitsumik uuguk, manniit aalajangersimalinnginneranni.",
      "essentials": [
        "4 puulukip kotelet-ii saaneqanngitsut",
        "qajuusat",
        "2 manniit qallerutissat"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–50",
        "ingredients": [
          "4 puulukip kotelet-ii saaneqanngitsut",
          "qajuusat",
          "2 manniit qallerutissat",
          "panko",
          "uulia",
          "600 g riisit uutat",
          "1 uanitsoq",
          "200 ml dashi",
          "3 ss sojasovs",
          "2 ss mirin",
          "4 manniit"
        ],
        "steps": [
          "Kotelet-it qajuusanut, manninnut panko-mullu misutsikkit.",
          "Uuliamut uulluarsimaleqqissaartillugit siakkit takisuunngorlugillu aggorlugit.",
          "Uanitsoq dashi, sojasovs mirinilu akullugit uuguk.",
          "Neqi miseqqamut ikiguk manniillu aalatitat qaavanut kuillugit aalajangersimalertillugit.",
          "Riisit kissartut qaavanut ilillugu sassaalliutigiuk."
        ]
      },
      "variants": [
        "Sauce katsudon miseqqalerlugu mannilimmik akoqarnani sassaalliutigineqartarpoq."
      ],
      "serving": [
        "Piumagaanni forårsløg qaavanut ilineqarsinnaavoq."
      ],
      "commonMistakes": [
        "Neqip qallersuutaa seqummarluni nungunnginniassammat miseqqami sivisuumik kinisinaveersaaruk."
      ]
    }
  },
  "kung-pao-chicken": {
    "summary": "Sichuanimi kukkukuup neqaanik wok-imi siatanik, chilinik panertunik jordnøddinillu nerisassiaq.",
    "body": {
      "overview": "Kukkukuup neqaa mikisunngorlugu aggugaq mamarsaatissanik miseqqamillu seernartumik tungusunnittumillu akullugu sukkasuumik siarneqartarpoq.",
      "history": "Gong bao ji ding Sichuanimi nerisassiat ileqquusut ilagaat nunanilu allani neriniartarfinni assigiinngitsumik sananeqartarluni.",
      "flavor": "Kimittoq qaqqortarissatut mamaqartoq, seernartoq sichuanpeberimillu qasilinnermik malugisaqartitsisoq.",
      "technique": "Wok kissartinnginnerani akussat tamaasa piareersakkit.",
      "essentials": [
        "500 g kukkukuup siffia saaneqanngitsoq",
        "60 g jordnødder",
        "chili panertoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30",
        "ingredients": [
          "500 g kukkukuup siffia saaneqanngitsoq",
          "60 g jordnødder",
          "chili panertoq",
          "1 tsk sichuanpeber",
          "2 ss sojasovs",
          "1 ss riseddike qernertoq",
          "1 tsk sioraasat",
          "majsstivelse",
          "forårsløg",
          "uulia"
        ],
        "steps": [
          "Kukkukuup neqaa mikisunngorlugu aggoruk sojasovs-imik annikitsumik stivelse-millu akuliullugu.",
          "Eddike, sioraasat sojasovs-ilu sinneruttoq akulerutikkit.",
          "Chili sichuanpeberilu sivikitsumik siakkit kukkukuullu neqaa akuliullugu uulluarsimaleqqissaartillugu.",
          "Miseqqaq, forårsløg jordnødderilu akuliukkit."
        ]
      },
      "variants": [
        "Neriniartarfiit paprika-mik imaluunniit naatitanik allanik akuliussisarput."
      ],
      "serving": [
        "Riisit aalamik uutat ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Chili panertoq ikuallatsinnaveersaaruk."
      ]
    }
  },
  "chow-mein": {
    "summary": "Kinami qajuusanik nudlit siatat naatitanik piumagaannilu neqimik akullit.",
    "body": {
      "overview": "Nudlit sojasovs-imik illulerutinillu akullugit siarneqartarput, aqitsuusinnaallutik seqummarissuusinnaallutilluunniit.",
      "history": "Chow mein Kinami nunanilu allani kinesiskinik neriniartarfinni assigiinngitsorpassuarnik sanariaaseqarpoq.",
      "flavor": "Siatamik taratsunillu mamaqartoq mamarsaatilillu.",
      "technique": "Nudlit aqiliallatsillugit uukkit immikkoortukkaarlugillu siarlugit.",
      "essentials": [
        "350 g mannilinnik nudlit",
        "250 g kukkukuup neqaa",
        "150 g kål"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30",
        "ingredients": [
          "350 g mannilinnik nudlit",
          "250 g kukkukuup neqaa",
          "150 g kål",
          "1 gulerod",
          "bønnespirer",
          "2 ss sojasovs",
          "1 ss østerssovs",
          "uulia"
        ],
        "steps": [
          "Nudlit puuani ilitsersuut naapertorlugu uukkit imialu kuutsillugu.",
          "Naatitat kukkukuullu neqaa saattunngorlugit aggukkit.",
          "Kukkukuup neqaa uulluarsimaleqqissaartillugu siaguk naatitallu akuliullugit.",
          "Nudlit miseqqallu akuliukkit assut kissartumi sukkasuumik siarlugit."
        ]
      },
      "variants": [
        "Nudlit seqummarissut, imarmiunik imaluunniit tofu-mik akullit."
      ],
      "serving": [
        "Wok-imit ingerlaannaq sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Siatsivik ulikkaavinnaveersaaruk nudlit aalamik uunneqalernaveersaartillugit."
      ]
    }
  },
  "wonton-soup": {
    "summary": "Kinami suppaliaq qajulik naqittakkamik puussianik mikisunik imalinnik akulik.",
    "body": {
      "overview": "Wontonip saattortai saattut neqimik imaluunniit raajanik immerneqartarput uunneqarlutillu.",
      "history": "Wontonsuppe Kinami sumiiffinni assigiinngitsuni ileqquuvoq, ilaatigut kantonesiskimik nudlinik suppaliornermi.",
      "flavor": "Sakkukitsumik mamaqartoq mamarsaatilik, puussianik aqitsunik akulik.",
      "technique": "Naqittakkap sinaavi matulluakkit qajoq ersarissuutiinnarniarukku wontonit immikkut uullugit.",
      "essentials": [
        "24 wontonark",
        "250 g puulukip neqaa aserortigaq",
        "100 g raajat"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "24 wontonark",
          "250 g puulukip neqaa aserortigaq",
          "100 g raajat",
          "ingefær",
          "sojasovs",
          "1 l kukkukuup qajua",
          "pak choi",
          "forårsløg"
        ],
        "steps": [
          "Raajat mikisunngorlugit aggukkit neqimut, ingefær-imut sojasovs-imullu akuliullugit.",
          "Wontonip saattortai immikkit sinaavi imermik annikitsumik matullugit.",
          "Wontonit imaat uulluarsimaleqqissaartillugit uukkit.",
          "Qajoq pak choi-mik akullugu kissaguk wontonit suppamut ikillugit forårsløg-ilu ilagalugu sassaalliutigalugu."
        ]
      },
      "variants": [
        "Hongkong-stil amerlanertigut mannilinnik nudlinik saattunik sassaalliutigineqartarpoq."
      ],
      "serving": [
        "Forårsløg piumagaannilu chiliuulia ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Naqittakkap saattortai annertuallaamik immernaveersaakkit."
      ]
    }
  },
  "sweet-and-sour-pork": {
    "summary": "Kinami puulukip neqaa seqummarissunngorlugu siataq miseqqamik tungusunnittumik seernartumillu akulik.",
    "body": {
      "overview": "Neqi aggugaq qallerlugu siarneqartarpoq, miseqqamut naatitanullu sukkasuumik akoorneqarluni.",
      "history": "Kantonesiskimik gu lou yuk nunani assigiinngitsuni kinesiskinik neriniartarfinni ilisimaneqarpoq.",
      "flavor": "Tungusunnittoq, seernartoq seqummarissorlu, neqi isugutattoq.",
      "technique": "Neqi aatsaat sassaalliutilinngitsiarlugu miseqqamut akuliuguk.",
      "essentials": [
        "500 g puulukip neqaa aggugaq",
        "1 mannik",
        "majsstivelse"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40",
        "ingredients": [
          "500 g puulukip neqaa aggugaq",
          "1 mannik",
          "majsstivelse",
          "1 paprika",
          "1 uanitsoq",
          "150 g ananas",
          "3 ss eddike",
          "2 ss sioraasat",
          "2 ss ketchup",
          "uulia"
        ],
        "steps": [
          "Neqi mannimut stivelse-mullu misutsiguk.",
          "Immikkoortukkaarlugu kajortillunilu uulluarsimaleqqissaarnissaata tungaanut siaguk.",
          "Paprika uanitsorlu siakkit ananas, eddike, sioraasat ketchup-ilu akuliullugit.",
          "Miseqqaq kinilaarserlugu qalaartiguk neqilu sassaalliutilinngitsiarlugu akuliullugu."
        ]
      },
      "variants": [
        "Kukkukuup neqaanik imaluunniit inerititanik allanik akullit. Ananas pisariaqanngilaq."
      ],
      "serving": [
        "Riisit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Neqi seqummarissoq miseqqami sivisuumik uninngaannartinnaveersaaruk."
      ]
    }
  },
  "char-siu": {
    "summary": "Kantonesiskimik puulukip neqaa kissarsuutikkut siataq tungusunnittumik qillalasumillu glaseringilik.",
    "body": {
      "overview": "Neqi sojasovs-imik mamarsaatissanillu marinadelersorneqartarpoq siatinnagu.",
      "history": "Char siu kantonesiskimik siu mei-mik neqinik siatanik nerisassiornermut ilaavoq.",
      "flavor": "Tungusunnittoq tarajortoq, mamarsaatilik siatamillu mamaqartoq.",
      "technique": "Neqi siannerup naalernerani glaseringileruk sukkut ikuallatsinnagit.",
      "essentials": [
        "700 g puulukip qungasiata neqaa",
        "2 ss hoisinsovs",
        "2 ss sojasovs"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunnera 1 + marinadelersuineq",
        "ingredients": [
          "700 g puulukip qungasiata neqaa",
          "2 ss hoisinsovs",
          "2 ss sojasovs",
          "1 ss honning",
          "1 tsk five spice",
          "hvidløg"
        ],
        "steps": [
          "Marinade akuleruguk ilaat neqimut attuutsinnagu glaseringimut immikkoortillugu.",
          "Neqi nillataartitsivimmi nalunaaquttap akunnerini arlalinni marinadelersoruk.",
          "Ristimi 200 °C-mi siaguk neqip qeqqa minnerpaamik 63 °C-nngornissaata tungaanut. Minnerpaamik minutsit pingasut uninngatiguk.",
          "Siannerup naalernerani glasering immikkoortitaq taniguk neqilu saattunngorlugu aggorlugu."
        ]
      },
      "variants": [
        "Puulukip neqaa assigiinngitsuneersoq sukkullu assigiinngitsut atorneqartarput."
      ],
      "serving": [
        "Riisit, nudlit imaluunniit bao ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Marinade neqimut uunneqanngitsumut attuussimasoq glaseringitut piareeriikkatut atornaveersaaruk."
      ]
    }
  },
  "dan-dan-noodles": {
    "summary": "Sichuanimi nudlit chiliuuliallit, neqimik mamarsaatitalimmik miseqqamillu akullit.",
    "body": {
      "overview": "Qajuusanik nudlit miseqqamut kimittoq-mut neqimullu aserortikkamut siatamut akoorneqartarput.",
      "history": "Nerisassiaq Sichuanimi aqqusinerni nerisassiornermut nudlinillu sanariaatsinut attuumassuteqarpoq.",
      "flavor": "Kimittoq tarajortoq qaqqortarissatut mamaqartoq, sichuanpeberillu malugisinnaassusermik annikitsumik allanngortitsineranik akulik.",
      "technique": "Nudlit kissartut ilanngutinnginnerani miseqqaq skålimi akuleruguk.",
      "essentials": [
        "300 g qajuusanik nudlit",
        "200 g puulukip neqaa aserortigaq",
        "2 ss chiliuulia"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "300 g qajuusanik nudlit",
          "200 g puulukip neqaa aserortigaq",
          "2 ss chiliuulia",
          "2 ss sesampasta",
          "sojasovs",
          "sichuanpeber",
          "sennepsblade syltet"
        ],
        "steps": [
          "Neqi aserortigaq sennepsblade-nik aggukkanik akullugu uulluarsimaleqqissaartillugu siaguk.",
          "Chiliuulia, sesampasta, sojasovs sichuanpeberilu akulerutikkit.",
          "Nudlit uukkit imermik uutsivigineqarsimasumik annikitsumik toqqortaqarit.",
          "Miseqqaq, nudlit neqilu skålinut agguakkit."
        ]
      },
      "variants": [
        "Qajunerusumik imaluunniit neqitaqanngitsumik sanaat."
      ],
      "serving": [
        "Forårsløg ilagalugu sassaalliutigiuk nerinnginninnilu akulerullugit."
      ],
      "commonMistakes": [
        "Sesampasta annertuallaamik akuliunnaveersaaruk chilip mamarsaatissallu mamassusiat tungaannarsinnginniassammat."
      ]
    }
  },
  "peking-duck": {
    "summary": "Kinami qiterliaq siataq amia seqummarissoq, amerlanertigut pandekaginik saattunik ilallugu sassaalliutigineqartartoq.",
    "body": {
      "overview": "Amia siatinnagu panersarneqartarpoq qaava seqummarissunngorniassammat.",
      "history": "Pekingand pingaartumik Beijingimi neriniartarfiit ileqquinut attuumassuteqarpoq.",
      "flavor": "Qiterliap neqaa mamassusilik, amia seqummarissoq miseqqarlu tungusunnilaarluni.",
      "technique": "Qiterliaq nillataartitsivimmi qalleqqanagu panersaruk ristimilu siarlugu.",
      "essentials": [
        "1 qiterliaq ilivitsoq",
        "taratsut",
        "Kinami pandekagit saattut"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2–3 + unnuaq naallugu panersaaneq",
        "ingredients": [
          "1 qiterliaq ilivitsoq",
          "taratsut",
          "Kinami pandekagit saattut",
          "agurki",
          "forårsløg",
          "bønnesovs tungusunnittoq"
        ],
        "steps": [
          "Qiterliaq panerseqqissaaruk taratserlugulu.",
          "Unnuaq naallugu nillataartitsivimmi qalleqqanagu uninngatiguk.",
          "Ristimi 180 °C-mi siaguk uulluarsimaleqqissaartillugu, neqip issunersaani minnerpaamik 74 °C.",
          "Neqi aggoruk pandekagit illulerutillu ilagalugit sassaalliutigalugu."
        ]
      },
      "variants": [
        "Angerlarsimaffimmi sanariaatsimi ileqquusumik kissarsuutikkut siariaaseq pisariillisaataavoq."
      ],
      "serving": [
        "Agurki, forårsløg bønnesovs-ilu tungusunnittoq ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Amia seqummarissoq poortornaveersaaruk aalamit aqilinaveersaartillugu."
      ]
    }
  },
  "xiaolongbao": {
    "summary": "Kinami naqittakkamik puussiat aalamik uutat neqimik imallit qajumillu kissartumik ilullit.",
    "body": {
      "overview": "Qajoq aalajangersisimasoq imaanut akoorneqartarpoq aalamillu uutsinermi aatsinneqarluni.",
      "history": "Xiaolongbao pingaartumik Jiangnan-imut Shanghai-llu eqqaanut attuumassuteqarpoq.",
      "flavor": "Isugutattoq sakkukitsumik mamarsaatilik umamimillu akulik.",
      "technique": "Qajoq gelé-nngorsimasoq nillortilluakkit naqittakkallu sinaavi mianersortumik matullugit.",
      "essentials": [
        "300 g qajuusat",
        "150 ml imeq, miss.",
        "300 g puulukip neqaa aserortigaq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 90 + qajup nillortinneqarnera",
        "ingredients": [
          "300 g qajuusat",
          "150 ml imeq, miss.",
          "300 g puulukip neqaa aserortigaq",
          "200 g qajoq gelé aalajangersisimasoq",
          "ingefær",
          "sojasovs",
          "forårsløg"
        ],
        "steps": [
          "Qajuusat imerlu naqillugit manissunngorlugit naqittagaliarikkit qasuersertillugulu.",
          "Neqi mamarsaatissanut qajumullu gelé-nngorsimasumut nillertumut aggukkamut akuliuguk.",
          "Naqittagaq mikisunngorlugu saatsunngorlugulu ammalortuliariuk, immerlugit sinaavi peqittarlugit matullugit.",
          "Kurvimi aalamik uukkit neqimik imaat uulluarsimaleqqissaartillugit."
        ]
      },
      "variants": [
        "Saattuaqimik puulukillu neqaanik akullit aamma sananeqartarput."
      ],
      "serving": [
        "Eddike qernertoq ingefærilu ilagalugit sassaalliutigiuk, qajoq kissartoq nillorseeqqaartillugu nerilinnginnermi."
      ],
      "commonMistakes": [
        "Qajoq imerpalasoq imassatut atornaveersaaruk naqittagarlu putunaveersaarlugu."
      ]
    }
  },
  "banh-cuon": {
    "summary": "Riisinik saattut aalamik uutat, amerlanertigut puulukip neqaanik svampinillu imallit.",
    "body": {
      "overview": "Riisinik saattut aqitsut neqimik siatamik svampinillu mikisunngorlugit aggukkanik immerneqartarput.",
      "history": "Nerisassiaq pingaartumik Vietnamip avannaani ullaakkorsiutitut ilisimaneqarpoq.",
      "flavor": "Aqitsoq sakkukitsumillu mamaqartoq, mamarsaatilik, miseqqaq tarajorlunilu seernartoq.",
      "technique": "Akussat saattut sivikitsumik aalamik uukkit. Angerlarsimaffimmi siatsivik matulik atorneqarsinnaavoq.",
      "essentials": [
        "150 g riisinik qajuusaliaq",
        "50 g tapiokastivelse",
        "450 ml imeq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "150 g riisinik qajuusaliaq",
          "50 g tapiokastivelse",
          "450 ml imeq",
          "250 g puulukip neqaa aserortigaq",
          "30 g træsvampe panertut (wood ear)",
          "uanitsoq",
          "uulia"
        ],
        "steps": [
          "Qajuusat, stivelse imerlu akulerutikkit akussallu qasuersertillugit.",
          "Svampit imermut kinikkit uanitsorlu neqilu akullugit uulluarsimaleqqissaartillugit siarlugit.",
          "Akussat saattumik siatsivimmut uuliamik annikitsumik tanitamut kuikkit matullugu aalamik uullugit saattortaq aalajangersimalernissaata tungaanut.",
          "Saattortaq mianersortumik qaqiguk immerlugulu imullugu."
        ]
      },
      "variants": [
        "Bánh cuốn neqitaqarnani aamma sassaalliutigineqarsinnaavoq."
      ],
      "serving": [
        "Skalotteløg siataq nước chấm-ilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Riisinik saattut seqummarissunngornissaasa tungaanut siatinaveersaakkit."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
