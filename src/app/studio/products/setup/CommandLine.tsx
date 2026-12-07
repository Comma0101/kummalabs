"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./setup.module.css";

const subscribe = () => () => {};
const clipboardAvailable = () => typeof navigator.clipboard?.writeText === "function";
const beforeHydration = () => false;

export function CommandLine({ command, label }: { command: string; label: string }) {
  const canCopy = useSyncExternalStore(subscribe, clipboardAvailable, beforeHydration);
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setMessage("Copied to clipboard.");
    } catch {
      setMessage("Select the command to copy it manually.");
    }
  }

  return (
    <div className={styles.command}>
      <div className={styles.commandHead}>
        <span>{label}</span>
        {canCopy && <button type="button" aria-label={`Copy ${label.toLowerCase()} command`} onClick={copy}>Copy</button>}
      </div>
      <code>{command}</code>
      <p role="status" className={styles.copyStatus}>{message}</p>
    </div>
  );
}
