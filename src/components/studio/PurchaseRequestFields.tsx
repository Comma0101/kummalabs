"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendPurchaseRequest } from "@/app/studio/buy/purchase-action";
import type { PurchaseFeedback } from "@/lib/studio-purchase-request";
import { trackPaymentLinkRequested } from "@/lib/studio-events";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import styles from "./PurchaseRequest.module.css";

const idle: PurchaseFeedback = { kind: "idle" };

export function PurchaseRequestFields({ slug, name, permalink, formId, quote, local, ready, buttonLabel }: {
  slug: string; name: string; permalink: string; formId: string; quote: string; local: boolean;
  ready: boolean; buttonLabel: string;
}) {
  const [feedback, action, pending] = useActionState(sendPurchaseRequest, idle, permalink);
  const status = useRef<HTMLDivElement>(null);
  const emailInput = useRef<HTMLInputElement>(null);
  const measured = useRef<string | null>(null);
  const error = "message" in feedback ? feedback : null;
  useEffect(() => {
    if (feedback.kind === "idle") return;
    if (feedback.kind === "sent" && measured.current !== feedback.reference) {
      measured.current = feedback.reference;
      trackPaymentLinkRequested();
    }
    if ("field" in feedback && feedback.field === "email") emailInput.current?.focus();
    else status.current?.focus();
  }, [feedback]);

  if (feedback.kind === "local" || feedback.kind === "sent") {
    return (
      <div className={styles.result} ref={status} role="status" tabIndex={-1}>
        <h3>{feedback.kind === "local" ? "Test request saved" : ready ? "Payment link requested" : "Launch link requested"}</h3>
        <p>{feedback.kind === "local" ? "This preview saved your sample request on this computer. No payment or email was sent." : `The studio received your request. ${STUDIO_AUTHOR} will email you a payment link${ready ? "" : " when " + name + " is available"}. Nothing is charged until you pay through it.`}</p>
        <p>Request reference <b>{feedback.reference}</b></p>
      </div>
    );
  }
  return (
    <form action={action} className={styles.form} aria-label={`Request a ${name} payment link`}>
      {local && <p className={styles.preview}>Local preview. Use a sample email address to save a test request on this computer.</p>}
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="request_id" value={error?.nonce || formId} />
      <input type="hidden" name="quote" value={quote} />
      <div hidden aria-hidden="true"><label htmlFor="order-website">Website</label><input id="order-website" name="website" autoComplete="off" tabIndex={-1} /></div>
      <label htmlFor="order-email">Your email</label>
      <input id="order-email" ref={emailInput} type="email" name="email" required maxLength={254} autoComplete="email" defaultValue={error?.email ?? ""} aria-invalid={error?.field === "email" || undefined} aria-describedby={error ? "order-hint order-feedback" : "order-hint"} />
      <p className={styles.hint} id="order-hint">The studio uses this address to reply about this purchase. Payment happens later, on the secure page the link opens.</p>
      <button type="submit" disabled={pending}>{pending ? "Sending request…" : buttonLabel} <span aria-hidden="true">→</span></button>
      {error && <div className={styles.error} ref={status} id="order-feedback" tabIndex={-1} role="alert">{error.message}{error.kind === "changed" && <> <a href={permalink}>Reload purchase options</a>.</>}</div>}
    </form>
  );
}
