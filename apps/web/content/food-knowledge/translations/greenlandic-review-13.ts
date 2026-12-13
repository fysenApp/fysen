import type { FoodKnowledgeArticle } from "../types.ts";

type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
// Machine-assisted Kalaallisut working drafts. Native linguistic and culinary review required before display.
export const greenlandicArticleReview13 = {
  "mapo-tofu": {
    "summary": "Sichuanimi nerisassiaq tofu aqilluinnartoq chilimik, bønninik fermenterikkanik sichuanpeberimillu miseqqalik.",
    "body": {
      "overview": "Mapo tofu-mi tofu aqitsoq miseqqarlu kimittoq assigiinngissuteqarput: chili-p kimittussusia sichuanpeberillu citrus-imik mamassusia qasilinnermillu malugisaqartitsinera. Neqi aserortigaq atorneqakkajuppoq, svampinilli neqitaqanngitsumik sanasoqarsinnaavoq.",
      "history": "Nerisassiaq Sichuanimi Chengdu-mut attuumassuteqarpoq, nunanilu allani Sichuanip nerisassaasa ilisimaneqarnerpaat ilagaat. Kinap avataani bønnit fermenterikkat sichuanpeberilu annikinnerusumik atorneqakkajupput.",
      "flavor": "Kimittoq, tarajortoq fermenterikkamik umamimillu mamaqartoq. Ma-la tassaavoq chilip kimittussusia sichuanpeberillu qasilinnermik malugisaqartitsinera.",
      "technique": "Tofu mianersortumik suliaruk, miseqqaq siulliullugu sanallugu. Sichuanpeberi miseqqamut ilanngunneqartarpoq, naggataatigullu aserorterlaaq qaavanut ilineqarsinnaalluni.",
      "essentials": [
        "Tofu aalajangersimasoq imaluunniit aqilluinnartoq sakkukitsumik uunneqarsinnaasoq.",
        "Doubanjiang – chili-mik bønninillu pasta fermenterigaq.",
        "Sichuanpeberi ma-la-mik mamassuseqartitsisoq.",
        "Qajoq, sojasovs, mamarsaatissat stivelse-lu annikitsoq miseqqap kinertussusianut."
      ],
      "recipe": {
        "label": "Mapo tofu angerlarsimaffimmi",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 30",
        "ingredients": [
          "500 g tofu aggugaq",
          "200 g puulukip neqaa aserortigaq imaluunniit svampit mikisunngorlugit aggukkat",
          "2 ss doubanjiang",
          "1 tsk sichuanpeberi aserortigaq",
          "2 fed hvidløg",
          "1 ss ingefær mikisunngorlugu aggugaq",
          "3 dl kukkukuup imaluunniit naatitat qajuat",
          "1 ss sojasovs",
          "1 tsk maisenna imermut akugaq",
          "forårsløg"
        ],
        "steps": [
          "Neqi imaluunniit svampit siatsivimmi kissartumi siarluakkit.",
          "Doubanjiang, hvidløg, ingefær sichuanpeberillu affaa akuliukkit tipigissaalernissaasa tungaanut sivikitsumik siarlugit.",
          "Qajoq sojasovs-ilu kuikkit tofu-lu mianersortumik miseqqamut ikillugu.",
          "Minutsit arlallit sakkukitsumik qalaartiguk maisenna-millu akussaq mianersortumik akuliullugu kinersarlugu.",
          "Aatsaat sassaalliutilinngitsiarlugu forårsløg sichuanpeberilu sinneruttoq qaavanut ilikkit."
        ]
      },
      "variants": [
        "Ileqquusumik neqimik aserortikkamik, amerlanertigut puulukip imaluunniit nersussuup neqaanik akulik.",
        "Neqitaqanngitsoq svampinik piumagaannilu bønninik qernertunik fermenterikkanik akulik.",
        "Neriniartarfinni sakkukinnerusut chilimik sichuanpeberimillu annikinnerusunik akullit."
      ],
      "serving": [
        "Riisit aalamik uutat miseqqamik milluaasinnaasut ilagalugit sassaalliutigiuk.",
        "Naatitaq qorsuk pisariitsoq illulerutitut allaanerusumik mamaqartitsivoq."
      ],
      "commonMistakes": [
        "Doubanjiang chilimik miseqqamik nalinginnaasumik kisiat taarserlugu.",
        "Sakkortuumik aalatitsineq tofu-lu seqummarlugu.",
        "Sichuanpeberi sivisuumik uullugu mamassusia annaallugu."
      ]
    }
  },
  "pad-thai": {
    "summary": "Thailandimi wok-imi riisinik nudlitalik miseqqamik tungusunnittumik, seernartumik tarajortumillu, manninnik jordnøddinillu lime-mik bønnespirer-inillu akulik.",
    "body": {
      "overview": "Pad thai-mi nudlit sukangalaartuussapput miseqqallu nudlit qallerlugit nerisassaq imerpallaalinngikkaa. Tamarind seernassutsimut pingaaruteqarpoq fiskesovs sioraasallu tarajornermik tungusunninnermillu ilasaataallutik.",
      "history": "Nerisassiaq 1900-kkunni Thailandimi nunap nerisassaattut pingaaruteqalersimavoq, nunanilu allani Thailandip nerisassaasa ilisimaneqarnerpaat ilagaat. Neriniartarfinni tungusunninnera neqimillu atuineq assigiinngillat.",
      "flavor": "Tungusunnittoq, seernartoq, tarajortoq umamillillu jordnøddinik lime-millu nutaamik mamaqartoq. Chili kiminnerulersitsinissamut immikkut sassaalliutigineqakkajuppoq.",
      "technique": "Riisinik nudlit imermut kinikkit siumut naammassivillugit uunnagit. Wok kissarluassaaq miseqqarlu siatsinnginnermi akulerunneqarsimassalluni.",
      "essentials": [
        "Riisinik nudlit saattut.",
        "Tamarind, fiskesovs sioraasallu miseqqamut tunngaviusut.",
        "Manniit, tofu, raajat imaluunniit kukkukuup neqaa sanariaaseq naapertorlugu.",
        "Bønnespirer, jordnødder, lime piumagaannilu hvidløgspurløg."
      ],
      "recipe": {
        "label": "Pad thai tofu-mik raajanillu akulik",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 35",
        "ingredients": [
          "300 g riisinik nudlit saattut",
          "3 ss tamarindkonsentrat",
          "3 ss fiskesovs",
          "2–3 ss palmesukker imaluunniit sioraasat kajortut",
          "2 manniit",
          "200 g tofu aalajangersimasoq",
          "200 g raajat qalipaajakkat, piumagaanni",
          "150 g bønnespirer",
          "60 g jordnødder siatat",
          "lime forårsløg-ilu"
        ],
        "steps": [
          "Nudlit imermut kinikkit peqissinnaalernissaasa tungaanut, suli sukangalaartillugit.",
          "Tamarind, fiskesovs sioraasallu akullugit kissakkit manissumik miseqqanngorlugit.",
          "Tofu raajallu atorneqassappata wok-imi kissartumi sukkasuumik siakkit sinaanullu illuartillugit.",
          "Manniit ikikkit, kingornalu nudlit miseqqarlu akuliullugit sukkasuumik aalatikkit nudlit aqillutillu qillalernissaasa tungaanut.",
          "Bønnespirer amerlanersaat akuliukkit jordnødder, lime forårsløg-ilu ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Raajalik neriniartarfinni nalinginnaasoq.",
        "Kukkukuup neqaanik imaluunniit tofu-mik akulik.",
        "Neqitaqanngitsoq fiskesovs sojasovs-imik taarserlugu tofu-lu amerlanerusut."
      ],
      "serving": [
        "Lime, jordnødder chili-lu ilagalugit sassaalliutigiuk nerisussap nammineq mamassusia naleqqussarsinnaaniassammagu.",
        "Bønnespirer seqummarissuutiinnakkit."
      ],
      "commonMistakes": [
        "Riisinik nudlit wok-imi siatsinnginnermi naammassivillugit uullugit.",
        "Miseqqamik annertuallaamik akuliussineq nerisassaq tungusunnippallaalersillugu nipittoqalersillugulu.",
        "Siatsivik mikivallaartoq imaluunniit nillerpallaaq aalamik uutsisoq wok-imi siatsinani."
      ]
    }
  },
  "tom-yum": {
    "summary": "Thailandimi suppaliaq citrongræs-imik, galangal-imik, makrutlimep pilutaanik, chilimik seernartumillu akulik, amerlanertigut raajalik imaluunniit svampitalik.",
    "body": {
      "overview": "Tom yum qajumi naasut citrus-illu tipigissusiannik sakkortuumik akulik. Nutaaq kimittorlu oqimaatsuunani, allaat kinertumik sanani chilipastamik immummilluunniit akulerneqarpat.",
      "history": "Tom yum Thailandip qiterpasissuani nerisassiornermut qanimut attuumassuteqarpoq assigiinngitsunillu sanariaaseqarluni. Tom yum goong raajalik nunani allani ilisimaneqarnerpaavoq.",
      "flavor": "Seernartoq, kimittoq, tarajortoq citrus-imillu tipigittoq, akussat namminneq tungusunninnerannik akulik, sukkumik annertuumik mamaqarani.",
      "technique": "Mamarsaatissat aserortilaarlugit qajumi uunneqartarput, nalinginnaasumilli nerineqartarnatik. Limep issera naggataatungaani akuliuguk nutaamik mamassusia annaaneqaqqunagu.",
      "essentials": [
        "Citrongræs, galangal makrutlimep pilutai.",
        "Chili fiskesovs-ilu.",
        "Limep issera seernassutsimut.",
        "Raajat, svampit imaluunniit akussat allat sukkasuumik uunneqarsinnaasut."
      ],
      "recipe": {
        "label": "Tom yum goong tunngavigalugu suppaliaq",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 30",
        "ingredients": [
          "1,2 l kukkukuup imaluunniit imarmiut qajuat",
          "2 citrongræsstængler",
          "30 g galangal imaluunniit ingefær",
          "4 makrutlimeblade",
          "2–4 thai-chilit",
          "250 g svampit",
          "300 g raajat uunneqanngitsut",
          "2 ss fiskesovs",
          "3 ss limep issera",
          "koriander"
        ],
        "steps": [
          "Citrongræs galangal-ilu aserortilaarlugit limep pilutai chili-lu qajumi minutsit 10 sakkukitsumik qalaartikkit.",
          "Svampit akuliullugit aqilisikkit.",
          "Raajat ikikkit uulluarsimaleqqissaarnissaasa tungaanut sakkukitsumik uullugit.",
          "Igaq kissartumit peeruk fiskesovs limep isseralu atorlugit mamassusaa naleqqussarlugu.",
          "Koriander ilagalugu ingerlaannaq sassaalliutigiuk. Mamarsaatissat nakkartitsivikkut peerneqarsinnaapput imaluunniit tipigissaatitut qajumiiginnarsinnaallutik."
        ]
      },
      "variants": [
        "Tom yum goong raajalik.",
        "Tom yum gai kukkukuup neqitalik.",
        "Nam khon: kinertoq chilipastamik akulik.",
        "Nam sai: qajoq ersarissoq kinersaatitaqanngitsoq."
      ],
      "serving": [
        "Assut kissartillugu suppatut imaluunniit nerisassat allat ilaattut sassaalliutigiuk.",
        "Riisit illulerutitut kimittussusermik seernassusermillu sakkukillisitsipput."
      ],
      "commonMistakes": [
        "Limep issera sivisuumik uullugu nutaamik tipigissusia annaallugu.",
        "Sioraasat annertuallaartut seernassusia sakkukillisinniarlugu atorlugit.",
        "Raajat svampilluunniit sivisuallaamik uullugit."
      ]
    }
  },
  "pho": {
    "summary": "Vietnamimi nudlinik suppaliaq qajoq ersarissoq mamarsaatilik, riisinik nudlitalik, naasunik amerlanertigullu nersussuup imaluunniit kukkukuup neqaanik akulik.",
    "body": {
      "overview": "Phở-mi qajoq pingaarnerpaavoq. Suppaq ersarissoq mamarsaatissanik siatanik qasilitsunillu sananeqartarpoq. Nudlit neqilu immikkut piareersarneqartarput suppap nutaamik mamassusia ersarissuuneralu attatiinnarniarlugit.",
      "history": "Phở pingaartumik Vietnamip avannaanut attuumassuteqarpoq, 1900-kkut aallartinneranni ineriartortinneqarsimalluni sumiiffinni assigiinngitsunik sanariaaseqalersinnani. Avannaani sanani qaavanut ilitat annikinnerusarput kujataanilu naasut illulerutillu amerlanerit sassaalliutigineqarsinnaallutik.",
      "flavor": "Mamarsaatilik, tungusunnilaarpoq umamillillu, stjerneanis, kaneli uanitsorlu siataq tipigillutik. Naasut nutaat, lime chili-lu mamassuseq naapertorlugu ilanngunneqartarput.",
      "technique": "Qajoq ersarissoq sakkukitsumik qalaartittariaqarpoq qapualu peerneqartariaqarluni. Mamarsaatissat siatsivimmi panertumi siariarlugit qajumi uunneqartarput, nudlillu sassaalliutiginissaasa tungaanut immikkut piareersarneqarlutik.",
      "essentials": [
        "Nersussuup imaluunniit kukkukuup qajua ersarissoq.",
        "Uanitsoq ingefærilu siatat.",
        "Stjerneanis, kaneli mamarsaatissallu allat.",
        "Riisinik nudlit saattut, naasut qaavanullu ilitassat nutaat."
      ],
      "recipe": {
        "label": "Phở gà pisariillisaataasoq",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 75",
        "ingredients": [
          "1,5 l kukkukuup qajua mamarluartoq",
          "400 g kukkukuup siffii",
          "1 uanitsoq avitaq",
          "50 g ingefær",
          "2 stjerneanis",
          "1 kanelstang mikisoq",
          "2 ss fiskesovs",
          "300 g riisinik nudlit saattut",
          "forårsløg korianderilu",
          "lime chili-lu"
        ],
        "steps": [
          "Uanitsoq ingefærilu siatsivimmi panertumi aggugaasa taartunik qalipaateqalernissaasa tungaanut siakkit.",
          "Qajoq, kukkukuup neqaa, uanitsoq, ingefær mamarsaatissallu sakkukitsumik qalaartikkit neqi aqilinissaata tungaanut.",
          "Kukkukuup neqaa qaqiguk qajorlu nakkartitsivikkut salillugu fiskesovs-imillu mamassusaa naleqqussarlugu.",
          "Riisinik nudlit immikkut piareersakkit skålinullu kissartunut agguarlugit kukkukuup neqaa saattunngorlugu aggugaq ilallugu.",
          "Qajoq qalaartoq qaavanut kuiguk naasut, lime chili-lu ilagalugit sassaalliutigalugu."
        ]
      },
      "variants": [
        "Phở bò nersussuup neqaanik akulik.",
        "Phở gà kukkukuup neqaanik akulik.",
        "Avannaani sanariaaseq qaavanut ilitassanik annikitsunik tungusunnippallaanngitsumillu akulik.",
        "Kujataani sanariaaseq naasunik bønnespirer-inillu amerlanerusunik ilalik."
      ],
      "serving": [
        "Naasut lime-lu nerinerup ingerlanerani annikitsukkuutaarlugit ilanngunneqartarput.",
        "Qajoq skålimut kuineqarnermini assut kissartuussaaq."
      ],
      "commonMistakes": [
        "Qajup sakkortuumik qalaartinneratigut ersarissuunera annaallugu.",
        "Mamarsaatissat annertuallaartut suppaq oqimaatsunngortillugu.",
        "Riisinik nudlit uutat sivisuumik uninngatillugit imminnut nipitillugit."
      ]
    }
  },
  "banh-mi": {
    "summary": "Vietnamimi baguette sandwich iffiamik seqummarissumik, naatitanik syltet-inik, naasunik, chilimik neqimillu imaluunniit tofu-mik imalik.",
    "body": {
      "overview": "Bánh mì iffiamut sandwich-inullu taaguutaavoq. Iffiaq oqitsoq seqummarissoq imaanut mamassuseqarluartumut, seernartumut, koriander-imut nutaamut chilimullu assigiinngissuteqarpoq.",
      "history": "Nerisassiaq Vietnamiap nunasiaataaneranut attuumassuteqarpoq, Frankrigimi baguette paté-lu Vietnamimi mamassutsinut akussanullu naleqqussarneqarsimallutik. Sumiiffinni inunnilu assigiinngitsorpassuarnik sanariaaseqarpoq.",
      "flavor": "Seqummarissoq, nutaamik mamaqartoq, seernartoq tarajortorlu kimittukkajullunilu. Mayonnaise imaluunniit paté orsumik ilasaataapput naatitat syltet-it naasullu seernassusiannik oqimaaqatigiissinneqarlutik.",
      "technique": "Iffiaq sivikitsumik kissaguk qaava seqummarissunngorlugu ilua panertinnagu. Naatitat syltet-it imassap kinertup mamassusianut naleqquttumik seernassuseqassapput.",
      "essentials": [
        "Baguette oqitsoq imaluunniit bánh mì-iffiaq.",
        "Gulerod daikon-ilu imaluunniit radiser syltet-it.",
        "Koriander, agurki chili-lu.",
        "Puulukip neqaanik, kukkukuup neqaanik, paté-mik, omelet-imik imaluunniit tofu-mik imassat."
      ],
      "recipe": {
        "label": "Bánh mì citrongræs-imik tofu-lik",
        "yield": "4 sandwichit",
        "time": "Miss. minutsit 40",
        "ingredients": [
          "4 baguettit mikisut",
          "400 g tofu aalajangersimasoq",
          "1 citrongræsstængel mikisunngorlugu aggugaq",
          "2 ss sojasovs",
          "1 ss sioraasat",
          "2 gulerødder",
          "150 g daikon imaluunniit radiser",
          "4 ss riseddike",
          "agurki korianderilu",
          "mayonnaise chili-lu"
        ],
        "steps": [
          "Gulerod daikon-ilu saattunngorlugit aggukkit riseddike-mut, sioraasanut taratsunullu annikitsunut kinillugit.",
          "Tofu naqillugu imia peeruk, saattunngorlugu aggorlugu citrongræs, sojasovs sioraasallu annikitsut akullugit marinadelersorlugu.",
          "Tofu assut kissartumi qaavata kajortinnissaata tungaanut siaguk.",
          "Baguettit sivikitsumik kissakkit avillugit mayonnaise-millu tanillugit.",
          "Tofu, naatitat syltet-it, agurki, koriander chili-lu ilikkit ingerlaannarlu sassaalliutigiuk."
        ]
      },
      "variants": [
        "Bánh mì thịt puulukip neqaanik assigiinngitsunik akulik.",
        "Kukkukuup neqaanik citrongræs-ilimmik imaluunniit grillikkamik imalik.",
        "Neqitaqanngitsoq tofu-mik, svampinik imaluunniit omelet-imik imalik."
      ],
      "serving": [
        "Nutaaq iffiaq suli seqummaritsillugu nerineqartarpoq.",
        "Chili korianderilu nutaaq mamassusianik kiminnerulersitsipput."
      ],
      "commonMistakes": [
        "Baguette oqimaatsoq sukangasorlu imassap mamassusianik tungaannarsisitsisoq.",
        "Naatitat syltet-it tungusunnippallaat seernassuseqarpianngitsut.",
        "Sassaalliutiginnginnerani sivisuumik iffiamik immersineq iffiaq aqilisinneqarluni."
      ]
    }
  },
  "butter-chicken": {
    "summary": "Indiap avannaani kukkukuup neqaanik nerisassiaq tomatinik punnermillu kinertumik mamarsaatitalimmik miseqqalik, murgh makhani-mik ilisimaneqartoq.",
    "body": {
      "overview": "Butter chicken kukkukuup neqaanik marinadelikkamik grillikkamik imaluunniit assut kissartumi siatamik tomatinik, punnermik amerlanertigullu immuup qalipaanik manissumik miseqqamut akulerussineruvoq. Tungusunninneq kinertussuserlu kisiisa pinnagit tomatip seernassusia, neqip pujoqqamik mamassusia mamarsaatissallu malunnaateqartariaqarput.",
      "history": "Nerisassiaq Delhi-mut Indiallu avinneqarnerata kingorna neriniartarfiit ineriartortinneqarnerannut attuumassuteqarpoq. Kukkukuup neqaanik tandoor-imi siatamik makhani-mik kinertumik miseqqamut akulerussinermut qanimut attuumassuteqarpoq.",
      "flavor": "Kinertoq sakkukitsumik mamarsaatilik, tomatinik punnermillu mamaqartoq, amerlanertigut bukkehornkløver-imik immikkut tipigittoq.",
      "technique": "Marinade neqimut mamassuseqartitsillunilu aqilisitsissaaq assullu kissartumi siatsineq neqip qaavanik kajortitsissalluni. Miseqqaq kinersaruk aatsaat naggataatigut punnerlu immuup qalipaa akuliullugit.",
      "essentials": [
        "Kukkukuup neqaa jogurtimik, ingefær-imik, hvidløg-imik mamarsaatissanillu marinadeligaq.",
        "Tomatinik miseqqap seernarpallaarnera peerneqarnissaata tungaanut uunneqartoq.",
        "Punneq piumagaannilu immuup qalipaa kinertussusermut, mamarsaatissat tungaannarsisinnagit.",
        "Kasuri methi imaluunniit mamarsaatissat allat naggataatigut."
      ],
      "recipe": {
        "label": "Butter chicken angerlarsimaffimmi",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 75 + marinadelersuineq",
        "ingredients": [
          "700 g kukkukuup siffiata neqaa aggugaq",
          "150 g jogurti",
          "2 ss ingefær hvidløgilu aserortikkat",
          "1 tsk garam masala",
          "1 tsk spidskommen aserortigaq",
          "1 tsk chilipulver mamassuseq naapertorlugu",
          "500 g tomatit aserortikkat",
          "50 g punneq",
          "1 dl piskefløde",
          "1 tsk kasuri methi, piumagaanni",
          "taratsut citronilu"
        ],
        "steps": [
          "Kukkukuup neqaa jogurti, ingefær hvidløgillu affaat mamarsaatissallu akullugit minnerpaamik minutsit 30 marinadelersoruk.",
          "Neqi immikkoortukkaarlugu assut kissartumi siaguk imaluunniit grilliguk qaavata kajortinnissaata tungaanut.",
          "Tomatit mamarsaatissanut sinneruttunut akullugit miseqqaq kinillunilu qillalernissaata tungaanut uuguk.",
          "Punneq immuullu qalipaa akuliukkit kukkukuullu neqaa miseqqamut utertillugu uulluarsimaleqqissaartillugu.",
          "Taratsut, citroni kasuri methilu aserortigaq atorlugit sassaalliutilinngitsiarlugu mamassusaa naleqqussaruk."
        ]
      },
      "variants": [
        "Neriniartarfinni sanariaaseq immikkut manissumik nakkartitsivikkut salitamik miseqqalik.",
        "Oqinnerusumik sanaaq immuup qalipaanik annikinnerusunik tomatinillu amerlanerusunik akulik.",
        "Paneer imaluunniit tofu miseqqamut tassunga neqitaqanngitsumik sanariaatsimi atorneqarsinnaapput."
      ],
      "serving": [
        "Basmatiriisit, naan imaluunniit roti ilagalugit sassaalliutigiuk.",
        "Salaati nutaaq imaluunniit naatitat syltet-it seernartut miseqqap kinertup mamassusianik oqimaaqatigiissaaripput."
      ],
      "commonMistakes": [
        "Kukkukuup neqaa uunneqanngitsoq kajortillugu siarinagu toqqaannartumik miseqqami uullugu.",
        "Sioraasat annertuallaartut nerisassaq naggataarutitut tungusunnittunngortillugu.",
        "Immuup qalipaata tomatit mamarsaatissallu mamassusiat tungaannarsisillugu."
      ]
    }
  },
  "tandoori": {
    "summary": "Indiap avannaani sanariaaseq neqit imaluunniit akussat allat marinadelikkat tandoor-imi ruujoritut ilusilimmi assut kissartumi siarneqartarput.",
    "body": {
      "overview": "Tandoori siullermik sanariaatsimut taaguutaavoq. Akussat jogurtimik, seernartunik mamarsaatissanillu marinadelersorneqakkajupput tandoor-imi assut kissartumi siatinnagit, sukkasuumik siatsinermik kajortunik sinaaqarnermillu isugutattumik iloqarnermik kinguneqartumik.",
      "history": "Tandoor-ikkut kissarsuutit Asiap kujataani qiterpasissuanilu sivisuumik ileqquupput. Tandoori chicken Indiap avannaani Punjabimilu neriniartarfiit nerisassaannut qanimut attuumassuteqarpoq 1900-kkunnilu Indiami nerisassiornermi ilisimaneqarlualersimalluni.",
      "flavor": "Jogurti seernartoq, mamarsaatissat, pujoqqap mamassusia sinaallu kajortut kimittumik, kisianni assut kimittariaqanngitsumik, mamaqartitsipput. Citroni, uanitsoq chutney-lu nutaamik mamassuseqartitsipput.",
      "technique": "Marinade sunniuteqarnissamut piffissaqassaaq, akussalli qaavat assut kissartumut ilineqarnerminni imerpallaassanngilaq. Angerlarsimaffimmi kissarsuut assut kissartoq imaluunniit grilli akussat avatangiisaanni silaannaqartillugu atorneqarsinnaavoq.",
      "essentials": [
        "Jogurti mamarsaatissanik akulik aqilisinermut iluaqutaasoq.",
        "Ingefær, hvidløg mamarsaatissallu soorlu spidskommen, koriander garam masala-lu.",
        "Citronip imaluunniit limep seernassusia.",
        "Kissassuseq toqqaannartoq sakkortooq sinaanik kajortitsisoq iluanik panertitsinani."
      ],
      "recipe": {
        "label": "Angerlarsimaffimmi tandoori tunngavigalugu kukkukuup neqaa",
        "yield": "Inunnut 4-nut",
        "time": "Minutsit 45 + marinadelersuineq",
        "ingredients": [
          "700 g kukkukuup siffiata neqaa saaneqanngitsoq",
          "150 g jogurti mamassusilersugaanngitsoq",
          "2 ss citronip issera",
          "3 fed hvidløg aserortikkat",
          "20 g ingefær aserortigaq",
          "1 tsk spidskommen",
          "1 tsk koriander aserortigaq",
          "1 tsk garam masala",
          "1 tsk paprikap pulveria imaluunniit kashmiri chili",
          "taratsut",
          "1 ss uulia mamassuseqanngitsoq"
        ],
        "steps": [
          "Jogurti, citroni, ingefær, hvidløg, mamarsaatissat taratsullu akulerutikkit.",
          "Kukkukuup neqaa marinadimut akuliuguk minnerpaamik nalunaaquttap akunnerini 2-nni uninngatiguk, piumagaanni unnuaq naallugu.",
          "Kissarsuut kissassusiata annerpaaffianut kissaguk grillimik imaluunniit ujaqqamik saviminermilluunniit kissartumik atorlugu.",
          "Kukkukuup neqaa ristimut imaluunniit brettimut silaannaqartillugu inissiguk sinaavi kajortillutillu uulluarsimaleqqissaarnissaasa tungaanut siarlugu.",
          "Neqi sivikitsumik uninngatiguk citroni, uanitsoq, koriander chutney-lu ilagalugit sassaalliutigiuk."
        ]
      },
      "variants": [
        "Tandoori chicken: neriniartarfinni ileqquusumik kukkukuup neqaanik sanaaq.",
        "Paneer tikka: paneer naatitat assingusumik marinadelikkat assut kissartumi siatat.",
        "Fish tikka: aalisagaq aalajangersimasoq sivikinnerusumik marinadeligaq sukkasuumik siataq.",
        "Tandoori naatitat: blomkål, svampit imaluunniit paprika periutsimut naleqqupput."
      ],
      "serving": [
        "Naan imaluunniit riisit, uanitsoq uunneqanngitsoq, citroni chutney-lu qorsuk ilagalugit sassaalliutigiuk.",
        "Tandoori nerisassatut pingaarnerusutut imaluunniit nerisassat allat ilaattut sassaalliutigineqarsinnaavoq."
      ],
      "commonMistakes": [
        "Kissassuseq sakkukippallaaq akussat marinadimi uunneqartut kajortinnatik.",
        "Marinade imerpalasoq qaavani annertuallaartoq.",
        "Neqi orsukitsoq sivisuallaamik siallugu."
      ]
    }
  },
  "chana-masala": {
    "summary": "Indiap avannaani Punjabimilu kikærtinik mamarsaatitalimmik nerisassiaq tomatinik, uanitsunik, ingefær-imik seernartumillu mamassusilik.",
    "body": {
      "overview": "Chana masala kikærtinik pisariitsunik mamassuseqarluartumik nerisassiornermik takutitsivoq. Kikærtit uanitsunik, tomatinik mamarsaatissanillu kinertumik masalami uunneqartarput miseqqap qallerluarnissaasa tungaanut, naggataatigullu seernartunik naasunillu nutaanik ilaneqakkajullutik.",
      "history": "Indiap avannaani Pakistanimilu assigiinngitsorpassuarnik sananeqartarpoq chole-millu assingussuteqarluni. Mamarsaatissat miseqqallu annertussusiat sumiiffinni, angerlarsimaffinni sassaalliisarnermilu assigiinngillat.",
      "flavor": "Mamarsaatilik, naatitatut mamaqartoq seernartorlu, uanitsup tomatillu sivisuumik siatup tungusunninnerannik akulik. Amchur imaluunniit citroni naggataatigut immikkut nutaamik mamassuseqartitsisinnaapput.",
      "technique": "Masala sivisuumik siaguk uanitsoq tomatilu uunneqanngitsutut mamaqarunnaarnissaat tikillugu. Kikærtit ilaat igap sinaanut naqillugit aserortinneqarsinnaapput miseqqap kinernissaa pillugu orsumik annertuumik akuliussinani.",
      "essentials": [
        "Kikærtit uutat imermik uutsivigineqarsimasumik annikitsumik ilallit.",
        "Uanitsoq, tomati, ingefær hvidløgilu masalamut kinertumut tunngaviusut.",
        "Spidskommen, koriander, garam masala chili-lu.",
        "Amchur, citroni imaluunniit tamarind seernassutsimut sanariaaseq naapertorlugu."
      ],
      "recipe": {
        "label": "Chana masala",
        "yield": "Inunnut 4-nut",
        "time": "Miss. minutsit 45",
        "ingredients": [
          "2 dåser kikærter errortukkat",
          "2 uanitsut mikisunngorlugit aggukkat",
          "3 tomatit imaluunniit 1 dåse tomatit aggukkat",
          "3 fed hvidløg",
          "20 g ingefær",
          "1 tsk spidskommenfrø",
          "2 tsk koriander aserortigaq",
          "1 tsk garam masala",
          "chili gurkemejelu mamassuseq naapertorlugu",
          "1 tsk amchur imaluunniit citronip issera",
          "koriander"
        ],
        "steps": [
          "Spidskommen uuliamut tipigissaalernissaata tungaanut siaguk uanitsoq akuliullugu kajortilluarlugu.",
          "Ingefær, hvidløg mamarsaatissallu panertut akuliukkit sivikitsumik siarlugit.",
          "Tomatit akuliukkit masala kinillunilu qillalernissaata tungaanut qalaartillugu.",
          "Kikærtit imerlu annikitsoq akuliukkit minutsit 15–20 sakkukitsumik qalaartillugit kikærtillu ilaat aserorterlugit miseqqaq kinersarlugu.",
          "Garam masala, seernartoq korianderilu nutaaq naggataatigut akuliukkit."
        ]
      },
      "variants": [
        "Chole Punjabimi assigiinngitsunik sanariaasilik.",
        "Chana panernerusoq tamulugassatut imassatut sassaalliutigineqartoq.",
        "Taartuunerusunik sanani tii, amla imaluunniit akussat allat qalipaataanik mamassusianillu ilasaataasut."
      ],
      "serving": [
        "Riisit, roti, naan imaluunniit bhatura sanariaaseq naapertorlugu ilagalugit sassaalliutigiuk.",
        "Uanitsoq uunneqanngitsoq, citroni naasullu nutaamik mamassuseqartitsipput."
      ],
      "commonMistakes": [
        "Masala uanitsoq tomatillu naammattumik kinersarneqannginneranni unitsillugu.",
        "Imeq annertuallaartoq nerisassaq kikærtinik suppanngortillugu.",
        "Seernartup puigorneqarnera nerisassarlu oqimaatsumik mamassuseqalersillugu."
      ]
    }
  }
} as const satisfies Readonly<Record<string, { summary: string; body: ArticleBody }>>;
