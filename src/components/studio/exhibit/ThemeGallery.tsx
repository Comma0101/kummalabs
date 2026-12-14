"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand } from "lucide-react";
import { plainClick, PreviewDialog, type PreviewPicture } from "../desktop/PreviewDialog";
import { Grow } from "./Grow";
import styles from "./listing.module.css";

export type Slide = PreviewPicture & { name: string };

export function ThemeGallery({ slides, slug, name }: { slides: Slide[]; slug: string; name: string }) {
  const [chosen, choose] = useState(0);
  const current = slides[chosen];
  return (
    <figure className={styles.gallery}>
      <PreviewDialog className={styles.preview} title={name + " · " + current.name} picture={current}>
        <Grow slug={slug}>
          {/* Keep the full capture for the zoom viewer. */}
          <Image key={current.image.src} src={current.image} alt={current.alt} className={styles.image}
            loading="eager" fetchPriority="high"
            sizes="(max-width: 58rem) 94vw, (max-width: 90rem) 56vw, 792px" />
        </Grow>
        <span className={styles.zoom}><Expand aria-hidden="true" size={18} strokeWidth={1.65} /></span>
      </PreviewDialog>
      <figcaption className={styles.caption} aria-live="polite">{current.caption}</figcaption>
      <div className={styles.thumbs} role="group" aria-label={name + " pictures"}>
        {slides.map((slide, index) => (
          <a key={slide.name} href={slide.image.src} aria-current={chosen === index ? "true" : undefined}
            onClick={(event) => {
              if (plainClick(event)) { event.preventDefault(); choose(index); }
            }}>
            <Image src={slide.image} alt="" sizes="(max-width: 54rem) 22vw, 12vw" />
            <span>{slide.name}</span>
          </a>
        ))}
      </div>
    </figure>
  );
}
