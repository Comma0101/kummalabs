import type { Metadata } from "next";
import { AUDIT, CREDIT_DAYS } from "@/lib/studio-offer";
import { DiagnosticExcerpt } from "../DiagnosticExcerpt";
import { EngagementBrief, EngagementIntro } from "../Engagement";
import styles from "../services.module.css";

export const metadata: Metadata = {
  title: "Agent reliability audit",
  description: `Find out why an agent confirms missing records or repeats actions. Audit up to ${AUDIT.maxFlows} tools or integrations for ${AUDIT.price}, with a written fix plan.`,
  alternates: { canonical: "/services/agent-audit" },
};

const checks = [
  ["Did the record get saved?", "I compare the reply with the tool result and the record in your system. A missing write should leave a visible trace."],
  ["What happens on the second attempt?", "I repeat an agreed action and count the resulting orders, bookings or messages."],
  ["Who can call the tools?", "The endpoints in scope should refuse an unauthenticated request before taking a business action."],
];

export default function AgentAuditService() {
  return (
    <>
      <EngagementIntro
        title="Agent reliability audit"
        lead="A caller was told the order went through. Nobody in the kitchen can find it. I follow the call through the tools your agent uses and compare what it said with what each system actually recorded."
        terms={[
          { label: "Fixed fee", value: AUDIT.price },
          { label: "Delivery", value: `${AUDIT.deliveryDays} business days` },
          { label: "Scope", value: `One agent and up to ${AUDIT.maxFlows} tools or integrations` },
        ]}
        action={{ href: "#brief", label: "Request an audit" }}
        secondary={{ href: "#checks", label: "What I check" }}
      />
      <div className={styles.shell}>
        <section aria-labelledby="case-title" className={styles.evidenceSpread}>
          <div className={styles.reportIntro}>
            <h2 id="case-title" className={styles.sectionTitle}>An order that went missing</h2>
            <p>This happened in a test of KOTA, my own phone-ordering system. The save failed. The agent emptied the cart and sent a confirmation to the test messaging service.</p>
            <p>The report sets out a test for the proposed repair. When the database refuses an order, the cart should stay intact and the system should raise an alert before anything reaches the caller.</p>
          </div>
          <DiagnosticExcerpt />
        </section>
        <section id="checks" className={styles.detailsSpread} aria-labelledby="checks-title">
          <h2 id="checks-title" className={styles.sectionTitle}>What I check</h2>
          <div className={styles.termsCopy}>
            <p className={styles.largeCopy}>We agree on the tools and the expected result in writing. Then I run the checks against your test data.</p>
            <dl className={styles.checkList}>
              {checks.map(([name, body]) => <div key={name}><dt>{name}</dt><dd>{body}</dd></div>)}
            </dl>
            <p>You get the findings, the evidence and a fixed quote for each group of repairs. The audit is paid in advance. I credit its fee toward a build that starts within {CREDIT_DAYS} days.</p>
          </div>
        </section>
      </div>
      <EngagementBrief title="Request an audit" prompt="Tell me what the agent said, the tool it called and what you expected to find." />
    </>
  );
}
