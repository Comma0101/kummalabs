import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";
import { DESKTOP_PATH, desktopHref, profiles, selectDesktop } from "../src/lib/desktop-preview.ts";
import { getEntry } from "../src/lib/catalogue.ts";
import { buying, getProduct, orderDisplay, products } from "../src/lib/studio-products.ts";
import { isStudioHost, studioPath, studioRedirect } from "../src/lib/studio-host.ts";

test("Kumma Desktop has a studio route and no purchasable SKU", () => {
  assert.equal(DESKTOP_PATH, "/works/kumma-desktop");
  assert.equal(desktopHref(), DESKTOP_PATH);
  assert.equal(studioRedirect(DESKTOP_PATH), null);
  assert.equal(isStudioHost("studio.localhost:3608"), true);
  assert.ok(existsSync("src/app" + studioPath(DESKTOP_PATH) + "/page.tsx"));
  assert.equal(products.some((p) => p.slug === "kumma-desktop"), false);
  for (const path of [
    "src/app/studio/works/kumma-desktop/page.tsx", "src/components/studio/desktop/Showcase.tsx",
    "src/components/studio/exhibit/ThemeListing.tsx","src/components/studio/catalogue/rows.ts",
  ]) {
    const text = readFileSync(path, "utf8");
    assert.doesNotMatch(text, /[$£€]\s*\d|\/buy\/kumma-desktop|checkoutUrl|["']offers["']:/);
  }
});

test("all nine views have a matching image and round-trip through their canonical links", () => {
  const links = new Set();
  const media = readFileSync("src/components/studio/desktop/captures.ts", "utf8");
  assert.deepEqual(profiles.map((item) => item.id), ["cockpit", "game", "shuimo"]);
  for (const profile of profiles) {
    const entry = getEntry(profile.id);
    assert.equal(profile.name, entry.name);
    assert.deepEqual(profile.looks.map((look) => look.name), entry.looks.map((look) => look.name));
    assert.equal(selectDesktop(profile.id).look, profile.looks[0]);
    for (const look of profile.looks) {
      const selection = { profile, look };
      const url = new URL(desktopHref(selection), "https://www.kummalabs.com");
      assert.equal(url.pathname, DESKTOP_PATH);
      assert.deepEqual(selectDesktop(url.searchParams.get("theme"), url.searchParams.get("look")), selection);
      const file = "assets/desktop/" + profile.id + "-" + look.id + ".webp";
      assert.ok(existsSync("src/" + file), file);
      assert.ok(media.includes("@/" + file), file);
      const full = file.replace("/desktop/", "/desktop/full/");
      assert.ok(media.includes("@/" + full), full);
      assert.ok(!readFileSync("src/" + full).equals(readFileSync("src/" + file)), "separate full desktop for " + look.id);
      assert.match(look.color, /^#[A-F0-9]{6}$/);
      links.add(url.pathname + url.search);
    }
  }
  assert.equal(links.size, 9);
  for (const ext of ["webm", "mp4"]) assert.ok(existsSync("public/desktop/switch." + ext));
});

test("each theme leads with its own working feature and uses a native picture", () => {
  const media = readFileSync("src/app/studio/works/pictures.ts", "utf8");
  const features = {
    cockpit: ["Daily workspace", /workspaces/i, /music/i, "desktop/cockpit-ice.webp", "works/cockpit/today.webp"],
    game: ["Performance Waybar", /GPU/i, /notifications/i, "desktop/game-night-circuit.webp", "works/game/graphs.webp"],
    shuimo: ["Writing & colour", /draft/i, /Celadon/, "shuimo/writing-looks.webp", "shuimo/colour-editor.webp"],
  };
  for (const profile of profiles) {
    const [title, task, detail, cover, picture] = features[profile.id];
    assert.equal(profile.task, title);
    for (const text of [profile.line, profile.pitch]) {
      assert.match(text, task);
      assert.match(text, detail);
    }
    for (const path of [cover, picture]) {
      assert.ok(existsSync("src/assets/" + path), path);
      assert.ok(media.includes("@/assets/" + path), path);
    }
    assert.ok(profile.description && profile.full && profile.caption);
  }
  assert.match(selectDesktop("game").profile.caption, /sample readings/i);
});

test("untrusted, repeated and cross-theme query values fall back to a valid view", () => {
  for (const id of ["__proto__", "../", "unknown", ["game","shuimo"], ""]) {
    assert.deepEqual(selectDesktop(id, "celadon"), selectDesktop("cockpit","ice"));
  }
  assert.equal(selectDesktop("game", "ice").look.id, "night-circuit");
  assert.equal(selectDesktop("shuimo", ["celadon","night"]).look.id, "paper");
});

test("shop and product actions separate launch requests, manual payment and hosted checkout", () => {
  const base = getProduct("shuimo");
  function labels(ready, checkoutUrl) {
    const offer = buying({ ...base, ready, sale: { ...base.sale, paused: false, checkoutUrl } });
    assert.ok(offer.onSale);
    return orderDisplay(base.name, offer);
  }
  assert.deepEqual(labels(false, ""), { status: "In testing", action: "Request launch link" });
  assert.deepEqual(labels(true, ""), { status: "By request", action: "Request payment link" });
  assert.deepEqual(labels(true, "https://merchant.example/checkout"), { status: "Available", action: "Buy Shuimo" });
  const paused = buying({ ...base, sale: { ...base.sale, paused: true } });
  assert.equal(paused.onSale, false);
  assert.ok(!("amount" in paused) && !("href" in paused));
});
