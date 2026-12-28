export function nativeExternalUrl(raw:string,localOrigin:string):string|null{
  try{
    const url=new URL(raw);
    if(url.origin===localOrigin||!["https:","http:"].includes(url.protocol)||url.username||url.password||!url.hostname)return null;
    if(["localhost","127.0.0.1","[::1]"].includes(url.hostname.toLowerCase())||url.hostname.endsWith(".local"))return null;
    return url.href;
  }catch{return null;}
}

// Only direct contact addresses, never dial commands, extra recipients or prefilled messages.
export function nativeContactUrl(raw:string):string|null {
  if(raw.length>320||/[\r\n\t]/u.test(raw))return null;
  if(raw.startsWith("tel:")){
    const number=raw.slice(4).replace(/[ ()\u00a0.-]/gu,"");
    return /^\+?[0-9]{3,15}$/u.test(number)? "tel:"+number:null;
  }
  if(raw.startsWith("mailto:")){
    const address=raw.slice(7);
    return /^[A-Za-z0-9_+.-]+@[A-Za-z0-9]+(?:[.-][A-Za-z0-9]+)*\.[A-Za-z]{2,63}$/u.test(address)? "mailto:"+address:null;
  }
  return null;
}
