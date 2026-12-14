import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { NAV, navCurrent } from "../src/lib/studio-nav.ts";

const read = (path) => readFileSync(path, "utf8");

test("the menu is Index, Shop, Studio, Notes", () => {
  assert.deepEqual(NAV.map(({ href, label }) => [href, label]), [
    ["/", "Index"],
    ["/shop", "Shop"],
    ["/studio", "Studio"],
    ["/notes", "Notes"],
  ]);
});

test("the current menu item follows the page", () => {
  assert.equal(navCurrent("/", []), "page");
  assert.equal(navCurrent("/", ["works", "kota"]), "location");
  assert.equal(navCurrent("/shop", ["shop"]), "page");
  assert.equal(navCurrent("/shop", ["buy", "shuimo"]), "location");
  assert.equal(navCurrent("/studio", ["studio", "retell"]), "location");
  assert.equal(navCurrent("/studio", ["work", "kota"]), "location");
  assert.equal(navCurrent("/notes", ["notes"]), "page");
  assert.equal(navCurrent("/notes", ["shop"]), undefined);
});

test("the header and footer take their links from the menu", () => {
  assert.match(read("src/components/studio/StudioHeader.tsx"), /NAV\.map/);
  assert.match(read("src/components/studio/StudioFooter.tsx"), /NAV\.map/);
});

test("the control-room tokens are defined exactly once", () => {
  const css = read("src/app/studio/studio.css");
  for (const [name, value] of [
    ["--ground", "#090B0C"], ["--text", "#E9ECE8"], ["--soft", "#7C8682"], ["--hair", "rgba(233, 236, 232, .10)"],
  ]) {
    const declarations = css.match(new RegExp(`${name}:\\s*([^;]+);`, "g")) ?? [];
    assert.equal(declarations.length, 1, name);
    assert.equal(declarations[0].replace(/^[^:]+:\s*/, "").replace(/;$/, ""), value, name);
  }
});

test("the studio fonts are Inter Tight, Instrument Serif, JetBrains Mono and Noto Serif SC", () => {
  const layout = read("src/app/studio/layout.tsx");
  for (const font of ["Inter_Tight", "Instrument_Serif", "JetBrains_Mono"]) assert.match(layout, new RegExp(`\\b${font}\\(`), font);
  // The two-character title subset keeps the same face without embedding the entire CJK font manifest.
  const subset = "assets/fonts/noto-serif-sc/noto-serif-sc-500.woff2";
  assert.match(layout, /const Noto_Serif_SC = localFont\(/);
  assert.ok(layout.includes(subset) && layout.includes("Noto_Serif_SC.variable"));
  const font = readFileSync("src/" + subset);
  assert.equal(font.toString("ascii", 0, 4), "wOF2");
  assert.ok(font.length > 1000 && font.length < 12000);
  assert.match(read("src/assets/fonts/noto-serif-sc/OFL.txt"), /SIL Open Font License/);
  assert.doesNotMatch(layout, /\bArchivo\(|IBM_Plex_Mono\(/);
});
