import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { entries, type CatalogueEntry } from "@/lib/catalogue";
import { Grow } from "./Grow";
import { LabelCard, type ExhibitAction } from "./LabelCard";
import styles from "./exhibit.module.css";

/**
 * A work on its wall: the framed picture lit in the work's colour, a caption, the label card, then the
 * work's own sections. `artwork` replaces the picture when a work is better shown live (KOTA's transcript).
 */
export function Exhibit({ entry, picture, quote, action, artwork, children }: {
  entry: CatalogueEntry;
  picture: { image: StaticImageData; alt: string };
  quote: string;
  action: ExhibitAction;
  artwork?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <article className={styles.exhibit} style={{ "--work": entry.color } as CSSProperties}>
      <section className={styles.wall} aria-label={`${entry.name} on the wall`}>
        <p className={styles.trail}>
          <Link href="/">← Index</Link>
          <span>No. {entry.number} of {String(entries.length).padStart(2, "0")}</span>
        </p>
        <div className={styles.frame}>
          <Grow slug={entry.slug}>
            {artwork ?? (
              <Image src={picture.image} alt={picture.alt} priority sizes="(max-width: 72rem) 100vw, 64rem" className={styles.picture} />
            )}
          </Grow>
        </div>
        <p className={styles.caption}>
          <q>{quote}</q>
          <span>{entry.caption}</span>
        </p>
        <LabelCard entry={entry} total={entries.length} action={action} />
      </section>
      {children}
    </article>
  );
}

/** One block under the wall: a mono kicker and heading on the left, the content on the right. */
export function Section({ id, kicker, title, wide = false, children }: { id?: string; kicker: string; title: ReactNode; wide?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`${styles.section} ${wide ? styles.wide : ""}`} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className={styles.sectionHead}>
        <p className={styles.kicker}>{kicker}</p>
        <h2 id={id ? `${id}-title` : undefined} className={styles.sectionTitle}>{title}</h2>
      </div>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}
