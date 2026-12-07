"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { MIN_FILL_MS } from "@/lib/brief";
import { REPLY_DAYS } from "@/lib/studio-offer";
import { INQUIRY_MAILTO, STUDIO_EMAIL } from "@/lib/studio-site";
import { readFirstTouch } from "@/lib/first-touch";
import { trackBriefAccepted } from "@/lib/studio-events";
import styles from "./BriefForm.module.css";

type State = "idle" | "sending" | "sent" | "error";

export function BriefForm() {
  const [state, setState] = useState<State>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const openedAt = useRef<number | null>(null);
  const source = useRef<Record<string, string>>({});
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    openedAt.current = performance.now();
    // Where the visitor first arrived (landing page, utm tags, outside referrer) plus the page the form is on.
    source.current = { ...readFirstTouch(), path: window.location.pathname };
  }, []);

  useEffect(() => {
    if (state === "error") {
      const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      (invalid ?? statusRef.current)?.focus();
    } else if (state === "sent") {
      statusRef.current?.focus();
    }
  }, [state]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const data = new FormData(e.currentTarget);
    const start = openedAt.current ?? performance.now();
    setState("sending");
    setFieldErrors({});
    try {
      // A visitor who pastes a prepared brief can submit before the minimum interval.
      const remaining = MIN_FILL_MS - (performance.now() - start);
      if (remaining > 0) {
        await new Promise<void>((resolve) => window.setTimeout(resolve, Math.ceil(remaining)));
      }
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          today: data.get("today"),
          result: data.get("result"),
          systems: data.get("systems"),
          timeline: data.get("timeline"),
          website: data.get("website"),
          elapsedMs: Math.max(MIN_FILL_MS, Math.round(performance.now() - start)),
          source: source.current,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body?.ok === true) {
        setState("sent");
        if (!data.get("website")) trackBriefAccepted();
      } else {
        setFieldErrors(body?.fields ?? {});
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className={styles.notice}>
        <h3 className="text-xl font-bold">Brief received</h3>
        <p className={styles.help}>
          We’ll email you with questions or a proposed scope within {REPLY_DAYS} business days.
        </p>
      </div>
    );
  }

  const hasFieldErrors = Object.keys(fieldErrors).length > 0;
  const err = (name: string) =>
    fieldErrors[name] ? (
      <p id={`${name}-error`} className={styles.error}>
        {fieldErrors[name]}
      </p>
    ) : null;
  const aria = (name: string) => ({
    "aria-invalid": fieldErrors[name] ? true : undefined,
    "aria-describedby": fieldErrors[name] ? `${name}-error` : undefined,
  });

  return (
    <form ref={formRef} action="/api/brief" method="post" onSubmit={onSubmit} noValidate className={`studio-brief-form ${styles.form}`}>
      <div>
        <label htmlFor="brief-email" className="font-semibold">
          Your email
        </label>
        <input id="brief-email" name="email" type="email" autoComplete="email" required className={styles.field} {...aria("email")} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="brief-today" className="font-semibold">
          What happens today, and where does it get stuck?
        </label>
        <textarea id="brief-today" name="today" rows={4} required maxLength={5000} className={styles.field} {...aria("today")} />
        {err("today")}
      </div>
      <div>
        <label htmlFor="brief-result" className="font-semibold">
          What would a good result look like?
        </label>
        <textarea id="brief-result" name="result" rows={3} required maxLength={5000} className={styles.field} {...aria("result")} />
        {err("result")}
      </div>
      <div>
        <label htmlFor="brief-systems" className="font-semibold">
          Tools and systems involved <span className={styles.optional}>(optional)</span>
        </label>
        <input id="brief-systems" name="systems" maxLength={500} placeholder="For example: Gmail, HubSpot, a Postgres database" className={styles.field} {...aria("systems")} />
        {err("systems")}
      </div>
      <div>
        <label htmlFor="brief-timeline" className="font-semibold">
          Deadline and budget range <span className={styles.optional}>(optional)</span>
        </label>
        <input id="brief-timeline" name="timeline" maxLength={500} className={styles.field} {...aria("timeline")} />
        {err("timeline")}
      </div>
      {/* Honeypot: hidden from people, filled by bots. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="brief-website">Website</label>
        <input id="brief-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <p className={styles.help}>
        Please don’t include passwords, API keys, or your customers’ personal data. We use what you
        send only to reply about your project.
      </p>

      <button
        type="submit"
        disabled={state === "sending"}
        className={styles.send}
      >
        {state === "sending" ? "Sending…" : "Send brief"}
      </button>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {state === "error" && (
          <p className={styles.notice}>
            {hasFieldErrors
              ? fieldErrors.form ?? "The brief wasn’t sent. Fix the fields marked above and send it again."
              : "Delivery failed. Your entries are still on this page. Try again, or "}
            {!hasFieldErrors && (
              <a href={INQUIRY_MAILTO} className="link">
                email {STUDIO_EMAIL}
              </a>
            )}
            {!hasFieldErrors && "."}
          </p>
        )}
      </div>
      <noscript>
        <style>{".studio-brief-form > :not(noscript) { display: none }"}</style>
        <p className="leading-relaxed">
          You can send your project brief by email. Describe the workflow, where it gets stuck and what you want it to do. {" "}
          <a className="link" href={INQUIRY_MAILTO}>{STUDIO_EMAIL}</a>
        </p>
      </noscript>
    </form>
  );
}
