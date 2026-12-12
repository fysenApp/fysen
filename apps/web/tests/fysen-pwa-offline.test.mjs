import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";
import { URL } from "node:url";

const read = (path) => fs.readFileSync(new URL(path, import.meta.url), "utf8");
const worker = read("../public/fysen-sw.js");
const fallback = { kind: "offline-document" };
const network = { kind: "network-response" };

function harness({ offline = false, emptyCache = false } = {}) {
  const handlers = new Map();
  const added = [];
  const deleted = [];
  const fetched = [];
  const self = { location: { origin: "https://fysen.example" }, clients: { claim: async () => {} },
    addEventListener(name, callback) { handlers.set(name, callback); } };
  vm.runInNewContext(worker, {
    self, URL, Response: globalThis.Response,
    Request: class { constructor(url, options) { this.url = url; this.options = options; } },
    caches: {
      open: async () => ({ add: async (request) => added.push(request.url), match: async () => emptyCache ? undefined : fallback }),
      keys: async () => ["fysen-offline-shell-old", "fysen-offline-shell-v1", "unrelated"],
      delete: async (name) => deleted.push(name),
    },
    fetch: async (request) => { fetched.push(request); if (offline) throw Error("offline"); return network; },
  });
  return {
    added, deleted, fetched,
    lifecycle(name) { let pending; handlers.get(name)({ waitUntil(value) { pending = value; } }); return pending; },
    request(overrides = {}) {
      let pending;
      handlers.get("fetch")({ request: { method: "GET", mode: "navigate", url: "https://fysen.example/search?q=ramen", ...overrides },
        respondWith(value) { pending = value; } });
      return pending;
    },
  };
}

test("PWA precaches only the generic offline page and removes only old Fysen fallback caches", async () => {
  const h = harness();
  await h.lifecycle("install");
  await h.lifecycle("activate");
  assert.deepEqual(h.added, ["/fysen-offline.html"]);
  assert.deepEqual(h.deleted, ["fysen-offline-shell-old"]);
});
test("online navigation stays live and offline navigation falls back without stale prices", async () => {
  assert.equal(await harness().request(), network);
  assert.equal(await harness({ offline: true }).request(), fallback);
  const missing = await harness({ offline: true, emptyCache: true }).request();
  assert.equal(missing.status, 503);
  assert.match(read("../public/fysen-offline.html"), /Vi viser ikke gamle menytreff/);
});
test("API, POST, RSC and third party requests bypass the worker", () => {
  const h = harness();
  for (const input of [
    { url: "https://fysen.example/api/min-mat" },
    { method: "POST" },
    { mode: "cors" },
    { url: "https://other.example/" },
  ]) assert.equal(h.request(input), undefined);
  assert.equal(h.fetched.length, 0);
});
test("canonical Next.js layout registers only a root production worker", () => {
  const registration = read("../components/fysen-pwa-registration.tsx");
  assert.match(read("../app/layout.tsx"), /<FysenPwaRegistration\s*\/>/);
  assert.match(registration, /NODE_ENV !== "production"/);
  assert.match(registration, /withPublicBasePath\("\/"\) !== "\/"/);
  assert.match(registration, /\.github\.io/);
  assert.match(registration, /register\("\/fysen-sw\.js"/);
});
