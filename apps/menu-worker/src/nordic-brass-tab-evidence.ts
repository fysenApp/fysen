import {load} from "cheerio";
import {extractHtmlVisibleText} from "./html-extractor.js";
import {brassTabDiagnostic} from "./nordic-held-source-diagnostics.js";

// Only explicit DOM evidence is counted, never inferred browser visibility or row proof.
const hidden="[hidden],[aria-hidden='true'],.w-condition-invisible,template,script,style,noscript";
const hiddenStyle=(style:string)=>/(?:^|;)\s*(?:display\s*:\s*none|visibility\s*:\s*(?:hidden|collapse))\s*(?:!important\s*)?(?:;|$)/iu.test(style);
export function brassHtmlDiagnostic(html:string){
 const $=load(html);
 const clean=$("body").clone();
 clean.find(hidden).remove();
 clean.find("[style]").filter((_,e)=>hiddenStyle($(e).attr("style")??"")).remove();
 const controls=$("button,[role='tab']").toArray().filter(e=>$(e).closest(hidden).length===0&&!$(e).parents().addBack().toArray().some(p=>hiddenStyle($(p).attr("style")??""))).map(e=>{
  const id=$(e).attr("aria-controls")?.trim();
  const targets=id&&!/\s/u.test(id)?$("[id]").filter((_,node)=>$(node).attr("id")===id):$([]);
  const targetCount=targets.length;
  let visible="";
  if(targetCount===1&&targets.closest(hidden).length===0&&!targets.parents().addBack().toArray().some(p=>hiddenStyle($(p).attr("style")??""))){
   const panel=targets.clone();
   panel.find(hidden).remove();
   panel.find("[style]").filter((_,node)=>hiddenStyle($(node).attr("style")??"")).remove();
   visible=extractHtmlVisibleText($.html(panel));
  }
  return {label:$(e).text(),targetCount,visiblePriceTokens:(visible.match(/(?<![\d.,])(?:\d{1,3}(?:\.\d{3})+|\d{3,5})\s*(?:kr\b|ISK\b)/giu)??[]).length};
 });
 return brassTabDiagnostic(controls,extractHtmlVisibleText($.html(clean)));
}
