import type { Metadata } from "next";
import Link from "next/link";
import { AUDIT, BUILD_FROM, CREDIT_DAYS, DIAGNOSTIC, REPLY_DAYS } from "@/lib/studio-offer";
import { BriefForm } from "@/components/studio/BriefForm";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import { DiagnosticExcerpt } from "./DiagnosticExcerpt";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Custom work",
  description: `Commission ${STUDIO_AUTHOR} to trace a failing integration, audit an agent’s tools or build a system. Inspect a recorded order trace and compare fees.`,
  alternates: { canonical: "/studio" },
};

const agencyWork = [
  ["Integrations", "The code behind a call or a form. Read a record, make the agreed change and handle a repeated or failed request."],
  ["Failure testing", "Give me an existing agent and a few outcomes you need it to get right. I return the test results, the findings and proposed repairs."],
  ["Document extraction", "Turn PDFs or photos into records and flag fields that need someone to check the source."],
  ["Mandarin call flows", "Conversation design and test calls by a native speaker for agents that handle Mandarin calls."],
];

const commissions = [
  {
    name: DIAGNOSTIC.name,
    scope: "One agent or automation, one system it should talk to. Take away the reproduced finding, a test for the repair and a quote.",
    price: DIAGNOSTIC.price,
    timing: `${DIAGNOSTIC.deliveryDays} business days`,
    href: "/studio/integration",
    link: "See diagnostic scope",
  },
  {
    name: AUDIT.name,
    scope: `One agent and up to ${AUDIT.maxFlows} tools it calls. I check what gets saved, what gets sent twice and where a failed action slips through.`,
    price: AUDIT.price,
    timing: `${AUDIT.deliveryDays} business days`,
    href: "/studio/agent-audit",
    link: "See audit scope",
  },
  {
    name: "Builds and integrations",
    scope: "A new connection or a complete system, running in your accounts. We agree on the work, the price and how you’ll test it before I start.",
    price: `From ${BUILD_FROM}`,
    timing: "By milestone",
    href: "#brief",
    link: "Describe your project",
  },
];

export default function Services() {
  return (
    <div className={styles.shell}>
      <header className={styles.opening}>
        <div className={styles.intro}>
          <h1 className={styles.title}>Custom <span>work</span></h1>
          <div className={styles.introCopy}>
            <p className={styles.lead}>I’m {STUDIO_AUTHOR}. I connect the tools an agent calls to the records your business keeps. Give me one failed order or duplicate booking, and we can trace the handoff together.</p>
            <div className={styles.actions}>
              <Link href="#brief" className={styles.primary}>Send a project brief <span aria-hidden="true">↗</span></Link>
              <a href="#fees" className={styles.textLink}>Scopes and fees <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
        <DiagnosticExcerpt />
      </header>

      <section id="fees" className={styles.feeSection} aria-labelledby="fee-title">
        <div className={styles.feeHeading}>
          <h2 id="fee-title" className={styles.sectionTitle}>Scopes &amp; fees</h2>
          <p>The diagnostic and audit are fixed-fee jobs. I credit either fee toward a build that starts within {CREDIT_DAYS} days.</p>
        </div>
        <div className={styles.feeList}>
          {commissions.map((job) => (
            <article key={job.href} className={styles.offer}>
              <div>
                <h3>{job.name}</h3>
                <p>{job.scope}</p>
                <Link href={job.href} className={styles.textLink}>{job.link} <span aria-hidden="true">→</span></Link>
              </div>
              <div className={styles.offerTerms}>
                <strong>{job.price}</strong>
                <span>{job.timing}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.directory} aria-labelledby="practice-title">
        <h2 id="practice-title" className={styles.sectionTitle}>Areas of practice</h2>
        <ul>
          <li><Link href="/studio/document-extraction" className={styles.textLink}>Document extraction <span aria-hidden="true">→</span></Link><p>Read a source document, check its fields and write the record.</p></li>
          <li><Link href="/studio/retell" className={styles.textLink}>Retell voice integrations <span aria-hidden="true">→</span></Link><p>Connect what a caller asks for to the system that can carry it out.</p></li>
          <li><Link href="#agencies" className={styles.textLink}>Work for agencies <span aria-hidden="true">→</span></Link><p>Bring me into a client project for engineering and handover.</p></li>
        </ul>
      </section>

      <div id="agencies" className={styles.agencies}>
        <h2 className={styles.sectionTitle}>For agencies</h2>
        <p className={styles.lead}>You manage the client. I take on an agreed piece of the build, put the code in your repository and walk your team through it. I join a client call when you invite me.</p>
        <section className={styles.detailsSpread} aria-labelledby="agency-commissions">
          <h2 id="agency-commissions" className={styles.sectionTitle}>Work I can take on</h2>
          <dl className={styles.checkList}>
            {agencyWork.map(([name, body]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{body}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className={styles.detailsSpread} aria-labelledby="agency-terms">
          <h2 id="agency-terms" className={styles.sectionTitle}>The arrangement</h2>
          <div className={styles.termsCopy}>
            <p className={styles.largeCopy}>Send the requirement as your client gave it to you. I’ll come back with questions or a written scope.</p>
            <details>
              <summary>Review and handover</summary>
              <p>We agree on the deliverables, exclusions, tests, dates and price in writing. You run the acceptance tests before showing each milestone to your client. You receive source in your repository or your client’s, the test instructions, setup notes and a sample action log. The scope spells out ownership and any reusable parts.</p>
            </details>
            <details>
              <summary>Platform experience</summary>
              <p>I write the code a platform calls through a webhook or API. My own Retell backend has run in typed tests, with live-call testing still pending. I have yet to deliver a client agent on Retell, Vapi, Make, n8n or GoHighLevel. If your platform needs configuration, we agree who handles it and price any learning time up front.</p>
            </details>
            <details>
              <summary>Availability and references</summary>
              <p>KummaLabs is a one-engineer studio. I work asynchronously, reply within {REPLY_DAYS} business days and agree to dates per milestone. Around-the-clock support is outside that arrangement.</p>
              <p>This would be my first agency engagement. KOTA began as a paid project for a US restaurant point-of-sale company. The case study and the internal diagnostic below show the work you can inspect today.</p>
            </details>
          </div>
        </section>
      </div>

      <section id="brief" className={styles.invitation} aria-labelledby="brief-title">
        <h2 id="brief-title" className={styles.sectionTitle}>Write to {STUDIO_AUTHOR}</h2>
        <p>Tell me which systems are involved and what you expected them to do. I’ll reply within {REPLY_DAYS} business days.</p>
        <BriefForm />
      </section>
    </div>
  );
}
