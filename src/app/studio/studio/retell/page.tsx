import type { Metadata } from "next";
import Link from "next/link";
import { AUDIT, CREDIT_DAYS, DIAGNOSTIC } from "@/lib/studio-offer";
import { notePath } from "@/lib/studio-notes";
import { EngagementIntro } from "../Engagement";
import styles from "../services.module.css";

export const metadata: Metadata = {
  title: "Retell AI integration: the backend your voice agent calls",
  description:
    "KummaLabs builds and fixes the server side of Retell AI agents: signed custom functions, webhooks, and database writes that hold up when calls repeat or fail. Tested code, public source, and a fixed-price diagnostic to start.",
  alternates: { canonical: "/studio/retell" },
};

const REPO = "https://github.com/Comma0101/kummalabs/blob/master/";

// Every row describes code in this repository (src/lib/retell, src/lib/demo-order,
// scripts/retell) and how it was tested. Re-verify against the code before changing a claim.
const built: { term: string; detail: string; link?: { href: string; label: string } }[] = [
  {
    term: "Signed function calls",
    detail:
      "Every request from Retell is checked against its signature over the raw body, inside a five-minute window. Unsigned, altered, and replayed requests are rejected.",
    link: { href: notePath("verify-retell-signature-nextjs"), label: "The check, with tests" },
  },
  {
    term: "Facts come from tools",
    detail:
      "The agent’s prompt holds no menu and no prices. It can only say what a lookup returned, and when nothing matches, the tool tells it not to improvise.",
    link: { href: notePath("keep-the-menu-out-of-the-prompt"), label: "What we learned" },
  },
  {
    term: "Rules live in code",
    detail:
      "Required choices, choices that depend on another choice, and quantity limits are enforced by the server, so the model cannot talk its way past them.",
    link: { href: `${REPO}src/lib/demo-order/engine.ts`, label: "The rules" },
  },
  {
    term: "Writes that are safe to repeat",
    detail:
      "One order per call, enforced by the database. Ten simultaneous requests for one call store one order and all get the same reference.",
    link: { href: notePath("duplicate-tool-calls"), label: "How, with the test" },
  },
  {
    term: "Results the agent cannot misread",
    detail:
      "“Placed” is returned only with the row the database gave back. A failed write returns “failed” with the sentence the agent should say, and the caller’s cart is kept.",
    link: { href: notePath("agent-said-confirmed-nothing-saved"), label: "Why it matters" },
  },
  {
    term: "The agent as code",
    detail:
      "The prompt, tool schemas, voice, and language settings live in the repository and are applied through Retell’s API, so a change is reviewed like any other change.",
    link: { href: `${REPO}scripts/retell/agent-config.mjs`, label: "The definition" },
  },
  {
    term: "English and Mandarin",
    detail: "One agent takes an order in either language, and the order is stored the same way.",
  },
];

const limits = [
  "This system has run in typed conversations in Retell’s playground. Live phone testing is still pending.",
  "It uses a single prompt with custom functions. A Conversation Flow agent needs separate testing.",
  "Calendar writes, CRM connections and call transfer are outside this tested example.",
  "The Retell system is a studio demonstration. It has yet to run as a paid client deployment.",
];

const fits: { text: string; href?: string }[] = [
  { text: "The agent tells callers something is confirmed, and the record isn’t there.", href: notePath("agent-said-confirmed-nothing-saved") },
  { text: "One call creates several bookings or orders.", href: notePath("duplicate-tool-calls") },
  { text: "The prompt has grown to hold prices, hours, or policies that should be looked up.", href: notePath("keep-the-menu-out-of-the-prompt") },
  { text: "A signature check that never passes, or a function endpoint anyone can call.", href: notePath("verify-retell-signature-nextjs") },
  { text: "The same webhook arrives twice and is processed twice." },
  { text: "A custom function has to read from or write to your own database or API during the call." },
];

export default function RetellService() {
  return (
    <>
      <EngagementIntro
        title="Retell integrations"
        lead="When a caller asks a voice agent to look something up or place an order, a piece of code has to do it. I build and test that part in your accounts. Your team keeps the conversation design."
        terms={[
          { label: "Diagnostic", value: DIAGNOSTIC.price },
          { label: "Scope", value: "One call flow and one target system" },
        ]}
        action={{ href: "/studio#brief", label: "Describe your project" }}
        secondary={{ href: "/work/sample-diagnostic", label: "Read a sample report" }}
      />

      <div className={styles.shell}>
        <section className={styles.detailsSpread} aria-labelledby="retell-code">
          <h2 id="retell-code" className={styles.sectionTitle}>The tested system</h2>
          <div className={styles.termsCopy}>
            <p className={styles.largeCopy}>I built a phone-ordering agent for a fictional restaurant. Its source and test records are public.</p>
            <dl className={styles.checkList}>
              {built.map(({ term, detail, link }) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>
                    {detail}{" "}
                    {link && (
                      link.href.startsWith("/")
                        ? <Link href={link.href} className="link">{link.label}</Link>
                        : <a href={link.href} className="link">{link.label}</a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p>The test suite includes a real Postgres database. I also ran typed conversations against the deployed server in Retell’s playground.</p>
            <details className={styles.limitDetails}>
              <summary>Limits of this example</summary>
              {limits.map((item) => <p key={item}>{item}</p>)}
              <p>If your project needs one of these pieces, we’ll agree in writing on the work and who takes it on.</p>
            </details>
          </div>
        </section>
        <section className={styles.detailsSpread} aria-labelledby="retell-fits">
          <h2 id="retell-fits" className={styles.sectionTitle}>Calls I can trace</h2>
          <ul className={styles.plainList}>
            {fits.map(({ text, href }) => (
              <li key={text}>
                {text}{" "}{href && <Link href={href} className="link">Read the note</Link>}
              </li>
            ))}
          </ul>
        </section>
        <section className={styles.detailsSpread} aria-labelledby="retell-price">
          <h2 id="retell-price" className={styles.sectionTitle}>Working together</h2>
          <div className={styles.termsCopy}>
            <p>The <Link href="/studio/integration" className="link">integration diagnostic</Link> covers one agent and one target system. The fixed fee is {DIAGNOSTIC.price}, paid up front. I send the report within {DIAGNOSTIC.deliveryDays} business days of receiving test access.</p>
            <p>The <Link href="/studio/agent-audit" className="link">agent audit</Link> covers up to {AUDIT.maxFlows} tool connections and checks access to their endpoints. It costs {AUDIT.price} and takes {AUDIT.deliveryDays} business days. Either fee credits toward a build starting within {CREDIT_DAYS} days.</p>
            <Link href="/studio#brief" className={styles.textLink}>Describe your project <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </div>
    </>
  );
}
