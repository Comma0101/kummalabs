"use client";

import Link from "next/link";
import { LifeBuoy } from "lucide-react";
import { useSelectedLayoutSegments } from "next/navigation";
import { useEffect, useRef } from "react";
import { NAV, navCurrent } from "@/lib/studio-nav";
import { StudioWordmark } from "./StudioWordmark";
import styles from "./StudioShell.module.css";

export function StudioHeader() {
  const segments = useSelectedLayoutSegments();
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const disclosure = menu.current;
    if (!disclosure) return;

    const close = () => { disclosure.open = false; };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !disclosure.contains(event.target)) close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("popstate", close);
    window.addEventListener("pageshow", close);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("popstate", close);
      window.removeEventListener("pageshow", close);
    };
  }, []);

  const current = (href: string) => navCurrent(href, segments);

  return (
    <header className={styles.header}>
      <div className={`${styles.inner} ${styles.headerRow}`}>
        <Link href="/" className={styles.wordmark} aria-current={!segments.length ? "page" : undefined}>
          <StudioWordmark />
        </Link>
        <nav aria-label="Main" className={styles.mainNav}>
          <ul className={styles.navList}>
            {NAV.map(({ href, label }) => (
              <li key={href} className={styles.desktopLink}><Link href={href} aria-current={current(href)}>{label}</Link></li>
            ))}
            <li className={styles.mobileMenu}>
              <details
                ref={menu}
                onKeyDown={(event) => {
                  if (event.key === "Escape" && event.currentTarget.open) {
                    event.preventDefault();
                    event.currentTarget.open = false;
                    event.currentTarget.querySelector("summary")?.focus();
                  }
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
                }}
              >
                <summary>Menu<span className={styles.caret} aria-hidden="true" /></summary>
                <ul className={styles.menuPanel}>
                  {NAV.map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={current(href)}
                        onNavigate={() => { if (menu.current) menu.current.open = false; }}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                  <li><Link href="/orders" aria-current={segments[0] === "orders" ? "page" : undefined}
                    onNavigate={() => { if (menu.current) menu.current.open = false; }}>Order help</Link></li>
                </ul>
              </details>
            </li>
          </ul>
        </nav>
        <Link className={styles.orders} href="/orders" aria-current={segments[0] === "orders" ? "page" : undefined}>
          <LifeBuoy aria-hidden="true" size={16} strokeWidth={1.6} /> Order help
        </Link>
      </div>
    </header>
  );
}
