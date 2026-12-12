export function nativeExternalUrl(raw:string,localOrigin:string):string|null{
  try{
    const url=new URL(raw);
    if(url.origin===localOrigin||!["https:","http:"].includes(url.protocol)||url.username||url.password||!url.hostname)return null;
    if(["localhost","127.0.0.1","[::1]"].includes(url.hostname.toLowerCase())||url.hostname.endsWith(".local"))return null;
    return url.href;
  }catch{return null;}
}
