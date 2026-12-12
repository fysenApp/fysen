export const MIN_MAT_WEB_URL="https://fysen.vercel.app/min-mat";
export type MinMatAvailability="paused"|"browser-pilot"|"unknown";
export function parseMinMatAvailability(value:unknown):MinMatAvailability{
  if(!value||typeof value!=="object"||!("mode" in value)||value.mode!=="browser-only"||!("pilotEnabled" in value)||typeof value.pilotEnabled!=="boolean")return "unknown";
  return value.pilotEnabled?"browser-pilot":"paused";
}
export async function getMinMatAvailability(signal:AbortSignal):Promise<MinMatAvailability>{
  const controller=new AbortController();
  const abort=()=>controller.abort();
  if(signal.aborted)abort();
  signal.addEventListener("abort",abort,{once:true});
  const timer=setTimeout(abort,8000);
  try{
    const response=await fetch("https://fysen.vercel.app/api/native/min-mat-status",{signal:controller.signal,headers:{Accept:"application/json"},credentials:"omit"});
    if(!response.ok)return "unknown";
    return parseMinMatAvailability(await response.json());
  }catch{return "unknown";}
  finally{clearTimeout(timer);signal.removeEventListener("abort",abort);}
}
