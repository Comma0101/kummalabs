import assert from "node:assert/strict";
import test from "node:test";
import { MIN_FILL_MS } from "../src/lib/brief.ts";
import { interestSubject, validateInterest } from "../src/lib/interest.ts";

const good = { email: " Owner@Example.com ", work: "cockpit", website: "", elapsedMs: 10_000, source: { landing: "/works/cockpit" } };

test("accepts a minimal interest and normalises it", () => {
  const r = validateInterest(good);
  assert.equal(r.ok, true);
  assert.equal(r.spam, false);
  assert.deepEqual(r.interest, { email: "owner@example.com", work: "cockpit", business: "", note: "", source: { landing: "/works/cockpit" } });
});

test("rejects an unknown work and a bad email, field by field", () => {
  const r = validateInterest({ ...good, work: "trading", email: "nope" });
  assert.equal(r.ok, false);
  assert.deepEqual(Object.keys(r.errors).sort(), ["email", "work"]);
});

test("a plan is accepted only for KOTA and only by its id", () => {
  assert.equal(validateInterest({ ...good, work: "kota", plan: "order" }).interest.plan, "order");
  assert.ok(validateInterest({ ...good, work: "kota", plan: "gold" }).errors.plan);
  assert.ok(validateInterest({ ...good, work: "cockpit", plan: "order" }).errors.plan);
});

test("business and note are trimmed and capped", () => {
  const r = validateInterest({ ...good, work: "kota", business: "  Golden Lotus Kitchen  ", note: " Weekends are busy. " });
  assert.equal(r.interest.business, "Golden Lotus Kitchen");
  assert.equal(r.interest.note, "Weekends are busy.");
  assert.ok(validateInterest({ ...good, business: "a".repeat(201) }).errors.business);
  assert.ok(validateInterest({ ...good, note: "a".repeat(2001) }).errors.note);
});

test("a filled honeypot is accepted silently as spam", () => {
  const r = validateInterest({ ...good, website: "https://spam.example", elapsedMs: 0 });
  assert.equal(r.ok, true);
  assert.equal(r.spam, true);
});

test("a form sent faster than a person can fill it asks to wait, like the project brief", () => {
  const r = validateInterest({ ...good, elapsedMs: MIN_FILL_MS - 1 });
  assert.equal(r.ok, false);
  assert.ok(r.errors.form);
});

test("the email subject names the work, and the plan for KOTA", () => {
  assert.equal(interestSubject({ ...good, work: "cockpit", email: "a@b.co" }), "Cockpit interest from a@b.co");
  assert.equal(interestSubject({ ...good, work: "kota", plan: "answer", email: "a@b.co" }), "KOTA Answer setup request from a@b.co");
});
