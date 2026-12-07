import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import { AUDIT, BUILD_FROM, CREDIT_DAYS, DIAGNOSTIC } from "@/lib/studio-offer";
import { DiagnosticExcerpt } from "../DiagnosticExcerpt";
import { EngagementBrief, EngagementIntro } from "../Engagement";
import styles from "../services.module.css";

export const metadata: Metadata = {
  title: "Integration diagnostic",
  description: "Trace one agent or automation into one business system. Take away a report, the test scripts and a fixed quote for the work.",
  alternates: { canonical: "/services/integration" },
};

export default function IntegrationService() {
  return (
    <>
      <EngagementIntro
        title={DIAGNOSTIC.name}
        lead="Show me one example and the record you expected at the other end. I’ll test the handoff in your system, write up what happened and put a price on the work it needs."
        terms={[
          { label: "Fixed fee", value: DIAGNOSTIC.price },
          { label: "Delivery", value: `${DIAGNOSTIC.deliveryDays} business days from test access` },
          { label: "Scope", value: "One agent or automation, one target system" },
        ]}
        action={{ href: "#brief", label: "Describe your workflow" }}
        secondary={{ href: "#diagnostic", label: "What you receive" }}
      />

      <div className={styles.shell}>
        <section id="diagnostic" aria-labelledby="report-title" className={styles.evidenceSpread}>
          <div className={styles.reportIntro}>
            <h2 id="report-title" className={styles.sectionTitle}>Inside the report</h2>
            <p>Here’s a finding from my own phone-ordering system. I made the database reject a test order. The agent cleared the cart and sent a confirmation anyway.</p>
            <p>The report includes the result and a test for the repair. In this case, the cart should stay intact, the confirmation should be withheld and the failure should raise an alert.</p>
          </div>
          <DiagnosticExcerpt />
        </section>
        <section className={styles.detailsSpread} aria-labelledby="scope-title">
          <h2 id="scope-title" className={styles.sectionTitle}>The scope</h2>
          <div className={styles.termsCopy}>
            <p className={styles.largeCopy}>You keep the report and the test scripts. Your team can make the repair, or you can use my quote for the next milestone.</p>
            <details>
              <summary>What can we check?</summary>
              <p>A failing connection or a proposed one. Examples include writing a phone order to a database, adding a custom step to Make or n8n, or giving an assistant access to company data through MCP. If an existing product is a better fit, I’ll say why in the report.</p>
            </details>
            <details>
              <summary>What do I need to provide?</summary>
              <p>A test account or safe subset of production, the system’s API documentation, a few examples with personal details removed, and someone who can confirm what a correct result looks like.</p>
            </details>
            <details>
              <summary>What comes with a build?</summary>
              <p>Code in your accounts, duplicate and failure handling, an action log, acceptance tests and setup notes. We run the tests against your examples and walk through the handover together. The written scope sets the support terms and the price for each milestone.</p>
              <p>Vendor fees and hosting stay on your accounts. A new agent, additional target systems and later maintenance are scoped separately.</p>
            </details>
          </div>
        </section>
        <section id="pricing" className={styles.detailsSpread} aria-labelledby="price-title">
          <h2 id="price-title" className={styles.sectionTitle}>Fees</h2>
          <div className={styles.termsCopy}>
            <dl className={styles.priceIndex}>
              <div><dt>{DIAGNOSTIC.name}</dt><dd>{DIAGNOSTIC.price}</dd></div>
              <div><dt><Link className="link" href="/services/agent-audit">{AUDIT.name}</Link> <small>Up to {AUDIT.maxFlows} flows · {AUDIT.deliveryDays} business days</small></dt><dd>{AUDIT.price}</dd></div>
              <div><dt>Builds and integrations</dt><dd>From {BUILD_FROM}</dd></div>
            </dl>
            <p>Diagnostics and audits are paid up front. I credit either fee toward a build that starts within {CREDIT_DAYS} days. Builds are half up front, with the balance due by milestone.</p>
            <p>The diagnostic ends with the report. If the connection is infeasible, the report explains why and there’s no further payment.</p>
          </div>
        </section>
        <aside className={styles.related} aria-label="Related engineering work">
          <p>Related work</p>
          <Link href="/work/kota" className={styles.textLink}>KOTA phone ordering <span aria-hidden="true">→</span></Link>
          <Link href="/services/retell" className={styles.textLink}>Retell integrations <span aria-hidden="true">→</span></Link>
          <Link href="/work#outreach-pipeline" className={styles.textLink}>Outreach pipeline <span aria-hidden="true">→</span></Link>
          <Link href="/work#archon" className={styles.textLink}>ARCHON <span aria-hidden="true">→</span></Link>
        </aside>
      </div>
      <EngagementBrief title={`Write to ${STUDIO_AUTHOR}`} prompt="Which two systems are involved? A short description of one example is enough to start." />
    </>
  );
}
