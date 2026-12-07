import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import { REPLY_DAYS } from "@/lib/studio-offer";
import { EngagementIntro } from "../services/Engagement";
import styles from "../services/services.module.css";

export const metadata: Metadata = {
  title: "Engineering for agencies",
  description: `Hire ${STUDIO_AUTHOR} for a defined piece of an agency project. Your team owns the client relationship and reviews the code, tests and handover in your repository.`,
  alternates: { canonical: "/agencies" },
};

const commissions = [
  ["Integrations", "The code behind a call or a form. Read a record, make the agreed change and handle a repeated or failed request."],
  ["Failure testing", "Give me an existing agent and a few outcomes you need it to get right. I return the test results, the findings and proposed repairs."],
  ["Document extraction", "Turn PDFs or photos into records and flag fields that need someone to check the source."],
  ["Mandarin call flows", "Conversation design and test calls by a native speaker for agents that handle Mandarin calls."],
];

export default function Agencies() {
  return (
    <>
      <EngagementIntro
        title="Engineering for agencies"
        lead="You manage the client. I take on an agreed piece of the build, put the code in your repository and walk your team through it. I join a client call when you invite me."
        terms={[
          { label: "Contact", value: `${STUDIO_AUTHOR}, engineer` },
          { label: "Engagement", value: "Fixed price per agreed milestone" },
          { label: "First reply", value: `Within ${REPLY_DAYS} business days` },
        ]}
        action={{ href: "/#brief", label: "Send a requirement" }}
        secondary={{ href: "/work/sample-diagnostic", label: "Read a sample diagnostic report" }}
      />
      <div className={styles.shell}>
        <section className={styles.detailsSpread} aria-labelledby="agency-commissions">
          <h2 id="agency-commissions" className={styles.sectionTitle}>Work I can take on</h2>
          <dl className={styles.checkList}>
            {commissions.map(([name, body]) => (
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
        <section className={styles.directory} aria-labelledby="agency-samples">
          <h2 id="agency-samples" className={styles.sectionTitle}>Work you can inspect</h2>
          <ul>
            <li><Link href="/work/sample-diagnostic" className={styles.textLink}>The order-flow diagnostic <span aria-hidden="true">→</span></Link><p>Five findings in one phone-order flow. Three appear in full, with recorded evidence and an acceptance test.</p></li>
            <li><Link href="/work/menu-validation" className={styles.textLink}>A recorded menu check <span aria-hidden="true">→</span></Link><p>The actual output from checking one synthetic menu.</p></li>
            <li><Link href="/services/retell" className={styles.textLink}>A Retell backend <span aria-hidden="true">→</span></Link><p>Signed calls, ordering rules and a database that can receive the same call twice.</p></li>
            <li><Link href="/work/kota" className={styles.textLink}>KOTA <span aria-hidden="true">→</span></Link><p>Phone ordering in English and Mandarin, from the menu lookup to a confirmed record.</p></li>
          </ul>
        </section>
        <div className={styles.related}>
          <Link href="/#brief" className={styles.textLink}>Send a requirement <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </>
  );
}
