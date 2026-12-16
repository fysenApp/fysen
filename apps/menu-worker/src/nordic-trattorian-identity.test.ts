import {describe,it,expect} from "vitest";
import {trattorianIdentity,trattorianContactAnchors,trattorianAddressAnchor} from "./nordic-trattorian-identity.js";
const landing="Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 238 70 reservation@trattorian.se";
const food=["KONTAKT:","TEL: 08/684 238 70","RESERVATION@TRATTORIAN.SE"];
describe("Trattorian exact official PDF identity",()=>{
 it("accepts explicit PDF address with exact official link",()=>expect(trattorianIdentity(["Kajplats 464 Stockholm"],landing,true)).toBe("pdf-address-and-official-link"));
 it("requires matching contact evidence if decorative address text is absent",()=>expect(trattorianIdentity(food,landing,true)).toBe("matching-pdf-contact-and-official-address-link"));
 it("rejects incomplete, contradictory or incorrectly linked evidence",()=>{
  for(const lines of [["reservation@trattorian.se"],["08/684 238 70"],[...food,"Kajplats 465"],["08/684 238 70","reservation@trattorian.se.invalid"],["08/684 238 700","reservation@trattorian.se"]])expect(trattorianIdentity(lines,landing,true)).toBeNull();
  expect(trattorianIdentity(food,landing,false)).toBeNull();
  expect(trattorianIdentity(food,landing.replace("464","465"),true)).toBeNull();
  expect(trattorianIdentity(food,landing.replace("238","239"),true)).toBeNull();
 });
});

describe("Trattorian joined official contact anchors",()=>{
 const cases=[[["KONTAKT:","TEL: 08/684 238 70","RESERVATION@TRATTORIAN.SE"],"Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 238 70reservation@trattorian.se",true,"matching-pdf-contact-and-official-address-link"],[["08/684 238 70RESERVATION@TRATTORIAN.SE"],"Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 238 70reservation@trattorian.se",true,"matching-pdf-contact-and-official-address-link"],[["Kajplats 464 Stockholm"],"Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 238 70reservation@trattorian.se",true,"pdf-address-and-official-link"],[["KONTAKT:","TEL: 08/684 238 70","RESERVATION@TRATTORIAN.SE"],"Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 238 700reservation@trattorian.se",true,null],[["KONTAKT:","TEL: 08/684 238 70","RESERVATION@TRATTORIAN.SE"],"Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 238 70otherreservation@trattorian.se",true,null],[["KONTAKT:","TEL: 08/684 238 70","RESERVATION@TRATTORIAN.SE"],"Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 238 70reservation@trattorian.se.invalid",true,null],[["KONTAKT:","TEL: 08/684 238 70","RESERVATION@TRATTORIAN.SE"],"Norr Mälarstrand, kajplats 465 112 20 Stockholm 08-684 238 70reservation@trattorian.se",true,null],[["KONTAKT:","TEL: 08/684 238 70","RESERVATION@TRATTORIAN.SE"],"Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 238 70reservation@trattorian.se",false,null],[["KONTAKT:","TEL: 08/684 238 70","RESERVATION@TRATTORIAN.SE","kajplats 465"],"Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 238 70reservation@trattorian.se",true,null],[["reservation@trattorian.se"],"Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 238 70reservation@trattorian.se",true,null],[["KONTAKT:","TEL: 08/684 238 70","RESERVATION@TRATTORIAN.SE"],"Norr Mälarstrand, kajplats 464 112 20 Stockholm 08-684 239 70reservation@trattorian.se",true,null]] as const;
 for(const [lines,landing,link,expected] of cases)it(landing+" / "+lines.join(" "),()=>expect(trattorianIdentity(lines,landing,link)).toBe(expected));
});

describe("Trattorian observed joined Stockholm reservation heading",()=>{const cases=[["norr mälarstrand kajplats 464 112 20 stockholmreservations 08-684 238 70reservation@trattorian.se",true,"matching-pdf-contact-and-official-address-link"],["norr mälarstrand kajplats 464 112 20 stockholm reservations 08-684 238 70reservation@trattorian.se",true,"matching-pdf-contact-and-official-address-link"],["norr mälarstrand kajplats 464 112 20 stockholmother 08-684 238 70reservation@trattorian.se",true,null],["norr mälarstrand kajplats 464 112 21 stockholmreservations 08-684 238 70reservation@trattorian.se",true,null],["norr mälarstrand kajplats 465 112 20 stockholmreservations 08-684 238 70reservation@trattorian.se",true,null],["norr mälarstrand kajplats 464 112 20 stockholmreservations 08-684 239 70reservation@trattorian.se",true,null],["norr mälarstrand kajplats 464 112 20 stockholmreservations 08-684 238 70otherreservation@trattorian.se",true,null],["norr mälarstrand kajplats 464 112 20 stockholmreservations 08-684 238 70reservation@trattorian.se",false,null]] as const;for(const [landing,link,expected] of cases)it(landing,()=>expect(trattorianIdentity(["kontakt:","tel: 08/684 238 70","reservation@trattorian.se"],landing,link)).toBe(expected));});

