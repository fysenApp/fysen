type RestaurantIdentity = { readonly name: string; readonly address: string };

const subway = {
  logo: "/restaurants/subway/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Subway_2016_logo.svg",
} as const;

const subwayBranches: ReadonlyArray<readonly [string, string]> = [
  [
    "subway bogstadveien",
    "bogstadveien 41b"
  ],
  [
    "subway byporten",
    "jernbanetorget 6"
  ],
  [
    "subway galleriet",
    "schweigaards gate 6"
  ],
  [
    "subway lambertseter",
    "cecilie thoresens vei 17"
  ],
  [
    "subway lille grensen",
    "akersgata 43"
  ],
  [
    "subway linderud senter",
    "erich mogensøns vei 38"
  ],
  [
    "subway pilestredet",
    "pilestredet 41c"
  ],
  [
    "subway skippergata",
    "skippergata 25a"
  ],
  [
    "subway stovner",
    "stovner senter 3"
  ],
  [
    "subway tveita senter",
    "tvetenveien 150"
  ]
];

const burgerKing = {
  logo: "/restaurants/burger-king/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Burger_King_2020.svg",
} as const;

const burgerKingBranches: ReadonlyArray<readonly [string, string]> = [
  [
    "burger king hegdehaugsveien",
    "hegdehaugsveien 32"
  ],
  [
    "burger king klingenberg",
    "klingenberggata 5"
  ],
  [
    "burger king majorstuen",
    "valkyriegata 11a"
  ],
  [
    "burger king manglerud",
    "plogveien 6"
  ],
  [
    "burger king mortensrud",
    "lofsrudveien 6"
  ],
  [
    "burger king sæter",
    "ekebergveien 235"
  ],
  [
    "burger king storgata",
    "storgata 14 18"
  ],
  [
    "burger king stovner senter",
    "stovner senter 3"
  ],
  [
    "burger king torggata",
    "torggata 24"
  ],
  [
    "burger king ullevål",
    "sognsveien 75a"
  ]
];

const mcdonalds = {
  logo: "/restaurants/mcdonalds/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://commons.wikimedia.org/wiki/File:McDonald%27s_Golden_Arches.svg",
} as const;
const mcdonaldsBranches: ReadonlyArray<readonly [string, string]> = [
  [
    "mcdonald s alna senter",
    "strømsveien 245"
  ],
  [
    "mcdonald s bryn senter",
    "østensjøveien 79"
  ],
  [
    "mcdonald s cc vest",
    "lilleakerveien 16"
  ],
  [
    "mcdonald s furuset",
    "tevlingveien 17"
  ],
  [
    "mcdonald s grorud",
    "grorudveien 73"
  ],
  [
    "mcdonald s klingenberggaten",
    "klingenberggata 4"
  ],
  [
    "mcdonald s majorstuen",
    "valkyriegata 13a"
  ],
  [
    "mcdonald s storgata",
    "storgata 15"
  ],
  [
    "mcdonald s thv meyersgate",
    "thorvald meyers gate 35 41"
  ]
];

const starbucks = {
  logo: "/restaurants/starbucks/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Starbucks-wordmark-green.svg",
} as const;
const starbucksBranches: ReadonlyArray<readonly [string, string]> = [
  [
    "starbucks aker brygge",
    "stranden 7"
  ],
  [
    "starbucks bogstadveien",
    "bogstadveien 60a"
  ],
  [
    "starbucks grønland",
    "grønlandsleiret 1"
  ]
];

const maxBurgers = {
  logo: "/restaurants/max/logo.png",
  exterior: null,
  interior: null,
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Max_(Restaurant)_logo.svg",
} as const;
const maxBurgersBranches: ReadonlyArray<readonly [string, string]> = [
  [
    "max egertorget",
    "karl johans gate 18c"
  ],
  [
    "max grønland",
    "tøyengata 2"
  ]
];

const tgiFridays = {
  logo: "/restaurants/tgi-fridays/logo.png",
  exterior: null,
  interior: null,
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Tgi_fridays_logo13.svg",
} as const;
const tgiFridaysBranches: ReadonlyArray<readonly [string, string]> = [
  [
    "tgi fridays oslo city",
    "biskop gunnerus gate 3"
  ]
];

const byporten = {
  logo: "/restaurants/egon-byporten/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://egon.no/restauranter/oslo/egon-byporten",
} as const;

const karlJohan = {
  logo: byporten.logo,
  exterior: null,
  interior: null,
  sourceUrl: "https://egon.no/restauranter/oslo/egon-karl-johan",
} as const;

const nordstrand = {
  logo: byporten.logo,
  exterior: null,
  interior: null,
  sourceUrl: "https://egon.no/restauranter/oslo/egon-nordstrand",
} as const;

const storo = {
  logo: byporten.logo,
  exterior: null,
  interior: null,
  sourceUrl: "https://egon.no/restauranter/oslo/egon-storo",
} as const;

const ulleval = {
  logo: byporten.logo,
  exterior: null,
  interior: null,
  sourceUrl: "https://egon.no/restauranter/oslo/egon-ullevaal",
} as const;

