import { nativeRestaurantProfile } from "../../../../lib/native-restaurant-profile";

export function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const slug = query.get("slug") ?? "";
  if (query.get("city") !== "Oslo" || !/^[a-z0-9][a-z0-9_-]{0,199}$/u.test(slug)) {
    return Response.json({error:"Invalid identity"},{status:400});
  }
  const profile = nativeRestaurantProfile(slug);
  if (!profile) return Response.json({error:"No matched profile"},{status:404});
  return Response.json(profile,{headers:{"Cache-Control":"public, max-age=300"}});
}
