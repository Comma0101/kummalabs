"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from "react";
import { ArrowRight, Check, Columns3, Expand, Feather, Gamepad2, Gauge, Play } from "lucide-react";
import { DESKTOP_PATH, desktopHref, profiles, selectDesktop, type DesktopSelection } from "@/lib/desktop-preview";
import { plainClick, PreviewDialog } from "./PreviewDialog";
import { desktopPicture } from "./captures";
import styles from "./showcase.module.css";

const icons = { cockpit: Gauge, game: Gamepad2, shuimo: Feather };
type Mode = "index" | "shop" | "detail";

// Ordinary links open the same view without scripting and support copying the URL or opening a tab.
function arrowNavigation(event: KeyboardEvent<HTMLElement>) {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
  const choices = Array.from(event.currentTarget.querySelectorAll("a"));
  const index = choices.indexOf(event.target as HTMLAnchorElement);
  if (index < 0) return;
  event.preventDefault();
  const next = event.key === "Home" ? 0 : event.key === "End" ? choices.length - 1
    : (index + (event.key === "ArrowLeft" ? -1 : 1) + choices.length) % choices.length;
  choices[next].focus({ preventScroll: true });
  choices[next].click();
}

export function Showcase({ mode, initial }: { mode: Mode; initial?: DesktopSelection }) {
  const [selection, setSelection] = useState(initial);
  const [remembered, setRemembered] = useState<Partial<Record<DesktopSelection["profile"]["id"], DesktopSelection>>>(
    initial ? { [initial.profile.id]: initial } : {},
  );
  const detail = mode === "detail";
  const profile = selection?.profile;
  const picture = desktopPicture(selection);
  const selectionName = selection ? selection.profile.name + " · " + selection.look.name : "All three themes";
  const Heading = mode === "shop" ? "h2" : "h1";

  function select(event: MouseEvent<HTMLAnchorElement>, next?: DesktopSelection) {
    if (!plainClick(event)) return;
    event.preventDefault();
    setSelection(next);
    if (next) setRemembered((previous) => ({ ...previous, [next.profile.id]: next }));
    if (detail) {
      const url = new URL(window.location.href);
      if (next) {
        url.searchParams.set("theme", next.profile.id);
        url.searchParams.set("look", next.look.id);
      } else {
        url.searchParams.delete("theme");
        url.searchParams.delete("look");
      }
      window.history.replaceState(null, "", url);
    }
  }

  return (
    <section
      className={`${styles.showcase} ${styles[mode]}`}
      aria-labelledby="desktop-title"
      style={{ "--tone": selection?.look.color ?? "var(--text)" } as CSSProperties}
    >
      <div className={styles.intro}>
        <p className={styles.byline}>Hyprland for Arch Linux <span>Preview</span></p>
        <Heading id="desktop-title" className={styles.name}>Kumma <i>Desktop</i></Heading>
        <p className={styles.summary}>
          {detail
            ? <>Choose Kumma at login. Switch themes with <kbd>Super + Alt + T</kbd> and return to your usual desktop next time you sign in.</>
            : profile?.pitch ?? "Switch from everyday work to gaming or writing without leaving Hyprland."}
        </p>
      </div>

      <div className={styles.gallery}>
        <PreviewDialog className={styles.display} title={selectionName} picture={picture}>
          <Image key={picture.image.src} loading="eager" fetchPriority="high" src={picture.image} alt={picture.alt}
            sizes={mode === "shop"
              ? "(max-width: 58rem) 94vw, (max-width: 90rem) 48vw, 684px"
              : "(max-width: 58rem) 94vw, (max-width: 90rem) 59vw, 830px"}
            className={styles.screen} draggable={false} />
          <span className={styles.expand}><Expand aria-hidden="true" size={18} strokeWidth={1.6} /></span>
        </PreviewDialog>
        <div className={styles.controls}>
          <div className={styles.themes} role="group" aria-label="Preview a desktop theme" onKeyDown={arrowNavigation}>
            <a href={DESKTOP_PATH} aria-label="All three themes" title="All three themes"
              aria-current={!profile ? "true" : undefined} onClick={(event) => select(event)}>
              <Columns3 size={18} strokeWidth={1.65} aria-hidden="true" />
            </a>
            {profiles.map((item) => {
              const Icon = icons[item.id];
              const next = remembered[item.id] ?? selectDesktop(item.id);
              return (
                <a key={item.id} href={desktopHref(next)} aria-current={profile?.id === item.id ? "true" : undefined}
                  onClick={(event) => select(event, next)}>
                  <Icon size={17} strokeWidth={1.65} aria-hidden="true" />{item.name}
                </a>
              );
            })}
          </div>
          {selection ? (
            <div className={styles.looks} role="group" aria-label={`Choose a ${profile?.name} look`} onKeyDown={arrowNavigation}>
              <span>{selection.look.name}</span>
              {selection.profile.looks.map((look) => {
                const next = selectDesktop(selection.profile.id, look.id);
                const current = selection.look.id === look.id;
                return (
                  <a key={look.id} href={desktopHref(next)} aria-label={look.name} title={look.name}
                    aria-current={current ? "true" : undefined} onClick={(event) => select(event, next)}
                    style={{ "--chip": look.color } as CSSProperties}>
                    <span>{current && <Check size={13} strokeWidth={2.8} aria-hidden="true" />}</span>
                  </a>
                );
              })}
            </div>
          ) : (
            <span className={styles.count}>3 themes · 9 looks</span>
          )}
        </div>
        <p className="sr-only" role="status">{selectionName} displayed. Lab captures using sample data.</p>
      </div>

      <div className={styles.more}>
        <div className={styles.actions}>
          <Link href={detail ? "#compatibility" : desktopHref(selection)} className={styles.explore}>
            {detail ? "Check compatibility" : "Explore desktop"} <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </Link>
          <PreviewDialog title="Kumma Desktop · 6-second montage" className={styles.watch}>
            <Play size={14} strokeWidth={1.8} fill="currentColor" aria-hidden="true" /> Watch preview
          </PreviewDialog>
        </div>
        <div className={styles.caption}>
          {detail && (
            <span>
              {profile?.task ?? "Three themes"}
              {profile?.id === "game" && " · Sample readings"}
            </span>
          )}
          <p>{detail && profile ? profile.pitch : detail ? "Choose a theme to compare its three looks. Enlarge a close-up to see the full desktop." : "Lab close-ups with sample data."}</p>
        </div>
      </div>
    </section>
  );
}
