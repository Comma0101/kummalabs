// "Tell me when it's ready" and KOTA setup requests. Pure and dependency-free so `node --test` can import it.
// Submitted text is untrusted: validate, limit, and escape it before it goes into an email.
import { filledByPerson, parseSource, type BriefSource } from "./brief.ts";
import { entries, getEntry, type EntrySlug, type Plan } from "./catalogue.ts";

export type Interest = { email: string; work: EntrySlug; plan?: Plan["id"]; business: string; note: string; source: BriefSource };

export type InterestResult =
  | { ok: true; spam: boolean; interest: Interest }
  | { ok: false; spam: false; errors: Record<string, string> };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BUSINESS = 200;
const MAX_NOTE = 2000;
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateInterest(input: unknown): InterestResult {
  if (!input || typeof input !== "object") return { ok: false, spam: false, errors: { form: "Invalid request." } };
  const raw = input as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const email = text(raw.email).toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) errors.email = "Enter an email address we can reply to.";

  const entry = entries.find((e) => e.slug === text(raw.work));
  if (!entry) errors.work = "Choose one of the works.";

  const planId = text(raw.plan);
  let plan: Plan["id"] | undefined;
  if (planId) {
    plan = entry?.plans?.find((p) => p.id === planId)?.id;
    if (!plan) errors.plan = "Choose one of KOTA's plans.";
  }

  const business = text(raw.business);
  if (business.length > MAX_BUSINESS) errors.business = `Keep this under ${MAX_BUSINESS} characters.`;
  const note = text(raw.note);
  if (note.length > MAX_NOTE) errors.note = `Keep this under ${MAX_NOTE} characters.`;

  if (Object.keys(errors).length > 0 || !entry) return { ok: false, spam: false, errors };

  const spam = text(raw.website) !== "";
  if (!spam && !filledByPerson(raw)) {
    return { ok: false, spam: false, errors: { form: "Please wait a moment, then send it again." } };
  }

  return {
    ok: true,
    spam,
    interest: { email, work: entry.slug, ...(plan && { plan }), business, note, source: parseSource(raw.source) },
  };
}

export function interestSubject(interest: Pick<Interest, "email" | "work" | "plan">): string {
  const entry = getEntry(interest.work);
  const plan = interest.plan && entry.plans?.find((p) => p.id === interest.plan);
  return plan ? `${entry.name} ${plan.name} setup request from ${interest.email}` : `${entry.name} interest from ${interest.email}`;
}
