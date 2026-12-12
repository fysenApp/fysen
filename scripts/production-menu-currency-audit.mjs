import { createDatabasePool } from "../packages/database/dist/index.js";
const pool=createDatabasePool({maxConnections:1});
let client;
try{
  client=await pool.connect();
  await client.query("BEGIN READ ONLY");
  await client.query("SET LOCAL statement_timeout = '30s'");
  const result=await client.query(`
    WITH latest AS (
      SELECT DISTINCT ON (r.id) r.slug,r.city,s.url,s.id AS source_id,
        m.id AS snapshot_id,m.fetched_at,m.extractor_version,
        CASE lower(r.city) WHEN 'oslo' THEN 'NOK' WHEN 'københavn' THEN 'DKK'
          WHEN 'copenhagen' THEN 'DKK' WHEN 'stockholm' THEN 'SEK'
          WHEN 'helsinki' THEN 'EUR' WHEN 'helsingfors' THEN 'EUR'
          WHEN 'reykjavík' THEN 'ISK' WHEN 'reykjavik' THEN 'ISK' END AS expected_currency
      FROM fysen.restaurants r JOIN fysen.menu_sources s ON s.restaurant_id=r.id
      JOIN fysen.menu_snapshots m ON m.menu_source_id=s.id
      WHERE r.active AND s.enabled AND s.last_checked_at IS NOT NULL
      ORDER BY r.id,m.fetched_at DESC,m.created_at DESC,m.id DESC
    )
    SELECT l.slug,l.city,l.expected_currency,i.currency AS actual_currency,
      l.fetched_at,l.extractor_version,count(*)::integer AS affected_items,
      l.url AS source_url
    FROM latest l JOIN fysen.menu_items i ON i.snapshot_id=l.snapshot_id
    WHERE l.expected_currency IS NOT NULL AND i.currency IS DISTINCT FROM l.expected_currency
    GROUP BY l.slug,l.city,l.expected_currency,i.currency,l.fetched_at,l.extractor_version,l.url
    ORDER BY l.city,l.slug,i.currency
  `);
  await client.query("ROLLBACK");
  const rows=result.rows.map(({source_url,...row})=>{
    // Do not publish credentials, paths or query tokens from upstream URLs.
    let sourceHost=null;try{const url=new URL(source_url);if(["https:","http:"].includes(url.protocol))sourceHost=url.hostname;}catch{/* invalid source */}
    return {...row,sourceHost};
  });
  console.log(JSON.stringify({status:rows.length?"mismatches-found":"no-mismatches",scope:"latest active Nordic restaurant snapshots; read-only",affectedRestaurants:new Set(rows.map(r=>r.slug)).size,affectedItems:rows.reduce((sum,r)=>sum+r.affected_items,0),rows},null,2));
}catch{
  console.error("Currency audit could not complete; database connection or query failed.");
  process.exitCode=1;
}finally{
  if(client){await client.query("ROLLBACK").catch(()=>{});client.release();}
  await pool.end();
}