describe("Trattorian structured footer contact evidence",()=>{
 const anchors=[{"href":"mailto:reservation@trattorian.se","text":"reservation@trattorian.se"},{"href":"tel:+46868423870","text":"08-684 238 70"}];
 const lines=["kontakt:","tel: 08/684 238 70","reservation@trattorian.se"];
 const joined="norr mälarstrand kajplats 464 112 20 stockholmreservations 08-684 238 70reservation@trattorian.seopening";
 it("requires both matching href and visible text",()=>{expect(trattorianContactAnchors(anchors)).toBe(true);expect(trattorianIdentity(lines,joined,true,anchors)).toBe("matching-pdf-contact-and-official-address-link");});
 it("rejects a wrong number or mail address and partial contact",()=>{expect(trattorianContactAnchors(anchors.slice(0,1))).toBe(false);expect(trattorianContactAnchors([{...anchors[0]!,href:"mailto:reservation@trattorian.se.invalid"},anchors[1]!])).toBe(false);expect(trattorianContactAnchors([anchors[0]!,{...anchors[1]!,text:"08-684 238 71"}])).toBe(false);});
 it("cannot override a wrong berth, PDF link or PDF contact",()=>{expect(trattorianIdentity(lines,joined.replace("464","465"),true,anchors)).toBeNull();expect(trattorianIdentity(lines,joined,false,anchors)).toBeNull();expect(trattorianIdentity(lines.slice(0,2),joined,true,anchors)).toBeNull();});
});

describe("Trattorian official venue-name and postal-address join",()=>{
 const joined="Restaurang TrattorianNorr Mälarstrand, kajplats 464 112 20 StockholmReservations 08-684 238 70reservation@trattorian.se";
 it("matches the exact visible restaurant footer and reviewed PDF contact",()=>{
  expect(trattorianIdentity(food,joined,true)).toBe("matching-pdf-contact-and-official-address-link");
  expect(trattorianIdentity(food,joined.replace("Reservations","Bokning"),true)).toBe("matching-pdf-contact-and-official-address-link");
 });
 it("rejects another joined venue, noncontiguous address and incorrect numbers",()=>{
  for(const text of [joined.replace("Restaurang Trattorian","Orangeriet"),joined.replace("kajplats 464","kajplats 4644"),joined.replace("112 20","112 21"),joined.replace("kajplats 464","kajplats 465"),joined.replace("kajplats 464 112","kajplats 464 annan adress 112")])expect(trattorianIdentity(food,text,true)).toBeNull();
 });
});

describe("Trattorian exact joined PR footer boundary",()=>{for(const [landing,link,expected] of [["restaurang trattoriannorr mälarstrand, kajplats 464 112 20 stockholmreservations 08-684 238 70reservation@trattorian.sepr & marketmarknad@gastrohospitality.se",true,"matching-pdf-contact-and-official-address-link"],["restaurang trattoriannorr mälarstrand, kajplats 464 112 20 stockholmreservations 08-684 238 70reservation@trattorian.se pr & marketmarknad@gastrohospitality.se",true,"matching-pdf-contact-and-official-address-link"],["restaurang trattoriannorr mälarstrand, kajplats 464 112 20 stockholmreservations 08-684 238 70reservation@trattorian.sepr & market marknad@gastrohospitality.se",true,"matching-pdf-contact-and-official-address-link"],["restaurang trattoriannorr mälarstrand, kajplats 465 112 20 stockholmreservations 08-684 238 70reservation@trattorian.sepr & marketmarknad@gastrohospitality.se",true,null],["restaurang trattoriannorr mälarstrand, kajplats 464 112 20 stockholmreservations 08-684 239 70reservation@trattorian.sepr & marketmarknad@gastrohospitality.se",true,null],["restaurang trattoriannorr mälarstrand, kajplats 464 112 20 stockholmreservations 08-684 238 70reservation@trattorian.seother & marketmarknad@gastrohospitality.se",true,null],["restaurang trattoriannorr mälarstrand, kajplats 464 112 20 stockholmreservations 08-684 238 70reservation@trattorian.sepr & marketmarknad@gastrohospitality.se.invalid",true,null],["restaurang trattoriannorr mälarstrand, kajplats 464 112 20 stockholmreservations 08-684 238 70reservation@trattorian.sepr & marketother@gastrohospitality.se",true,null],["restaurang trattoriannorr mälarstrand, kajplats 464 112 20 stockholmreservations 08-684 238 70reservation@trattorian.sepr & marketmarknad@gastrohospitality.se",false,null]] as const)it(landing,()=>expect(trattorianIdentity(["kontakt:","tel: 08/684 238 70","reservation@trattorian.se"],landing,link)).toBe(expected));});

