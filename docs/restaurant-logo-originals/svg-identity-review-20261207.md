# SVG identity and source review — 2026-12-07

Review only. This is a fresh static source-text inspection of three existing archive files on main after #1583, not a new visual inspection, XML-parser security proof, permission grant or production binding. The original source bytes remain untouched.

| Restaurant | Archive | Git blob | Source | Geometry | Static inspection |
|---|---|---|---|---|---|
| Alex Sushi | wave1-20261204/alex-sushi-1.svg.bin | dd44d4c4a4e4b934c82a6adc9c73f47365282dce | https://alexsushi.no/kontakt-oss#embedded-svg-0 | 58 × 53 viewBox | svg + 8 path elements; white fill |
| Punjab Tandoori | waves2-5-20261204/punjab-tandoori-2.svg.bin | 462e7766feb6c69d4071a61ce510ecac5ad4db20 | https://punjabtandoori.no/uploads/24/logos/logo_navbar.svg | 700 × 152.28 viewBox | svg, defs, style, g, 1 path; static cream fill |
| Punjab Tandoori | waves2-5-20261204/punjab-tandoori-3.svg.bin | bf49e1b44e972049a780a1ba5b0b106a72051c28 | https://punjabtandoori.no/uploads/24/logos/logo.svg | 800 × 428.83 viewBox | svg, defs, style, g, 1 path; static cream fill |

All three: no href/src, CSS url(), event attributes, script, image, foreignObject, DOCTYPE or ENTITY declarations found; no ampersands. Alex attributes: svg width/height/viewBox/fill/xmlns; path d/fill. Punjab attributes: svg id/xmlns/viewBox; g id; path class/d. Both Punjab style blocks contain only `.cls-1{fill:#ffd;fill-rule:evenodd;}`; both have a conventional UTF-8 XML declaration. Character lengths match the archived manifest byte counts for the inspected ASCII source text (5130, 41843, 42278); SHA-256 not recalculated here. The recorded Git blobs come from GitHub. This bounded lexical check is not a general SVG sanitizer.

## Proposed presentation
- Alex Sushi: compact white wordmark, dark backing; test card and marker independently.
- Punjab Tandoori: retain both variants. Wide navbar candidate for card; taller candidate for alternative card/marker review, not automatic marker approval. Cream on dark backing; do not crop lettering.
- Exact active profile identities: alex-sushi-oslo, Cort Adelers gate 2, 0254 Oslo; punjab-tandoori-gronland-oslo, Grønland 24, 0188 Oslo. The source manifests and current curated facts agree. Preserve Punjab's existing historical exterior photograph and metadata.
- These candidates may contribute two additional curated card bindings beyond the three overlapping #1533 candidates and the IndiSpice/Blanche pair, provided rights, renderer isolation and actual visibility are independently accepted. No count of live bindings is increased by this note.

## Bambus: branch identity verified, artwork remains on hold
Four official first-party branch pages confirm the existing curated identities:

| Slug | Address | Official page |
|---|---|---|
| bambus-byporten-oslo | Biskop Gunnerus gate 6, 0155 Oslo | https://www.bambussushi.no/restauranter/byporten-sushi/ |
| bambus-frogner-oslo | Niels Juels gate 29, 0257 Oslo | https://www.bambussushi.no/restauranter/frognerveien/ |
| bambus-lambertseter-oslo | Cecilie Thoresens vei 21, 1153 Oslo | https://www.bambussushi.no/restauranter/lambertseter-senter/ |
| bambus-storo-oslo | Vitaminveien 7, 0485 Oslo | https://www.bambussushi.no/restauranter/thon-senter-storo/ |

The linked ordering site https://bambussushi.munu.shop/places lists Byporten Sushi and Byporten Noodles separately and uses Jernbanetorget 6 for both; it lists Storo as Vitaminveien 7–9. Preserve existing exact first-party profile addresses; do not merge the two Byporten concepts or confuse Bambus with Bamboo. The previously collected SVG remains quarantined (image element and nonlocal href), as documented in #1583. No standalone safe raster source was established in this check. Do not download the same quarantined SVG again or reconstruct the logo from a menu screenshot.

## Release gate
Preserve the three originals. Require a strict offline XML/allowlist review, network-disabled isolated rendering and visual comparison at card and map sizes before preparing any display derivative. Confirm actual use basis and current exact runtime binding without replacing existing photographs. No live activation, new source download, public file, deployment or production change.

## Follow-up: two direct raster logo candidates — 2026-12-07

The earlier statement that no standalone Bambus raster was established is superseded by this source review. No binary has yet been archived.

| Brand | Publishing page | Direct asset | Visual assessment | Scope |
|---|---|---|---|---|
| Bambus Sushi | https://byporten.no/butikker/bambus-sushi/ | https://byporten.no/wp-content/uploads/Logo-kvadrat-1.jpg | Rendered 1000 × 1000 JPEG, complete red circular symbol and dark BAMBUS wordmark on white, generous original margins. | Byporten partner-published source; shared brand candidate for four already reviewed branches, conditional on final shared identity and use-basis approval. |
| Lai Zai | https://www.laizai.no/ | https://landing-data.orderaapp.com/laizai/logo-xxl.png | Official site links directly to black stacked LAI ZAI wordmark; light backing proposed, confirm alpha/dimensions from retrieved bytes. | lai-zai-viet-street-food-oslo, Thorvald Meyers gate 83A, 0552 Oslo; not former Miss Gin or unresolved Viet Food. |

Reject the Byporten sushi photograph as logo. The secondary directory's red-circle-only image at https://q24dzcrdyktluiem.public.blob.vercel-storage.com/logos/oslo/bambus-sushi.png is not a complete wordmark and lacks confirmed original provenance; do not import it as marker art. Preserve the original Bambus JPEG without cropping; a separate marker derivative requires independent small-size review. No need to re-fetch the quarantined SVG.

Ekebergrestauranten's official https://www.ekebergrestauranten.com/ confirms Kongsveien 15; the footer environmental certification logo is not the restaurant brand. Fiskeriet's official https://www.fiskeriet.net/youngstorget confirms Youngstorget 2B (catalogue 2, documented suffix variation); listed interior photos are not standalone logos. Both remain source-discovery targets, no logo claim.

Direct image previews inspected; actual binary download to the working environment failed for Bambus. Do not claim SHA-256, exact bytes, alpha or archived status until a bounded retrieval validates the response, records hash, decodes actual image format and dimensions, and preserves untouched bytes in the inert archive. No rights clearance inferred. No new workflow added, no public assets or runtime changes. Potential curated card coverage is 82/100 conditional on all previously identified 11 candidates plus Lai Zai; the last measured live resolver coverage remains 70/100.
