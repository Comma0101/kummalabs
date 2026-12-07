"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { TestCall } from "@/content/kota/test-order";
import styles from "./kota.module.css";

/**
 * A recorded test call, line by line. All text is in the page from the start; when the panel comes into
 * view each line is revealed as if typed. Reduced motion shows everything at once.
 */
export function Transcript({ call, wall = false }: { call: TestCall; wall?: boolean }) {
  const panel = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = panel.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.ready = "true";
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPlaying(true);
        seen.disconnect();
      }
    }, { threshold: 0.35 });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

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
