import Link from "next/link";
import { KOTA_URL, STUDIO_AUTHOR, STUDIO_EMAIL } from "@/lib/studio-site";
import { StudioWordmark } from "./StudioWordmark";
import styles from "./StudioShell.module.css";

export function StudioFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.colophon}>
          <div className={styles.byline}>
            <Link href="/" className={styles.footerMark}><StudioWordmark /></Link>
            <p>Software and engineering by {STUDIO_AUTHOR}.</p>
          </div>
          <address className={styles.contact}>
            <a className={styles.supportLink} href={`mailto:${STUDIO_EMAIL}`}>
              <span>Product and order questions</span>
              <strong>{STUDIO_EMAIL}</strong>
            </a>
            <Link className={styles.projectLink} href="/#brief">Send a project brief <span aria-hidden="true">→</span></Link>
          </address>
        </div>
        <div className={styles.index}>
          <nav aria-label="Studio footer">
            <ul className={styles.footerLinks}>
              <li><Link href="/products">Desktop shop</Link></li>
              <li><Link href="/orders">Order help</Link></li>
              <li><Link href="/products/setup">Desktop setup</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/work">Work</Link></li>
              <li><Link href="/notes">Notes</Link></li>
              <li><Link href="/agencies">For agencies</Link></li>
            </ul>
          </nav>
          <a className={styles.kotaLink} href={KOTA_URL}>KOTA restaurant pilot <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </footer>
  );
}
