import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { Grow } from "../exhibit/Grow";
import type { indexRows } from "./rows";
import styles from "./catalogue.module.css";

type IndexRow = ReturnType<typeof indexRows>[number];

export function IndexList({ rows }: { rows: IndexRow[] }) {
  return (
    <ul className={styles.index} data-catalogue>
      {rows.map((row) => (
        <li key={row.slug} className={styles.item} data-work={row.slug}
          style={{ "--work": row.color } as CSSProperties}>
          <Link href={row.href} className={styles.product}>
            <Grow slug={row.slug}>
              <div className={styles.cover}>
                <Image src={row.image} alt={row.alt} className={styles.art}
                  sizes="(max-width: 43rem) 94vw, (max-width: 90rem) 32vw, 435px" />
              </div>
            </Grow>
            <div className={styles.copy}>
              {row.task && (
                <p className={styles.task}>
                  {row.task}
                  {row.slug === "game" && <span>Sample readings</span>}
                </p>
              )}
              <h3 className={styles.name} data-name>
                {row.name}
                {row.original && <span lang="zh-Hans">{row.original}</span>}
                <ArrowUpRight size={21} strokeWidth={1.6} aria-hidden="true" />
              </h3>
              <p className={styles.line}>{row.line}</p>
            </div>
          </Link>
          <div className={styles.bottom}>
            <div className={styles.terms}>
              {row.terms.price && <b>{row.terms.price}</b>}
              <span>{row.terms.status}</span>
            </div>
            {row.terms.href && (
              <Link href={row.terms.href} className={styles.order}
                aria-label={`${row.terms.action} · ${row.name} ${row.terms.price}`}
                data-studio-event={row.slug === "kota" ? undefined : "buy_open"}>
                {row.terms.action}<ArrowRight aria-hidden="true" strokeWidth={1.6} size={16} />
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
