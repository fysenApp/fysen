import assert from 'node:assert/strict';
import test from 'node:test';
import { restaurantVisuals, restaurantMarkerArtwork, restaurantCardLogoBackground } from '../lib/restaurant-visuals.ts';

test("tgi-fridays logo matches only exact catalog identities", () => {
 for (const [name,address] of [["TGI Fridays Oslo City","Biskop Gunnerus' gate 3"]]) {
  const visual=restaurantVisuals({name,address:address+", Oslo"});
  assert.equal(visual?.logo,"/restaurants/tgi-fridays/logo.png");
  assert.equal(visual.exterior,null);
  assert.equal(visual.interior,null);
  assert.equal(restaurantVisuals({name,address:address+"0"}),null);
  assert.equal(restaurantVisuals({name:"Other restaurant",address}),null);
 }
});


test("max logo matches only exact catalog identities", () => {
 for (const [name,address] of [["MAX Egertorget","Karl Johans gate 18C"],["MAX Grønland","Tøyengata 2"]]) {
  const visual=restaurantVisuals({name,address:address+", Oslo"});
  assert.equal(visual?.logo,"/restaurants/max/logo.png");
  assert.equal(visual.exterior,null);
  assert.equal(visual.interior,null);
  assert.equal(restaurantVisuals({name,address:address+"0"}),null);
  assert.equal(restaurantVisuals({name:"Other restaurant",address}),null);
 }
});


test("Starbucks wordmark matches only three catalog identities", () => {
 for (const [name,address] of [["Starbucks Aker Brygge","Stranden 7"],["Starbucks Bogstadveien","Bogstadveien 60A"],["Starbucks Grønland","Grønlandsleiret 1"]]) {
  const visual=restaurantVisuals({name,address:address+", Oslo"});
  assert.equal(visual?.logo,"/restaurants/starbucks/logo.svg");
  assert.equal(visual.exterior,null);
  assert.equal(visual.interior,null);
  assert.equal(restaurantVisuals({name,address:address+"0"}),null);
  assert.equal(restaurantVisuals({name:"Other restaurant",address}),null);
 }
});


test("McDonalds logo matches only nine catalog identities", () => {
 for (const [name,address] of [["McDonald's Alna Senter","Strømsveien 245"],["McDonald's Bryn Senter","Østensjøveien 79"],["McDonald's CC Vest","Lilleakerveien 16"],["McDonald's Furuset","Tevlingveien 17"],["McDonald's Grorud","Grorudveien 73"],["McDonald's Klingenberggaten","Klingenberggata 4"],["McDonald's Majorstuen","Valkyriegata 13A"],["McDonald's Storgata","Storgata 15"],["McDonald's Thv. Meyersgate","Thorvald Meyers gate 35-41"]]) {
  const visual=restaurantVisuals({name,address:address+", Oslo"});
  assert.equal(visual?.logo,"/restaurants/mcdonalds/logo.svg");
  assert.equal(visual.exterior,null);
  assert.equal(visual.interior,null);
  assert.equal(restaurantVisuals({name,address:address+"0"}),null);
  assert.equal(restaurantVisuals({name:"Other restaurant",address}),null);
 }
});


test("Burger King logo matches only ten catalog identities", () => {
 for (const [name,address] of [["Burger King Hegdehaugsveien","Hegdehaugsveien 32"],["Burger King Klingenberg","Klingenberggata 5"],["Burger King Majorstuen","Valkyriegata 11A"],["Burger King Manglerud","Plogveien 6"],["Burger King Mortensrud","Lofsrudveien 6"],["Burger King Sæter","Ekebergveien 235"],["Burger King Storgata","Storgata 14-18"],["Burger King Stovner Senter","Stovner Senter 3"],["Burger King Torggata","Torggata 24"],["Burger King Ullevål","Sognsveien 75A"]]) {
  const visual=restaurantVisuals({name,address:address+", Oslo"});
  assert.equal(visual?.logo,"/restaurants/burger-king/logo.svg");
  assert.equal(visual.exterior,null);
  assert.equal(visual.interior,null);
  assert.equal(restaurantVisuals({name,address:address+"0"}),null);
  assert.equal(restaurantVisuals({name:"Other restaurant",address}),null);
 }
});


test("Subway logo matches exact catalog branches, not unrelated restaurants", () => {
 for (const [name,address] of [["Subway Bogstadveien","Bogstadveien 41B"],["Subway Byporten","Jernbanetorget 6"],["Subway Galleriet","Schweigaards gate 6"],["Subway Lambertseter","Cecilie Thoresens vei 17"],["Subway Lille Grensen","Akersgata 43"],["Subway Linderud Senter","Erich Mogensøns vei 38"],["Subway Pilestredet","Pilestredet 41C"],["Subway Skippergata","Skippergata 25A"],["Subway Stovner","Stovner Senter 3"],["Subway Tveita Senter","Tvetenveien 150"]]) {
  const v=restaurantVisuals({name,address:address+", Oslo"});
  assert.equal(v?.logo,"/restaurants/subway/logo.svg");
  assert.equal(v.exterior,null);
  assert.equal(v.interior,null);
  assert.equal(restaurantVisuals({name,address:address+"0"}),null);
  assert.equal(restaurantVisuals({name:"Other restaurant",address}),null);
 }
});


test('art follows the actual branch and address, independent of archive/live IDs', () => {
  const branch = { name: 'Egon Byporten', address: 'Jernbanetorget 6, 0154 Oslo' };
  assert.ok(restaurantVisuals(branch));
  assert.deepEqual(restaurantVisuals({ ...branch, id: 'live-uuid' }), restaurantVisuals(branch));
  assert.equal(restaurantVisuals({ ...branch, name: 'Egon Karl Johan' }), null);
  assert.equal(restaurantVisuals({ ...branch, address: 'Jernbanetorget 60' }), null);
  assert.equal(restaurantVisuals({ ...branch, address: 'Other address' }), null);
  assert.equal(restaurantVisuals({ name: 'Chilango Løren', address: 'Lørenveien 40' }), null);
});

test('Karl Johan retains its identity and official chain logo with scenes withheld', () => {
  const branch = { name: 'Egon Karl Johan', address: 'Karl Johans gate 37, 0162 Oslo' };
  const visuals = restaurantVisuals(branch);
  const byporten = restaurantVisuals({ name: 'Egon Byporten', address: 'Jernbanetorget 6' });
  assert.ok(visuals && byporten);
  assert.equal(visuals.exterior, null);
  assert.equal(byporten.exterior, null);
  assert.equal(visuals.interior, null);
  assert.equal(byporten.interior, null);
  assert.equal(visuals.logo, byporten.logo);
  assert.deepEqual(restaurantVisuals({ ...branch, id: 'live-uuid' }), visuals);
  assert.equal(restaurantVisuals({ ...branch, address: 'Karl Johans gate 370' }), null);
  assert.equal(restaurantVisuals({ ...branch, address: 'Jernbanetorget 6' }), null);
});

test('Nordstrand matches both address spellings and never borrows another interior', () => {
  const make = (address) => restaurantVisuals({ name: 'Egon Nordstrand', address });
  const visuals = make('Ekebergveien 228 B, 1162 Oslo');
  assert.ok(visuals);
  assert.deepEqual(make('Ekebergveien 228B, 1162 Oslo'), visuals);
  assert.equal(visuals.interior, null);
  assert.equal(visuals.exterior, null);
  assert.equal(make('Ekebergveien 228'), null);
  assert.equal(make('Ekebergveien 228C'), null);
  assert.equal(make('Ekebergveien 2280B'), null);
  assert.equal(make('Jernbanetorget 6'), null);
});

test('Storo scenes require the correct branch and street address', () => {
  const make = (address) => restaurantVisuals({ name: 'Egon Storo', address });
  const visuals = make('Vitaminveien 9-11, 0485 Oslo');
  assert.ok(visuals);
  assert.equal(visuals.exterior, null);
  assert.equal(visuals.interior, null);
  assert.deepEqual(make('Vitaminveien 9–11 0485 Oslo'), visuals);
  assert.equal(make('Vitaminveien 9-110'), null);
  assert.equal(make('Jernbanetorget 6'), null);
});

test('Ullevål requires its own branch address and leaves interior pending', () => {
  const make = (address) => restaurantVisuals({ name: 'Egon Ullevål', address });
  const visuals = make('Sognsveien 77c, 0855 Oslo');
  assert.ok(visuals);
  assert.equal(visuals.exterior, null);
  assert.equal(visuals.interior, null);
  assert.deepEqual(make('Sognsveien 77 C, 0855 Oslo'), visuals);
  assert.equal(make('Sognsveien 77'), null);
  assert.equal(make('Sognsveien 77D'), null);
  assert.equal(make('Sognsveien 770C'), null);
});

test('Ensjø photo keeps attribution and rejects other branches', () => {
  const photo = restaurantVisuals({name: 'Peppes Pizza - Ensjø', address: 'Rolf Hofmos gate 34, 0655 Oslo'});
  assert.ok(photo);
  assert.equal(photo.photoCredit, 'Kjetil Ree');
  assert.equal(photo.photoDate, '2017-10-08');
  assert.equal(photo.interior, null);
  assert.equal(restaurantVisuals({name: 'Peppes Pizza - Ensjø', address: 'Rolf Hofmos gate 340'}), null);
});

test('Stortingsgata photo stays on its own branch with credit', () => {
 const make = (address) => restaurantVisuals({name: 'Peppes Pizza Stortingsgata', address});
 const photo = make('Stortingsgata 4, 0158 Oslo');
 assert.ok(photo);
 assert.equal(photo.photoCredit, 'Kjetil Ree');
 assert.equal(photo.photoDate, '2017-01-08');
 assert.match(photo.exterior, /peppes-stortingsgata/u);
 assert.equal(make('Stortingsgata 40'), null);
 assert.equal(make('Rolf Hofmos gate 34'), null);
});

test('Lorry photo retains its own year and license', () => {
 const p = restaurantVisuals({name:'Lorry Restaurant', address:'Parkveien 12, 0350 Oslo'});
 assert.ok(p);
 assert.equal(p.photoCredit, 'Helge Høifødt');
 assert.equal(p.photoDate, '2020-04-22');
 assert.match(p.licenseUrl, /4\.0/u);
 assert.equal(restaurantVisuals({name:'Lorry Restaurant',address:'Parkveien 120'}),null);
});

