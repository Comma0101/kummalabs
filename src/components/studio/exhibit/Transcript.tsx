"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { TestCall } from "@/content/kota/test-order";
import styles from "./kota.module.css";

/**
 * A recorded test call, line by line. All text is in the page from the start. On the wall the lines arrive in
 * quick succession; further down each line types out when the panel comes into view. Reduced motion shows all.
 */
export function Transcript({ call, wall = false }: { call: TestCall; wall?: boolean }) {
  const panel = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = panel.current;
    // The wall's lines arrive by CSS alone; only transcripts further down type out when scrolled to.
    if (!el || wall || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.ready = "true";
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPlaying(true);
        seen.disconnect();
      }
    }, { threshold: 0.35 });
    seen.observe(el);
    return () => seen.disconnect();
  }, [wall]);

  return (
    <div
      ref={panel}
      className={`${styles.transcript} ${wall ? styles.onWall : ""}`}
      data-artwork={wall ? "kota" : undefined}
      data-playing={playing || undefined}
      lang={call.language === "中文" ? "zh-Hans" : "en"}
    >
      <p className={styles.callLabel} lang="en">{call.label}</p>
      <ol className={styles.lines}>
        {call.lines.map((line, i) => (
          <li key={i} className={styles.line} data-line style={{ "--i": i, "--n": [...line.text].length } as CSSProperties}>
            <b lang="en">{line.who === "caller" ? "Caller" : "KOTA"}</b>
            <span>{line.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
