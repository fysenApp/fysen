import test from "node:test";
import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { foodKnowledgeDishIds } from "../content/food-knowledge/manifest.ts";
import { additionalDishes } from "../content/food-knowledge/articles/additional-dishes.ts";
import { previewLocales } from "../lib/locale-messages.ts";

const numbers = (s) => s.match(/[0-9]+|[½¼¾]/gu) ?? [];
const nonempty = (s) => typeof s === "string" && s.trim().length > 0;

test("review-only Faroese articles preserve the canonical recipe and report draft coverage", async (t) => {
  const folder = new URL("../content/food-knowledge/translations/", import.meta.url);
  const files = (await readdir(folder)).filter((name) => /^faroese-review-\d+\.ts$/u.test(name));
  assert.ok(files.length > 0);
  const originals = new Map(additionalDishes.map((article) => [article.dishId, article]));
  const ids = new Set();
  for (const file of files) {
    const number = file.match(/\d+/u)[0];
    const module = await import(new URL(file, folder).href);
    const drafts = module["faroeseArticleReview" + number];
    assert.ok(drafts);
    for (const [id, draft] of Object.entries(drafts)) {
      assert.ok(foodKnowledgeDishIds.includes(id), id);
      assert.ok(!ids.has(id), "Duplicate draft: " + id);
      ids.add(id);
      const original = originals.get(id) ?? (await import("../content/food-knowledge/articles/" + id + ".ts")).article;
      assert.ok(nonempty(draft.summary), id);
      for (const field of ["overview", "history", "flavor", "technique"]) {
        assert.ok(nonempty(draft.body[field]), id + ": " + field);
        assert.deepEqual(numbers(draft.body[field]), numbers(original[field]), id + ": " + field);
      }
      for (const field of ["essentials", "variants", "serving", "commonMistakes"]) {
        assert.equal(draft.body[field].length, original[field].length, id + ": " + field);
        assert.ok(draft.body[field].every(nonempty));
      }
      const recipe = draft.body.recipe;
      for (const field of ["label", "yield", "time"]) {
        assert.ok(nonempty(recipe[field]));
        assert.deepEqual(numbers(recipe[field]), numbers(original.recipe[field]), id + ": " + field);
      }
      for (const field of ["ingredients", "steps"]) {
        assert.equal(recipe[field].length, original.recipe[field].length, id + ": " + field);
        assert.ok(recipe[field].every(nonempty));
        recipe[field].forEach((item, index) => assert.deepEqual(numbers(item), numbers(original.recipe[field][index]), id + ": " + field));
      }
    }
  }
  assert.ok(!previewLocales.includes("fo"), "Unreviewed drafts must not activate Faroese");
  t.diagnostic(JSON.stringify({ locale: "fo", reviewOnly: true, draftArticles: ids.size, catalog: foodKnowledgeDishIds.length, selectable: false }));
});
