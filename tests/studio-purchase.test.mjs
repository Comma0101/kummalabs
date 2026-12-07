import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdtemp, readFile, readdir, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { buying, getProduct, purchasePath } from "../src/lib/studio-products.ts";
import { capturePreviewRequest, orderRecipient, preparePurchaseRequest, purchaseQuote, purchaseRequestMode, sendPurchaseNotice } from "../src/lib/studio-purchase-request.ts";
import { RELEASE } from "../src/lib/studio-shuimo.ts";

const product = getProduct("shuimo");
const pilot = { ...product, sale: { ...product.sale, paused: false, checkoutUrl: "" } };
const approved = buying(pilot);
function makeForm(overrides = {}) {
  const form = new FormData();
  const fields = { slug: "shuimo", email: " Reader@Example.Invalid ", request_id: randomUUID(), quote: purchaseQuote("shuimo", approved), ...overrides };
  for (const [key, value] of Object.entries(fields)) form.set(key, value);
  return form;
}

// Fixtures never contact a real merchant. Checkout options come from the seller’s registry.
test("the approved Shuimo pilot has a genuine purchase-request path while its merchant URL is unconfigured", () => {
  assert.equal(approved.onSale, true);
  assert.equal(approved.method, "request");
  assert.equal(approved.requestRelease, RELEASE.version);
  assert.equal(approved.href, purchasePath("shuimo"));
  assert.equal(approved.amount, 19);
  assert.equal(approved.refundDays, 30);
  assert.match(approved.licence, /third-party/);
  assert.equal(buying({ ...pilot, sale: { ...pilot.sale, paused: true } }).paused, true);
  assert.equal(buying({ ...pilot, sale: { ...pilot.sale, requestRelease: undefined } }).paused, true);
});

test("a configured Gumroad product link goes to the merchant without buyer data or price overrides", () => {
  const gumroad = { ...pilot, sale: { ...pilot.sale, merchant: "Gumroad" } };
  const clean = buying({ ...gumroad, sale: { ...gumroad.sale, checkoutUrl: "https://studio-example.gumroad.com/l/writing?price=1&email=sample%40example.invalid#notes" } });
  assert.equal(clean.method, "hosted");
  assert.equal(clean.href, "https://studio-example.gumroad.com/l/writing?wanted=true");
  for (const bad of ["https://store.example/l/writing", "https://gumroad.com/profile", "https://studio-example.gumroad.com.evil.test/l/writing", "https://user:pw@gumroad.com/l/x", "http://gumroad.com/l/x", "https://gumroad.com:8443/l/x"]) {
    assert.equal(buying({ ...gumroad, sale: { ...gumroad.sale, checkoutUrl: bad } }).paused, true);
  }
});

test("payment-link requests derive price and release on the server and keep the same reference on retry", () => {
  const form = makeForm({ amount: "0.01", currency: "JPY", merchant: "different seller" });
  const { request } = preparePurchaseRequest(form, [pilot]);
  assert.equal(request.amount, 19);
  assert.equal(request.currency, "USD");
  assert.equal(request.version, RELEASE.version);
  assert.equal(request.email, "reader@example.invalid");
  assert.match(request.reference, /^KL-[A-F0-9]{16}$/);
  assert.deepEqual(preparePurchaseRequest(form, [pilot]).request, request);
  form.set("email", "other@example.invalid");
  assert.notEqual(preparePurchaseRequest(form, [pilot]).request.reference, request.reference);
});

test("unavailable editions, changed terms, malformed submissions and stale request-mode forms cannot create an order", () => {
  for (const fields of [{ slug: "gaming" }, { slug: "kota" }, { quote: "stale" }, { email: "" }, { email: "plain" }, { email: "a".repeat(255)+"@test.invalid" }, { email: "a@b.c\nextra" }, { request_id: "bad" }, { website: "filled honeypot" }]) {
    assert.ok(preparePurchaseRequest(makeForm(fields), [pilot]).feedback);
  }
  for (const change of [{ amount: 25 }, { refundDays: 14 }, { licence: "Revised terms" }, { requestRelease: "1.0.0" }, { paused: true }, { checkoutUrl: "https://studio-example.gumroad.com/l/new" }]) {
    assert.equal(preparePurchaseRequest(makeForm(), [{ ...pilot, sale: { ...pilot.sale, ...change } }]).feedback.kind, "changed");
  }
});

