"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { MIN_FILL_MS } from "@/lib/brief";
import { readFirstTouch } from "@/lib/first-touch";
import { STUDIO_EMAIL } from "@/lib/studio-site";
import styles from "./InterestForm.module.css";

type State = "idle" | "sending" | "sent" | "unavailable" | "error";

/** Short email form for a work that cannot be bought yet, or for a KOTA plan's setup request. */
export function InterestForm({ work, plan, heading, button, business }: {
  work: string;
  plan?: string;
  heading: string;
  button: string;
  /** Label for an optional business-name field (KOTA asks for the restaurant). */
  business?: string;
}) {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const openedAt = useRef<number | null>(null);
  const source = useRef<Record<string, string>>({});
  const status = useRef<HTMLParagraphElement>(null);
  const id = `interest-${work}${plan ? `-${plan}` : ""}`;

  useEffect(() => {
    openedAt.current = performance.now();
    source.current = { ...readFirstTouch(), path: window.location.pathname };
  }, []);

  useEffect(() => {
    if (state !== "idle" && state !== "sending") status.current?.focus();
  }, [state]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const data = new FormData(event.currentTarget);
    const start = openedAt.current ?? performance.now();
    setState("sending");
    setErrors({});
    try {
      const remaining = MIN_FILL_MS - (performance.now() - start);
      if (remaining > 0) await new Promise<void>((resolve) => window.setTimeout(resolve, Math.ceil(remaining)));
      const res = await fetch("/api/interest", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          work,
          plan,
          business: data.get("business") ?? "",
          note: data.get("note") ?? "",
          website: data.get("website"),
          elapsedMs: Math.max(MIN_FILL_MS, Math.round(performance.now() - start)),
          source: source.current,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body?.ok === true) setState("sent");
      else if (res.status === 503) setState("unavailable");
      else {
        setErrors(body?.fields ?? {});
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <p ref={status} tabIndex={-1} className={styles.done} role="status">
        Thank you. Kumma will write back from {STUDIO_EMAIL}.
      </p>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-labelledby={`${id}-heading`} data-interest={id}>
      <h3 id={`${id}-heading`} className={styles.heading}>{heading}</h3>
      <label className={styles.field}>
        <span>Your email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={errors.email ? "true" : undefined}
          aria-describedby={errors.email ? `${id}-email-error` : undefined}
        />
        {errors.email && <em id={`${id}-email-error`}>{errors.email}</em>}
      </label>
      {business && (
        <label className={styles.field}>
          <span>{business} <small>(optional)</small></span>
          <input name="business" autoComplete="organization" maxLength={200} />
        </label>
      )}
      <label className={styles.field}>
        <span>Anything we should know <small>(optional)</small></span>
        <textarea name="note" rows={3} maxLength={2000} />
      </label>
      <label className={styles.trap} aria-hidden="true">
        Website <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button type="submit" className={styles.send} disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : button}
      </button>
      {state === "unavailable" && (
        <p ref={status} tabIndex={-1} className={styles.note} role="alert">
          Email isn’t connected here yet. Write to <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a> instead.
        </p>
      )}
      {state === "error" && (
        <p ref={status} tabIndex={-1} className={styles.note} role="alert">
          {errors.form ?? "That didn’t send."} You can also write to <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>.
        </p>
      )}
    </form>
  );
}
