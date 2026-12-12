import type {NativeTab} from "../components/native-bottom-nav";
export function homeTab(hash:string):NativeTab{
  if(hash==="#matlyst")return "matlyst";
  if(hash==="#matleksikon"||hash.startsWith("#learn-"))return "lexicon";
  return "search";
}
export function backTarget(state:unknown,hasOverlay:boolean,atHome:boolean):"overlay"|"history"|"home"|"none"{
  if(hasOverlay)return "overlay";
  if(state&&typeof state==="object"&&"fysenPilotDepth" in state&&typeof state.fysenPilotDepth==="number"&&state.fysenPilotDepth>0)return "history";
  return atHome?"none":"home";
}
export function nextPilotState(state:unknown):{fysenPilotDepth:number}{
  const depth=state&&typeof state==="object"&&"fysenPilotDepth" in state&&typeof state.fysenPilotDepth==="number"?state.fysenPilotDepth:0;
  return {fysenPilotDepth:Math.max(0,depth)+1};
}
