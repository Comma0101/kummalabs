import Image from "next/image";
import type { CatalogueEntry, Part } from "@/lib/catalogue";
import { partPictures } from "@/app/studio/works/pictures";
import { Section } from "./Exhibit";
import styles from "./desktop.module.css";

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

/** Small counts read as words in running text. */
function count(n: number): string {
  return WORDS[n] ?? String(n);
}

function capital(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function Picture({ file, strip = false }: { file: string; strip?: boolean }) {
  const picture = partPictures[file];
  if (!picture) throw new Error(`No picture "${file}" in works/pictures.ts`);
  return (
    <div className={strip ? styles.strip : styles.frame}>
      <Image
        src={picture.image}
        alt={picture.alt}
        sizes={strip ? "(max-width: 60rem) 56rem, 86rem" : "(max-width: 60rem) 100vw, 28rem"}
        className={styles.image}
      />
    </div>
  );
}

function Tile({ part, index }: { part: Part; index: number }) {
  return (
    <li className={`${styles.tile} ${part.wide ? styles.wideTile : ""} ${part.picture ? "" : styles.plain}`}>
      <p className={styles.tileHead}>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span>{part.name}</span>
      </p>
      {part.picture && <Picture file={part.picture} strip={part.wide} />}
      <p className={styles.tileText}>{part.text}</p>
    </li>
  );
}

/** A desktop's page below its wall: every part of the theme, its looks, and what it needs. */
export function DesktopSections({ entry }: { entry: CatalogueEntry }) {
  const parts = entry.parts ?? [];
  const looks = entry.looks ?? [];
  return (
    <>
      <Section id="parts" wide kicker={`No. ${entry.number} · In the theme`} title={<>One desktop, <i>every part.</i></>}>
        <p className={styles.lead}>
          {entry.name} is a whole Hyprland desktop: {count(parts.length)} parts made to work together and to wear one look.
          The pictures are captures from the lab, with made-up games, readings and notifications.
        </p>
        <ol className={styles.parts}>
          {parts.map((part, i) => <Tile key={part.name} part={part} index={i} />)}
        </ol>
      </Section>
      {looks.length > 0 && (
        <Section id="looks" wide kicker={`No. ${entry.number} · Looks`} title={<>{capital(count(looks.length))} looks, <i>one desktop.</i></>}>
          <p className={styles.lead}>Pick a look from the theme menu and every part changes with it: bars, panels, pop-ups and menus.</p>
          <ul className={styles.looks}>
            {looks.map((look) => (
              <li key={look.name}>
                <p className={styles.lookName}>{look.name}</p>
                <Picture file={look.picture} strip />
              </li>
            ))}
          </ul>
          <p className={styles.swipe} aria-hidden="true">Swipe a bar to see all of it →</p>
        </Section>
      )}
      {entry.needs && (
        <Section id="needs" kicker={`No. ${entry.number} · Needs`} title={<>What it <i>needs.</i></>}>
          <dl className={styles.needs}>
            {entry.needs.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}
    </>
  );
}
