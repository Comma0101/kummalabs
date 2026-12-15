"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Play, X, ZoomIn, ZoomOut } from "lucide-react";
import overviewPoster from "@/assets/desktop/collection.webp";
import { filmOrder, films, filmSource, type FilmId } from "@/lib/desktop-films";
import styles from "./showcase.module.css";

type Picture = { image: StaticImageData; alt: string; caption: string };
export type PreviewPicture = Picture & { desktop?: Picture };

export function plainClick(event: MouseEvent<HTMLAnchorElement>) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey;
}

type PreviewProps = { className: string; children: ReactNode } & (
  | { picture: PreviewPicture; title: string; film?: never }
  | { picture?: never; title?: never; film: FilmId }
);

/** Keep a real link to the file, even when dialogs or scripting are unavailable. */
export function PreviewDialog({ picture, title, film, className, children }: PreviewProps) {
  const caption = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [play, setPlay] = useState(false);
  const [picked, setPicked] = useState<FilmId>();
  const [failed, setFailed] = useState(false);
  const current = picked ?? film;
  const media = current && filmSource(current);
  const [showDesktop, setShowDesktop] = useState(false);
  const visible = showDesktop && picture?.desktop ? picture.desktop : picture;

  function show(event: MouseEvent<HTMLAnchorElement>) {
    if (!plainClick(event) || !dialog.current?.showModal) return;
    event.preventDefault();
    setPicked(undefined);
    setFailed(false);
    setOpen(true);
    setShowDesktop(false);
    setZoomed(false);
    setPlay(!picture && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    dialog.current.showModal();
  }

  return (
    <>
      <a ref={opener} className={className} href={picture ? picture.image.src : filmSource(film).url} onClick={show}
        aria-label={picture ? `Enlarge preview · ${title}` : undefined} aria-haspopup="dialog">
        {children}
      </a>
      <dialog ref={dialog} className={styles.dialog} data-player={film ? "" : undefined} aria-labelledby={caption}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}
        onClose={() => { setOpen(false); setZoomed(false); opener.current?.focus({ preventScroll: true }); }}>
        <div className={styles.viewer}>
          <div className={styles.toolbar}>
            <span id={caption} aria-live="polite" lang={media?.lang}>
              {current && media ? films[current].title + " · " + media.time : title}
            </span>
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
          {open && current && media && (
            <>
              <video key={current} className={styles.film} playsInline controls muted={current === "overview"}
                autoPlay={play} poster={media.poster ?? overviewPoster.src} preload="none" width={1920} height={1080}
                lang={media.lang} aria-labelledby={caption} onError={() => setFailed(true)}>
                {current === "overview" && <source src="/desktop/switch.webm" type="video/webm" />}
                <source src={media.url} type="video/mp4" onError={() => setFailed(true)} />
                {media.track && <track kind="captions" src={media.track} srcLang={media.lang}
                  label={media.lang === "zh-Hans" ? "简体中文" : "English"} />}
                <a href={media.url}>Open MP4</a>
              </video>
              <nav className={styles.playlist} aria-label="Product videos">
                {filmOrder.map((item) => {
                  const clip = filmSource(item);
                  return (
                    <a key={item} href={clip.url} lang={clip.lang}
                      aria-current={item === current ? "true" : undefined}
                      onClick={(event) => {
                        if (!plainClick(event)) return;
                        event.preventDefault();
                        if (item !== current) {
                          setFailed(false);
                          setPicked(item);
                        }
                      }}>
                      {films[item].label}
                    </a>
                  );
                })}
              </nav>
              <div className={styles.filmInfo}>
                {failed ? <span role="alert">Playback failed. Open the video directly.</span>
                  : current === "overview" ? <span>Silent montage with sample readings.</span>
                  : media.lang === "zh-Hans" ? <span lang="zh-Hans">实验环境实录，含示例内容与合成配音。</span>
                  : <span>Recorded in the lab with sample content and synthetic narration.</span>}
                <a href={media.url} target="_blank" rel="noopener">Open MP4 ↗</a>
              </div>
            </>
          )}
          {open && visible && (
            <div key={visible.image.src} className={styles.full} data-zoom={zoomed} tabIndex={zoomed ? 0 : undefined}>
              <Image src={visible.image} alt={visible.alt} unoptimized loading="eager" />
            </div>
          )}
          {visible && <p aria-live="polite">{visible.caption}</p>}
        </div>
      </dialog>
    </>
  );
}

export function WatchDemo({ film, children, className }: {
  film: FilmId;
  children: ReactNode;
  className: string;
}) {
  return (
    <PreviewDialog film={film} className={className}>
      <Play size={14} strokeWidth={1.8} fill="currentColor" aria-hidden="true" />
      {children}
    </PreviewDialog>
  );
}
