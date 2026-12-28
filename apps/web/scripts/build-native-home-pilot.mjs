import console from "node:console";
import assert from "node:assert/strict";
import { cp, mkdtemp, mkdir, readFile, readdir, rm, symlink, writeFile, rename } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath, URL } from "node:url";
import process from "node:process";

const web = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const root = path.resolve(web, "../..");
const output = path.join(root, "native-pilot", "www");
const approval = JSON.parse(await readFile(path.join(root,"native-pilot/store/approval.json"),"utf8"));
let privacyUrl = "";
if (approval.status === "approved") {
  const url = new URL(approval.privacyPolicyUrl);
  assert.equal(url.protocol,"https:");
  assert.ok(!url.username && !url.password && !url.hash);
  privacyUrl = url.href;
}
const stage = await mkdtemp(path.join(root, ".fysen-native-home-"));
try {
  for (const dir of ["components", "content", "lib", "styles", "public"]) {
    await cp(path.join(web, dir), path.join(stage, dir), { recursive: true });
  }
  await mkdir(path.join(stage,"node_modules"));
  for(const entry of await readdir(path.join(web,"node_modules"))){
    if(entry.startsWith("."))continue;
    await symlink(path.join(web,"node_modules",entry),path.join(stage,"node_modules",entry),"dir");
  }
  await symlink(path.join(root,"native-pilot/node_modules/@capacitor"),path.join(stage,"node_modules/@capacitor"),"dir");
  await cp(path.join(root,"native-pilot/platform-actions.ts"),path.join(stage,"lib/platform-actions.ts"));
  await mkdir(path.join(stage, "app"));
  const layout = await readFile(path.join(web, "app/layout.tsx"), "utf8");
  assert.match(layout, /<FysenPwaRegistration \/>/);
  await writeFile(path.join(stage, "app/layout.tsx"), layout
    .replace('import { FysenPwaRegistration } from "../components/fysen-pwa-registration";\n', "")
    .replace("<FysenPwaRegistration />", ""));
  await cp(path.join(web, "app/globals.css"), path.join(stage, "app/globals.css"));
  await writeFile(path.join(stage, "app/page.tsx"),
    'import { NativeHomePilot } from "../components/native-home-pilot";\nexport default function Page() { return <NativeHomePilot />; }\n');
  await writeFile(path.join(stage, "package.json"), JSON.stringify({ name: "fysen-native-home-staging", private: true, dependencies: JSON.parse(await readFile(path.join(web, "package.json"), "utf8")).dependencies }));
  const ts = JSON.parse(await readFile(path.join(web, "tsconfig.json"), "utf8"));
  ts.extends = path.join(root, "tsconfig.base.json");
  // The local export has one entry. Imports from shared components are still checked.
  ts.include = ["next-env.d.ts", "app/**/*.tsx", "app/**/*.ts", ".next/types/**/*.ts"];
  await writeFile(path.join(stage, "tsconfig.json"), JSON.stringify(ts));
  await writeFile(path.join(stage, "next.config.mjs"),
    'export default { output: "export", trailingSlash: true, images: { unoptimized: true }, reactStrictMode: true };\n');
  const result = spawnSync(process.execPath, [path.join(web, "node_modules/next/dist/bin/next"), "build", "--webpack"], {
    cwd: stage, stdio: "inherit", env: { ...process.env, NEXT_PUBLIC_FYSEN_BASE_PATH: "", NEXT_PUBLIC_FYSEN_API_BASE_URL: "", NEXT_PUBLIC_FYSEN_ENABLE_AHA_MIN_MAT: "false", NEXT_PUBLIC_DISABLE_FUNNEL_TRACKING: "1", NEXT_PUBLIC_FYSEN_NATIVE_PILOT: "1", NEXT_PUBLIC_FYSEN_PRIVACY_URL: privacyUrl, NEXT_PUBLIC_FYSEN_NATIVE_STORE_BUILD: process.env.FYSEN_NATIVE_STORE_BUILD === "1" ? "1" : "0", NEXT_TELEMETRY_DISABLED: "1" },
  });
  if (result.status !== 0) throw new Error("Local Next.js export failed");
  const out = path.join(stage, "out");
  const html = await readFile(path.join(out, "index.html"), "utf8");
  assert.match(html, /Hva har du lyst på\?/u);
  if(process.env.FYSEN_NATIVE_STORE_BUILD === "1") { assert.doesNotMatch(html, /Fysen QA/u); assert.match(html, /Fysen/u); } else assert.match(html, /Fysen QA/u);
  assert.match(html, /\/_next\/static\//u);
  await rm(output, { recursive: true, force: true });
  await rename(out, output);
  console.log("Exported local Next.js home to native-pilot/www.");
} finally {
  await rm(stage, { recursive: true, force: true });
}
