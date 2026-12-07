import type { Metadata } from "next";
import { IndexList } from "@/components/studio/catalogue/IndexList";
import { indexRows } from "@/components/studio/catalogue/rows";
import styles from "@/components/studio/catalogue/catalogue.module.css";
import { entries } from "@/lib/catalogue";
import { STUDIO_AUTHOR } from "@/lib/studio-site";

export const metadata: Metadata = {
  title: { absolute: `KummaLabs — Works by ${STUDIO_AUTHOR}` },
  alternates: { canonical: "/" },
};

export default function StudioHome() {
  return (
    <section className={styles.hero} aria-labelledby="catalogue-title">
      <div className="grid" aria-hidden="true" />
      <div className="studio-wrap">
        <div className={styles.top}>
          <h1 id="catalogue-title" className={styles.title}>Works by<br /><i>Kumma</i> Wu</h1>
          <p className={styles.note}>
            <b>Catalogue · 2025–2026</b>
            Software objects, made and used by one engineer. Some are for sale.
          </p>
        </div>
        <IndexList rows={indexRows(entries)} />
      </div>
    </section>
  );
}
