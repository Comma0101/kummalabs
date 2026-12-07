import Link from "next/link";
import { useId } from "react";
import styles from "./services.module.css";

const records = [
  {
    id: "save",
    label: "Database write",
    source: "Recorded function result",
    output: "save_order_details on DB error -> None",
    explanation: "The database rejected the save. The caller’s order had no record number.",
  },
  {
    id: "message",
    label: "Customer text",
    source: "Recorded SMS excerpt",
    output: "your pickup order is confirmed (#N/A).",
    explanation: "The confirmation still went out. Its reference points to an order that was never stored.",
  },
  {
    id: "repair",
    label: "Repair criterion",
    source: "Proposed acceptance test",
    output: "Withhold the confirmation. Keep the cart. Log the failed save.",
    explanation: "Force the same database failure again. All three conditions must hold before the repair passes.",
  },
] as const;

/** The first two values and outputs come from finding 1 of the published synthetic KOTA test. */
export function DiagnosticExcerpt() {
  const id = useId();
  return (
    <figure className={styles.specimen} data-studio-placement="specimen">
      <div className={styles.trace}>
        <div className={styles.traceHead}>
          <span>KOTA <span aria-hidden="true">/</span> Order trace</span>
          <time dateTime="2026-11-12">12 Nov 2026</time>
        </div>
        <div className={styles.traceBody}>
          <div className={styles.traceFlow} role="group" aria-label="Recorded database and confirmation values">
            <div className={styles.traceNode}><span>Saved order</span><code>None</code></div>
            <span className={styles.connector} aria-hidden="true" />
            <div className={styles.traceNode}><span>Text reference</span><code>#N/A</code></div>
          </div>
          <div className={styles.traceInspector}>
            <fieldset className={styles.traceTabs}>
              <legend className="sr-only">Inspect the order trace</legend>
              {records.map((record, index) => (
                <label key={record.id}>
                  <input className="sr-only" name={`${id}-record`} type="radio" value={record.id} aria-controls={`${id}-${record.id}`} defaultChecked={index === 0} />
                  <span>{record.label}</span>
                </label>
              ))}
            </fieldset>
            {records.map((record) => (
              <div key={record.id} id={`${id}-${record.id}`} data-record={record.id} className={styles.traceRecord}>
                <p className={styles.recordSource}>{record.source}</p>
                {record.id === "repair" ? <p className={styles.criterion}>{record.output}</p> : <code>{record.output}</code>}
                <p className={styles.recordExplanation}>{record.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className={styles.traceCaption}>
        <span>Internal diagnostic · Synthetic order</span>
        <Link href="/work/sample-diagnostic" className={styles.textLink} data-studio-event="sample_report_open">
          Read the sample report <span aria-hidden="true">→</span>
        </Link>
      </figcaption>
    </figure>
  );
}
