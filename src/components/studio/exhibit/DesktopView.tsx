"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./shuimo.module.css";

/** The original image is also a normal link when the page has no JavaScript. */
export function DesktopView({ src, look, alt }: { src: string; look: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const [visited, setVisited] = useState(false);

  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!dialog.current?.showModal) return;
    event.preventDefault();
    setVisited(true);
    dialog.current.showModal();
  }

  return (
    <>
      <a ref={trigger} href={src} onClick={open} className={styles.fullLink}>
        View full desktop <span aria-hidden="true">↗</span>
      </a>
      <dialog
        ref={dialog}
        aria-label={`Full Shuimo desktop in ${look}`}
        className={styles.dialog}
        onClose={() => trigger.current?.focus()}
      >
        <div className={styles.dialogHeader}>
          <span>
            Shuimo <span aria-hidden="true">/</span> {look}
          </span>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        {visited && <Image unoptimized src={src} alt={alt} width={2560} height={1440} className={styles.fullImage} />}
        <div className={styles.dialogFooter}>
          <span>Private Hyprland test session with sample documents.</span>
          <a className="link" href={src}>
            Open original image
          </a>
        </div>
      </dialog>
    </>
  );
}
