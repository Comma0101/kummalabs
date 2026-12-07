import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import { work } from "@/lib/studio-work";
import record from "./kota-record.webp";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Project archive",
  description: `Engineering by ${STUDIO_AUTHOR}. Inspect the KOTA order path, a recorded menu check and the studio’s own diagnostic reports.`,
  alternates: { canonical: "/work" },
};

const kota = work.find((entry) => entry.id === "kota");
const files = work.filter((entry) => entry.id !== "kota");

export default function WorkPage() {
  return (
    <div className={`studio-wrap ${styles.archive}`}>
      <header className={styles.mast}>
        <h1>Project archive</h1>
        <p>KOTA began as a paid commission for a restaurant point-of-sale company. The other files here come from the studio’s prototypes, internal tools and open-source work.</p>
      </header>

      {kota && (
        <section id={kota.id} className={styles.feature} aria-labelledby="kota-title">
          <div className={styles.intro}>
            <p className={styles.category}>Restaurant phone ordering · English and Mandarin</p>
            <h2 id="kota-title">{kota.name}</h2>
            <ol className={styles.orderPath} aria-label="KOTA order path">
              <li>Call</li><li>Menu</li><li>Order</li><li>SMS</li>
            </ol>
            <p>A caller chooses a language and a dish. KOTA checks the restaurant’s menu and saves the order. Pressing 0 transfers the call to a person.</p>
            <Link href={kota.link?.href ?? "/work/kota"} className={styles.action}>Read the KOTA case study <span aria-hidden="true">→</span></Link>
          </div>
          <a href="/KummaLabs-KOTA-case-study.pdf" className={styles.document} aria-label="Open the KOTA case study PDF">
            <figure>
              <div className={styles.mount}>
                <Image
                  src={record}
                  alt="Preview of the KOTA case study covering its order flow, engineering decisions and scope."
                  unoptimized
                  preload
                />
              </div>
              <figcaption><span className={styles.fileLink}>KOTA · One-page PDF <span aria-hidden="true">↗</span></span></figcaption>
            </figure>
          </a>
        </section>
      )}

      <div className={styles.index}>
        {files.map((entry) => (
          <article key={entry.id} id={entry.id} className={styles.record}>
            <div className={styles.identity}>
              <p className={styles.category}>{entry.status}</p>
              <h2>{entry.name}</h2>
            </div>
            <div className={styles.body}>
              <p>{entry.does}</p>
              <details>
                <summary>Implementation and evidence</summary>
                <p>{entry.built}</p>
                <p>{entry.evidence}</p>
              </details>
              {entry.link && (
                entry.link.href.startsWith("/") ? (
                  <Link href={entry.link.href} className={styles.fileLink}>{entry.link.label} <span aria-hidden="true">→</span></Link>
                ) : (
                  <a href={entry.link.href} className={styles.fileLink}>{entry.link.label} <span aria-hidden="true">↗</span></a>
                )
              )}
            </div>
          </article>
        ))}
      </div>
      <footer className={styles.contact}>
        <Link href="/studio" data-studio-event="explore_services" className={styles.fileLink}>See engineering services and fees <span aria-hidden="true">→</span></Link>
        <Link href="/studio#brief" className={styles.fileLink}>Send {STUDIO_AUTHOR} a project brief <span aria-hidden="true">↗</span></Link>
      </footer>
    </div>
  );
}
