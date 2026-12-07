import type { Metadata } from "next";
import Link from "next/link";
import { AUDIT, BUILD_FROM, CREDIT_DAYS, DIAGNOSTIC, REPLY_DAYS } from "@/lib/studio-offer";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import { DiagnosticExcerpt } from "./DiagnosticExcerpt";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Engineering commissions",
  description: `Commission ${STUDIO_AUTHOR} to trace a failing integration, audit an agent’s tools or build a system. Inspect a recorded order trace and compare fees.`,
  alternates: { canonical: "/services" },
};

const commissions = [
  {
    name: DIAGNOSTIC.name,
    scope: "One agent or automation, one system it should talk to. Take away the reproduced finding, a test for the repair and a quote.",
    price: DIAGNOSTIC.price,
    timing: `${DIAGNOSTIC.deliveryDays} business days`,
    href: "/services/integration",
    link: "See diagnostic scope",
  },
  {
    name: AUDIT.name,
    scope: `One agent and up to ${AUDIT.maxFlows} tools it calls. I check what gets saved, what gets sent twice and where a failed action slips through.`,
    price: AUDIT.price,
    timing: `${AUDIT.deliveryDays} business days`,
    href: "/services/agent-audit",
    link: "See audit scope",
  },
  {
    name: "Builds and integrations",
    scope: "A new connection or a complete system, running in your accounts. We agree on the work, the price and how you’ll test it before I start.",
    price: `From ${BUILD_FROM}`,
    timing: "By milestone",
    href: "/#brief",
    link: "Describe your project",
  },
];

export default function Services() {
  return (
    <div className={styles.shell}>
      <header className={styles.opening}>
        <div className={styles.intro}>
          <h1 className={styles.title}>Engineering <span>commissions</span></h1>
          <div className={styles.introCopy}>
            <p className={styles.lead}>I’m {STUDIO_AUTHOR}. I connect the tools an agent calls to the records your business keeps. Give me one failed order or duplicate booking, and we can trace the handoff together.</p>
            <div className={styles.actions}>
              <Link href="/#brief" className={styles.primary}>Send a project brief <span aria-hidden="true">↗</span></Link>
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
          <li><Link href="/services/document-extraction" className={styles.textLink}>Document extraction <span aria-hidden="true">→</span></Link><p>Read a source document, check its fields and write the record.</p></li>
          <li><Link href="/services/retell" className={styles.textLink}>Retell voice integrations <span aria-hidden="true">→</span></Link><p>Connect what a caller asks for to the system that can carry it out.</p></li>
          <li><Link href="/agencies" className={styles.textLink}>Work for agencies <span aria-hidden="true">→</span></Link><p>Bring me into a client project for engineering and handover.</p></li>
        </ul>
      </section>

      <section className={styles.invitation}>
        <h2 className={styles.sectionTitle}>Write to {STUDIO_AUTHOR}</h2>
        <p>Tell me which systems are involved and what you expected them to do. I’ll reply within {REPLY_DAYS} business days.</p>
        <Link href="/#brief" className={styles.textLink}>Send a project brief <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}
