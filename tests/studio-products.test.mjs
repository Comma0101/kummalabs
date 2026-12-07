import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { buying, getProduct, productPath, products } from "../src/lib/studio-products.ts";
import { LIMITS, LOOKS, PAINTINGS, PARTS, RECORDED, RELEASE, TESTED_ON } from "../src/lib/studio-shuimo.ts";

const read = (path) => readFileSync(path, "utf8");
// Shuimo's statements live in its exhibit sections, under the catalogue's exhibit page.
const shuimoSections = "src/components/studio/exhibit/ShuimoSections.tsx";

test("every product has a unique slug, a checked date, a stage, and a catalogue address", () => {
  assert.ok(products.length >= 1);
  assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
  for (const p of products) {
    assert.match(p.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.match(p.checked, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(p.name && p.kind && p.summary && p.stage, p.slug);
    assert.equal(p.href, productPath(p.slug));
    assert.match(p.href, /^\/works\//);
  }
  assert.throws(() => getProduct("nope"));
});

test("a product that is not on sale offers no price and no checkout", () => {
  const offer = buying({ ...getProduct("shuimo"), sale: null });
  assert.deepEqual(offer, { onSale: false, label: getProduct("shuimo").stage });
});

const exampleSale = {
  amount: 1.5,
  currency: "USD",
  merchant: "Example store",
  checkoutUrl: "https://store.example/l/x",
  recoveryUrl: "https://store.example/receipts",
  refundDays: 14,
  licence: "Use it on your own machines.",
};

test("an approved offer uses the same amount, currency and terms for people and machines", () => {
  const offer = buying({ ...getProduct("shuimo"), sale: exampleSale });
  assert.deepEqual(offer, {
    onSale: true, method: "hosted", price: new Intl.NumberFormat("en-US", {style: "currency", currency: "USD", currencyDisplay: "code"}).format(1.5),
    amount: 1.5, currency: "USD", merchant: "Example store", href: exampleSale.checkoutUrl,
    recoveryUrl: exampleSale.recoveryUrl, refundDays: 14, licence: exampleSale.licence, ready: true,
  });
});

test("a paused or incomplete sale leaves the page accessible without checkout or tester invitation", () => {
  for (const invalid of [
    { paused: true }, { amount: 0 }, { amount: 1.501 }, { amount: Infinity }, { currency: "XYZ" },
    { merchant: " " }, { licence: "" }, { refundDays: undefined }, { refundDays: -1 },
    { checkoutUrl: "http://store.example/x" }, { checkoutUrl: "/buy" }, { checkoutUrl: "" },
    { recoveryUrl: "" }, { recoveryUrl: "http://store.example/receipts" },
  ]) {
    assert.deepEqual(buying({ ...getProduct("shuimo"), sale: { ...exampleSale, ...invalid } }),
      { onSale: false, paused: true, label: "Sales are paused" });
  }
});

// The sale registry holds what can be bought; the catalogue (catalogue.ts) holds everything shown.
test("the sale registry holds the three themes on the same terms", () => {
  assert.deepEqual(products.map((p) => p.slug), ["cockpit", "game", "shuimo"]);
  for (const p of products) {
    assert.equal(p.sale.amount, 19, p.slug);
    assert.equal(p.sale.currency, "USD", p.slug);
    assert.equal(p.sale.refundDays, 30, p.slug);
    assert.equal(p.sale.merchant, "Stripe", p.slug);
    assert.equal(p.sale.licence, getProduct("shuimo").sale.licence, p.slug);
    assert.ok(p.delivers, p.slug);
  }
  assert.equal(getProduct("shuimo").ready, true);
  assert.equal(getProduct("shuimo").sale.requestRelease, RELEASE.version);
  for (const slug of ["cockpit", "game"]) {
    const p = getProduct(slug);
    assert.equal(p.ready, false, slug);
    assert.equal(p.sale.checkoutUrl, "", `${slug} cannot be paid for before its release exists`);
    assert.equal(p.sale.requestRelease, "first release (in testing)", slug);
  }
  assert.ok(existsSync("src/app/studio/setup/page.tsx"));
  assert.ok(!existsSync("src/app/studio/products"), "the old products pages are gone");
});

test("a theme in testing takes requests but says it is not ready", () => {
  const offer = buying(getProduct("cockpit"));
  assert.equal(offer.onSale, true);
  assert.equal(offer.method, "request");
  assert.equal(offer.ready, false);
  assert.equal(offer.href, "/buy/cockpit");
});

test("no page writes a product price by hand", () => {
  for (const path of [
    shuimoSections, "src/components/studio/exhibit/ThemeSections.tsx", "src/app/studio/works/[slug]/page.tsx",
    "src/app/studio/buy/[slug]/page.tsx", "src/app/studio/shop/page.tsx", "src/app/studio/page.tsx", "src/lib/studio-shuimo.ts",
  ]) {
    assert.doesNotMatch(read(path), /[$€£¥]\s?\d/, `${path} carries a price; prices come from the product's sale terms`);
  }
});

test("no studio page names a store the studio no longer sells through", () => {
  const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((d) => d.isDirectory() ? files(`${dir}/${d.name}`) : [`${dir}/${d.name}`]);
  for (const path of [...files("src/app/studio"), ...files("src/components/studio")].filter((f) => /\.tsx?$/.test(f))) {
    assert.doesNotMatch(read(path), /gumroad/i, path);
  }
});

test("Shuimo's looks, parts, paintings and limits are stated completely", () => {
  assert.deepEqual(LOOKS.map((l) => l.id), ["paper", "celadon", "night"]);
  for (const look of LOOKS) {
    for (const colour of [look.ground, look.panel, look.ink, look.accent]) assert.match(colour, /^#[0-9A-F]{6}$/);
    assert.ok(look.name && look.zh && look.says);
  }
  assert.equal(PARTS.length, 11, "the setup knows eleven parts");
  assert.equal(new Set(PARTS.map((p) => p.id)).size, 11);
  assert.equal(PAINTINGS.length, 8);
  assert.equal(new Set(PAINTINGS.map((p) => p.accession)).size, 8);
  for (const p of PAINTINGS) {
    assert.ok(p.title && p.original && p.painter && p.date, p.accession);
    assert.equal(p.url, `https://www.clevelandart.org/art/${p.accession}`);
  }
  assert.ok(LIMITS.length >= 5);
  assert.ok(TESTED_ON.some(([name, version]) => name === "Hyprland" && version === "0.57.2"));
  assert.match(RELEASE.version, /^\d+\.\d+\.\d+(-rc\d+)?$/);
  assert.ok(Number.isInteger(RELEASE.tests) && RELEASE.tests > 0);
});

// The page shows excerpts of one real run. Each excerpt must be in the recording, line for line and in
// order; a line that is only "…" marks lines left out. Nothing may be reworded.
test("the recorded setup on the Shuimo page matches the recording", () => {
  const record = read("src/content/shuimo/setup-record.txt").split("\n");
  let checked = 0;
  for (const [name, excerpt] of Object.entries(RECORDED)) {
    let at = 0;
    let gapAllowed = true;
    for (const line of excerpt.split("\n")) {
      if (line === "…") {
        gapAllowed = true;
        continue;
      }
      const found = record.indexOf(line, at);
      assert.notEqual(found, -1, `${name}: not in the recording (in order): ${line}`);
      if (!gapAllowed) assert.equal(found, at, `${name}: lines of the recording were left out before: ${line}`);
      at = found + 1;
      gapAllowed = false;
      checked++;
    }
  }
  assert.ok(checked >= 30, `expected to check the excerpts, checked ${checked} lines`);
  assert.ok(RECORDED.ask.includes("Install? [y/N]"));
  assert.ok(RECORDED.undo.startsWith("$ python3 install.py uninstall"));
});

test("the recording names no real person or machine", () => {
  const record = read("src/content/shuimo/setup-record.txt");
  assert.doesNotMatch(record, /\/home\/(?!lin\/)/, "a home folder other than the test buyer's");
  assert.doesNotMatch(record, /theme-lab|@/);
});

test("the Shuimo page shows the recording through its excerpts, not through text typed into the page", () => {
  const page = read(shuimoSections);
  for (const name of Object.keys(RECORDED)) assert.match(page, new RegExp(`RECORDED\\.${name}\\b`), name);
  assert.doesNotMatch(page, /\/home\/lin/, "recorded output typed into the page would go unchecked");
});
