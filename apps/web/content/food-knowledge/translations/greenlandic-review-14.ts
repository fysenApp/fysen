import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts. Native linguistic and culinary review required before display.
export const greenlandicArticleReview14 = {
  "biryani": {
    "summary": "Asiap kujataani riisinik nerisassiaq tipigittoq basmatiriisinik, mamarsaatitalinnik imassanik, naasunik amerlanertigullu neqimik imaluunniit naatitanik qaleriiaarlugit aalamik uukkanik sanaaq.",
    "body": {
      "overview": "Biryani nerisassianut assigiinngitsorpassuarnut taaguutaavoq. Amerlanerit basmatiriisinik uungajattunik, imassanik mamarsaatitalinnik igamilu matoqqasumi dum-imik aalamik uutsinermik tunngaveqarput, riisit imassaallu imminnut mamassuseqartillutik.",
      "history": "Biryani-p oqaluttuarisaanera Asiap kujataani Persiamiillu sunnerneqarsimasunik ileqqunik akuleriiaagaavoq. Hyderabad, Lucknow, Kolkata sumiiffiillu allat immikkut sanariaaseqarput, taamaattumik sanariaaseq ataasiinnaq tamarmik sinniisuattut atorneqarsinnaanngilaq.",
      "flavor": "Tipigittoq assigiinngitsunillu mamassusilik, kimittuinnaanani. Kardemomme, kanel, naasut, uanitsoq siataq safranilu mamarsaatissat allat qaavani mamaqarsinnaapput.",
      "technique": "Riisit qaleriiaannginneranni uungajatsikkit kinertunngoqqunagit. Igaq matulluagaq sakkukitsumillu kissassusilik riisit aalatinagit aalamik uutsitsivoq.",
      "essentials": [
        "Basmatiriisit takisuunik karrillit errortukkat imermullu kinisikkajuttakkat.",
        "Neqimik, aalisakkanik imaluunniit naatitanik mamarsaatitalinnik imassat.",
        "Uanitsoq siataq, naasut mamarsaatissallu ilivitsut.",
        "Qaleriiaaneq dum-imillu matulluakkami sakkukitsumik aalamik uutsineq."
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi kukkukuup neqaanik biryani",
        "yield": "Inunnut 4–5-nut",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "350 g basmatiriisit",
          "600 g kukkukuup siffiata neqaa aggugaq",
          "150 g jogurti",
          "2 uanitsut angisuut saatsunngorlugit aggukkat",
          "4 fed hvidløg",
          "30 g ingefær",
          "1 tsk spidskommen",
          "1 tsk koriander",
          "1 tsk garam masala",
          "1 kanelstang aamma 4 kardemommekapsler",
          "mynte korianderilu",
          "imeq safranilik, piumagaanni"
        ],
        "steps": [
          "Riisit errortorluakkit minutsit 20–30 imermut kinillugit.",
          "Kukkukuup neqaa jogurtimik, ingefær-imik, hvidløg-imik, mamarsaatissanillu taratsunillu marinadelersoruk.",
          "Uanitsut kajortilluarlugit siakkit ilaat qaavanut ilitassatut immikkoortillugit sinneruttunilu kukkukuup neqaa uullugu.",
          "Riisit imermi tarajulimmi 70 procent missaanni uungajannissaasa tungaanut uukkit imialu kuutsillugu.",
          "Riisit, kukkukuup neqaa, naasut uanitsullu siatat qaleriiaarlugit ikikkit igarlu matullugu assut sakkukitsumik minutsit 20–25 aalamik uullugit uninngatinnagit."
        ]
      },
      "variants": [
        "Hyderabadi: mamarsaatilik sakkortooq dum-imillu uutsinermut attuumassuteqartoq.",
        "Lucknowi/Awadhi: mamarsaatissat annikinnerusut qaleriiaanerlu eqqoqqissaartoq.",
        "Kolkata: sakkukinnerusoq amerlanernilu naatsiiat atorneqartarput.",
        "Naasuinnarnik biryani naatitanik, paneer-imik imaluunniit bønninik akulik."
      ],
      "serving": [
        "Raita, salaati imaluunniit illulerutit seernartut ilagalugit sassaalliutigineqakkajuppoq.",
        "Riisit mianersortumik avissaartikkit karrillit takisuut qaleriiallu attatiinnarniarlugit."
      ],
      "commonMistakes": [
        "Riisit dum sioqqullugu naammassivillugit uullugit.",
        "Imassat imerpallaat naqqa kinertunngortillugu.",
        "Aalamik uutsereernermi sakkortuumik aalatillugit riisit seqummarlugit."
      ]
    }
  },
  "dal-makhani": {
    "summary": "Punjabimi dal kinertoq uradbønninik qernertunik ilivitsunik kidneybønninillu aappalaartunik akulik. Bønnit tomatinik mamarsaatissanillu uunneqartarput naggataatigut punnermik immuullu qalipaanik akulerneqarlutik.",
    "body": {
      "overview": "Dal makhani bønninik igaliaavoq kinertoq. Uradbønnit ilivitsut taartumik qalipaateqartitsillutillu aqilisinneqaraangamik kinertunngortitsipput, bønnet aappalaartut sukangalaartumik ilusiliillutik.",
      "history": "Dal makhani Indiap avannaani Punjabimi nerisassiornermut ilaavoq. Angerlarsimaffinni neriniartarfiinnilu sananeqartarpoq, neriniartarfinni punneqarlunilu immuup qalipaanik akulik nalinginnaalluni.",
      "flavor": "Uradbønnit nunap mamassusiattut mamaqarput, tomatit seernassuseqartitsipput punnerlu immuup qalipaalu chilip ingefærillu kimittussusiannik sakkukillisitsipput. Neriniartarfinni ilaat pujoqqamik mamaqalaartarput.",
      "technique": "Uradbønnit kinisikkat aqilluinnarnissaasa tungaanut uukkit tomatinik mamarsaatissanillu kinersakkamut akuliutinnginneranni. Bønnit ilaat igap sinaanut naqillugit aserortikkit kinernissaasa tungaanut sakkukitsumik qalaartillugit.",
      "essentials": [
        "Uradbønnit qernertut ilivitsut (sabut urad dal).",
        "Kidneybønnit aappalaartut (rajma).",
        "Tomati, ingefær, spidskommen chili-lu.",
        "Punneq immuullu qalipaa immikkut kinertussuseqartitsipput."
      ],
      "recipe": {
        "label": "Dal makhani urad-imik rajma-millu akulik",
        "yield": "Inunnut 4-nut",
        "time": "Miss. nalunaaquttap akunnera 1 minutsit 30 + imermut kinitsineq",
        "ingredients": [
          "160 g uradbønnit qernertut ilivitsut, unnuaq naallugu imermut kinisikkat",
          "120 g kidneybønnit aappalaartut uutat dåse-meersut, imia kuutsitaq",
          "1 uanitsoq mikisoq mikisunngorlugu aggugaq",
          "2 fed hvidløg aamma 2 cm ingefær aserorteqqissaakkat",
          "250 g tomatit nakkartitsivikkut salitat",
          "1 tsk spidskommenfrø, ½ tsk chilipulver aamma ½ tsk garam masala",
          "2 ss punneq, ½ dl immuup qalipaa taratsullu"
        ],
        "steps": [
          "Uradbønnit errortukkit imermilu nutaami aqilluinnarnissaasa tungaanut uullugit. Imermik uutsivigineqarsimasumik toqqortaqarit.",
          "Punneq igami kissaguk. Spidskommen sivikitsumik siaguk uanitsorlu aqilisillugu siallugu hvidløg ingefærilu akuliullugit.",
          "Tomati chili-lu akuliukkit kinertunngornissaata tungaanut qalaartillugit.",
          "Uradbønnit, kidneybønnit imerlu uutsivigineqarsimasoq annikitsoq akuliukkit. Bønnit ilaat aserortikkit minutsit 20–30 sakkukitsumik qalaartillugit. Ilaatigut aalatikkit.",
          "Garam masala immuullu qalipaa naggataatigut akuliukkit taratsunillu mamassusaa naleqqussarlugu."
        ]
      },
      "variants": [
        "Angerlarsimaffimmi immuup qalipaanik annikinnerusunik akullit.",
        "Neriniartarfinni kinernerusut punnermik amerlanerusunik imaluunniit pujoqqamik mamaqalaartut."
      ],
      "serving": [
        "Kissartillugu naan, roti imaluunniit riisit ilagalugit sassaalliutigiuk.",
        "Immuup qalipaa annikitsoq imaluunniit koriander nutaaq qaavanut ilineqarsinnaavoq."
      ],
      "commonMistakes": [
        "Uradbønnit uulluarsimaleqqissaartinnagit akuliullugit.",
        "Imermik annertuallaamik akuliussineq igaliaq imerpallaalersillugu."
      ]
    }
  },
  "dosa": {
    "summary": "Indiap kujataani pandekage saattoq seqummarissoq riisinik urad dal-imillu fermenterikkamik sanaaq, amerlanertigut sambar chutney-lu ilagalugit sassaalliutigineqartoq.",
    "body": {
      "overview": "Dosa fermenterineq aqqutigalugu immikkut mamassuseqalersarpoq: riisit urad dal-ilu manissumik aserorterneqartarput seernassuseqalersimallutik, tipigillutik seqummarissunngorsinnaallutillu oqitsunngorsinnaallutik. Imaqarani imaluunniit imalerlugu, pingaartumik masala dosa naatsiialimmik, sassaalliutigineqarsinnaavoq.",
      "history": "Dosa Indiap kujataani sivisuumik ileqquuvoq sumiiffinnilu assigiinngitsorpassuarnik sanariaaseqarluni. Neriniartarfinni paper dosa pappialatut saatsigisoq, issusuunerusut, aqinnerusut imaluunniit karrinik allanik sanaat nassaassaapput.",
      "flavor": "Seernilaartoq, qaqqortarissatut siatamillu mamaqartoq seqummarissorlu, sambar isugutattoq chutney-llu kinertup assigiinngissuseqartitsillutik.",
      "technique": "Fermenterineq naammattumik piffissaqassaaq. Siatsivik kissartuussaaq, akussalli saatsunngorlugit siammarterneqarsinnaannginneranni aalajangersimaleqqunagit kissarpallaarani. Dosa siaareeraangat sinaanut uulia ilineqassaaq.",
      "essentials": [
        "Riisit urad dal-ilu immikkut imermut kinisikkat.",
        "Fermenterineq seernassuseqalersitsisoq, pullatsitsisoq sianneranilu iluaqutaasoq.",
        "Siatsivik saattupalaaq kissarluarsimasoq imaluunniit tawa.",
        "Sambar, kokoschutney piumagaannilu naatsiianik imassat ileqquusumik illulerutit."
      ],
      "recipe": {
        "label": "Masala dosa angerlarsimaffimmi",
        "yield": "8–10 dosa",
        "time": "Miss. minutsit 45 + imermut kinitsineq fermenteriinerlu",
        "ingredients": [
          "300 g riisit",
          "100 g urad dal",
          "1/2 tsk bukkehornkløverfrø, piumagaanni",
          "taratsut",
          "uulia mamassuseqanngitsoq imaluunniit ghee",
          "500 g naatsiiat uutat",
          "1 uanitsoq",
          "1 tsk sennepsfrø",
          "gurkemeje chili-lu",
          "karryblade, piumagaanni"
        ],
        "steps": [
          "Riisit urad dal-ilu immikkut minnerpaamik nalunaaquttap akunnerini sisamani imermut kinikkit imermillu akullugit manissunngorlugit aserorterlugit.",
          "Akulerutikkit kissarpallaanngitsumilu fermenterikkit pullassimallutillu seernilaalernissaasa tungaanut.",
          "Uanitsoq, sennepsfrø mamarsaatissallu siakkit naatsiat aserortilaarlugit akuliullugit panernerusumik imassanngorlugit.",
          "Akussat siatsivimmut kissartumut kuikkit sukkasuumik ammalortumik saatsunngorlugit siaarlugit uulia annikitsoq sinaanut ilinnginnerani.",
          "Dosa seqummarissillunilu siatsivimmit kaanngarsinnaalerpat naatsianik immeruk peqillugulu ingerlaannaq sassaalliutigalugu."
        ]
      },
      "variants": [
        "Plain dosa imaqanngitsoq.",
        "Masala dosa naatsiianik mamarsaatitalinnik imalik.",
        "Paper dosa angisoorujussuaq saattorujussuaq.",
        "Neer dosa sumiiffinnilu sanariaatsit allat assigiinngitsunik akussanik periutsinillu atuisut."
      ],
      "serving": [
        "Siatsivimmit toqqaannartumik qaava suli seqummaritsillugu sassaalliutigiuk.",
        "Sambar chutney-lu dosa-mut panertumut seqummarissumut imerpalasumik, seernarnermik mamarsaatissanillu ilasaataapput."
      ],
      "commonMistakes": [
        "Fermenteriineq sivikippallaartoq mamassuseqannginnerusumik ilusilimmik kinguneqartoq.",
        "Akussat kinerpallaat saatsunngorlugit siaarneqarsinnaanngitsut.",
        "Dosa piareersimasut qaleriiaarlugit aalamit aqilinissaat."
      ]
    }
  },
  "falafel": {
    "summary": "Bønninik imermut kinisikkamik, naasunik mamarsaatissanillu ammalortuliat imaluunniit kaagiliat saattut uuliamut qalaartillugit siatat, qaavat seqummarissoq ilualu pullassimasoq.",
    "body": {
      "overview": "Falafel nalinginnaasumik kikærtinik imaluunniit favabønninik uunneqanngitsunik imermut kinisikkamik naasunik mamarsaatissanillu aserortikkamik sanaavoq. Akussat naleqquttumik aserortigaappata panerneruppatalu uuliamut qalaartillugit siatinneranni pullassapput iluilu isugutattunngorlutillu putoralaaqassapput.",
      "history": "Aallaavia eqqoqqissaarlugu oqallisigineqarpoq, Egyptimulli Levantimullu oqaluttuarisaanikkut qanimut attuumassuteqarpoq. Akussat, mamarsaatissat, ilusaa sassaalliinerlu nunani, illoqarfinni ilaqutariinnilu assigiinngillat.",
      "flavor": "Bønnet qaqqortarissatut mamaqartut, spidskommen, koriander, hvidløg naasullu nutaat, uuliamut qalaartillugit siatamik mamassusillit.",
      "technique": "Bønnet panertut imermut kinikkit nalinginnaasumilli aserortinnginneranni uunnagit. Akussat isugutattunik aserorternernik angisuunik assigisaqassapput ilusiilersulinnginnermilu uninngatinneqarlutik. Puré saappallaartoq falafel-imik sukangasunngortitsivoq.",
      "essentials": [
        "Kikærtit imaluunniit favabønnit panertut sivisuumik imermut kinisikkat.",
        "Persille, koriander, uanitsoq hvidløgilu.",
        "Spidskommen sumiiffinnilu mamarsaatissat allat.",
        "Uuliap kissassusia qaavata sukkasuumik aalajangersimalernissaanut naammattoq."
      ],
      "recipe": {
        "label": "Kikærtinik falafel",
        "yield": "18–20 stk.",
        "time": "Miss. minutsit 35 + nalunaaquttap akunneri 12–18 imermut kinitsineq",
        "ingredients": [
          "250 g kikærtit panertut",
          "1 uanitsoq mikisoq",
          "3 fed hvidløg",
          "1 assak persille angisooq",
          "1 assak koriander mikisoq",
          "1 tsk spidskommen",
          "1 tsk koriander aserortigaq",
          "1/2 tsk bagepulver",
          "1–1,5 tsk taratsut",
          "uulia mamassuseqanngitsoq frituremut"
        ],
        "steps": [
          "Kikærtit imermi nillertumi annertuumilu nalunaaquttap akunnerini 12–18 kinikkit panerseqqissaarlugit.",
          "Kikærtit, uanitsoq, hvidløg naasullu sivikitsukkuutaarlugit aserortikkit isugutattunik aserorternernik angisuunik ilusilerlugit.",
          "Mamarsaatissat, bagepulver taratsullu akuliukkit minnerpaamik minutsit 20 uninngatillugit.",
          "Ammalortuliat imaluunniit kaagiliat saattut mikisut sanakkit ataaseq uuliami misileraruk sinneri siatinnagit.",
          "Uuliamut qalaartillugit siakkit taartumik kajortillutillu seqummarissinnissaasa iluilu kissarluinnalernissaasa tungaanut ristimilu uulia kuutsillugu."
        ]
      },
      "variants": [
        "Levantimi kikærtinik falafel.",
        "Egyptimi ta'ameya favabønnilik amerlanertigullu naasunik qorsunnik akoqarluartoq.",
        "Falafel sesamfrø-nik qalligaq.",
        "Kissarsuutikkut sanaat aamma nassaassaapput, uuliamut qalaartillugit siatanit allaanerusumik ilusillit."
      ],
      "serving": [
        "Pita-mi imaluunniit mezze-tut tahinisovs, salaati naatitat syltet-it ilagalugit sassaalliutigiuk.",
        "Seernartut nutaat qaava siataq akerleralugu pingaaruteqarput."
      ],
      "commonMistakes": [
        "Kikærtit uutariikkat atorlugit akussat sukanganngitsut kinertulluunniit sanalugit.",
        "Akussat hummus-itut manissunngorlugit aserortillugit.",
        "Uulia nillerpallaaq falafel oqimaatsunngortillugu orsoqarpallaalersillugulu."
      ]
    }
  },
  "hummus": {
    "summary": "Middelhavip kangiani kikærtinik tahinimillu nerisassiaq kinertoq citronimik, hvidløg-imik olivenuuliamillu mamarsagaq.",
    "body": {
      "overview": "Hummus pisariitsutut isikkoqarpoq, ilusiali kikærtit qanoq uunneqarsimanerannik suliarineqarsimanerannillu apeqquteqarpoq. Tahini qaqqortarissatut mamassuseqartitsivoq, seernilaarnermik kinertussusermillu ilasaataalluni. Citronip taratsullu kikærtit sakkukitsumik mamassusiat oqimaaqatigiississavaat.",
      "history": "Kikærtit sesamillu ataqatigiissinnerat sumiiffimmi sivisuumik ileqquuvoq, hummus-ilu Levantimi Kangiani Qiterlermilu nunani arlalinni nerisassiornermi pingaaruteqarpoq. Aallaavia oqallisigineqartarpoq, taamaattumik sumiiffinni assigiinngitsuni ileqquusutut oqaatigineqarnera eqqorneruvoq nunamut ataasiinnarmut atatinneqarnani.",
      "flavor": "Kinertoq qaqqortarissatut mamaqartoq citrus-imik nutaamik hvidløgimillu sakkukitsumik mamaqartoq, olivenuulia mamarsaatissallu naggataatigut tipigissuseqartitsillutik.",
      "technique": "Kikærtit aqilluinnartut tahinilu pitsaasoq pingaarnerpaapput. Tahini citronimik imermillu assut nillertumik aalaterlugu kikærtit akuliutinnginneranni oqinnerusumik maninnerusumillu ilusilersuisinnaavoq.",
      "essentials": [
        "Kikærtit uulluarluakkat.",
        "Sesamfrø-nik tahini.",
        "Citroni, hvidløg taratsullu.",
        "Olivenuulia qaavanullu paprika, spidskommen imaluunniit kikærtit ilivitsut."
      ],
      "recipe": {
        "label": "Hummus immikkut kinertumik",
        "yield": "1 skåli angisooq",
        "time": "Miss. minutsit 20",
        "ingredients": [
          "500 g kikærtit uutat aqilluinnartut",
          "120 g tahini",
          "1 citroni angisooq",
          "1–2 fed hvidløg",
          "1 tsk taratsut",
          "0,5–1 dl imeq assut nillertoq",
          "2 ss olivenuulia",
          "paprika imaluunniit spidskommen qaavanut"
        ],
        "steps": [
          "Tahini, citroni, hvidløg taratsullu sekundit arlallit aalaterummi kinernissaasa tungaanut akulerutikkit.",
          "Imeq assut nillertoq annikitsukkuutaarlugu akuliuguk tahini qaamasillunilu pullassimalernissaata tungaanut.",
          "Kikærtit aqilluinnartut kissartut imaluunniit inip kissassusianiittut ikikkit manilluinnarnissaasa tungaanut sivisuumik aserorterlugit.",
          "Imeq, citroni taratsullu atorlugit aqissusia mamassusialu naleqqussaruk.",
          "Skålimut itisuunngitsumut siaaruk olivenuulia mamarsaatissallu toqqakkat qaavanut ilillugit."
        ]
      },
      "variants": [
        "Hummus tahinimik amerlanerusumik akulik manilluinnartoq.",
        "Neqimik mamarsaatitalimmik, svampinik imaluunniit kikærtinik ilivitsunik qaavalik.",
        "Hummus fatteh hummus-imut attuumassutilinnik iffiamik qaleriinnillu allanik ataatsimoortitsivoq."
      ],
      "serving": [
        "Ullaakkorsiutitut, mezze-tut, illulerutitut imaluunniit nerisassat ilaattut sassaalliutigineqartarpoq.",
        "Iffiaq kissartoq, naatitat uunneqanngitsut naatitat syltet-it assigiinngissuseqartitsipput."
      ],
      "commonMistakes": [
        "Kikærtit naammattumik uunneqanngitsut karrilimmik ilusillit.",
        "Tahini seernartorlu annikippallaat mamassusia sakkukippallaalersillugu.",
        "Nillataartitsivimmit toqqaannartumik assut nillertillugu sassaalliussineq tipigissusia sakkukillisinneqarsimalluni."
      ]
    }
  },
  "shawarma": {
    "summary": "Neqi mamarsaatilik spyd-imi napparissumi kaavittumi siataq, saattunngorlugu aggugaq iffiaq, miseqqaq, salaati naatitat syltet-it ilagalugit sassaalliutigineqartoq.",
    "body": {
      "overview": "Shawarma marinadelersuinermut siatsinermullu attuumassuteqarpoq. Spyd-imi napparissumi neqip qaava kajortiartortarpoq ilua isugutattuaannartillugu, igasullu saattunik agguisarpoq neqip qaava uutsereeraangat.",
      "history": "Neqinik spyd-imi napparissumi kaavittumi siatsineq osmannikkut nunani ineriartortinneqarpoq sumiiffinnilu assigiinngitsunik sanariaaseqalersimalluni, ilaatigut shawarma, döner kingusinnerusukkullu gyro. Shawarma Levantimi arabillu nerisassiorneranni siammasippoq.",
      "flavor": "Mamarsaatilik, siatamik mamaqartoq isugutattorlu, amerlanertigut hvidløgimillu miseqqamik, tahini-mik, naatitanik syltet-inik seernartunik naatitanillu nutaanik oqimaaqatigiissitaq.",
      "technique": "Angerlarsimaffimmi neqi saattunngorlugu aggugaq marinadelersorlugu immikkoortukkaarlugu assut kissartumi siaguk sukkasuumillu kissarsuutikkut imaluunniit siatsivimmi ataatsimoortillugu nammineq imiani uunnagu.",
      "essentials": [
        "Kukkukuup, savaaqqap imaluunniit nersussuup neqaa siatsinissamut saattunngorlugu aggugaq imaluunniit qaleriiaagaq.",
        "Marinade mamarsaatilik, seernartulik tipigissaatitalillu.",
        "Iffiaq saattunngorlugu sanaaq imaluunniit pita.",
        "Miseqqaq seernartumillu illulerutit soorlu toum, tahini naatitat syltet-it."
      ],
      "recipe": {
        "label": "Kukkukuup neqaanik shawarma siatsivimmi",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 45 + marinadelersuineq",
        "ingredients": [
          "700 g kukkukuup siffiata neqaa saattunik takisuunik aggugaq",
          "2 ss jogurti",
          "2 ss citronip issera",
          "2 ss olivenuulia",
          "3 fed hvidløg",
          "1 tsk spidskommen",
          "1 tsk paprika",
          "1/2 tsk gurkemeje",
          "1/2 tsk kanel imaluunniit allehånde",
          "pita, salaati naatitat syltet-it",
          "toum imaluunniit tahinisovs"
        ],
        "steps": [
          "Kukkukuup neqaa jogurti, citroni, uulia, hvidløg mamarsaatissallu akulerullugit minnerpaamik nalunaaquttap akunnerani ataatsimi marinadelersoruk.",
          "Marinade sinneruttoq annikitsumik peeruk neqi kajortissinnaaniassammat.",
          "Siatsivimmi assut kissartumi immikkoortukkaarlugu sinaavi kajortillutillu neqi uulluarsimaleqqissaarnissaata tungaanut siaguk.",
          "Neqi sivikitsumik uninngatiguk pisariaqarpallu saannerusunik aggoruk naggataatigullu sivikitsumik siatsivimmut utertillugu.",
          "Iffiamut kissartumut miseqqaq, salaati naatitat syltet-it seernartut ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Kukkukuup neqaanik shawarma hvidløgilimmik toum-ilik.",
        "Savaaqqap imaluunniit nersussuup neqaanik shawarma tahinisovs-ilik.",
        "Puuguttami riisit, salaati iffiallu illulerullugit sassaalliussineq."
      ],
      "serving": [
        "Iffiaq neqilu kissartillugit naatitat syltet-it salaatilu nutaat nillortillugit sassaalliutigiuk.",
        "Seernassuseq hvidløgimillu miseqqaq neqip mamassusianut pingaaruteqarput."
      ],
      "commonMistakes": [
        "Siatsivimmi neqi annertuallaaq siatinnani nammineq imiani uunneqartoq.",
        "Miseqqaq kinerpallaaq seernartumillu illulerutit annikippallaat.",
        "Neqi orsukitsoq sivisuallaamik siallugu."
      ]
    }
  },
  "manakish": {
    "summary": "Levantimi iffiaq saattunngorlugu sanaaq za'atar-imik, immussuarmik, neqimik imaluunniit allanik qaavalik, amerlanertigut ullaakkorsiutitut imaluunniit sukkasuumik nerisassatut nerineqartoq.",
    "body": {
      "overview": "Manakish iffiamut nerisassamullu piareersimasumut akunniliuvoq: naqittagaq aqitsoq nikeralaartorlu saatsunngorlugu ilusilersorneqartarpoq iffiornermilu qaavalersugaalluni. Za'atar naasunik, sesamimik sumak-imillu akulik immikkut ilisimaneqartuuvoq.",
      "history": "Iffiat saattut qaavalersukkat Levantimi sivisuumik ileqquupput, manakish imaluunniit manoushe ilaatigut Libanonimi nunanilu sanilerisani iffiorfinnut ulluinnarnilu ullaakkorsiutinut qanimut attuumassuteqarlutik. Qaavanut ilitat naqittagarlu sumiiffinni assigiinngillat.",
      "flavor": "Iffiaq siataq, za'atar naasunik mamaqartoq, sesam qaqqortarissatut mamaqartoq sumak-ilu nutaamik seernartoq. Immussuarmik akullit tarajornerullutillu mamassuseqarnerupput.",
      "technique": "Naqittagaq naammattumik pullatsiguk nikerarsinnaallunilu oqiliniassammat, pizza portusuumit saannerussaaq. Za'atar olivenuuliamut akuleruguk taninneqarsinnaasumik kinertumik pastanngorlugu naqittagaq imerpallaalinnginnissaa isumagalugu.",
      "essentials": [
        "Qajuusanik naqittagaq aqitsoq qapulik.",
        "Za'atar olivenuulialu ileqquusumik qaavanut ilitassat.",
        "Kissassuseq sakkortooq sukkasuumik pullatsitsinissamut naqqanillu kajortitsinissamut.",
        "Naatitat nutaat, labneh imaluunniit naatitat syltet-it illulerutit."
      ],
      "recipe": {
        "label": "Manakish za'atar-ilik",
        "yield": "6 iffiat mikisut",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "500 g qajuusat",
          "7 g qapuk panertoq",
          "3 dl imeq kissarpallaanngitsoq",
          "1 tsk sioraasat",
          "1,5 tsk taratsut",
          "2 ss olivenuulia",
          "5 ss za'atar",
          "5 ss olivenuulia qaavanut"
        ],
        "steps": [
          "Qajuusat, qapuk, imeq, sioraasat, taratsut uulialu naqillugit aqitsumik naqittagaliarikkit marloriaatingajanngornissaata tungaanut pullatsillugit.",
          "Za'atar olivenuulialu akulerutikkit kinertumik taninneqarsinnaasumik qaavalersuutinngorlugit.",
          "Naqittagaq arfinilinnut agguaruk siaarlugit imaluunniit naqillugit saattunngorlugit.",
          "Za'atarimik akussat saatsunngorlugit agguakkit sinaa annikitsoq qalleqqanagu.",
          "Siatsivimmi siumut kissarluarsimasumi assut kissartumi iffioruk naqqa kajortillunilu sinaa pullassimalernissaata tungaanut."
        ]
      },
      "variants": [
        "Za'atar manakish.",
        "Immussuarmik tarajortumik aatsikkuminartumillu qaavalik.",
        "Neqimik qaavalersukkat Levantimi iffianut saattunut allanut assingusut.",
        "Immussuaq za'atar-ilu ataatsimoortillugit."
      ],
      "serving": [
        "Kissartillugit sassaalliutigineqartarput, amerlanertigut tomati, agurki naasullu iligalugit peqillugit.",
        "Labneh olivenillu ileqquusumik ullaakkorsiutinut illulerutaapput."
      ],
      "commonMistakes": [
        "Qaavanut annertuallaamik ilillugit qeqqa oqimaatsunngortillugu uuliaqarpallaalersillugulu.",
        "Naqittagaq issusuallaaq naqqa kajortinnagu panertoq iffiamut assingusoq.",
        "Kissarsuup kissassusia sakkukippallaaq sivisuumik iffiorneq panertumillu qallilik."
      ]
    }
  },
  "koshari": {
    "summary": "Egyptimi ulluinnarni aqqusinernilu nerisassiaq riisinik, linsetinik, pastanik kikærtinillu akulik, tomatinik miseqqamik, hvidløgilimmik eddike-mik uanitsunillu seqummarissunik qaavalik.",
    "body": {
      "overview": "Koshari qaleriiaakkanik nerisassiaavoq akikitsunik akussanik miseqqanik qaavanullu ilitanik assigiinngissuseqartitsisoq. Riisit, linset pasta-lu sakkukitsumik mamaqarput qaarsillarnarlutillu, tomatinik miseqqaq mamarsaatilik, hvidløgilik eddike uanitsullu taartunngorlugit siatat seqummarissut immikkut mamaqartitsipput.",
      "history": "Koshari Egyptip nunatut nerisassaasa ilisimaneqarnerpaat ilagaat, akikitsumik aqqusinerni nerisassiornermut koshari-nillu immikkut neriniartarfeqarnermut qanimut attuumassuteqarluni. Egyptimi illoqarfinni riisit, linset pasta-llu qanoq ataatsimoortinneqarsimanerat aamma takutippaa.",
      "flavor": "Qaarsillarnartoq naatitatut mamaqartoq tomatinik seernartunik, hvidløg-imik, chilimik uanitsunillu tungusunnilaartunik qaqqortarissatut mamaqartunik seqummarissunik akulik.",
      "technique": "Akussat immikkut uukkit riisit, linset pasta-llu naleqquttumik iluseqartuaannarnissaat pillugu. Uanitsoq seqummarissinngornissaata tungaanut siaguk miseqqarlu skålip tamarmiusup mamarsarneqarnissaanut kinertussuseqassaaq.",
      "essentials": [
        "Riisit, linset kajortut pasta-lu mikisut.",
        "Kikærtit allaanerusumik ilusiliisut protein-illu.",
        "Tomatinik miseqqaq mamarsaatilik.",
        "Hvidløgilik eddike uanitsullu seqummarissunngorlugit siatat qaavanut pingaarutillit."
      ],
      "recipe": {
        "label": "Koshari angerlarsimaffimmi",
        "yield": "Inunnut 6-nut",
        "time": "Miss. minutsit 70",
        "ingredients": [
          "250 g riisit",
          "200 g linset kajortut",
          "200 g pasta mikisoq imaluunniit makaroni",
          "1 dåse kikærter",
          "4 uanitsut angisuut saatsunngorlugit aggukkat",
          "1 dåse tomatit aggukkat",
          "4 fed hvidløg",
          "2 ss eddike",
          "spidskommen chili-lu",
          "uulia mamassuseqanngitsoq"
        ],
        "steps": [
          "Linset aqilingajannissaasa tungaanut uukkit riisillu immikkut imaluunniit peqatigalugit periuseq toqqagaq malillugu uullugit.",
          "Pasta al dente uuguk kikærtillu kissallugit.",
          "Uanitsut immikkoortukkaarlugit taartumik kajortillutillu seqummarissinnissaasa tungaanut siakkit ristimilu uulia kuutsillugu.",
          "Tomatit hvidløg, spidskommen chili-lu akullugit kinertumik miseqqanngorlugit uukkit, hvidløg eddike-millu annikitsumik seernartumik dressing-iliorit.",
          "Skålit riisinik, linsetinik, pastamik kikærtinillu qaleriiaakkit kingornalu tomatinik miseqqaq, eddike uanitsullu seqummarissut amerlasuut qaavanut ilillugit."
        ]
      },
      "variants": [
        "Riisit, linset pasta-llu annertussusiat sumiiffinni assigiinngillat.",
        "Chilisovs immikkut sassaalliutigineqarsinnaavoq kimittussusia nammineq naleqqussarsinnaallugu.",
        "Ilaatigut vermicelli riisinut akuliunneqartarpoq."
      ],
      "serving": [
        "Kissartillugu qaleriiaarlugu sassaalliutigiuk uanitsut seqummarissusiat attatiinnarniarlugu.",
        "Eddike-mik chilisovs-imillu ilassutissat nerrivimmiikkajupput."
      ],
      "commonMistakes": [
        "Stivelse-t tamarmik ataatsikkut uullugit assigiinngitsumik ilusilimmik kinguneqartumik.",
        "Uanitsut aqitsut kajortullu seqummarissuunnatik.",
        "Tomatinik miseqqaq sakkukippallaaq riisit pastallu mamassusianni tammartoq."
      ]
    }
  },
  "pide": {
    "summary": "Tyrkiami iffiaq saattunngorlugu sanaaq kissarsuutikkut uutaq, amerlanertigut umiatsiatut ilusilik neqimik, immussuarmik, naatitanik imaluunniit mannimik qaavalik.",
    "body": {
      "overview": "Pide naqittakkamik qapulimmik aqitsumik nikeralaartumillu qaavanut ilitanik ataatsikkut iffiorneqartunik ataatsimoortitsivoq. Umiatsiatut ilusaa sinaavi imaanut peqillugit sananeqartarpoq imerpalasortaa immussuarlu aatsitaq iluanniitinniarlugit pai matoqqasunngortinnagu.",
      "history": "Pide Tyrkiap immikkoortuini assigiinngitsorpassuarnik ilusilik iffiorfinni neriniartarfiinnilu pingaaruteqarpoq. Taaguut iffianut siammasinnerusunut atorneqarsinnaavoq, nunanili allani qaavalersukkanut takisuunut attuumassuteqartinneqakkajulluni.",
      "flavor": "Naqittagaq siataq sinaallu kajortut immussuarmik tarajortumik, neqimik mamarsaatitalimmik imaluunniit naatitanik ilallit. Punneq manniillu ilaat sanariaasiini mamassuseqarnerulersitsisarput.",
      "technique": "Naqittagaq qeqqani saatsunngorlugu siaarneqarsinnaassaaq sinaalu issunerutillugu. Siatsivik assut kissartoq naqqanik sukkasuumik kajortitsisarpoq qaavanut ilitat panertinnagit.",
      "essentials": [
        "Naqittagaq qapulik nikerarsinnaalluartoq.",
        "Takisuumik imaluunniit umiatsiatut ilusilik.",
        "Immussuarmik, neqimik, naatitanik imaluunniit ataatsimoortitanik qaavalersugaq.",
        "Kissarsuup kissassusia sakkortooq siatsivillu kissartoq."
      ],
      "recipe": {
        "label": "Pide immussuarmik naasunillu akulik",
        "yield": "4 pide",
        "time": "Miss. minutsit 90",
        "ingredients": [
          "500 g qajuusat",
          "7 g qapuk panertoq",
          "3 dl imeq kissarpallaanngitsoq",
          "1 tsk sioraasat",
          "1,5 tsk taratsut",
          "2 ss olivenuulia",
          "300 g mozzarella aserortigaq imaluunniit immussuaq qaqortoq sakkukitsumik mamaqartoq",
          "150 g feta",
          "persille",
          "1 mannik tanissutissaq, piumagaanni"
        ],
        "steps": [
          "Naqittagaq manillunilu nikerarsinnaalernissaata tungaanut naqiguk marloriaatingajanngornissaata tungaanut pullatsillugu.",
          "Sisamanut agguaruk tamarmik oval-itut takisuunngorlugit siaarlugit.",
          "Immussuaq naasullu qeqqanut agguakkit sinaa 2–3 cm qalleqqanagu.",
          "Sinaavi ilummut peqikkit isuillu naqillugit pide umiatsiatut ilusilerlugu.",
          "Ujaqqami imaluunniit saviminermi assut kissartumi naqqa kajortillunilu immussuaq qalaalernissaata tungaanut iffioruk, piumagaanni sinaa iffiornerup kingorna annikitsumik tanillugu."
        ]
      },
      "variants": [
        "Kaşarlı pide immussuarmik akulik.",
        "Kıymalı pide neqimik aserortikkamik mamarsaatitalimmik akulik.",
        "Kuşbaşılı pide neqinik mikisunik aggukkanik akulik.",
        "Mannik ilaat sanariaasiini iffiornerup naalernerani qaavanut aserortinneqarsinnaavoq."
      ],
      "serving": [
        "Sanimoortumik aggortarneqakkajuppoq kissartillugulu sassaalliutigineqarluni.",
        "Salaati nutaaq, citroni imaluunniit ayran neqimik immussuarmillu mamassusilinnut naleqqupput."
      ],
      "commonMistakes": [
        "Qaavanut annertuallaamik ilillugit naqqa isugutappallaalersillugu.",
        "Kissassuseq sakkukippallaaq naqittagaq kajortinnagu panertillugu.",
        "Sinaa issusuallaamik ilusilersorlugu oqimaatsunngortillugu iffiamut assingulersillugulu."
      ]
    }
  },
  "cacio-e-pepe": {
    "summary": "Romami pasta pecorino romano-mik qasilitsunillu qernertunik akulik, pastap imaanik stivelse-limmik kinertumik miseqqanngorlugu akusaq.",
    "body": {
      "overview": "Cacio e pepe pastaliornermi periutsimik ersarissumik takutitsivoq: akussat ikimmata immussuaq, kissassuseq pastallu imia eqqortumik ataatsimoortinneqassapput. Miseqqaq emulsioniuvoq, immussuaq aatsitaq pasta-p qaavanut ilisaannaanngitsoq.",
      "history": "Nerisassiaq Romamut Lazio-mullu attuumassuteqarpoq, amerlanertigut paarsisartut ulluinnarnilu nerisassiat panertunik sivisuumillu toqqortarineqarsinnaasunik akullit attuumassuteqartinneqarlutik. Neriniartarfinni nutaaliaasuni emulsioni ilusialu eqqoqqissaartoq pingaartinneqarput.",
      "flavor": "Pecorino kimittumik tarajortumillu mamaqartoq qasilitsut tipigissut qajuusanillu pasta-p tungusunninnera ataatsimoorput. Mamassuseqartariaqarpoq oqimaatsuunani.",
      "technique": "Immussuaq imerpalasumut aatsissinnaasumut kissartumut akulerunneqassaaq, kissarpallaarpat protein-it kinernerit pilersissavaat. Immussuaq aserorteqqissaarneqartoq pastallu imia annikitsukkuutaarlugu akuliunneqartoq iluaqutaapput.",
      "essentials": [
        "Pasta qaavani stivelse naammattoq, amerlanertigut tonnarelli imaluunniit spaghetti.",
        "Pecorino romano aserorteqqissaarneqartoq.",
        "Qasilitsut qernertut aserorterlaat annikitsumik siatat.",
        "Pastap imia stivelse-lik miseqqamik ataqatigiissaarisoq."
      ],
      "recipe": {
        "label": "Cacio e pepe",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 25",
        "ingredients": [
          "400 g spaghetti imaluunniit tonnarelli",
          "150 g pecorino romano aserorteqqissaarneqartoq",
          "2 tsk qasilitsut qernertut aserortilaarneqartut",
          "taratsut",
          "pastap imia naammattoq"
        ],
        "steps": [
          "Qasilitsut siatsivimmi angisuumi tipigissaalernissaasa tungaanut sivikitsumik siakkit.",
          "Pasta imermi taratsunik annikitsunik akulimmi uuguk pastallu imia deciliterit arlallit toqqorlugit.",
          "Pecorino pastap imianik nillorseeqqinneqarsimasumik annikitsumik akuleruguk kinertumik manissumik krem-inngortillugu.",
          "Pasta uungajattoq qasilitsunut pastallu imianut annikitsumut siatsivimmi akuliuguk kissartumillu peeruk.",
          "Immussuarmik krem annikitsukkuutaarlugu akuliuguk pastallu imianik naleqqussarlugu miseqqap qillalillunilu pasta qallerluarnissaata tungaanut."
        ]
      },
      "variants": [
        "Tonnarelli sukanganerusumik stivelseqarnerusumillu ilasaataavoq.",
        "Spaghetti nalinginnaavoq pissarsiarineqarsinnaallunilu.",
        "Igasut ilaat qasilitsunik assigiinngitsunik aserortikkanik tipigissuseqarnerulersitsisarput."
      ],
      "serving": [
        "Ingerlaannaq sassaalliutigiuk miseqqaq nilloruni sukkasuumik kinertunngortarpoq.",
        "Qasilitsut qaavanut ilitat tipigissapput immussuup mamassusia tungaannarsisinngikkaluarlugu."
      ],
      "commonMistakes": [
        "Pecorino siatsivimmut assut kissartumut akuliullugu immussuaq kinernerit pilersillugit.",
        "Pastap imia annikippallaaq emulsioni imerpalasuutinniarlugu.",
        "Imeq uutsivik tarajorpallaaq immussuarlu tarajortoq."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