test("a request for a theme in testing reserves its price and tells the studio to wait for the release", async () => {
  const cockpit = getProduct("cockpit");
  const offer = buying(cockpit);
  const form = makeForm({ slug: "cockpit", quote: purchaseQuote("cockpit", offer) });
  const { request } = preparePurchaseRequest(form, [cockpit]);
  assert.equal(request.name, "Cockpit");
  assert.equal(request.amount, 19);
  assert.equal(request.version, "first release (in testing)");
  const stale = preparePurchaseRequest(form, [{ ...cockpit, ready: true }]);
  assert.equal(stale.feedback.kind, "changed", "the quote covers whether the release is ready");
  const sent = [];
  await sendPurchaseNotice(request, "studio@example.invalid", "studio@sender.invalid", async (mail) => { sent.push(mail); return { data: { id: "ok" } }; });
  assert.match(sent[0].text, /In testing: send the payment link when the release is ready\./);
  assert.doesNotMatch(sent[0].text, /availability/);
});

test("local rehearsal is explicitly enabled on the loopback studio and cannot write into the site's public tree", () => {
  const local = { STUDIO_ORDER_PREVIEW_DIR: path.join(tmpdir(), "private-order-examples") };
  assert.equal(purchaseRequestMode("studio.localhost:4177", local), "local");
  assert.equal(purchaseRequestMode("www.kummalabs.com", local), "manual");
  assert.equal(purchaseRequestMode("studio.localhost", { ...local, VERCEL: "1" }), "manual");
  for (const dir of ["relative", path.resolve("public/orders"), path.resolve("out"), path.resolve(".next/static")]) {
    assert.equal(purchaseRequestMode("studio.localhost", { STUDIO_ORDER_PREVIEW_DIR: dir }), "manual");
  }
  assert.equal(purchaseRequestMode("www.kummalabs.com", { RESEND_API_KEY: "unit-test", NOTIFICATION_EMAIL: "studio@example.invalid" }), "email");
  assert.equal(orderRecipient({ ORDER_NOTIFICATION_EMAIL: "orders@example.invalid", BRIEF_NOTIFICATION_EMAIL: "briefs@example.invalid" }), "orders@example.invalid");
});

test("a provider acceptance is required, and repeated delivery uses the identical idempotency key and message", async () => {
  const { request } = preparePurchaseRequest(makeForm(), [pilot]);
  const messages = [];
  const deliver = async (mail, options) => { messages.push({ mail, options }); return { data: { id: "test-accepted" } }; };
  const args = [request, "studio@example.invalid", "studio@sender.invalid"];
  assert.equal(await sendPurchaseNotice(...args, deliver), true);
  assert.equal(await sendPurchaseNotice(...args, deliver), true);
  assert.deepEqual(messages[0], messages[1]);
  assert.equal(messages[0].mail.replyTo, request.email);
  assert.equal(messages[0].mail.to, args[1]);
  assert.match(messages[0].options.idempotencyKey, /^studio-order\/[a-f0-9]{64}$/);
  assert.match(messages[0].mail.text, /Amount charged by this request: zero/);
  assert.equal(await sendPurchaseNotice(...args, async () => ({ error: { name: "provider_unavailable" } })), false);
  assert.equal(await sendPurchaseNotice(...args, async () => ({ data: {} })), false);
});

test("concurrent local requests publish exactly one private, complete, unpaid record", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "studio-purchase-test-"));
  try {
    const { request } = preparePurchaseRequest(makeForm(), [pilot]);
    await Promise.all(Array.from({ length: 6 }, () => capturePreviewRequest(dir, request)));
    const files = await readdir(dir);
    assert.deepEqual(files, [`${request.key}.json`]);
    const f = path.join(dir, files[0]);
    const record = JSON.parse(await readFile(f, "utf8"));
    assert.equal(record.reference, request.reference);
    assert.equal(record.kind, "local-payment-link-request");
    assert.equal(record.amountCharged, 0);
    assert.equal(record.amount, 19);
    assert.equal((await stat(f)).mode & 0o777, 0o600);
  } finally { await rm(dir, { recursive: true, force: true }); }
});
