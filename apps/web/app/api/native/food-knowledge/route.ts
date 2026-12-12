import { nativeFoodIndex, nativeFoodArticle } from "../../../../lib/native-food-knowledge";

export function GET(request:Request) {
  const id=new URL(request.url).searchParams.get("id");
  if(id!==null&&!/^[a-z0-9][a-z0-9-]{0,119}$/u.test(id))return Response.json({error:"Invalid dish ID"},{status:400});
  const result=id===null?nativeFoodIndex():nativeFoodArticle(id);
  if(!result)return Response.json({error:"Unknown dish"},{status:404});
  return Response.json(result,{headers:{"Cache-Control":"public, max-age=300"}});
}