const peppesEnsjo = {
  logo: "/restaurants/peppes/logo.svg",
  exterior: "/restaurants/peppes-ensjo/exterior-filter-v1.webp",
  exteriorOriginal: "/restaurants/peppes-ensjo/exterior.jpg",
  photoTreatment: "filter",
  interior: null,
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Peppes_Pizza_p%C3%A5_Ensj%C3%B8_(oktober_2017).jpg",
  photoCredit: "Kjetil Ree",
  photoDate: "2017-10-08",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;

const peppesStortingsgata = {
  logo: "/restaurants/peppes/logo.svg",
  exterior: "/restaurants/peppes-stortingsgata/exterior-filter-v1.webp",
  exteriorOriginal: "/restaurants/peppes-stortingsgata/exterior.jpg",
  photoTreatment: "filter",
  interior: null,
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Peppes_Pizza_Stortingsgata_(2017-01-08).jpg",
  photoCredit: "Kjetil Ree",
  photoDate: "2017-01-08",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;


const peppesLogoOnly = {
  logo: "/restaurants/peppes/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://live.peppes.no/about/restaurants",
} as const;

// Catalog-verified branch name and address pairs; never share branch photos.
const peppesLogoBranches: ReadonlyArray<readonly [string, RegExp]> = [
  ["peppes pizza grorud", /^bergensveien 2 ?a(?: |$)/u],
  ["peppes pizza hauketo", /^nedre prinsdals vei 1(?: |$)/u],
  ["peppes pizza lambertseter", /^oberst rodes vei 42(?: |$)/u],
  ["peppes pizza løren", /^lørenveien 42(?: |$)/u],
  ["peppes pizza nydalen", /^nydalsveien 36 ?a(?: |$)/u],
  ["peppes pizza oslo s", /^jernbanetorget 1(?: |$)/u],
  ["peppes pizza røa", /^griniveien 1(?: |$)/u],
  ["peppes pizza skøyen", /^karenslyst allé 18(?: |$)/u],
  ["peppes pizza solli plass", /^henrik ibsens gate 100(?: |$)/u],
  ["peppes pizza tåsen", /^tåsenveien 31 ?a(?: |$)/u],
];

const delicatessen = {
  logo: "/restaurants/delicatessen/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://delicatessen.no/wp-content/themes/delicatessen/assets/img/logo_fp.svg",
} as const;

const delicatessenBranches: ReadonlyArray<readonly [string, RegExp]> = [
  ["delicatessen grünerløkka", /^søndre gate 8(?: |$)/u],
  ["delicatessen aker brygge", /^holmens gate 2(?: |$)/u],
  ["delicatessen majorstuen", /^vibes gate 8(?: |$)/u],
];

const olivia = {
  logo: "/restaurants/olivia/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://oliviarestauranter.no/wp-content/uploads/2022/11/logo.svg",
} as const;

const oliviaBranches: ReadonlyArray<readonly [string, RegExp]> = [
  ["aker brygge", /^stranden 3(?: |$)/u],
  ["tjuvholmen", /^bryggegangen 4(?: |$)/u],
  ["hegdehaugsveien", /^hegdehaugsveien 34(?: |$)/u],
  ["østbanehallen", /^jernbanetorget 1(?: |$)/u],
  ["eger", /^karl johans gate 23(?: |$)/u],
];

const dognvill = {
  logo: "/restaurants/dognvill/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://cdn.prod.website-files.com/5faa24a9aaffbb0d83d7dcda/647cdafb20dd96af7c16965b_Asset%201.svg",
} as const;

const dognvillBranches: ReadonlyArray<readonly [string, RegExp]> = [
  ["vulkan", /^vulkan 12(?: |$)/u],
  ["tjuvholmen", /^lille stranden 10(?: |$)/u],
  ["bjørvika", /^operagata 6(?: |$)/u],
];

const lorry = {
 logo: "/restaurants/lorry/logo.png",
 exterior: "/restaurants/lorry/exterior-filter-v1.webp",
 exteriorOriginal: "/restaurants/lorry/exterior.jpg",
 photoTreatment: "filter",
 interior: "/restaurants/lorry/interior-photo.jpg",
 interiorPhoto: {
  sourceUrl: "https://lorry.no/",
  sourceName: "Lorry",
  photoCredit: "Lorry",
  photoDate: null,
  licenseUrl: null,
  licenseLabel: null,
 },
 sourceUrl: "https://commons.wikimedia.org/wiki/File:Parkveien_12_med_restaurant_Lorry.jpg",
 photoCredit: "Helge Høifødt",
 photoDate: "2020-04-22",
 licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

const schroder = {
 logo: null,
 exterior: "/restaurants/schroder/exterior-filter-v1.webp",
 exteriorOriginal: "/restaurants/schroder/exterior.jpg",
 photoTreatment: "filter",
 interior: "/restaurants/schroder/interior.jpg",
 interiorPhoto: {
  sourceName: "Wikimedia Commons",
  licenseLabel: "CC BY-SA 4.0",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Restaurant_Schr%C3%B8der_Oslo_with_painting_of_Youngstorget.jpg",
  photoCredit: "Helge Høifødt",
  photoDate: "2016-01-22",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
 },
 sourceUrl: "https://commons.wikimedia.org/wiki/File:Restaurant_Schroder.JPG",
 photoCredit: "Helge Høifødt",
 photoDate: "2007-06-09",
 licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
} as const;

const palmyra = {
 logo: null,
 exterior: "/restaurants/palmyra/exterior.jpg",
 interior: null,
 sourceUrl: "https://commons.wikimedia.org/wiki/File:Palmyra_Cafe_-_2017-02-12.jpg",
 photoCredit: "Kjetil Ree",
 photoDate: "2017-02-12",
 licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;

const louise = {
 logo: "/restaurants/louise/logo.svg",
 exterior: "/restaurants/louise/exterior-filter-v1.webp",
 exteriorOriginal: "/restaurants/louise/exterior.jpg",
 photoTreatment: "filter",
 interior: "/restaurants/louise/interior-photo.jpg",
 interiorPhoto: {
  sourceUrl: "https://www.restaurantlouise.no/no/selskap",
  sourceName: "Louise Restaurant",
  photoCredit: "Louise Restaurant",
  photoDate: null,
  licenseUrl: null,
  licenseLabel: null,
 },
 sourceUrl: "https://commons.wikimedia.org/wiki/File:DS_Louise_Restaurant%2C_Aker_Brygge_(2327057427).jpg",
 photoCredit: "Andy Mitchell",
 photoDate: "2008-03-09",
 licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
} as const;

const kaffistova = {
 logo: "/restaurants/kaffistova/logo.png",
 exterior: null,
 interior: null,
 sourceUrl: "https://www.kaffistova.no/",
} as const;

const dominos = {
  logo: "/restaurants/dominos/logo.svg",
  exterior: null,
  interior: null,
  sourceUrl: "https://media.dominos.com/assets/files/logos_svg.zip",
} as const;

const dominosBranches: ReadonlyArray<readonly [string, string]> = [
  [
    "domino s pizza grorud",
    "bergensveien 2 4"
  ],
  [
    "domino s pizza grünerløkka",
    "thorvald meyers gate 72"
  ],
  [
    "domino s pizza hauketo",
    "hauketoveien 8"
  ],
  [
    "domino s pizza helsfyr",
    "strømsveien 96"
  ],
  [
    "domino s pizza lambertseter",
    "langbølgen 5"
  ],
  [
    "domino s pizza løren",
    "lørenveien 50"
  ],
  [
    "domino s pizza majorstuen",
    "sørkedalsveien 9"
  ],
  [
    "domino s pizza nydalen",
    "fernanda nissens gate 3a"
  ],
  [
    "domino s pizza pilestredet",
    "pilestredet 57"
  ],
  [
    "domino s pizza skøyen",
    "engebrets vei 7"
  ],
  [
    "domino s pizza storgata",
    "kirkeristen 6"
  ],
  [
    "domino s pizza tveita",
    "tvetenveien 150"
  ],
  [
    "domino s pizza ullevål",
    "sognsveien 75a"
  ]
];

const espressoHouse = {
  logo: "/restaurants/espresso-house/logo.png",
  exterior: null,
  interior: null,
  sourceUrl: "https://cdn.sanity.io/files/6gp95ld1/productionv3/7930abdfabe2b4e4da4965cdda13156788923de7.zip",
} as const;

const espressoHouseBranches: ReadonlyArray<readonly [string, string]> = [
  [
    "espresso house aker brygge",
    "stranden 1"
  ],
  [
    "espresso house valkyriegata",
    "valkyriegata 9"
  ],
  [
    "espresso house byporten",
    "jernbanetorget 6"
  ],
  [
    "espresso house glasmagasinet",
    "stortorvet 9"
  ],
  [
    "espresso house hovedhallen",
    "jernbanetorget 1"
  ],
  [
    "espresso house linderud senter",
    "erich mogensøns vei 38"
  ],
  [
    "espresso house pilestredet",
    "pilestredet 39d"
  ],
  [
    "espresso house solli plass",
    "henrik ibsens gate 90d"
  ]
];

const mammaItaliana = { logo: "/restaurants/mamma-italiana/logo.png", exterior: null, interior: null, sourceUrl: "https://irp.cdn-website.com/b761d7e9/dms3rep/multi/opt/Mamma+Pizza+Osteria+Italiana+logo-1920w.png" } as const;
const mammaMare = { logo: "/restaurants/mamma-mare/logo.png", exterior: null, interior: null, sourceUrl: "https://irp.cdn-website.com/b761d7e9/dms3rep/multi/opt/Logo-Osteria-del-Mare-copia-1920w.png" } as const;
const mammaSole = { logo: "/restaurants/mamma-sole/logo.png", exterior: null, interior: null, sourceUrl: "https://irp.cdn-website.com/b761d7e9/dms3rep/multi/opt/Osteria+del+Sole+logo-1920w.png" } as const;
const lofthus = { logo: "/restaurants/lofthus/logo.png", exterior: null, interior: null, sourceUrl: "https://images.squarespace-cdn.com/content/v1/63370b3ed561825e9ea2107c/e3ee7280-529d-4442-8ed2-a2f71d5795a3/logo2.png?format=1500w" } as const;

const engebret = {
  logo: "/restaurants/engebret/logo.png",
  logoSourceUrl: "https://www.engebret-cafe.no/",
  exterior: "/restaurants/engebret/exterior.jpg",
  exteriorOriginal: "/restaurants/engebret/exterior-original.jpg",
  interior: "/restaurants/engebret/interior.jpg",
  interiorPhoto: {
    sourceUrl: "https://www.engebret-cafe.no/",
    sourceName: "Engebret Café",
    photoCredit: "Engebret Café",
    photoDate: null,
    licenseUrl: null,
    licenseLabel: null,
  },
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Engebret_1.jpg",
  photoCredit: "Anne-Sophie Ofrim",
  photoDate: "2011-04-20",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
} as const;

const theatercafeen = {
  logo: "/restaurants/theatercafeen/logo.svg",
  logoSourceUrl: "https://www.theatercafeen.no/",
  exterior: "/restaurants/theatercafeen/exterior.jpg",
  exteriorOriginal: "/restaurants/theatercafeen/exterior-original.jpg",
  interior: "/restaurants/theatercafeen/interior.jpg",
  interiorPhoto: {
    sourceUrl: "https://hotelcontinental.no/restauranter-barer/theatercafeen/",
    sourceName: "Hotel Continental",
    photoCredit: "Hotel Continental",
    photoDate: null,
    licenseUrl: null,
    licenseLabel: null,
  },
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Theatercafeen_01.jpg",
  photoCredit: "Larry Lamsa",
  photoDate: "2015-10-18",
  licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
} as const;

const frognerseteren = {
  logo: "/restaurants/frognerseteren/logo.png",
  logoSourceUrl: "https://www.frognerseteren.no/restaurant-finstua",
  exterior: "/restaurants/frognerseteren/exterior.jpg",
  exteriorOriginal: "/restaurants/frognerseteren/exterior-original.jpg",
  interior: "/restaurants/frognerseteren/interior.jpg",
  interiorPhoto: {
    sourceUrl: "https://www.frognerseteren.no/restaurant-finstua",
    sourceName: "Frognerseteren",
    photoCredit: "Frognerseteren",
    photoDate: null,
    licenseUrl: null,
    licenseLabel: null,
  },
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Frogners%C3%A6teren_restaurant.jpg",
  photoCredit: "Bjørn Erik Pedersen",
  photoDate: "2009-03-18",
  licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
} as const;

const asylet = {
  logo: "/restaurants/asylet/logo.png",
  logoSourceUrl: "https://asylet.no/wp-content/uploads/2018/10/cropped-asylet-logo.png", exterior: "/restaurants/asylet/exterior.jpg",
  exteriorOriginal: "/restaurants/asylet/exterior-original.jpg",
  exteriorLabel: "Uteservering", interior: "/restaurants/asylet/interior.jpg",
  interiorPhoto: {
    sourceUrl: "https://asylet.no/selskapslokale/",
    sourceName: "Kafe Asylet",
    photoCredit: "Kafe Asylet",
    photoDate: null,
    licenseUrl: null,
    licenseLabel: null,
  },
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Asylet_(Gr%C3%B8nland).JPG",
  photoCredit: "Ole Anders Flatmo", photoDate: "2013-09-22",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/no/deed.en",
} as const;
const dovrehallen = {
  logo: "/restaurants/dovrehallen/logo.png", exterior: "/restaurants/dovrehallen/exterior-filter-v1.webp",
  photoTreatment: "filter",
  exteriorOriginal: "/restaurants/dovrehallen/exterior-original.jpg",
  interior: "/restaurants/dovrehallen/interior.jpg",
  interiorPhoto: {
    sourceUrl: "https://snl.no/Dovrehallen",
    sourceName: "Store norske leksikon / Oslo Museum",
    photoCredit: "Rune Aakvik / Oslo Museum",
    photoDate: null,
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    licenseLabel: "CC BY-SA 2.0",
  },
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Storgata_22_Oslo_med_Dovrehallen_og_Dovrestua.jpg",
  photoCredit: "Helge Høifødt", photoDate: "2022-01-27",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

const jafs = {
  logo: "/restaurants/jafs/logo.png",
  markerLogo: "/restaurants/jafs/logo.png",
  markerBacking: "light",
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://www.norgesgruppen.no/presse/logoarkiv/",
  logoSourceUrl: "https://www.norgesgruppen.no/globalassets/logoer/ny_jafs_logo_orig.png",
} as const;

const bastardBurgers = {
  logo: "/restaurants/bastard-burgers/logo.png",
  markerLogo: null,
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://bastardburgers.com/no/media/",
  logoSourceUrl: "https://bastardburgers.com/wp-content/uploads/sites/5/2021/04/BB_original-1.png",
} as const;

const sabiSushi = {
  logo: "/restaurants/sabi-sushi/logo.svg",
  markerLogo: null,
  cardBacking: "dark",
  exterior: null,
  interior: null,
  sourceUrl: "https://nettbutikk.sabi.no/places",
  logoSourceUrl: "https://sabi.no/wp-content/uploads/2017/07/LOGO.svg",
} as const;

const losTacos = {
  logo: "/restaurants/los-tacos/logo.svg",
  markerLogo: "/restaurants/los-tacos/marker.svg",
  cardBacking: "dark",
  markerBacking: "dark",
  exterior: null,
  interior: null,
  sourceUrl: "https://www.lostacos.no/",
} as const;

const diggLogo = {
  logo: "/restaurants/digg/logo.png",
  markerLogo: "/restaurants/digg/logo.png",
  cardBacking: "light",
  markerBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://digg.no/",
  logoSourceUrl: "https://images.squarespace-cdn.com/content/v1/5e9d8dc90d780c124198c4a8/4f66f6ea-5abf-40b4-b9a5-b1c7f5385bcb/DIGG+LOGO+GOOGLE.png",
} as const;

const pizzabakerenLogo = {
  logo: "/restaurants/pizzabakeren/logo.png",
  markerLogo: "/restaurants/pizzabakeren/marker.png",
  cardBacking: "light",
  markerBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://www.pizzabakeren.no/",
  logoSourceUrl: "https://static.pizzabakeren.com/resources/img/logo.png",
} as const;

const bigBiteLogo = {
  logo: "/restaurants/big-bite/logo.svg",
  markerLogo: "/restaurants/big-bite/logo.svg",
  cardBacking: "light",
  markerBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://www.bitastad.no/",
  logoSourceUrl: "https://www.bitastad.no/wp-content/uploads/2026/01/Big-Bite-logo-red.svg",
} as const;

const jordbarpikeneLogo = {
  logo: "/restaurants/jordbarpikene/logo.svg",
  markerLogo: null,
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://www.bitastad.no/",
  logoSourceUrl: "https://www.bitastad.no/wp-content/uploads/2026/01/jordbarpikene-logo-ren.svg",
} as const;

const bislettKebabLogo = {
  logo: "/restaurants/bislett-kebab-house/logo.png",
  markerLogo: "/restaurants/bislett-kebab-house/logo.png",
  cardBacking: "dark",
  markerBacking: "dark",
  exterior: null,
  interior: null,
  sourceUrl: "https://www.bislettkebabhouse.no/",
  logoSourceUrl: "https://static.wixstatic.com/media/6b3973_b04a684840ae4c1bb0bd8d70d5406253~mv2.png",
} as const;

const sabruraLogo = {
  logo: "/restaurants/sabrura/logo.png",
  markerLogo: null,
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://www.bitastad.no/",
  logoSourceUrl: "https://www.bitastad.no/wp-content/uploads/2026/01/Liggende_Sabrura_logo_sort-tekst.png",
} as const;

const lettLogo = {
  logo: "/restaurants/lett/logo.svg",
  markerLogo: null,
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://lett.family/no",
  logoSourceUrl: "https://lett.family/no#embedded-svg-0",
} as const;

const smoothieXchangeLogo = {
  logo: "/restaurants/smoothiexchange/logo.png",
  markerLogo: "/restaurants/smoothiexchange/marker.png",
  cardBacking: "dark",
  markerBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://smoothiexchange.com/locations/",
  logoSourceUrl: "https://smoothiexchange.com/wp-content/uploads/2022/09/SX_Wordmark_White_RGB-01-e1663163466422-1024x467.png",
} as const;

const sumoLogo = {
  logo: "/restaurants/sumo/logo.svg",
  markerLogo: null,
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://sumorestaurant.no/",
  logoSourceUrl: "https://sumorestaurant.no/#embedded-svg-0",
} as const;

const tastyThaiLogo = {
  logo: "/restaurants/tasty-thai/logo.png",
  markerLogo: null,
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://tasty-thai.no/avdelinger/",
} as const;

const bambooLogo = {
  logo: "/restaurants/bamboo/logo.webp",
  markerLogo: null,
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://bamboorestaurant.no/",
} as const;

const brasserieFranceLogo = {
  logo: "/restaurants/brasserie-france/logo.svg",
  markerLogo: null,
  cardBacking: "light",
  interior: null,
  logoSourceUrl: "https://www.brasseriefrance.no/",
  exterior: "/restaurants/brasserie-france/exterior.jpg",
  exteriorOriginal: "/restaurants/brasserie-france/exterior.jpg",
  exteriorLabel: "Historisk fasade",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:%C3%98vre_Slottsgate_16.jpg",
  photoCredit: "Jan-Tore Egge",
  photoDate: "2019-04-24",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  licenseLabel: "CC BY-SA 4.0",
} as const;

const denGladeGrisLogo = {
  logo: "/restaurants/den-glade-gris/logo.png",
  markerLogo: "/restaurants/den-glade-gris/marker.png",
  cardBacking: "dark",
  markerBacking: "dark",
  exterior: null,
  interior: null,
  sourceUrl: "https://www.dengladegris.no/finn-oss",
} as const;

const statholdergaardenLogo = {
  logo: "/restaurants/statholdergaarden/logo.png",
  markerLogo: null,
  cardBacking: "light",
  interior: null,
  logoSourceUrl: "https://statholdergaarden.no/kontakt",
  exterior: "/restaurants/statholdergaarden/exterior.jpg",
  exteriorOriginal: "/restaurants/statholdergaarden/exterior.jpg",
  exteriorLabel: "Historisk bygningsfoto",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Raadhusgata_11_Oslo.jpg",
  photoCredit: "Mahlum",
  photoDate: "2007-02-04",
  licenseUrl: "https://commons.wikimedia.org/wiki/File:Raadhusgata_11_Oslo.jpg#Licensing",
  licenseLabel: "PD-self",
} as const;

const hanamiLogo = {
  logo: "/restaurants/hanami/logo.png",
  markerLogo: null,
  cardBacking: "dark",
  exterior: null,
  interior: null,
  sourceUrl: "https://hanami.no/",
} as const;

const girotondoLogo = {
  logo: "/restaurants/girotondo/logo.png",
  markerLogo: null,
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://www.girotondo.no/",
} as const;

const bosuLogo = {
  logo: "/restaurants/bosu/logo.webp",
  markerLogo: "/restaurants/bosu/logo.webp",
  cardBacking: "light",
  markerBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://bosu.winorder.no/shops",
} as const;

const mrFishLogo = {
  logo: "/restaurants/mr-fish/logo.png",
  markerLogo: null,
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://mrfish.no/contact",
} as const;

const grytelokketLogo = {
  logo: "/restaurants/grytelokket/logo.png",
  markerLogo: null,
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://grytelokket.no/",
} as const;

const sushiDinnerLogo = {
  logo: "/restaurants/sushi-dinner/logo.jpg",
  markerLogo: null,
  cardBacking: "light",
  exterior: null,
  interior: null,
  sourceUrl: "https://sushidinner.no/",
} as const;

const punjabTandooriPhoto = {
  logo: null,
  interior: null,
  exterior: "/restaurants/punjab-tandoori/exterior.jpg",
  exteriorOriginal: "/restaurants/punjab-tandoori/exterior.jpg",
  exteriorLabel: "Historisk fasade",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Punjab_Tandoori_-_2017-02-12.jpg",
  photoCredit: "Kjetil Ree",
  photoDate: "2017-02-12",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  licenseLabel: "CC BY-SA 3.0",
} as const;

const bigHornAkerBryggePhoto = {"logo": null, "exterior": null, "interior": "/restaurants/big-horn-aker-brygge/interior-1280.webp", "interiorPreviewSmall": "/restaurants/big-horn-aker-brygge/interior-640.webp", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Big_Horn_Aker_Brygge,_Oslo_2024_(interior).jpg", "interiorOriginal": "/restaurants/big-horn-aker-brygge/interior.jpg", "interiorPhoto": {"sourceName": "Wikimedia Commons", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Big_Horn_Aker_Brygge,_Oslo_2024_(interior).jpg", "photoCredit": "Ssu", "photoDate": "2024-05-06", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "licenseLabel": "CC BY-SA 4.0"}} as const;

const feniqiaPhoto = {"logo": null, "exterior": "/restaurants/feniqia/exterior-1280.webp", "exteriorPreviewSmall": "/restaurants/feniqia/exterior-640.webp", "interior": null, "sourceUrl": "https://commons.wikimedia.org/wiki/File:Feniqia_restaurant,_Rostockgata_66,_Oslo_2025.jpg", "exteriorOriginal": "/restaurants/feniqia/exterior.jpg", "photoCredit": "Ssu", "photoDate": "2025-11-05", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "licenseLabel": "CC BY-SA 4.0", "exteriorLabel": "Fasade"} as const;

const indiSpicePhoto = {"logo": null, "exterior": "/restaurants/indi-spice/exterior-1280.webp", "exteriorPreviewSmall": "/restaurants/indi-spice/exterior-640.webp", "interior": null, "sourceUrl": "https://commons.wikimedia.org/wiki/File:Indi_Spice_Oslo_(restaurant),_Welhavens_gate_2,_Oslo.jpg", "exteriorOriginal": "/restaurants/indi-spice/exterior.jpg", "photoCredit": "Ssu", "photoDate": "2024-11-04", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "licenseLabel": "CC BY-SA 4.0", "exteriorLabel": "Fasade"} as const;

function normalized(value: string): string {
  return value.normalize("NFKC").toLocaleLowerCase("nb-NO").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

const reviewedRestaurantLogos = [
  {
    "name": "Japo Sushi Skøyen",
    "street": "Karenslyst Allé 9",
    "visual": {
      "logo": "/restaurants/japo-sushi/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://japosushi.no/wp-content/uploads/2023/11/japo_web_sortbg.png",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Lofoten Fiskerestaurant",
    "street": "Stranden 75",
    "visual": {
      "logo": "/restaurants/lofoten/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://images.squarespace-cdn.com/content/v1/5d64da7e63361300018b58d3/1566911087678-IF1J4OZUS12P8QBSI9BB/logo.png",
      "markerBacking": "light",
      "cardBacking": "light"
    }
  },
  {
    "name": "Sjømagasinet",
    "street": "Tjuvholmen Allé 14",
    "visual": {
      "logo": "/restaurants/sjomagasinet/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://images.squarespace-cdn.com/content/v1/69a81872861b9b4751f925c8/1772624051984-D6O3SW6ZYII6Y5DFMMKX/logo.png?format=1500w",
      "markerBacking": "light",
      "cardBacking": "light"
    }
  },
  {
    "name": "Hy's Sushi & Asian Dining",
    "street": "Hovinveien 39",
    "visual": {
      "logo": "/restaurants/hys-hasle/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://static.wixstatic.com/media/0ad60f_60170d35e05541b8bb6e7e19b6bab645~mv2.png/v1/crop/x_0,y_0,w_1024,h_244/fill/w_214,h_51,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Hylogo.png",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Hy's Sushi & Bubble Tea Ensjø",
    "street": "Ensjøveien 21G",
    "visual": {
      "logo": "/restaurants/hys-ensjo/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://static.wixstatic.com/media/0ad60f_f648ebfb48604c6eb7aaeea77ad0055c~mv2.png/v1/fill/w_75,h_79,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Hy's%20Logo-ensjo_hvit__uten-bg.png",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Kebabbiten",
    "street": "Trondheimsveien 154",
    "visual": {
      "logo": "/restaurants/kebabbiten/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://images.squarespace-cdn.com/content/v1/5ef887f688c3f23a6d5df3d3/1593346771570-SBLFGCK44HLVKMUODAUY/kebabbiten%2Blogo.png?format=1500w",
      "markerBacking": "light",
      "cardBacking": "light"
    }
  },
  {
    "name": "Koi Sushi & Wok Vollebekk",
    "street": "Midtveien 58",
    "visual": {
      "logo": "/restaurants/koi-sushi/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://landing-data.orderaapp.com/koisushi/logo.png",
      "markerBacking": "light",
      "cardBacking": "light"
    }
  },
  {
    "name": "Brasserie Hansken",
    "street": "Christiania Torv 4",
    "visual": {
      "logo": "/restaurants/brasserie-hansken/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://brasseriehansken.no/uploads/GggLEwM1/320x0_320x0/f138e9b6-a3b0-4737-8501-510dbda131d4.png",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Rorbua",
    "street": "Stranden 71",
    "visual": {
      "logo": "/restaurants/rorbua/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://www.rorbua.as/resources/Rorbua%20Logo.png",
      "markerBacking": "light",
      "cardBacking": "light"
    }
  },
  {
    "name": "Brisket Boyz",
    "street": "Skovveien 8",
    "visual": {
      "logo": "/restaurants/brisket-boyz/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://www.brisketboyz.no/images/logo-header.png",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Feniqia Oslo",
    "street": "Rostockgata 66",
    "visual": {
      "logo": "/restaurants/feniqia/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://images.squarespace-cdn.com/content/v1/6548f8c1f154ec662e9103e9/bca8ccb7-e264-4ff2-9a77-4b0d1138781c/FEniqia-logo.png?format=1500w",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Gate of India",
    "street": "Bogstadveien 66A",
    "visual": {
      "logo": "/restaurants/gate-of-india/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://gateofindia.no/images/header-logo.png",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Kain Neo-Filipino Bistro",
    "street": "Hammersborggata 9",
    "visual": {
      "logo": "/restaurants/kain/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://static.wixstatic.com/media/84574d_5573be41b741495aa90781acf0bfe2f5~mv2.png/v1/fill/w_220,h_150,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Kain%20logo%20Neo-Filipino%20Bistro.png",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Katla",
    "street": "Universitetsgata 12",
    "visual": {
      "logo": "/restaurants/katla/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://images.squarespace-cdn.com/content/v1/5ecb7d5ad83f90785cbcd987/c7bfa34e-ef69-4367-99db-aefa9cbb88e1/Katla_logo_white.png?format=1500w",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "MoMo Ghar",
    "street": "Pilestredet 63C",
    "visual": {
      "logo": "/restaurants/momo-ghar/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://www.momoghar.no/_next/image?url=%2Flogo-momo-ghar.png&w=3840&q=75",
      "markerBacking": "light",
      "cardBacking": "light"
    }
  },
  {
    "name": "Nepal House",
    "street": "Toftes gate 19B",
    "visual": {
      "logo": "/restaurants/nepal-house/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://nepalhouse.no/nepal-house-logo.png",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Spice Bazaar",
    "street": "Maridalsveien 154A",
    "visual": {
      "logo": "/restaurants/spice-bazaar/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://spicebazaar.no/wp-content/uploads/2026/01/cropped-Spixce-Bazaar-logo-192x192.png",
      "markerBacking": "light",
      "cardBacking": "light"
    }
  },
  {
    "name": "Al-Shahba",
    "street": "Grønlandsleiret 37",
    "visual": {
      "logo": "/restaurants/al-shahba/logo.webp",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://alshahba.no/wp-content/uploads/2026/05/logo_transparent.webp",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Rolis Bodega",
    "street": "Nordstrandveien 32",
    "visual": {
      "logo": "/restaurants/rolis-bodega/logo.webp",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://images.squarespace-cdn.com/content/v1/69b83a08180a3f15b4291138/8d982423-6141-47eb-b35a-4d449321047d/Rolis-Logo-Light-Beige.png?format=1500w",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Boom Sushi",
    "street": "Trondheimsveien 21",
    "visual": {
      "logo": "/restaurants/boom-sushi/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://www.boomsushi.no/wp-content/uploads/2024/10/cropped-logo-biale-na-przezroczystym-tle.png",
      "markerBacking": "dark",
      "cardBacking": "dark"
    }
  },
  {
    "name": "Eat Thai Steen & Strøm",
    "street": "Kongens gate 23",
    "visual": {
      "logo": "/restaurants/eat-thai/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://www.eatthai.no/images/logo.png",
      "markerBacking": "light",
      "cardBacking": "light"
    }
  },
  {
    "name": "Il Colosseo",
    "street": "Sørkedalsveien 3A",
    "visual": {
      "logo": "/restaurants/il-colosseo/logo.png",
      "exterior": null,
      "interior": null,
      "sourceUrl": "https://ilcolosseo.no/wp-content/uploads/2020/08/cropped-Il-colosseo-3.png",
      "markerBacking": "light",
      "cardBacking": "light"
    }
  }
] as const;

/** Match the branch and street address, independent of archive/live IDs. */
export function restaurantVisuals(restaurant: RestaurantIdentity) {
  const address = normalized(restaurant.address);
  if (tgiFridaysBranches.some(([branch, street]) => normalized(restaurant.name) === branch && (address === street || address.startsWith(street + " ")))) return tgiFridays;
  if (maxBurgersBranches.some(([branch, street]) => normalized(restaurant.name) === branch && (address === street || address.startsWith(street + " ")))) return maxBurgers;
  if (starbucksBranches.some(([branch, street]) => normalized(restaurant.name) === branch && (address === street || address.startsWith(street + " ")))) return starbucks;
  if (mcdonaldsBranches.some(([branch, street]) => normalized(restaurant.name) === branch && (address === street || address.startsWith(street + " ")))) return mcdonalds;
  if (burgerKingBranches.some(([branch, street]) => normalized(restaurant.name) === branch && (address === street || address.startsWith(street + " ")))) return burgerKing;
  if (subwayBranches.some(([branch, street]) => normalized(restaurant.name) === branch && (address === street || address.startsWith(street + " ")))) return subway;
  if (normalized(restaurant.name) === "kaffistova" &&
      (/^rosenkrantz ?gate 8(?: |$)/u.test(address) || /^kristian ivs gate 2(?: |$)/u.test(address))) return kaffistova;
  const name = normalized(restaurant.name);
  if (name === "big horn steakhouse aker brygge" && address === "fjordalléen 2 0250 oslo") return bigHornAkerBryggePhoto;
  const reviewed = reviewedRestaurantLogos.find(row => {
    const street = normalized(row.street);
    if (name !== normalized(row.name)) return false;
    if (address === street) return true;
    if (!address.startsWith(street + " ")) return false;
    return /^(?:\d{4}(?: oslo)?|oslo)$/u.test(address.slice(street.length + 1));
  });
  // Keep branch-specific photography and its independent provenance.
  if (name === "feniqia oslo" && address === "rostockgata 66 0194 oslo") {
    return reviewed ? {
      ...feniqiaPhoto,
      logo: reviewed.visual.logo,
      logoSourceUrl: reviewed.visual.sourceUrl,
      markerBacking: reviewed.visual.markerBacking,
      cardBacking: reviewed.visual.cardBacking,
    } : feniqiaPhoto;
  }
  if (reviewed) return reviewed.visual;
  if (name === "indispice oslo" && address === "welhavens gate 2 0166 oslo") return indiSpicePhoto;
  if (name === "punjab tandoori" && /^grønland 24(?:$| (?:0188(?: oslo)?|oslo)$)/u.test(address)) return punjabTandooriPhoto;
  if (([
    ["tasty thai bislett", /^thereses gate 51 ?e(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["tasty thai grønland", /^grønland 12 ?b(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["tasty thai stovner senter", /^stovner senter 3(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return tastyThaiLogo;
  if (([
    ["bamboo sagene", /^stockfleths gate 53 ?b(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bamboo skøyen", /^karenslyst allé 30(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bamboo bjerke", /^brobekkveien 31(?: ?[ab])?(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return bambooLogo;
  if (([
    ["brasserie france", /^øvre slottsgate 16(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return brasserieFranceLogo;
  if (([
    ["den glade gris", /^st olavs gate 33(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return denGladeGrisLogo;
  if (([
    ["statholdergaarden", /^rådhusgate 11(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return statholdergaardenLogo;
  if (([
    ["hanami", /^kanalen 1(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return hanamiLogo;
  if (([
    ["girotondo", /^youngs gate 19(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return girotondoLogo;
  if (([
    ["bosu boba sushi carl berner", /^trondheimsveien 111 ?b(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bosu boba sushi sannergata", /^sannergata 5 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bosu boba sushi schweigaards", /^schweigaards gate 17(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return bosuLogo;
  if (([
    ["mr fish colosseum", /^sørkedalsveien 10(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["mr fish", /^sandakerveien 22 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return mrFishLogo;
  if (([
    ["grytelokket klemetsrud", /^enebakkveien 393(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["grytelokket torshov", /^vogts gate 39(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["grytelokket storgata", /^storgata 45(?: ?a)?(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return grytelokketLogo;
  if (([
    ["dinner sushi", /^hegdehaugsveien 1(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return sushiDinnerLogo;
  if (([
    ["lett bislett", /^thereses gate 52 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["lett frogner", /^frognerveien 8(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["lett grensen", /^akersgata 45(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["lett hegdehaugsveien", /^hegdehaugsveien 32(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["lett sjølyst", /^karenslyst allé 9(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["lett steen strøm", /^nedre slottsgate 8(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["lett valkyrien", /^valkyriegata 3(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["lett wessels plass", /^akersgata 18(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["lett storo", /^vitaminveien (?:7 9|11)(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["lett aker brygge", /^grundingen (?:1|3)(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["lett bogstadveien", /^bogstadveien 39(?: ?[dg])?(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return lettLogo;
  if (([
    ["smoothiexchange byporten", /^jernbanetorget 6(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["smoothiexchange egertorget", /^karl johans gate 20(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["smoothiexchange frogner", /^niels juels gate 31(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["smoothiexchange bogstadveien", /^bogstadveien 46(?: ?a)?(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["smoothiexchange klingeberg", /^olav vs gate (?:4|6)(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["smoothiexchange oslo city", /^stenersgata 1(?: ?a)?(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return smoothieXchangeLogo;
  if (([
    ["sumo bjørvika", /^operagata 73 ?c(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sumo hegdehaugsveien", /^hegdehaugsveien 31(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sumo karl johan", /^karl johans gate 45(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sumo solli plass", /^henrik ibsens gate 90(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sumo storo", /^vitaminveien 31(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return sumoLogo;
  if (([
    ["bislett kebab house bislett", /^hegdehaugsveien 2(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bislett kebab house carl berner", /^trondheimsveien 139 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bislett kebab house grünerløkka", /^thorvald meyers gate 83 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bislett kebab house kalbakken", /^trondheimsveien 391(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bislett kebab house linderud", /^trondheimsveien 320(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bislett kebab house majorstuen", /^bogstadveien 62 ?b(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bislett kebab house manglerud", /^plogveien 6(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bislett kebab house pilestredet", /^pilestredet 55 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bislett kebab house prinsdal", /^nedre prinsdals vei 77(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bislett kebab house sandaker", /^sandakerveien 72 ?c(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["bislett kebab house tveita", /^tvetenveien 150(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return bislettKebabLogo;
  if (([
    ["sabrura markveien", /^markveien 67 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sabrura stortorvet", /^grensen 4(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sabrura valkyrien", /^valkyriegata 1(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return sabruraLogo;
  if (([
    ["digg bislett", /^pilestredet 65 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["digg grünerløkka", /^thorvald meyers gate 40 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["digg majorstuen", /^bogstadveien 62 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["digg pizza grønland", /^grønlandsleiret 1(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["digg pizza manglerud", /^plogveien 6(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["digg storo", /^vitaminveien 7 9(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["digg torggata", /^torggata 18(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return diggLogo;
  if (([
    ["pizzabakeren ensjø", /^gladengveien 24(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["pizzabakeren lambertseter", /^raschs vei 40(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["pizzabakeren pilestredet", /^tullins gate 6(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["pizzabakeren tåsen", /^tåsenveien 26(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["pizzabakeren ulsrud", /^østmarkveien 27(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return pizzabakerenLogo;
  if (([
    ["big bite byporten", /^jernbanetorget 6(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["big bite manglerud", /^plogveien 6(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["big bite oslo city", /^stenersgata 1 ?e(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["big bite storo", /^vitaminveien 7 9(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return bigBiteLogo;
  if (([
    ["jordbærpikene lambertseter", /^cecilie thoresens vei 17 21(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["jordbærpikene storo", /^vitaminveien 7 9(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["jordbærpikene tveita", /^tvetenveien 150(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["jordbærpikene byporten", /^jernbanetorget 6(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return jordbarpikeneLogo;
  if (([
    ["sabi sushi frogner", /^bygdøy allé 63 ?b(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sabi sushi grünerløkka", /^korsgata 25 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sabi sushi holtet", /^kongsveien 91(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sabi sushi manglerud", /^plogveien 6(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sabi sushi skøyen", /^harbitzalléen 19(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sabi sushi storo", /^nycoveien 2(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sabi sushi vika", /^ruseløkkveien 3(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["sabi sushi vinderen", /^holmenveien 1(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return sabiSushi;
  if (([
    ["los tacos aker brygge", /^bryggetorget 14(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["los tacos bjørvika", /^operagata 35(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["los tacos jernbanetorget", /^europarådets plass 1(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["los tacos løkka", /^seilduksgata 17(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["los tacos smestad", /^hoffsveien 92(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["los tacos steen strøm", /^nedre slottsgate 8(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["los tacos storo", /^vitaminveien 11(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["los tacos alexander kiellands plass", /^darres gate 1(?: ?a)?(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["los tacos majorstua", /^bogstadveien 64(?: ?a)?(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u],
    ["los tacos torshov", /^vogts gate 60(?: ?a)?(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u]
  ] as const).some(([branch, street]) => name === branch && street.test(address))) return losTacos;
  if ((name === "bastard burgers torggata" && /^torggata 18(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u.test(address)) ||
      (name === "bastard burgers solli" && /^frognerveien 1 ?a(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u.test(address))) return bastardBurgers;
  if ((name === "jafs oppsal" && /^haakon tveters vei 67(?: |$)/u.test(address)) ||
      (name === "jafs stovner" && /^stovner senter 3(?: |$)/u.test(address)) ||
      (name === "jafs tøyen" && /^tøyengata 45(?: ?a)?(?:$| (?:\d{4}(?: oslo)?|oslo)$)/u.test(address))) return jafs;
  if (["kafe asylet", "kafé asylet", "asylet"].includes(name) && /^grønland 28(?: |$)/u.test(address)) return asylet;
  if (name === "dovrehallen" && /^storgata 22(?: |$)/u.test(address)) return dovrehallen;
  if (["frognerseteren finstua", "frognerseteren"].includes(name) && /^holmenkollveien 200(?: |$)/u.test(address)) return frognerseteren;
  if (["theatercaféen", "theatercafeen"].includes(name) && /^stortingsgata 24(?: |$)/u.test(address)) return theatercafeen;
  if (["engebret café", "engebret cafe"].includes(name) && /^bankplassen 1(?: ?b)?(?: |$)/u.test(address)) return engebret;
  if (["mamma pizza", "mamma pizza osteria italiana"].includes(name) && /^dronningens gate 22(?: |$)/u.test(address)) return mammaItaliana;
  if (["mamma pizza vika", "mamma pizza osteria di mare"].includes(name) && /^ruseløkkveien 26(?: |$)/u.test(address)) return mammaMare;
  if (["mamma pizza nydalen", "mamma pizza osteria del sole"].includes(name) && /^nydalsveien 30 ?a(?: |$)/u.test(address)) return mammaSole;
  if (["lofthus samvirkelag røa", "lofthus samvirkelag"].includes(name) && /^tore hals mejdells vei 5(?: |$)/u.test(address)) return lofthus;
  if (["lofthus samvirkelag torshov", "lofthus samvirkelag"].includes(name) && /^åsengata 42 ?a(?: |$)/u.test(address)) return lofthus;
  if (dominosBranches.some(([branch, street]) => name === branch && (address === street || address.startsWith(street + " ")))) return dominos;
  if (espressoHouseBranches.some(([branch, street]) => name === branch && (address === street || address.startsWith(street + " ")))) return espressoHouse;
  if (delicatessenBranches.some(([branchName, street]) =>
    (name === branchName || name === "delicatessen") && street.test(address))) return delicatessen;
  if (oliviaBranches.some(([branch, street]) =>
    (name === "olivia" || name === `olivia ${branch}`) && street.test(address))) return olivia;
  if (dognvillBranches.some(([branch, street]) =>
    ["døgnvill", "døgnvill burger", `døgnvill ${branch}`, `døgnvill burger ${branch}`].includes(name) &&
    street.test(address))) return dognvill;
  if (name === "restaurant schrøder" && /^waldemar thranes gate 8(?: |$)/u.test(address)) return schroder;
  if (["palmyra café", "palmyra cafe"].includes(name) && /^norbygata 15 ?a(?: |$)/u.test(address)) return palmyra;
  if (["d s louise", "d s louise restaurant bar", "louise restaurant bar"].includes(name) && /^stranden 3(?: |$)/u.test(address)) return louise;
  if (normalized(restaurant.name) === "lorry restaurant" &&
      /^parkveien 12(?: |$)/u.test(address)) return lorry;
  if (normalized(restaurant.name) === "peppes pizza stortingsgata" &&
      /^stortingsgata 4(?: |$)/u.test(address)) return peppesStortingsgata;
  if (normalized(restaurant.name) === "peppes pizza ensjø" &&
      /^rolf hofmos gate 34(?: |$)/u.test(address)) return peppesEnsjo;
  if (peppesLogoBranches.some(([branchName, street]) => name === branchName && street.test(address))) return peppesLogoOnly;
  if (["egon ullevål", "egon ullevaal"].includes(normalized(restaurant.name)) &&
      /^sognsveien 77 ?c(?: |$)/u.test(address)) return ulleval;
  if (normalized(restaurant.name) === "egon storo" &&
      /^vitaminveien 9 11(?: |$)/u.test(address)) return storo;
  if (normalized(restaurant.name) === "egon nordstrand" &&
      /^ekebergveien 228 ?b(?: |$)/u.test(address)) {
    return nordstrand;
  }
  if (normalized(restaurant.name) === "egon karl johan" &&
      (address === "karl johans gate 37" || address.startsWith("karl johans gate 37 "))) {
    return karlJohan;
  }
  return normalized(restaurant.name) === "egon byporten" &&
    (address === "jernbanetorget 6" || address.startsWith("jernbanetorget 6 "))
    ? byporten : null;
}

/** Optional map-specific artwork. Preserve the original card logo and existing defaults. */
export function restaurantMarkerArtwork(visuals: {
  readonly logo: string | null;
  readonly markerLogo?: string | null;
  readonly markerBacking?: "light" | "dark";
} | null) {
  if (!visuals) return null;
  const logo = visuals.markerLogo === undefined ? visuals.logo : visuals.markerLogo;
  if (!logo || !/^\/restaurants\/[a-z0-9-]+\/[a-z0-9-]+\.(svg|png|webp)$/u.test(logo)) return null;
  return { logo, backing: visuals.markerBacking };
}


/** Explicit card contrast is independent of the map marker variant. */
export function restaurantCardLogoBackground(visuals: {
  readonly logo: string | null;
  readonly cardBacking?: "light" | "dark";
} | null): string | undefined {
  if (!visuals?.logo) return undefined;
  if (visuals.cardBacking === "dark") return "#242424";
  if (visuals.cardBacking === "light") return "#f5f2ec";
  // Preserve the existing dark backing for known white originals on both cards.
  if (["/restaurants/delicatessen/logo.svg", "/restaurants/olivia/logo.svg", "/restaurants/frognerseteren/logo.png"].includes(visuals.logo)) return "#242424";
  return undefined;
}
