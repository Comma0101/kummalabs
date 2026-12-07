import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { entries, entryPath, getEntry, indexPrice, PLAN_TERMS, shopEntries } from "../src/lib/catalogue.ts";
import { getProduct } from "../src/lib/studio-products.ts";

test("catalogue order, numbers and colours are the approved ones", () => {
  assert.deepEqual(entries.map((e) => [e.number, e.slug, e.color]), [
    ["01", "kota", "#FFB13B"],
    ["02", "cockpit", "#55C7FF"],
    ["03", "game", "#FF4FA3"],
    ["04", "shuimo", "#7FD6B8"],
  ]);
});

test("every entry has a line, kind, year, caption and at least two specs", () => {
  for (const e of entries) {
    assert.ok(e.name && e.line && e.kind && e.caption && e.quote, e.slug);
    assert.ok(e.year >= 2025 && e.year <= 2027, e.slug);
    assert.ok(e.specs.length >= 2, e.slug);
    for (const [label, value] of e.specs) assert.ok(label && value, e.slug);
  }
});

test("entry paths live under /works and unknown slugs throw", () => {
  assert.equal(entryPath("kota"), "/works/kota");
  assert.equal(getEntry("game").name, "Game");
  assert.throws(() => getEntry("game-library"), /game-library/);
  assert.throws(() => getEntry("trading"), /trading/);
});

test("KOTA's plans carry the approved prices and are not yet available", () => {
  const kota = getEntry("kota");
  assert.equal(kota.status, "plans");
  assert.deepEqual(kota.plans.map((p) => [p.id, p.amount, p.from, p.available]), [
    ["answer", 129, false, false],
    ["order", 249, false, false],
    ["kitchen", 449, true, false],
  ]);
  assert.equal(kota.plans[0].features[0], "Answers the calls your staff miss, and after hours");
  assert.equal(kota.plans[1].features.at(-1), "Sends each order to your staff");
  assert.equal(
    PLAN_TERMS,
    "Flat monthly price per location. No setup fee: your first bill comes after your menu is tested on a real call. Month to month.",
  );
});

test("only Shuimo is on sale and it points at a real product", () => {
  assert.deepEqual(entries.filter((e) => e.status === "on-sale").map((e) => e.slug), ["shuimo"]);
  assert.equal(getProduct(getEntry("shuimo").productSlug).slug, "shuimo");
  for (const e of entries.filter((x) => x.status !== "plans")) assert.equal(e.plans, undefined, e.slug);
});

test("index prices", () => {
  assert.equal(indexPrice(getEntry("kota")), "From $129/mo");
  assert.equal(indexPrice(getEntry("cockpit")), "Preview");
  assert.equal(indexPrice(getEntry("game")), "Preview");
  assert.match(indexPrice(getEntry("shuimo")), /^\$19 · Buy$|^Sales are paused$/);
});

test("shop lists KOTA and Shuimo in catalogue order", () => {
  assert.deepEqual(shopEntries().map((e) => e.slug), ["kota", "shuimo"]);
});

test("no private names in the catalogue", () => {
  assert.doesNotMatch(readFileSync("src/lib/catalogue.ts", "utf8"), /\bYang\b|Serviio/i);
});

test("every entry has an exhibit page, and only catalogue entries do", () => {
  const page = readFileSync("src/app/studio/works/[slug]/page.tsx", "utf8");
  assert.match(page, /export function generateStaticParams/);
  assert.match(page, /export const dynamicParams = false/);
  assert.match(page, /entries\.map/);
});

test("KOTA's test calls: one in Mandarin and one in English, each starting with the caller", async () => {
  const { testCalls } = await import("../src/content/kota/test-order.ts");
  assert.deepEqual(testCalls.map((c) => c.language), ["中文", "English"]);
  for (const call of testCalls) {
    assert.ok(call.lines.length >= 4 && call.lines.length <= 6, call.language);
    call.lines.forEach((line, i) => assert.equal(line.who, i % 2 === 0 ? "caller" : "kota", `${call.language} line ${i}`));
    for (const { text } of call.lines) {
      assert.doesNotMatch(text, /\bYang\b|\+?\d[\d\s().-]{8,}\d/, "no private name or phone number");
      assert.equal(/[一-鿿]/.test(text), call.language === "中文", text);
    }
  }
});

test("Game and Cockpit are sold as whole desktops, not as one app", () => {
  assert.equal(getEntry("game").line, "A gaming desktop for Hyprland");
  assert.equal(getEntry("cockpit").line, "An instrument-panel desktop for Hyprland");
});

test("Cockpit's and Game's specs are the ones their lab checks exercise", () => {
  assert.deepEqual(getEntry("cockpit").specs, [
    ["Screens", "One bar on each of two screens"],
    ["Readings", "Processor load, memory, network"],
    ["Looks", "Ice · Mocha · Graphite"],
    ["Pop-ups", "Sound level and notifications"],
  ]);
  assert.deepEqual(getEntry("game").specs, [
    ["Bars", "A library dock and a readings rail"],
    ["Play mode", "Notifications wait, the screen stays awake"],
    ["Library", "Steam, Heroic, Lutris and Bottles"],
    ["Looks", "Night Circuit · Ultraviolet · Arctic"],
  ]);
});

test("each desktop names every part of its theme, its looks and what it needs", () => {
  const pictures = readFileSync("src/app/studio/works/pictures.ts", "utf8");
  const parts = {
    game: ["Bars", "Game library", "Play mode", "Game settings", "Quick controls", "Volume pop-up", "Lock screen", "Launcher", "Power menu"],
    cockpit: ["Bars", "Readings", "Now playing", "Notifications", "Volume pop-up", "Lock screen", "Power menu", "Key sheet", "Launcher"],
  };
  for (const [slug, names] of Object.entries(parts)) {
    const entry = getEntry(slug);
    assert.deepEqual(entry.parts.map((part) => part.name), names, slug);
    const looks = entry.specs.find(([label]) => label === "Looks")[1].split(" · ");
    assert.deepEqual(entry.looks.map((look) => look.name), looks, slug);
    const files = [...entry.parts.map((part) => part.picture).filter(Boolean), ...entry.looks.map((look) => look.picture)];
    for (const file of files) {
      assert.ok(existsSync(`src/assets/works/${file}`), file);
      assert.ok(pictures.includes(`@/assets/works/${file}`), `pictures.ts imports ${file}`);
    }
    for (const part of entry.parts) assert.match(part.text, /^[A-Z].{20,240}\.$/, `${slug} ${part.name}`);
    assert.deepEqual(entry.needs.map(([label]) => label), ["Hyprland", "Screens", "Status"], slug);
  }
  assert.deepEqual(getEntry("game").needs.find(([label]) => label === "Screens"), ["Screens", "One, two or three"]);
});
