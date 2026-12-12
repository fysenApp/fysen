import { nativeRestaurantMap } from "../../../../lib/native-restaurant-map";

export function GET(request:Request) {
  if(new URL(request.url).searchParams.get("city")!=="Oslo")return Response.json({error:"Map not available for this city"},{status:404});
  return Response.json(nativeRestaurantMap(),{headers:{"Cache-Control":"public, max-age=300"}});
}
