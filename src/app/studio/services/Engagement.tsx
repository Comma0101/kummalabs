import Link from "next/link";
import { BriefForm } from "@/components/studio/BriefForm";
import { INQUIRY_MAILTO, STUDIO_EMAIL } from "@/lib/studio-site";
import { REPLY_DAYS } from "@/lib/studio-offer";
import styles from "./services.module.css";

type LinkTarget = { href: string; label: string };

type IntroProps = {
  title: string;
  lead: string;
  terms: { label: string; value: string }[];
  action: LinkTarget;
  secondary?: LinkTarget;
};

export function EngagementIntro({ title, lead, terms, action, secondary }: IntroProps) {
  return (
    <header className={`${styles.shell} ${styles.engagementIntro}`}>
      <Link href="/services" className={styles.backLink}><span aria-hidden="true">←</span> Engineering services</Link>
      <div className={styles.engagementTop}>
        <div>
          <h1 className={styles.detailTitle}>{title}</h1>
          <p className={styles.detailLead}>{lead}</p>
        </div>
        <div className={styles.booking}>
          <dl>
            {terms.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.actions}>
            <Link href={action.href} className={styles.primary}>{action.label} <span aria-hidden="true">↗</span></Link>
            {secondary && (
              <Link
                href={secondary.href}
                data-studio-event={secondary.href === "/work/sample-diagnostic" ? "sample_report_open" : undefined}
                className={styles.textLink}
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export function EngagementBrief({ title, prompt }: { title: string; prompt: string }) {
  return (
    <section id="brief" className={styles.intake}>
      <div className={`${styles.shell} ${styles.intakeGrid}`}>
        <div>
          <h2 className={styles.sectionTitle}>{title}</h2>
          <p>{prompt} I’ll reply within {REPLY_DAYS} business days.</p>
          <a href={INQUIRY_MAILTO} className={styles.textLink}>{STUDIO_EMAIL} <span aria-hidden="true">↗</span></a>
        </div>
        <BriefForm />
      </div>
    </section>
  );
}
