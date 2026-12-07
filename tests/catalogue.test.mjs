import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { catalogueGroups, entries, entryPath, getEntry, indexPrice, PLAN_TERMS, shopEntries, statusLabel, themeEntries } from "../src/lib/catalogue.ts";
import { getProduct } from "../src/lib/studio-products.ts";
import { RELEASE } from "../src/lib/studio-shuimo.ts";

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

test("the three themes are on sale, each through its own product", () => {
  assert.deepEqual(entries.filter((e) => e.status === "on-sale").map((e) => e.slug), ["cockpit", "game", "shuimo"]);
  for (const e of themeEntries()) assert.equal(getProduct(e.productSlug).slug, e.slug);
  for (const e of entries.filter((x) => x.status !== "plans")) assert.equal(e.plans, undefined, e.slug);
});

test("index prices", () => {
  assert.equal(indexPrice(getEntry("kota")), "From $129/mo");
  assert.equal(indexPrice(getEntry("cockpit")), "$19 · In testing");
  assert.equal(indexPrice(getEntry("game")), "$19 · In testing");
  assert.match(indexPrice(getEntry("shuimo")), /^\$19 · Buy$|^Sales are paused$/);
});

test("a theme still in testing says so where Shuimo says it is on sale", () => {
  assert.equal(statusLabel(getEntry("kota")), "● Plans");
  assert.equal(statusLabel(getEntry("cockpit")), "◐ In testing");
  assert.equal(statusLabel(getEntry("game")), "◐ In testing");
  assert.equal(statusLabel(getEntry("shuimo")), "● On sale");
});

test("shop lists every work in catalogue order", () => {
  assert.deepEqual(shopEntries().map((e) => e.slug), ["kota", "cockpit", "game", "shuimo"]);
});

test("the index groups the voice line apart from the three Hyprland themes", () => {
  const groups = catalogueGroups(entries);
  assert.deepEqual(groups.map((g) => [g.title, g.entries.map((e) => e.slug)]), [
    ["Voice line", ["kota"]],
    ["Hyprland themes", ["cockpit", "game", "shuimo"]],
  ]);
  for (const g of groups) assert.ok(g.id && g.note, g.title);
  assert.doesNotMatch(groups.map((g) => g.note).join(" "), /[$€£¥]\s?\d/, "the rows carry the prices");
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

test("Cockpit, Game and Shuimo are sold alike: themes for Hyprland at one price", () => {
  const themes = themeEntries();
  assert.deepEqual(themes.map((e) => e.slug), ["cockpit", "game", "shuimo"]);
  assert.deepEqual(themes.map((e) => e.line), [
    "An instrument-panel theme for Hyprland",
    "A gaming theme for Hyprland",
    "A writing theme for Hyprland",
  ]);
  for (const e of themes) {
    assert.equal(e.kind, "Theme for Hyprland", e.slug);
    const product = getProduct(e.productSlug);
    assert.equal(product.kind, e.line, e.slug);
    assert.equal(product.sale.amount, 19, e.slug);
    assert.equal(product.sale.currency, "USD", e.slug);
    assert.equal(product.sale.refundDays, 30, e.slug);
  }
});

test("each theme's label card names two things it does, its looks and its release", () => {
  assert.deepEqual(getEntry("cockpit").specs, [
    ["Readings", "Processor load, memory, network"],
    ["Screens", "One bar on each of two screens"],
    ["Looks", "Ice · Mocha · Graphite"],
    ["Release", "In testing"],
  ]);
  assert.deepEqual(getEntry("game").specs, [
    ["Play mode", "Notifications wait, the screen stays awake"],
    ["Library", "Steam, Heroic, Lutris and Bottles"],
    ["Looks", "Night Circuit · Ultraviolet · Arctic"],
    ["Release", "In testing"],
  ]);
  assert.deepEqual(getEntry("shuimo").specs, [
    ["Drafts", "Pin one, return to it tomorrow"],
    ["Restore", "One command puts your setup back"],
    ["Looks", "Rice Paper · Celadon · Night Ink"],
    ["Release", RELEASE.version],
  ]);
});

test("each theme names every part, its looks and what it needs", () => {
  const pictures = readFileSync("src/app/studio/works/pictures.ts", "utf8");
  const parts = {
    cockpit: ["Bars", "Readings", "Now playing", "Notifications", "Volume pop-up", "Lock screen", "Power menu", "Key sheet", "Launcher"],
    game: ["Bars", "Game library", "Play mode", "Game settings", "Quick controls", "Volume pop-up", "Lock screen", "Launcher", "Power menu"],
    shuimo: ["Writing desk", "Bar", "Launcher", "Notifications", "Lock screen", "Power menu", "Window look", "Key sheet", "Light and dark", "Terminal colours", "Input popup", "Wallpapers"],
  };
  for (const [slug, names] of Object.entries(parts)) {
    const entry = getEntry(slug);
    assert.deepEqual(entry.parts.map((part) => part.name), names, slug);
    const looks = entry.specs.find(([label]) => label === "Looks")[1].split(" · ");
    assert.deepEqual(entry.looks.map((look) => look.name), looks, slug);
    const files = [...entry.parts.map((part) => part.picture).filter(Boolean), ...entry.looks.map((look) => look.picture)];
    for (const file of files) {
      assert.ok(existsSync(`src/assets/${file}`), file);
      assert.ok(pictures.includes(`@/assets/${file}`), `pictures.ts imports ${file}`);
    }
    for (const part of entry.parts) assert.match(part.text, /^[A-Z].{20,240}\.$/, `${slug} ${part.name}`);
    assert.deepEqual(entry.needs.map(([label]) => label), ["Hyprland", "Screens", "Status"], slug);
  }
  assert.deepEqual(getEntry("game").needs.find(([label]) => label === "Screens"), ["Screens", "One, two or three"]);
});

test("Cockpit's readings and Game's play mode are spelled out from the lab's research", () => {
  const readings = getEntry("cockpit").feature;
  assert.deepEqual(readings.table.head, ["Reading", "Quiet", "Caution", "Warning"]);
  assert.deepEqual(readings.table.rows, [
    ["CPU", "Below 70 °C", "From 70 °C", "From 85 °C"],
    ["GPU", "Below 70 °C", "From 70 °C", "From 80 °C"],
    ["LIQ", "Below 42 °C", "From 42 °C", "From 50 °C"],
    ["FAN", "600 rpm and up", "Below 600 rpm", "Below 300 rpm"],
    ["RAM", "Below 60 %", "From 60 %", "From 95 %"],
    ["SSD", "More than 10 °C below its limit", "Within 10 °C of its limit", "At its limit"],
  ]);
  const play = getEntry("game").feature;
  assert.deepEqual(play.steps.map(([when]) => when), ["A game comes to the front", "While you play", "About two seconds after"]);
  assert.equal(play.picture, "works/game/play.webp");
  for (const e of themeEntries().filter((x) => x.feature)) {
    assert.ok(e.feature.kicker && e.feature.title && e.feature.italic && e.feature.lead, e.slug);
  }
});
