import Link from "next/link";
import { ArrowUpRight, LayoutGrid, Rows2 } from "lucide-react";
import { catalogueGroups, type CatalogueEntry } from "@/lib/catalogue";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import { IndexList } from "./IndexList";
import { indexRows } from "./rows";
import styles from "./catalogue.module.css";

export function GroupedIndex({ list, compact = false }: { list: CatalogueEntry[]; compact?: boolean }) {
  const groups = catalogueGroups(list);
  const themes = groups.find((group) => group.id === "themes");
  const voice = groups.find((group) => group.id === "voice");
  const themeRows = indexRows(themes?.entries ?? []);
  const firstPrice = themeRows[0]?.terms.price;
  const commonPrice = firstPrice && themeRows.every((row) => row.terms.price === firstPrice) ? firstPrice : undefined;
  return (
    <div className={styles.groups}>
      {themes && (
        <section className={styles.themes} aria-labelledby="group-themes">
          <div className={styles.head}>
            <div>
              <h2 id="group-themes">Individual themes</h2>
              <p>{commonPrice ? <><strong>{commonPrice} each</strong> · {themes.note}</> : "For an existing Hyprland setup"}</p>
            </div>
            <fieldset className={styles.layout}>
              <legend className="sr-only">Theme listing layout</legend>
              <label title="Gallery view">
                <input type="radio" className="sr-only" name="layout" value="gallery" defaultChecked={!compact} aria-label="Gallery view" />
                <LayoutGrid size={18} strokeWidth={1.65} aria-hidden="true" />
              </label>
              <label title="List view">
                <input type="radio" className="sr-only" name="layout" value="list" defaultChecked={compact} aria-label="List view" />
                <Rows2 size={19} strokeWidth={1.65} aria-hidden="true" />
              </label>
            </fieldset>
          </div>
          <IndexList rows={themeRows} />
        </section>
      )}
      {voice && (
        <section className={styles.voice} aria-labelledby="group-voice">
          <div className={styles.head}>
            <h2 id="group-voice">For restaurants</h2>
          </div>
          <IndexList rows={indexRows(voice.entries)} />
        </section>
      )}
      <aside className={styles.services}>
        <p>Need something built for you?</p>
        <Link href="/studio">Work with {STUDIO_AUTHOR} <ArrowUpRight size={19} strokeWidth={1.65} aria-hidden="true" /></Link>
      </aside>
    </div>
  );
}
