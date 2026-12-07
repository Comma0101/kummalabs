import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { buying, desktopEditions, getProduct, productPath, products } from "../src/lib/studio-products.ts";
import { LIMITS, LOOKS, PAINTINGS, PARTS, RECORDED, RELEASE, TESTED_ON } from "../src/lib/studio-shuimo.ts";

const read = (path) => readFileSync(path, "utf8");
const pageOf = (slug) => `src/app/studio/products/${slug}/page.tsx`;

test("every product has a unique slug, a checked date, a stage, and a place of its own", () => {
  assert.ok(products.length >= 2);
  assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
  for (const p of products) {
    assert.match(p.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.match(p.checked, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(p.name && p.kind && p.summary && p.stage, p.slug);
    if (p.href.startsWith("/")) {
      assert.equal(p.href, productPath(p.slug));
      assert.ok(existsSync(pageOf(p.slug)), `missing page for ${p.slug}`);
    } else {
      assert.match(p.href, /^https:\/\/[a-z0-9.-]+\.kummalabs\.com$/, `${p.slug} lives on a site that is not ours`);
    }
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
    recoveryUrl: exampleSale.recoveryUrl, refundDays: 14, licence: exampleSale.licence,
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

// The launch decision covers Shuimo. The other editions retain their original preview terms.
test("the lineup exposes all three desktops, each with its own route and release stage", () => {
  assert.deepEqual(desktopEditions.map(({ slug, purpose, stage }) => [slug, purpose, stage]), [
    ["shuimo", "Writing", "Paid pilot"],
    ["gaming", "Gaming", "Development preview"],
    ["trading", "Trading", "Development preview"],
  ]);
  for (const edition of desktopEditions) {
    assert.equal(getProduct(edition.slug), edition);
    assert.equal(edition.href, productPath(edition.slug));
    if (edition.slug !== "shuimo") assert.equal(edition.sale, null);
  }
  const sale = getProduct("shuimo").sale;
  assert.equal(sale.amount, 19);
  assert.equal(sale.currency, "USD");
  assert.equal(sale.refundDays, 30);
  assert.equal(sale.requestRelease, RELEASE.version);
  assert.equal(getProduct("kota").sale, null);
  assert.ok(existsSync("src/app/studio/products/setup/page.tsx"));
});

test("no page writes a product price by hand", () => {
  for (const path of [pageOf("shuimo"), "src/app/studio/products/page.tsx", "src/lib/studio-shuimo.ts"]) {
    assert.doesNotMatch(read(path), /[$€£¥]\s?\d/, `${path} carries a price; prices come from the product's sale terms`);
  }
});

test("the header, the footer, the home page and the sitemap lead to the products", () => {
  assert.match(read("src/components/studio/StudioHeader.tsx"), /href: "\/products"/);
  assert.match(read("src/components/studio/StudioFooter.tsx"), /href="\/products"/);
  assert.match(read("src/app/studio/page.tsx"), /<DesktopLineup\s*\/>/);
  assert.match(read("src/app/studio/DesktopLineup.tsx"), /id="products"/);
  const sitemap = read("src/app/sitemap.ts");
  assert.match(sitemap, /\/products`/);
  assert.match(sitemap, /productPath\(/);
  assert.match(sitemap, /\/products\/setup`/);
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
  const page = read(pageOf("shuimo"));
  for (const name of Object.keys(RECORDED)) assert.match(page, new RegExp(`RECORDED\\.${name}\\b`), name);
  assert.doesNotMatch(page, /\/home\/lin/, "recorded output typed into the page would go unchecked");
});
