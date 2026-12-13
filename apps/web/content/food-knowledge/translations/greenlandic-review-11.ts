import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts with provisional loanwords.
// Native linguistic and culinary review required before any display or runtime activation.
export const greenlandicArticleReview11 = {
  "kabuli-palaw": {
    "summary": "Afghanistanimi riisinik nerisassiaq neqimik aqitsumik, gulerødderinik rosin-inillu akulik.",
    "body": {
      "overview": "Riisit takisuunik karrillit neqip qajuanik mamarsaatitalimmik akullugit aalamik uunneqartarput gulerødderinillu saattunngorlugit aggukkanik siatanik rosin-inillu qaavalersorneqarlutik.",
      "history": "Kabuli palaw Afghanistanimi nunap nerisassaattut isigineqarpoq, nalliuttorsiornernilu sassaalliutigineqakkajulluni.",
      "flavor": "Mamarsaatilik mamassusilik tungusunnilaartorlu.",
      "technique": "Neqi siullermik aqilinissaata tungaanut uuguk riisillu aalamik uullugit, kinertunngortinnaveersaarlugit.",
      "essentials": [
        "400 g basmatiriisit",
        "600 g savaaqqap neqaa",
        "1 uanitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 2",
        "ingredients": [
          "400 g basmatiriisit",
          "600 g savaaqqap neqaa",
          "1 uanitsoq",
          "2 gulerødder",
          "75 g rosinit",
          "kardemomme",
          "spidskommen",
          "uulia",
          "imeq",
          "taratsut"
        ],
        "steps": [
          "Uanitsoq neqilu kajortillugit siakkit imermik mamarsaatissanillu akuliullugit neqi aqilinissaata tungaanut uullugit. Qajoq toqqoruk.",
          "Gulerødder takisuunngorlugit aggukkat rosinillu immikkut uuliamut annikitsumut siakkit.",
          "Riisit errortukkit aqilingajannissaasa tungaanut uullugit, imia kuiguk neqip qaavanut ilillugit qajoq annikitsoq ilanngullugu.",
          "Matulluarlugu sakkukitsumik kissassusilimmi aalamik uukkit. Gulerødder rosinit qaavanut ilillugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Nersussuup neqaa savaaqqap neqaanut taarsiullugu atorneqarsinnaavoq. Qaqqortarissat qaavanut ilineqarsinnaapput."
      ],
      "serving": [
        "Fadimi angisuumi sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Riisit aalamik uunnissaannut pisariaqartumit annertunerusumik qajumik akuliunnaveersaarit."
      ]
    }
  },
  "ashak": {
    "summary": "Afghanistanimi naqittakkamik puussiat uutat porremik imaluunniit gandana-mik imallit.",
    "body": {
      "overview": "Naqittakkamik puussiat saattut hvidløgilimmik jogurtimik neqimillu imaluunniit linsetinik mamarsaatitalimmik miseqqalerlugit sassaalliutigineqakkajupput.",
      "history": "Ashak Afghanistanimi ilisimaneqarluartuuvoq katersuunnernilu angisuuni aamma sassaalliutigineqartarluni.",
      "flavor": "Aqitsoq, naasunik mamaqartoq jogurtimillu seernartoq.",
      "technique": "Porre errortorluakkit naqittakkallu sinaavi matulluarlugit.",
      "essentials": [
        "300 g qajuusat",
        "150 ml imeq",
        "300 g porre"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "300 g qajuusat",
          "150 ml imeq",
          "300 g porre",
          "1 ss uulia",
          "150 g linset aappalaartut panertut",
          "1 uanitsoq",
          "200 g tomatit aggukkat",
          "200 g jogurti",
          "hvidløg",
          "spidskommen"
        ],
        "steps": [
          "Qajuusat imerlu taratsunik annikitsunik akullugit naqillugit manissunngortikkit qasuersertillugillu.",
          "Porre errortoruk mikisunngorlugulu aggoruk uuliamik taratsunillu annikitsunik akuliullugu.",
          "Naqittagaq saatsunngorlugu siaaruk ammalortunik aggoruk porremik immerlugit matulluarlugillu.",
          "Puussiat naqittagaat aqilinissaata tungaanut uukkit. Linset uanitsumik siatamik, tomatinik mamarsaatissanillu akullugit uulluarsimaleqqissaartillugit uukkit.",
          "Hvidløgilik jogurti linsetinillu miseqqaq ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Neqimik miseqqaq aamma nalinginnaavoq. Gandana porremit allaanerusumik mamaqarpoq."
      ],
      "serving": [
        "Mynte panertoq annikitsoq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Puussiat annertuallaamik immernaveersaakkit, porre sioqqanik akulik atornaveersaaruk."
      ]
    }
  },
  "buffalo-wings": {
    "summary": "Kukkukuup suluinit seqummarissunngorlugit siatat kimittumik seernartumillu miseqqallit.",
    "body": {
      "overview": "Suluit siatsivimmi imaluunniit uuliamut qalaartillugit siarneqartarput chilimik miseqqamik kimittumik punnermillu akullugit.",
      "history": "Buffalomi sanariaaseq ilisimaneqartoq Anchor Bar-imut 1960-ikkunni attuumassuteqartinneqarpoq, illoqarfiulli kukkukuup suluinik nerisarnera pisoqaaneruvoq aallaavialu oqallisigineqarpoq.",
      "flavor": "Kimittoq, seernartoq punnermik mamaqartoq qaavalu seqummarissoq.",
      "technique": "Suluit siatinnagit panerseqqissaarukkit aatsaat sassaalliutilinngitsiarlugit miseqqamut akuliullugit.",
      "essentials": [
        "1 kg kukkukuup sului",
        "1 ss uulia",
        "taratsut"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 50",
        "ingredients": [
          "1 kg kukkukuup sului",
          "1 ss uulia",
          "taratsut",
          "80 ml eddike-mik tunngavilimmik chilisovs kimittoq",
          "40 g punneq",
          "selleristænger",
          "blåskimmelost-dip"
        ],
        "steps": [
          "Suluit panersikkit uuliamik taratsunillu akulerullugit stekebrettip qulaani ristimut agguarlugit.",
          "220 °C-mi seqummarissillutillu uulluarsimaleqqissaarnissaasa tungaanut siakkit, neqip issunersaani minnerpaamik 74 °C, kissassusianik uuttuutip saaneq attornagu.",
          "Punneq aatsiguk chilisovs-imullu akuliullugu.",
          "Suluit miseqqamut akuliukkit ingerlaannarlu sassaalliutigiuk."
        ]
      },
      "variants": [
        "Uani kissarsuutikkut sananeqarput, Buffalo wings ileqquusut amerlanertigut uuliamut qalaartillugit siarneqartarput."
      ],
      "serving": [
        "Selleri blåskimmelost-imillu misugassaq ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Suluit seqummarissuutiinnarniaraanni miseqqami sivisuumik uninngaannartinnaveersaakkit."
      ]
    }
  },
  "pulled-pork": {
    "summary": "Puulukip neqaa sivisuumik siataq, ipaasai isugutattut avissaartinneqarsinnaalersimasut.",
    "body": {
      "overview": "Puulukip tuimigut imaluunniit qungasiatigut neqaa sivisuumik iganeqartarpoq ipiutaasai aqilinissaasa tungaanut.",
      "history": "Pulled pork USA-mi barbecue-mik nerisassiornermi ilisimaneqarpoq sumiiffinni assigiinngitsunik miseqqalimmik sanariaaseqarlunilu.",
      "flavor": "Mamassusilik, aqitsoq mamarsaatilik, ileqquusumik pujortitaq pujoqqamik mamaqartoq.",
      "technique": "Neqi orsoqarlunilu ipiutaasalik atoruk, avissaartinneqarsinnaalerlugu aqilisinissaata tungaanut igallugu.",
      "essentials": [
        "1 kg puulukip tuimi imaluunniit qungasiata neqaa",
        "2 tsk paprikap pulveria",
        "1 tsk qasilitsut"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. nalunaaquttap akunneri 5–6",
        "ingredients": [
          "1 kg puulukip tuimi imaluunniit qungasiata neqaa",
          "2 tsk paprikap pulveria",
          "1 tsk qasilitsut",
          "1 tsk hvidløgip pulveria",
          "taratsut",
          "1 dl æblejuice",
          "2 ss æblecidereddike",
          "barbecuesovs mamassuseq naapertorlugu"
        ],
        "steps": [
          "Neqi mamarsaatissanik taniguk.",
          "Ildfast igamut æblejuice eddike-lu ilagalugit ikiguk, matuleruk 150 °C-milu igallugu.",
          "Neqi ipaasai avissaartikkuminarsinissaasa tungaanut uuguk, amerlanertigut nalunaaquttap akunneri 4–6 angissusaa apeqqutaalluni.",
          "Uninngatiguk ajassaatinik avissaartillugu qajoq annikitsoq miseqqarlu toqqagaq akuliullugit."
        ]
      },
      "variants": [
        "Eddike-mik imaluunniit tomatinik miseqqat assigiinngitsunik mamassuseqarput. Kissarsuutikkut aqissusia assigineqarpoq, pujortinneqarnera pinnagu."
      ],
      "serving": [
        "Iffiamut ikillugu kål-imik salaati ilagalugu imaluunniit puuguttami sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Neqi isumannaatsumik minnerpaamik kissassuseqalermat kisiat iganera unitsinnaveersaaruk, aamma aqilisimassaaq."
      ]
    }
  },
  "jambalaya": {
    "summary": "Riisinik nerisassiaq mamarsaatilik, neqimik, naatitanik piumagaannilu imarmiunik akulik.",
    "body": {
      "overview": "Riisit igami ataatsimi mamarsaatissat, qajoq akussallu allat peqatigalugit uunneqartarput.",
      "history": "Jambalaya Louisianami nerisassiornermi pingaaruteqarpoq cajun kreolillu sanariaasii assigiinngillutik.",
      "flavor": "Mamassusilik mamarsaatilillu.",
      "technique": "Qajup annertussusia riisinut naleqqussaruk raajallu uunnerup naalernerani ikillugit.",
      "essentials": [
        "300 g riisit takisuunik karrillit",
        "300 g kukkukuup siffiata neqaa saaneqanngitsoq",
        "150 g andouille imaluunniit pølse alla pujuugaq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 50",
        "ingredients": [
          "300 g riisit takisuunik karrillit",
          "300 g kukkukuup siffiata neqaa saaneqanngitsoq",
          "150 g andouille imaluunniit pølse alla pujuugaq",
          "1 uanitsoq",
          "1 paprika",
          "2 selleristængler",
          "2 fed hvidløg",
          "400 g tomatit",
          "600 ml qajoq, miss.",
          "cajunmamarsaatissat"
        ],
        "steps": [
          "Kukkukuup neqaa pølse-lu igami angisuumi kajortillugit siakkit.",
          "Uanitsoq, paprika, selleri hvidløgilu siakkit.",
          "Tomatit, riisit, qajoq mamarsaatissallu akuliukkit matulerlugu sakkukitsumik qalaartillugu.",
          "Riisit aqilinissaasa kukkukuullu neqaata minnerpaamik 74 °C-nngornissaata tungaanut uukkit, qajup annertussusia pisariaqarpat naleqqussarlugu."
        ]
      },
      "variants": [
        "Kreolit sanariaasianni tomatit atorneqakkajupput cajunit sanariaasaasa ilarpassuini atorneqarnatik."
      ],
      "serving": [
        "Puuguttani itisuuni forårsløg qaavanut ilillugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Qajumik annertuallaamik akuliunnaveersaarit riisit kinertunngoqqunagit."
      ]
    }
  },
  "gumbo": {
    "summary": "Louisianami igaliaq imaluunniit suppaliaq kinertoq, amerlanertigut qajuusanik kinersaatilik, neqimik imaluunniit imarmiunik akulik.",
    "body": {
      "overview": "Qajoq naatitanik mamarsaatitalinnik qajuusanillu kinersarneqartarpoq, amerlanertigut riisit immikkut illulerutigineqarlutik.",
      "history": "Gumbo Louisianami nerisassiornermi ileqqorpassuarnik ataatsimoortitsivoq naalagaaffimmilu pisortatigoortumik nerisassiaavoq.",
      "flavor": "Mamassuseqarluartoq, mamarsaatilik kinertorlu, qajuusat siatat mamassusiannik akulik.",
      "technique": "Qajuusat uulialu akulikitsumik aalatikkit kissassusia nakkutigalugu qalipaataa kissaatigisaq tikillugu ikuallatsinnagit.",
      "essentials": [
        "60 ml uulia mamassuseqanngitsoq",
        "60 g qajuusat",
        "1 uanitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "60 ml uulia mamassuseqanngitsoq",
          "60 g qajuusat",
          "1 uanitsoq",
          "1 paprika",
          "2 selleristængler",
          "2 fed hvidløg",
          "600 g kukkukuup siffiata neqaa saaneqanngitsoq",
          "200 g pølse pujuugaq",
          "1,2 l qajoq",
          "timian",
          "riisit uutat sassaalliutinut"
        ],
        "steps": [
          "Uulia qajuusallu igami naqqa issusuumi kissakkit. Mianersortumik aalatikkit kinersaat kajortinngornissaata tungaanut.",
          "Uanitsoq, paprika sellerilu aggukkat ikikkit siannerlu nangillugu.",
          "Qajoq annikitsukkuutaarlugu akuliuguk neqi, pølse mamarsaatissallu ilanngullugit.",
          "Sakkukitsumik qalaartiguk kukkukuup neqaa aqillunilu uulluarsimaleqqissaarnissaata tungaanut, minnerpaamik 74 °C."
        ]
      },
      "variants": [
        "Imarmiunik gumbo aamma okra-mik imaluunniit filépulver-imik akullit allaanerusumik mamaqarput."
      ],
      "serving": [
        "Riisit uutat forårsløg-ilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Kinersaat ikuallassimasoq atornaveersaaruk, nutaamik aallarteqqikkit."
      ]
    }
  },
  "philly-cheesesteak": {
    "summary": "Sandwich kissartoq nersussuup neqaanik saattunngorlugu aggukkamik immussuarmillu aatsitamik akulik.",
    "body": {
      "overview": "Neqi sukkasuumik siatsivimmi kissartumi siarneqartarpoq iffiamullu takisuumut immussuarmik piumagaannilu uanitsumik ilallugu.",
      "history": "Sandwich Philadelphiamut Pat Olivieri-llu neqimik sandwichiliaanut 1930 missaanneersumut attuumassuteqarpoq. Immussuaq kingusinnerusukkut ilanngunneqarpoq.",
      "flavor": "Isugutattoq, tarajortoq mamassusilillu.",
      "technique": "Neqi assut saatsunngorlugu aggoruk immikkoortukkaarlugulu siarlugu.",
      "essentials": [
        "500 g entrecôte saattunngorlugu aggugaq",
        "1 uanitsoq angisooq",
        "150 g provolone imaluunniit immussuaq alla aatsikkuminartoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 25",
        "ingredients": [
          "500 g entrecôte saattunngorlugu aggugaq",
          "1 uanitsoq angisooq",
          "150 g provolone imaluunniit immussuaq alla aatsikkuminartoq",
          "4 rundstykke takisuut aqitsut",
          "uulia",
          "taratsut qasilitsullu"
        ],
        "steps": [
          "Uanitsoq saattunngorlugu aggoruk aqilinissaata tungaanut siarlugu.",
          "Neqi saattunngorlugu aggugaq siatsivimmi kissartumi sukkasuumik uullugu siaguk.",
          "Immussuaq neqip qaavanut iliguk aatsillugu.",
          "Iffiat kissartut neqimik, immussuarmik piumagaannilu uanitsumik siatamik immikkit."
        ]
      },
      "variants": [
        "Provolone, USA-mi immussuaq aatsikkuminartoq aamma Cheez Whiz nalinginnaasumik atorneqartarput."
      ],
      "serving": [
        "Iffiamut ikillugu ingerlaannaq sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Neqi issusuunik aggugaq sandwich-imik neriuminaallisitsisoq atornaveersaaruk."
      ]
    }
  },
  "lomo-saltado": {
    "summary": "Perumi wok-imi nersussuup neqaanik, uanitsunik, tomatinik pommes frites-inillu nerisassiaq.",
    "body": {
      "overview": "Neqi naatitallu assut kissartumi sojasovs-imik eddike-millu akullugit sukkasuumik siarneqartarput.",
      "history": "Lomo saltado Limami nerisassiornerup Kinamiut nerisassiornerannit sunnerneqarneranik takutitsivoq.",
      "flavor": "Siatamik taratsunillu mamaqartoq seernilaartoq nutaamillu mamaqartoq.",
      "technique": "Neqi immikkoortukkaarlugu siaguk tomatillu naggataatungaani akuliullugit.",
      "essentials": [
        "500 g nersussuup neqaa siatassaq",
        "500 g naatsiiat imaluunniit pommes frites",
        "1 uanitsoq aappalaartoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 40",
        "ingredients": [
          "500 g nersussuup neqaa siatassaq",
          "500 g naatsiiat imaluunniit pommes frites",
          "1 uanitsoq aappalaartoq",
          "2 tomatit",
          "1 ají amarillo imaluunniit chili sakkukitsoq",
          "2 ss sojasovs",
          "1 ss eddike",
          "uulia",
          "riisit uutat"
        ],
        "steps": [
          "Pommes frites immikkut piareersakkit.",
          "Neqi, uanitsoq tomatillu takisuunngorlugit imaluunniit angisuunngorlugit aggukkit.",
          "Neqi siatsivimmi kissartumi sukkasuumik uullugu siaguk. Uanitsoq chili-lu siakkit.",
          "Tomatit, neqi, sojasovs eddike-lu akuliukkit. Pommes frites riisillu ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Angerlarsimaffimmi kukkukuup neqaa imaluunniit svampit atorneqarsinnaapput."
      ],
      "serving": [
        "Riisit naatsiallu seqummarissut ilagalugit ingerlaannaq sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Siatsivik ulikkaavinnaveersaaruk neqi nammineq imiani uunneqalinnginniassammat."
      ]
    }
  },
  "aji-de-gallina": {
    "summary": "Perumi kukkukuup neqaanik nerisassiaq kinertoq chilimik sungaartumik iffiamillu kinersakkamik miseqqalik.",
    "body": {
      "overview": "Kukkukuup neqaa avissaartitaq ají amarillo-mik, immummik, iffiamik mamarsaatissanillu miseqqamut akoorneqartarpoq.",
      "history": "Nerisassiaq Limami kreolit nerisassiornerannut ilaavoq Perumi Spaniamilu ileqqunit sunnerneqarsimasoq.",
      "flavor": "Sakkukitsumik kimittoq, kinertoq mamassusilillu.",
      "technique": "Ají amarillo immikkut mamassusia pillugu atoruk, kimittussusia naapertorlugu annertussusia naleqqussarlugu.",
      "essentials": [
        "600 g kukkukuup neqaa saaneqanngitsoq",
        "1 uanitsoq",
        "2 fed hvidløg"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 60",
        "ingredients": [
          "600 g kukkukuup neqaa saaneqanngitsoq",
          "1 uanitsoq",
          "2 fed hvidløg",
          "2–3 ss ají amarillo-pasta",
          "3 iffiamik saattunngorlugit aggukkat",
          "250 ml immuk",
          "200 ml kukkukuup qajua",
          "4 naatsiiat uutat",
          "2 manniit manngertunngorlugit uutat",
          "olivenit"
        ],
        "steps": [
          "Kukkukuup neqaa qajumi minnerpaamik 74 °C-nngornissaata tungaanut uuguk takisuunngorlugulu avissaartillugu.",
          "Iffiaq immummut kiniguk manissunngorlugulu aserortillugu.",
          "Uanitsoq, hvidløg chilipastalu siakkit, iffiaq aserortigaq qajorlu annikitsukkuutaarlugit akuliullugit.",
          "Kukkukuup neqaa akuliuguk miseqqarlu kinernissaata tungaanut sakkukitsumik qalaartiguk. Naatsiat, manniit olivenillu ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Ilaat valnødderinik imaluunniit immussuarmik miseqqamut akuliussisarput."
      ],
      "serving": [
        "Riisit qaqortut naatsiallu uutat ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Immummik akussat ikuallatsinnaveersaarlugit imerpalasortaallu nungunnaveersaarlugu."
      ]
    }
  },
  "anticuchos": {
    "summary": "Perumi grillspyd-it, ileqquusumik nersussuup uummataanik ají panca-mik marinadelikkamik sanaat.",
    "body": {
      "overview": "Neqi mikisunngorlugu aggugaq mamarsaatissanut eddike-mullu marinadelersorneqartarpoq grillinnginnerani.",
      "history": "Anticuchos Limami nerisassiornermi ilisimaneqarput afroperumiut ileqquinik sunnerneqarsimallutik.",
      "flavor": "Siatamik mamaqartoq, mamarsaatilik seernilaartorlu.",
      "technique": "Neqi saliguk angeqqatigiinnillu aggoruk, grillimi nakkutigalugu siallugu.",
      "essentials": [
        "600 g nersussuup uummataa saligaq",
        "2 ss ají panca-pasta",
        "2 ss eddike"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 35 + marinadelersuineq",
        "ingredients": [
          "600 g nersussuup uummataa saligaq",
          "2 ss ají panca-pasta",
          "2 ss eddike",
          "3 fed hvidløg",
          "1 tsk spidskommen",
          "uulia",
          "taratsut",
          "naatsiiat"
        ],
        "steps": [
          "Neqip qalliutai manngertut peerukkit angeqqatigiinnillu aggoruk.",
          "Chilipasta, eddike, hvidløg, spidskommen uulialu akulerutikkit nillataartitsivimmilu marinadelersuillutit.",
          "Neqi spyd-inut ikkuguk grillillugulu uulluarsimaleqqissaartillugu, iloqutinut minnerpaamik 71 °C.",
          "Naatsiat uutat ilagalugit sassaalliutigiuk. Marinade neqimut uunneqanngitsumut attuussimasoq igiguk."
        ]
      },
      "variants": [
        "Nersussuup neqaa nalinginnaasoq taarsiullugu atorneqarsinnaavoq."
      ],
      "serving": [
        "Naatsiat, majsit chilisovs-ilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Marinade neqimut uunneqanngitsumut attuussimasoq miseqqatut atornaveersaaruk."
      ]
    }
  },
  "empanadas": {
    "summary": "Naqittakkamik sanaat imallit kissarsuutikkut uutat imaluunniit uuliamut qalaartillugit siatat. Uani Argentinami neqimik imallit tunngavigineqarput.",
    "body": {
      "overview": "Naqittakkat ammalortut imaanut nillortitamut peqinneqartarput matuneqarlutillu siatinnagit.",
      "history": "Empanadas Latineramerikami assigiinngitsunik ileqquupput. Argentinami imaat ilusiallu sumiiffinni assigiinngillat.",
      "flavor": "Naqittagaq seqummarissoq imaluunniit aqitsoq, imaa isugutattoq mamarsaatilillu.",
      "technique": "Imai nillortikkit naqittakkallu sinaavi matulluarlugit.",
      "essentials": [
        "350 g qajuusat",
        "80 g punneq",
        "150 ml imeq, miss."
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Miss. 12 empanadas",
        "time": "Miss. minutsit 75",
        "ingredients": [
          "350 g qajuusat",
          "80 g punneq",
          "150 ml imeq, miss.",
          "400 g neqi aserortigaq",
          "2 uanitsut",
          "paprikap pulveria",
          "spidskommen",
          "2 manniit manngertunngorlugit uutat",
          "1 mannik tanissutissaq"
        ],
        "steps": [
          "Qajuusat, punneq, imeq taratsullu naqillugit naqittagaliarikkit nillataartillugillu qasuersertillugit.",
          "Uanitsoq neqilu aserortigaq uulluarsimaleqqissaartillugit siakkit mamarsaatilerlugit, nillortikkit manniillu uutat aggukkat akuliullugit.",
          "Naqittagaq siaaruk ammalortunik aggoruk. Immikkit sinaavilu peqillugit matulluarlugit.",
          "Mannimmik tanikkit 200 °C-milu kajortinnissaasa tamaallu kissarluinnalernissaasa tungaanut iffiorlugit."
        ]
      },
      "variants": [
        "Immussuarmik, kukkukuup neqaanik, majsinik imaluunniit naatitanik imallit aamma nassaassaapput."
      ],
      "serving": [
        "Oqortumik kissartillugit tamulugassatut imaluunniit nerisassatut sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Imai imerpallaartut imaluunniit kissartut atornaveersaakkit."
      ]
    }
  },
  "asado": {
    "summary": "Amerikap kujataani grillinermik ileqquusoq, neqi aamarsuit kissassusianni siarneqartarluni.",
    "body": {
      "overview": "Neqit assigiinngitsut nakkutigineqartumik kissassusilimmi grillinneqartarput. Asado aamma ataatsimoorluni nerinermik isumaqarpoq.",
      "history": "Argentinami asado gauchot ileqquinut ataatsimoorlunilu nerinermut qanimut attuumassuteqarpoq.",
      "flavor": "Siatamik neqimillu mamaqartoq isugutattorlu.",
      "technique": "Aamarsuit kissassusaat aalajaatsuutikkit neqillu immikkoortuanut piffissaq kissassuserlu naleqqussarlugit.",
      "essentials": [
        "800 g nersussuup neqaa, soorlu entrecôte",
        "taratsut angisuut",
        "persille"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "800 g nersussuup neqaa, soorlu entrecôte",
          "taratsut angisuut",
          "persille",
          "2 fed hvidløg",
          "3 ss rødvinseddike",
          "5 ss olivenuulia",
          "oregano"
        ],
        "steps": [
          "Persille aggugaq, hvidløg, eddike, uulia oregano-lu akullugit chimichurri-liorit.",
          "Grilli toqqaannartumik toqqaannanngitsumillu kissassusilik piareersaruk.",
          "Neqi taratseruk isumannaatsumillu kissassuseqalernissaata tungaanut grillillugu. Nersussuup neqaa ilivitsoq minnerpaamik 63 °C-nngussaaq minutsit pingasut uninngatinneqarluni.",
          "Neqi uninngatiguk saattunngorlugulu aggorlugu chimichurri ilagalugu sassaalliutigalugu."
        ]
      },
      "variants": [
        "Ileqquusumik asado saanilinnik neqinik, pølsenik iloqutinillu akoqarsinnaavoq. Uani angerlarsimaffimmi pisariitsumik sanariaaseq atorneqarpoq."
      ],
      "serving": [
        "Iffiaq, salaati chimichurri-lu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Neqi ilua uunneqanngitsoq ikualasut qaavanik ikuallatsinnaveersaakkit."
      ]
    }
  },
  "pastel-de-choclo": {
    "summary": "Chile-mi kissarsuutikkut nerisassiaq majsinik aserortikkanik neqimik mamarsaatitalimmik qaavalersugaq.",
    "body": {
      "overview": "Neqimik uanitsunillu imallit, amerlanertigut kukkukuup neqaa, manniit olivenillu ilallugit, majsinik aserortikkanik qalligaallutik iffiorneqartarput.",
      "history": "Pastel de choclo Chile-mi ileqquusumik nerisassiaavoq majsit pingaarnerullutik.",
      "flavor": "Majsit tungusunnilaarnerat, neqip mamassusia naasunillu mamaqalaartoq qaava.",
      "technique": "Majsinik akussat kinersakkit neqip qaavanut ilinnginneranni.",
      "essentials": [
        "700 g majsit karrii",
        "100 ml immuk",
        "basilikum"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 75",
        "ingredients": [
          "700 g majsit karrii",
          "100 ml immuk",
          "basilikum",
          "400 g neqi aserortigaq",
          "2 uanitsut",
          "200 g kukkukuup neqaa uutaq",
          "2 manniit manngertunngorlugit uutat",
          "olivenit qernertut",
          "spidskommen",
          "uulia"
        ],
        "steps": [
          "Uanitsut neqilu aserortigaq uulluarsimaleqqissaartillugit siakkit spidskommen-imik mamarsaatilerlugit.",
          "Majsit immummik basilikumimillu akullugit aserortikkit kinertunngornissaata tungaanut uullugit.",
          "Neqimik imai, kukkukuup neqaa, manniit olivenillu kissarsuutikkut formimut agguakkit. Majsinik aserortikkanik qallikkit.",
          "200 °C-mi kajortinnissaata tamaallu kissarluinnalernissaata tungaanut uuguk, qeqqa minnerpaamik 74 °C."
        ]
      },
      "variants": [
        "Rosinit qaavanilu sioraasat annikitsut ilaat sanariaasiini atorneqartarput."
      ],
      "serving": [
        "Kissartillugu piumagaannilu tomatinik salaati ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Majsinik akussat imerpallaartut neqimut kuussinnaasut atornaveersaakkit."
      ]
    }
  },
  "kibbeh": {
    "summary": "Bulgurimik neqimillu mamarsaatitalimmik nerisassiaq, amerlanertigut kroket-inut imalinnut siatanut ilusilersugaq.",
    "body": {
      "overview": "Bulgur neqi mikisunngorlugu aserortigarlu neqimik mamarsaatitalimmik imalimmut qalliutaapput. Uani formimi iffiorneqartarpoq.",
      "history": "Kibbeh ilaatigut Syriami Libanonimilu sivisuumik ileqquuvoq assigiinngitsorpassuarnillu ilusilerneqartarluni sananeqartarlunilu.",
      "flavor": "Qaqqortarissatut mamaqartoq mamarsaatilillu mamassusilik.",
      "technique": "Bulgur mikisunik karrilik atoruk qaleriiallu naligiimmik naqillugit, sakkortuvallaamik naqinnagit.",
      "essentials": [
        "200 g bulgur mikisunik karrilik",
        "500 g savaaqqap imaluunniit nersussuup neqaa aserortigaq",
        "2 uanitsut"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 75",
        "ingredients": [
          "200 g bulgur mikisunik karrilik",
          "500 g savaaqqap imaluunniit nersussuup neqaa aserortigaq",
          "2 uanitsut",
          "50 g pinjekerner",
          "allehånde",
          "spidskommen",
          "taratsut",
          "uulia"
        ],
        "steps": [
          "Bulgur puuani ilitsersuut naapertorlugu imermut kiniguk imia sinneruttoq naqillugu peerlugu.",
          "Neqip affaa bulgur, uanitsoq aserorteqqissaarneqartoq mamarsaatissallu akulerutikkit.",
          "Neqi sinneruttoq uanitsumik aggukkamik, mamarsaatissanillu pinjekernerinillu akullugu uulluarsimaleqqissaartillugu siaguk.",
          "Bulgurimik akussat affaat formimut tanitamut siaaruk imai ilikkit sinneruttunillu qallillugit. Uuliamik taniguk.",
          "190 °C-mi kajortinnissaata neqillu minnerpaamik 71 °C-nngornissaata tungaanut iffioruk."
        ]
      },
      "variants": [
        "Kibbeh uuliamut qalaartillugu siataq aamma jogurtimik miseqqalik allat sanariaasiupput."
      ],
      "serving": [
        "Jogurti fattoush-ilu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Bulgur angisuunik karrilik naqittagaq naleqqussarnagu atornaveersaaruk."
      ]
    }
  },
  "masgouf": {
    "summary": "Irakimi aalisagaq ilivitsoq ammarneqarsimasoq grilligaq, ileqquusumik tasermi aalisagaq soorlu karpe.",
    "body": {
      "overview": "Aalisagaq ammarneqartarpoq aamarsuit qanittuanni sivisuumik siarneqarluni. Angerlarsimaffimmi grilli matulik atorneqarsinnaavoq.",
      "history": "Masgouf pingaartumik Bagdadimut Tigris-imullu kuummut attuumassuteqarpoq Irakillu nunatut nerisassaattut taaneqakkajulluni.",
      "flavor": "Aalisagaq isugutattoq qaava siataq citrus-imillu nutaamik mamaqartoq.",
      "technique": "Toqqaannanngitsumik grillip kissassusia atoruk aalisakkallu issussusianut piffissaq naleqqussarlugu.",
      "essentials": [
        "1 karpe ilivitsoq saligaq imaluunniit aalisagaq alla naleqquttoq ilivitsoq (miss. 1,2 kg)",
        "2 ss uulia",
        "1 tsk gurkemeje"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 60",
        "ingredients": [
          "1 karpe ilivitsoq saligaq imaluunniit aalisagaq alla naleqquttoq ilivitsoq (miss. 1,2 kg)",
          "2 ss uulia",
          "1 tsk gurkemeje",
          "taratsut qasilitsullu",
          "1 citroni",
          "2 tomatit",
          "1 uanitsoq"
        ],
        "steps": [
          "Aalisakkanik tuniniaasoq aalisagaq natermi saattumik inissinneqarsinnaanngorlugu ammarneqarnissaanik qinnuigiguk.",
          "Uuliamik taniguk taratsunik, qasilitsunik gurkemejemillu mamarsaatilerlugu.",
          "Grillimi toqqaannanngitsumik kissassusilimmi matulerlugu aalisagaq uulluarsimaleqqissaartillugu siaguk, issunersaani miss. 63 °C.",
          "Citroni, tomatit uanitsorlu ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Ilaat tomatinik qaavalersorneqartarput imaluunniit tamarindimik akulerneqartarlutik."
      ],
      "serving": [
        "Iffiaq saattunngorlugu sanaaq, naasut naatitallu ilagalugit sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Aalisagaq issusuumik assut kissartup toqqaannartumik qulaani siannerup ingerlanerani tamarmi inissinnaveersaaruk."
      ]
    }
  },
  "kabsa": {
    "summary": "Riisinik takisuunik karrilinnik mamarsaatitalimmik neqimik imaluunniit kukkukuup neqaanik nerisassiaq Saudi-Arabiami ilisimaneqartoq.",
    "body": {
      "overview": "Riisit qajumi mamarsaatitalimmi uunneqartarput. Kukkukuup neqaa tomatillu amerlanerni atorneqartarput.",
      "history": "Kabsa Saudi-Arabiami nerisassiornermi ileqquuvoq pingaarutilik sumiiffinni assigiinngitsunik sanariaaseqarluni.",
      "flavor": "Mamarsaatilik, mamassusilik seernilaartorlu.",
      "technique": "Qajup annertussusia riisinut naleqqussaruk riisillu sassaalliutilinnginnermi uninngatillugit.",
      "essentials": [
        "350 g basmatiriisit",
        "800 g kukkukuup siffii",
        "1 uanitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 75",
        "ingredients": [
          "350 g basmatiriisit",
          "800 g kukkukuup siffii",
          "1 uanitsoq",
          "2 tomatit",
          "2 fed hvidløg",
          "kardemomme",
          "kanel",
          "spidskommen",
          "1 lime panertoq",
          "600 ml qajoq, miss.",
          "uulia"
        ],
        "steps": [
          "Riisit errortorluakkit.",
          "Uanitsoq, hvidløg mamarsaatissallu siakkit kukkukuullu neqaa annikitsumik kajortillugu.",
          "Tomatit qajorlu akuliukkit kukkukuup neqaa uulluarsimaleqqissaartillugu (minnerpaamik 74 °C).",
          "Kukkukuup neqaa qaqiguk riisit qajumik uuttugaq matulerlugit aqilinissaasa tungaanut uukkit uninngatillugillu.",
          "Kukkukuup neqaa riisit qaavanut ilillugu sassaalliutigiuk, piumagaanni sivikitsumik kissarsuutikkut kajortitaq."
        ]
      },
      "variants": [
        "Savaaqqap neqaa neqillu allat atorneqarsinnaapput mamarsaatissallu assigiinngissinnaallutik."
      ],
      "serving": [
        "Fadimi angisuumi salaati ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Riisit suussusiat eqqarsaatiginagu qajumik annertuallaamik akuliunnaveersaarit."
      ]
    }
  },
  "mandi": {
    "summary": "Riisinik nerisassiaq neqimik sivisuumik uukkamik mamarsaatissanillu akulik, ileqquusumik pujoqqamik mamaqartoq.",
    "body": {
      "overview": "Mandi ileqquusoq kissarsuut matoqqasoq imaluunniit nunami itersaq atorlugu iganeqartarpoq. Uani kissarsuut nalinginnaasoq atorneqarpoq, pujoqqap mamassusia tamakkerlugu assiginngilaa.",
      "history": "Mandi pingaartumik Yemenimi Hadramaut-imut attuumassuteqarpoq Arabiamilu qeqertarujussuarmi siammasissumik nerineqartarluni.",
      "flavor": "Sakkukitsumik mamarsaatilik, isugutattoq mamarsaatilillu.",
      "technique": "Neqi riisit qulaanni nakkutigalugu siaguk neqip qajua riisinut mamassuseqartitsiniassammat.",
      "essentials": [
        "350 g basmatiriisit",
        "800 g kukkukuup siffii",
        "1 uanitsoq"
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi nerisassiornermut ilitsersuut",
        "yield": "Inunnut 4-nut miss.",
        "time": "Miss. minutsit 80",
        "ingredients": [
          "350 g basmatiriisit",
          "800 g kukkukuup siffii",
          "1 uanitsoq",
          "kardemomme",
          "spidskommen",
          "gurkemeje",
          "kanel",
          "600 ml qajoq, miss.",
          "uulia",
          "taratsut"
        ],
        "steps": [
          "Riisit errortukkit uanitsorlu mamarsaatissallu uuliamut annikitsumut siarlugit.",
          "Riisit, uanitsoq qajorlu naleqqussagaq kissarsuutikkut formimut agguakkit.",
          "Kukkukuup neqaa mamarsaatileruk formip qulaani ristimut imaluunniit toqqaannartumik riisit qaavanut ilillugu.",
          "Folie-mik sukanganngitsumik qalleruk 190 °C-milu uuguk riisit aqilinissaasa kukkukuullu neqaata minnerpaamik 74 °C-nngornissaata tungaanut. Folie naggataatungaani peeruk qaava kajortinniarlugu.",
          "Sassaalliutilinnginnermi sivikitsumik uninngatiguk."
        ]
      },
      "variants": [
        "Savaaqqap neqaa aamma nalinginnaavoq. Ileqquusumik nunami kissarsuut allaanerusumik mamassuseqartitsisarpoq."
      ],
      "serving": [
        "Tomatinik chilimillu miseqqaq ilagalugu sassaalliutigiuk."
      ],
      "commonMistakes": [
        "Aamarsuit aamanngortut illup iluani pujoqqamik mamassuseqalersitsinissamut atornaveersaarit."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
