const WEB_ORIGIN = "https://fysen.vercel.app";
type Identity = { slug:string; name:string; address:string; city:string };
type Scene = { path:string; label:string; kind:"photo"|"illustration"; source:string; credit:string|null; photoDate:string|null; license:string|null; licenseLabel:string|null; treatment:string };
export type NativeProfile = {
  restaurant:Identity;
  logo:{path:string;background:string|null;source:string|null}|null;
  scenes:Scene[];
  facts:{cuisine:string|null;description:string|null;hours:{days:string;time:string}[];hoursNote:string|null;checkedAt:string;source:string;website:string|null}|null;
};
const object = (v:unknown):v is Record<string,unknown> => v!==null && typeof v==="object" && !Array.isArray(v);
const text = (v:unknown):v is string => typeof v==="string" && v.trim().length>0;
const optionalText = (v:unknown):boolean => v===null || typeof v==="string";
const https = (v:unknown):v is string => {
  if (!text(v)) return false;
  try {return new URL(v).protocol==="https:";} catch {return false;}
};
export function restaurantAssetUrl(path:unknown):string|null {
  return typeof path==="string" && /^\/restaurants\/[a-z0-9-]+\/[a-z0-9-]+\.(?:png|jpe?g|webp|svg)$/u.test(path) ? WEB_ORIGIN+path : null;
}
export function parseNativeProfile(value:unknown, identity:Identity):NativeProfile|null {
  if (!object(value) || !object(value.restaurant) || identity.city!=="Oslo" ||
      ["slug","name","address","city"].some(key=>value.restaurant && (value.restaurant as Record<string,unknown>)[key]!==identity[key as keyof Identity])) return null;
  const logo=value.logo;
  if (logo!==null && (!object(logo)||!restaurantAssetUrl(logo.path)||!optionalText(logo.background)||
      (logo.source!==null&&!https(logo.source)))) return null;
  if (!Array.isArray(value.scenes)||value.scenes.length>2 || value.scenes.some(s=>!object(s)||
      !restaurantAssetUrl(s.path)||!text(s.label)||!["photo","illustration"].includes(String(s.kind))||
      !https(s.source)||!optionalText(s.credit)||!optionalText(s.photoDate)||!optionalText(s.licenseLabel)||
      !text(s.treatment)||(s.license!==null&&!https(s.license)))) return null;
  const f=value.facts;
  if(f!==null && (!object(f)||!optionalText(f.cuisine)||!optionalText(f.description)||!optionalText(f.hoursNote)||
     !text(f.checkedAt)||!Number.isFinite(Date.parse(f.checkedAt))||!https(f.source)||
     (f.website!==null&&!https(f.website))||!Array.isArray(f.hours)||f.hours.some(h=>!object(h)||!text(h.days)||!text(h.time)))) return null;
  return value as unknown as NativeProfile;
}
export async function loadNativeProfile(identity:Identity,signal:AbortSignal):Promise<NativeProfile|null> {
  if(identity.city!=="Oslo")return null;
  const query=new URLSearchParams({city:identity.city,slug:identity.slug});
  const controller=new AbortController();
  const abort=()=>controller.abort();
  if(signal.aborted)abort();
  signal.addEventListener("abort",abort,{once:true});
  const timeout=setTimeout(abort,8000);
  try{
    const response=await fetch(WEB_ORIGIN+"/api/native/restaurant-profile?"+query.toString(),{signal:controller.signal,headers:{Accept:"application/json"}});
    if(!response.ok)return null;
    return parseNativeProfile(await response.json(),identity);
  }catch{return null;}
  finally{clearTimeout(timeout);signal.removeEventListener("abort",abort);}
}
