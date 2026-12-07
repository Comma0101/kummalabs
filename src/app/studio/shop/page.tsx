import type { Metadata } from "next";
import { IndexList } from "@/components/studio/catalogue/IndexList";
import { indexRows } from "@/components/studio/catalogue/rows";
import styles from "@/components/studio/catalogue/catalogue.module.css";
import { shopEntries } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Shop",
  description: "What you can buy or start today from KummaLabs: KOTA's plans for restaurants and the Shuimo writing desk.",
  alternates: { canonical: "/shop" },
};

export default function Shop() {
  return (
    <section className={styles.hero} aria-labelledby="shop-title">
      <div className="grid" aria-hidden="true" />
      <div className="studio-wrap">
        <div className={styles.top}>
          <h1 id="shop-title" className={styles.title}>Shop</h1>
          <p className={styles.note}>
            <b>On sale · {shopEntries().length} works</b>
            What you can buy or start today.
          </p>
        </div>
        <IndexList rows={indexRows(shopEntries())} />
      </div>
    </section>
  );
}
