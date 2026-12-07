import type { Metadata } from "next";
import Link from "next/link";
import { STUDIO_AUTHOR } from "@/lib/studio-site";
import { formatNoteDate, notePath, notes } from "@/lib/studio-notes";
import styles from "./index.module.css";

export const metadata: Metadata = {
  title: "Engineering notes",
  description: "Dated notes from KummaLabs on phone orders, repeated tool calls and the records they leave. Each article includes the test output and its source.",
  alternates: { canonical: "/notes" },
};

export default function NotesPage() {
  const sorted = [...notes].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className={`studio-wrap ${styles.journal}`}>
      <header className={styles.rail}>
        <h1>Engineering notes</h1>
        <p>Notes from the studio’s phone-ordering work. Each one includes the code or the recorded run behind the finding.</p>
      </header>
      <ol className={styles.contents}>
        {sorted.map((note) => (
          <li key={note.slug} className={styles.entry}>
            <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
            <h2>
              <Link href={notePath(note.slug)}>{note.title}</Link>
            </h2>
            <p>{note.basis}.</p>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </li>
        ))}
      </ol>
      <footer className={styles.contact}>
        <Link href="/studio#brief" className="studio-action">Write to {STUDIO_AUTHOR} about a project <span aria-hidden="true">↗</span></Link>
      </footer>
    </div>
  );
}
