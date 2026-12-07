import type { Metadata } from "next";
import Link from "next/link";
import { BriefForm } from "@/components/studio/BriefForm";
import { Inspector } from "@/components/studio/Inspector";
import { ARCH_HYPRLAND_COMMAND, SHUIMO_SETUP_COMMAND } from "@/lib/studio-desktop-setup";
import { DIAGNOSTIC, REPLY_DAYS } from "@/lib/studio-offer";
import { STUDIO_AUTHOR, STUDIO_EMAIL } from "@/lib/studio-site";
import { DesktopLineup } from "./DesktopLineup";
import styles from "./home.module.css";

const title = `KummaLabs — Hyprland desktops and engineering by ${STUDIO_AUTHOR}`;
const description = `Writing, gaming and trading desktops by ${STUDIO_AUTHOR}. Explore the three workspaces, the one-command setup paths for Arch and Shuimo, and the studio’s engineering commissions.`;
const share = { url: "/kummalabs-studio.png", width: 1200, height: 630, alt: "KummaLabs writing, gaming and trading workspaces for Hyprland" };
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "KummaLabs", url: "/", title, description, images: [share] },
  twitter: { card: "summary_large_image", title, description, images: [share.url] },
};

export default function StudioHome() {
  return (
    <>
      <DesktopLineup />
      <section id="setup" className={`studio-wrap ${styles.setup}`} aria-labelledby="setup-title">
        <header className={styles.setupHead}>
          <h2 id="setup-title">Setup &amp; switching</h2>
          <Link href="/products/setup" className={styles.textLink} data-studio-event="explore_setup">Read the setup guide <span aria-hidden="true">→</span></Link>
        </header>
        <dl className={styles.setupSteps}>
          <div>
            <dt><Link href="/products/setup#hyprland">Install Hyprland on Arch <span aria-hidden="true">→</span></Link></dt>
            <dd><code>{ARCH_HYPRLAND_COMMAND}</code><p>Arch’s package manager installs the compositor and its dependencies.</p></dd>
          </div>
          <div>
            <dt><Link href="/products/setup#shuimo">Set up the Shuimo pilot <span aria-hidden="true">→</span></Link></dt>
            <dd><code>{SHUIMO_SETUP_COMMAND}</code><p>Run it inside the unpacked writing edition. Review its changes and confirm.</p></dd>
          </div>
          <div>
            <dt><Link href="/products/setup#picker">Switch installed profiles <span aria-hidden="true">→</span></Link></dt>
            <dd><span className={styles.keys}><kbd>Super</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd></span><p>Open the desktop picker, search by name and press Enter to apply your choice.</p></dd>
          </div>
        </dl>
      </section>
      <section id="services" className={styles.caseBand} aria-labelledby="case-title" data-studio-placement="specimen">
        <div className={`studio-wrap ${styles.caseInner}`}>
          <div className={styles.caseIntro}>
            <p className={styles.context}>Engineering <span aria-hidden="true">/</span> KOTA</p>
            <h2 id="case-title">The order that never reached the database.</h2>
            <p>Our phone agent sent a confirmation after an order failed to save. The outgoing message still had a place for an order number.</p>
            <Link href="/work/sample-diagnostic" className={styles.textLink} data-studio-event="sample_report_open">Read the diagnostic <span aria-hidden="true">→</span></Link>
            <p className={styles.caseTerms}><Link href="/services/integration#diagnostic">{DIAGNOSTIC.name} · {DIAGNOSTIC.price} · {DIAGNOSTIC.deliveryDays} business days</Link></p>
          </div>
          <figure className={styles.callTrace}>
            <dl>
              <div><dt>Database save</dt><dd>None</dd></div>
              <div><dt>Reference in the text message</dt><dd>#N/A</dd></div>
            </dl>
            <figcaption>KOTA · Internal test with a synthetic order</figcaption>
          </figure>
        </div>
      </section>
      <section id="work" className={`studio-wrap ${styles.archive}`} aria-labelledby="archive-title">
        <header className={styles.archiveHead}>
          <h2 id="archive-title">Work &amp; notes</h2>
          <Link href="/work" className={styles.textLink}>Project archive <span aria-hidden="true">→</span></Link>
        </header>
        <div id="agents" className={styles.index}>
          <Link href="/work/kota"><span>Case study</span><strong>A restaurant phone line in English and Mandarin</strong><b aria-hidden="true">→</b></Link>
          <Link href="/work/menu-validation"><span>Recorded run</span><strong>The menu test that caught “Mango Pudding”</strong><b aria-hidden="true">→</b></Link>
          <Link href="/notes/duplicate-tool-calls"><span>Engineering note</span><strong>One request, five bookings</strong><b aria-hidden="true">→</b></Link>
        </div>
        <details className={styles.inspector}>
          <summary>Inspect the menu validation</summary>
          <Inspector />
        </details>
      </section>
      <section id="brief" className={styles.contact} aria-labelledby="brief-title">
        <div className={`studio-wrap ${styles.contactInner}`}>
          <div>
            <p className={styles.context}>Project inquiries</p>
            <h2 id="brief-title">Write to<br />{STUDIO_AUTHOR}.</h2>
            <p className={styles.contactLead}>Tell me where the work gets stuck and what you need to happen. I’ll reply within {REPLY_DAYS} business days.</p>
            <a className={styles.textLink} href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL} <span aria-hidden="true">↗</span></a>
            <p id="process" className={styles.process}>We agree on the price, the deliverables and the acceptance tests before work starts.</p>
            <Link id="agencies" href="/agencies" className={styles.textLink}>Agency projects <span aria-hidden="true">→</span></Link>
          </div>
          <BriefForm />
        </div>
      </section>
    </>
  );
}
