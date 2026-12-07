"use client";

import Link from "next/link";
import type { StaticImageData } from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Grow } from "../exhibit/Grow";
import styles from "./catalogue.module.css";

export type IndexRow = {
  slug: string;
  number: string;
  name: string;
  original?: string;
  line: string;
  year: number;
  color: string;
  price: string;
  live: boolean;
  href: string;
  image: StaticImageData;
  alt: string;
};

/**
 * The catalogue: one row per work. On a fine pointer the work's picture follows the pointer; keyboard
 * focus shows it beside the focused row. Touch screens and reduced motion get the plain list.
 */
export function IndexList({ rows }: { rows: IndexRow[] }) {
  const [canFollow, setCanFollow] = useState(false);
  const [active, setActive] = useState<IndexRow | null>(null);
  const figure = useRef<HTMLElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const at = useRef({ x: 0, y: 0 });
  const frame = useRef(0);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanFollow(fine.matches && !calm.matches);
    update();
    fine.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      calm.removeEventListener("change", update);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function place() {
    const el = figure.current;
    if (!el) return;
    at.current.x += (target.current.x - at.current.x) * 0.18;
    at.current.y += (target.current.y - at.current.y) * 0.18;
    el.style.transform = `translate3d(${at.current.x}px, ${at.current.y}px, 0) rotate(-2deg)`;
    if (Math.abs(target.current.x - at.current.x) + Math.abs(target.current.y - at.current.y) > 0.5) {
      frame.current = requestAnimationFrame(place);
    }
  }

  function follow(x: number, y: number, jump = false) {
    const el = figure.current;
    const width = el?.offsetWidth ?? 360;
    const height = el?.offsetHeight ?? 203;
    target.current = {
      x: Math.min(Math.max(x + 28, 12), window.innerWidth - width - 12),
      y: Math.min(Math.max(y - height / 2, 12), window.innerHeight - height - 12),
    };
    if (jump) at.current = { ...target.current };
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(place);
  }

  return (
    <>
      <ol className={styles.index} data-catalogue onPointerLeave={() => setActive(null)}>
        {rows.map((row) => (
          <li key={row.slug}>
            <Link
              href={row.href}
              className={styles.row}
              style={{ "--work": row.color } as CSSProperties}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                setActive(row);
                follow(event.clientX, event.clientY, active === null);
              }}
              onPointerMove={(event) => { if (event.pointerType === "mouse") follow(event.clientX, event.clientY); }}
              onFocus={(event) => {
                if (!canFollow || !event.currentTarget.matches(":focus-visible")) return;
                const box = event.currentTarget.getBoundingClientRect();
                setActive(row);
                follow(box.left + box.width * 0.55, box.top + box.height / 2, true);
              }}
              onBlur={() => setActive(null)}
            >
              <span className={styles.number}>{row.number}</span>
              <span className={styles.name} data-name>
                {row.name}
                {row.original && <span className={styles.original} lang="zh-Hans">{row.original}</span>}
              </span>
              <span className={styles.line}>{row.line}</span>
              <span className={styles.year}>{row.year}</span>
              <span className={styles.price}>
                <span className={row.live ? styles.light : styles.ring} aria-hidden="true" />
                {row.price}
              </span>
            </Link>
          </li>
        ))}
      </ol>
      {canFollow && active && (
        <figure ref={figure} className={styles.follower} data-follower aria-hidden="true"
          style={{ "--work": active.color,
            transform: `translate3d(${at.current.x}px, ${at.current.y}px, 0) rotate(-2deg)` } as CSSProperties}>
          <Grow slug={active.slug}>
            {/* eslint-disable-next-line @next/next/no-img-element -- already-sized static capture, shown only on hover */}
            <img src={active.image.src} alt="" width={active.image.width} height={active.image.height} />
          </Grow>
        </figure>
      )}
    </>
  );
}
