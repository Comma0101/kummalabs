"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { X, ZoomIn, ZoomOut } from "lucide-react";
import styles from "./showcase.module.css";

type Picture = { image: StaticImageData; alt: string; caption: string };
export type PreviewPicture = Picture & { desktop?: Picture };

export function plainClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey;
}

/** Keep a real link to the file, even when dialogs or scripting are unavailable. */
export function PreviewDialog({ picture, title, className, children }: {
  picture?: PreviewPicture;
  title: string;
  className: string;
  children: ReactNode;
}) {
  const caption = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [play, setPlay] = useState(false);
  const [showDesktop, setShowDesktop] = useState(false);
  const visible = showDesktop && picture?.desktop ? picture.desktop : picture;

  function show(event: MouseEvent<HTMLAnchorElement>) {
    if (!plainClick(event) || !dialog.current?.showModal) return;
    event.preventDefault();
    setOpen(true);
    setShowDesktop(false);
    setZoomed(false);
    setPlay(!picture && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    dialog.current.showModal();
  }

  return (
    <>
      <a ref={opener} className={className} href={picture?.image.src ?? "/desktop/switch.mp4"} onClick={show}
        aria-label={picture ? `Enlarge preview · ${title}` : undefined} aria-haspopup="dialog">
        {children}
      </a>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={caption}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}
        onClose={() => { setOpen(false); setZoomed(false); opener.current?.focus({ preventScroll: true }); }}>
        <div className={styles.viewer}>
          <div className={styles.toolbar}>
            <span id={caption}>{title}</span>
            {picture?.desktop && (
              <button type="button" className={styles.viewButton}
                onClick={() => { setShowDesktop(!showDesktop); setZoomed(false); }}>
                {showDesktop ? "Show close-up" : "Full desktop"}
              </button>
            )}
            {picture && <button type="button" aria-label={zoomed ? "Fit to window" : "View at full resolution"}
              onClick={() => setZoomed(!zoomed)}>{zoomed ? <ZoomOut size={19} /> : <ZoomIn size={19} />}</button>}
            <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}><X size={21} /></button>
          </div>
          {open && !picture && (
            <video className={styles.film} playsInline controls muted autoPlay={play}
              aria-label="Silent preview of Cockpit’s launcher, Game’s sample performance readings and Shuimo’s pinned journal changing colours">
              <source src="/desktop/switch.webm" type="video/webm" />
              <source src="/desktop/switch.mp4" type="video/mp4" />
              <a href="/desktop/switch.mp4">Open MP4 preview</a>
            </video>
          )}
          {open && visible && (
            <div key={visible.image.src} className={styles.full} data-zoom={zoomed} tabIndex={zoomed ? 0 : undefined}>
              <Image src={visible.image} alt={visible.alt} unoptimized loading="eager" />
            </div>
          )}
          <p aria-live="polite">{visible?.caption ?? "Cockpit, Game and Shuimo. Edited close-ups with sample readings. Timing is illustrative."}</p>
        </div>
      </dialog>
    </>
  );
}
