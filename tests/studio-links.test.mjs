import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? files(full) : /\.(tsx?|mdx?)$/.test(name) ? [full] : [];
  });
}

test("no studio page links to an address the redesign retired", () => {
  const retired = /(href|url|canonical)[=:]\s*\{?\s*["'`](\/products|\/services|\/agencies|\/#brief)\b/;
  for (const file of [...files("src/app/studio"), ...files("src/components/studio"), "src/app/sitemap.ts"]) {
    assert.doesNotMatch(readFileSync(file, "utf8"), retired, file);
  }
});

test("custom work lives at /studio with the agencies note and the project brief", () => {
  const page = "src/app/studio/studio/page.tsx";
  assert.ok(existsSync(page));
  const source = readFileSync(page, "utf8");
  assert.match(source, /id="agencies"/);
  assert.match(source, /id="brief"/);
  assert.match(source, /<BriefForm\s*\/>/);
  for (const sub of ["retell", "agent-audit", "document-extraction", "integration"]) {
    assert.ok(existsSync(`src/app/studio/studio/${sub}/page.tsx`), sub);
  }
  assert.ok(!existsSync("src/app/studio/services"));
  assert.ok(!existsSync("src/app/studio/agencies"));
});

test("no studio page links to a work the catalogue does not hold", () => {
  for (const file of [...files("src/app/studio"), ...files("src/components/studio")]) {
    assert.doesNotMatch(readFileSync(file, "utf8"), /productPath\("(gaming|trading)"\)|\/works\/(gaming|trading|game-library)\b/, file);
  }
});

test("the sitemap lists the catalogue, the shop, the studio pages and setup, and nothing retired", () => {
  const sitemap = readFileSync("src/app/sitemap.ts", "utf8");
  assert.doesNotMatch(sitemap, /\/(products|services|agencies)\b/);
  for (const piece of ["/shop`", "entries", "entryPath(", "/studio`", "/studio/retell`", "/setup`", "/orders`", "/notes`"]) {
    assert.ok(sitemap.includes(piece), piece);
  }
});
