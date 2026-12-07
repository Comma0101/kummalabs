import Link from "next/link";
import { NAV } from "@/lib/studio-nav";
import { KOTA_URL, STUDIO_AUTHOR, STUDIO_EMAIL } from "@/lib/studio-site";
import { StudioWordmark } from "./StudioWordmark";
import styles from "./StudioShell.module.css";

export function StudioFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} ${styles.footerGrid}`}>
        <div className={styles.byline}>
          <Link href="/" className={styles.footerMark}><StudioWordmark /></Link>
          <p>Works by {STUDIO_AUTHOR}.</p>
        </div>
        <nav aria-label="Studio footer">
          <ul className={styles.footerLinks}>
            {NAV.map(({ href, label }) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
            <li><Link href="/orders">Order help</Link></li>
          </ul>
        </nav>
        <address className={styles.contact}>
          <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
          <a href={KOTA_URL}>KOTA restaurant line <span aria-hidden="true">↗</span></a>
        </address>
      </div>
    </footer>
  );
}
