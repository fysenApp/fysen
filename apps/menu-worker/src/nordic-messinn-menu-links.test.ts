import {describe,it,expect} from "vitest";
import {messinnReviewedMenuLink,messinnMenuLinkStatus,messinnHeldLinkEvidence,messinnKnownConflictSources,messinnThirdDiagnosticSource} from "./nordic-messinn-menu-links.js";
const en="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrcbbci2UF6MEp_messinnMENUen.pdf";
const is="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/Z_2vZuvxEdbNPCjS_messinnmat.pdf";
describe("Messinn exact reviewed English PDF",()=>{
 it("accepts only the sole reviewed English link and holds conflicting localization",()=>{
  expect(messinnReviewedMenuLink(new Set([en]),en,true)).toBe(true);
  expect(messinnReviewedMenuLink(new Set([en,is]),en,true)).toBe(false);
  expect(messinnMenuLinkStatus(new Set([en,is]),en,true)).toBe("competing-localized-menu-held");
  expect(messinnMenuLinkStatus(new Set([en]),en,true)).toBe("single-reviewed-source");
  expect(messinnMenuLinkStatus(new Set([en,"https://example.com/menu.pdf"]),en,true)).toBe("unknown-alternate-menu-held");
  expect(messinnMenuLinkStatus(new Set([en,is]),en,false)).toBe("identity-unverified");
 });
 it("rejects different identity, unknown alternate links and wrong address",()=>{
  for(const [links,source,address] of [
   [[is],en,true],[[en,is],is,true],[[en,"https://example.com/menu.pdf"],en,true],
   [[en,is,"https://example.com/menu.pdf"],en,true],[[en,is],en,false],
   [[en+"?other=1"],en,true],[[],en,true]
  ] as const)expect(messinnReviewedMenuLink(new Set(links),source,address)).toBe(false);
 });
});

describe("Messinn structured held menu links",()=>{
 it("retains competing localization without granting reader proof",()=>{
  expect(messinnHeldLinkEvidence(new Set([en,is]),en,true)).toMatchObject({status:"competing-localized-menu-held",diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0,addressMatches:true,exactReviewedLinkPresent:true,menuLinkCount:2,lineCount:2,menuLinks:[en,is],expected:en,truncated:false});
 });
 it("strips query and fragment and suppresses non-web URLs",()=>{
  const r=messinnHeldLinkEvidence(new Set([en,"https://example.com/menu.pdf?private=x#page=1","javascript:alert(1)"]),en,true);
  expect(r.menuLinks).toEqual([en,"https://example.com/menu.pdf",null]);
  expect(r.status).toBe("unknown-alternate-menu-held");
 });
 it("cannot present a single verified source as a conflict",()=>expect(()=>messinnHeldLinkEvidence(new Set([en]),en,true)).toThrow());
 it("marks wrong venue identity as held",()=>expect(messinnHeldLinkEvidence(new Set([en,is]),en,false)).toMatchObject({status:"identity-unverified",addressMatches:false,readerVerifiedAdded:0}));
 it("bounds links and preserves full count",()=>{
  const r=messinnHeldLinkEvidence(new Set([en,...Array.from({length:12},(_,i)=>"https://example.com/"+i)]),en,true);
  expect(r).toMatchObject({menuLinkCount:13,truncated:true});
  expect(r.menuLinks).toHaveLength(10);
 });
});

describe("Messinn exact diagnostic PDF collection scope",()=>{
 it("returns only the two documented localized sources in deterministic order",()=>{
  expect(messinnKnownConflictSources(new Set([is,en]),en,true)).toEqual([en,is]);
 });
 it("does not fetch unknown or additional sources, wrong venue or altered reviewed URL",()=>{
  for(const [links,source,address] of [[[en],en,true],[[is],en,true],[[en,is],en,false],[[en,is],is,true],[[en,is,"https://example.org/menu.pdf"],en,true],[[en,is+"?v=2"],en,true]] as const){
   expect(messinnKnownConflictSources(new Set(links),source,address)).toEqual([]);
  }
 });
});

describe("Messinn three linked menu documents",()=>{
 const primary="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrkbbci2UF6ME0_messinnMENUis.pdf";
 it("collects only the reviewed Icelandic primary if both locale link sets and identities match",()=>{
  expect(messinnThirdDiagnosticSource(new Set([en,is]),new Set([primary,is]),en,true,true)).toBe(primary);
 });
 it("refuses changed link sets, unknown URL or wrong address",()=>{
  for(const [english,icelandic,ea,ia] of [[[en],[primary,is],true,true],[[en,is],[primary],true,true],[[en,is],[primary,is,"https://example.org/menu.pdf"],true,true],[[en,is],[primary,is],true,false],[[en,is],[primary,is],false,true],[[en,is],[primary+"?x=1",is],true,true]] as const)
   expect(messinnThirdDiagnosticSource(new Set(english),new Set(icelandic),en,ea,ia)).toBeNull();
 });
});
