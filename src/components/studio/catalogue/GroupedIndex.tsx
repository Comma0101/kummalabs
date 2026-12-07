import { catalogueGroups, type CatalogueEntry } from "@/lib/catalogue";
import { IndexList } from "./IndexList";
import { indexRows } from "./rows";
import styles from "./catalogue.module.css";

/** The catalogue index in its groups: KOTA's voice line, then the Hyprland themes, each under its own heading. */
export function GroupedIndex({ list }: { list: CatalogueEntry[] }) {
  return (
    <div className={styles.groups}>
      {catalogueGroups(list).map((group) => (
        <section key={group.id} className={styles.group} aria-labelledby={`group-${group.id}`}>
          <h2 id={`group-${group.id}`} className={styles.groupHead}>
            <span>{group.title}</span>
            <span>{group.note}</span>
          </h2>
          <IndexList rows={indexRows(group.entries)} />
        </section>
      ))}
    </div>
  );
}
