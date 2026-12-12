import { GET as getPublicRestaurantMenu } from "../../restaurants/menu/route";
import { nativeHomeHeaders } from "../../../../lib/native-home-origin";
export const dynamic="force-dynamic";
export async function GET(request:Request){
  const response=await getPublicRestaurantMenu(request);
  const headers=nativeHomeHeaders(request.headers.get("Origin"));
  headers.set("Content-Type","application/json");
  return new Response(response.body,{status:response.status,headers});
}
export function OPTIONS(request:Request){
  return new Response(null,{status:204,headers:nativeHomeHeaders(request.headers.get("Origin"))});
}