test('batch photos preserve branch boundaries, date and license', () => {
 for (const [name,address,date,license] of [
 ["Restaurant Schrøder","Waldemar Thranes gate 8","2007-06-09","publicdomain"],
 ["Palmyra Café","Norbygata 15A","2017-02-12","3.0"],
 ["D/S Louise","Stranden 3","2008-03-09","2.0"]
 ]) {
 const photo = restaurantVisuals({name,address});
 assert.ok(photo);
 assert.equal(photo.photoDate,date);
 assert.ok(photo.licenseUrl.includes(license));
 assert.equal(restaurantVisuals({name,address:address+"0"}),null);
 assert.equal(restaurantVisuals({name,address:"Other street 3"}),null);
 }
});

test('Schrøder interior carries separate date, source and license', () => {
 const p = restaurantVisuals({name:'Restaurant Schrøder',address:'Waldemar Thranes gate 8'});
 assert.match(p.interior, /schroder\/interior\.jpg/u);
 assert.equal(p.interiorPhoto.photoDate,'2016-01-22');
 assert.equal(p.interiorPhoto.photoCredit,'Helge Høifødt');
 assert.ok(p.interiorPhoto.sourceUrl.includes('Youngstorget'));
 assert.ok(p.interiorPhoto.licenseUrl.includes('/4.0/'));
 assert.notEqual(p.interiorPhoto.licenseUrl,p.licenseUrl);
 assert.equal(p.photoDate,'2007-06-09');
});

test('official chain logo is shared while branch photos remain distinct', () => {
 const a=restaurantVisuals({name:'Peppes Pizza - Ensjø',address:'Rolf Hofmos gate 34'});
 const b=restaurantVisuals({name:'Peppes Pizza Stortingsgata',address:'Stortingsgata 4'});
 assert.equal(a.logo,'/restaurants/peppes/logo.svg');
 assert.equal(a.logo,b.logo);
 assert.notEqual(a.exterior,b.exterior);
 assert.equal(restaurantVisuals({name:'D/S Louise',address:'Stranden 3'}).logo,'/restaurants/louise/logo.svg');
});

test('Lorry retains its photo and logo while inaccurate illustration is withheld', () => {
 const p = restaurantVisuals({name:'Lorry Restaurant',address:'Parkveien 12'});
 assert.equal(p.interior,'/restaurants/lorry/interior-photo.jpg');
 assert.equal(p.interiorPhoto.sourceUrl,'https://lorry.no/');
 assert.equal(p.interiorPhoto.photoDate,null);
 assert.equal(p.photoDate,'2020-04-22');
 assert.equal(p.logo,'/restaurants/lorry/logo.png');
});

test('Kaffistova keeps its logo and both verified addresses without photos', () => {
 const make=address=>restaurantVisuals({name:'Kaffistova',address});
 const p=make("Rosenkrantz' gate 8, 0159 Oslo");
 assert.ok(p);
 assert.equal(p.exterior,null);
 assert.equal(p.logo,'/restaurants/kaffistova/logo.png');
 assert.equal(p.interior,null);
 assert.equal(p.interiorPhoto,undefined);
 assert.equal(restaurantMarkerArtwork(p)?.logo,'/restaurants/kaffistova/logo.png');
 assert.deepEqual(make('Kristian IVs gate 2'),p);
 assert.equal(make("Rosenkrantz' gate 80"),null);
 assert.equal(make('Kristian IVs gate 20'),null);
});

test('all eight Egon illustrations remain withheld after accuracy review', () => {
 for (const [name,address] of [
 ['Egon Byporten','Jernbanetorget 6'],
 ['Egon Karl Johan','Karl Johans gate 37'],
 ['Egon Nordstrand','Ekebergveien 228B'],
 ['Egon Storo','Vitaminveien 9-11'],
 ['Egon Ullevål','Sognsveien 77c'],
 ]) {
 const p=restaurantVisuals({name,address});
 assert.ok(p);
 assert.equal(p.exterior,null);
 assert.equal(p.interior,null);
 assert.equal(p.logo,'/restaurants/egon-byporten/logo.svg');
 }
});

test('ten additional catalog branches share Peppes logo, never branch photos', () => {
 for (const [name,address] of [
 ['Grorud','Bergensveien 2A'], ['Hauketo','Nedre Prinsdals vei 1'],
 ['Lambertseter','Oberst Rodes vei 42'], ['Løren','Lørenveien 42'],
 ['Nydalen','Nydalsveien 36A'], ['Oslo S','Jernbanetorget 1'],
 ['Røa','Griniveien 1'], ['Skøyen','Karenslyst Allé 18'],
 ['Solli plass','Henrik Ibsens gate 100'], ['Tåsen','Tåsenveien 31A']
 ]) {
   const fullName = 'Peppes Pizza ' + name;
   const p = restaurantVisuals({name:fullName,address:address+', Oslo'});
   assert.ok(p, fullName);
   assert.equal(p.logo,'/restaurants/peppes/logo.svg');
   assert.equal(p.exterior,null);
   assert.equal(p.interior,null);
   assert.equal(restaurantVisuals({name:fullName,address:address+'0'}),null);
   assert.equal(restaurantVisuals({name:fullName,address:'Other street 1'}),null);
   assert.equal(restaurantVisuals({name:'Unrelated Pizza',address}),null);
 }
});

test('Delicatessen shares its original logo across the three Oslo addresses', () => {
  for (const [name, address] of [
    ['Delicatessen Grünerløkka', 'Søndre gate 8'],
    ['Delicatessen Aker Brygge', 'Holmens gate 2'],
    ['Delicatessen Majorstuen', 'Vibes gate 8'],
  ]) {
    const visuals = restaurantVisuals({ name, address: address + ', Oslo' });
    assert.equal(visuals.logo, '/restaurants/delicatessen/logo.svg');
    assert.equal(visuals.exterior, null);
    assert.equal(visuals.interior, null);
    assert.equal(restaurantVisuals({ name: 'Delicatessen', address }), visuals);
    assert.equal(restaurantVisuals({ name, address: address + '0' }), null);
    assert.equal(restaurantVisuals({ name: 'Unrelated Tapas', address }), null);
  }
  assert.equal(restaurantVisuals({ name: 'Delicatessen Majorstuen', address: 'Holmens gate 2' }), null);
});

test('Delicatessen logo belongs to three catalog addresses only', () => {
 for (const [name,address] of [['Delicatessen Aker Brygge','Holmens gate 2'],['Delicatessen Grünerløkka','Søndre gate 8'],['Delicatessen Majorstuen','Vibes gate 8']]) {
   const p=restaurantVisuals({name,address:address+', Oslo'});
   assert.ok(p); assert.equal(p.logo,'/restaurants/delicatessen/logo.svg');
   assert.equal(p.exterior,null); assert.equal(p.interior,null);
   assert.equal(restaurantVisuals({name,address:address+'0'}),null);
   assert.equal(restaurantVisuals({name:'Unrelated restaurant',address}),null);
 }
});

test('Olivia and Døgnvill use their original logos at the verified Oslo locations', () => {
  for (const [name, address, brand, logo] of [
    ['Olivia Aker Brygge', 'Stranden 3', 'Olivia', 'olivia'],
    ['Olivia Tjuvholmen', 'Bryggegangen 4', 'Olivia', 'olivia'],
    ['Olivia Hegdehaugsveien', 'Hegdehaugsveien 34', 'Olivia', 'olivia'],
    ['Olivia Østbanehallen', 'Jernbanetorget 1', 'Olivia', 'olivia'],
    ['Olivia Eger', 'Karl Johans gate 23', 'Olivia', 'olivia'],
    ['Døgnvill Vulkan', 'Vulkan 12', 'Døgnvill', 'dognvill'],
    ['Døgnvill Tjuvholmen', 'Lille Stranden 10', 'Døgnvill', 'dognvill'],
    ['Døgnvill Bjørvika', 'Operagata 6', 'Døgnvill', 'dognvill'],
  ]) {
    const visuals = restaurantVisuals({ name, address: address + ', Oslo' });
    assert.equal(visuals?.logo, `/restaurants/${logo}/logo.svg`);
    assert.equal(restaurantVisuals({ name: brand, address }), visuals);
    assert.equal(restaurantVisuals({ name, address: address + '0' }), null);
    assert.equal(restaurantVisuals({ name: 'Another restaurant', address }), null);
  }
  assert.equal(restaurantVisuals({ name: 'Olivia Eger', address: 'Stranden 3' }), null);
  assert.equal(restaurantVisuals({ name: 'Døgnvill Burger Bjørvika', address: 'Vulkan 12' }), null);
  assert.equal(restaurantVisuals({ name: 'Døgnvill Burger Bjørvika', address: 'Operagata 6' }).logo,
    '/restaurants/dognvill/logo.svg');
});

test("original chain logos match 21 catalog branches without sharing branch photos", () => {
  for (const [name, address, logo] of [
  [
    "Domino's Pizza Grorud",
    "Bergensveien 2-4",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Grünerløkka",
    "Thorvald Meyers gate 72",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Hauketo",
    "Hauketoveien 8",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Helsfyr",
    "Strømsveien 96",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Lambertseter",
    "Langbølgen 5",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Løren",
    "Lørenveien 50",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Majorstuen",
    "Sørkedalsveien 9",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Nydalen",
    "Fernanda Nissens gate 3A",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Pilestredet",
    "Pilestredet 57",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Skøyen",
    "Engebrets vei 7",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Storgata",
    "Kirkeristen 6",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Tveita",
    "Tvetenveien 150",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Domino's Pizza Ullevål",
    "Sognsveien 75A",
    "/restaurants/dominos/logo.svg"
  ],
  [
    "Espresso House Aker Brygge",
    "Stranden 1",
    "/restaurants/espresso-house/logo.png"
  ],
  [
    "Espresso House Valkyriegata",
    "Valkyriegata 9",
    "/restaurants/espresso-house/logo.png"
  ],
  [
    "Espresso House Byporten",
    "Jernbanetorget 6",
    "/restaurants/espresso-house/logo.png"
  ],
  [
    "Espresso House Glasmagasinet",
    "Stortorvet 9",
    "/restaurants/espresso-house/logo.png"
  ],
  [
    "Espresso House Hovedhallen",
    "Jernbanetorget 1",
    "/restaurants/espresso-house/logo.png"
  ],
  [
    "Espresso House Linderud Senter",
    "Erich Mogensøns vei 38",
    "/restaurants/espresso-house/logo.png"
  ],
  [
    "Espresso House Pilestredet",
    "Pilestredet 39D",
    "/restaurants/espresso-house/logo.png"
  ],
  [
    "Espresso House Solli Plass",
    "Henrik Ibsens gate 90D",
    "/restaurants/espresso-house/logo.png"
  ]
]) {
    const visual = restaurantVisuals({name,address:address+", Oslo"});
    assert.equal(visual?.logo,logo);
    assert.equal(visual.exterior,null);
    assert.equal(visual.interior,null);
    assert.equal(restaurantVisuals({name,address:address+"0"}),null);
    assert.equal(restaurantVisuals({name:"Other restaurant",address}),null);
  }
});