describe("Trattorian exact official postal map anchor",()=>{
 const map={href:"https://www.google.com/maps/search/?api=1&query=Norr+M%C3%A4larstrand%2C+kajplats+464%2C+112+20+Stockholm",text:"Norr Mälarstrand, kajplats 464 112 20 Stockholm"};
 const flat="contactrestaurang trattoriannorr mälarstrand, kajplats 464 112 20 stockholmreservations 08-684 238 70reservation@trattorian.seopening hours";
 const contact=[{href:"tel:+46868423870",text:"08-684 238 70"},{href:"mailto:reservation@trattorian.se",text:"reservation@trattorian.se"}];
 it("accepts the exact observed anchor and separate PDF contact",()=>{
  expect(trattorianAddressAnchor([map])).toBe(true);
  expect(trattorianIdentity(food,flat,true,[map,...contact])).toBe("matching-pdf-contact-and-official-address-link");
  expect(trattorianIdentity(food,flat,true,contact)).toBeNull();
 });
 it("rejects wrong map targets, duplicate addresses and altered query",()=>{
  for(const anchor of [
   {...map,text:map.text.replace("464","465")},
   {...map,href:map.href.replace("464","465")},
   {...map,href:map.href.replace("www.google.com","example.com")},
   {...map,href:map.href.replace("https:","http:")},
   {...map,href:map.href+"&query=other"},
   {...map,href:map.href+"&other=1"},
   {...map,href:map.href+"#other"},
   {...map,href:"not a url"}
  ])expect(trattorianAddressAnchor([anchor])).toBe(false);
  expect(trattorianAddressAnchor([map,map])).toBe(false);
  expect(trattorianIdentity(food,flat,false,[map,...contact])).toBeNull();
  expect(trattorianIdentity(["kajplats 465",...food],flat,true,[map,...contact])).toBeNull();
  expect(trattorianIdentity(["reservation@trattorian.se"],flat,true,[map,...contact])).toBeNull();
 });
});

describe("Trattorian joined berth and postcode from run 48580010349",()=>{
 const map={href:"https://www.google.com/maps/search/?api=1&query=Norr+M%C3%A4larstrand%2C+kajplats+464%2C+112+20+Stockholm",text:"Norr Mälarstrand, kajplats 464112 20 Stockholm"};
 const flat="contactrestaurang trattoriannorr mälarstrand, kajplats 464112 20 stockholmreservations 08-684 238 70reservation@trattorian.seopening hours";
 const contact=[{href:"tel:+46868423870",text:"08-684 238 70"},{href:"mailto:reservation@trattorian.se",text:"reservation@trattorian.se"}];
 it("allows only the exact observed joined text with separate canonical map query",()=>{
  expect(trattorianAddressAnchor([map])).toBe(true);
  expect(trattorianIdentity(food,flat,true,[map,...contact])).toBe("matching-pdf-contact-and-official-address-link");
  expect(trattorianIdentity(food,flat,true,contact)).toBeNull();
 });
 it("rejects altered berth, postcode, joined query and conflicting anchors",()=>{
  for(const bad of [
   {...map,text:map.text.replace("464112","465112")},
   {...map,text:map.text.replace("464112","464111")},
   {...map,text:map.text.replace("112 20","112 21")},
   {...map,href:map.href.replace("464%2C+112","464112")},
   {...map,href:map.href.replace("464","465")}
  ])expect(trattorianAddressAnchor([bad])).toBe(false);
  expect(trattorianAddressAnchor([map,{...map,text:map.text.replace("464112","464 112")}])).toBe(false);
  expect(trattorianIdentity(["Kajplats 465",...food],flat,true,[map,...contact])).toBeNull();
 });
});
