import type {ReactNode} from "react";
import {homeCityHref} from "../lib/native-city";
export type NativeTab="search"|"matlyst"|"lexicon"|"map"|"min-mat";
const tabs:readonly {id:NativeTab;label:string;href:string;glyph:ReactNode}[]=[
  {id:"search",label:"Søk",href:"/",glyph:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>},
  {id:"matlyst",label:"Matlyst",href:"/matlyst",glyph:<><path d="M4 3v7a4 4 0 0 0 8 0V3M8 3v18M19 3c-3 3-3 7-3 10h4m0-10v18"/></>},
  {id:"lexicon",label:"Matleksikon",href:"/#matleksikon",glyph:<><path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15"/></>},
  {id:"map",label:"Kart",href:"/kart",glyph:<><path d="M12 22s7-6 7-13a7 7 0 0 0-14 0c0 7 7 13 7 13Z"/><circle cx="12" cy="9" r="2.5"/></>},
  {id:"min-mat",label:"Min mat",href:"/min-mat",glyph:<path d="m12 3 2.8 5.8 6.4 1-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-1Z"/>}
];
export function NativeBottomNav({active,city="Oslo"}:{active?:NativeTab|undefined;city?:string}){
  return <nav className="nativeBottomNav" aria-label="Appnavigasjon">
    {tabs.map(tab=><a key={tab.id} href={tab.id==="search"?homeCityHref(city):tab.href} aria-current={active===tab.id?"page":undefined}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{tab.glyph}</svg><span>{tab.label}</span>
    </a>)}
  </nav>;
}