// Original assets are now installed from the reviewed artifact; exercise their catalog bindings.
test('Mamma Pizza and Lofthus retain branch-specific original logo identities', () => {
  for (const [name,address,brand] of [
    ['Mamma Pizza','Dronningens gate 22','mamma-italiana'],
    ['Mamma Pizza Osteria Italiana','Dronningens gate 22','mamma-italiana'],
    ['Mamma Pizza Vika','Ruseløkkveien 26','mamma-mare'],
    ['Mamma Pizza Nydalen','Nydalsveien 30A','mamma-sole'],
    ['Lofthus Samvirkelag Røa','Tore Hals Mejdells vei 5','lofthus'],
    ['Lofthus Samvirkelag Torshov','Åsengata 42A','lofthus'],
  ]) {
    const visual=restaurantVisuals({name,address});
    assert.ok(visual,name);
    assert.equal(visual.logo,'/restaurants/'+brand+'/logo.png');
    assert.equal(visual.exterior,null);
    assert.equal(visual.interior,null);
    assert.equal(restaurantVisuals({name,address:'Ukjent gate 999'}),null);
  }
});

test('Engebret facade preserves an attributed original and matches Bankplassen only', () => {
  const v=restaurantVisuals({name:'Engebret Café',address:'Bankplassen 1, 0151 Oslo'});
  assert.ok(v);
  assert.equal(v.exterior,'/restaurants/engebret/exterior.jpg');
  assert.equal(v.exteriorOriginal,'/restaurants/engebret/exterior-original.jpg');
  assert.equal(v.photoCredit,'Anne-Sophie Ofrim');
  assert.equal(v.interior,'/restaurants/engebret/interior.jpg');
  assert.equal(restaurantVisuals({name:'Engebret Café',address:'Bankplassen 10'}),null);
});

test('Theatercafeen facade is attributed and matched to Stortingsgata 24 only', () => {
  const v=restaurantVisuals({name:'Theatercaféen',address:'Stortingsgata 24, 0161 Oslo'});
  assert.ok(v);
  assert.equal(v.exterior,'/restaurants/theatercafeen/exterior.jpg');
  assert.equal(v.exteriorOriginal,'/restaurants/theatercafeen/exterior-original.jpg');
  assert.equal(v.photoCredit,'Larry Lamsa');
  assert.equal(v.interior,'/restaurants/theatercafeen/interior.jpg');
  assert.equal(restaurantVisuals({name:'Theatercaféen',address:'Stortingsgata 240'}),null);
});

// Reviewed original and display assets are installed.
test('Frognerseteren Finstua shows the attributed building exterior and full original', () => {
 const v=restaurantVisuals({name:'Frognerseteren Finstua',address:'Holmenkollveien 200, 0791 Oslo'});
 assert.equal(v?.exterior,'/restaurants/frognerseteren/exterior.jpg');
 assert.equal(v?.exteriorOriginal,'/restaurants/frognerseteren/exterior-original.jpg');
 assert.equal(v?.photoCredit,'Bjørn Erik Pedersen');
 assert.equal(v?.interior,'/restaurants/frognerseteren/interior.jpg');
 assert.equal(restaurantVisuals({name:'Frognerseteren Finstua',address:'Holmenkollveien 2000'}),null);
});

test('Asylet courtyard and Dovrehallen facade match only the actual venues', () => {
 const a=restaurantVisuals({name:'Kafe Asylet',address:'Grønland 28, Oslo'});
 assert.equal(a?.exteriorLabel,'Uteservering');
 assert.equal(a?.exteriorOriginal,'/restaurants/asylet/exterior-original.jpg');
 assert.equal(a?.photoCredit,'Ole Anders Flatmo');
 const d=restaurantVisuals({name:'Dovrehallen',address:'Storgata 22, Oslo'});
 assert.equal(d?.exteriorOriginal,'/restaurants/dovrehallen/exterior-original.jpg');
 assert.equal(d?.photoCredit,'Helge Høifødt');
 assert.equal(d?.interior,'/restaurants/dovrehallen/interior.jpg');
 assert.equal(restaurantVisuals({name:'Dovrehallen',address:'Storgata 220'}),null);
 assert.equal(restaurantVisuals({name:'Kafe Asylet',address:'Grønland 280'}),null);
});

test('Schrøder filtered facade retains original and historical metadata', () => {
 const p=restaurantVisuals({name:'Restaurant Schrøder',address:'Waldemar Thranes gate 8'});
 assert.equal(p.exterior,'/restaurants/schroder/exterior-filter-v1.webp');
 assert.equal(p.exteriorOriginal,'/restaurants/schroder/exterior.jpg');
 assert.equal(p.photoTreatment,'filter');
 assert.equal(p.photoDate,'2007-06-09');
 assert.equal(p.photoCredit,'Helge Høifødt');
 assert.equal(restaurantVisuals({name:'Restaurant Schrøder',address:'Waldemar Thranes gate 80'}),null);
});

test('Peppes filtered facades preserve branch originals and photo years', () => {
 for(const [name,address,id,date] of [
 ['Peppes Pizza - Ensjø','Rolf Hofmos gate 34','peppes-ensjo','2017-10-08'],
 ['Peppes Pizza Stortingsgata','Stortingsgata 4','peppes-stortingsgata','2017-01-08']
 ]) {
 const p=restaurantVisuals({name,address});
 assert.equal(p.exterior,`/restaurants/${id}/exterior-filter-v1.webp`);
 assert.equal(p.exteriorOriginal,`/restaurants/${id}/exterior.jpg`);
 assert.equal(p.photoTreatment,'filter');
 assert.equal(p.photoDate,date);
 assert.equal(p.photoCredit,'Kjetil Ree');
 assert.equal(restaurantVisuals({name,address:address+'0'}),null);
 }
});

test('Lorry filtered exterior preserves original, year and source rights', () => {
 const p=restaurantVisuals({name:'Lorry Restaurant',address:'Parkveien 12'});
 assert.equal(p.exterior,'/restaurants/lorry/exterior-filter-v1.webp');
 assert.equal(p.exteriorOriginal,'/restaurants/lorry/exterior.jpg');
 assert.equal(p.photoTreatment,'filter');
 assert.equal(p.photoDate,'2020-04-22');
 assert.equal(p.interior,'/restaurants/lorry/interior-photo.jpg');
 assert.equal(p.photoCredit,'Helge Høifødt');
});

test('Louise filtered facade preserves historical metadata and original', () => {
 const p=restaurantVisuals({name:'D/S Louise',address:'Stranden 3'});
 assert.equal(p.exterior,'/restaurants/louise/exterior-filter-v1.webp');
 assert.equal(p.exteriorOriginal,'/restaurants/louise/exterior.jpg');
 assert.equal(p.photoTreatment,'filter');
 assert.equal(p.photoDate,'2008-03-09');
 assert.equal(p.photoCredit,'Andy Mitchell');
 assert.equal(restaurantVisuals({name:'D/S Louise',address:'Stranden 30'}),null);
});


test('Dovrehallen filtered facade retains original, date and exact address', () => {
 const p=restaurantVisuals({name:'Dovrehallen',address:'Storgata 22, Oslo'});
 assert.equal(p.exterior,'/restaurants/dovrehallen/exterior-filter-v1.webp');
 assert.equal(p.exteriorOriginal,'/restaurants/dovrehallen/exterior-original.jpg');
 assert.equal(p.photoTreatment,'filter');
 assert.equal(p.photoDate,'2022-01-27');
 assert.equal(p.photoCredit,'Helge Høifødt');
 assert.equal(p.interior,'/restaurants/dovrehallen/interior.jpg');
 assert.equal(restaurantVisuals({name:'Dovrehallen',address:'Storgata 220'}),null);
});


