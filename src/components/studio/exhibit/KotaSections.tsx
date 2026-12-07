import Link from "next/link";
import { testCalls } from "@/content/kota/test-order";
import { PLAN_TERMS, type CatalogueEntry } from "@/lib/catalogue";
import { notePath, notes } from "@/lib/studio-notes";
import { Section } from "./Exhibit";
import { Plans } from "./Plans";
import { Transcript } from "./Transcript";
import styles from "./kota.module.css";

const evidence = [
  { kind: "Case study", title: "A restaurant phone line in English and Mandarin", href: "/work/kota" },
  { kind: "Recorded run", title: "The menu test that caught “Mango Pudding”", href: "/work/menu-validation" },
  { kind: "Diagnostic", title: "The order that never reached the database", href: "/work/sample-diagnostic" },
];

/** KOTA's sections under its wall: the plans, the same line in English, and where the evidence lives. */
export function KotaSections({ entry }: { entry: CatalogueEntry }) {
  const english = testCalls.find((call) => call.language === "English");
  return (
    <>
      <Section id="plans" wide kicker={`No. ${entry.number} · Plans`} title={<>Pick a <i>line.</i></>}>
        <Plans plans={entry.plans ?? []} terms={PLAN_TERMS} />
      </Section>
      {english && (
        <Section kicker="Test order · English" title={<>The same line, <i>in English.</i></>}>
          <Transcript call={english} />
        </Section>
      )}
      <Section kicker="Evidence" title={<>How it was <i>built.</i></>}>
        <ul className={styles.evidence}>
          {evidence.map((item) => (
            <li key={item.href}><Link href={item.href}><span>{item.kind}</span><span>{item.title}</span></Link></li>
          ))}
          {notes.map((note) => (
            <li key={note.slug}><Link href={notePath(note.slug)}><span>Note</span><span>{note.title}</span></Link></li>
          ))}
        </ul>
      </Section>
    </>
  );
}
