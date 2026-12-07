import assert from "node:assert/strict";
import test from "node:test";
import { isStaticFile, isStudioHost, studioPath, studioRedirect } from "../src/lib/studio-host.ts";

test("studio site is served on kummalabs.com, www, and studio.localhost", () => {
  assert.equal(isStudioHost("kummalabs.com"), true);
  assert.equal(isStudioHost("www.kummalabs.com"), true);
  assert.equal(isStudioHost("KummaLabs.com"), true);
  assert.equal(isStudioHost("studio.localhost:3000"), true);
});

test("KOTA hosts and unknown hosts keep the KOTA site", () => {
  assert.equal(isStudioHost("kota.kummalabs.com"), false);
  assert.equal(isStudioHost("localhost:3000"), false);
  assert.equal(isStudioHost("korami-site.vercel.app"), false);
  assert.equal(isStudioHost("kummalabs.com.evil.example"), false);
  assert.equal(isStudioHost(null), false);
  assert.equal(isStudioHost(""), false);
});

test("studio paths map under /studio", () => {
  assert.equal(studioPath("/"), "/studio");
  assert.equal(studioPath("/work/kota"), "/studio/work/kota");
});

test("files with extensions pass through untouched", () => {
  assert.equal(isStaticFile("/og.png"), true);
  assert.equal(isStaticFile("/KummaLabs-KOTA-case-study.pdf"), true);
  assert.equal(isStaticFile("/robots.txt"), true);
  assert.equal(isStaticFile("/work/kota"), false);
  assert.equal(isStaticFile("/"), false);
});

test("old studio URLs move to their new homes", () => {
  const table = {
    "/products": "/shop",
    "/products/shuimo": "/works/shuimo",
    "/products/gaming": "/works/game",
    "/works/game-library": "/works/game",
    "/products/trading": "/",
    "/products/setup": "/setup",
    "/services": "/studio",
    "/services/retell": "/studio/retell",
    "/services/agent-audit": "/studio/agent-audit",
    "/services/document-extraction": "/studio/document-extraction",
    "/services/integration": "/studio/integration",
    "/agencies": "/studio#agencies",
  };
  for (const [from, to] of Object.entries(table)) assert.equal(studioRedirect(from), to, from);
});

test("current URLs are left alone", () => {
  for (const p of ["/", "/shop", "/works/kota", "/studio", "/work/kota", "/notes", "/buy/shuimo", "/orders", "/setup", "/demo"]) {
    assert.equal(studioRedirect(p), null, p);
  }
});

test("a trailing slash still redirects", () => {
  assert.equal(studioRedirect("/products/shuimo/"), "/works/shuimo");
});