test('Dovrehallen interior preserves its own author, license and unknown date', () => {
 const p=restaurantVisuals({name:'Dovrehallen',address:'Storgata 22'});
 assert.equal(p.logo,'/restaurants/dovrehallen/logo.png');
 assert.equal(p.interiorPhoto.photoDate,null);
 assert.equal(p.interiorPhoto.photoCredit,'Rune Aakvik / Oslo Museum');
 assert.equal(p.interiorPhoto.sourceName,'Store norske leksikon / Oslo Museum');
 assert.equal(p.interiorPhoto.licenseLabel,'CC BY-SA 2.0');
 assert.match(p.interiorPhoto.licenseUrl,/\/2\.0\//);
 assert.equal(p.photoDate,'2022-01-27');
});


test('Asylet official interior and logo stay on Grønland 28 without invented metadata', () => {
 const p=restaurantVisuals({name:'Kafe Asylet',address:'Grønland 28'});
 assert.equal(p.logo,'/restaurants/asylet/logo.png');
 assert.equal(p.interior,'/restaurants/asylet/interior.jpg');
 assert.equal(p.interiorPhoto.sourceUrl,'https://asylet.no/selskapslokale/');
 assert.equal(p.interiorPhoto.photoDate,null);
 assert.equal(p.interiorPhoto.licenseUrl,null);
 assert.equal(restaurantVisuals({name:'Kafe Asylet',address:'Grønland 280'}),null);
});


test('Engebret official interior retains its own source without borrowing exterior metadata', () => {
 const v=restaurantVisuals({name:'Engebret Café',address:'Bankplassen 1'});
 assert.equal(v.logo,'/restaurants/engebret/logo.png');
 assert.equal(v.interior,'/restaurants/engebret/interior.jpg');
 assert.equal(v.interiorPhoto.sourceName,'Engebret Café');
 assert.equal(v.interiorPhoto.photoDate,null);
 assert.equal(v.interiorPhoto.licenseUrl,null);
 assert.equal(v.photoDate,'2011-04-20');
 assert.equal(restaurantVisuals({name:'Engebret Café',address:'Bankplassen 10'}),null);
});


test('Theatercafeen official logo and interior keep their own source metadata', () => {
 const v=restaurantVisuals({name:'Theatercaféen',address:'Stortingsgata 24'});
 assert.equal(v.logo,'/restaurants/theatercafeen/logo.svg');
 assert.equal(v.interior,'/restaurants/theatercafeen/interior.jpg');
 assert.equal(v.interiorPhoto.sourceName,'Hotel Continental');
 assert.equal(v.interiorPhoto.photoDate,null);
 assert.equal(v.interiorPhoto.licenseUrl,null);
 assert.equal(v.photoCredit,'Larry Lamsa');
 assert.equal(v.photoDate,'2015-10-18');
 assert.equal(restaurantVisuals({name:'Theatercaféen',address:'Stortingsgata 240'}),null);
});

test("map logo variant preserves the card logo and supports explicit backing or omission", () => {
 const logo="/restaurants/example/logo.png";
 const markerLogo="/restaurants/example/marker.png";
 const visual={logo,markerLogo,markerBacking:"dark"};
 assert.deepEqual(restaurantMarkerArtwork(visual),{logo:markerLogo,backing:"dark"});
 assert.equal(visual.logo,logo);
 assert.deepEqual(restaurantMarkerArtwork({logo}),{logo,backing:undefined});
 assert.equal(restaurantMarkerArtwork({logo,markerLogo:null}),null);
 assert.equal(restaurantMarkerArtwork({logo,markerLogo:"https://example.com/logo.png"}),null);
 assert.equal(restaurantMarkerArtwork(null),null);
});

test("restaurant card contrast is independent of marker backing and preserves existing defaults", () => {
 const logo="/restaurants/example/logo.svg";
 assert.equal(restaurantCardLogoBackground({logo,cardBacking:"dark"}),"#242424");
 assert.equal(restaurantCardLogoBackground({logo,cardBacking:"light"}),"#f5f2ec");
 assert.equal(restaurantCardLogoBackground({logo,markerBacking:"dark"}),undefined);
 assert.equal(restaurantCardLogoBackground({logo:null,cardBacking:"dark"}),undefined);
 assert.equal(restaurantCardLogoBackground(null),undefined);
 for (const logo of ["/restaurants/delicatessen/logo.svg","/restaurants/olivia/logo.svg","/restaurants/frognerseteren/logo.png"]) {
   assert.equal(restaurantCardLogoBackground({logo}),"#242424");
 }
});

test('Jafs uses original logo only for confirmed locations', () => {
  for (const [name, address] of [['Jafs Oppsal', 'Haakon Tveters vei 67'], ['Jafs Stovner', 'Stovner Senter 3']]) {
    const v = restaurantVisuals({name, address: address + ', Oslo'});
    assert.equal(v?.logo, '/restaurants/jafs/logo.png');
    assert.equal(v.exterior, null);
    assert.equal(v.interior, null);
    assert.deepEqual(restaurantMarkerArtwork(v), {logo: v.logo, backing: 'light'});
    assert.equal(restaurantCardLogoBackground(v), '#f5f2ec');
    assert.equal(restaurantVisuals({name, address: address + '0'}), null);
    assert.equal(restaurantVisuals({name: 'Other restaurant', address}), null);
  }
  for (const address of ['Tøyengata 45A', 'Tøyengata 45', 'Tøyengata 45 A, 0578 Oslo', 'Tøyengata 45, 0578 Oslo']) {
    const v = restaurantVisuals({name:'Jafs Tøyen', address});
    assert.equal(v?.logo, '/restaurants/jafs/logo.png');
    assert.deepEqual(restaurantMarkerArtwork(v), {logo: v.logo, backing:'light'});
  }
  for (const address of ['Tøyengata 450', 'Tøyengata 45B', 'Tøyengata 45 B, 0578 Oslo']) {
    assert.equal(restaurantVisuals({name:'Jafs Tøyen', address}), null);
  }
  assert.equal(restaurantVisuals({name:'Other restaurant', address:'Tøyengata 45A'}), null);
});

test('Bastard Burgers original is scoped to both verified restaurant locations', () => {
  for (const [name,address] of [
    ['Bastard Burgers Torggata','Torggata 18, 0181 Oslo'],
    ['Bastard Burgers Solli','Frognerveien 1A, 0257 Oslo'],
    ['Bastard Burgers Solli','Frognerveien 1 A, 0257 Oslo'],
  ]) {
    const v = restaurantVisuals({name,address});
    assert.equal(v?.logo, '/restaurants/bastard-burgers/logo.png');
    assert.equal(v.exterior, null);
    assert.equal(v.interior, null);
    assert.equal(restaurantMarkerArtwork(v), null);
    assert.equal(restaurantCardLogoBackground(v), '#f5f2ec');
    assert.equal(restaurantVisuals({name:'Other restaurant',address}), null);
  }
  for (const [name,address] of [
    ['Bastard Burgers Torggata','Torggata 180'],
    ['Bastard Burgers Torggata','Torggata 18 A, 0181 Oslo'],
    ['Bastard Burgers Solli','Frognerveien 1'],
    ['Bastard Burgers Solli','Frognerveien 1B'],
    ['Bastard Burgers Solli','Torggata 18'],
  ]) assert.equal(restaurantVisuals({name,address}), null);
});

test("Sabi and Los Tacos originals are scoped to all 18 verified branches", () => {
  const entries = [{"brand":"los-tacos","name":"Los Tacos Aker Brygge","address":"Bryggetorget 14, 0250 Oslo","street":"bryggetorget 14","optionalA":false},{"brand":"los-tacos","name":"Los Tacos Bjørvika","address":"Operagata 35, 0194 Oslo","street":"operagata 35","optionalA":false},{"brand":"los-tacos","name":"Los Tacos Jernbanetorget","address":"Europarådets plass 1, 0154 Oslo","street":"europarådets plass 1","optionalA":false},{"brand":"los-tacos","name":"Los Tacos Løkka","address":"Seilduksgata 17, 0553 Oslo","street":"seilduksgata 17","optionalA":false},{"brand":"los-tacos","name":"Los Tacos Smestad","address":"Hoffsveien 92, 0377 Oslo","street":"hoffsveien 92","optionalA":false},{"brand":"los-tacos","name":"Los Tacos Steen & Strøm","address":"Nedre Slottsgate 8, 0157 Oslo","street":"nedre slottsgate 8","optionalA":false},{"brand":"los-tacos","name":"Los Tacos Storo","address":"Vitaminveien 11, 0484 Oslo","street":"vitaminveien 11","optionalA":false},{"brand":"sabi-sushi","name":"Sabi Sushi Frogner","address":"Bygdøy allé 63B, 0265 Oslo","street":"bygdøy allé 63b","optionalA":false},{"brand":"sabi-sushi","name":"Sabi Sushi Grünerløkka","address":"Korsgata 25A, 0551 Oslo","street":"korsgata 25a","optionalA":false},{"brand":"sabi-sushi","name":"Sabi Sushi Holtet","address":"Kongsveien 91, 1177 Oslo","street":"kongsveien 91","optionalA":false},{"brand":"sabi-sushi","name":"Sabi Sushi Manglerud","address":"Plogveien 6, 0679 Oslo","street":"plogveien 6","optionalA":false},{"brand":"sabi-sushi","name":"Sabi Sushi Skøyen","address":"Harbitzalléen 19, 0275 Oslo","street":"harbitzalléen 19","optionalA":false},{"brand":"sabi-sushi","name":"Sabi Sushi Storo","address":"Nycoveien 2, 0483 Oslo","street":"nycoveien 2","optionalA":false},{"brand":"sabi-sushi","name":"Sabi Sushi Vika","address":"Ruseløkkveien 3, 0251 Oslo","street":"ruseløkkveien 3","optionalA":false},{"brand":"sabi-sushi","name":"Sabi Sushi Vinderen","address":"Holmenveien 1, 0374 Oslo","street":"holmenveien 1","optionalA":false},{"brand":"los-tacos","name":"Los Tacos Alexander Kiellands Plass","address":"Darres gate 1A, 0175 Oslo","street":"darres gate 1","optionalA":true},{"brand":"los-tacos","name":"Los Tacos Majorstua","address":"Bogstadveien 64A, 0366 OSLO","street":"bogstadveien 64","optionalA":true},{"brand":"los-tacos","name":"Los Tacos Torshov","address":"Vogts gate 60A, 0477 OSLO","street":"vogts gate 60","optionalA":true}];
  for (const e of entries) {
    const v = restaurantVisuals({name:e.name,address:e.address});
    assert.equal(v?.logo, "/restaurants/"+e.brand+"/logo.svg");
    assert.equal(v.exterior,null);
    assert.equal(v.interior,null);
    assert.equal(restaurantCardLogoBackground(v),"#242424");
    assert.deepEqual(restaurantMarkerArtwork(v),e.brand==="los-tacos"?{logo:"/restaurants/los-tacos/marker.svg",backing:"dark"}:null);
    assert.equal(restaurantVisuals({name:e.name,address:"Unknown street 999"}),null);
    assert.equal(restaurantVisuals({name:"Unrelated restaurant",address:e.address}),null);
    assert.equal(restaurantVisuals({name:e.name,address:e.address.split(",")[0]+"0"}),null);
    if(e.optionalA) {
      for(const address of [e.street,e.street+"a",e.street+" A, 0250 Oslo"]) {
        assert.equal(restaurantVisuals({name:e.name,address})?.logo,"/restaurants/los-tacos/logo.svg");
      }
      assert.equal(restaurantVisuals({name:e.name,address:e.street+" B, 0250 Oslo"}),null);
    }
  }
});

test("Four original chain logos match only reviewed restaurant identities", () => {
  const entries = [{"name":"DIGG Bislett","address":"Pilestredet 65A, 0350 OSLO","logo":"/restaurants/digg/logo.png","marker":"/restaurants/digg/logo.png"},{"name":"DIGG Grünerløkka","address":"Thorvald Meyers gate 40A, 0555 Oslo","logo":"/restaurants/digg/logo.png","marker":"/restaurants/digg/logo.png"},{"name":"DIGG Majorstuen","address":"Bogstadveien 62A, 0366 OSLO","logo":"/restaurants/digg/logo.png","marker":"/restaurants/digg/logo.png"},{"name":"Digg Pizza Grønland","address":"Grønlandsleiret 1, 0190 Oslo","logo":"/restaurants/digg/logo.png","marker":"/restaurants/digg/logo.png"},{"name":"DIGG Pizza Manglerud","address":"Plogveien 6, 0679 Oslo","logo":"/restaurants/digg/logo.png","marker":"/restaurants/digg/logo.png"},{"name":"DIGG Storo","address":"Vitaminveien 7-9, 0485 Oslo","logo":"/restaurants/digg/logo.png","marker":"/restaurants/digg/logo.png"},{"name":"DIGG Torggata","address":"Torggata 18, 0181 Oslo","logo":"/restaurants/digg/logo.png","marker":"/restaurants/digg/logo.png"},{"name":"Pizzabakeren Ensjø","address":"Gladengveien 24, 0661 Oslo","logo":"/restaurants/pizzabakeren/logo.png","marker":"/restaurants/pizzabakeren/marker.png"},{"name":"Pizzabakeren Lambertseter","address":"Raschs vei 40, 1153 Oslo","logo":"/restaurants/pizzabakeren/logo.png","marker":"/restaurants/pizzabakeren/marker.png"},{"name":"Pizzabakeren Pilestredet","address":"Tullins gate 6, 0166 Oslo","logo":"/restaurants/pizzabakeren/logo.png","marker":"/restaurants/pizzabakeren/marker.png"},{"name":"Pizzabakeren Tåsen","address":"Tåsenveien 26, 0853 Oslo","logo":"/restaurants/pizzabakeren/logo.png","marker":"/restaurants/pizzabakeren/marker.png"},{"name":"Pizzabakeren Ulsrud","address":"Østmarkveien 27, 0687 Oslo","logo":"/restaurants/pizzabakeren/logo.png","marker":"/restaurants/pizzabakeren/marker.png"},{"name":"Big Bite Byporten","address":"Jernbanetorget 6, 0154 Oslo","logo":"/restaurants/big-bite/logo.svg","marker":"/restaurants/big-bite/logo.svg"},{"name":"Big Bite Manglerud","address":"Plogveien 6, 0679 Oslo","logo":"/restaurants/big-bite/logo.svg","marker":"/restaurants/big-bite/logo.svg"},{"name":"Big Bite Oslo City","address":"Stenersgata 1E, 0050 Oslo","logo":"/restaurants/big-bite/logo.svg","marker":"/restaurants/big-bite/logo.svg"},{"name":"Big Bite Storo","address":"Vitaminveien 7-9, 0485 Oslo","logo":"/restaurants/big-bite/logo.svg","marker":"/restaurants/big-bite/logo.svg"},{"name":"Jordbærpikene Lambertseter","address":"Cecilie Thoresens vei 17-21, 1153 Oslo","logo":"/restaurants/jordbarpikene/logo.svg","marker":null},{"name":"Jordbærpikene Storo","address":"Vitaminveien 7-9, 0485 Oslo","logo":"/restaurants/jordbarpikene/logo.svg","marker":null},{"name":"Jordbærpikene Tveita","address":"Tvetenveien 150, 0671 Oslo","logo":"/restaurants/jordbarpikene/logo.svg","marker":null},{"name":"Jordbærpikene Byporten","address":"Jernbanetorget 6, 0154 Oslo","logo":"/restaurants/jordbarpikene/logo.svg","marker":null}];
  for (const e of entries) {
    const v = restaurantVisuals({name:e.name,address:e.address});
    assert.equal(v?.logo,e.logo);
    assert.equal(v.exterior,null);
    assert.equal(v.interior,null);
    assert.equal(restaurantCardLogoBackground(v),"#f5f2ec");
    assert.deepEqual(restaurantMarkerArtwork(v),e.marker?{logo:e.marker,backing:"light"}:null);
    assert.equal(restaurantVisuals({name:e.name,address:e.address.split(",")[0]+"0"}),null);
    assert.equal(restaurantVisuals({name:"Unrelated restaurant",address:e.address}),null);
  }
  assert.equal(restaurantVisuals({name:"Digg Pizza Torggata",address:"Torggata 18"}),null);
});

test("Bislett Kebab House and Sabrura match only verified restaurant identities", () => {
  const entries = [{"name":"Bislett Kebab House Bislett","address":"Hegdehaugsveien 2, 0167 Oslo","logo":"/restaurants/bislett-kebab-house/logo.png","marker":"/restaurants/bislett-kebab-house/logo.png","backing":"dark"},{"name":"Bislett Kebab House Carl Berner","address":"Trondheimsveien 139A, 0570 OSLO","logo":"/restaurants/bislett-kebab-house/logo.png","marker":"/restaurants/bislett-kebab-house/logo.png","backing":"dark"},{"name":"Bislett Kebab House Grünerløkka","address":"Thorvald Meyers gate 83A, 0552 Oslo","logo":"/restaurants/bislett-kebab-house/logo.png","marker":"/restaurants/bislett-kebab-house/logo.png","backing":"dark"},{"name":"Bislett Kebab House Kalbakken","address":"Trondheimsveien 391, 0953 Oslo","logo":"/restaurants/bislett-kebab-house/logo.png","marker":"/restaurants/bislett-kebab-house/logo.png","backing":"dark"},{"name":"Bislett Kebab House Linderud","address":"Trondheimsveien 320, 0593 Oslo","logo":"/restaurants/bislett-kebab-house/logo.png","marker":"/restaurants/bislett-kebab-house/logo.png","backing":"dark"},{"name":"Bislett Kebab House Majorstuen","address":"Bogstadveien 62B, 0366 Oslo","logo":"/restaurants/bislett-kebab-house/logo.png","marker":"/restaurants/bislett-kebab-house/logo.png","backing":"dark"},{"name":"Bislett Kebab House Manglerud","address":"Plogveien 6, 0679 Oslo","logo":"/restaurants/bislett-kebab-house/logo.png","marker":"/restaurants/bislett-kebab-house/logo.png","backing":"dark"},{"name":"Bislett Kebab House Pilestredet","address":"Pilestredet 55A, 0350 OSLO","logo":"/restaurants/bislett-kebab-house/logo.png","marker":"/restaurants/bislett-kebab-house/logo.png","backing":"dark"},{"name":"Bislett Kebab House Prinsdal","address":"Nedre Prinsdals vei 77, 1263 Oslo","logo":"/restaurants/bislett-kebab-house/logo.png","marker":"/restaurants/bislett-kebab-house/logo.png","backing":"dark"},{"name":"Bislett Kebab House Sandaker","address":"Sandakerveien 72C, 0484 Oslo","logo":"/restaurants/bislett-kebab-house/logo.png","marker":"/restaurants/bislett-kebab-house/logo.png","backing":"dark"},{"name":"Bislett Kebab House Tveita","address":"Tvetenveien 150, 0671 Oslo","logo":"/restaurants/bislett-kebab-house/logo.png","marker":"/restaurants/bislett-kebab-house/logo.png","backing":"dark"},{"name":"Sabrura Markveien","address":"Markveien 67A, 0550 Oslo","logo":"/restaurants/sabrura/logo.png","marker":null,"backing":"light"},{"name":"Sabrura Stortorvet","address":"Grensen 4, 0159 Oslo","logo":"/restaurants/sabrura/logo.png","marker":null,"backing":"light"},{"name":"Sabrura Valkyrien","address":"Valkyriegata 1, 0366 Oslo","logo":"/restaurants/sabrura/logo.png","marker":null,"backing":"light"}];
  for (const e of entries) {
    const v = restaurantVisuals({name:e.name,address:e.address});
    assert.equal(v?.logo,e.logo);
    assert.equal(v.exterior,null);
    assert.equal(v.interior,null);
    assert.equal(restaurantCardLogoBackground(v),e.backing==="dark"?"#242424":"#f5f2ec");
    assert.deepEqual(restaurantMarkerArtwork(v),e.marker?{logo:e.marker,backing:"dark"}:null);
    assert.equal(restaurantVisuals({name:e.name,address:e.address.split(",")[0]+"0"}),null);
    assert.equal(restaurantVisuals({name:"Unrelated restaurant",address:e.address}),null);
  }
});

test("LETT, SmoothieXchange and Sumo match reviewed catalog locations", () => {
  const entries = [{"name":"LETT Bislett","address":"Thereses gate 52A, 0168 Oslo","logo":"/restaurants/lett/logo.svg","marker":null,"backing":"light"},{"name":"LETT Frogner","address":"Frognerveien 8, 0257 Oslo","logo":"/restaurants/lett/logo.svg","marker":null,"backing":"light"},{"name":"LETT Grensen","address":"Akersgata 45, 0158 Oslo","logo":"/restaurants/lett/logo.svg","marker":null,"backing":"light"},{"name":"LETT Hegdehaugsveien","address":"Hegdehaugsveien 32, 0352 Oslo","logo":"/restaurants/lett/logo.svg","marker":null,"backing":"light"},{"name":"LETT Sjølyst","address":"Karenslyst allé 9, 0278 Oslo","logo":"/restaurants/lett/logo.svg","marker":null,"backing":"light"},{"name":"LETT Steen & Strøm","address":"Nedre Slottsgate 8, 0157 Oslo","logo":"/restaurants/lett/logo.svg","marker":null,"backing":"light"},{"name":"LETT Valkyrien","address":"Valkyriegata 3, 0366 Oslo","logo":"/restaurants/lett/logo.svg","marker":null,"backing":"light"},{"name":"LETT Wessels Plass","address":"Akersgata 18, 0158 Oslo","logo":"/restaurants/lett/logo.svg","marker":null,"backing":"light"},{"name":"SmoothieXchange Byporten","address":"Jernbanetorget 6, 0154 Oslo","logo":"/restaurants/smoothiexchange/logo.png","marker":"/restaurants/smoothiexchange/marker.png","backing":"dark"},{"name":"SmoothieXchange Egertorget","address":"Karl Johans gate 20, 0159 Oslo","logo":"/restaurants/smoothiexchange/logo.png","marker":"/restaurants/smoothiexchange/marker.png","backing":"dark"},{"name":"SmoothieXchange Frogner","address":"Niels Juels gate 31, 0257 Oslo","logo":"/restaurants/smoothiexchange/logo.png","marker":"/restaurants/smoothiexchange/marker.png","backing":"dark"},{"name":"Sumo Bjørvika","address":"Operagata 73C, 0194 Oslo","logo":"/restaurants/sumo/logo.svg","marker":null,"backing":"light"},{"name":"Sumo Hegdehaugsveien","address":"Hegdehaugsveien 31, 0352 Oslo","logo":"/restaurants/sumo/logo.svg","marker":null,"backing":"light"},{"name":"Sumo Karl Johan","address":"Karl Johans gate 45, 0162 Oslo","logo":"/restaurants/sumo/logo.svg","marker":null,"backing":"light"},{"name":"Sumo Solli Plass","address":"Henrik Ibsens gate 90, 0255 Oslo","logo":"/restaurants/sumo/logo.svg","marker":null,"backing":"light"},{"name":"Sumo Storo","address":"Vitaminveien 31, 0485 Oslo","logo":"/restaurants/sumo/logo.svg","marker":null,"backing":"light"}];
  for (const e of entries) {
    const v = restaurantVisuals({name:e.name,address:e.address});
    assert.equal(v?.logo,e.logo);
    assert.equal(v.exterior,null);
    assert.equal(v.interior,null);
    assert.equal(restaurantCardLogoBackground(v),e.backing==="dark"?"#242424":"#f5f2ec");
    assert.deepEqual(restaurantMarkerArtwork(v),e.marker?{logo:e.marker,backing:"light"}:null);
    assert.equal(restaurantVisuals({name:e.name,address:e.address.split(",")[0]+"0"}),null);
    assert.equal(restaurantVisuals({name:"Unrelated restaurant",address:e.address}),null);
  }
});

test("LETT and SmoothieXchange use documented address variants for four additional branches", () => {
  for (const e of [{"brand":"lett","name":"LETT Storo","address":"Vitaminveien 7-9, 0485 Oslo","aliases":["Vitaminveien 7-9","Vitaminveien 11"]},{"brand":"lett","name":"LETT Aker Brygge","address":"Grundingen 1, 0250 Oslo","aliases":["Grundingen 1","Grundingen 3"]},{"brand":"smoothiexchange","name":"SmoothieXchange Bogstadveien","address":"Bogstadveien 46A, 0366 Oslo","aliases":["Bogstadveien 46","Bogstadveien 46A","Bogstadveien 46 A"]},{"brand":"smoothiexchange","name":"SmoothieXchange Klingeberg","address":"Olav Vs gate 6, 0161 Oslo","aliases":["Olav Vs gate 4","Olav Vs gate 6"]}]) {
    for (const address of [e.address,...e.aliases]) {
      const v=restaurantVisuals({name:e.name,address});
      assert.equal(v?.logo,e.brand==="lett"?"/restaurants/lett/logo.svg":"/restaurants/smoothiexchange/logo.png");
      assert.equal(v.exterior,null);
      assert.equal(v.interior,null);
      assert.deepEqual(restaurantMarkerArtwork(v),e.brand==="lett"?null:{logo:"/restaurants/smoothiexchange/marker.png",backing:"light"});
      assert.equal(restaurantVisuals({name:"Unrelated restaurant",address}),null);
    }
    assert.equal(restaurantVisuals({name:e.name,address:e.address.split(",")[0]+"0"}),null);
  }
});

test("Independent and smaller-chain logo originals match only reviewed restaurants", () => {
  const entries = [{"name":"Tasty Thai Bislett","address":"Thereses gate 51E, 0354 Oslo","logo":"/restaurants/tasty-thai/logo.png","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"Tasty Thai Grønland","address":"Grønland 12B, 0188 Oslo","logo":"/restaurants/tasty-thai/logo.png","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"Tasty Thai Stovner Senter","address":"Stovner Senter 3, 0985 Oslo","logo":"/restaurants/tasty-thai/logo.png","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"Bamboo Sagene","address":"Stockfleths gate 53B","logo":"/restaurants/bamboo/logo.webp","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"Bamboo Skøyen","address":"Karenslyst allé 30, 0278 Oslo","logo":"/restaurants/bamboo/logo.webp","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"Brasserie France","address":"Øvre Slottsgate 16, 0157 Oslo","logo":"/restaurants/brasserie-france/logo.svg","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"Den Glade Gris","address":"St. Olavs gate 33, 0166 Oslo","logo":"/restaurants/den-glade-gris/logo.png","markerLogo":"/restaurants/den-glade-gris/marker.png","markerBacking":"dark","backing":"dark"},{"name":"Statholdergaarden","address":"Rådhusgate 11, 0151 Oslo","logo":"/restaurants/statholdergaarden/logo.png","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"Hanami","address":"Kanalen 1, 0252 Oslo","logo":"/restaurants/hanami/logo.png","markerLogo":null,"markerBacking":null,"backing":"dark"},{"name":"Girotondo","address":"Youngs gate 19, 0181 Oslo","logo":"/restaurants/girotondo/logo.png","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"BoSu Boba & Sushi Carl Berner","address":"Trondheimsveien 111B, 0565 Oslo","logo":"/restaurants/bosu/logo.webp","markerLogo":"/restaurants/bosu/logo.webp","markerBacking":"light","backing":"light"},{"name":"BoSu Boba & Sushi Sannergata","address":"Sannergata 5A, 0557 Oslo","logo":"/restaurants/bosu/logo.webp","markerLogo":"/restaurants/bosu/logo.webp","markerBacking":"light","backing":"light"},{"name":"BoSu Boba & Sushi Schweigaards","address":"Schweigaards gate 17, 0191 Oslo","logo":"/restaurants/bosu/logo.webp","markerLogo":"/restaurants/bosu/logo.webp","markerBacking":"light","backing":"light"},{"name":"Mr. Fish Colosseum","address":"Sørkedalsveien 10, 0369 Oslo","logo":"/restaurants/mr-fish/logo.png","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"Mr. Fish","address":"Sandakerveien 22A, 0473 OSLO","logo":"/restaurants/mr-fish/logo.png","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"Grytelokket Klemetsrud","address":"Enebakkveien 393, 1279 Oslo","logo":"/restaurants/grytelokket/logo.png","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"Grytelokket Torshov","address":"Vogts gate 39, 0474 Oslo","logo":"/restaurants/grytelokket/logo.png","markerLogo":null,"markerBacking":null,"backing":"light"},{"name":"Dinner Sushi","address":"Hegdehaugsveien 1, 0352 Oslo","logo":"/restaurants/sushi-dinner/logo.jpg","markerLogo":null,"markerBacking":null,"backing":"light"}];
  for(const e of entries) {
    const v=restaurantVisuals({name:e.name,address:e.address});
    assert.equal(v?.logo,e.logo);
    const expectedExterior = e.name === "Brasserie France" ? "/restaurants/brasserie-france/exterior.jpg" : e.name === "Statholdergaarden" ? "/restaurants/statholdergaarden/exterior.jpg" : null;
    assert.equal(v.exterior,expectedExterior);
    assert.equal(v.interior,null);
    assert.equal(restaurantCardLogoBackground(v),e.backing==="dark"?"#242424":"#f5f2ec");
    assert.deepEqual(restaurantMarkerArtwork(v),e.markerLogo?{logo:e.markerLogo,backing:e.markerBacking}:null);
    assert.equal(restaurantVisuals({name:"Unrelated restaurant",address:e.address}),null);
    assert.equal(restaurantVisuals({name:e.name,address:e.address.split(",")[0]+"0"}),null);
  }
});

test("Four additional branches use corroborated existing logo originals and scoped address aliases", () => {
  for (const e of [{"name":"LETT Bogstadveien","old":"Bogstadveien 39D, 0365 OSLO","address":"Bogstadveien 39, 0365 Oslo","aliases":["Bogstadveien 39","Bogstadveien 39D","Bogstadveien 39G"],"logo":"/restaurants/lett/logo.svg"},{"name":"Bamboo Bjerke","old":"Brobekkveien 31A, 0598 OSLO","address":"Brobekkveien 31B, 0598 Oslo","aliases":["Brobekkveien 31","Brobekkveien 31A","Brobekkveien 31B"],"logo":"/restaurants/bamboo/logo.webp"},{"name":"Grytelokket Storgata","old":"Storgata 45A, 0182 OSLO","address":"Storgata 45, 0182 Oslo","aliases":["Storgata 45","Storgata 45A"],"logo":"/restaurants/grytelokket/logo.png"},{"name":"SmoothieXchange Oslo City","old":"Stenersgata 1A, 0050 OSLO","address":"Stenersgata 1A, 0050 OSLO","aliases":["Stenersgata 1","Stenersgata 1A"],"logo":"/restaurants/smoothiexchange/logo.png"}]) {
    for(const address of [e.old,e.address,...e.aliases]) {
      const v=restaurantVisuals({name:e.name,address});
      assert.equal(v?.logo,e.logo);
      assert.equal(v.exterior,null);
      assert.equal(v.interior,null);
      assert.equal(restaurantVisuals({name:"Unrelated restaurant",address}),null);
    }
    assert.equal(restaurantVisuals({name:e.name,address:"Unknown street 99"}),null);
    assert.equal(restaurantVisuals({name:e.name,address:e.address.split(",")[0]+"0"}),null);
  }
});

test("punjab-tandoori historical photo retains identity and attribution", () => {
  const p=restaurantVisuals({name:"Punjab Tandoori",address:"Grønland 24, 0188 Oslo"});
  assert.equal(p?.exterior,"/restaurants/punjab-tandoori/exterior.jpg");
  assert.equal(p?.exteriorOriginal,"/restaurants/punjab-tandoori/exterior.jpg");
  assert.equal(p?.exteriorLabel,"Historisk fasade");
  assert.equal(p?.sourceUrl,"https://commons.wikimedia.org/wiki/File:Punjab_Tandoori_-_2017-02-12.jpg");
  assert.equal(p?.photoCredit,"Kjetil Ree");
  assert.equal(p?.photoDate,"2017-02-12");
  assert.equal(p?.licenseUrl,"https://creativecommons.org/licenses/by-sa/3.0/");
  assert.equal(p?.licenseLabel,"CC BY-SA 3.0");
  assert.equal(restaurantVisuals({name:"Punjab Tandoori",address:"Wrong address"}),null);
  assert.equal(restaurantVisuals({name:"Wrong restaurant",address:"Grønland 24, 0188 Oslo"}),null);
});

test("brasserie-france historical photo retains identity and attribution", () => {
  const p=restaurantVisuals({name:"Brasserie France",address:"Øvre Slottsgate 16, 0157 Oslo"});
  assert.equal(p?.exterior,"/restaurants/brasserie-france/exterior.jpg");
  assert.equal(p?.exteriorOriginal,"/restaurants/brasserie-france/exterior.jpg");
  assert.equal(p?.exteriorLabel,"Historisk fasade");
  assert.equal(p?.sourceUrl,"https://commons.wikimedia.org/wiki/File:%C3%98vre_Slottsgate_16.jpg");
  assert.equal(p?.photoCredit,"Jan-Tore Egge");
  assert.equal(p?.photoDate,"2019-04-24");
  assert.equal(p?.licenseUrl,"https://creativecommons.org/licenses/by-sa/4.0/");
  assert.equal(p?.licenseLabel,"CC BY-SA 4.0");
  assert.ok(p.logo);
  assert.equal(restaurantVisuals({name:"Brasserie France",address:"Wrong address"}),null);
  assert.equal(restaurantVisuals({name:"Wrong restaurant",address:"Øvre Slottsgate 16, 0157 Oslo"}),null);
});

test("statholdergaarden historical photo retains identity and attribution", () => {
  const p=restaurantVisuals({name:"Statholdergaarden",address:"Rådhusgate 11, 0151 Oslo"});
  assert.equal(p?.exterior,"/restaurants/statholdergaarden/exterior.jpg");
  assert.equal(p?.exteriorOriginal,"/restaurants/statholdergaarden/exterior.jpg");
  assert.equal(p?.exteriorLabel,"Historisk bygningsfoto");
  assert.equal(p?.sourceUrl,"https://commons.wikimedia.org/wiki/File:Raadhusgata_11_Oslo.jpg");
  assert.equal(p?.photoCredit,"Mahlum");
  assert.equal(p?.photoDate,"2007-02-04");
  assert.equal(p?.licenseUrl,"https://commons.wikimedia.org/wiki/File:Raadhusgata_11_Oslo.jpg#Licensing");
  assert.equal(p?.licenseLabel,"PD-self");
  assert.ok(p.logo);
  assert.equal(restaurantVisuals({name:"Statholdergaarden",address:"Wrong address"}),null);
  assert.equal(restaurantVisuals({name:"Wrong restaurant",address:"Rådhusgate 11, 0151 Oslo"}),null);
});

test("bigHornAkerBryggePhoto exact branch and original attribution", () => {
  const p=restaurantVisuals({name:"Big Horn Steakhouse Aker Brygge",address:"Fjordalléen 2, 0250 Oslo"});
  assert.equal(p?.interior,"/restaurants/big-horn-aker-brygge/interior-1280.webp");
  assert.equal(p?.interiorPreviewSmall,"/restaurants/big-horn-aker-brygge/interior-640.webp");
  assert.equal(p?.interiorOriginal,"/restaurants/big-horn-aker-brygge/interior.jpg");
  assert.equal(p?.exterior,null);
  assert.equal(p?.interiorPhoto.sourceUrl,"https://commons.wikimedia.org/wiki/File:Big_Horn_Aker_Brygge,_Oslo_2024_(interior).jpg");
  assert.equal(p?.interiorPhoto.photoCredit,"Ssu");
  assert.equal(p?.interiorPhoto.sourceName,"Wikimedia Commons");
  assert.equal(p?.interiorPhoto.photoDate,"2024-05-06");
  assert.equal(p?.interiorPhoto.licenseUrl,"https://creativecommons.org/licenses/by-sa/4.0/");
  assert.equal(p?.interiorPhoto.licenseLabel,"CC BY-SA 4.0");
  assert.equal(restaurantVisuals({name:"Big Horn Steakhouse Aker Brygge",address:"Wrong address"}),null);
  assert.equal(restaurantVisuals({name:"Wrong restaurant",address:"Fjordalléen 2, 0250 Oslo"}),null);
});

test("feniqiaPhoto exact branch and original attribution", () => {
  const p=restaurantVisuals({name:"Feniqia Oslo",address:"Rostockgata 66, 0194 Oslo"});
  assert.equal(p?.logo,"/restaurants/feniqia/logo.png");
  assert.equal(p?.logoSourceUrl,"https://images.squarespace-cdn.com/content/v1/6548f8c1f154ec662e9103e9/bca8ccb7-e264-4ff2-9a77-4b0d1138781c/FEniqia-logo.png?format=1500w");
  assert.equal(p?.exterior,"/restaurants/feniqia/exterior-1280.webp");
  assert.equal(p?.exteriorPreviewSmall,"/restaurants/feniqia/exterior-640.webp");
  assert.equal(p?.exteriorOriginal,"/restaurants/feniqia/exterior.jpg");
  assert.equal(p?.interior,null);
  assert.equal(p?.sourceUrl,"https://commons.wikimedia.org/wiki/File:Feniqia_restaurant,_Rostockgata_66,_Oslo_2025.jpg");
  assert.equal(p?.photoCredit,"Ssu");
  assert.equal(p?.photoDate,"2025-11-05");
  assert.equal(p?.licenseUrl,"https://creativecommons.org/licenses/by-sa/4.0/");
  assert.equal(p?.licenseLabel,"CC BY-SA 4.0");
  assert.equal(restaurantVisuals({name:"Feniqia Oslo",address:"Wrong address"}),null);
  assert.equal(restaurantVisuals({name:"Wrong restaurant",address:"Rostockgata 66, 0194 Oslo"}),null);
});

test("indiSpicePhoto exact branch and original attribution", () => {
  const p=restaurantVisuals({name:"IndiSpice Oslo",address:"Welhavens gate 2, 0166 Oslo"});
  assert.equal(p?.exterior,"/restaurants/indi-spice/exterior-1280.webp");
  assert.equal(p?.exteriorPreviewSmall,"/restaurants/indi-spice/exterior-640.webp");
  assert.equal(p?.exteriorOriginal,"/restaurants/indi-spice/exterior.jpg");
  assert.equal(p?.interior,null);
  assert.equal(p?.sourceUrl,"https://commons.wikimedia.org/wiki/File:Indi_Spice_Oslo_(restaurant),_Welhavens_gate_2,_Oslo.jpg");
  assert.equal(p?.photoCredit,"Ssu");
  assert.equal(p?.photoDate,"2024-11-04");
  assert.equal(p?.licenseUrl,"https://creativecommons.org/licenses/by-sa/4.0/");
  assert.equal(p?.licenseLabel,"CC BY-SA 4.0");
  assert.equal(restaurantVisuals({name:"IndiSpice Oslo",address:"Wrong address"}),null);
  assert.equal(restaurantVisuals({name:"Wrong restaurant",address:"Welhavens gate 2, 0166 Oslo"}),null);
});

test('reviewed logos bind only to exact restaurant and street', () => {
  for (const r of [{"file": "japo-sushi-1.png.bin", "dir": "docs/restaurant-logo-originals/wave1-20261204", "brand": "japo-sushi", "slug": "japo-sushi-skoyen-oslo", "name": "Japo Sushi Skøyen", "address": "Karenslyst Allé 9, 0278 Oslo", "street": "Karenslyst Allé 9", "status": "street and number confirmed; spelling variation", "sha256": "db662f108092faa619b6fb60454fa0bfd5f274a322898579c7761404ba29c50b", "source": "https://japosushi.no/wp-content/uploads/2023/11/japo_web_sortbg.png", "backing": "dark", "logo": "/restaurants/japo-sushi/logo.png"}, {"file": "lofoten-2.png.bin", "dir": "docs/restaurant-logo-originals/wave1-20261204", "brand": "lofoten", "slug": "lofoten-fiskerestaurant-oslo", "name": "Lofoten Fiskerestaurant", "address": "Stranden 75, 0250 Oslo", "street": "Stranden 75", "status": "exact", "sha256": "e4c09c89d09e040c39307d969d6f45c8288ac400e38c3222ad120cf130e2f2e3", "source": "https://images.squarespace-cdn.com/content/v1/5d64da7e63361300018b58d3/1566911087678-IF1J4OZUS12P8QBSI9BB/logo.png", "backing": "light", "logo": "/restaurants/lofoten/logo.png"}, {"file": "sjomagasinet-1.png.bin", "dir": "docs/restaurant-logo-originals/wave1-20261204", "brand": "sjomagasinet", "slug": "sjomagasinet-oslo", "name": "Sjømagasinet", "address": "Tjuvholmen Allé 14, 0252 Oslo", "street": "Tjuvholmen Allé 14", "status": "exact", "sha256": "9741ca1cba6fdb015d75b8f99ecf8eb9ef71889c4a5abd03836cc9745c29624e", "source": "https://images.squarespace-cdn.com/content/v1/69a81872861b9b4751f925c8/1772624051984-D6O3SW6ZYII6Y5DFMMKX/logo.png?format=1500w", "backing": "light", "logo": "/restaurants/sjomagasinet/logo.png"}, {"file": "hys-hasle-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "hys-hasle", "slug": "hys-sushi-asian-dining-hasle-oslo", "name": "Hy's Sushi & Asian Dining", "address": "Hovinveien 39, 0661 Oslo", "street": "Hovinveien 39", "status": "address confirmed; branch artwork must be reviewed", "sha256": "e1f994e7eeec55824161dfdcf2129ec745a85c262b6bfa4c3ad70ca020843bbe", "source": "https://static.wixstatic.com/media/0ad60f_60170d35e05541b8bb6e7e19b6bab645~mv2.png/v1/crop/x_0,y_0,w_1024,h_244/fill/w_214,h_51,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Hylogo.png", "backing": "dark", "logo": "/restaurants/hys-hasle/logo.png"}, {"file": "hys-ensjo-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "hys-ensjo", "slug": "hys-sushi-bubble-tea-ensjo-oslo", "name": "Hy's Sushi & Bubble Tea Ensjø", "address": "Ensjøveien 21G, 0655 Oslo", "street": "Ensjøveien 21G", "status": "address confirmed; dedicated Ensjo logo referenced", "sha256": "855b789ebd976362f17649d560697cba6cbc3b0a4310de728bc90d9245e84eab", "source": "https://static.wixstatic.com/media/0ad60f_f648ebfb48604c6eb7aaeea77ad0055c~mv2.png/v1/fill/w_75,h_79,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Hy's%20Logo-ensjo_hvit__uten-bg.png", "backing": "dark", "logo": "/restaurants/hys-ensjo/logo.png"}, {"file": "kebabbiten-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "kebabbiten", "slug": "kebabbiten-oslo", "name": "Kebabbiten", "address": "Trondheimsveien 154, 0570 Oslo", "street": "Trondheimsveien 154", "status": "exact", "sha256": "576bea3f7c2f2bc6d693e2b7b6eee16d9c6045effb9bcf83fd9a6dbaa70a069b", "source": "https://images.squarespace-cdn.com/content/v1/5ef887f688c3f23a6d5df3d3/1593346771570-SBLFGCK44HLVKMUODAUY/kebabbiten%2Blogo.png?format=1500w", "backing": "light", "logo": "/restaurants/kebabbiten/logo.png"}, {"file": "koi-sushi-2.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "koi-sushi", "slug": "koi-sushi-wok-vollebekk-oslo", "name": "Koi Sushi & Wok Vollebekk", "address": "Midtveien 58, 0598 Oslo", "street": "Midtveien 58", "status": "exact", "sha256": "1eb9fe4f08d6bafce9e82a0798a51c490c1e071ce3b93573d264676d98462d17", "source": "https://landing-data.orderaapp.com/koisushi/logo.png", "backing": "light", "logo": "/restaurants/koi-sushi/logo.png"}, {"file": "brasserie-hansken-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "brasserie-hansken", "slug": "brasserie-hansken-oslo", "name": "Brasserie Hansken", "address": "Christiania Torv 4, 0158 Oslo", "street": "Christiania Torv 4", "status": "address corroborated by Michelin", "sha256": "bdafc0599bd3590b4c245c07db5cda1b272f0dc7083285f216639986f0394a01", "source": "https://brasseriehansken.no/uploads/GggLEwM1/320x0_320x0/f138e9b6-a3b0-4737-8501-510dbda131d4.png", "backing": "dark", "logo": "/restaurants/brasserie-hansken/logo.png"}, {"file": "rorbua-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "rorbua", "slug": "rorbua-oslo", "name": "Rorbua", "address": "Stranden 71, 0250 Oslo", "street": "Stranden 71", "status": "exact", "sha256": "2878137986536004e2c103cbd1453e22c76dcdd089cb2c883c43f291114cf6f0", "source": "https://www.rorbua.as/resources/Rorbua%20Logo.png", "backing": "light", "logo": "/restaurants/rorbua/logo.png"}, {"file": "brisket-boyz-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "brisket-boyz", "slug": "brisket-boyz-frogner-oslo", "name": "Brisket Boyz", "address": "Skovveien 8, 0257 Oslo", "street": "Skovveien 8", "status": "Address corroborated by branded order site", "sha256": "b62c581d152346e6c051b1c21d3287e628ac7d80976f3605f372837c5686b9a4", "source": "https://www.brisketboyz.no/images/logo-header.png", "backing": "dark", "logo": "/restaurants/brisket-boyz/logo.png"}, {"file": "feniqia-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "feniqia", "slug": "feniqia-oslo", "name": "Feniqia Oslo", "address": "Rostockgata 66, 0194 Oslo", "street": "Rostockgata 66", "status": "Street spelling variant, number and postal code match", "sha256": "4caa1a8eefb7f3614e4eaae659707a2f22b5d657ed2bf95b8743ed86fedbb94d", "source": "https://images.squarespace-cdn.com/content/v1/6548f8c1f154ec662e9103e9/bca8ccb7-e264-4ff2-9a77-4b0d1138781c/FEniqia-logo.png?format=1500w", "backing": "dark", "logo": "/restaurants/feniqia/logo.png"}, {"file": "gate-of-india-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "gate-of-india", "slug": "gate-of-india-majorstuen-oslo", "name": "Gate of India", "address": "Bogstadveien 66A, 0366 Oslo", "street": "Bogstadveien 66A", "status": "Exact address corroborated by register", "sha256": "5c3c9b6bf1c98e1bcd17766edf9af9bc24861067a6250c3f2bbce98cbffcaf02", "source": "https://gateofindia.no/images/header-logo.png", "backing": "dark", "logo": "/restaurants/gate-of-india/logo.png"}, {"file": "kain-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "kain", "slug": "kain-neo-filipino-bistro-oslo", "name": "Kain Neo-Filipino Bistro", "address": "Hammersborggata 9, 0181 Oslo", "street": "Hammersborggata 9", "status": "Exact street and number, postcode corroborated", "sha256": "fbb6661c4bad7319c8524887c061bff3261767889fc0d28fb4787944452b2e2b", "source": "https://static.wixstatic.com/media/84574d_5573be41b741495aa90781acf0bfe2f5~mv2.png/v1/fill/w_220,h_150,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Kain%20logo%20Neo-Filipino%20Bistro.png", "backing": "dark", "logo": "/restaurants/kain/logo.png"}, {"file": "katla-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "katla", "slug": "katla-oslo", "name": "Katla", "address": "Universitetsgata 12, 0164 Oslo", "street": "Universitetsgata 12", "status": "Exact address", "sha256": "bf1dc364f96a60248d83f29867f2c53bb5dfa616189eb2fc00ef2cfc5cd9ed9f", "source": "https://images.squarespace-cdn.com/content/v1/5ecb7d5ad83f90785cbcd987/c7bfa34e-ef69-4367-99db-aefa9cbb88e1/Katla_logo_white.png?format=1500w", "backing": "dark", "logo": "/restaurants/katla/logo.png"}, {"file": "momo-ghar-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "momo-ghar", "slug": "momo-ghar-bislett-oslo", "name": "MoMo Ghar", "address": "Pilestredet 63C, 0350 Oslo", "street": "Pilestredet 63C", "status": "Exact address", "sha256": "b1b5c47dbf1d47142d674b509f9b45ea754adaaabe39194a55ce8eaeab9a0b20", "source": "https://www.momoghar.no/_next/image?url=%2Flogo-momo-ghar.png&w=3840&q=75", "backing": "light", "logo": "/restaurants/momo-ghar/logo.png"}, {"file": "nepal-house-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "nepal-house", "slug": "nepal-house-grunerlokka-oslo", "name": "Nepal House", "address": "Toftes gate 19B, 0556 Oslo", "street": "Toftes gate 19B", "status": "Exact address", "sha256": "d98637f4f4e1c428aa772da453444dc8196c2b1e3f6ac1d4393497c518039fce", "source": "https://nepalhouse.no/nepal-house-logo.png", "backing": "dark", "logo": "/restaurants/nepal-house/logo.png"}, {"file": "spice-bazaar-2.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "spice-bazaar", "slug": "spice-bazaar-oslo", "name": "Spice Bazaar", "address": "Maridalsveien 154A, 0461 Oslo", "street": "Maridalsveien 154A", "status": "Exact address, spacing variant", "sha256": "dce4805adb9a5bdf5bfbe224c39176d5a1093577c6e592e2efe72bcd8caa2a76", "source": "https://spicebazaar.no/wp-content/uploads/2026/01/cropped-Spixce-Bazaar-logo-192x192.png", "backing": "light", "logo": "/restaurants/spice-bazaar/logo.png"}, {"file": "al-shahba-4.webp.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "al-shahba", "slug": "al-shahba-gronland-oslo", "name": "Al-Shahba", "address": "Grønlandsleiret 37, 0190 Oslo", "street": "Grønlandsleiret 37", "status": "Exact address", "sha256": "3810ce8b2fdd20c156476d21a8b857661502e433f97d42bb638a20ad3e443205", "source": "https://alshahba.no/wp-content/uploads/2026/05/logo_transparent.webp", "backing": "dark", "logo": "/restaurants/al-shahba/logo.webp"}, {"file": "rolis-bodega-1.webp.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "rolis-bodega", "slug": "rolis-bodega-nordstrand-oslo", "name": "Rolis Bodega", "address": "Nordstrandveien 32, 1163 Oslo", "street": "Nordstrandveien 32", "status": "Exact address", "sha256": "dcdf2c40f1b09a92d407ca8724c4a775ff105c2e3bceb553d755c89100aca9b2", "source": "https://images.squarespace-cdn.com/content/v1/69b83a08180a3f15b4291138/8d982423-6141-47eb-b35a-4d449321047d/Rolis-Logo-Light-Beige.png?format=1500w", "backing": "dark", "logo": "/restaurants/rolis-bodega/logo.webp"}, {"file": "boom-sushi-5.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "boom-sushi", "slug": "boom-sushi-trondheimsveien-oslo", "name": "Boom Sushi", "address": "Trondheimsveien 21, 0560 Oslo", "street": "Trondheimsveien 21", "status": "Street and number corroborated", "sha256": "77aeeb56d7c407a01eb51a46bc291a5cbb730613d2a1448adb1995e21851d1e7", "source": "https://www.boomsushi.no/wp-content/uploads/2024/10/cropped-logo-biale-na-przezroczystym-tle.png", "backing": "dark", "logo": "/restaurants/boom-sushi/logo.png"}, {"file": "eat-thai-1.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "eat-thai", "slug": "eat-thai-steen-strom-oslo", "name": "Eat Thai Steen & Strøm", "address": "Kongens gate 23, 0153 Oslo", "street": "Kongens gate 23", "status": "Exact address corroborated", "sha256": "791865cf50a784b4e4df8dedd4b964784ce00de447719afba45b73c3725d7702", "source": "https://www.eatthai.no/images/logo.png", "backing": "light", "logo": "/restaurants/eat-thai/logo.png"}, {"file": "il-colosseo-3.png.bin", "dir": "docs/restaurant-logo-originals/waves2-5-20261204", "brand": "il-colosseo", "slug": "il-colosseo-sorkedalsveien-oslo", "name": "Il Colosseo", "address": "Sørkedalsveien 3A, 0369 Oslo", "street": "Sørkedalsveien 3A", "status": "Exact address", "sha256": "b93fd8c47809bc5205cec2fb2a0978aaa265f39b39abbe49d89fb122e57ce12b", "source": "https://ilcolosseo.no/wp-content/uploads/2020/08/cropped-Il-colosseo-3.png", "backing": "light", "logo": "/restaurants/il-colosseo/logo.png"}]) {
    const v=restaurantVisuals({name:r.name,address:r.address});
    assert.equal(v?.logo,r.logo);
    assert.equal(restaurantMarkerArtwork(v)?.logo,r.logo);
    assert.equal(v?.cardBacking,r.backing);
    assert.equal(restaurantVisuals({name:r.name,address:r.street+'0'}),null);
    assert.equal(restaurantVisuals({name:'Other restaurant',address:r.address}),null);
  }
});
