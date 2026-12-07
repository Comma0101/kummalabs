import Link from "next/link";
import type { CatalogueEntry } from "@/lib/catalogue";
import styles from "./exhibit.module.css";

export type ExhibitAction = { label: string; href: string; detail?: string } | { label: string; disabled: true };

const STATUS: Record<CatalogueEntry["status"], string> = { "on-sale": "● On sale", plans: "● Plans", preview: "○ Preview" };

/** The museum label beside each exhibit: number, name, what it is, specs and one action. */
export function LabelCard({ entry, total, action }: { entry: CatalogueEntry; total: number; action: ExhibitAction }) {
  return (
    <aside className={styles.label} data-label aria-labelledby="exhibit-title">
      <p className={styles.no}>No. {entry.number} of {String(total).padStart(2, "0")} · {STATUS[entry.status]}</p>
      <h1 id="exhibit-title" className={styles.name}>
        {entry.name}
        {entry.original && <span className={styles.original} lang="zh-Hans">{entry.original}</span>}
      </h1>
      <p className={styles.kind}>{entry.kind}, {entry.year}</p>
      <dl className={styles.specs}>
        {entry.specs.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      {"disabled" in action ? (
        <span className={styles.action} data-action aria-disabled="true">{action.label}</span>
      ) : (
        <Link className={styles.action} data-action href={action.href}>
          <span>{action.label}</span>
          <span aria-hidden="true">{action.detail ?? "→"}</span>
        </Link>
      )}
    </aside>
  );
}
