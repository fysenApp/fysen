import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, URL } from "node:url";
import test from "node:test";

const web = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const read = (name) => readFileSync(path.join(web, name), "utf8");
const css = read("styles/pure-black.css");
const layout = read("app/layout.tsx");
const manifest = JSON.parse(read("public/manifest.webmanifest"));
test("black theme is the final global stylesheet with matching browser and PWA colors", () => {
  const imports = [...layout.matchAll(/import "\.\.\/styles\/([^"]+\.css)";/gu)];
  assert.equal(imports.at(-1)[1], "pure-black.css");
  assert.match(layout, /themeColor: "#000000"/u);
  assert.equal(manifest.theme_color, "#000000");
  assert.equal(manifest.background_color, "#000000");
  assert.match(css, /--color-bg:\s*#000000;/u);
  assert.match(css, /--color-header:\s*#000000;/u);
  assert.match(css, /--color-ink:\s*#ffffff;/u);
  assert.doesNotMatch(css, /--color-brand:/u, "preserve existing green brand");
});
test("food categories remain black during interaction with transparent image wrappers", () => {
  const uncommented = css.replace(/\/\*[\s\S]*?\*\//gu, "");
  const rules = [...uncommented.matchAll(/([^{}]+)\{([^{}]*)\}/gu)];
  for (const selector of [".cuisineExplorer .cuisineBrowseDisclosure",".cuisineBrowseChoice",
    ".cuisineBrowseChoice:hover",".cuisineExplorer .dishPhotos",".dishPhotos .dishPhotoCard"]) {
    const matching = rules.filter(([, names])=>names.split(",").some((name)=>name.trim()===selector));
    assert.ok(matching.some(([, , body])=>/background:\s*#000000;/u.test(body)),selector);
  }
  assert.match(css, /\.cuisineBrowseChoiceImage,\s*\.dishEditorialImage,\s*\.dishPhotosCover\s*\{[^}]*background-color:\s*transparent;/u);
  assert.match(css, /\.cuisineBrowseChoice:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--color-brand\)/u);
  assert.doesNotMatch(css, /mix-blend-mode|filter:/u);
});
