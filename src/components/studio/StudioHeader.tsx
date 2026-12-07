"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { useEffect, useRef } from "react";
import { StudioWordmark } from "./StudioWordmark";
import styles from "./StudioShell.module.css";

const mainLinks = [
  { href: "/products", label: "Shop" },
  { href: "/services", label: "Services" },
];
const moreLinks = [
  { href: "/products/setup", label: "Desktop setup" },
  { href: "/work", label: "Work" },
  { href: "/notes", label: "Notes" },
];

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

  function current(href: string) {
    if (segments[0] === "buy" && href === "/products") return "location";
    if (segments[0] === "products" && segments[1] === "setup") return href === "/products/setup" ? "page" : undefined;
    if (segments[0] === "agencies" && href === "/services") return "location";
    if (href === `/${segments[0]}`) return segments.length === 1 ? "page" : "location";
  }

  return (
    <header className={styles.header}>
      <div className={`${styles.inner} ${styles.headerRow}`}>
        <Link href="/" className={styles.wordmark} aria-current={!segments.length ? "page" : undefined}>
          <StudioWordmark />
        </Link>
        <nav aria-label="Main" className={styles.mainNav}>
          <ul className={styles.navList}>
            {mainLinks.map(({ href, label }) => (
              <li key={href}><Link href={href} aria-current={current(href)}>{label}</Link></li>
            ))}
            {moreLinks.map(({ href, label }) => (
              <li key={href} className={styles.desktopLink}>
                <Link href={href} aria-current={current(href)}>{label}</Link>
              </li>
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
                  {moreLinks.map(({ href, label }) => (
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
                </ul>
              </details>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
