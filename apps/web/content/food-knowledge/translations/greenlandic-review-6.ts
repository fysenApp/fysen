import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts with provisional loanwords.
// Native linguistic and culinary review required before any display or runtime activation.
export const greenlandicArticleReview6 = {
  "green-curry": {
    "summary": "Thailandimi curry qorsuk chilipastamik qorsummik kokosillu immuanik akulik.",
    "body": {
      "overview": "Currypasta qorsuk chilimik, citrongræs-imik naasunillu mamarsaatitalik.",
      "history": "Kaeng khiao wan Thailandimi curry-tut ilisimaneqarpoq.",
      "flavor": "Kinertoq, mamarsaatilik sakkortuumillu mamaqartoq.",
      "technique": "Currypasta kokosip immuanik sinneruttumik akuliutinnginnerani siaguk.",
      "essentials": [
        "400 ml kokosip immua",
        "2 ss currypasta qorsuk",
        "400 g kukkukuup neqaa"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "400 ml kokosip immua",
          "2 ss currypasta qorsuk",
          "400 g kukkukuup neqaa",
          "200 g aubergine",
          "fiskesovs",
          "thaibasilikum"
        ],
        "steps": [
          "Currypasta kokosip immuanik annikitsumik akullugu siaguk.",
          "Kokosip immua sinneruttoq kukkukuullu neqaa akuliukkit.",
          "Aubergine ilanngullugu sakkukitsumik qalaartiguk, kukkukuup neqaa uulluarsimaleqqissaartillugu.",
          "Fiskesovs basilikumilu atorlugit mamassusaa naleqqussaruk."
        ]
      },
      "variants": [
        "Tofu-mik aalisakkanilluunniit akullit."
      ],
      "serving": [
        "Jasminriisit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Basilikum sivisuallaamik uunnaveersaaruk."
      ]
    }
  },
  "pad-kra-pao": {
    "summary": "Thailandimi wok-imi nerisassiaq hellig basilikum-imik, chilimik hvidløgimillu akulik.",
    "body": {
      "overview": "Neqi aserortigaq mamarsaatissat miseqqallu peqatigalugit sukkasuumik siarneqartarpoq.",
      "history": "Thailandimi ulluinnarni aqqusinernilu nerisassiat nalinginnaasut ilagaat.",
      "flavor": "Kimittoq, tarajortoq naasunillu mamaqartoq.",
      "technique": "Assut kissartumi siaguk basilikum-ilu kingusinnerusukkut akuliullugu.",
      "essentials": [
        "400 g neqi aserortigaq",
        "4 fed hvidløg",
        "chili mamassuseq naapertorlugu"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 2–4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "400 g neqi aserortigaq",
          "4 fed hvidløg",
          "chili mamassuseq naapertorlugu",
          "hellig basilikum (holy basil)",
          "1 ss fiskesovs",
          "1 ss østerssovs",
          "riisit"
        ],
        "steps": [
          "Hvidløg chili-lu aggukkat sukkasuumik siakkit.",
          "Neqi akuliuguk uulluarsimaleqqissaartillugu siarlugu.",
          "Miseqqat atorlugit mamassusaa naleqqussaruk.",
          "Basilikum aatsaat sassaalliutilinngitsiarlugu akuliuguk."
        ]
      },
      "variants": [
        "Kukkukuup neqaanik, puulukip neqaanik imaluunniit tofu-mik akullit."
      ],
      "serving": [
        "Riisit piumagaannilu mannik siataq ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Hellig basilikum basilikum nalinginnaasoq tungusunnittoq paarlaatinaveersaakkit."
      ]
    }
  },
  "bun-cha": {
    "summary": "Vietnamimi puulukip neqaa grilligaq riisinik nudlitalik, naasunik miseqqamillu misugassamik akulik.",
    "body": {
      "overview": "Neqi grilligaq fiskesovs-imik tungusunnittumik seernartumillu miseqqalerlugu sassaalliutigineqartarpoq.",
      "history": "Bún chả pingaartumik Hanoimut attuumassuteqarpoq.",
      "flavor": "Pujoqqap mamassusia, tungusunnittoq seernartorlu nutaamillu mamaqartoq.",
      "technique": "Neqi immikkoortukkaarlugu grilliguk.",
      "essentials": [
        "400 g puulukip neqaa",
        "200 g riisinik nudlit",
        "fiskesovs"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 2–4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "400 g puulukip neqaa",
          "200 g riisinik nudlit",
          "fiskesovs",
          "lime",
          "sioraasat",
          "hvidløg",
          "naasut nutaat"
        ],
        "steps": [
          "Neqi fiskesovs-imik, hvidløg-imik sioraasanillu annikitsunik marinadeleruk.",
          "Grilliguk uulluarsimaleqqissaartillugu.",
          "Nudlit uukkit.",
          "Fiskesovs, lime, imeq sioraasallu misugassamut miseqqanngorlugit akulerutikkit."
        ]
      },
      "variants": [
        "Neqimik ammalortuliat puulukillu neqaa saattunngorlugu aggugaq ataatsimoortinneqarsinnaapput."
      ],
      "serving": [
        "Nudlit, naasut neqilu miseqqaq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Miseqqamut fiskesovs annertuallaamik akuliunnaveersaaruk."
      ]
    }
  },
  "vietnamese-spring-rolls": {
    "summary": "Vietnamimi forårsruller nutaat riisinik pappialamik poortukkat.",
    "body": {
      "overview": "Gỏi cuốn amerlanertigut riisinik nudlinik, raajanik, naasunik salaatimillu immerneqartarpoq.",
      "history": "Riisinik pappialamik imusat nutaat Vietnamimi nerisassiornermi ilisimaneqarput.",
      "flavor": "Nutaamik mamaqartoq aqitsorlu, naatitat seqummarillutik.",
      "technique": "Riisinik pappialaq sivikitsumik isugutseruk sukangallugulu imullugu.",
      "essentials": [
        "12 riisinik pappialat",
        "200 g raajat uutat",
        "100 g riisinik nudlit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 2–4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "12 riisinik pappialat",
          "200 g raajat uutat",
          "100 g riisinik nudlit",
          "salaati",
          "mynte",
          "agurki"
        ],
        "steps": [
          "Nudlit uullugit nillortikkit.",
          "Naatitat aggorukkit.",
          "Riisinik pappialat ataasiakkaarlugit isugutsertikkit.",
          "Imai ilillugit imukkit."
        ]
      },
      "variants": [
        "Tofu imaluunniit puulukip neqaa uutaq imassatut atorneqarsinnaavoq."
      ],
      "serving": [
        "Jordnøddesovs imaluunniit fiskesovs-imik miseqqaliaq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Riisinik pappialat sivisuallaamik imermut kinisinaveersaakkit."
      ]
    }
  },
  "bibimbap": {
    "summary": "Koreami riisinik nerisassiaq naatitanik, gochujang-imik amerlanertigullu mannimik imaluunniit neqimik akulik.",
    "body": {
      "overview": "Akussat immikkut piareersarneqartarput, nerrivimmilu riisinut akulerunneqarlutik.",
      "history": "Bibimbap sumiiffinni assigiinngitsunik sanariaaseqarpoq, ilaatigut Jeonju-mi.",
      "flavor": "Kimittoq, qaqqortarissatut nutaamillu mamaqartoq, naatitat assigiinngitsumik mamassuseqarlutik.",
      "technique": "Naatitat immikkut siakkit imaluunniit sivikitsumik uullugit.",
      "essentials": [
        "400 g riisit uutat",
        "200 g spinat",
        "2 gulerødder"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "400 g riisit uutat",
          "200 g spinat",
          "2 gulerødder",
          "150 g bønnespirer",
          "4 manniit",
          "gochujang",
          "sesamuulia"
        ],
        "steps": [
          "Naatitat immikkut piareersakkit sesamuulialu atorlugu mamassusaat naleqqussarlugu.",
          "Manniit piumasaq naapertorlugu siakkit.",
          "Riisit kissartut skålinut agguakkit naatitat manniillu qaavanut ilillugit.",
          "Gochujang ilagalugu sassaalliutigiuk nerinnginnermilu akulerullugit."
        ]
      },
      "variants": [
        "Dolsot bibimbap ujaqqamik skålimi kissartumi sassaalliutigineqartarpoq."
      ],
      "serving": [
        "Kimchi ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Naatitat tamarmik aqippallaalinnginnissaat isumagiuk."
      ]
    }
  },
  "bulgogi": {
    "summary": "Koreami nersussuup neqaa saattunngorlugu aggugaq marinadeligaq, siataq imaluunniit grilligaq.",
    "body": {
      "overview": "Sojasovs, hvidløg, sioraasat sesamuuliallu neqimut immikkut mamassuseqartitsipput.",
      "history": "Bulgogi Koreami grillikkanik nerisassiornermi ilisimaneqarpoq.",
      "flavor": "Tungusunnilaarpoq, tarajorluni siatamillu mamaqarluni.",
      "technique": "Neqi ipaasai akimorlugit saattunngorlugu aggoruk immikkoortukkaarlugulu siallugu.",
      "essentials": [
        "500 g nersussuup neqaa",
        "3 ss sojasovs",
        "1 ss sioraasat"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 25 + marinadelersuineq",
        "ingredients": [
          "500 g nersussuup neqaa",
          "3 ss sojasovs",
          "1 ss sioraasat",
          "2 fed hvidløg",
          "1 ss sesamuulia",
          "1 pære mikisoq",
          "forårsløg"
        ],
        "steps": [
          "Pære aserortiguk marinade-lu akulerullugu.",
          "Neqi saattunngorlugu aggoruk nillataartitsivimmilu minutsit 30 marinadelugu.",
          "Immikkoortukkaarlugu siaguk uulluarsimalernissaata tungaanut.",
          "Forårsløg qaavanut iliguk."
        ]
      },
      "variants": [
        "Puulukip neqaanik imaluunniit kimittumik marinadelikkat aamma sananeqartarput."
      ],
      "serving": [
        "Riisit, salaatip pilutai banchan-ilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Siatsivik ulikkaavinnaveersaaruk."
      ]
    }
  },
  "japchae": {
    "summary": "Koreami sød kartoffel-ip stivelse-anik nudlit ersittut, naatitanik sojasovs-imillu sesamuulialimmik akullit.",
    "body": {
      "overview": "Nudlit naatitanut siatanut piumagaannilu neqimut akoorneqartarput.",
      "history": "Japchae Koreami nalliuttorsiornerni ulluinnarnilu nerineqartarpoq.",
      "flavor": "Nudlit nikerarsinnaasut, tungusunnilaarneq sesamillu mamassusia.",
      "technique": "Naatitat immikkut piareersakkit ilusaat attatiinnarniarlugu.",
      "essentials": [
        "200 g dangmyeon",
        "1 gulerod",
        "1 uanitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "200 g dangmyeon",
          "1 gulerod",
          "1 uanitsoq",
          "150 g spinat",
          "100 g svampit",
          "3 ss sojasovs",
          "sesamuulia",
          "sioraasat"
        ],
        "steps": [
          "Nudlit puuani ilitsersuut naapertorlugu uukkit.",
          "Uanitsoq, gulerod svampillu siakkit. Spinat sivikitsumik uuguk.",
          "Nudlit naatitanut, sojasovs-imut sioraasanullu annikitsunut akuliukkit.",
          "Sesamuuliamik mamassusaa naleqqussaruk."
        ]
      },
      "variants": [
        "Nersussuup neqaanik akullit imaluunniit neqitaqanngitsut."
      ],
      "serving": [
        "Oqortumik kissartillugu imaluunniit inip kissassusiani nerisassat ilaattut sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Nudlit ersittut sivisuallaamik uunnaveersaakkit."
      ]
    }
  },
  "kimchi-jjigae": {
    "summary": "Koreami kimchimik fermenterikkamik, tofu-mik amerlanertigullu puulukip neqaanik igaliaq.",
    "body": {
      "overview": "Kimchi sivisuumik fermenterigaq seernartumik, chilimik umamimillu mamassuseqartitsivoq.",
      "history": "Kimchi jjigae Koreami angerlarsimaffinni nalinginnaasumik nerineqartarpoq.",
      "flavor": "Seernartoq, kimittoq kinertorlu.",
      "technique": "Kimchi fermenteriilluarsimasoq atoruk igarlu sakkukitsumik qalaartiguk.",
      "essentials": [
        "300 g kimchi",
        "200 g tofu",
        "200 g puulukip neqaa"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "300 g kimchi",
          "200 g tofu",
          "200 g puulukip neqaa",
          "500 ml qajoq",
          "1 uanitsoq",
          "gochugaru"
        ],
        "steps": [
          "Puulukip neqaa kimchi-lu sivikitsumik siakkit.",
          "Qajoq, uanitsoq chili-lu mamassuseq naapertorlugu akuliukkit.",
          "Neqi uulluarsimaleqqissaartillugu sakkukitsumik qalaartiguk.",
          "Tofu kingusinnerusukkut akuliuguk."
        ]
      },
      "variants": [
        "Tunimik akullit imaluunniit neqitaqanngitsut."
      ],
      "serving": [
        "Riisit nerisassiallu mikisut ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Kimchip qajua misileqqaarnagu taratsernaveersaaruk."
      ]
    }
  },
  "tteokbokki": {
    "summary": "Koreami riisinik kaagiliat chilimik tungusunnittumik kimittumillu miseqqallit.",
    "body": {
      "overview": "Riisinik kaagiliat takisuut gochujang-imik miseqqami uunneqartarput.",
      "history": "Aappalaartoq kimittorlu Koreami aqqusinerni nerisassiatut ilisimaneqarpoq.",
      "flavor": "Sukangalaartoq, aqitsoq tungusunnittumillu kimittoq.",
      "technique": "Riisinik kaagiliat aqilinissaasa miseqqallu kinernissaata tungaanut sakkukitsumik qalaartikkit.",
      "essentials": [
        "400 g Koreami riisinik kaagiliat",
        "500 ml qajoq",
        "2 ss gochujang"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "400 g Koreami riisinik kaagiliat",
          "500 ml qajoq",
          "2 ss gochujang",
          "1 ss sioraasat",
          "1 ss sojasovs",
          "forårsløg"
        ],
        "steps": [
          "Riisinik kaagiliat pisariaqarpata puuani ilitsersuut naapertorlugu imermut kinikkit.",
          "Qajoq gochujang, sioraasat sojasovs-ilu akullugit qalaartiguk.",
          "Riisinik kaagiliat akuliukkit aqilinissaasa tungaanut aalatillugit sakkukitsumik qalaartillugit.",
          "Forårsløg qaavanut iliguk."
        ]
      },
      "variants": [
        "Gungjung tteokbokki sojasovs-imik tunngavilimmik miseqqalerneqartarpoq."
      ],
      "serving": [
        "Aalisakkanik kaagiliat imaluunniit mannik uutaq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Riisinik kaagiliat aqilinissaasa siorna miseqqap panernissaa pinaveersaaruk."
      ]
    }
  },
  "samgyeopsal": {
    "summary": "Koreami puulukip naavata neqaa saattunngorlugu aggugaq grilligaq.",
    "body": {
      "overview": "Neqi nerrivimmi grillinneqakkajuppoq salaatip pilutai illulerutillu peqatigalugit nerineqartarluni.",
      "history": "Samgyeopsal Koreami ataatsimoorluni grillinermik nerisassiornermi nalinginnaavoq.",
      "flavor": "Mamassusilik siatamillu mamaqartoq, illulerutit nutaat mamassusiannik tapertalik.",
      "technique": "Neqi immikkoortukkaarlugu grilliguk orsualu kuutsillugu.",
      "essentials": [
        "600 g puulukip naavata neqaa saattunngorlugu aggugaq",
        "salaatip pilutai",
        "hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 30–45",
        "ingredients": [
          "600 g puulukip naavata neqaa saattunngorlugu aggugaq",
          "salaatip pilutai",
          "hvidløg",
          "ssamjang",
          "kimchi",
          "riisit"
        ],
        "steps": [
          "Neqi grillimi imaluunniit siatsivimmi kissartumi uulluarsimaleqqissaartillugu siaguk.",
          "Killeqanngitsumik nerisinnaasunngorlugit qiuutinik imaluunniit savimmik saligaatsumik aggoruk.",
          "Neqi, ssamjang illulerutillu salaatip pilutaanut ilikkit.",
          "Ingerlaannaq sassaalliutigiuk."
        ]
      },
      "variants": [
        "Neqip issussusia assigiinngissinnaavoq, marinadelernagulu sassaalliutigineqarsinnaavoq."
      ],
      "serving": [
        "Kimchi, riisit hvidløgilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Neqimut uunneqanngitsumut uutaasumullu atortut taakku atorneqassanngillat errortunngikkaanni."
      ]
    }
  },
  "banh-xeo": {
    "summary": "Vietnamimi riisinik pandekage seqummarissoq gurkemejelik, bønnespirerilik amerlanertigullu raajalik imaluunniit puulukip neqitalik.",
    "body": {
      "overview": "Akussat imerpalasut saatsunngorlugit seqummarissunngorlugit siarneqartarput imaanut peqinneqarlutik.",
      "history": "Nerisassiaq Vietnamimi sumiiffinni assigiinngitsunik sanariaaseqarpoq.",
      "flavor": "Seqummarissoq, sakkukitsumik mamarsaatilik naasunillu nutaanik mamaqartoq.",
      "technique": "Siatsivik kissartoq akussallu saattunngorlugit atukkit.",
      "essentials": [
        "200 g riisinik qajuusaliaq",
        "300 ml imeq",
        "100 ml kokosip immua"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "200 g riisinik qajuusaliaq",
          "300 ml imeq",
          "100 ml kokosip immua",
          "½ tsk gurkemeje",
          "200 g raajat",
          "150 g bønnespirer",
          "uulia"
        ],
        "steps": [
          "Qajuusat, imeq, kokosip immua gurkemejelu akulerutikkit.",
          "Raajat uulluarsimaleqqissaartillugit siakkit.",
          "Siatsivimmut kissartumut uulialimmut akussat saatsunngorlugit kuikkit.",
          "Raajat bønnespirerillu akuliukkit, seqummarissunngorlugu siaguk peqillugulu."
        ]
      },
      "variants": [
        "Vietnamip qiterpasissuani pandekagit mikisut kujataanilu anginerusut."
      ],
      "serving": [
        "Salaati, naasut nước chấm-ilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Akussat kinerpallaartut atornaveersaakkit."
      ]
    }
  },
  "cao-lau": {
    "summary": "Hội An-imeersoq nudlinik nerisassiaq puulukip neqaanik, naasunik illulerutinillu seqummarissunik akulik.",
    "body": {
      "overview": "Nudlit sukangalaartut qajumik annikitsumik, neqimik mamarsaatitalimmik naatitanillu sassaalliutigineqartarput.",
      "history": "Cao lầu Hội An-imi nerisassiornermut qanimut attuumassuteqarpoq.",
      "flavor": "Tarajortoq naasunillu nutaanik mamaqartoq, aqitsunik seqummarissunillu akulik.",
      "technique": "Nudlit sukangalaartut qajorlu kimittoq atukkit. Angerlarsimaffimmi sanariaaseq ileqquusumut assingusunngortitaavoq.",
      "essentials": [
        "300 g riisinik nudlit issusuut",
        "400 g puulukip neqaa",
        "2 ss sojasovs"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2",
        "ingredients": [
          "300 g riisinik nudlit issusuut",
          "400 g puulukip neqaa",
          "2 ss sojasovs",
          "hvidløg",
          "200 ml qajoq",
          "bønnespirer",
          "naasut mamarsaatissat",
          "riisinik pappialaq seqummarissoq"
        ],
        "steps": [
          "Puulukip neqaa sojasovs, hvidløg qajorlu akullugit matullugu aqilinissaata tungaanut igajuk.",
          "Nudlit puuani ilitsersuut naapertorlugu uukkit.",
          "Neqi aggoruk nudlillu naatitat skålinut agguarlugit.",
          "Qajoq annikitsoq riisinillu pappialaq seqummarissoq ilikkit."
        ]
      },
      "variants": [
        "Angerlarsimaffimmi sanariaatsimi cao lầu nudlii sumiiffimmi sananeqartartut taarsiullugit nudlit pissarsiarineqarsinnaasut atorneqartarput."
      ],
      "serving": [
        "Naasut nutaat lime-lu mamassuseq naapertorlugu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Skåli suppatut qajumik immernaveersaaruk."
      ]
    }
  },
  "com-tam": {
    "summary": "Vietnamimi riisit karrinik avissaarsimasunik sanaat, amerlanertigut puulukip kotelet-ianik grillikkamik illulerutillit.",
    "body": {
      "overview": "Riisit karrilikitsut neqimik, naatitanik syltet-inik fiskesovs-imillu dressing-imik ilallit sassaalliutigineqartarput.",
      "history": "Cơm tấm pingaartumik Vietnamip kujataanut illoqarfimmullu Ho Chi Minh-imut attuumassuteqarpoq.",
      "flavor": "Tungusunnilaarpoq, tarajorluni siatamillu nutaamillu mamaqarluni.",
      "technique": "Neqi marinadelersoruk riisillu immikkut piareersarlugit.",
      "essentials": [
        "300 g riisit karrinik avissaarsimasunik sanaat",
        "4 puulukip kotelet-ii",
        "2 ss fiskesovs"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45 + marinadelersuineq",
        "ingredients": [
          "300 g riisit karrinik avissaarsimasunik sanaat",
          "4 puulukip kotelet-ii",
          "2 ss fiskesovs",
          "1 ss sioraasat",
          "hvidløg",
          "agurki",
          "gulerod syltet"
        ],
        "steps": [
          "Kotelet-it fiskesovs-imik, sioraasanik hvidløg-imillu akullugit nillataartitsivimmi marinadelersukkit.",
          "Riisit puuani ilitsersuut naapertorlugu uukkit.",
          "Neqi uulluarsimalernissaata tungaanut grilliguk.",
          "Agurki, gulerod syltet dressing-ilu ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Manninnik neqimillu pudding aalamik uutaq imaluunniit puulukip amia saattunngorlugu aggugaq aamma illulerutigineqarsinnaavoq."
      ],
      "serving": [
        "Nước chấm forårsløgillu uuliat ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Marinade sukkulik ikuallatsinnaveersaaruk."
      ]
    }
  },
  "bun-rieu": {
    "summary": "Vietnamimi riisinik nudlitalimmik suppaliaq tomatilik amerlanertigut saattuaq-imik imalik.",
    "body": {
      "overview": "Qajoq tomatinit seernassuseqalersarpoq saattuamit imaluunniit imarmiut nerisassaannit mamaqarluni.",
      "history": "Bún riêu Vietnamimi sumiiffinni assigiinngitsunik sanariaaseqarpoq.",
      "flavor": "Seernartoq nutaamillu mamaqartoq umamimillu akulik.",
      "technique": "Tomatinik qajoq sakkukitsumik qalaartiguk saattuamik akussat mianersortumik ikillugit.",
      "essentials": [
        "300 g riisinik nudlit",
        "1 l qajoq",
        "400 g tomatit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "300 g riisinik nudlit",
          "1 l qajoq",
          "400 g tomatit",
          "200 g saattuaqip neqaa",
          "2 manniit",
          "200 g tofu",
          "fiskesovs"
        ],
        "steps": [
          "Tomatit qajumi aqilinissaasa tungaanut uukkit.",
          "Saattuaqip neqaa manninnut akuliuguk immikkoortukkaarlugulu qajumut sakkukitsumik qalaartumut ikillugu.",
          "Manninnik akussat uulluarsimaleqqissaartikkit tofu-lu akuliullugu.",
          "Nudlit immikkut uukkit qajorlu ilagalugu sassaalliutigiuk."
        ]
      },
      "variants": [
        "Sneglinik, tofu-mik imaluunniit neqinik assigiinngitsunik akullit."
      ],
      "serving": [
        "Naasut lime-lu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Saattuamik akussat aalajangersimalernissaanni sakkortuumik aalatinaveersaakkit."
      ]
    }
  },
  "massaman-curry": {
    "summary": "Thailandimi curry kokosip immuanik, naatsiianik, jordnøddinik mamarsaatissanillu akulik.",
    "body": {
      "overview": "Neqi naatsiallu massamanpastamik akulimmi miseqqami kinertumi uunneqartarput.",
      "history": "Massaman Thailandimi curry-tut ileqquuvoq musliminut Asiallu kujataani nerisassiornermut attuumassuteqartoq.",
      "flavor": "Sakkukitsumik kimittoq, tungusunnittoq seernartorlu qaqqortarissanillu mamaqartoq.",
      "technique": "Neqi aqilisinngoreerpat naatsiat ilanngullugit uukkit.",
      "essentials": [
        "500 g nersussuup neqaa igassiaq",
        "400 ml kokosip immua",
        "3 ss massamanpasta"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2",
        "ingredients": [
          "500 g nersussuup neqaa igassiaq",
          "400 ml kokosip immua",
          "3 ss massamanpasta",
          "300 g naatsiiat",
          "1 uanitsoq",
          "50 g jordnødder",
          "tamarind fiskesovs-ilu"
        ],
        "steps": [
          "Currypasta kokosip immuanik annikitsumik akullugu siaguk.",
          "Neqi kokosillu immua sinneruttoq akuliukkit neqip aqilinissaata tungaanut sakkukitsumik qalaartillugu.",
          "Naatsiat uanitsorlu akuliullugit aqilinissaasa tungaanut uukkit.",
          "Tamarind fiskesovs-ilu atorlugit mamassusaa naleqqussaruk, jordnødder qaavanut ilillugit."
        ]
      },
      "variants": [
        "Kukkukuup neqaa tofu-luunniit nersussuup neqaanut taarsiullugu atorneqarsinnaapput."
      ],
      "serving": [
        "Jasminriisit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Naatsiat neqitut sivisutigisumik uunnaveersaakkit."
      ]
    }
  },
  "panang-curry": {
    "summary": "Thailandimi curry kinertoq kokosip immuanik, panang-currypastamik makrutlimep pilutaanik akulik.",
    "body": {
      "overview": "Panang Thailandimi curry-nut allanut naleqqiullugu amerlanertigut kinernerusumik miseqqaqarpoq.",
      "history": "Thailandimi curryliornermi ileqquusumik atorneqartartunut ilaavoq.",
      "flavor": "Kinertoq, tarajortoq tungusunnilaarlunilu mamarsaatilik.",
      "technique": "Kokosip immua mianersortumik annikillisiguk neqi ilanngutinnginnerani.",
      "essentials": [
        "400 g nersussuup neqaa saattunngorlugu aggugaq",
        "400 ml kokosip immua",
        "2 ss panangpasta"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 25–40",
        "ingredients": [
          "400 g nersussuup neqaa saattunngorlugu aggugaq",
          "400 ml kokosip immua",
          "2 ss panangpasta",
          "4 makrutlimeblade",
          "fiskesovs",
          "palmesukker"
        ],
        "steps": [
          "Pasta kokosip immuata kinertortaanut siaguk.",
          "Kokosip immua sinneruttoq akuliuguk miseqqarlu kinilaarserlugu.",
          "Neqi ilannguguk uulluarsimalernissaata tungaanut.",
          "Fiskesovs sukkulu atorlugit mamassusaa naleqqussaruk limep pilutai saattunngorlugit aggukkat qaavanut ilillugit."
        ]
      },
      "variants": [
        "Kukkukuup neqaanik tofu-milluunniit akullit."
      ],
      "serving": [
        "Riisit ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Miseqqaq pisariaqanngitsumik imermik annertuallaamik imerpallaarsertinnaveersaaruk."
      ]
    }
  },
  "som-tam": {
    "summary": "Thailandimi papayamik qorsummik saattunngorlugu aggukkamik salaatiliaq lime-mik, chilimik fiskesovs-imillu akulik.",
    "body": {
      "overview": "Papaya dressing-imut morter-imi aserortikkamut akoorneqartarpoq.",
      "history": "Papayamik qorsummik salaati Laosimi Thailandillu avannaata kangiani ileqquuvoq, sumiiffinnilu assigiinngitsumik sananeqartarluni.",
      "flavor": "Seqummarissoq, seernartoq kimittoq tarajortorlu.",
      "technique": "Dressing morter-imi annikitsumik aserortiguk papaya-lu aserortinngikkaluarlugu akuliullugu.",
      "essentials": [
        "400 g papaya qorsuk",
        "2 lime",
        "2 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 25–40",
        "ingredients": [
          "400 g papaya qorsuk",
          "2 lime",
          "2 fed hvidløg",
          "chili mamassuseq naapertorlugu",
          "2 ss fiskesovs",
          "1 ss palmesukker",
          "cherrytomatit",
          "jordnødder"
        ],
        "steps": [
          "Papaya qalipaajarlugu saattunngorlugu aggoruk.",
          "Hvidløg chili-lu morter-imi aserortikkit.",
          "Lime, fiskesovs sukkulu akuliukkit.",
          "Tomatit, papaya jordnødderilu akuliukkit."
        ]
      },
      "variants": [
        "Som tam Thai aamma aalisakkamik fermenterikkamik akullit."
      ],
      "serving": [
        "Riisit nipittut grillikkallu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Papaya inereersoq tungusunnittoq atornaveersaaruk papayamik qorsummik seqummarissumik salaati kissaatigigukku."
      ]
    }
  },
  "tom-kha-gai": {
    "summary": "Thailandimi kokosip immuanik suppaliaq kukkukuup neqaanik, galangal-imik citrongræs-imillu akulik.",
    "body": {
      "overview": "Kokosip immua kinertussuseqartitsivoq galangal lime-lu immikkut mamassuseqartitsillutik.",
      "history": "Tom kha Thailandimi suppatut ilisimaneqarpoq, gai-lu kukkukuumik isumaqarpoq.",
      "flavor": "Kinertoq, seernartoq mamarsaatilik, chili sakkortunngitsoq.",
      "technique": "Mamarsaatissat qajumi uukkit limep issera aatsaat kingusinnerusukkut akuliullugu.",
      "essentials": [
        "400 g kukkukuup neqaa",
        "400 ml kokosip immua",
        "500 ml qajoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 25–40",
        "ingredients": [
          "400 g kukkukuup neqaa",
          "400 ml kokosip immua",
          "500 ml qajoq",
          "galangal",
          "2 citrongræsstængler",
          "makrutlimeblade",
          "150 g svampit",
          "lime",
          "fiskesovs"
        ],
        "steps": [
          "Qajoq galangal, citrongræs limep pilutaalu akullugit kissaguk.",
          "Kokosip immua, kukkukuup neqaa svampillu akuliukkit.",
          "Kukkukuup neqaa uulluarsimaleqqissaartillugu sakkukitsumik qalaartiguk.",
          "Lime fiskesovs-ilu atorlugit mamassusaa naleqqussaruk."
        ]
      },
      "variants": [
        "Tom kha svampinik imaluunniit imarmiunik akulik."
      ],
      "serving": [
        "Riisit ilagalugit imaluunniit nerisassat allat peqatigalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Galangal ingefær-imik taarsersoraanni mamassusia allanngussaaq."
      ]
    }
  },
  "pad-see-ew": {
    "summary": "Thailandimi riisinik nudlit silittut sojasovs-imik, manninnik naatitanillu akullugit siatat.",
    "body": {
      "overview": "Nudlit sojasovs-imik taartumik wok-imi siarneqartarput, amerlanertigut Kinami broccoli neqilu ilanngullugit.",
      "history": "Thailandimi nudlinik nerisassiornermut ilaavoq Kinami nerisassiornermit sunnerneqarsimasoq.",
      "flavor": "Tarajortoq, tungusunnilaarlunilu siatamillu mamaqartoq.",
      "technique": "Immikkoortut mikisut assut kissartumi siakkit nudlit qaavat kajortinniarlugu.",
      "essentials": [
        "400 g riisinik nudlit silittut",
        "250 g kukkukuup neqaa",
        "2 manniit"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 25–40",
        "ingredients": [
          "400 g riisinik nudlit silittut",
          "250 g kukkukuup neqaa",
          "2 manniit",
          "200 g gai lan",
          "2 ss sojasovs",
          "1 ss sojasovs taartoq",
          "hvidløg",
          "uulia"
        ],
        "steps": [
          "Nudlit puuani ilitsersuut naapertorlugu piareersakkit.",
          "Hvidløg kukkukuullu neqaa siakkit neqi uulluarsimaleqqissaartillugu.",
          "Manniit naatitallu akuliukkit.",
          "Nudlit sojasovs-ilu akuliukkit assut kissartumi sukkasuumik siarlugit."
        ]
      },
      "variants": [
        "Puulukip neqaanik, nersussuup neqaanik imaluunniit tofu-mik akullit."
      ],
      "serving": [
        "Chili eddike-miittoq mamassuseq naapertorlugu ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Wok ulikkaavinnaveersaaruk nudlillu seqummarlutillu nungoqqunagit sakkortuumik aalatinaveersaarlugit."
      ]
    }
  },
  "khao-pad": {
    "summary": "Thailandimi riisit siatat manninnik, naatitanik amerlanertigullu neqimik imaluunniit imarmiunik akullit.",
    "body": {
      "overview": "Riisit uutat mamarsaatissanik siatsivimmi kissartumi siarneqartarput.",
      "history": "Khao pad Thailandimi ulluinnarni neriniartarfiinnilu nalinginnaasumik nerineqartarpoq.",
      "flavor": "Tarajornermik sakkukitsumik mamaqartoq, mamarsaatitalik siataq.",
      "technique": "Riisit nillortitat isumannaatsumik toqqorneqarsimasut atukkit assut kissartumi sukkasuumik siarlugit.",
      "essentials": [
        "600 g riisit uutat",
        "2 manniit",
        "250 g kukkukuup neqaa"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 25–40",
        "ingredients": [
          "600 g riisit uutat",
          "2 manniit",
          "250 g kukkukuup neqaa",
          "2 fed hvidløg",
          "1 uanitsoq",
          "forårsløg",
          "fiskesovs",
          "lime"
        ],
        "steps": [
          "Hvidløg, uanitsoq kukkukuullu neqaa siakkit neqi uulluarsimaleqqissaartillugu.",
          "Manniit akuliukkit aalajangersimalernissaasa tungaanut aalatillugit.",
          "Riisit akuliukkit aalaqalerlutik kissartunngornissaasa tungaanut siarlugit.",
          "Fiskesovs atorlugu mamassusaa naleqqussaruk forårsløg-ilu qaavanut ilillugu."
        ]
      },
      "variants": [
        "Khao pad goong raajalik aamma khao pad gai kukkukuup neqitalik."
      ],
      "serving": [
        "Lime, agurki piumagaannilu chili fiskesovs-imiittoq ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Riisit sivisuumik inip kissassusiani uninngasimasut atornaveersaakkit."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
