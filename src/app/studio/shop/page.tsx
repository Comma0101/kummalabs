import type { Metadata } from "next";
import { GroupedIndex } from "@/components/studio/catalogue/GroupedIndex";
import styles from "@/components/studio/catalogue/catalogue.module.css";
import { shopEntries } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Shop",
  description: "What you can buy or start from KummaLabs: three Hyprland themes, Cockpit, Game and Shuimo, at one price each, and KOTA's plans for restaurants.",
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
            Three Hyprland themes at one price, and a voice line for restaurants.
          </p>
        </div>
        <GroupedIndex list={shopEntries()} />
      </div>
    </section>
  );
}
